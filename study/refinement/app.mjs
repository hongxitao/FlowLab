const el=id=>document.getElementById(id)
const palette=['#0a2741','#13486e','#087f9c','#00bbaa','#9bdc75','#ffd275','#ff7842']
el('ramp').style.background='linear-gradient(90deg,'+palette.join(',')+')'
const colors=palette.map(hex=>[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)))
const lut=Array.from({length:256},(_,n)=>{
 const v=n/255*(colors.length-1),i=Math.min(Math.floor(v),colors.length-2)
 return 'rgb('+colors[i].map((c,k)=>Math.round(c+(colors[i+1][k]-c)*(v-i))).join(',')+')'
})
let worker,layout,speed,frames=[],frame=0,follow=true,timer
function draw(id,k,values){
 const ctx=el(id).getContext('2d')
 ctx.setTransform(1,0,0,1,0,0)
 ctx.clearRect(0,0,1300,960)
 ctx.setLineDash([])
 const height=k?48:64,top=8+(64-height)/2
 ctx.setTransform(12,0,0,12,26,top*12)
 const arrows=[]
 layout[k].forEach(([x,v,h],i)=>{
   const y=k?height-v-h:v
   ctx.fillStyle=lut[Math.min(255,Math.round(values[3*i]/speed*255))]
   ctx.fillRect(x,y,h,h)
   if(el('showMesh').checked){
     ctx.lineWidth=.085;ctx.strokeStyle='#d8ffff48';ctx.strokeRect(x,y,h,h)
   }
   if(x%4===0&&v%4===0)arrows.push([x+h/2,y+h/2,values[3*i+1],values[3*i+2]*(k?-1:1)])
 })
 if(el('showArrows').checked)for(const [x,y,u,v] of arrows){
   const mag=Math.hypot(u,v)
   if(mag<speed*.015)continue
   ctx.save();ctx.translate(x,y);ctx.rotate(Math.atan2(v,u))
   ctx.strokeStyle=mag>speed*.6?'#002741d9':'#ecffffbd'
   ctx.lineWidth=.19;ctx.beginPath();ctx.moveTo(-1.15,0);ctx.lineTo(1.15,0)
   ctx.lineTo(.52,-.48);ctx.moveTo(1.15,0);ctx.lineTo(.52,.48);ctx.stroke();ctx.restore()
 }
 ctx.strokeStyle='#8fb1c7';ctx.lineWidth=.15;ctx.strokeRect(0,0,104,height)
 ctx.fillStyle='#f5fffa';ctx.fillRect(-.64,height/2-(k?2:12),.8,k?4:24)
 ctx.font='3.15px system-ui';ctx.fillStyle='#c1dbe8';ctx.textAlign='center'
 for(const x of [24,52]){
   ctx.strokeStyle='#fffbd5bd';ctx.setLineDash([.75,.7]);ctx.lineWidth=.26
   ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,height);ctx.stroke()
   ctx.fillText(x+' mm',x,-1.6)
 }
 ctx.textAlign='left';ctx.fillText('0',0,-1.6)
 ctx.textAlign='right';ctx.fillText('104 mm',104,-1.6)
}
function render(){
 const f=frames[frame]
 if(!f)return
 el('seek').value=frame
 el('time').textContent=f.time.toFixed(2)+' s'
 el('steps').textContent=f.steps+' 步　/　'+(frames.length-1)*20+' ms 已解算'
 draw('top',0,f.slices[0]);draw('side',1,f.slices[1])
 const metric=(label,v,note)=>'<div><small>'+label+'</small><b>'+v.toFixed(2)+' <em>cm/s</em></b><small>'+note+'</small></div>'
 el('metrics').innerHTML=metric('喷口轴向速度',speed,'开口 24 × 4 格')+f.sections.map(s=>metric(Math.round(s.cm*10)+' mm 处峰速',s.peak,'净流量 '+s.flow.toFixed(2)+' L/h')).join('')
}
function stop(){
 clearInterval(timer);timer=null;el('play').textContent='回放'
}
el('play').onclick=()=>{
 if(timer){stop();return}
 follow=false
 if(frame===frames.length-1)frame=0
 el('play').textContent='暂停';render()
 timer=setInterval(()=>{
   if(frame>=frames.length-1){stop();follow=true;return}
   frame++;render()
 },125)
}
el('seek').oninput=e=>{stop();frame=+e.target.value;follow=frame===frames.length-1;render()}
el('showMesh').onchange=el('showArrows').onchange=render
const url=URL.createObjectURL(new Blob([JET_WORKER],{type:'text/javascript'}))
function start(){
 worker?.terminate();stop()
 frames=[];frame=0;follow=true
 el('seek').max=0;el('play').disabled=true
 el('status').textContent='正在划分网格'
 el('metrics').replaceChildren()
 for(const id of ['top','side'])el(id).width=1300
 el('time').textContent='0.00 s';el('steps').textContent='正在初始化'
 const flow=+el('flow').value,spread=+el('spread').value
 el('info').textContent=flow+' L/h　·　全角 '+spread+'°'
 const w=worker=new Worker(url)
 w.onerror=()=>{if(w===worker)el('status').textContent='计算中断，请重新计算'}
 w.onmessage=({data})=>{
   if(w!==worker)return
   if(data.layout){
     layout=data.layout;speed=data.speed
     el('info').textContent+='　·　'+data.cells.toLocaleString('en-US')+' 个有效格'
     el('max').textContent='≥ '+speed.toFixed(1)
     return
   }
   const n=frames.push(data)-1
   el('seek').max=n;el('play').disabled=n<1
   if(follow)frame=n
   render()
   el('status').textContent='求解中　'+Math.round(n*2.5)+'%'
   if(n===40){el('status').textContent='计算完成　·　0.80 s';w.terminate()}
 }
 w.postMessage({flow,spread})
}
el('controls').onsubmit=e=>{e.preventDefault();start()}
start()
