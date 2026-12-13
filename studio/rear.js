// All lengths in cm, Y up, Z toward the front pane.
export function rearTank(d={}){
 const {flow=600,level=36,gap=4,crest=32,depth=15,angle=-12}=d
 const z=depth,objects=[]
 if(!(z>=10&&z<=22&&gap>=1&&gap<=12&&crest>gap&&crest<level&&level<=40&&level>=15))throw Error('请检查背滤深度、底缝、翻水板高度与水位')
 const box=(id,name,x,y,b,w,h,l,color,style)=>objects.push({id,type:'box',name,position:[x+w/2,y+h/2,b+l/2],size:[w,h,l],color,style})
 const wall=(id,name,x,y,w,h)=>box(id,name,x,y,z,w,h,1,'#416679','divider')
 wall('wallLeft','进水窗左框',0,0,2,40)
 wall('sill','进水窗下沿',2,0,12,level-4)
 wall('wallMain','主缸隔板',14,0,46,40)
 for(const [i,x] of [16,39].entries()){
   box('under'+i,'下通板 '+(i+1),x,gap,0,1,40-gap,z,'#15567d','under')
   box('over'+i,'上翻板 '+(i+1),x+5,0,0,1,crest,z,'#009585','over')
 }
 objects.push({id:'return',name:'主缸回水',type:'inlet',position:[53,level-4,z+4],rotation:[0,-138,angle],diameter:3.6,flow,style:'return'},
  {id:'pickup',name:'泵仓吸水',type:'outlet',position:[52,5,z/2],rotation:[0,0,90],diameter:5,flow,style:'pickup'})
 return {name:'三仓背滤缸 · 60 × 40 × 40',rear:true,domain:{shape:'box',size:[60,40,40],level},settings:{resolution:60},objects}
}
