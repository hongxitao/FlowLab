import {simulation} from './sim.js'
let sim,timer,stamp=0,last=0,budget=0,speed=1,until=0
function send(done=false){
 const report=sim.result(),data=sim.data.slice()
 postMessage({report,data,done},[data.buffer]);last=performance.now()
}
function loop(){
 try{
   const now=performance.now()
   budget=Math.min(.28,budget+(now-stamp)*.001*speed)
   stamp=now
   while((until||budget>0)&&performance.now()-now<32){
     if(until&&sim.time>=until-1e-8)return send(true)
     budget-=sim.next(until?until-sim.time:Infinity)
   }
   if(performance.now()-last>(until?125:55))send()
   timer=setTimeout(loop,until||budget>0?1:10)
 }catch(e){postMessage({error:e.message})}
}
onmessage=({data:m})=>{
 if(m.track){
   try{
     const replay=sim.track(m.track,true)
     postMessage({replay,seq:m.seq},[replay.paths.buffer,replay.states.buffer,replay.jumps.buffer])
   }catch(e){postMessage({seq:m.seq,trackError:e.message})}
   return
 }
 clearTimeout(timer)
 try{
   speed=m.speed||1;until=m.until||0;budget=0
   if(m.scene){
     sim=simulation(m.scene)
     postMessage({meta:sim.meta})
     if(m.warm)for(let i=0;i<18;i++)sim.next()
     send()
   }
   if(m.step)sim.next()
   if(m.run){stamp=performance.now();loop()}else send()
 }catch(e){postMessage({error:e.message})}
}
