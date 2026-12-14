import {trackingDefaults} from './filtration.js'

export function filterPanel(scene,replay,{block,hint,number,triple,act,option,icon,esc}){
 const c=scene.tracking||trackingDefaults(scene.domain)
 const h=scene.hydraulics
 const choices=(items,f,label)=>Object.fromEntries([['',label],...items.filter(o=>!o.disabled&&f(o)).map(o=>[o.id,esc(o.name)])])
 const launch='<div id="trialFlow" class="subtle"></div>'+act('trial','算至 '+(scene.ui.seconds||8)+' 秒并追踪')+act('freeze','追踪当前流场')+
   hint('冻结水流后投放颗粒。沉速、起动流速和滤材预设均为试算值。')
 let out=block('鱼便去向',icon,launch)
 if(replay){
   const r=replay.results
   const row=(name,v)=>'<div class="line"><span>'+name+'</span><b>'+v+'</b></div>'
   out+=block('追踪结果 · '+r.count+' 颗',icon,
     hint('水流快照 '+r.fieldSeconds.toFixed(2)+' s · 追踪 '+r.seconds+' s')+
     '<div class="filterTotals"><span>曾入滤<b>'+r.enteredPct.toFixed(1)+'%</b></span><span>已截留<b>'+r.capturePct.toFixed(1)+'%</b></span></div>'+
     row('首次进入平均耗时',r.firstEntryMeanS==null?'—':r.firstEntryMeanS.toFixed(1)+' s')+
     row('入滤 / 曾回流',r.entered+' / '+r.returned)+row('沉积 / 仍在移动',r.settled+' / '+r.moving)+row('截留 / 排出',r.captured+' / '+r.exited)+
     (r.virtualCaptured!=null?row('虚拟过滤截留',r.virtualCaptured+' 颗'):'')+
     Object.entries(r.byMedia).map(([id,n])=>row(esc(scene.objects.find(o=>o.id===id)?.name||id),n+' 颗')).join('')+
     '<div class="line"><button class="action" id="rewind">回放轨迹</button><b id="replayTime"></b></div><input id="scrub" aria-label="颗粒回放" type="range" min="0" max="120" value="120">'+
     '<label class="line">紫色轨迹编号<input type="number" id="follow" aria-label="紫色轨迹编号" min="0" max="'+r.count+'" value="1"></label>'+
     hint('橙色移动 · 红色沉积 · 绿色截留。离开系统的颗粒隐藏。')+
     '<div class="subtle">最终积污热力图 · 俯视，顶部为后壁</div><canvas id="sediment" width="450" height="270"></canvas><small id="hotspot"></small>'+
     act('saveTrace','导出统计与轨迹 JSON'))
 }
 out+=block('颗粒投放',icon,option('投放方式','tracking.release',c.release,{volume:'区域内随机',bottom:'底面与障碍上方',point:'指定点'})+
   number('颗粒数量','tracking.count',c.count,'颗')+number('追踪时长','tracking.seconds',c.seconds,'s')+
   number('静水沉速','tracking.settling',c.settling,'cm/s')+number('起动流速','tracking.lift',c.lift,'cm/s')+
   number('随机种子','tracking.seed',c.seed,'')+
   triple('投放中心 / cm','tracking.center',c.center)+(c.release==='point'?'':triple('投放尺寸 / cm','tracking.size',c.size))+
   option('入滤判据','tracking.entry',c.entry,choices(scene.measurements,m=>m.type==='flowSection','到达吸口'))+
   option('吸口去向','tracking.returnId',c.returnId,choices(scene.objects,o=>o.type==='inlet'&&o.flow>0,'排出系统'))+
   hint('断面按正向穿越统计。截留由滤材单独计算，排出和回流均不算截留。'))
 out+=block('滤材与泵',icon,act('addMedia','＋ 放入滤材')+
   '<div id="headSummary"></div>'+act('curve',h?'修改泵曲线':'启用泵曲线')+(h?act('fixed','改用固定流量'):'')+
   hint('串联估算假设全部循环水依次穿过滤材。有旁路或并联时，请使用实测固定流量。'))
 return out
}
export function heatmap(canvas,r,g){
 const ctx=canvas.getContext('2d')
 const grid=new Uint32Array(g.nx*g.nz)
 for(const {center:[x,,z],count} of r.heatmap)grid[Math.floor(z/g.step[2])*g.nx+Math.floor(x/g.step[0])]+=count
 const peak=Math.max(...grid),w=canvas.width/g.nx
 canvas.height=Math.round(w*g.nz)
 ctx.fillStyle='#e7f4f7';ctx.fillRect(0,0,canvas.width,canvas.height)
 for(let i=0;i<grid.length;i++)if(grid[i]){
   ctx.fillStyle='hsl('+Math.round(46*(1-grid[i]/peak))+' 87% 49%)'
   ctx.fillRect(i%g.nx*w,Math.floor(i/g.nx)*w,w+.4,w+.4)
 }
 const legend=peak?'最密处每格 '+peak+' 颗 · 橙少，红多':'暂无沉积'
 const hint=canvas.nextElementSibling
 canvas.onpointermove=canvas.onclick=e=>{
   const rect=canvas.getBoundingClientRect()
   const x=Math.floor((e.clientX-rect.left)/rect.width*g.nx)
   const z=Math.floor((e.clientY-rect.top)/rect.height*g.nz)
   if(x<0||x>=g.nx||z<0||z>=g.nz)return
   hint.textContent='X '+((x+.5)*g.step[0]).toFixed(1)+' · Z '+((z+.5)*g.step[2]).toFixed(1)+' cm · '+grid[z*g.nx+x]+' 颗'
 }
 canvas.onpointerleave=()=>{hint.textContent=legend}
 return legend
}
