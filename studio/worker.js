import {simulation} from './sim.js'
let sequence=0,pending=0,version,sim,timer,stamp=0,last=0,budget=0,speed=1,until=0
function send(done=false){
 const report=sim.result(),data=sim.data.slice()
 const dye=sim.dye.snapshot()
 if(dye)report.dye=dye.stats
 if(sim.particles)report.liveWaste=sim.particles.snapshot()
 if(version!==sim.meta.version){version=sim.meta.version;postMessage({meta:sim.meta})}
 // Live playback should not get far ahead of a slow renderer. Timed runs
 // can compute uninterrupted because only the final frame is required.
 pending=done||until?0:++sequence
 postMessage({report,data,done,frame:pending,dye:dye?.pixels},dye?[data.buffer,dye.pixels.buffer]:[data.buffer]);last=performance.now()
}
function loop(){
 try{
   if(pending){timer=setTimeout(loop,12);return}
   const now=performance.now()
   budget=Math.min(.28,budget+(now-stamp)*.001*speed)
   stamp=now
   while((until||budget>0)&&performance.now()-now<32){
     if(!until&&sim.link&&sim.time>=sim.link.model.seconds-1e-8)return send(true)
     if(until&&sim.time>=until-1e-8)return send(true)
     budget-=sim.next(until?until-sim.time:Infinity)
   }
   if(performance.now()-last>(until?125:55))send()
   timer=setTimeout(loop,until||budget>0?1:10)
 }catch(e){postMessage({error:e.message})}
}
onmessage=({data:m})=>{
 if(m.ack){if(m.ack===pending)pending=0;return}
 if(m.dye){
   try{
     const {clear,position,color,radius}=m.dye
     if(clear)sim.dye.clear()
     else if(m.dye.returns)sim.dye.doseReturns(color,m.dye.seconds,m.dye.portId)
     else sim.dye.inject(position,color,radius)
     send()
   }catch(e){postMessage({dyeError:e.message})}
   return
 }
 if(m.track){
   try{
     const replay=sim.track(m.track,true)
     postMessage({replay,seq:m.seq},[replay.paths.buffer,replay.states.buffer,replay.jumps.buffer])
   }catch(e){postMessage({seq:m.seq,trackError:e.message})}
   return
 }
 clearTimeout(timer);pending=0
 try{
   speed=m.speed||1;until=m.until||0;budget=0
   if(m.scene){
     sim=simulation(m.scene)
     version=sim.meta.version;postMessage({meta:sim.meta})
     if(m.warm&&!sim.link)for(let i=0;i<(sim.meta.g.refinement?3:18);i++)sim.next()
     send()
   }
   if(m.step)sim.next()
   if(m.run){stamp=performance.now();loop()}else send()
 }catch(e){postMessage({error:e.message})}
}
