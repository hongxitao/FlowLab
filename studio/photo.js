export function aquarium(){
const flow=450
let objects=[
 {id:'bar',type:'inlet',name:'雨淋管 · 回水',position:[34.2,21.6,4.3],rotation:[0,-90,22],diameter:.3,flow,spray:{length:12.4,holes:12,bodyRadius:.73}},
 {id:'suction',type:'outlet',name:'过滤吸水',position:[17.4,14.4,4.8],rotation:[0,0,90],flow,diameter:2.4,skimmer:15},
 {id:'heater',type:'box',name:'右后侧加热棒',style:'heater',position:[56.3,16.6,3.6],size:[3.45,27.2,3.1],color:'#202326'},
 {id:'sand',type:'box',name:'深色底床',position:[30,1.4,15],size:[60,2.8,30],color:'#453029'},
 {id:'pink',type:'polygon',name:'粉砂铺面',position:[27.8,2.82,14.8],size:[50,.34,26],color:'#fb9b79',role:'reference',points:[[3,0],[15,1],[29,0],[40,4],[51,14],[50,20],[52,24],[43,23],[39,25],[23,26],[8,25],[2,24],[3,21],[0,19],[1,10]]},
 ...[[42,5,12,16,5.2,11,-7,-5],[48,5,14,10,5.6,10,-10,13],[43,7,13,17,3.3,12,5,8],[45,8.8,12,16,2.7,11,7,4],[46,10,12,13,2,9,-8,4],[39,9.4,13,9,2.5,8,17,-9],[32,4.1,8,12,3.8,8,-10,4]].map(([x,y,z,l,h,w,r,a],i)=>({id:'slate'+i,type:'rock',name:i===6?'后景小石':'右侧层岩 '+(i+1),position:[x,y,z],size:[l,h,w],rotation:[2,r,a],color:['#76664a','#948257','#726448','#a59a65','#bfb673','#ada267','#86654e'][i]})),
 ...[[8,11,8,6],[11.6,7,15,7.7],[14.3,12,11,7],[18.4,10,12.5,7.8],[13,16.3,5.3,6.6],[19,16,6,7],[23.5,12.8,7.7,8],[25.8,17,5,7.6],[28.6,8.7,6,5.7],[33.7,6.4,10,6.5],[37.8,5,11,6.4],[44,4,8.5,6.2],[48,5,8.2,6],[50,26.8,3.2,4.3]].map(([x,z,h,b],i)=>({id:'plant'+i,type:'plant',name:(i===13?'前景小草':i<9?'左侧草丛 ':'后排水草 ')+(i===13?'':i+1),position:[x,2.9,z],size:[b,h,b],style:i===13?'leaf':'feather',drag:1.5})),
 ...[[30,29,23,'前上方'],[30,6,23,'前排近底'],[14,8,10,'左侧草内'],[44,6,3,'石景背后'],[55,6,22,'右前角']].map(([x,y,z,name],i)=>({id:'p'+i,name,type:'probe',position:[x,y,z],hidden:true}))
]
return ({name:'尼特利 2 号 · 我的草缸',photo:true,confirmedTankCm:{length:60,width:30,height:35},domain:{size:[60,35,30],shape:'box',level:32},settings:{resolution:48},objects})
}
