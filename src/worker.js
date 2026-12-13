import {create} from './model.js'
const module=new WebAssembly.Module(Uint8Array.from(atob(WASM),c=>c.charCodeAt(0)))
let target=0,sim,id,running=false,speed=1,stamp=0,last=0,budget=0,timer
function send(done=false){
  const data=sim.snapshot().slice()
  postMessage({id,done,data,time:sim.time,steps:sim.steps},[data.buffer])
  last=performance.now()
}
function loop(){
  try{
    const now=performance.now()
    budget=Math.min(.2,budget+(now-stamp)*.001*speed)
    stamp=now
    if(target){
      do{
        const remaining=target-sim.time
        if(remaining<1e-8){target=0;running=false;send(true);return}
        sim.step(remaining)
      }while(performance.now()-now<24)
    }else while(budget>0 && performance.now()-now<23) budget-=sim.step()
    if(performance.now()-last>(target?135:40))send()
    timer=setTimeout(loop,target||budget>0?0:6)
  }catch(e){running=false;postMessage({id,error:e.message})}
}
onmessage=({data:m})=>{
  clearTimeout(timer)
  try{
    if(m.reset){
      target=m.target||0;id=m.id
      sim=create(module,m.s)
      budget=0
      send()
    }else if(m.s)sim.configure(m.s)
    if(!m.run)target=0
    if(m.single)sim.step()
    if(!m.run)send()
    running=m.run;speed=m.speed;stamp=performance.now()
    if(running)loop()
  }catch(e){running=false;postMessage({id,error:e.message})}
}
