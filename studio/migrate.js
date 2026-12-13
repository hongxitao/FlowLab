// Translate legacy projects once. Exported files contain all bindings and
// measuring planes and can be opened without the old project flags.
const target=(id,field,scale=1,offset=0)=>({id,field,scale,offset})
const ctrl=(id,label,unit,targets,min,max)=>({id,label,unit,targets,min,max})
const pair=(x,y,name)=>ctrl('flow',name,'L/h',[target(x,'flow'),target(y,'flow')],0,20000)
export function migrate(s){
 const by=id=>s.objects.find(o=>o.id===id)
 if(s.rear){
   const wall=by('wallMain'),z=wall?wall.position[2]-wall.size[2]/2:15
   const [l,h]=s.domain.size
   s.settings.coarse=true
   s.ui??={title:'背滤设计',seconds:8,hint:'蓝板下通，绿板上翻。固定液位，不计滤材阻力。',camera:[.5,.72,1],storage:'flowlab-rear',referenceFlow:'return',
     streamlineSeed:'sill',portSeeds:12,profile:{name:'背滤剖面',z:[0,z],note:'蓝色板下通    ·    绿色板上翻',labels:[{x:8,text:'01  进水仓'},{x:19,text:'上升'},{x:30.5,text:'02  中仓'},{x:42,text:'上升'},{x:52.5,text:'03  泵仓'},{x:8,y:s.domain.level-2,text:'主缸进水'},{x:52,y:5,text:'回水泵',color:'#df722a'}]}}
   for(const o of s.objects){
     if(o.style==='divider')o.opacity=.23
     if(['under','over'].includes(o.style)){o.opacity=.75;o.profile=true}
   }
   if(by('return'))by('return').connectTo='pickup'
   const targets=(prefix,...args)=>[0,1].flatMap(i=>args.map(a=>target(prefix+i,...a)))
   s.controls??=[pair('return','pickup','回水流量'),ctrl('gap','两组底缝','cm',targets('under',['size.1',-1,h],['position.1',.5,h/2]),1,h-1),ctrl('crest','上翻板高','cm',targets('over',['size.1'],['position.1',.5]),1,h-1),ctrl('angle','回水仰角','°',[target('return','rotation.2')],-90,90)]
   if(!s.measurements){
     const section=(id,name,center,normal,width,height,track)=>({id,type:'flowSection',name,center,normal,width,height,...(track?{track}:{})})
     s.measurements=[section('entry','主缸入滤',[l/2,h/2,z],[0,0,-1],l,h)]
     for(const i of [0,1]){
       const a=by('under'+i),b=by('over'+i)
       if(!a||!b)continue
       const left=a.position[0]+a.size[0]/2,right=b.position[0]-b.size[0]/2
       const cut=(o,name)=>section('meter-'+o.id,name+' '+(i+1),[o.position[0],h/2,z/2],[1,0,0],z,h,o.id)
       s.measurements.push(cut(a,'底缝'),section('rise'+i,'上升道 '+(i+1),[(left+right)/2,s.domain.level/2,z/2],[0,1,0],right-left,z),cut(b,'板顶'))
     }
   }
   delete s.rear
 }
 if(s.photo){
   s.ui??={title:'尼特利 2 号壁挂',hint:'默认流量、仰角和表吸占比均为估值。表吸关闭时填 0。',seconds:20,scaleLayout:true,trim:true,portSeeds:36,camera:[.24,.32,1],storage:'flowlab-studio'}
   s.controls??=[pair('bar','suction','过滤流量'),ctrl('angle','回水仰角','°',[target('bar','rotation.2')],-90,90),ctrl('share','表面吸水占比','%',[target('suction','skimmer')],0,100)]
   delete s.photo
 }
 if(s.machine){
   s.ui??={title:'偏心转盘',hint:'整机仅作参照。当前求解单管水流，不含化学反应或球液耦合。',seconds:5}
   s.controls??=[ctrl('swing','单侧摆幅','°',[{scope:'settings',field:'angle'}],0,90),ctrl('freq','频率','Hz',[{scope:'settings',field:'frequency'}],0,20)]
 }
 if(s.controls&&Array.isArray(s.controls))s.controls=s.controls.filter(c=>!Array.isArray(c.targets)||c.targets.every(t=>t.scope&&t.scope!=='object'||by(t.id)))
}
