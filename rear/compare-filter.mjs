// Reproduce from the repo root with Node 22+. All simulations run locally.
import {execFileSync} from 'node:child_process'
import {readFileSync,writeFileSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import assert from 'node:assert/strict'

const root=new URL('../',import.meta.url)
const agent=fileURLToPath(new URL('dist/agent.mjs',root))
const rows=[['工况','流场秒','追踪秒','颗粒数','回水L/h','物理棉轴向L/h','串联假设损失cm','入滤','截留','沉积','主缸沉积','滤仓沉积','移动','排出','曾回流','首次入滤均时s']]
const pump={curve:[[0,35],[600,12],[900,0]],staticHead:2,pipeHead:10}
function compare(name,project,seconds,series=true){
 const r=JSON.parse(execFileSync(process.execPath,[agent,'run','-','-',String(seconds)],{input:JSON.stringify(project)}))
 const t=r.tracking,pad=r.media.find(m=>m.id==='pad')
 assert.equal(t.settled+t.moving+t.captured+t.exited,t.count)
 // In this template the rear chambers end at Z=15; the divider occupies 15..16.
 const rear=project.template==='filtered'
 const chamber=t.heatmap.reduce((a,b)=>a+(b.center[2]<15?b.count:0),0)
 const row=[name,t.fieldSeconds,t.seconds,t.count,r.hydraulic.flowLh.toFixed(2),pad?Math.abs(pad.flowLh).toFixed(2):'',
   series?r.hydraulic.mediaHeadCm.toFixed(3):'',t.entered,t.captured,t.settled,rear?t.settled-chamber:t.settled,rear?chamber:'',t.moving,t.exited,t.returned,t.firstEntryMeanS?.toFixed(2)??'']
 console.log(row.join(','))
 rows.push(row)
}
const run=(name,options,series)=>compare(name,{template:'filtered',...options},8,series)
const set=(id,patch)=>({op:'set',id,patch})
const off=id=>set(id,{disabled:true})
run('空仓',{ops:[off('pad'),off('bio')]})
run('物理棉',{ops:[off('bio')]})
run('物理棉与陶瓷环',{})
run('固定流量堵塞85%',{values:{clog:85}})
run('物理棉留4cm侧缝',{ops:[set('pad',{position:[6,24,7.5],size:[12,4,15]})]},false)
run('进水窗下增2cm底缝',{ops:[set('sill',{position:[8,17,15.5],size:[12,30,1]})]},false)
run('泵曲线清洁',{hydraulics:pump})
run('泵曲线堵塞85%',{hydraulics:pump,values:{clog:85}})
for(const angle of [22,0]){
 const scene=JSON.parse(readFileSync(new URL('study/60_'+angle+'.json',root)))
 scene.tracking={count:400,seconds:90,seed:42,settling:.35,lift:1.5,center:[30,6.5,25.5],size:[20,5,9]}
 compare('草缸前排近底'+angle+'°',scene,20,false)
}
writeFileSync(new URL('filter-results.csv',import.meta.url),'\uFEFF'+rows.map(r=>r.join(',')).join('\n')+'\n')
