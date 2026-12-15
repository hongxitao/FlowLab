// All hydraulic lengths and heads are in cm. Coefficients are illustrative.
export const materials={
 floss:{name:'物理棉',resistance:55,capturePct:42,color:'#089baf'},
 sponge:{name:'生化棉',resistance:18,capturePct:9,color:'#4161bb'},
 rings:{name:'陶瓷环',resistance:7,capturePct:1,color:'#ca823c'},
 custom:{name:'自定义滤材',resistance:10,capturePct:0,color:'#7572b8'}
}
export function medium(material='floss'){
 if(!Object.hasOwn(materials,material))throw Error('未知滤材类型')
 const {name,...props}=materials[material]
 return {...props,material,clogging:0,axis:'y',opacity:.36,role:'reference'}
}
export function trackingDefaults(domain){
 const [x,,z]=domain.size
 return {count:300,seconds:60,seed:42,settling:.5,lift:2,release:'volume',
  center:[x/2,domain.level/2,z/2],size:[x,domain.level,z],entry:'',returnId:''}
}
export function validateFilter(s){
 const check=(ok,msg)=>{if(!ok)throw Error(msg)}
 const range=(v,a,b)=>Number.isFinite(v)&&v>=a&&v<=b
 for(const o of s.objects)if(o.type==='media'){
   check(o.networkOnly==null||typeof o.networkOnly==='boolean','networkOnly 应为布尔值')
   check(Object.hasOwn(materials,o.material)&&['x','y','z'].includes(o.axis)&&o.role==='reference','滤材需要材料、局部过水轴与 reference 用途')
   check(range(o.clogging,0,100)&&range(o.resistance,0,500)&&range(o.capturePct,0,100),'滤材阻力应为 0–500，堵塞和每厘米截留率为 0–100%')
 }
 if(s.hydraulics!=null){
   const h=s.hydraulics
   check(h&&typeof h==='object'&&!Array.isArray(h),'hydraulics 应为对象')
   h.staticHead??=0;h.pipeHead??=0
   check(range(h.staticHead,0,1e5)&&range(h.pipeHead,0,1e5),'静扬程和管损应为非负厘米数')
   const c=h.curve
   check(Array.isArray(c)&&c.length>=2&&c.length<=32&&c.every((p,i)=>Array.isArray(p)&&p.length===2&&range(p[0],0,1e6)&&range(p[1],0,1e5)&&(!i||p[0]>c[i-1][0]&&p[1]<c[i-1][1]))&&c[0][0]===0&&c.at(-1)[1]===0,'泵曲线按 [L/h,cm] 从零流量到零扬程，流量递增且扬程递减')
 }
 if(s.tracking!=null){
   const a=s.tracking
   check(a&&typeof a==='object'&&!Array.isArray(a),'tracking 应为对象')
   const b=s.tracking={...trackingDefaults(s.domain),...a}
   check(['volume','bottom','point'].includes(b.release)&&[b.size,b.center].every(p=>Array.isArray(p)&&p.length===3&&p.every(Number.isFinite))&&b.size.every(v=>v>0),'请检查投放方式、中心和尺寸')
   check(Number.isInteger(b.count)&&range(b.count,1,3000)&&range(b.seconds,.1,300)&&Number.isInteger(b.seed)&&range(b.seed,0,2147483647),'颗粒数 1–3000，追踪时长 0.1–300 秒，种子为非负整数')
   check(range(b.settling,0,50)&&range(b.lift,0,100),'沉速 0–50、起动流速 0–100 cm/s')
   check([b.entry,b.returnId].every(id=>typeof id==='string'&&/^[a-zA-Z0-9_.-]{0,64}$/.test(id)),'无效入滤断面或回水口 ID')
 }
}
export function resistance(o){return o.resistance*(1+9*(o.clogging/100)**2)}
// A lumped series resistance estimate, not a pressure tap inside the CFD domain.
export function operatingPoint(s,filters){
 const rated=s.objects.reduce((n,o)=>n+(o.type==='inlet'&&!o.disabled?o.flow:0),0)
 const h=s.hydraulics
 if(h&&!rated)throw Error('泵曲线需要有设定流量的进水口')
 const layers=filters.map(({o})=>{
   const axis='xyz'.indexOf(o.axis),length=o.size[axis],area=o.size.reduce((a,x)=>a*x,1)/length
   return {id:o.id,rate:resistance(o),length,area}
 })
 const slope=layers.reduce((sum,o)=>sum+o.rate*o.length/(3.6*o.area*981),0)
 let flow=rated
 if(h){
   const c=h.curve
   let lo=0,hi=c.at(-1)[0]
   for(let i=0;i<54;i++){
     const q=(lo+hi)/2,j=c.findIndex(p=>p[0]>=q)
     const [x,y]=c[j-1], [x2,y2]=c[j]
     const head=y+(y2-y)*(q-x)/(x2-x)
     if(head>h.staticHead+h.pipeHead*(q/rated)**2+slope*q)lo=q
     else hi=q
   }
   flow=lo
 }
 return {mode:h?'curve':'fixed',ratedLh:rated,flowLh:flow,mediaHeadCm:slope*flow,
  systemHeadCm:h?h.staticHead+h.pipeHead*(flow/rated)**2+slope*flow:null}
}
