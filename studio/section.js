// A front elevation of the rear compartment. Every arrow uses depth-averaged
// X/Y velocities at a grid column. No prescribed route enters the drawing.
export function elevation(canvas,s,meta,data,report){
 const ctx=canvas.getContext('2d'),W=1000,H=750
 if(canvas.width!==2*W){canvas.width=W*2;canvas.height=H*2}
 ctx.setTransform(2,0,0,2,0,0)
 ctx.fillStyle='#f5f9fb';ctx.fillRect(0,0,W,H)

 const profile=s.ui.profile,[start,z]=profile.z
 const [l,h]=s.domain.size,level=s.domain.level
 const k=Math.min(860/l,555/h),X=x=>500+(x-l/2)*k,Y=y=>660-y*k
 const {nx,ny,nz,step:[dx,dy,dz],sx,sy}=meta.g
 function text(t,x,y,size,col='#284555',weight=550,align='center'){
   ctx.font=weight+' '+size+'px system-ui, sans-serif';ctx.fillStyle=col;ctx.textAlign=align;ctx.fillText(t,x,y)
 }
 function rect(x,y,w,b,col){
   ctx.fillStyle=col;ctx.fillRect(X(x),Y(y+b),w*k,b*k)
 }
 function segment(x,y,u,v,col,w){
   ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(u,v);ctx.strokeStyle=col;ctx.lineWidth=w;ctx.stroke()
 }
 text(profile.name||'正剖面',X(0),38,24,'#153746',700,'left')
 text('沿前后方向取平均  ·  箭头显示平面流向',X(l),38,17,'#547080',450,'right')
 rect(0,0,l,h,'white')
 rect(0,0,l,level,'#e2f2f8')
 const skipX=Math.max(1,Math.round(2.15/dx)),skipY=Math.max(1,Math.round(2.15/dy))
 for(let x=1;x<=nx;x++)for(let y=1;y<=ny;y++){
   let u=0,v=0,n=0
   for(let b=1;b<=nz&&(b-.5)*dz<z;b++){
     if((b-.5)*dz<start)continue
     const i=x+y*sy+b*sx
     if(meta.wet[i]){n++;u+=data[3*i];v+=data[3*i+1]}
   }
   if(!n){rect((x-1)*dx,(y-1)*dy,dx+.015,dy+.015,'#527283');continue}
   u/=n;v/=n
   const speed=Math.hypot(u,v)
   const f=Math.min(1,Math.sqrt(speed/4))
   rect((x-1)*dx,(y-1)*dy,dx+.015,dy+.015,'rgba(34,187,182,'+f*.52+')')
   if((x-1)%skipX||(y-1)%skipY||speed<.025)continue
   const px=X(dx*(x-.5)),py=Y(dy*(y-.5)),r=4+7*f
   ctx.save();ctx.translate(px,py);ctx.rotate(Math.atan2(-v,u))
   const c=f>.68?'#005754':'#22699a'
   segment(-r,0,r,0,c,1.65)
   segment(r,0,r-5,-3.6,c,1.9);segment(r,0,r-5,3.6,c,1.9)
   ctx.restore()
 }
 segment(X(0),Y(level),X(l),Y(level),'#179eaa',2)
 for(const o of s.objects)if(o.profile&&!o.disabled&&o.role==='solid'){
   const [x,y]=o.position,[w,b]=o.size
   rect(x-w/2,y-b/2,w,b,o.color)
 }
 ctx.strokeStyle='#395867';ctx.lineWidth=3;ctx.strokeRect(X(0),Y(h),l*k,h*k)
 for(let t=0;t<=h;t+=h/8)text(+t.toFixed(2),X(0)-13,Y(t)+5,14,'#526c7d',450,'right')
 const tag=(txt,x,y,c)=>{const px=X(x),py=Y(y);ctx.fillStyle=c;ctx.beginPath();ctx.roundRect(px-52,py-16,104,32,7);ctx.fill();text(txt,px,py+6,16,'white',650)}
 for(const l of profile.labels||[]){
   if(l.y!=null)tag(l.text,l.x,l.y,l.color||'#2876b1')
   else text(l.text,X(l.x),Y(h)-14,17,'#274254')
 }
 text(profile.note||'',X(0),700,18,'#234b63',600,'left')
 text('色深表示平面流速  0 – 4+ cm/s',X(l),700,17,'#436175',450,'right')
 text('固定水位 '+level.toFixed(1)+' cm     /     '+report.time.toFixed(2)+' s',X(0),730,16,'#527083',450,'left')
}
