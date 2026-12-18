var Cl=(o,e)=>()=>{try{return e||o((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};var Gl=Cl((Ag,Hl)=>{"use strict";Hl.exports=function o(e,t){if(e===t)return!0;if(e&&t&&typeof e=="object"&&typeof t=="object"){if(e.constructor!==t.constructor)return!1;var n,s,r;if(Array.isArray(e)){if(n=e.length,n!=t.length)return!1;for(s=n;s--!==0;)if(!o(e[s],t[s]))return!1;return!0}if(e.constructor===RegExp)return e.source===t.source&&e.flags===t.flags;if(e.valueOf!==Object.prototype.valueOf)return e.valueOf()===t.valueOf();if(e.toString!==Object.prototype.toString)return e.toString()===t.toString();if(r=Object.keys(e),n=r.length,n!==Object.keys(t).length)return!1;for(s=n;s--!==0;)if(!Object.prototype.hasOwnProperty.call(t,r[s]))return!1;for(s=n;s--!==0;){var i=r[s];if(!o(e[i],t[i]))return!1}return!0}return e!==e&&t!==t}});var Xl=Cl(da=>{"use strict";Object.defineProperty(da,"__esModule",{value:!0});var Wl=Gl();Wl.code='require("ajv/dist/runtime/equal").default';da.default=Wl});var la={floss:{name:"\u7269\u7406\u68C9",resistance:55,capturePct:42,color:"#089baf"},sponge:{name:"\u751F\u5316\u68C9",resistance:18,capturePct:9,color:"#4161bb"},rings:{name:"\u9676\u74F7\u73AF",resistance:7,capturePct:1,color:"#ca823c"},custom:{name:"\u81EA\u5B9A\u4E49\u6EE4\u6750",resistance:10,capturePct:0,color:"#7572b8"}};function Us(o="floss"){if(!Object.hasOwn(la,o))throw Error("\u672A\u77E5\u6EE4\u6750\u7C7B\u578B");let{name:e,...t}=la[o];return{...t,material:o,clogging:0,axis:"y",opacity:.36,role:"reference"}}function ca(o){let[e,,t]=o.size;return{count:300,seconds:60,seed:42,settling:.5,lift:2,release:"volume",center:[e/2,o.level/2,t/2],size:[e,o.level,t],entry:"",returnId:""}}function Il(o){let e=(n,s)=>{if(!n)throw Error(s)},t=(n,s,r)=>Number.isFinite(n)&&n>=s&&n<=r;for(let n of o.objects)n.type==="media"&&(e(n.networkOnly==null||typeof n.networkOnly=="boolean","networkOnly \u5E94\u4E3A\u5E03\u5C14\u503C"),e(Object.hasOwn(la,n.material)&&["x","y","z"].includes(n.axis)&&n.role==="reference","\u6EE4\u6750\u9700\u8981\u6750\u6599\u3001\u5C40\u90E8\u8FC7\u6C34\u8F74\u4E0E reference \u7528\u9014"),e(t(n.clogging,0,100)&&t(n.resistance,0,500)&&t(n.capturePct,0,100),"\u6EE4\u6750\u963B\u529B\u5E94\u4E3A 0\u2013500\uFF0C\u5835\u585E\u548C\u6BCF\u5398\u7C73\u622A\u7559\u7387\u4E3A 0\u2013100%"));if(o.hydraulics!=null){let n=o.hydraulics;e(n&&typeof n=="object"&&!Array.isArray(n),"hydraulics \u5E94\u4E3A\u5BF9\u8C61"),n.staticHead??=0,n.pipeHead??=0,e(t(n.staticHead,0,1e5)&&t(n.pipeHead,0,1e5),"\u9759\u626C\u7A0B\u548C\u7BA1\u635F\u5E94\u4E3A\u975E\u8D1F\u5398\u7C73\u6570");let s=n.curve;e(Array.isArray(s)&&s.length>=2&&s.length<=32&&s.every((r,i)=>Array.isArray(r)&&r.length===2&&t(r[0],0,1e6)&&t(r[1],0,1e5)&&(!i||r[0]>s[i-1][0]&&r[1]<s[i-1][1]))&&s[0][0]===0&&s.at(-1)[1]===0,"\u6CF5\u66F2\u7EBF\u6309 [L/h,cm] \u4ECE\u96F6\u6D41\u91CF\u5230\u96F6\u626C\u7A0B\uFF0C\u6D41\u91CF\u9012\u589E\u4E14\u626C\u7A0B\u9012\u51CF")}if(o.tracking!=null){let n=o.tracking;e(n&&typeof n=="object"&&!Array.isArray(n),"tracking \u5E94\u4E3A\u5BF9\u8C61");let s=o.tracking={...ca(o.domain),...n};e(["volume","bottom","point"].includes(s.release)&&[s.size,s.center].every(r=>Array.isArray(r)&&r.length===3&&r.every(Number.isFinite))&&s.size.every(r=>r>0),"\u8BF7\u68C0\u67E5\u6295\u653E\u65B9\u5F0F\u3001\u4E2D\u5FC3\u548C\u5C3A\u5BF8"),e(Number.isInteger(s.count)&&t(s.count,1,3e3)&&t(s.seconds,.1,300)&&Number.isInteger(s.seed)&&t(s.seed,0,2147483647),"\u9897\u7C92\u6570 1\u20133000\uFF0C\u8FFD\u8E2A\u65F6\u957F 0.1\u2013300 \u79D2\uFF0C\u79CD\u5B50\u4E3A\u975E\u8D1F\u6574\u6570"),e(t(s.settling,0,50)&&t(s.lift,0,100),"\u6C89\u901F 0\u201350\u3001\u8D77\u52A8\u6D41\u901F 0\u2013100 cm/s"),e([s.entry,s.returnId].every(r=>typeof r=="string"&&/^[a-zA-Z0-9_.-]{0,64}$/.test(r)),"\u65E0\u6548\u5165\u6EE4\u65AD\u9762\u6216\u56DE\u6C34\u53E3 ID")}}function In(o){return o.resistance*(1+9*(o.clogging/100)**2)}function Nl(o,e){let t=o.objects.reduce((a,l)=>a+(l.type==="inlet"&&!l.disabled?l.flow:0),0),n=o.hydraulics;if(n&&!t)throw Error("\u6CF5\u66F2\u7EBF\u9700\u8981\u6709\u8BBE\u5B9A\u6D41\u91CF\u7684\u8FDB\u6C34\u53E3");let r=e.map(({o:a})=>{let l="xyz".indexOf(a.axis),c=a.size[l],u=a.size.reduce((d,m)=>d*m,1)/c;return{id:a.id,rate:In(a),length:c,area:u}}).reduce((a,l)=>a+l.rate*l.length/(3.6*l.area*981),0),i=t;if(n){let a=n.curve,l=0,c=a.at(-1)[0];for(let u=0;u<54;u++){let d=(l+c)/2,m=a.findIndex(C=>C[0]>=d),[y,b]=a[m-1],[w,T]=a[m];b+(T-b)*(d-y)/(w-y)>n.staticHead+n.pipeHead*(d/t)**2+r*d?l=d:c=d}i=l}return{mode:n?"curve":"fixed",ratedLh:t,flowLh:i,mediaHeadCm:r*i,systemHeadCm:n?n.staticHead+n.pipeHead*(i/t)**2+r*i:null}}var Dl={loop:"\u5916\u7F6E\u6EE4\u6876 \xB7 \u95ED\u8DEF",hob:"\u58C1\u6302\u8FC7\u6EE4",tray:"\u5468\u8F6C\u7BB1\u4E0A\u6EE4",sidebox:"\u4FA7\u6EE4\u6A21\u5757",rearbox:"\u80CC\u6EE4\u6A21\u5757",ports:"\u72EC\u7ACB\u8FDB\u6392\u6C34",rear:"\u4E09\u4ED3\u80CC\u6EE4",sump:"\u6EA2\u6D41\u5E95\u6EE4",backpack:"\u8679\u5438\u80CC\u5305\u8F6C\u5E95\u6EE4",siphon:"\u76F4\u7BA1\u8679\u5438",custom:"\u81EA\u5B9A\u4E49\u6C34\u8DEF"},kl={auto:"\u81EA\u52A8",fixed:"\u56FA\u5B9A\u6C34\u9762",wave:"\u5C0F\u5E45\u81EA\u7531\u9762"},Nn=o=>o.settings.surface==="wave"||(o.settings.surface??"auto")==="auto"&&o.settings.motion!=="none",dh=(o,e)=>Object.hasOwn(o,e),Ie=(o,e)=>{if(!o)throw Error(e)},Ll=o=>typeof o=="string"&&/^[\w.-]{1,64}$/.test(o),Te=(o,e,t,n)=>Ie(Number.isFinite(o)&&o>=e&&o<=t,n+" \u5E94\u5728 "+e+" \u81F3 "+t+" \u4E4B\u95F4"),Ai=(o,e)=>o.objects.find(t=>t.id===e&&!t.disabled),qi=(o,e)=>o.objects.filter(t=>t.type===e&&!t.disabled);function fh(o){if(["sill","under0","over0","under1","over1","pickup","return"].every(n=>Ai(o,n)))return"rear";let e=qi(o,"inlet"),t=qi(o,"outlet");return e.length===1&&t.length===1&&e[0].flow===t[0].flow?"loop":"ports"}var Ti=["hob","tray","sidebox","rearbox"],Os=["sump","backpack","siphon"],qt=o=>!!o.water&&(o.water.coupled??(o.water.particles||Os.includes(o.water.preset)||Ti.includes(o.water.preset)))&&!Nn(o);function Ln(o,e=fh(o)){let t={preset:e,seconds:90};if(e==="loop"&&(t.capturePct=0),Ti.includes(e)){let[n,s,r]=o.domain.size,i=o.domain.level,a=e==="sidebox"||e==="rearbox",l=e==="tray",c=a?(e==="sidebox"?r:n)*Math.min(10,n*.2,r*.4):Math.min(n*r*.6,l?900:150);Object.assign(t,{sumpArea:c,sumpHeight:a?s:l?25:14,sumpLevel:a?i:l?12:9,crest:a?Math.max(0,i-1):l?10:8,width:Math.min(10,n,r),diameter:3,base:a?0:l?s+4:Math.max(0,s-7),capturePct:0})}if(["siphon","sump","backpack"].includes(e)&&Object.assign(t,{seconds:180,base:75,sumpArea:800,sumpHeight:35,sumpLevel:20,diameter:2,cutoff:5,crest:Math.max(0,o.domain.level-1),width:12,breakLevel:Math.max(0,o.domain.level-3),returnDiameter:1.6,stopAt:20,restartAt:55,...e==="siphon"?{primed:!0}:e==="backpack"?{primed:!0,uDiameter:2.5,retention:9,mouth:3,boxArea:120}:{}}),e==="custom"){let n=Fl(o,Ln(o,"ports"));t.tanks=n.tanks,t.links=n.links}return t}function Fl(o,e){let[t,n,s]=o.domain.size,r=o.domain.level,i=(h,f,g,_=r,v=n,A=0)=>({id:h,name:f,area:g,level:_,height:v,base:A}),a=i("main","\u4E3B\u7F38",e.area??t*s*(o.domain.shape==="cylinder"?Math.PI/4:1));o.domain.shape!=="custom"&&(a.rect=[0,0,t,s],o.domain.shape==="cylinder"&&(a.round=!0));let l=qi(o,"inlet"),c=qi(o,"outlet");if(e.preset==="custom")return{tanks:structuredClone(e.tanks),links:structuredClone(e.links)};if(e.preset==="ports")return{tanks:[a],links:[...l.map(h=>({id:h.id,type:"fill",to:"main",flow:h.flow,returnId:h.id})),...c.map(h=>({id:h.id,type:"drain",from:"main",flow:h.flow,intake:h.id,cutoff:h.position[1]}))]};let u=l[0],d=c[0];(e.preset==="loop"||e.preset==="rear")&&Ie(l.length===1&&c.length===1,"\u8BE5\u65B9\u6848\u9700\u8981\u4E00\u4E2A\u8FDB\u6C34\u53E3\u548C\u4E00\u4E2A\u5438\u53E3\uFF0C\u591A\u56DE\u8DEF\u8BF7\u7528\u81EA\u5B9A\u4E49\u6C34\u8DEF");let m=l.length===1&&c.length===1?{returnId:u.id,intake:d.id}:{},y={id:"pump",type:"pump",from:"end",to:"main",flow:e.flow??u?.flow??1500,...m};if(e.preset==="loop")return{tanks:[a],links:[{...y,type:"loop",from:"main",cutoff:d.position[1],capturePct:e.capturePct??0}]};if(Ti.includes(e.preset)){Ie(u&&d,"\u8FC7\u6EE4\u6A21\u5757\u9700\u8981\u8FDB\u51FA\u6C34\u53E3");let h=["sidebox","rearbox"].includes(e.preset),f=i("filter",Dl[e.preset],e.sumpArea,e.sumpLevel,e.sumpHeight,e.base),g=Math.min(t,Math.sqrt(e.sumpArea*2));f.rect=e.preset==="sidebox"?[t,0,e.sumpArea/s,s]:e.preset==="rearbox"?[0,-e.sumpArea/t,t,e.sumpArea/t]:e.preset==="tray"?[(t-g)/2,(s-e.sumpArea/g)/2,g,e.sumpArea/g]:[Math.min(Math.max(0,d.position[0]-g/2),t-g),-e.sumpArea/g,g,e.sumpArea/g],f.schematic=!0;let _={id:"overflow",type:"weir",width:e.width,crest:e.crest,limitArea:Math.PI*e.diameter**2/4},v={id:"pump",type:"pump",flow:y.flow,capturePct:e.capturePct??0};return{tanks:[a,f],links:h?[{..._,from:"main",to:"filter",intake:d.id},{...v,from:"filter",to:"main",returnId:u.id,cutoff:e.cutoff??Math.min(5,e.sumpLevel*.5)}]:[{...v,from:"main",to:"filter",intake:d.id,cutoff:e.cutoff??d.position[1]},{..._,from:"filter",to:"main",returnId:u.id}]}}if(e.preset==="rear"){let[h,f,g,_,v]=["sill","under0","over0","under1","over1"].map(S=>Ai(o,S));Ie([h,f,g,_,v].every(S=>S?.type==="box"&&S.rotation.every(D=>D===0)),"\u80CC\u6EE4\u9884\u8BBE\u9700\u8981\u6807\u51C6\u8FDB\u6C34\u7A97\u548C\u56DB\u5757\u7AD6\u76F4\u9694\u677F");let A=f.size[2],R=(S,D,$)=>S.position[D]+$*S.size[D]/2,k=[R(f,0,-1),R(g,0,-1)-R(f,0,1),R(_,0,-1)-R(g,0,1),R(v,0,-1)-R(_,0,1),t-R(v,0,1)];a.area=t*(s-R(h,2,1));let P=["first","rise1","middle","rise2","end"],I=[a,...k.map((S,D)=>i(P[D],["\u8FDB\u6C34\u4ED3","\u4E0A\u5347\u9053 1","\u6EE4\u6750\u4ED3","\u4E0A\u5347\u9053 2","\u6CF5\u4ED3"][D],S*A))],L=R(h,2,1);a.rect=[0,L,t,s-L];let O=[0,...[f,g,_,v].map(S=>R(S,0,1))];for(let S=0;S<5;S++)I[S+1].rect=[O[S],0,k[S],A];let X=(S,D,$,Z,oe)=>({id:S,type:"weir",from:D,to:$,crest:R(Z,1,1),width:oe}),V=(S,D,$,Z,oe)=>({id:S,type:"opening",from:D,to:$,area:A*R(Z,1,-1),height:R(Z,1,-1),...Ai(o,oe)?{media:[oe]}:{}}),M=[X("window","main","first",h,h.size[0]),V("under0","first","rise1",f,"pad"),X("over0","rise1","middle",g,A),V("under1","middle","rise2",_,"bio"),X("over1","rise2","end",v,A)];return R(h,1,-1)>1e-6&&M.push({id:"slot",type:"opening",from:"main",to:"first",area:h.size[0]*R(h,1,-1),height:R(h,1,-1)}),M.push({...y,cutoff:e.cutoff??d.position[1]}),{tanks:I,links:M}}a.base=e.base;let b=h=>Math.PI*h*h/4;Te(e.diameter,.01,500,"\u4E0B\u6C34\u5185\u5F84"),Te(e.returnDiameter,0,500,"\u56DE\u6C34\u5185\u5F84");let w=e.preset==="siphon"?{type:"siphon",area:b(e.diameter),cutoff:e.crest,primed:e.primed,cd:.55}:{type:"weir",width:e.width,crest:e.crest,limitArea:b(e.diameter)};delete y.intake;let T=d?{intake:d.id}:{},E=[{id:"down",from:"main",to:"end",...w,...T},{...y,cutoff:e.cutoff}];e.returnDiameter&&E.push({id:"back",from:"main",to:"end",type:"backflow",cutoff:e.breakLevel,area:b(e.returnDiameter),...u?{reverseId:u.id}:{}});let C=i("end","\u5E95\u6EE4\u4ED3",e.sumpArea,e.sumpLevel,e.sumpHeight),x=Math.sqrt(e.sumpArea*2),p=x/2;if(C.rect=[(t-x)/2,(s-p)/2,x,p],C.schematic=!0,e.preset==="backpack"){Te(e.uDiameter,.01,500,"U \u7BA1\u5185\u5F84");let h=Math.max(0,r-15),f=e.base+h,g=n-h;Te(e.retention,0,g,"\u4FDD\u6C34\u5830\u9AD8\u5EA6");let _=i("inner","\u7F38\u5185\u76D2",e.boxArea,Math.max(0,r-h-1.5),g,f),v=i("outer","\u7F38\u5916\u76D2",e.boxArea,Math.min(g,Math.max(e.retention,11)),g,f),A=Math.sqrt(e.boxArea),[R,,k]=d?.position||[t,0,s/2],P=Math.min(Math.max(0,k-A/2),Math.max(0,s-A)),I=R>=t/2;return _.rect=[I?t:-A,P,A,A],v.rect=[I?t+A:-2*A,P,A,A],_.schematic=v.schematic=!0,E.splice(0,1,{id:"entry",type:"weir",from:"main",to:"inner",crest:e.crest,width:e.width,...T},{id:"bridge",type:"siphon",from:"inner",to:"outer",cutoff:e.mouth,wetBoth:!0,primed:e.primed,area:b(e.uDiameter)},{id:"down",from:"outer",to:"end",...w,crest:e.retention}),{tanks:[a,_,v,C],links:E}}return{tanks:[a,C],links:E}}function Dn(o,e=o.water){if(Ie(e&&dh(Dl,e.preset),"\u8BF7\u9009\u62E9\u6C34\u8DEF\u65B9\u6848"),Os.includes(e.preset)||Ti.includes(e.preset)){let a=Ln(o,e.preset);delete a.stopAt,delete a.restartAt,e={...a,...e}}Te(e.warnCm??1,0,1e3,"\u9884\u8B66\u8DDD\u79BB / cm"),Te(e.seconds??90,.1,3600,"\u6C34\u4F4D\u65F6\u957F / s"),e.stopAt!=null&&Te(e.stopAt,0,3600,"\u505C\u7535\u65F6\u95F4"),e.restartAt!=null&&(Te(e.restartAt,0,3600,"\u6765\u7535\u65F6\u95F4"),Ie(e.restartAt>e.stopAt,"\u6765\u7535\u5E94\u665A\u4E8E\u505C\u7535")),["sump","siphon","backpack"].includes(e.preset)&&Te(e.base,0,1e4,"\u4E3B\u7F38\u5E95\u6807\u9AD8");for(let a of["coupled","particles"])e[a]!=null&&Ie(typeof e[a]=="boolean",a+" \u5E94\u4E3A\u5E03\u5C14\u503C");if(e.particles&&(Nn(o)||e.coupled===!1))throw Error("\u52A8\u6001\u9897\u7C92\u9700\u8981\u5F00\u542F\u5206\u4ED3\u8054\u7B97");if(e.coupled&&Nn(o))throw Error("\u5206\u4ED3\u8054\u7B97\u8BF7\u4F7F\u7528\u56FA\u5B9A\u6C34\u9762\u5E76\u5173\u95ED\u5BB9\u5668\u6643\u52A8");Ti.includes(e.preset)&&Te(e.diameter,.01,500,"\u8FC7\u6C34\u5185\u5F84");let{tanks:t,links:n}=Fl(o,e);Ie(Array.isArray(t)&&t.length&&t.length<=32&&Array.isArray(n)&&n.length<=80,"\u6C34\u8DEF\u9700\u8981 1\u201332 \u4E2A\u6C34\u4ED3\uFF0C\u6700\u591A 80 \u6761\u8FDE\u63A5");let s=new Map,r=new Set,i=new Set;for(let[a,l]of t.entries())Ie(Ll(l?.id)&&!s.has(l.id),"\u6C34\u4ED3 ID \u65E0\u6548\u6216\u91CD\u590D"),s.set(l.id,a),l.name=String(l.name||l.id).slice(0,45),l.base??=0,l.rect!=null&&Ie(Array.isArray(l.rect)&&l.rect.length===4&&l.rect.every((c,u)=>Number.isFinite(c)&&Math.abs(c)<=1e5&&(u<2||c>0)),"\u6C34\u4ED3 rect \u5E94\u4E3A [\u8D77\u70B9 X, \u8D77\u70B9 Z, \u957F, \u5BBD]\uFF0C\u957F\u5BBD\u9700\u4E3A\u6B63"),l.round!=null&&Ie(typeof l.round=="boolean","\u6C34\u4ED3 round \u5E94\u4E3A\u5E03\u5C14\u503C"),Te(l.area,.01,1e8,l.name+" \u9762\u79EF"),Te(l.height,.01,1e5,l.name+" \u9AD8\u5EA6"),Te(l.level,0,l.height,l.name+" \u521D\u59CB\u6C34\u6DF1"),Te(l.base,-1e5,1e5,"\u5E95\u6807\u9AD8");for(let a of n){Ie(Ll(a?.id)&&!r.has(a.id),"\u8FDE\u63A5 ID \u65E0\u6548\u6216\u91CD\u590D"),r.add(a.id);let l=a.type;Ie(["fill","drain","pump","loop","weir","opening","siphon","backflow"].includes(l),"\u672A\u77E5\u8FDE\u63A5 "+l),Ie((l==="fill"?a.from==null:s.has(a.from))&&(l==="drain"?a.to==null:s.has(a.to))&&a.from===a.to==(l==="loop"),a.id+" \u7684\u8D77\u6B62\u6C34\u4ED3\u65E0\u6548"),["fill","drain","pump","loop"].includes(l)&&Te(a.flow,0,1e7,a.id+" \u6D41\u91CF"),a.capturePct!=null&&Te(a.capturePct,0,100,"\u8FC7\u6EE4\u622A\u7559\u7387"),["pump","loop","drain","backflow","siphon"].includes(l)&&Te(a.cutoff??0,0,t[s.get(a.from)].height,a.id+" \u505C\u6D41\u6DF1\u5EA6"),l==="weir"&&(Te(a.crest,0,t[s.get(a.from)].height,"\u5830\u9876\u9AD8\u5EA6"),Te(a.width,.01,1e5,"\u5830\u5BBD")),l==="opening"&&(Te(a.sill??0,0,1e5,"\u5F00\u53E3\u5E95\u9AD8"),Te(a.height??1,.001,1e5,"\u5F00\u53E3\u9AD8\u5EA6")),["opening","backflow","siphon"].includes(l)&&Te(a.area,1e-4,1e8,"\u8FC7\u6D41\u9762\u79EF"),a.limitArea!=null&&Te(a.limitArea,1e-4,1e8,"\u4E0B\u6C34\u622A\u9762"),a.wetBoth!=null&&Ie(l==="siphon"&&typeof a.wetBoth=="boolean"&&(!a.wetBoth||(a.cutoff??0)<=t[s.get(a.to)].height),"\u53CC\u7AEF\u4FDD\u6C34\u6761\u4EF6\u65E0\u6548"),a.primed!=null&&Ie(typeof a.primed=="boolean","primed \u5E94\u4E3A\u5E03\u5C14\u503C"),Te(a.cd??.62,.001,1,"\u6D41\u91CF\u7CFB\u6570"),a.path!=null&&Ie(["weir","opening","pump","loop","siphon"].includes(l)&&!a.wetBoth&&Array.isArray(a.path)&&a.path.length>=2&&a.path.length<=64&&a.path.every(c=>Array.isArray(c)&&c.length===3&&c.every(u=>Number.isFinite(u)&&Math.abs(u)<=1e5)),a.id+" \u7684 path \u5E94\u4E3A 2\u201364 \u4E2A [X, \u6807\u9AD8, Z] \u5750\u6807"),a.media!=null&&Ie(l==="opening"&&Array.isArray(a.media)&&a.media.length<=32&&a.media.every(c=>Ai(o,c)?.type==="media"),"\u5F00\u53E3\u9700\u5F15\u7528\u542F\u7528\u7684\u6EE4\u6750"),a.reverseId!=null&&Ie(l==="backflow"&&["inlet","outlet"].includes(Ai(o,a.reverseId)?.type),"\u5012\u704C\u6C34\u53E3\u4E0D\u5B58\u5728"),(a.length!=null||a.lossK!=null)&&(Ie(["pump","loop","siphon","weir","backflow","opening"].includes(l),"\u8BE5\u8FDE\u63A5\u4E0D\u652F\u6301\u7BA1\u635F"),Te(a.length??0,0,1e6,"\u7BA1\u957F"),Te(a.lossK??0,0,1e6,"\u5C40\u90E8\u635F\u5931\u7CFB\u6570"),Te(a.friction??.03,0,1,"\u6CBF\u7A0B\u6469\u963B\u7CFB\u6570"),l==="pump"||l==="loop"?Te(a.diameter,.01,500,"\u6CF5\u7BA1\u5185\u5F84"):Ie(a.area||a.limitArea,"\u8BF7\u63D0\u4F9B\u7BA1\u8DEF\u8FC7\u6C34\u9762\u79EF"));for(let[c,u]of[["returnId","inlet"],["intake","outlet"]])if(a[c]!=null){let d=a[c];Ie(Ai(o,d)?.type===u&&!i.has(d)&&["pump","loop","weir","siphon","opening",u==="inlet"?"fill":"drain"].includes(l),"\u6C34\u53E3\u4E0D\u5B58\u5728\u3001\u7C7B\u578B\u4E0D\u7B26\u6216\u91CD\u590D\u7ED1\u5B9A "+d),i.add(d)}}if(qt({...o,water:e}))for(let a of[...qi(o,"inlet"),...qi(o,"outlet")])Ie(i.has(a.id)||n.some(l=>l.reverseId===a.id),"\u8054\u7B97\u9700\u5C06\u6C34\u53E3\u7ED1\u5B9A\u5230\u6C34\u8DEF\uFF1A"+a.name+"\uFF0C\u591A\u56DE\u8DEF\u8BF7\u9009\u62E9\u81EA\u5B9A\u4E49\u6C34\u8DEF");return o.hydraulics&&Ie(n.filter(a=>["pump","loop"].includes(a.type)).length===1,"\u6CF5\u66F2\u7EBF\u9700\u8981\u552F\u4E00\u7684\u5FAA\u73AF\u6CF5\uFF0C\u72EC\u7ACB\u8FDB\u6392\u6C34\u8BF7\u5148\u5173\u95ED\u6CF5\u66F2\u7EBF"),{tanks:t,links:n}}function ph(o,e,t,n){if(!o||!e)return e;let s=o.curve,r=0,i=s.at(-1)[0];for(let a=0;a<26;a++){let l=(r+i)/2,c=s.findIndex(b=>b[0]>=l),[u,d]=s[c-1],[m,y]=s[c];d+(y-d)*(l-u)/(m-u)>Math.max(0,o.staticHead+t)+o.pipeHead*(l/e)**2+mh(n,l)?r=l:i=l}return r}function Ul(o,e){let t=Math.sqrt(4*e/Math.PI);return(o.lossK??0)+(o.friction??.03)*(o.length??0)/t}function mh(o,e){if(!o.diameter)return 0;let t=Math.PI*o.diameter**2/4;return Ul(o,t)*(e/(3.6*t))**2/1962}function gh(o){let e=o.cd??.62,t=o.area??o.limitArea;return!t||!o.length&&!o.lossK?e:1/Math.sqrt(e**-2+Ul(o,t))}function ua(o){let e=o.size["xyz".indexOf(o.axis)],t=o.size.reduce((n,s)=>n*s)/e;return In(o)*e/(981*t)}function yh(o,e){return(e.media||[]).reduce((t,n)=>t+ua(Ai(o,n)),0)}var xh={stop:"\u505C\u7535",restart:"\u6765\u7535",spill:"\u6EA2\u6C34",dry:"\u5438\u53E3\u9732\u51FA / \u505C\u6D41",break:"\u65AD\u8679\u5438",unprimed:"\u672A\u704C\u6C34",stall:"\u626C\u7A0B\u4E0D\u8DB3"};function jt(o,e=o.water??Ln(o),t=!1,n=1/0,s=null){let{tanks:r,links:i}=Dn(o,e),a=t?0:e.seconds??(["sump","siphon","backpack"].includes(e.preset)?180:90),l=Math.min(n,a/180),c=r.length,u=i.length,d=Q=>r.findIndex(le=>le.id===Q),m=i.map(Q=>({q:Q,a:d(Q.from),b:d(Q.to),cd:gh(Q),k:yh(o,Q),primed:Q.primed??!0,locked:!1})),y=r.map(Q=>Q.area),b=r.map(Q=>Q.base),w=r.map(Q=>Q.level),T=[...w],E=[...w],C=r.map(()=>0),x=new Float64Array(c),p=new Float64Array(c),h=new Float64Array(u),f=[],g=[],_=new Set,v=[],A=e.warnCm??1,R=()=>w.reduce((Q,le,q)=>Q+le*y[q],0),k=R(),P=0,I=0,L=0,O=!1,X=0,V=0,M=0,S=(Q,le,q=P)=>{_.has(Q+":"+le)||(_.add(Q+":"+le),f.push({time:q,kind:Q,id:le,label:xh[Q]}))};function D(Q,le){let q=r[le].id,U=Q+":"+q;_.has(U)||(_.add(U),g.push({kind:Q,time:P,id:q,label:Q==="high"?"\u9AD8\u6C34\u4F4D\u9884\u8B66":"\u4F4E\u6C34\u4F4D\u9884\u8B66",depth:w[le]}))}let $=e.stopAt??1/0,Z=e.restartAt??1/0;for(;;){let Q=P>=$-1e-9&&P<Z-1e-9;if(Q!==O&&(O=Q,S(O?"stop":"restart","power"),!O))for(let U of m)U.locked&&_.delete("dry:"+U.q.id),U.locked=!1;if(A&&!t){for(let U=0;U<c;U++)r[U].height-w[U]<=A+1e-8&&D("high",U);for(let{q:U,a:ie}of m)U.flow>0&&["pump","loop","drain"].includes(U.type)&&w[ie]-(U.cutoff??0)<=A+1e-8&&D("low",ie)}let le=P>=a-1e-9,q=le?0:Math.min(.02,a-P,...[$,Z].map(U=>U>P+1e-9?U-P:1/0));x.fill(0),p.fill(0);for(let U=0;U<u;U++){let ie=m[U],{q:G,a:ee,b:W,cd:K,k:B}=ie,H=G.type,j=w[ee]+b[ee],Y=w[W]+b[W],z=j-Y,te=G.cutoff??0,J=0;if(H==="fill")J=G.flow/3.6;else if(H==="opening"||H==="weir"){let ce=b[ee]+(H==="weir"?G.crest:G.sill??0),re=Math.max(j,Y)-ce,fe=Math.max(0,Math.min(j,Y)-ce);if(re>0&&re>fe){let Se=re-fe;if(H==="weir")J=K*2/3*G.width*Math.sqrt(1962)*(re**1.5-fe**1.5),G.limitArea&&(J=Math.min(J,K*G.limitArea*Math.sqrt(1962*Math.abs(z))));else{let ae=K*G.area*Math.min(1,re/(G.height??1));J=2*Se/(B+Math.sqrt(B*B+4*Se/(1962*ae*ae)))}q&&(J=Math.min(J,Math.abs(z)/(q*(1/y[ee]+1/y[W])),re*y[z>0?ee:W]/q)),J*=Math.sign(z)}}else H==="backflow"||H==="siphon"?H==="backflow"&&!O?ie.primed=!0:ie.primed?w[ee]<=te+1e-8||G.wetBoth&&w[W]<=te+1e-8?(ie.primed=!1,H==="siphon"&&S("break",G.id)):(z>0||G.wetBoth)&&(J=K*G.area*Math.sqrt(1962*Math.abs(z)),q&&(J=Math.min(J,Math.abs(z)/(q*(1/y[ee]+1/y[W])))),J*=Math.sign(z)):G.primed===!1&&S("unprimed",G.id):(H==="drain"||!O)&&(w[ee]<=te+1e-8&&G.flow?(H!=="drain"&&(ie.locked=!0),S("dry",G.id)):ie.locked||(J=(H==="drain"?G.flow:ph(o.hydraulics,G.flow,-z,G))/3.6,!J&&G.flow&&S("stall",G.id)));if(h[U]=J,ee!==W){let ce=J<0?W:ee;ce>=0&&(x[ce]+=Math.abs(J))}}for(let U=0;U<u;U++){let{a:ie,b:G}=m[U],ee=h[U]<0?G:ie;if(ie===G)continue;ee>=0&&x[ee]*q>w[ee]*y[ee]&&(h[U]*=w[ee]*y[ee]/(x[ee]*q));let W=h[U]*q;ie>=0?p[ie]-=W:I+=W,G>=0?p[G]+=W:L+=W}if(q)for(let U=0;U<u;U++){let{q:ie}=m[U],G=Math.sign(h[U]),[ee,W]=G<0?[m[U].b,m[U].a]:[m[U].a,m[U].b];if(ee<0||ee===W||!G||ie.type==="weir"||ie.type==="opening")continue;let K=Math.min(Math.abs(h[U])*q,((ie.cutoff??0)-w[ee])*y[ee]-p[ee]);K>0&&(h[U]-=G*K/q,p[ee]+=K,W>=0?p[W]-=K:L-=K)}if((le||f.length+g.length!==M||P>=V*l-1e-9)&&(M=f.length+g.length,v.push({time:P,depth:[...w],flow:Array.from(h,U=>3.6*U),spillL:C.reduce((U,ie)=>U+ie,0)/1e3}),V=Math.floor(P/(l||1)+1e-8)+1),le)break;for(let U=0;U<c;U++){if(w[U]=Math.max(0,w[U]+p[U]/y[U]),w[U]>r[U].height){let ie=(w[U]-r[U].height)*y[U];C[U]+=ie,w[U]=r[U].height,C[U]>1e-6&&S("spill",r[U].id,P+q)}T[U]=Math.min(T[U],w[U]),E[U]=Math.max(E[U],w[U])}s?.(P,q,h,w,C),P+=q,X++}let oe=C.reduce((Q,le)=>Q+le,0);return{seconds:a,steps:X,initialL:k/1e3,finalL:R()/1e3,addedL:I/1e3,removedL:L/1e3,spillL:oe/1e3,balanceErrorL:(R()+oe-k-I+L)/1e3,events:f,alerts:g,warnCm:A,tanks:r.map((Q,le)=>({...Q,min:T[le],max:E[le],end:w[le],spillL:C[le]/1e3})),links:i,frames:v}}function Bs(o,e){let t=new Map;function n(s,r){s&&t.set(s,(t.get(s)||0)+r)}return o.forEach((s,r)=>{n(s.intake,e[r]),n(s.returnId,e[r]),n(s.reverseId,-e[r])}),t}function Ol(o){if(!o.water)return null;let{links:e,frames:t}=jt(o,o.water,!0);return{rates:Bs(e,t[0].flow),loops:e.filter(n=>n.type==="loop"&&n.intake&&n.returnId)}}function Bl(o,e){let t=o.frames,n=0,s=t.length;for(;n+1<s;){let l=n+s>>1;t[l].time<=e+1e-8?n=l:s=l}let r=t[n],i=t[s]||r,a=Math.max(0,Math.min(1,(e-r.time)/(i.time-r.time||1)));return{time:e,depth:r.depth.map((l,c)=>l+(i.depth[c]-l)*a),flow:r.flow,spillL:r.spillL+a*(i.spillL-r.spillL),next:t[s]?.time??1/0}}var Et=1e-8,ct=o=>Math.round(o*1e6)/1e6,ha=o=>o!==null&&typeof o=="object"&&!Array.isArray(o),_h=["area","level","height","base"],ji=["cd","length","lossK","friction"],bh={pump:["flow","cutoff","diameter",...ji],loop:["flow","cutoff","diameter",...ji],fill:["flow"],drain:["flow","cutoff"],opening:["area","height","sill",...ji],weir:["width","crest","limitArea",...ji],siphon:["cutoff","area","primed",...ji],backflow:["area","cutoff",...ji]};function zl(o,e={},t=!1){if(!ha(e))throw Error("\u8BD5\u7B97\u4FEE\u6539\u5E94\u6309 ID \u5206\u7EC4");for(let[n,s]of Object.entries(e)){let r=o.find(a=>a.id===n);if(!r||!ha(s))throw Error("\u65E0\u6548\u7684\u8BD5\u7B97\u5BF9\u8C61\u6216\u53C2\u6570 "+n);let i=t?_h:bh[r.type];for(let[a,l]of Object.entries(s)){if(!i.includes(a)||(a==="primed"?typeof l!="boolean":!Number.isFinite(l)))throw Error("\u65E0\u6548\u7684\u8BD5\u7B97\u53C2\u6570 "+n+"."+a);r[a]=l}}}function vh(o,e,t){let n=d=>o.findIndex(m=>m.id===d),s=o.length,r=n(t.to),i=n(t.from),a=[];e.forEach((d,m)=>{["opening","weir","siphon"].includes(d.type)&&a.push([n(d.from),n(d.to),m])});let l=new Float64Array(s*s),c=new Int32Array(s),u=new Int32Array(s);return d=>{l.fill(0);for(let[y,b,w]of a){let T=d[w];l[T>=0?y*s+b:b*s+y]+=Math.abs(T)}let m=0;for(;;){c.fill(-1),c[r]=r,u[0]=r;for(let b=0,w=1;b<w&&c[i]<0;b++){let T=u[b];for(let E=0;E<s;E++)c[E]<0&&l[T*s+E]>Et&&(c[E]=T,u[w++]=E)}if(c[i]<0)return m;let y=1/0;for(let b=i;b!==r;b=c[b])y=Math.min(y,l[c[b]*s+b]);for(let b=i;b!==r;b=c[b])l[c[b]*s+b]-=y,l[b*s+c[b]]+=y;m+=y}}}function Vl(o,e={}){let t=["seconds","stopAt","restartAt","holdSeconds","minFraction","tanks","links"];if(!ha(e)||Object.keys(e).some(P=>!t.includes(P)))throw Error("outage \u53EF\u7528\u53C2\u6570\u4E3A "+t.join(", "));let n=o.water??Ln(o),{tanks:s,links:r}=Dn(o,n);if(e.stopAt===null||e.restartAt===null||e.seconds===null)throw Error("\u8BD5\u7B97\u65F6\u95F4\u4E0D\u80FD\u4E3A null");zl(s,e.tanks,!0),zl(r,e.links);let i=e.seconds??n.seconds??180,a=e.stopAt??n.stopAt??Math.min(20,i/4),l=e.restartAt??n.restartAt??Math.min(a+35,(a+i)/2),{holdSeconds:c=5,minFraction:u=.9}=e;if(![i,a,l,c,u].every(Number.isFinite)||!(a>=0&&a<l&&l<i&&c>0&&u>0&&u<=1))throw Error("\u9700\u6EE1\u8DB3 0 \u2264 \u505C\u7535 < \u6765\u7535 < \u603B\u65F6\u957F\uFF0C\u6301\u7EED\u65F6\u95F4\u4E3A\u6B63\uFF0C\u6D41\u91CF\u6BD4\u4F8B\u5728 (0,1] \u5185");let d=[];if(r.forEach((P,I)=>{(P.type==="pump"||P.type==="loop")&&d.push({id:P.id,i:I,type:P.type,startedAt:null,beforeLh:null,endLh:0})}),!d.length)throw Error("\u8BD5\u7B97\u505C\u7535\u9700\u8981 pump \u6216 loop\uFF0C\u72EC\u7ACB\u8FDB\u6392\u6C34\u4E0D\u53D7\u5F00\u5173\u63A7\u5236");let m=d.length===1,y=d[0],b=m&&y.type==="pump"?vh(s,r,r[y.i]):null,w=()=>s.map((P,I)=>({id:P.id,name:P.name,peakCm:null,spillL:0,firstSpillAt:null})),T=w(),E=w(),C=w(),x=null,p=null,h=s.map(()=>0),f=s.map(P=>P.level);function g(P,I,L,O,X){let V=P<a-Et?T:P<l-Et?E:C;for(let M=0;M<s.length;M++){let S=V[M],D=X[M]-h[M];D>Et&&S.firstSpillAt===null&&(S.firstSpillAt=ct(P+I)),S.spillL+=D/1e3,S.peakCm=Math.max(S.peakCm??f[M],O[M]),f[M]=O[M],h[M]=X[M]}for(let M of d){let S=L[M.i]*3.6;V===T&&(M.beforeLh=S),V===C&&(S>Et&&M.startedAt===null&&(M.startedAt=ct(P)),M.endLh=S)}V!==C||!m||(p=b?b(L)*3.6:y.endLh,y.endLh>Et&&p+Et>=u*y.endLh&&y.endLh+Et>=u*(y.beforeLh??0)?x??=P:x=null)}let _={preset:"custom",tanks:s,links:r,seconds:i,stopAt:a,restartAt:l,warnCm:n.warnCm},v=jt(o,_,!1,1/0,g);function A(P){let I=P.reduce((L,O)=>L+O.spillL,0);return{overflow:I>1e-9,spillL:ct(I),tanks:P.map((L,O)=>({...L,spillL:ct(L.spillL),peakCm:L.peakCm==null?null:ct(L.peakCm),minFreeboardCm:L.peakCm==null?null:ct(s[O].height-L.peakCm)}))}}let R=x===null?0:i-x,k=m?y.endLh<=Et?y.startedAt===null?"pump_not_started":"pump_stopped":R+Et>=c?"restored":i-l+Et<c?"short_observation":"not_confirmed":"multiple_pumps";return{project:o.name,scenario:{preset:n.preset,stopAt:a,restartAt:l,seconds:i,holdSeconds:c,minFraction:u,autoSchedule:["stopAt","restartAt","seconds"].filter(P=>e[P]==null&&n[P]==null),pumpAutoRestartAssumed:!0,changes:e},before:A(T),outage:A(E),after:A(C),pumps:d.map(({id:P,startedAt:I,beforeLh:L,endLh:O})=>({id:P,startedAt:I,beforeLh:L===null?null:ct(L),endLh:ct(O)})),circulation:{status:k,returnLh:p===null?null:ct(p),sustainedSeconds:ct(R),confirmedAt:k==="restored"?ct(x+c):null},events:v.events.map(P=>({...P,time:ct(P.time)})),alerts:v.alerts.map(P=>({...P,time:ct(P.time)})),spillL:ct(v.spillL),balanceErrorL:v.balanceErrorL}}var kn=Vs,ci={$schema:"https://json-schema.org/draft/2020-12/schema",$id:"urn:flowlab:project:1",title:"FlowLab \u9879\u76EE v1",description:"\u5B8C\u6574\u9879\u76EE\uFF0C\u5398\u7C73\u3001\u79D2\u3001\u5EA6\u3001L/h\u3002\u539F\u70B9\u5728\u5DE6\u540E\u4E0B\uFF0CX \u5411\u53F3\u3001Y \u5411\u4E0A\u3001Z \u5411\u524D\u3002\u4F4D\u7F6E\u662F\u4E2D\u5FC3\uFF0C\u5C3A\u5BF8\u4E3A\u957F\u3001\u9AD8\u3001\u5BBD\u3002\u5F15\u7528\u3001\u8FDE\u901A\u6027\u548C\u51E0\u4F55\u7EA6\u675F\u53E6\u7528 diagnose \u68C0\u67E5\u3002",type:"object",properties:{version:{const:1},name:{type:"string"},domain:{type:"object",properties:{shape:{enum:["box","cylinder","custom"]},size:{type:"array",items:{type:"number",minimum:.01,maximum:1e5},minItems:3,maxItems:3},level:{type:"number",minimum:.001,maximum:1e5}},required:["shape","size","level"]},water:{type:"object",properties:{coupled:{type:"boolean"},particles:{type:"boolean"},preset:{enum:["hob","tray","sidebox","rearbox","loop","ports","rear","sump","siphon","backpack","custom"]},seconds:{type:"number",minimum:.1,maximum:3600},warnCm:{type:"number",minimum:0,maximum:1e3},stopAt:{type:"number",minimum:0,maximum:3600},restartAt:{type:"number",minimum:0,maximum:3600},area:{type:"number",exclusiveMinimum:0},flow:{type:"number",minimum:0,maximum:1e7},capturePct:{type:"number",minimum:0,maximum:100},cutoff:{type:"number"},base:{type:"number"},sumpArea:{type:"number",exclusiveMinimum:0},sumpHeight:{type:"number",exclusiveMinimum:0},sumpLevel:{type:"number"},uDiameter:{type:"number",exclusiveMinimum:0},boxArea:{type:"number",exclusiveMinimum:0},retention:{type:"number"},mouth:{type:"number"},diameter:{type:"number",exclusiveMinimum:0},width:{type:"number",exclusiveMinimum:0},crest:{type:"number"},primed:{type:"boolean"},breakLevel:{type:"number"},returnDiameter:{type:"number",minimum:0,maximum:500},tanks:{type:"array",items:{type:"object",properties:{id:{type:"string",pattern:"^[a-zA-Z0-9_.-]{1,64}$"},name:{type:"string"},rect:{type:"array",items:{type:"number"},minItems:4,maxItems:4},round:{type:"boolean"},schematic:{type:"boolean"},area:{type:"number",exclusiveMinimum:0},height:{type:"number",exclusiveMinimum:0},base:{type:"number"},level:{type:"number"}},required:["id","area","height","level"]},minItems:1,maxItems:32},links:{type:"array",items:{type:"object",properties:{id:{type:"string",pattern:"^[a-zA-Z0-9_.-]{1,64}$"},type:{enum:["fill","drain","loop","pump","opening","weir","siphon","backflow"]},from:{type:"string",pattern:"^[a-zA-Z0-9_.-]{1,64}$"},to:{type:"string",pattern:"^[a-zA-Z0-9_.-]{1,64}$"},intake:{type:"string",pattern:"^[a-zA-Z0-9_.-]{1,64}$"},returnId:{type:"string",pattern:"^[a-zA-Z0-9_.-]{1,64}$"},reverseId:{type:"string",pattern:"^[a-zA-Z0-9_.-]{1,64}$"},path:{type:"array",items:{type:"array",items:{type:"number"},minItems:3,maxItems:3},minItems:2,maxItems:64},diameter:{type:"number",exclusiveMinimum:0},length:{type:"number"},lossK:{type:"number"},friction:{type:"number"},flow:{type:"number"},cutoff:{type:"number"},cd:{type:"number"},area:{type:"number",exclusiveMinimum:0},sill:{type:"number"},height:{type:"number",exclusiveMinimum:0},width:{type:"number",exclusiveMinimum:0},crest:{type:"number"},limitArea:{type:"number",exclusiveMinimum:0},wetBoth:{type:"boolean"},capturePct:{type:"number"},primed:{type:"boolean"},media:{type:"array",items:{type:"string",pattern:"^[a-zA-Z0-9_.-]{1,64}$"},minItems:0,maxItems:32}},required:["id","type"]},minItems:0,maxItems:80}},required:["preset"]},hydraulics:{type:"object",properties:{curve:{type:"array",items:{type:"array",items:{type:"number",minimum:0,maximum:1e6},minItems:2,maxItems:2},minItems:2,maxItems:32},staticHead:{type:"number",minimum:0,maximum:1e5},pipeHead:{type:"number",minimum:0,maximum:1e5}},required:["curve"]},tracking:{type:"object",properties:{count:{type:"integer",minimum:1,maximum:3e3},seconds:{type:"number",minimum:.1,maximum:300},seed:{type:"integer",minimum:0,maximum:2147483647},release:{enum:["volume","point","bottom"]},center:{type:"array",items:{type:"number"},minItems:3,maxItems:3},size:{type:"array",items:{type:"number",exclusiveMinimum:0},minItems:3,maxItems:3},settling:{type:"number",minimum:0,maximum:50},lift:{type:"number",minimum:0,maximum:100},entry:{type:"string"},returnId:{type:"string"}},required:[]},objects:{type:"array",items:{$ref:"#/$defs/geometry"},minItems:0,maxItems:350},settings:{$ref:"#/$defs/settings"},measurements:{type:"array",items:{$ref:"#/$defs/measure"},minItems:0,maxItems:100},controls:{type:"array",items:{$ref:"#/$defs/control"},minItems:0,maxItems:80},values:{type:"object",additionalProperties:{type:"number"}},ui:{type:"object",properties:{title:{type:"string"},hint:{type:"string"},display:{enum:["lines","particles","slice","vectors","off"]},plane:{type:"object",properties:{axis:{enum:["x","y","z","free","average"]},at:{type:"number",minimum:0,maximum:100},yaw:{type:"number",minimum:-180,maximum:180},tilt:{type:"number",minimum:-90,maximum:90},heat:{enum:["speed","slow","none"]},density:{type:"integer",minimum:6,maximum:45},length:{type:"number",minimum:.5,maximum:1.6}},required:[]},locate:{enum:["min","max"]},seconds:{type:"number",exclusiveMinimum:0,maximum:180},camera:{type:"array",items:{type:"number"},minItems:3,maxItems:3},profile:{$ref:"#/$defs/profile"},storage:{type:"string"},referenceFlow:{type:"string",pattern:"^[a-zA-Z0-9_.-]{1,64}$"}},required:[]}},required:["domain","objects"],$defs:{geometry:{type:"object",properties:{name:{type:"string"},disabled:{type:"boolean"},hidden:{type:"boolean"},id:{type:"string",pattern:"^[a-zA-Z0-9_.-]{1,64}$"},type:{enum:["media","inlet","outlet","pump","box","cylinder","cone","sphere","rock","plant","polygon","pipe","mesh","probe"]},role:{enum:["solid","void","water","reference"]},position:{type:"array",items:{type:"number"},minItems:3,maxItems:3},size:{type:"array",items:{type:"number",minimum:1e-4,maximum:1e5},minItems:3,maxItems:3},rotation:{type:"array",items:{type:"number"},minItems:3,maxItems:3},networkOnly:{type:"boolean"},material:{enum:["floss","sponge","rings","custom"]},axis:{enum:["x","y","z"]},resistance:{type:"number",minimum:0,maximum:500},clogging:{type:"number",minimum:0,maximum:100},capturePct:{type:"number",minimum:0,maximum:100},flow:{type:"number",minimum:0,maximum:1e8},diameter:{type:"number",minimum:1e-4,maximum:1e4},inner:{type:"number",minimum:.01,maximum:.99},color:{type:"string",pattern:"^#[0-9a-fA-F]{6}$"},opacity:{type:"number",minimum:0,maximum:1},drag:{type:"number",minimum:0,maximum:100},skimmer:{type:"number",minimum:0,maximum:100},spray:{type:"object",properties:{holes:{type:"integer",minimum:2,maximum:60},length:{type:"number",minimum:.1,maximum:1e4},bodyRadius:{type:"number",minimum:.01,maximum:1e3}},required:["holes","length"]},points:{type:"array",items:{type:"array",items:{type:"number"},minItems:2,maxItems:2},minItems:3,maxItems:999},vertices:{type:"array",items:{type:"number"},minItems:9,maxItems:27e5}},required:["type"],allOf:[{if:{properties:{type:{const:"mesh"}},required:["type"]},then:{required:["vertices"]}},{if:{properties:{type:{const:"polygon"}},required:["type"]},then:{required:["points"]}},{if:{required:["spray"]},then:{properties:{type:{const:"inlet"}}}},{if:{required:["skimmer"]},then:{properties:{type:{const:"outlet"}}}}]},settings:{type:"object",properties:{surface:{enum:["auto","fixed","wave"]},resolution:{type:"number",minimum:16,maximum:90},motion:{enum:["none","rotary","x","z","orbit","timeline"]},frequency:{type:"number",minimum:0,maximum:20},angle:{type:"number",minimum:0,maximum:90},radius:{type:"number",minimum:0,maximum:200},amplitude:{type:"number",minimum:0,maximum:200},duration:{type:"number",minimum:0,maximum:600},coarse:{type:"boolean"},loop:{type:"boolean"},keyframes:{type:"array",items:{type:"object",properties:{time:{type:"number",minimum:0},ax:{type:"number"},az:{type:"number"},omega:{type:"number"},alpha:{type:"number"}},required:["time"]},minItems:2,maxItems:5e3}},required:[],allOf:[{if:{required:["motion"],properties:{motion:{const:"timeline"}}},then:{required:["keyframes"]}}]},measure:{type:"object",properties:{name:{type:"string"},disabled:{type:"boolean"},hidden:{type:"boolean"},id:{type:"string",pattern:"^[a-zA-Z0-9_.-]{1,64}$"},type:{enum:["flowSection","speedRegion"]},center:{type:"array",items:{type:"number"},minItems:3,maxItems:3},normal:{enum:[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]]},width:{type:"number",exclusiveMinimum:0},height:{type:"number",exclusiveMinimum:0},size:{type:"array",items:{type:"number",exclusiveMinimum:0},minItems:3,maxItems:3},track:{type:"string",pattern:"^[a-zA-Z0-9_.-]{1,64}$"}},required:["type","center"],allOf:[{if:{properties:{type:{const:"flowSection"}},required:["type"]},then:{required:["normal","width","height"]}},{if:{properties:{type:{const:"speedRegion"}},required:["type"]},then:{required:["size"]}}]},profile:{type:"object",properties:{name:{type:"string"},note:{type:"string"},z:{type:"array",items:{type:"number"},minItems:2,maxItems:2,description:"\u4EC5\u4E24\u4E2A\u7AEF\u70B9 [\u8D77\u70B9,\u7EC8\u70B9]\uFF0C\u6CBF Z \u8F74\u4ECE\u540E\u5411\u524D\u53D6\u5E73\u5747\uFF0C\u5355\u4F4D cm\u3002\u8D77\u70B9\u5C0F\u4E8E\u7EC8\u70B9\uFF0C\u533A\u95F4\u987B\u4E0E\u6C34\u57DF\u76F8\u4EA4\u3002"},labels:{type:"array",items:{type:"object",properties:{x:{type:"number"},y:{type:"number"},text:{type:"string"}},required:["x","text"]}}},required:["z"]},control:{type:"object",properties:{id:{type:"string",pattern:"^[a-zA-Z0-9_.-]{1,64}$"},label:{type:"string"},unit:{type:"string"},min:{type:"number"},max:{type:"number"},targets:{type:"array",items:{type:"object",properties:{scope:{enum:["object","domain","settings","measurement","link"]},id:{type:"string",pattern:"^[a-zA-Z0-9_.-]{1,64}$"},field:{type:"string",pattern:"^(area|limitArea|crest|cutoff|cd|sill|flow|diameter|drag|resistance|clogging|capturePct|skimmer|inner|width|height|resolution|level|frequency|angle|amplitude|radius|duration|spray\\.(holes|length|bodyRadius)|(center|position|rotation|size)\\.[012]|keyframes\\.[0-9]+\\.(time|ax|az|omega|alpha))$"},scale:{type:"number",not:{const:0}},offset:{type:"number"}},required:["field"]},minItems:1,maxItems:350}},required:["id","targets"]}}},zs={type:"object",properties:{name:{type:"string"},disabled:{type:"boolean"},hidden:{type:"boolean"},id:{type:"string",pattern:"^[a-zA-Z0-9_.-]{1,64}$"},type:{enum:["media","inlet","outlet","pump","box","cylinder","cone","sphere","rock","plant","polygon","pipe","mesh","probe"]},role:{enum:["solid","void","water","reference"]},position:{type:"array",items:{type:"number"},minItems:3,maxItems:3},size:{type:"array",items:{type:"number",minimum:1e-4,maximum:1e5},minItems:3,maxItems:3},rotation:{type:"array",items:{type:"number"},minItems:3,maxItems:3},networkOnly:{type:"boolean"},material:{enum:["floss","sponge","rings","custom"]},axis:{enum:["x","y","z"]},resistance:{type:"number",minimum:0,maximum:500},clogging:{type:"number",minimum:0,maximum:100},capturePct:{type:"number",minimum:0,maximum:100},flow:{type:"number",minimum:0,maximum:1e8},diameter:{type:"number",minimum:1e-4,maximum:1e4},inner:{type:"number",minimum:.01,maximum:.99},color:{type:"string",pattern:"^#[0-9a-fA-F]{6}$"},opacity:{type:"number",minimum:0,maximum:1},drag:{type:"number",minimum:0,maximum:100},skimmer:{type:"number",minimum:0,maximum:100},spray:{type:"object",properties:{holes:{type:"integer",minimum:2,maximum:60},length:{type:"number",minimum:.1,maximum:1e4},bodyRadius:{type:"number",minimum:.01,maximum:1e3}},required:["holes","length"]},points:{type:"array",items:{type:"array",items:{type:"number"},minItems:2,maxItems:2},minItems:3,maxItems:999},vertices:{type:"array",items:{type:"number"},minItems:9,maxItems:27e5}},required:["type"],allOf:[{if:{properties:{type:{const:"mesh"}},required:["type"]},then:{required:["vertices"]}},{if:{properties:{type:{const:"polygon"}},required:["type"]},then:{required:["points"]}},{if:{required:["spray"]},then:{properties:{type:{const:"inlet"}}}},{if:{required:["skimmer"]},then:{properties:{type:{const:"outlet"}}}}]},ql={type:"object",properties:{surface:{enum:["auto","fixed","wave"]},resolution:{type:"number",minimum:16,maximum:90},motion:{enum:["none","rotary","x","z","orbit","timeline"]},frequency:{type:"number",minimum:0,maximum:20},angle:{type:"number",minimum:0,maximum:90},radius:{type:"number",minimum:0,maximum:200},amplitude:{type:"number",minimum:0,maximum:200},duration:{type:"number",minimum:0,maximum:600},coarse:{type:"boolean"},loop:{type:"boolean"},keyframes:{type:"array",items:{type:"object",properties:{time:{type:"number",minimum:0},ax:{type:"number"},az:{type:"number"},omega:{type:"number"},alpha:{type:"number"}},required:["time"]},minItems:2,maxItems:5e3}},required:[],allOf:[{if:{required:["motion"],properties:{motion:{const:"timeline"}}},then:{required:["keyframes"]}}]},fa={type:"object",properties:{name:{type:"string"},disabled:{type:"boolean"},hidden:{type:"boolean"},id:{type:"string",pattern:"^[a-zA-Z0-9_.-]{1,64}$"},type:{enum:["flowSection","speedRegion"]},center:{type:"array",items:{type:"number"},minItems:3,maxItems:3},normal:{enum:[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]]},width:{type:"number",exclusiveMinimum:0},height:{type:"number",exclusiveMinimum:0},size:{type:"array",items:{type:"number",exclusiveMinimum:0},minItems:3,maxItems:3},track:{type:"string",pattern:"^[a-zA-Z0-9_.-]{1,64}$"}},required:["type","center"],allOf:[{if:{properties:{type:{const:"flowSection"}},required:["type"]},then:{required:["normal","width","height"]}},{if:{properties:{type:{const:"speedRegion"}},required:["type"]},then:{required:["size"]}}]},wh={type:"object",properties:{id:{type:"string",pattern:"^[a-zA-Z0-9_.-]{1,64}$"},label:{type:"string"},unit:{type:"string"},min:{type:"number"},max:{type:"number"},targets:{type:"array",items:{type:"object",properties:{scope:{enum:["object","domain","settings","measurement","link"]},id:{type:"string",pattern:"^[a-zA-Z0-9_.-]{1,64}$"},field:{type:"string",pattern:"^(area|limitArea|crest|cutoff|cd|sill|flow|diameter|drag|resistance|clogging|capturePct|skimmer|inner|width|height|resolution|level|frequency|angle|amplitude|radius|duration|spray\\.(holes|length|bodyRadius)|(center|position|rotation|size)\\.[012]|keyframes\\.[0-9]+\\.(time|ax|az|omega|alpha))$"},scale:{type:"number",not:{const:0}},offset:{type:"number"}},required:["field"]},minItems:1,maxItems:350}},required:["id","targets"]};var N=Object.prototype.hasOwnProperty,$i=Xl().default,ut=new RegExp("^[a-zA-Z0-9_.-]{1,64}$","u"),Mh=new RegExp("^#[0-9a-fA-F]{6}$","u"),Sh=new RegExp("^(area|limitArea|crest|cutoff|cd|sill|flow|diameter|drag|resistance|clogging|capturePct|skimmer|inner|width|height|resolution|level|frequency|angle|amplitude|radius|duration|spray\\.(holes|length|bodyRadius)|(center|position|rotation|size)\\.[012]|keyframes\\.[0-9]+\\.(time|ax|az|omega|alpha))$","u");function Vs(o,{instancePath:e="",parentData:t,parentDataProperty:n,rootData:s=o,dynamicAnchors:r={}}={}){let i=null,a=0,l=Vs.evaluated;if(l.dynamicProps&&(l.props=void 0),l.dynamicItems&&(l.items=void 0),o&&typeof o=="object"&&!Array.isArray(o)){if(o.domain===void 0||!N.call(o,"domain")){let x={instancePath:e,schemaPath:"#/required",keyword:"required",params:{missingProperty:"domain"},message:"must have required property 'domain'"};i===null?i=[x]:i.push(x),a++}if(o.objects===void 0||!N.call(o,"objects")){let x={instancePath:e,schemaPath:"#/required",keyword:"required",params:{missingProperty:"objects"},message:"must have required property 'objects'"};i===null?i=[x]:i.push(x),a++}if(o.version!==void 0&&N.call(o,"version")&&o.version!==1){let x={instancePath:e+"/version",schemaPath:"#/properties/version/const",keyword:"const",params:{allowedValue:1},message:"must be equal to constant"};i===null?i=[x]:i.push(x),a++}if(o.name!==void 0&&N.call(o,"name")&&typeof o.name!="string"){let x={instancePath:e+"/name",schemaPath:"#/properties/name/type",keyword:"type",params:{type:"string"},message:"must be string"};i===null?i=[x]:i.push(x),a++}if(o.domain!==void 0&&N.call(o,"domain")){let x=o.domain;if(x&&typeof x=="object"&&!Array.isArray(x)){if(x.shape===void 0||!N.call(x,"shape")){let p={instancePath:e+"/domain",schemaPath:"#/properties/domain/required",keyword:"required",params:{missingProperty:"shape"},message:"must have required property 'shape'"};i===null?i=[p]:i.push(p),a++}if(x.size===void 0||!N.call(x,"size")){let p={instancePath:e+"/domain",schemaPath:"#/properties/domain/required",keyword:"required",params:{missingProperty:"size"},message:"must have required property 'size'"};i===null?i=[p]:i.push(p),a++}if(x.level===void 0||!N.call(x,"level")){let p={instancePath:e+"/domain",schemaPath:"#/properties/domain/required",keyword:"required",params:{missingProperty:"level"},message:"must have required property 'level'"};i===null?i=[p]:i.push(p),a++}if(x.shape!==void 0&&N.call(x,"shape")){let p=x.shape;if(!(p==="box"||p==="cylinder"||p==="custom")){let h={instancePath:e+"/domain/shape",schemaPath:"#/properties/domain/properties/shape/enum",keyword:"enum",params:{allowedValues:ci.properties.domain.properties.shape.enum},message:"must be equal to one of the allowed values"};i===null?i=[h]:i.push(h),a++}}if(x.size!==void 0&&N.call(x,"size")){let p=x.size;if(Array.isArray(p)){if(p.length>3){let f={instancePath:e+"/domain/size",schemaPath:"#/properties/domain/properties/size/maxItems",keyword:"maxItems",params:{limit:3},message:"must NOT have more than 3 items"};i===null?i=[f]:i.push(f),a++}if(p.length<3){let f={instancePath:e+"/domain/size",schemaPath:"#/properties/domain/properties/size/minItems",keyword:"minItems",params:{limit:3},message:"must NOT have fewer than 3 items"};i===null?i=[f]:i.push(f),a++}let h=p.length;for(let f=0;f<h;f++){let g=p[f];if(typeof g=="number"&&isFinite(g)){if(g>1e5||isNaN(g)){let _={instancePath:e+"/domain/size/"+f,schemaPath:"#/properties/domain/properties/size/items/maximum",keyword:"maximum",params:{comparison:"<=",limit:1e5},message:"must be <= 100000"};i===null?i=[_]:i.push(_),a++}if(g<.01||isNaN(g)){let _={instancePath:e+"/domain/size/"+f,schemaPath:"#/properties/domain/properties/size/items/minimum",keyword:"minimum",params:{comparison:">=",limit:.01},message:"must be >= 0.01"};i===null?i=[_]:i.push(_),a++}}else{let _={instancePath:e+"/domain/size/"+f,schemaPath:"#/properties/domain/properties/size/items/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[_]:i.push(_),a++}}}else{let h={instancePath:e+"/domain/size",schemaPath:"#/properties/domain/properties/size/type",keyword:"type",params:{type:"array"},message:"must be array"};i===null?i=[h]:i.push(h),a++}}if(x.level!==void 0&&N.call(x,"level")){let p=x.level;if(typeof p=="number"&&isFinite(p)){if(p>1e5||isNaN(p)){let h={instancePath:e+"/domain/level",schemaPath:"#/properties/domain/properties/level/maximum",keyword:"maximum",params:{comparison:"<=",limit:1e5},message:"must be <= 100000"};i===null?i=[h]:i.push(h),a++}if(p<.001||isNaN(p)){let h={instancePath:e+"/domain/level",schemaPath:"#/properties/domain/properties/level/minimum",keyword:"minimum",params:{comparison:">=",limit:.001},message:"must be >= 0.001"};i===null?i=[h]:i.push(h),a++}}else{let h={instancePath:e+"/domain/level",schemaPath:"#/properties/domain/properties/level/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[h]:i.push(h),a++}}}else{let p={instancePath:e+"/domain",schemaPath:"#/properties/domain/type",keyword:"type",params:{type:"object"},message:"must be object"};i===null?i=[p]:i.push(p),a++}}if(o.water!==void 0&&N.call(o,"water")){let x=o.water;if(x&&typeof x=="object"&&!Array.isArray(x)){if(x.preset===void 0||!N.call(x,"preset")){let p={instancePath:e+"/water",schemaPath:"#/properties/water/required",keyword:"required",params:{missingProperty:"preset"},message:"must have required property 'preset'"};i===null?i=[p]:i.push(p),a++}if(x.coupled!==void 0&&N.call(x,"coupled")&&typeof x.coupled!="boolean"){let p={instancePath:e+"/water/coupled",schemaPath:"#/properties/water/properties/coupled/type",keyword:"type",params:{type:"boolean"},message:"must be boolean"};i===null?i=[p]:i.push(p),a++}if(x.particles!==void 0&&N.call(x,"particles")&&typeof x.particles!="boolean"){let p={instancePath:e+"/water/particles",schemaPath:"#/properties/water/properties/particles/type",keyword:"type",params:{type:"boolean"},message:"must be boolean"};i===null?i=[p]:i.push(p),a++}if(x.preset!==void 0&&N.call(x,"preset")){let p=x.preset;if(!(p==="hob"||p==="tray"||p==="sidebox"||p==="rearbox"||p==="loop"||p==="ports"||p==="rear"||p==="sump"||p==="siphon"||p==="backpack"||p==="custom")){let h={instancePath:e+"/water/preset",schemaPath:"#/properties/water/properties/preset/enum",keyword:"enum",params:{allowedValues:ci.properties.water.properties.preset.enum},message:"must be equal to one of the allowed values"};i===null?i=[h]:i.push(h),a++}}if(x.seconds!==void 0&&N.call(x,"seconds")){let p=x.seconds;if(typeof p=="number"&&isFinite(p)){if(p>3600||isNaN(p)){let h={instancePath:e+"/water/seconds",schemaPath:"#/properties/water/properties/seconds/maximum",keyword:"maximum",params:{comparison:"<=",limit:3600},message:"must be <= 3600"};i===null?i=[h]:i.push(h),a++}if(p<.1||isNaN(p)){let h={instancePath:e+"/water/seconds",schemaPath:"#/properties/water/properties/seconds/minimum",keyword:"minimum",params:{comparison:">=",limit:.1},message:"must be >= 0.1"};i===null?i=[h]:i.push(h),a++}}else{let h={instancePath:e+"/water/seconds",schemaPath:"#/properties/water/properties/seconds/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[h]:i.push(h),a++}}if(x.warnCm!==void 0&&N.call(x,"warnCm")){let p=x.warnCm;if(typeof p=="number"&&isFinite(p)){if(p>1e3||isNaN(p)){let h={instancePath:e+"/water/warnCm",schemaPath:"#/properties/water/properties/warnCm/maximum",keyword:"maximum",params:{comparison:"<=",limit:1e3},message:"must be <= 1000"};i===null?i=[h]:i.push(h),a++}if(p<0||isNaN(p)){let h={instancePath:e+"/water/warnCm",schemaPath:"#/properties/water/properties/warnCm/minimum",keyword:"minimum",params:{comparison:">=",limit:0},message:"must be >= 0"};i===null?i=[h]:i.push(h),a++}}else{let h={instancePath:e+"/water/warnCm",schemaPath:"#/properties/water/properties/warnCm/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[h]:i.push(h),a++}}if(x.stopAt!==void 0&&N.call(x,"stopAt")){let p=x.stopAt;if(typeof p=="number"&&isFinite(p)){if(p>3600||isNaN(p)){let h={instancePath:e+"/water/stopAt",schemaPath:"#/properties/water/properties/stopAt/maximum",keyword:"maximum",params:{comparison:"<=",limit:3600},message:"must be <= 3600"};i===null?i=[h]:i.push(h),a++}if(p<0||isNaN(p)){let h={instancePath:e+"/water/stopAt",schemaPath:"#/properties/water/properties/stopAt/minimum",keyword:"minimum",params:{comparison:">=",limit:0},message:"must be >= 0"};i===null?i=[h]:i.push(h),a++}}else{let h={instancePath:e+"/water/stopAt",schemaPath:"#/properties/water/properties/stopAt/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[h]:i.push(h),a++}}if(x.restartAt!==void 0&&N.call(x,"restartAt")){let p=x.restartAt;if(typeof p=="number"&&isFinite(p)){if(p>3600||isNaN(p)){let h={instancePath:e+"/water/restartAt",schemaPath:"#/properties/water/properties/restartAt/maximum",keyword:"maximum",params:{comparison:"<=",limit:3600},message:"must be <= 3600"};i===null?i=[h]:i.push(h),a++}if(p<0||isNaN(p)){let h={instancePath:e+"/water/restartAt",schemaPath:"#/properties/water/properties/restartAt/minimum",keyword:"minimum",params:{comparison:">=",limit:0},message:"must be >= 0"};i===null?i=[h]:i.push(h),a++}}else{let h={instancePath:e+"/water/restartAt",schemaPath:"#/properties/water/properties/restartAt/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[h]:i.push(h),a++}}if(x.area!==void 0&&N.call(x,"area")){let p=x.area;if(typeof p=="number"&&isFinite(p)){if(p<=0||isNaN(p)){let h={instancePath:e+"/water/area",schemaPath:"#/properties/water/properties/area/exclusiveMinimum",keyword:"exclusiveMinimum",params:{comparison:">",limit:0},message:"must be > 0"};i===null?i=[h]:i.push(h),a++}}else{let h={instancePath:e+"/water/area",schemaPath:"#/properties/water/properties/area/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[h]:i.push(h),a++}}if(x.flow!==void 0&&N.call(x,"flow")){let p=x.flow;if(typeof p=="number"&&isFinite(p)){if(p>1e7||isNaN(p)){let h={instancePath:e+"/water/flow",schemaPath:"#/properties/water/properties/flow/maximum",keyword:"maximum",params:{comparison:"<=",limit:1e7},message:"must be <= 10000000"};i===null?i=[h]:i.push(h),a++}if(p<0||isNaN(p)){let h={instancePath:e+"/water/flow",schemaPath:"#/properties/water/properties/flow/minimum",keyword:"minimum",params:{comparison:">=",limit:0},message:"must be >= 0"};i===null?i=[h]:i.push(h),a++}}else{let h={instancePath:e+"/water/flow",schemaPath:"#/properties/water/properties/flow/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[h]:i.push(h),a++}}if(x.capturePct!==void 0&&N.call(x,"capturePct")){let p=x.capturePct;if(typeof p=="number"&&isFinite(p)){if(p>100||isNaN(p)){let h={instancePath:e+"/water/capturePct",schemaPath:"#/properties/water/properties/capturePct/maximum",keyword:"maximum",params:{comparison:"<=",limit:100},message:"must be <= 100"};i===null?i=[h]:i.push(h),a++}if(p<0||isNaN(p)){let h={instancePath:e+"/water/capturePct",schemaPath:"#/properties/water/properties/capturePct/minimum",keyword:"minimum",params:{comparison:">=",limit:0},message:"must be >= 0"};i===null?i=[h]:i.push(h),a++}}else{let h={instancePath:e+"/water/capturePct",schemaPath:"#/properties/water/properties/capturePct/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[h]:i.push(h),a++}}if(x.cutoff!==void 0&&N.call(x,"cutoff")){let p=x.cutoff;if(!(typeof p=="number"&&isFinite(p))){let h={instancePath:e+"/water/cutoff",schemaPath:"#/properties/water/properties/cutoff/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[h]:i.push(h),a++}}if(x.base!==void 0&&N.call(x,"base")){let p=x.base;if(!(typeof p=="number"&&isFinite(p))){let h={instancePath:e+"/water/base",schemaPath:"#/properties/water/properties/base/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[h]:i.push(h),a++}}if(x.sumpArea!==void 0&&N.call(x,"sumpArea")){let p=x.sumpArea;if(typeof p=="number"&&isFinite(p)){if(p<=0||isNaN(p)){let h={instancePath:e+"/water/sumpArea",schemaPath:"#/properties/water/properties/sumpArea/exclusiveMinimum",keyword:"exclusiveMinimum",params:{comparison:">",limit:0},message:"must be > 0"};i===null?i=[h]:i.push(h),a++}}else{let h={instancePath:e+"/water/sumpArea",schemaPath:"#/properties/water/properties/sumpArea/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[h]:i.push(h),a++}}if(x.sumpHeight!==void 0&&N.call(x,"sumpHeight")){let p=x.sumpHeight;if(typeof p=="number"&&isFinite(p)){if(p<=0||isNaN(p)){let h={instancePath:e+"/water/sumpHeight",schemaPath:"#/properties/water/properties/sumpHeight/exclusiveMinimum",keyword:"exclusiveMinimum",params:{comparison:">",limit:0},message:"must be > 0"};i===null?i=[h]:i.push(h),a++}}else{let h={instancePath:e+"/water/sumpHeight",schemaPath:"#/properties/water/properties/sumpHeight/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[h]:i.push(h),a++}}if(x.sumpLevel!==void 0&&N.call(x,"sumpLevel")){let p=x.sumpLevel;if(!(typeof p=="number"&&isFinite(p))){let h={instancePath:e+"/water/sumpLevel",schemaPath:"#/properties/water/properties/sumpLevel/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[h]:i.push(h),a++}}if(x.uDiameter!==void 0&&N.call(x,"uDiameter")){let p=x.uDiameter;if(typeof p=="number"&&isFinite(p)){if(p<=0||isNaN(p)){let h={instancePath:e+"/water/uDiameter",schemaPath:"#/properties/water/properties/uDiameter/exclusiveMinimum",keyword:"exclusiveMinimum",params:{comparison:">",limit:0},message:"must be > 0"};i===null?i=[h]:i.push(h),a++}}else{let h={instancePath:e+"/water/uDiameter",schemaPath:"#/properties/water/properties/uDiameter/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[h]:i.push(h),a++}}if(x.boxArea!==void 0&&N.call(x,"boxArea")){let p=x.boxArea;if(typeof p=="number"&&isFinite(p)){if(p<=0||isNaN(p)){let h={instancePath:e+"/water/boxArea",schemaPath:"#/properties/water/properties/boxArea/exclusiveMinimum",keyword:"exclusiveMinimum",params:{comparison:">",limit:0},message:"must be > 0"};i===null?i=[h]:i.push(h),a++}}else{let h={instancePath:e+"/water/boxArea",schemaPath:"#/properties/water/properties/boxArea/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[h]:i.push(h),a++}}if(x.retention!==void 0&&N.call(x,"retention")){let p=x.retention;if(!(typeof p=="number"&&isFinite(p))){let h={instancePath:e+"/water/retention",schemaPath:"#/properties/water/properties/retention/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[h]:i.push(h),a++}}if(x.mouth!==void 0&&N.call(x,"mouth")){let p=x.mouth;if(!(typeof p=="number"&&isFinite(p))){let h={instancePath:e+"/water/mouth",schemaPath:"#/properties/water/properties/mouth/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[h]:i.push(h),a++}}if(x.diameter!==void 0&&N.call(x,"diameter")){let p=x.diameter;if(typeof p=="number"&&isFinite(p)){if(p<=0||isNaN(p)){let h={instancePath:e+"/water/diameter",schemaPath:"#/properties/water/properties/diameter/exclusiveMinimum",keyword:"exclusiveMinimum",params:{comparison:">",limit:0},message:"must be > 0"};i===null?i=[h]:i.push(h),a++}}else{let h={instancePath:e+"/water/diameter",schemaPath:"#/properties/water/properties/diameter/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[h]:i.push(h),a++}}if(x.width!==void 0&&N.call(x,"width")){let p=x.width;if(typeof p=="number"&&isFinite(p)){if(p<=0||isNaN(p)){let h={instancePath:e+"/water/width",schemaPath:"#/properties/water/properties/width/exclusiveMinimum",keyword:"exclusiveMinimum",params:{comparison:">",limit:0},message:"must be > 0"};i===null?i=[h]:i.push(h),a++}}else{let h={instancePath:e+"/water/width",schemaPath:"#/properties/water/properties/width/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[h]:i.push(h),a++}}if(x.crest!==void 0&&N.call(x,"crest")){let p=x.crest;if(!(typeof p=="number"&&isFinite(p))){let h={instancePath:e+"/water/crest",schemaPath:"#/properties/water/properties/crest/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[h]:i.push(h),a++}}if(x.primed!==void 0&&N.call(x,"primed")&&typeof x.primed!="boolean"){let p={instancePath:e+"/water/primed",schemaPath:"#/properties/water/properties/primed/type",keyword:"type",params:{type:"boolean"},message:"must be boolean"};i===null?i=[p]:i.push(p),a++}if(x.breakLevel!==void 0&&N.call(x,"breakLevel")){let p=x.breakLevel;if(!(typeof p=="number"&&isFinite(p))){let h={instancePath:e+"/water/breakLevel",schemaPath:"#/properties/water/properties/breakLevel/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[h]:i.push(h),a++}}if(x.returnDiameter!==void 0&&N.call(x,"returnDiameter")){let p=x.returnDiameter;if(typeof p=="number"&&isFinite(p)){if(p>500||isNaN(p)){let h={instancePath:e+"/water/returnDiameter",schemaPath:"#/properties/water/properties/returnDiameter/maximum",keyword:"maximum",params:{comparison:"<=",limit:500},message:"must be <= 500"};i===null?i=[h]:i.push(h),a++}if(p<0||isNaN(p)){let h={instancePath:e+"/water/returnDiameter",schemaPath:"#/properties/water/properties/returnDiameter/minimum",keyword:"minimum",params:{comparison:">=",limit:0},message:"must be >= 0"};i===null?i=[h]:i.push(h),a++}}else{let h={instancePath:e+"/water/returnDiameter",schemaPath:"#/properties/water/properties/returnDiameter/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[h]:i.push(h),a++}}if(x.tanks!==void 0&&N.call(x,"tanks")){let p=x.tanks;if(Array.isArray(p)){if(p.length>32){let f={instancePath:e+"/water/tanks",schemaPath:"#/properties/water/properties/tanks/maxItems",keyword:"maxItems",params:{limit:32},message:"must NOT have more than 32 items"};i===null?i=[f]:i.push(f),a++}if(p.length<1){let f={instancePath:e+"/water/tanks",schemaPath:"#/properties/water/properties/tanks/minItems",keyword:"minItems",params:{limit:1},message:"must NOT have fewer than 1 items"};i===null?i=[f]:i.push(f),a++}let h=p.length;for(let f=0;f<h;f++){let g=p[f];if(g&&typeof g=="object"&&!Array.isArray(g)){if(g.id===void 0||!N.call(g,"id")){let _={instancePath:e+"/water/tanks/"+f,schemaPath:"#/properties/water/properties/tanks/items/required",keyword:"required",params:{missingProperty:"id"},message:"must have required property 'id'"};i===null?i=[_]:i.push(_),a++}if(g.area===void 0||!N.call(g,"area")){let _={instancePath:e+"/water/tanks/"+f,schemaPath:"#/properties/water/properties/tanks/items/required",keyword:"required",params:{missingProperty:"area"},message:"must have required property 'area'"};i===null?i=[_]:i.push(_),a++}if(g.height===void 0||!N.call(g,"height")){let _={instancePath:e+"/water/tanks/"+f,schemaPath:"#/properties/water/properties/tanks/items/required",keyword:"required",params:{missingProperty:"height"},message:"must have required property 'height'"};i===null?i=[_]:i.push(_),a++}if(g.level===void 0||!N.call(g,"level")){let _={instancePath:e+"/water/tanks/"+f,schemaPath:"#/properties/water/properties/tanks/items/required",keyword:"required",params:{missingProperty:"level"},message:"must have required property 'level'"};i===null?i=[_]:i.push(_),a++}if(g.id!==void 0&&N.call(g,"id")){let _=g.id;if(typeof _=="string"){if(!ut.test(_)){let v={instancePath:e+"/water/tanks/"+f+"/id",schemaPath:"#/properties/water/properties/tanks/items/properties/id/pattern",keyword:"pattern",params:{pattern:"^[a-zA-Z0-9_.-]{1,64}$"},message:'must match pattern "^[a-zA-Z0-9_.-]{1,64}$"'};i===null?i=[v]:i.push(v),a++}}else{let v={instancePath:e+"/water/tanks/"+f+"/id",schemaPath:"#/properties/water/properties/tanks/items/properties/id/type",keyword:"type",params:{type:"string"},message:"must be string"};i===null?i=[v]:i.push(v),a++}}if(g.name!==void 0&&N.call(g,"name")&&typeof g.name!="string"){let _={instancePath:e+"/water/tanks/"+f+"/name",schemaPath:"#/properties/water/properties/tanks/items/properties/name/type",keyword:"type",params:{type:"string"},message:"must be string"};i===null?i=[_]:i.push(_),a++}if(g.rect!==void 0&&N.call(g,"rect")){let _=g.rect;if(Array.isArray(_)){if(_.length>4){let A={instancePath:e+"/water/tanks/"+f+"/rect",schemaPath:"#/properties/water/properties/tanks/items/properties/rect/maxItems",keyword:"maxItems",params:{limit:4},message:"must NOT have more than 4 items"};i===null?i=[A]:i.push(A),a++}if(_.length<4){let A={instancePath:e+"/water/tanks/"+f+"/rect",schemaPath:"#/properties/water/properties/tanks/items/properties/rect/minItems",keyword:"minItems",params:{limit:4},message:"must NOT have fewer than 4 items"};i===null?i=[A]:i.push(A),a++}let v=_.length;for(let A=0;A<v;A++){let R=_[A];if(!(typeof R=="number"&&isFinite(R))){let k={instancePath:e+"/water/tanks/"+f+"/rect/"+A,schemaPath:"#/properties/water/properties/tanks/items/properties/rect/items/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[k]:i.push(k),a++}}}else{let v={instancePath:e+"/water/tanks/"+f+"/rect",schemaPath:"#/properties/water/properties/tanks/items/properties/rect/type",keyword:"type",params:{type:"array"},message:"must be array"};i===null?i=[v]:i.push(v),a++}}if(g.round!==void 0&&N.call(g,"round")&&typeof g.round!="boolean"){let _={instancePath:e+"/water/tanks/"+f+"/round",schemaPath:"#/properties/water/properties/tanks/items/properties/round/type",keyword:"type",params:{type:"boolean"},message:"must be boolean"};i===null?i=[_]:i.push(_),a++}if(g.schematic!==void 0&&N.call(g,"schematic")&&typeof g.schematic!="boolean"){let _={instancePath:e+"/water/tanks/"+f+"/schematic",schemaPath:"#/properties/water/properties/tanks/items/properties/schematic/type",keyword:"type",params:{type:"boolean"},message:"must be boolean"};i===null?i=[_]:i.push(_),a++}if(g.area!==void 0&&N.call(g,"area")){let _=g.area;if(typeof _=="number"&&isFinite(_)){if(_<=0||isNaN(_)){let v={instancePath:e+"/water/tanks/"+f+"/area",schemaPath:"#/properties/water/properties/tanks/items/properties/area/exclusiveMinimum",keyword:"exclusiveMinimum",params:{comparison:">",limit:0},message:"must be > 0"};i===null?i=[v]:i.push(v),a++}}else{let v={instancePath:e+"/water/tanks/"+f+"/area",schemaPath:"#/properties/water/properties/tanks/items/properties/area/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[v]:i.push(v),a++}}if(g.height!==void 0&&N.call(g,"height")){let _=g.height;if(typeof _=="number"&&isFinite(_)){if(_<=0||isNaN(_)){let v={instancePath:e+"/water/tanks/"+f+"/height",schemaPath:"#/properties/water/properties/tanks/items/properties/height/exclusiveMinimum",keyword:"exclusiveMinimum",params:{comparison:">",limit:0},message:"must be > 0"};i===null?i=[v]:i.push(v),a++}}else{let v={instancePath:e+"/water/tanks/"+f+"/height",schemaPath:"#/properties/water/properties/tanks/items/properties/height/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[v]:i.push(v),a++}}if(g.base!==void 0&&N.call(g,"base")){let _=g.base;if(!(typeof _=="number"&&isFinite(_))){let v={instancePath:e+"/water/tanks/"+f+"/base",schemaPath:"#/properties/water/properties/tanks/items/properties/base/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[v]:i.push(v),a++}}if(g.level!==void 0&&N.call(g,"level")){let _=g.level;if(!(typeof _=="number"&&isFinite(_))){let v={instancePath:e+"/water/tanks/"+f+"/level",schemaPath:"#/properties/water/properties/tanks/items/properties/level/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[v]:i.push(v),a++}}}else{let _={instancePath:e+"/water/tanks/"+f,schemaPath:"#/properties/water/properties/tanks/items/type",keyword:"type",params:{type:"object"},message:"must be object"};i===null?i=[_]:i.push(_),a++}}}else{let h={instancePath:e+"/water/tanks",schemaPath:"#/properties/water/properties/tanks/type",keyword:"type",params:{type:"array"},message:"must be array"};i===null?i=[h]:i.push(h),a++}}if(x.links!==void 0&&N.call(x,"links")){let p=x.links;if(Array.isArray(p)){if(p.length>80){let f={instancePath:e+"/water/links",schemaPath:"#/properties/water/properties/links/maxItems",keyword:"maxItems",params:{limit:80},message:"must NOT have more than 80 items"};i===null?i=[f]:i.push(f),a++}if(p.length<0){let f={instancePath:e+"/water/links",schemaPath:"#/properties/water/properties/links/minItems",keyword:"minItems",params:{limit:0},message:"must NOT have fewer than 0 items"};i===null?i=[f]:i.push(f),a++}let h=p.length;for(let f=0;f<h;f++){let g=p[f];if(g&&typeof g=="object"&&!Array.isArray(g)){if(g.id===void 0||!N.call(g,"id")){let _={instancePath:e+"/water/links/"+f,schemaPath:"#/properties/water/properties/links/items/required",keyword:"required",params:{missingProperty:"id"},message:"must have required property 'id'"};i===null?i=[_]:i.push(_),a++}if(g.type===void 0||!N.call(g,"type")){let _={instancePath:e+"/water/links/"+f,schemaPath:"#/properties/water/properties/links/items/required",keyword:"required",params:{missingProperty:"type"},message:"must have required property 'type'"};i===null?i=[_]:i.push(_),a++}if(g.id!==void 0&&N.call(g,"id")){let _=g.id;if(typeof _=="string"){if(!ut.test(_)){let v={instancePath:e+"/water/links/"+f+"/id",schemaPath:"#/properties/water/properties/links/items/properties/id/pattern",keyword:"pattern",params:{pattern:"^[a-zA-Z0-9_.-]{1,64}$"},message:'must match pattern "^[a-zA-Z0-9_.-]{1,64}$"'};i===null?i=[v]:i.push(v),a++}}else{let v={instancePath:e+"/water/links/"+f+"/id",schemaPath:"#/properties/water/properties/links/items/properties/id/type",keyword:"type",params:{type:"string"},message:"must be string"};i===null?i=[v]:i.push(v),a++}}if(g.type!==void 0&&N.call(g,"type")){let _=g.type;if(!(_==="fill"||_==="drain"||_==="loop"||_==="pump"||_==="opening"||_==="weir"||_==="siphon"||_==="backflow")){let v={instancePath:e+"/water/links/"+f+"/type",schemaPath:"#/properties/water/properties/links/items/properties/type/enum",keyword:"enum",params:{allowedValues:ci.properties.water.properties.links.items.properties.type.enum},message:"must be equal to one of the allowed values"};i===null?i=[v]:i.push(v),a++}}if(g.from!==void 0&&N.call(g,"from")){let _=g.from;if(typeof _=="string"){if(!ut.test(_)){let v={instancePath:e+"/water/links/"+f+"/from",schemaPath:"#/properties/water/properties/links/items/properties/from/pattern",keyword:"pattern",params:{pattern:"^[a-zA-Z0-9_.-]{1,64}$"},message:'must match pattern "^[a-zA-Z0-9_.-]{1,64}$"'};i===null?i=[v]:i.push(v),a++}}else{let v={instancePath:e+"/water/links/"+f+"/from",schemaPath:"#/properties/water/properties/links/items/properties/from/type",keyword:"type",params:{type:"string"},message:"must be string"};i===null?i=[v]:i.push(v),a++}}if(g.to!==void 0&&N.call(g,"to")){let _=g.to;if(typeof _=="string"){if(!ut.test(_)){let v={instancePath:e+"/water/links/"+f+"/to",schemaPath:"#/properties/water/properties/links/items/properties/to/pattern",keyword:"pattern",params:{pattern:"^[a-zA-Z0-9_.-]{1,64}$"},message:'must match pattern "^[a-zA-Z0-9_.-]{1,64}$"'};i===null?i=[v]:i.push(v),a++}}else{let v={instancePath:e+"/water/links/"+f+"/to",schemaPath:"#/properties/water/properties/links/items/properties/to/type",keyword:"type",params:{type:"string"},message:"must be string"};i===null?i=[v]:i.push(v),a++}}if(g.intake!==void 0&&N.call(g,"intake")){let _=g.intake;if(typeof _=="string"){if(!ut.test(_)){let v={instancePath:e+"/water/links/"+f+"/intake",schemaPath:"#/properties/water/properties/links/items/properties/intake/pattern",keyword:"pattern",params:{pattern:"^[a-zA-Z0-9_.-]{1,64}$"},message:'must match pattern "^[a-zA-Z0-9_.-]{1,64}$"'};i===null?i=[v]:i.push(v),a++}}else{let v={instancePath:e+"/water/links/"+f+"/intake",schemaPath:"#/properties/water/properties/links/items/properties/intake/type",keyword:"type",params:{type:"string"},message:"must be string"};i===null?i=[v]:i.push(v),a++}}if(g.returnId!==void 0&&N.call(g,"returnId")){let _=g.returnId;if(typeof _=="string"){if(!ut.test(_)){let v={instancePath:e+"/water/links/"+f+"/returnId",schemaPath:"#/properties/water/properties/links/items/properties/returnId/pattern",keyword:"pattern",params:{pattern:"^[a-zA-Z0-9_.-]{1,64}$"},message:'must match pattern "^[a-zA-Z0-9_.-]{1,64}$"'};i===null?i=[v]:i.push(v),a++}}else{let v={instancePath:e+"/water/links/"+f+"/returnId",schemaPath:"#/properties/water/properties/links/items/properties/returnId/type",keyword:"type",params:{type:"string"},message:"must be string"};i===null?i=[v]:i.push(v),a++}}if(g.reverseId!==void 0&&N.call(g,"reverseId")){let _=g.reverseId;if(typeof _=="string"){if(!ut.test(_)){let v={instancePath:e+"/water/links/"+f+"/reverseId",schemaPath:"#/properties/water/properties/links/items/properties/reverseId/pattern",keyword:"pattern",params:{pattern:"^[a-zA-Z0-9_.-]{1,64}$"},message:'must match pattern "^[a-zA-Z0-9_.-]{1,64}$"'};i===null?i=[v]:i.push(v),a++}}else{let v={instancePath:e+"/water/links/"+f+"/reverseId",schemaPath:"#/properties/water/properties/links/items/properties/reverseId/type",keyword:"type",params:{type:"string"},message:"must be string"};i===null?i=[v]:i.push(v),a++}}if(g.path!==void 0&&N.call(g,"path")){let _=g.path;if(Array.isArray(_)){if(_.length>64){let A={instancePath:e+"/water/links/"+f+"/path",schemaPath:"#/properties/water/properties/links/items/properties/path/maxItems",keyword:"maxItems",params:{limit:64},message:"must NOT have more than 64 items"};i===null?i=[A]:i.push(A),a++}if(_.length<2){let A={instancePath:e+"/water/links/"+f+"/path",schemaPath:"#/properties/water/properties/links/items/properties/path/minItems",keyword:"minItems",params:{limit:2},message:"must NOT have fewer than 2 items"};i===null?i=[A]:i.push(A),a++}let v=_.length;for(let A=0;A<v;A++){let R=_[A];if(Array.isArray(R)){if(R.length>3){let P={instancePath:e+"/water/links/"+f+"/path/"+A,schemaPath:"#/properties/water/properties/links/items/properties/path/items/maxItems",keyword:"maxItems",params:{limit:3},message:"must NOT have more than 3 items"};i===null?i=[P]:i.push(P),a++}if(R.length<3){let P={instancePath:e+"/water/links/"+f+"/path/"+A,schemaPath:"#/properties/water/properties/links/items/properties/path/items/minItems",keyword:"minItems",params:{limit:3},message:"must NOT have fewer than 3 items"};i===null?i=[P]:i.push(P),a++}let k=R.length;for(let P=0;P<k;P++){let I=R[P];if(!(typeof I=="number"&&isFinite(I))){let L={instancePath:e+"/water/links/"+f+"/path/"+A+"/"+P,schemaPath:"#/properties/water/properties/links/items/properties/path/items/items/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[L]:i.push(L),a++}}}else{let k={instancePath:e+"/water/links/"+f+"/path/"+A,schemaPath:"#/properties/water/properties/links/items/properties/path/items/type",keyword:"type",params:{type:"array"},message:"must be array"};i===null?i=[k]:i.push(k),a++}}}else{let v={instancePath:e+"/water/links/"+f+"/path",schemaPath:"#/properties/water/properties/links/items/properties/path/type",keyword:"type",params:{type:"array"},message:"must be array"};i===null?i=[v]:i.push(v),a++}}if(g.diameter!==void 0&&N.call(g,"diameter")){let _=g.diameter;if(typeof _=="number"&&isFinite(_)){if(_<=0||isNaN(_)){let v={instancePath:e+"/water/links/"+f+"/diameter",schemaPath:"#/properties/water/properties/links/items/properties/diameter/exclusiveMinimum",keyword:"exclusiveMinimum",params:{comparison:">",limit:0},message:"must be > 0"};i===null?i=[v]:i.push(v),a++}}else{let v={instancePath:e+"/water/links/"+f+"/diameter",schemaPath:"#/properties/water/properties/links/items/properties/diameter/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[v]:i.push(v),a++}}if(g.length!==void 0&&N.call(g,"length")){let _=g.length;if(!(typeof _=="number"&&isFinite(_))){let v={instancePath:e+"/water/links/"+f+"/length",schemaPath:"#/properties/water/properties/links/items/properties/length/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[v]:i.push(v),a++}}if(g.lossK!==void 0&&N.call(g,"lossK")){let _=g.lossK;if(!(typeof _=="number"&&isFinite(_))){let v={instancePath:e+"/water/links/"+f+"/lossK",schemaPath:"#/properties/water/properties/links/items/properties/lossK/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[v]:i.push(v),a++}}if(g.friction!==void 0&&N.call(g,"friction")){let _=g.friction;if(!(typeof _=="number"&&isFinite(_))){let v={instancePath:e+"/water/links/"+f+"/friction",schemaPath:"#/properties/water/properties/links/items/properties/friction/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[v]:i.push(v),a++}}if(g.flow!==void 0&&N.call(g,"flow")){let _=g.flow;if(!(typeof _=="number"&&isFinite(_))){let v={instancePath:e+"/water/links/"+f+"/flow",schemaPath:"#/properties/water/properties/links/items/properties/flow/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[v]:i.push(v),a++}}if(g.cutoff!==void 0&&N.call(g,"cutoff")){let _=g.cutoff;if(!(typeof _=="number"&&isFinite(_))){let v={instancePath:e+"/water/links/"+f+"/cutoff",schemaPath:"#/properties/water/properties/links/items/properties/cutoff/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[v]:i.push(v),a++}}if(g.cd!==void 0&&N.call(g,"cd")){let _=g.cd;if(!(typeof _=="number"&&isFinite(_))){let v={instancePath:e+"/water/links/"+f+"/cd",schemaPath:"#/properties/water/properties/links/items/properties/cd/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[v]:i.push(v),a++}}if(g.area!==void 0&&N.call(g,"area")){let _=g.area;if(typeof _=="number"&&isFinite(_)){if(_<=0||isNaN(_)){let v={instancePath:e+"/water/links/"+f+"/area",schemaPath:"#/properties/water/properties/links/items/properties/area/exclusiveMinimum",keyword:"exclusiveMinimum",params:{comparison:">",limit:0},message:"must be > 0"};i===null?i=[v]:i.push(v),a++}}else{let v={instancePath:e+"/water/links/"+f+"/area",schemaPath:"#/properties/water/properties/links/items/properties/area/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[v]:i.push(v),a++}}if(g.sill!==void 0&&N.call(g,"sill")){let _=g.sill;if(!(typeof _=="number"&&isFinite(_))){let v={instancePath:e+"/water/links/"+f+"/sill",schemaPath:"#/properties/water/properties/links/items/properties/sill/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[v]:i.push(v),a++}}if(g.height!==void 0&&N.call(g,"height")){let _=g.height;if(typeof _=="number"&&isFinite(_)){if(_<=0||isNaN(_)){let v={instancePath:e+"/water/links/"+f+"/height",schemaPath:"#/properties/water/properties/links/items/properties/height/exclusiveMinimum",keyword:"exclusiveMinimum",params:{comparison:">",limit:0},message:"must be > 0"};i===null?i=[v]:i.push(v),a++}}else{let v={instancePath:e+"/water/links/"+f+"/height",schemaPath:"#/properties/water/properties/links/items/properties/height/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[v]:i.push(v),a++}}if(g.width!==void 0&&N.call(g,"width")){let _=g.width;if(typeof _=="number"&&isFinite(_)){if(_<=0||isNaN(_)){let v={instancePath:e+"/water/links/"+f+"/width",schemaPath:"#/properties/water/properties/links/items/properties/width/exclusiveMinimum",keyword:"exclusiveMinimum",params:{comparison:">",limit:0},message:"must be > 0"};i===null?i=[v]:i.push(v),a++}}else{let v={instancePath:e+"/water/links/"+f+"/width",schemaPath:"#/properties/water/properties/links/items/properties/width/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[v]:i.push(v),a++}}if(g.crest!==void 0&&N.call(g,"crest")){let _=g.crest;if(!(typeof _=="number"&&isFinite(_))){let v={instancePath:e+"/water/links/"+f+"/crest",schemaPath:"#/properties/water/properties/links/items/properties/crest/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[v]:i.push(v),a++}}if(g.limitArea!==void 0&&N.call(g,"limitArea")){let _=g.limitArea;if(typeof _=="number"&&isFinite(_)){if(_<=0||isNaN(_)){let v={instancePath:e+"/water/links/"+f+"/limitArea",schemaPath:"#/properties/water/properties/links/items/properties/limitArea/exclusiveMinimum",keyword:"exclusiveMinimum",params:{comparison:">",limit:0},message:"must be > 0"};i===null?i=[v]:i.push(v),a++}}else{let v={instancePath:e+"/water/links/"+f+"/limitArea",schemaPath:"#/properties/water/properties/links/items/properties/limitArea/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[v]:i.push(v),a++}}if(g.wetBoth!==void 0&&N.call(g,"wetBoth")&&typeof g.wetBoth!="boolean"){let _={instancePath:e+"/water/links/"+f+"/wetBoth",schemaPath:"#/properties/water/properties/links/items/properties/wetBoth/type",keyword:"type",params:{type:"boolean"},message:"must be boolean"};i===null?i=[_]:i.push(_),a++}if(g.capturePct!==void 0&&N.call(g,"capturePct")){let _=g.capturePct;if(!(typeof _=="number"&&isFinite(_))){let v={instancePath:e+"/water/links/"+f+"/capturePct",schemaPath:"#/properties/water/properties/links/items/properties/capturePct/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[v]:i.push(v),a++}}if(g.primed!==void 0&&N.call(g,"primed")&&typeof g.primed!="boolean"){let _={instancePath:e+"/water/links/"+f+"/primed",schemaPath:"#/properties/water/properties/links/items/properties/primed/type",keyword:"type",params:{type:"boolean"},message:"must be boolean"};i===null?i=[_]:i.push(_),a++}if(g.media!==void 0&&N.call(g,"media")){let _=g.media;if(Array.isArray(_)){if(_.length>32){let A={instancePath:e+"/water/links/"+f+"/media",schemaPath:"#/properties/water/properties/links/items/properties/media/maxItems",keyword:"maxItems",params:{limit:32},message:"must NOT have more than 32 items"};i===null?i=[A]:i.push(A),a++}if(_.length<0){let A={instancePath:e+"/water/links/"+f+"/media",schemaPath:"#/properties/water/properties/links/items/properties/media/minItems",keyword:"minItems",params:{limit:0},message:"must NOT have fewer than 0 items"};i===null?i=[A]:i.push(A),a++}let v=_.length;for(let A=0;A<v;A++){let R=_[A];if(typeof R=="string"){if(!ut.test(R)){let k={instancePath:e+"/water/links/"+f+"/media/"+A,schemaPath:"#/properties/water/properties/links/items/properties/media/items/pattern",keyword:"pattern",params:{pattern:"^[a-zA-Z0-9_.-]{1,64}$"},message:'must match pattern "^[a-zA-Z0-9_.-]{1,64}$"'};i===null?i=[k]:i.push(k),a++}}else{let k={instancePath:e+"/water/links/"+f+"/media/"+A,schemaPath:"#/properties/water/properties/links/items/properties/media/items/type",keyword:"type",params:{type:"string"},message:"must be string"};i===null?i=[k]:i.push(k),a++}}}else{let v={instancePath:e+"/water/links/"+f+"/media",schemaPath:"#/properties/water/properties/links/items/properties/media/type",keyword:"type",params:{type:"array"},message:"must be array"};i===null?i=[v]:i.push(v),a++}}}else{let _={instancePath:e+"/water/links/"+f,schemaPath:"#/properties/water/properties/links/items/type",keyword:"type",params:{type:"object"},message:"must be object"};i===null?i=[_]:i.push(_),a++}}}else{let h={instancePath:e+"/water/links",schemaPath:"#/properties/water/properties/links/type",keyword:"type",params:{type:"array"},message:"must be array"};i===null?i=[h]:i.push(h),a++}}}else{let p={instancePath:e+"/water",schemaPath:"#/properties/water/type",keyword:"type",params:{type:"object"},message:"must be object"};i===null?i=[p]:i.push(p),a++}}if(o.hydraulics!==void 0&&N.call(o,"hydraulics")){let x=o.hydraulics;if(x&&typeof x=="object"&&!Array.isArray(x)){if(x.curve===void 0||!N.call(x,"curve")){let p={instancePath:e+"/hydraulics",schemaPath:"#/properties/hydraulics/required",keyword:"required",params:{missingProperty:"curve"},message:"must have required property 'curve'"};i===null?i=[p]:i.push(p),a++}if(x.curve!==void 0&&N.call(x,"curve")){let p=x.curve;if(Array.isArray(p)){if(p.length>32){let f={instancePath:e+"/hydraulics/curve",schemaPath:"#/properties/hydraulics/properties/curve/maxItems",keyword:"maxItems",params:{limit:32},message:"must NOT have more than 32 items"};i===null?i=[f]:i.push(f),a++}if(p.length<2){let f={instancePath:e+"/hydraulics/curve",schemaPath:"#/properties/hydraulics/properties/curve/minItems",keyword:"minItems",params:{limit:2},message:"must NOT have fewer than 2 items"};i===null?i=[f]:i.push(f),a++}let h=p.length;for(let f=0;f<h;f++){let g=p[f];if(Array.isArray(g)){if(g.length>2){let v={instancePath:e+"/hydraulics/curve/"+f,schemaPath:"#/properties/hydraulics/properties/curve/items/maxItems",keyword:"maxItems",params:{limit:2},message:"must NOT have more than 2 items"};i===null?i=[v]:i.push(v),a++}if(g.length<2){let v={instancePath:e+"/hydraulics/curve/"+f,schemaPath:"#/properties/hydraulics/properties/curve/items/minItems",keyword:"minItems",params:{limit:2},message:"must NOT have fewer than 2 items"};i===null?i=[v]:i.push(v),a++}let _=g.length;for(let v=0;v<_;v++){let A=g[v];if(typeof A=="number"&&isFinite(A)){if(A>1e6||isNaN(A)){let R={instancePath:e+"/hydraulics/curve/"+f+"/"+v,schemaPath:"#/properties/hydraulics/properties/curve/items/items/maximum",keyword:"maximum",params:{comparison:"<=",limit:1e6},message:"must be <= 1000000"};i===null?i=[R]:i.push(R),a++}if(A<0||isNaN(A)){let R={instancePath:e+"/hydraulics/curve/"+f+"/"+v,schemaPath:"#/properties/hydraulics/properties/curve/items/items/minimum",keyword:"minimum",params:{comparison:">=",limit:0},message:"must be >= 0"};i===null?i=[R]:i.push(R),a++}}else{let R={instancePath:e+"/hydraulics/curve/"+f+"/"+v,schemaPath:"#/properties/hydraulics/properties/curve/items/items/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[R]:i.push(R),a++}}}else{let _={instancePath:e+"/hydraulics/curve/"+f,schemaPath:"#/properties/hydraulics/properties/curve/items/type",keyword:"type",params:{type:"array"},message:"must be array"};i===null?i=[_]:i.push(_),a++}}}else{let h={instancePath:e+"/hydraulics/curve",schemaPath:"#/properties/hydraulics/properties/curve/type",keyword:"type",params:{type:"array"},message:"must be array"};i===null?i=[h]:i.push(h),a++}}if(x.staticHead!==void 0&&N.call(x,"staticHead")){let p=x.staticHead;if(typeof p=="number"&&isFinite(p)){if(p>1e5||isNaN(p)){let h={instancePath:e+"/hydraulics/staticHead",schemaPath:"#/properties/hydraulics/properties/staticHead/maximum",keyword:"maximum",params:{comparison:"<=",limit:1e5},message:"must be <= 100000"};i===null?i=[h]:i.push(h),a++}if(p<0||isNaN(p)){let h={instancePath:e+"/hydraulics/staticHead",schemaPath:"#/properties/hydraulics/properties/staticHead/minimum",keyword:"minimum",params:{comparison:">=",limit:0},message:"must be >= 0"};i===null?i=[h]:i.push(h),a++}}else{let h={instancePath:e+"/hydraulics/staticHead",schemaPath:"#/properties/hydraulics/properties/staticHead/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[h]:i.push(h),a++}}if(x.pipeHead!==void 0&&N.call(x,"pipeHead")){let p=x.pipeHead;if(typeof p=="number"&&isFinite(p)){if(p>1e5||isNaN(p)){let h={instancePath:e+"/hydraulics/pipeHead",schemaPath:"#/properties/hydraulics/properties/pipeHead/maximum",keyword:"maximum",params:{comparison:"<=",limit:1e5},message:"must be <= 100000"};i===null?i=[h]:i.push(h),a++}if(p<0||isNaN(p)){let h={instancePath:e+"/hydraulics/pipeHead",schemaPath:"#/properties/hydraulics/properties/pipeHead/minimum",keyword:"minimum",params:{comparison:">=",limit:0},message:"must be >= 0"};i===null?i=[h]:i.push(h),a++}}else{let h={instancePath:e+"/hydraulics/pipeHead",schemaPath:"#/properties/hydraulics/properties/pipeHead/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[h]:i.push(h),a++}}}else{let p={instancePath:e+"/hydraulics",schemaPath:"#/properties/hydraulics/type",keyword:"type",params:{type:"object"},message:"must be object"};i===null?i=[p]:i.push(p),a++}}if(o.tracking!==void 0&&N.call(o,"tracking")){let x=o.tracking;if(x&&typeof x=="object"&&!Array.isArray(x)){if(x.count!==void 0&&N.call(x,"count")){let p=x.count;if(!(typeof p=="number"&&!(p%1)&&!isNaN(p)&&isFinite(p))){let h={instancePath:e+"/tracking/count",schemaPath:"#/properties/tracking/properties/count/type",keyword:"type",params:{type:"integer"},message:"must be integer"};i===null?i=[h]:i.push(h),a++}if(typeof p=="number"&&isFinite(p)){if(p>3e3||isNaN(p)){let h={instancePath:e+"/tracking/count",schemaPath:"#/properties/tracking/properties/count/maximum",keyword:"maximum",params:{comparison:"<=",limit:3e3},message:"must be <= 3000"};i===null?i=[h]:i.push(h),a++}if(p<1||isNaN(p)){let h={instancePath:e+"/tracking/count",schemaPath:"#/properties/tracking/properties/count/minimum",keyword:"minimum",params:{comparison:">=",limit:1},message:"must be >= 1"};i===null?i=[h]:i.push(h),a++}}}if(x.seconds!==void 0&&N.call(x,"seconds")){let p=x.seconds;if(typeof p=="number"&&isFinite(p)){if(p>300||isNaN(p)){let h={instancePath:e+"/tracking/seconds",schemaPath:"#/properties/tracking/properties/seconds/maximum",keyword:"maximum",params:{comparison:"<=",limit:300},message:"must be <= 300"};i===null?i=[h]:i.push(h),a++}if(p<.1||isNaN(p)){let h={instancePath:e+"/tracking/seconds",schemaPath:"#/properties/tracking/properties/seconds/minimum",keyword:"minimum",params:{comparison:">=",limit:.1},message:"must be >= 0.1"};i===null?i=[h]:i.push(h),a++}}else{let h={instancePath:e+"/tracking/seconds",schemaPath:"#/properties/tracking/properties/seconds/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[h]:i.push(h),a++}}if(x.seed!==void 0&&N.call(x,"seed")){let p=x.seed;if(!(typeof p=="number"&&!(p%1)&&!isNaN(p)&&isFinite(p))){let h={instancePath:e+"/tracking/seed",schemaPath:"#/properties/tracking/properties/seed/type",keyword:"type",params:{type:"integer"},message:"must be integer"};i===null?i=[h]:i.push(h),a++}if(typeof p=="number"&&isFinite(p)){if(p>2147483647||isNaN(p)){let h={instancePath:e+"/tracking/seed",schemaPath:"#/properties/tracking/properties/seed/maximum",keyword:"maximum",params:{comparison:"<=",limit:2147483647},message:"must be <= 2147483647"};i===null?i=[h]:i.push(h),a++}if(p<0||isNaN(p)){let h={instancePath:e+"/tracking/seed",schemaPath:"#/properties/tracking/properties/seed/minimum",keyword:"minimum",params:{comparison:">=",limit:0},message:"must be >= 0"};i===null?i=[h]:i.push(h),a++}}}if(x.release!==void 0&&N.call(x,"release")){let p=x.release;if(!(p==="volume"||p==="point"||p==="bottom")){let h={instancePath:e+"/tracking/release",schemaPath:"#/properties/tracking/properties/release/enum",keyword:"enum",params:{allowedValues:ci.properties.tracking.properties.release.enum},message:"must be equal to one of the allowed values"};i===null?i=[h]:i.push(h),a++}}if(x.center!==void 0&&N.call(x,"center")){let p=x.center;if(Array.isArray(p)){if(p.length>3){let f={instancePath:e+"/tracking/center",schemaPath:"#/properties/tracking/properties/center/maxItems",keyword:"maxItems",params:{limit:3},message:"must NOT have more than 3 items"};i===null?i=[f]:i.push(f),a++}if(p.length<3){let f={instancePath:e+"/tracking/center",schemaPath:"#/properties/tracking/properties/center/minItems",keyword:"minItems",params:{limit:3},message:"must NOT have fewer than 3 items"};i===null?i=[f]:i.push(f),a++}let h=p.length;for(let f=0;f<h;f++){let g=p[f];if(!(typeof g=="number"&&isFinite(g))){let _={instancePath:e+"/tracking/center/"+f,schemaPath:"#/properties/tracking/properties/center/items/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[_]:i.push(_),a++}}}else{let h={instancePath:e+"/tracking/center",schemaPath:"#/properties/tracking/properties/center/type",keyword:"type",params:{type:"array"},message:"must be array"};i===null?i=[h]:i.push(h),a++}}if(x.size!==void 0&&N.call(x,"size")){let p=x.size;if(Array.isArray(p)){if(p.length>3){let f={instancePath:e+"/tracking/size",schemaPath:"#/properties/tracking/properties/size/maxItems",keyword:"maxItems",params:{limit:3},message:"must NOT have more than 3 items"};i===null?i=[f]:i.push(f),a++}if(p.length<3){let f={instancePath:e+"/tracking/size",schemaPath:"#/properties/tracking/properties/size/minItems",keyword:"minItems",params:{limit:3},message:"must NOT have fewer than 3 items"};i===null?i=[f]:i.push(f),a++}let h=p.length;for(let f=0;f<h;f++){let g=p[f];if(typeof g=="number"&&isFinite(g)){if(g<=0||isNaN(g)){let _={instancePath:e+"/tracking/size/"+f,schemaPath:"#/properties/tracking/properties/size/items/exclusiveMinimum",keyword:"exclusiveMinimum",params:{comparison:">",limit:0},message:"must be > 0"};i===null?i=[_]:i.push(_),a++}}else{let _={instancePath:e+"/tracking/size/"+f,schemaPath:"#/properties/tracking/properties/size/items/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[_]:i.push(_),a++}}}else{let h={instancePath:e+"/tracking/size",schemaPath:"#/properties/tracking/properties/size/type",keyword:"type",params:{type:"array"},message:"must be array"};i===null?i=[h]:i.push(h),a++}}if(x.settling!==void 0&&N.call(x,"settling")){let p=x.settling;if(typeof p=="number"&&isFinite(p)){if(p>50||isNaN(p)){let h={instancePath:e+"/tracking/settling",schemaPath:"#/properties/tracking/properties/settling/maximum",keyword:"maximum",params:{comparison:"<=",limit:50},message:"must be <= 50"};i===null?i=[h]:i.push(h),a++}if(p<0||isNaN(p)){let h={instancePath:e+"/tracking/settling",schemaPath:"#/properties/tracking/properties/settling/minimum",keyword:"minimum",params:{comparison:">=",limit:0},message:"must be >= 0"};i===null?i=[h]:i.push(h),a++}}else{let h={instancePath:e+"/tracking/settling",schemaPath:"#/properties/tracking/properties/settling/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[h]:i.push(h),a++}}if(x.lift!==void 0&&N.call(x,"lift")){let p=x.lift;if(typeof p=="number"&&isFinite(p)){if(p>100||isNaN(p)){let h={instancePath:e+"/tracking/lift",schemaPath:"#/properties/tracking/properties/lift/maximum",keyword:"maximum",params:{comparison:"<=",limit:100},message:"must be <= 100"};i===null?i=[h]:i.push(h),a++}if(p<0||isNaN(p)){let h={instancePath:e+"/tracking/lift",schemaPath:"#/properties/tracking/properties/lift/minimum",keyword:"minimum",params:{comparison:">=",limit:0},message:"must be >= 0"};i===null?i=[h]:i.push(h),a++}}else{let h={instancePath:e+"/tracking/lift",schemaPath:"#/properties/tracking/properties/lift/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[h]:i.push(h),a++}}if(x.entry!==void 0&&N.call(x,"entry")&&typeof x.entry!="string"){let p={instancePath:e+"/tracking/entry",schemaPath:"#/properties/tracking/properties/entry/type",keyword:"type",params:{type:"string"},message:"must be string"};i===null?i=[p]:i.push(p),a++}if(x.returnId!==void 0&&N.call(x,"returnId")&&typeof x.returnId!="string"){let p={instancePath:e+"/tracking/returnId",schemaPath:"#/properties/tracking/properties/returnId/type",keyword:"type",params:{type:"string"},message:"must be string"};i===null?i=[p]:i.push(p),a++}}else{let p={instancePath:e+"/tracking",schemaPath:"#/properties/tracking/type",keyword:"type",params:{type:"object"},message:"must be object"};i===null?i=[p]:i.push(p),a++}}if(o.objects!==void 0&&N.call(o,"objects")){let x=o.objects;if(Array.isArray(x)){if(x.length>350){let h={instancePath:e+"/objects",schemaPath:"#/properties/objects/maxItems",keyword:"maxItems",params:{limit:350},message:"must NOT have more than 350 items"};i===null?i=[h]:i.push(h),a++}if(x.length<0){let h={instancePath:e+"/objects",schemaPath:"#/properties/objects/minItems",keyword:"minItems",params:{limit:0},message:"must NOT have fewer than 0 items"};i===null?i=[h]:i.push(h),a++}let p=x.length;for(let h=0;h<p;h++){let f=x[h],g=a,_=!0,v=a;if(f&&typeof f=="object"&&!Array.isArray(f)){let M;if((f.type===void 0||!N.call(f,"type"))&&(M="type")){let S={};i===null?i=[S]:i.push(S),a++}else if(f.type!==void 0&&N.call(f,"type")&&f.type!=="mesh"){let S={};i===null?i=[S]:i.push(S),a++}}var c=v===a;if(a=g,i!==null&&(g?i.length=g:i=null),c){let M=a;if(f&&typeof f=="object"&&!Array.isArray(f)&&(f.vertices===void 0||!N.call(f,"vertices"))){let D={instancePath:e+"/objects/"+h,schemaPath:"#/$defs/geometry/allOf/0/then/required",keyword:"required",params:{missingProperty:"vertices"},message:"must have required property 'vertices'"};i===null?i=[D]:i.push(D),a++}var c=M===a;_=c}if(!_){let M={instancePath:e+"/objects/"+h,schemaPath:"#/$defs/geometry/allOf/0/if",keyword:"if",params:{failingKeyword:"then"},message:'must match "then" schema'};i===null?i=[M]:i.push(M),a++}let A=a,R=!0,k=a;if(f&&typeof f=="object"&&!Array.isArray(f)){let M;if((f.type===void 0||!N.call(f,"type"))&&(M="type")){let S={};i===null?i=[S]:i.push(S),a++}else if(f.type!==void 0&&N.call(f,"type")&&f.type!=="polygon"){let S={};i===null?i=[S]:i.push(S),a++}}var u=k===a;if(a=A,i!==null&&(A?i.length=A:i=null),u){let M=a;if(f&&typeof f=="object"&&!Array.isArray(f)&&(f.points===void 0||!N.call(f,"points"))){let D={instancePath:e+"/objects/"+h,schemaPath:"#/$defs/geometry/allOf/1/then/required",keyword:"required",params:{missingProperty:"points"},message:"must have required property 'points'"};i===null?i=[D]:i.push(D),a++}var u=M===a;R=u}if(!R){let M={instancePath:e+"/objects/"+h,schemaPath:"#/$defs/geometry/allOf/1/if",keyword:"if",params:{failingKeyword:"then"},message:'must match "then" schema'};i===null?i=[M]:i.push(M),a++}let P=a,I=!0,L=a;if(f&&typeof f=="object"&&!Array.isArray(f)){let M;if((f.spray===void 0||!N.call(f,"spray"))&&(M="spray")){let S={};i===null?i=[S]:i.push(S),a++}}var d=L===a;if(a=P,i!==null&&(P?i.length=P:i=null),d){let M=a;if(f&&typeof f=="object"&&!Array.isArray(f)&&f.type!==void 0&&N.call(f,"type")&&f.type!=="inlet"){let D={instancePath:e+"/objects/"+h+"/type",schemaPath:"#/$defs/geometry/allOf/2/then/properties/type/const",keyword:"const",params:{allowedValue:"inlet"},message:"must be equal to constant"};i===null?i=[D]:i.push(D),a++}var d=M===a;if(I=d,I){var m={};m.type=!0}}if(!I){let M={instancePath:e+"/objects/"+h,schemaPath:"#/$defs/geometry/allOf/2/if",keyword:"if",params:{failingKeyword:"then"},message:'must match "then" schema'};i===null?i=[M]:i.push(M),a++}m!==!0&&(m=m||{},m.type=!0);let O=a,X=!0,V=a;if(f&&typeof f=="object"&&!Array.isArray(f)){let M;if((f.skimmer===void 0||!N.call(f,"skimmer"))&&(M="skimmer")){let S={};i===null?i=[S]:i.push(S),a++}}var y=V===a;if(a=O,i!==null&&(O?i.length=O:i=null),y){let M=a;if(f&&typeof f=="object"&&!Array.isArray(f)&&f.type!==void 0&&N.call(f,"type")&&f.type!=="outlet"){let D={instancePath:e+"/objects/"+h+"/type",schemaPath:"#/$defs/geometry/allOf/3/then/properties/type/const",keyword:"const",params:{allowedValue:"outlet"},message:"must be equal to constant"};i===null?i=[D]:i.push(D),a++}var y=M===a;if(X=y,X){var b={};b.type=!0}}if(!X){let M={instancePath:e+"/objects/"+h,schemaPath:"#/$defs/geometry/allOf/3/if",keyword:"if",params:{failingKeyword:"then"},message:'must match "then" schema'};i===null?i=[M]:i.push(M),a++}if(m!==!0&&b!==void 0&&(b===!0?m=!0:(m=m||{},Object.assign(m,b))),f&&typeof f=="object"&&!Array.isArray(f)){if(f.type===void 0||!N.call(f,"type")){let M={instancePath:e+"/objects/"+h,schemaPath:"#/$defs/geometry/required",keyword:"required",params:{missingProperty:"type"},message:"must have required property 'type'"};i===null?i=[M]:i.push(M),a++}if(m!==!0&&(m=m||{},m.name=!0,m.disabled=!0,m.hidden=!0,m.id=!0,m.type=!0,m.role=!0,m.position=!0,m.size=!0,m.rotation=!0,m.networkOnly=!0,m.material=!0,m.axis=!0,m.resistance=!0,m.clogging=!0,m.capturePct=!0,m.flow=!0,m.diameter=!0,m.inner=!0,m.color=!0,m.opacity=!0,m.drag=!0,m.skimmer=!0,m.spray=!0,m.points=!0,m.vertices=!0),f.name!==void 0&&N.call(f,"name")&&typeof f.name!="string"){let M={instancePath:e+"/objects/"+h+"/name",schemaPath:"#/$defs/geometry/properties/name/type",keyword:"type",params:{type:"string"},message:"must be string"};i===null?i=[M]:i.push(M),a++}if(f.disabled!==void 0&&N.call(f,"disabled")&&typeof f.disabled!="boolean"){let M={instancePath:e+"/objects/"+h+"/disabled",schemaPath:"#/$defs/geometry/properties/disabled/type",keyword:"type",params:{type:"boolean"},message:"must be boolean"};i===null?i=[M]:i.push(M),a++}if(f.hidden!==void 0&&N.call(f,"hidden")&&typeof f.hidden!="boolean"){let M={instancePath:e+"/objects/"+h+"/hidden",schemaPath:"#/$defs/geometry/properties/hidden/type",keyword:"type",params:{type:"boolean"},message:"must be boolean"};i===null?i=[M]:i.push(M),a++}if(f.id!==void 0&&N.call(f,"id")){let M=f.id;if(typeof M=="string"){if(!ut.test(M)){let S={instancePath:e+"/objects/"+h+"/id",schemaPath:"#/$defs/geometry/properties/id/pattern",keyword:"pattern",params:{pattern:"^[a-zA-Z0-9_.-]{1,64}$"},message:'must match pattern "^[a-zA-Z0-9_.-]{1,64}$"'};i===null?i=[S]:i.push(S),a++}}else{let S={instancePath:e+"/objects/"+h+"/id",schemaPath:"#/$defs/geometry/properties/id/type",keyword:"type",params:{type:"string"},message:"must be string"};i===null?i=[S]:i.push(S),a++}}if(f.type!==void 0&&N.call(f,"type")){let M=f.type;if(!(M==="media"||M==="inlet"||M==="outlet"||M==="pump"||M==="box"||M==="cylinder"||M==="cone"||M==="sphere"||M==="rock"||M==="plant"||M==="polygon"||M==="pipe"||M==="mesh"||M==="probe")){let S={instancePath:e+"/objects/"+h+"/type",schemaPath:"#/$defs/geometry/properties/type/enum",keyword:"enum",params:{allowedValues:zs.properties.type.enum},message:"must be equal to one of the allowed values"};i===null?i=[S]:i.push(S),a++}}if(f.role!==void 0&&N.call(f,"role")){let M=f.role;if(!(M==="solid"||M==="void"||M==="water"||M==="reference")){let S={instancePath:e+"/objects/"+h+"/role",schemaPath:"#/$defs/geometry/properties/role/enum",keyword:"enum",params:{allowedValues:zs.properties.role.enum},message:"must be equal to one of the allowed values"};i===null?i=[S]:i.push(S),a++}}if(f.position!==void 0&&N.call(f,"position")){let M=f.position;if(Array.isArray(M)){if(M.length>3){let D={instancePath:e+"/objects/"+h+"/position",schemaPath:"#/$defs/geometry/properties/position/maxItems",keyword:"maxItems",params:{limit:3},message:"must NOT have more than 3 items"};i===null?i=[D]:i.push(D),a++}if(M.length<3){let D={instancePath:e+"/objects/"+h+"/position",schemaPath:"#/$defs/geometry/properties/position/minItems",keyword:"minItems",params:{limit:3},message:"must NOT have fewer than 3 items"};i===null?i=[D]:i.push(D),a++}let S=M.length;for(let D=0;D<S;D++){let $=M[D];if(!(typeof $=="number"&&isFinite($))){let Z={instancePath:e+"/objects/"+h+"/position/"+D,schemaPath:"#/$defs/geometry/properties/position/items/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[Z]:i.push(Z),a++}}}else{let S={instancePath:e+"/objects/"+h+"/position",schemaPath:"#/$defs/geometry/properties/position/type",keyword:"type",params:{type:"array"},message:"must be array"};i===null?i=[S]:i.push(S),a++}}if(f.size!==void 0&&N.call(f,"size")){let M=f.size;if(Array.isArray(M)){if(M.length>3){let D={instancePath:e+"/objects/"+h+"/size",schemaPath:"#/$defs/geometry/properties/size/maxItems",keyword:"maxItems",params:{limit:3},message:"must NOT have more than 3 items"};i===null?i=[D]:i.push(D),a++}if(M.length<3){let D={instancePath:e+"/objects/"+h+"/size",schemaPath:"#/$defs/geometry/properties/size/minItems",keyword:"minItems",params:{limit:3},message:"must NOT have fewer than 3 items"};i===null?i=[D]:i.push(D),a++}let S=M.length;for(let D=0;D<S;D++){let $=M[D];if(typeof $=="number"&&isFinite($)){if($>1e5||isNaN($)){let Z={instancePath:e+"/objects/"+h+"/size/"+D,schemaPath:"#/$defs/geometry/properties/size/items/maximum",keyword:"maximum",params:{comparison:"<=",limit:1e5},message:"must be <= 100000"};i===null?i=[Z]:i.push(Z),a++}if($<1e-4||isNaN($)){let Z={instancePath:e+"/objects/"+h+"/size/"+D,schemaPath:"#/$defs/geometry/properties/size/items/minimum",keyword:"minimum",params:{comparison:">=",limit:1e-4},message:"must be >= 0.0001"};i===null?i=[Z]:i.push(Z),a++}}else{let Z={instancePath:e+"/objects/"+h+"/size/"+D,schemaPath:"#/$defs/geometry/properties/size/items/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[Z]:i.push(Z),a++}}}else{let S={instancePath:e+"/objects/"+h+"/size",schemaPath:"#/$defs/geometry/properties/size/type",keyword:"type",params:{type:"array"},message:"must be array"};i===null?i=[S]:i.push(S),a++}}if(f.rotation!==void 0&&N.call(f,"rotation")){let M=f.rotation;if(Array.isArray(M)){if(M.length>3){let D={instancePath:e+"/objects/"+h+"/rotation",schemaPath:"#/$defs/geometry/properties/rotation/maxItems",keyword:"maxItems",params:{limit:3},message:"must NOT have more than 3 items"};i===null?i=[D]:i.push(D),a++}if(M.length<3){let D={instancePath:e+"/objects/"+h+"/rotation",schemaPath:"#/$defs/geometry/properties/rotation/minItems",keyword:"minItems",params:{limit:3},message:"must NOT have fewer than 3 items"};i===null?i=[D]:i.push(D),a++}let S=M.length;for(let D=0;D<S;D++){let $=M[D];if(!(typeof $=="number"&&isFinite($))){let Z={instancePath:e+"/objects/"+h+"/rotation/"+D,schemaPath:"#/$defs/geometry/properties/rotation/items/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[Z]:i.push(Z),a++}}}else{let S={instancePath:e+"/objects/"+h+"/rotation",schemaPath:"#/$defs/geometry/properties/rotation/type",keyword:"type",params:{type:"array"},message:"must be array"};i===null?i=[S]:i.push(S),a++}}if(f.networkOnly!==void 0&&N.call(f,"networkOnly")&&typeof f.networkOnly!="boolean"){let M={instancePath:e+"/objects/"+h+"/networkOnly",schemaPath:"#/$defs/geometry/properties/networkOnly/type",keyword:"type",params:{type:"boolean"},message:"must be boolean"};i===null?i=[M]:i.push(M),a++}if(f.material!==void 0&&N.call(f,"material")){let M=f.material;if(!(M==="floss"||M==="sponge"||M==="rings"||M==="custom")){let S={instancePath:e+"/objects/"+h+"/material",schemaPath:"#/$defs/geometry/properties/material/enum",keyword:"enum",params:{allowedValues:zs.properties.material.enum},message:"must be equal to one of the allowed values"};i===null?i=[S]:i.push(S),a++}}if(f.axis!==void 0&&N.call(f,"axis")){let M=f.axis;if(!(M==="x"||M==="y"||M==="z")){let S={instancePath:e+"/objects/"+h+"/axis",schemaPath:"#/$defs/geometry/properties/axis/enum",keyword:"enum",params:{allowedValues:zs.properties.axis.enum},message:"must be equal to one of the allowed values"};i===null?i=[S]:i.push(S),a++}}if(f.resistance!==void 0&&N.call(f,"resistance")){let M=f.resistance;if(typeof M=="number"&&isFinite(M)){if(M>500||isNaN(M)){let S={instancePath:e+"/objects/"+h+"/resistance",schemaPath:"#/$defs/geometry/properties/resistance/maximum",keyword:"maximum",params:{comparison:"<=",limit:500},message:"must be <= 500"};i===null?i=[S]:i.push(S),a++}if(M<0||isNaN(M)){let S={instancePath:e+"/objects/"+h+"/resistance",schemaPath:"#/$defs/geometry/properties/resistance/minimum",keyword:"minimum",params:{comparison:">=",limit:0},message:"must be >= 0"};i===null?i=[S]:i.push(S),a++}}else{let S={instancePath:e+"/objects/"+h+"/resistance",schemaPath:"#/$defs/geometry/properties/resistance/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[S]:i.push(S),a++}}if(f.clogging!==void 0&&N.call(f,"clogging")){let M=f.clogging;if(typeof M=="number"&&isFinite(M)){if(M>100||isNaN(M)){let S={instancePath:e+"/objects/"+h+"/clogging",schemaPath:"#/$defs/geometry/properties/clogging/maximum",keyword:"maximum",params:{comparison:"<=",limit:100},message:"must be <= 100"};i===null?i=[S]:i.push(S),a++}if(M<0||isNaN(M)){let S={instancePath:e+"/objects/"+h+"/clogging",schemaPath:"#/$defs/geometry/properties/clogging/minimum",keyword:"minimum",params:{comparison:">=",limit:0},message:"must be >= 0"};i===null?i=[S]:i.push(S),a++}}else{let S={instancePath:e+"/objects/"+h+"/clogging",schemaPath:"#/$defs/geometry/properties/clogging/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[S]:i.push(S),a++}}if(f.capturePct!==void 0&&N.call(f,"capturePct")){let M=f.capturePct;if(typeof M=="number"&&isFinite(M)){if(M>100||isNaN(M)){let S={instancePath:e+"/objects/"+h+"/capturePct",schemaPath:"#/$defs/geometry/properties/capturePct/maximum",keyword:"maximum",params:{comparison:"<=",limit:100},message:"must be <= 100"};i===null?i=[S]:i.push(S),a++}if(M<0||isNaN(M)){let S={instancePath:e+"/objects/"+h+"/capturePct",schemaPath:"#/$defs/geometry/properties/capturePct/minimum",keyword:"minimum",params:{comparison:">=",limit:0},message:"must be >= 0"};i===null?i=[S]:i.push(S),a++}}else{let S={instancePath:e+"/objects/"+h+"/capturePct",schemaPath:"#/$defs/geometry/properties/capturePct/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[S]:i.push(S),a++}}if(f.flow!==void 0&&N.call(f,"flow")){let M=f.flow;if(typeof M=="number"&&isFinite(M)){if(M>1e8||isNaN(M)){let S={instancePath:e+"/objects/"+h+"/flow",schemaPath:"#/$defs/geometry/properties/flow/maximum",keyword:"maximum",params:{comparison:"<=",limit:1e8},message:"must be <= 100000000"};i===null?i=[S]:i.push(S),a++}if(M<0||isNaN(M)){let S={instancePath:e+"/objects/"+h+"/flow",schemaPath:"#/$defs/geometry/properties/flow/minimum",keyword:"minimum",params:{comparison:">=",limit:0},message:"must be >= 0"};i===null?i=[S]:i.push(S),a++}}else{let S={instancePath:e+"/objects/"+h+"/flow",schemaPath:"#/$defs/geometry/properties/flow/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[S]:i.push(S),a++}}if(f.diameter!==void 0&&N.call(f,"diameter")){let M=f.diameter;if(typeof M=="number"&&isFinite(M)){if(M>1e4||isNaN(M)){let S={instancePath:e+"/objects/"+h+"/diameter",schemaPath:"#/$defs/geometry/properties/diameter/maximum",keyword:"maximum",params:{comparison:"<=",limit:1e4},message:"must be <= 10000"};i===null?i=[S]:i.push(S),a++}if(M<1e-4||isNaN(M)){let S={instancePath:e+"/objects/"+h+"/diameter",schemaPath:"#/$defs/geometry/properties/diameter/minimum",keyword:"minimum",params:{comparison:">=",limit:1e-4},message:"must be >= 0.0001"};i===null?i=[S]:i.push(S),a++}}else{let S={instancePath:e+"/objects/"+h+"/diameter",schemaPath:"#/$defs/geometry/properties/diameter/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[S]:i.push(S),a++}}if(f.inner!==void 0&&N.call(f,"inner")){let M=f.inner;if(typeof M=="number"&&isFinite(M)){if(M>.99||isNaN(M)){let S={instancePath:e+"/objects/"+h+"/inner",schemaPath:"#/$defs/geometry/properties/inner/maximum",keyword:"maximum",params:{comparison:"<=",limit:.99},message:"must be <= 0.99"};i===null?i=[S]:i.push(S),a++}if(M<.01||isNaN(M)){let S={instancePath:e+"/objects/"+h+"/inner",schemaPath:"#/$defs/geometry/properties/inner/minimum",keyword:"minimum",params:{comparison:">=",limit:.01},message:"must be >= 0.01"};i===null?i=[S]:i.push(S),a++}}else{let S={instancePath:e+"/objects/"+h+"/inner",schemaPath:"#/$defs/geometry/properties/inner/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[S]:i.push(S),a++}}if(f.color!==void 0&&N.call(f,"color")){let M=f.color;if(typeof M=="string"){if(!Mh.test(M)){let S={instancePath:e+"/objects/"+h+"/color",schemaPath:"#/$defs/geometry/properties/color/pattern",keyword:"pattern",params:{pattern:"^#[0-9a-fA-F]{6}$"},message:'must match pattern "^#[0-9a-fA-F]{6}$"'};i===null?i=[S]:i.push(S),a++}}else{let S={instancePath:e+"/objects/"+h+"/color",schemaPath:"#/$defs/geometry/properties/color/type",keyword:"type",params:{type:"string"},message:"must be string"};i===null?i=[S]:i.push(S),a++}}if(f.opacity!==void 0&&N.call(f,"opacity")){let M=f.opacity;if(typeof M=="number"&&isFinite(M)){if(M>1||isNaN(M)){let S={instancePath:e+"/objects/"+h+"/opacity",schemaPath:"#/$defs/geometry/properties/opacity/maximum",keyword:"maximum",params:{comparison:"<=",limit:1},message:"must be <= 1"};i===null?i=[S]:i.push(S),a++}if(M<0||isNaN(M)){let S={instancePath:e+"/objects/"+h+"/opacity",schemaPath:"#/$defs/geometry/properties/opacity/minimum",keyword:"minimum",params:{comparison:">=",limit:0},message:"must be >= 0"};i===null?i=[S]:i.push(S),a++}}else{let S={instancePath:e+"/objects/"+h+"/opacity",schemaPath:"#/$defs/geometry/properties/opacity/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[S]:i.push(S),a++}}if(f.drag!==void 0&&N.call(f,"drag")){let M=f.drag;if(typeof M=="number"&&isFinite(M)){if(M>100||isNaN(M)){let S={instancePath:e+"/objects/"+h+"/drag",schemaPath:"#/$defs/geometry/properties/drag/maximum",keyword:"maximum",params:{comparison:"<=",limit:100},message:"must be <= 100"};i===null?i=[S]:i.push(S),a++}if(M<0||isNaN(M)){let S={instancePath:e+"/objects/"+h+"/drag",schemaPath:"#/$defs/geometry/properties/drag/minimum",keyword:"minimum",params:{comparison:">=",limit:0},message:"must be >= 0"};i===null?i=[S]:i.push(S),a++}}else{let S={instancePath:e+"/objects/"+h+"/drag",schemaPath:"#/$defs/geometry/properties/drag/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[S]:i.push(S),a++}}if(f.skimmer!==void 0&&N.call(f,"skimmer")){let M=f.skimmer;if(typeof M=="number"&&isFinite(M)){if(M>100||isNaN(M)){let S={instancePath:e+"/objects/"+h+"/skimmer",schemaPath:"#/$defs/geometry/properties/skimmer/maximum",keyword:"maximum",params:{comparison:"<=",limit:100},message:"must be <= 100"};i===null?i=[S]:i.push(S),a++}if(M<0||isNaN(M)){let S={instancePath:e+"/objects/"+h+"/skimmer",schemaPath:"#/$defs/geometry/properties/skimmer/minimum",keyword:"minimum",params:{comparison:">=",limit:0},message:"must be >= 0"};i===null?i=[S]:i.push(S),a++}}else{let S={instancePath:e+"/objects/"+h+"/skimmer",schemaPath:"#/$defs/geometry/properties/skimmer/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[S]:i.push(S),a++}}if(f.spray!==void 0&&N.call(f,"spray")){let M=f.spray;if(M&&typeof M=="object"&&!Array.isArray(M)){if(M.holes===void 0||!N.call(M,"holes")){let S={instancePath:e+"/objects/"+h+"/spray",schemaPath:"#/$defs/geometry/properties/spray/required",keyword:"required",params:{missingProperty:"holes"},message:"must have required property 'holes'"};i===null?i=[S]:i.push(S),a++}if(M.length===void 0||!N.call(M,"length")){let S={instancePath:e+"/objects/"+h+"/spray",schemaPath:"#/$defs/geometry/properties/spray/required",keyword:"required",params:{missingProperty:"length"},message:"must have required property 'length'"};i===null?i=[S]:i.push(S),a++}if(M.holes!==void 0&&N.call(M,"holes")){let S=M.holes;if(!(typeof S=="number"&&!(S%1)&&!isNaN(S)&&isFinite(S))){let D={instancePath:e+"/objects/"+h+"/spray/holes",schemaPath:"#/$defs/geometry/properties/spray/properties/holes/type",keyword:"type",params:{type:"integer"},message:"must be integer"};i===null?i=[D]:i.push(D),a++}if(typeof S=="number"&&isFinite(S)){if(S>60||isNaN(S)){let D={instancePath:e+"/objects/"+h+"/spray/holes",schemaPath:"#/$defs/geometry/properties/spray/properties/holes/maximum",keyword:"maximum",params:{comparison:"<=",limit:60},message:"must be <= 60"};i===null?i=[D]:i.push(D),a++}if(S<2||isNaN(S)){let D={instancePath:e+"/objects/"+h+"/spray/holes",schemaPath:"#/$defs/geometry/properties/spray/properties/holes/minimum",keyword:"minimum",params:{comparison:">=",limit:2},message:"must be >= 2"};i===null?i=[D]:i.push(D),a++}}}if(M.length!==void 0&&N.call(M,"length")){let S=M.length;if(typeof S=="number"&&isFinite(S)){if(S>1e4||isNaN(S)){let D={instancePath:e+"/objects/"+h+"/spray/length",schemaPath:"#/$defs/geometry/properties/spray/properties/length/maximum",keyword:"maximum",params:{comparison:"<=",limit:1e4},message:"must be <= 10000"};i===null?i=[D]:i.push(D),a++}if(S<.1||isNaN(S)){let D={instancePath:e+"/objects/"+h+"/spray/length",schemaPath:"#/$defs/geometry/properties/spray/properties/length/minimum",keyword:"minimum",params:{comparison:">=",limit:.1},message:"must be >= 0.1"};i===null?i=[D]:i.push(D),a++}}else{let D={instancePath:e+"/objects/"+h+"/spray/length",schemaPath:"#/$defs/geometry/properties/spray/properties/length/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[D]:i.push(D),a++}}if(M.bodyRadius!==void 0&&N.call(M,"bodyRadius")){let S=M.bodyRadius;if(typeof S=="number"&&isFinite(S)){if(S>1e3||isNaN(S)){let D={instancePath:e+"/objects/"+h+"/spray/bodyRadius",schemaPath:"#/$defs/geometry/properties/spray/properties/bodyRadius/maximum",keyword:"maximum",params:{comparison:"<=",limit:1e3},message:"must be <= 1000"};i===null?i=[D]:i.push(D),a++}if(S<.01||isNaN(S)){let D={instancePath:e+"/objects/"+h+"/spray/bodyRadius",schemaPath:"#/$defs/geometry/properties/spray/properties/bodyRadius/minimum",keyword:"minimum",params:{comparison:">=",limit:.01},message:"must be >= 0.01"};i===null?i=[D]:i.push(D),a++}}else{let D={instancePath:e+"/objects/"+h+"/spray/bodyRadius",schemaPath:"#/$defs/geometry/properties/spray/properties/bodyRadius/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[D]:i.push(D),a++}}}else{let S={instancePath:e+"/objects/"+h+"/spray",schemaPath:"#/$defs/geometry/properties/spray/type",keyword:"type",params:{type:"object"},message:"must be object"};i===null?i=[S]:i.push(S),a++}}if(f.points!==void 0&&N.call(f,"points")){let M=f.points;if(Array.isArray(M)){if(M.length>999){let D={instancePath:e+"/objects/"+h+"/points",schemaPath:"#/$defs/geometry/properties/points/maxItems",keyword:"maxItems",params:{limit:999},message:"must NOT have more than 999 items"};i===null?i=[D]:i.push(D),a++}if(M.length<3){let D={instancePath:e+"/objects/"+h+"/points",schemaPath:"#/$defs/geometry/properties/points/minItems",keyword:"minItems",params:{limit:3},message:"must NOT have fewer than 3 items"};i===null?i=[D]:i.push(D),a++}let S=M.length;for(let D=0;D<S;D++){let $=M[D];if(Array.isArray($)){if($.length>2){let oe={instancePath:e+"/objects/"+h+"/points/"+D,schemaPath:"#/$defs/geometry/properties/points/items/maxItems",keyword:"maxItems",params:{limit:2},message:"must NOT have more than 2 items"};i===null?i=[oe]:i.push(oe),a++}if($.length<2){let oe={instancePath:e+"/objects/"+h+"/points/"+D,schemaPath:"#/$defs/geometry/properties/points/items/minItems",keyword:"minItems",params:{limit:2},message:"must NOT have fewer than 2 items"};i===null?i=[oe]:i.push(oe),a++}let Z=$.length;for(let oe=0;oe<Z;oe++){let Q=$[oe];if(!(typeof Q=="number"&&isFinite(Q))){let le={instancePath:e+"/objects/"+h+"/points/"+D+"/"+oe,schemaPath:"#/$defs/geometry/properties/points/items/items/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[le]:i.push(le),a++}}}else{let Z={instancePath:e+"/objects/"+h+"/points/"+D,schemaPath:"#/$defs/geometry/properties/points/items/type",keyword:"type",params:{type:"array"},message:"must be array"};i===null?i=[Z]:i.push(Z),a++}}}else{let S={instancePath:e+"/objects/"+h+"/points",schemaPath:"#/$defs/geometry/properties/points/type",keyword:"type",params:{type:"array"},message:"must be array"};i===null?i=[S]:i.push(S),a++}}if(f.vertices!==void 0&&N.call(f,"vertices")){let M=f.vertices;if(Array.isArray(M)){if(M.length>27e5){let D={instancePath:e+"/objects/"+h+"/vertices",schemaPath:"#/$defs/geometry/properties/vertices/maxItems",keyword:"maxItems",params:{limit:27e5},message:"must NOT have more than 2700000 items"};i===null?i=[D]:i.push(D),a++}if(M.length<9){let D={instancePath:e+"/objects/"+h+"/vertices",schemaPath:"#/$defs/geometry/properties/vertices/minItems",keyword:"minItems",params:{limit:9},message:"must NOT have fewer than 9 items"};i===null?i=[D]:i.push(D),a++}let S=M.length;for(let D=0;D<S;D++){let $=M[D];if(!(typeof $=="number"&&isFinite($))){let Z={instancePath:e+"/objects/"+h+"/vertices/"+D,schemaPath:"#/$defs/geometry/properties/vertices/items/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[Z]:i.push(Z),a++}}}else{let S={instancePath:e+"/objects/"+h+"/vertices",schemaPath:"#/$defs/geometry/properties/vertices/type",keyword:"type",params:{type:"array"},message:"must be array"};i===null?i=[S]:i.push(S),a++}}}else{let M={instancePath:e+"/objects/"+h,schemaPath:"#/$defs/geometry/type",keyword:"type",params:{type:"object"},message:"must be object"};i===null?i=[M]:i.push(M),a++}}}else{let p={instancePath:e+"/objects",schemaPath:"#/properties/objects/type",keyword:"type",params:{type:"array"},message:"must be array"};i===null?i=[p]:i.push(p),a++}}if(o.settings!==void 0&&N.call(o,"settings")){let x=o.settings,p=a,h=!0,f=a;if(x&&typeof x=="object"&&!Array.isArray(x)){let g;if((x.motion===void 0||!N.call(x,"motion"))&&(g="motion")){let _={};i===null?i=[_]:i.push(_),a++}else if(x.motion!==void 0&&N.call(x,"motion")&&x.motion!=="timeline"){let _={};i===null?i=[_]:i.push(_),a++}}var w=f===a;if(a=p,i!==null&&(p?i.length=p:i=null),w){let g=a;if(x&&typeof x=="object"&&!Array.isArray(x)&&(x.keyframes===void 0||!N.call(x,"keyframes"))){let v={instancePath:e+"/settings",schemaPath:"#/$defs/settings/allOf/0/then/required",keyword:"required",params:{missingProperty:"keyframes"},message:"must have required property 'keyframes'"};i===null?i=[v]:i.push(v),a++}var w=g===a;h=w}if(!h){let g={instancePath:e+"/settings",schemaPath:"#/$defs/settings/allOf/0/if",keyword:"if",params:{failingKeyword:"then"},message:'must match "then" schema'};i===null?i=[g]:i.push(g),a++}if(x&&typeof x=="object"&&!Array.isArray(x)){if(x.surface!==void 0&&N.call(x,"surface")){let g=x.surface;if(!(g==="auto"||g==="fixed"||g==="wave")){let _={instancePath:e+"/settings/surface",schemaPath:"#/$defs/settings/properties/surface/enum",keyword:"enum",params:{allowedValues:ql.properties.surface.enum},message:"must be equal to one of the allowed values"};i===null?i=[_]:i.push(_),a++}}if(x.resolution!==void 0&&N.call(x,"resolution")){let g=x.resolution;if(typeof g=="number"&&isFinite(g)){if(g>90||isNaN(g)){let _={instancePath:e+"/settings/resolution",schemaPath:"#/$defs/settings/properties/resolution/maximum",keyword:"maximum",params:{comparison:"<=",limit:90},message:"must be <= 90"};i===null?i=[_]:i.push(_),a++}if(g<16||isNaN(g)){let _={instancePath:e+"/settings/resolution",schemaPath:"#/$defs/settings/properties/resolution/minimum",keyword:"minimum",params:{comparison:">=",limit:16},message:"must be >= 16"};i===null?i=[_]:i.push(_),a++}}else{let _={instancePath:e+"/settings/resolution",schemaPath:"#/$defs/settings/properties/resolution/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[_]:i.push(_),a++}}if(x.motion!==void 0&&N.call(x,"motion")){let g=x.motion;if(!(g==="none"||g==="rotary"||g==="x"||g==="z"||g==="orbit"||g==="timeline")){let _={instancePath:e+"/settings/motion",schemaPath:"#/$defs/settings/properties/motion/enum",keyword:"enum",params:{allowedValues:ql.properties.motion.enum},message:"must be equal to one of the allowed values"};i===null?i=[_]:i.push(_),a++}}if(x.frequency!==void 0&&N.call(x,"frequency")){let g=x.frequency;if(typeof g=="number"&&isFinite(g)){if(g>20||isNaN(g)){let _={instancePath:e+"/settings/frequency",schemaPath:"#/$defs/settings/properties/frequency/maximum",keyword:"maximum",params:{comparison:"<=",limit:20},message:"must be <= 20"};i===null?i=[_]:i.push(_),a++}if(g<0||isNaN(g)){let _={instancePath:e+"/settings/frequency",schemaPath:"#/$defs/settings/properties/frequency/minimum",keyword:"minimum",params:{comparison:">=",limit:0},message:"must be >= 0"};i===null?i=[_]:i.push(_),a++}}else{let _={instancePath:e+"/settings/frequency",schemaPath:"#/$defs/settings/properties/frequency/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[_]:i.push(_),a++}}if(x.angle!==void 0&&N.call(x,"angle")){let g=x.angle;if(typeof g=="number"&&isFinite(g)){if(g>90||isNaN(g)){let _={instancePath:e+"/settings/angle",schemaPath:"#/$defs/settings/properties/angle/maximum",keyword:"maximum",params:{comparison:"<=",limit:90},message:"must be <= 90"};i===null?i=[_]:i.push(_),a++}if(g<0||isNaN(g)){let _={instancePath:e+"/settings/angle",schemaPath:"#/$defs/settings/properties/angle/minimum",keyword:"minimum",params:{comparison:">=",limit:0},message:"must be >= 0"};i===null?i=[_]:i.push(_),a++}}else{let _={instancePath:e+"/settings/angle",schemaPath:"#/$defs/settings/properties/angle/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[_]:i.push(_),a++}}if(x.radius!==void 0&&N.call(x,"radius")){let g=x.radius;if(typeof g=="number"&&isFinite(g)){if(g>200||isNaN(g)){let _={instancePath:e+"/settings/radius",schemaPath:"#/$defs/settings/properties/radius/maximum",keyword:"maximum",params:{comparison:"<=",limit:200},message:"must be <= 200"};i===null?i=[_]:i.push(_),a++}if(g<0||isNaN(g)){let _={instancePath:e+"/settings/radius",schemaPath:"#/$defs/settings/properties/radius/minimum",keyword:"minimum",params:{comparison:">=",limit:0},message:"must be >= 0"};i===null?i=[_]:i.push(_),a++}}else{let _={instancePath:e+"/settings/radius",schemaPath:"#/$defs/settings/properties/radius/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[_]:i.push(_),a++}}if(x.amplitude!==void 0&&N.call(x,"amplitude")){let g=x.amplitude;if(typeof g=="number"&&isFinite(g)){if(g>200||isNaN(g)){let _={instancePath:e+"/settings/amplitude",schemaPath:"#/$defs/settings/properties/amplitude/maximum",keyword:"maximum",params:{comparison:"<=",limit:200},message:"must be <= 200"};i===null?i=[_]:i.push(_),a++}if(g<0||isNaN(g)){let _={instancePath:e+"/settings/amplitude",schemaPath:"#/$defs/settings/properties/amplitude/minimum",keyword:"minimum",params:{comparison:">=",limit:0},message:"must be >= 0"};i===null?i=[_]:i.push(_),a++}}else{let _={instancePath:e+"/settings/amplitude",schemaPath:"#/$defs/settings/properties/amplitude/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[_]:i.push(_),a++}}if(x.duration!==void 0&&N.call(x,"duration")){let g=x.duration;if(typeof g=="number"&&isFinite(g)){if(g>600||isNaN(g)){let _={instancePath:e+"/settings/duration",schemaPath:"#/$defs/settings/properties/duration/maximum",keyword:"maximum",params:{comparison:"<=",limit:600},message:"must be <= 600"};i===null?i=[_]:i.push(_),a++}if(g<0||isNaN(g)){let _={instancePath:e+"/settings/duration",schemaPath:"#/$defs/settings/properties/duration/minimum",keyword:"minimum",params:{comparison:">=",limit:0},message:"must be >= 0"};i===null?i=[_]:i.push(_),a++}}else{let _={instancePath:e+"/settings/duration",schemaPath:"#/$defs/settings/properties/duration/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[_]:i.push(_),a++}}if(x.coarse!==void 0&&N.call(x,"coarse")&&typeof x.coarse!="boolean"){let g={instancePath:e+"/settings/coarse",schemaPath:"#/$defs/settings/properties/coarse/type",keyword:"type",params:{type:"boolean"},message:"must be boolean"};i===null?i=[g]:i.push(g),a++}if(x.loop!==void 0&&N.call(x,"loop")&&typeof x.loop!="boolean"){let g={instancePath:e+"/settings/loop",schemaPath:"#/$defs/settings/properties/loop/type",keyword:"type",params:{type:"boolean"},message:"must be boolean"};i===null?i=[g]:i.push(g),a++}if(x.keyframes!==void 0&&N.call(x,"keyframes")){let g=x.keyframes;if(Array.isArray(g)){if(g.length>5e3){let v={instancePath:e+"/settings/keyframes",schemaPath:"#/$defs/settings/properties/keyframes/maxItems",keyword:"maxItems",params:{limit:5e3},message:"must NOT have more than 5000 items"};i===null?i=[v]:i.push(v),a++}if(g.length<2){let v={instancePath:e+"/settings/keyframes",schemaPath:"#/$defs/settings/properties/keyframes/minItems",keyword:"minItems",params:{limit:2},message:"must NOT have fewer than 2 items"};i===null?i=[v]:i.push(v),a++}let _=g.length;for(let v=0;v<_;v++){let A=g[v];if(A&&typeof A=="object"&&!Array.isArray(A)){if(A.time===void 0||!N.call(A,"time")){let R={instancePath:e+"/settings/keyframes/"+v,schemaPath:"#/$defs/settings/properties/keyframes/items/required",keyword:"required",params:{missingProperty:"time"},message:"must have required property 'time'"};i===null?i=[R]:i.push(R),a++}if(A.time!==void 0&&N.call(A,"time")){let R=A.time;if(typeof R=="number"&&isFinite(R)){if(R<0||isNaN(R)){let k={instancePath:e+"/settings/keyframes/"+v+"/time",schemaPath:"#/$defs/settings/properties/keyframes/items/properties/time/minimum",keyword:"minimum",params:{comparison:">=",limit:0},message:"must be >= 0"};i===null?i=[k]:i.push(k),a++}}else{let k={instancePath:e+"/settings/keyframes/"+v+"/time",schemaPath:"#/$defs/settings/properties/keyframes/items/properties/time/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[k]:i.push(k),a++}}if(A.ax!==void 0&&N.call(A,"ax")){let R=A.ax;if(!(typeof R=="number"&&isFinite(R))){let k={instancePath:e+"/settings/keyframes/"+v+"/ax",schemaPath:"#/$defs/settings/properties/keyframes/items/properties/ax/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[k]:i.push(k),a++}}if(A.az!==void 0&&N.call(A,"az")){let R=A.az;if(!(typeof R=="number"&&isFinite(R))){let k={instancePath:e+"/settings/keyframes/"+v+"/az",schemaPath:"#/$defs/settings/properties/keyframes/items/properties/az/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[k]:i.push(k),a++}}if(A.omega!==void 0&&N.call(A,"omega")){let R=A.omega;if(!(typeof R=="number"&&isFinite(R))){let k={instancePath:e+"/settings/keyframes/"+v+"/omega",schemaPath:"#/$defs/settings/properties/keyframes/items/properties/omega/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[k]:i.push(k),a++}}if(A.alpha!==void 0&&N.call(A,"alpha")){let R=A.alpha;if(!(typeof R=="number"&&isFinite(R))){let k={instancePath:e+"/settings/keyframes/"+v+"/alpha",schemaPath:"#/$defs/settings/properties/keyframes/items/properties/alpha/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[k]:i.push(k),a++}}}else{let R={instancePath:e+"/settings/keyframes/"+v,schemaPath:"#/$defs/settings/properties/keyframes/items/type",keyword:"type",params:{type:"object"},message:"must be object"};i===null?i=[R]:i.push(R),a++}}}else{let _={instancePath:e+"/settings/keyframes",schemaPath:"#/$defs/settings/properties/keyframes/type",keyword:"type",params:{type:"array"},message:"must be array"};i===null?i=[_]:i.push(_),a++}}}else{let g={instancePath:e+"/settings",schemaPath:"#/$defs/settings/type",keyword:"type",params:{type:"object"},message:"must be object"};i===null?i=[g]:i.push(g),a++}}if(o.measurements!==void 0&&N.call(o,"measurements")){let x=o.measurements;if(Array.isArray(x)){if(x.length>100){let h={instancePath:e+"/measurements",schemaPath:"#/properties/measurements/maxItems",keyword:"maxItems",params:{limit:100},message:"must NOT have more than 100 items"};i===null?i=[h]:i.push(h),a++}if(x.length<0){let h={instancePath:e+"/measurements",schemaPath:"#/properties/measurements/minItems",keyword:"minItems",params:{limit:0},message:"must NOT have fewer than 0 items"};i===null?i=[h]:i.push(h),a++}let p=x.length;for(let h=0;h<p;h++){let f=x[h],g=a,_=!0,v=a;if(f&&typeof f=="object"&&!Array.isArray(f)){let P;if((f.type===void 0||!N.call(f,"type"))&&(P="type")){let I={};i===null?i=[I]:i.push(I),a++}else if(f.type!==void 0&&N.call(f,"type")&&f.type!=="flowSection"){let I={};i===null?i=[I]:i.push(I),a++}}var T=v===a;if(a=g,i!==null&&(g?i.length=g:i=null),T){let P=a;if(f&&typeof f=="object"&&!Array.isArray(f)){if(f.normal===void 0||!N.call(f,"normal")){let L={instancePath:e+"/measurements/"+h,schemaPath:"#/$defs/measure/allOf/0/then/required",keyword:"required",params:{missingProperty:"normal"},message:"must have required property 'normal'"};i===null?i=[L]:i.push(L),a++}if(f.width===void 0||!N.call(f,"width")){let L={instancePath:e+"/measurements/"+h,schemaPath:"#/$defs/measure/allOf/0/then/required",keyword:"required",params:{missingProperty:"width"},message:"must have required property 'width'"};i===null?i=[L]:i.push(L),a++}if(f.height===void 0||!N.call(f,"height")){let L={instancePath:e+"/measurements/"+h,schemaPath:"#/$defs/measure/allOf/0/then/required",keyword:"required",params:{missingProperty:"height"},message:"must have required property 'height'"};i===null?i=[L]:i.push(L),a++}}var T=P===a;_=T}if(!_){let P={instancePath:e+"/measurements/"+h,schemaPath:"#/$defs/measure/allOf/0/if",keyword:"if",params:{failingKeyword:"then"},message:'must match "then" schema'};i===null?i=[P]:i.push(P),a++}let A=a,R=!0,k=a;if(f&&typeof f=="object"&&!Array.isArray(f)){let P;if((f.type===void 0||!N.call(f,"type"))&&(P="type")){let I={};i===null?i=[I]:i.push(I),a++}else if(f.type!==void 0&&N.call(f,"type")&&f.type!=="speedRegion"){let I={};i===null?i=[I]:i.push(I),a++}}var E=k===a;if(a=A,i!==null&&(A?i.length=A:i=null),E){let P=a;if(f&&typeof f=="object"&&!Array.isArray(f)&&(f.size===void 0||!N.call(f,"size"))){let L={instancePath:e+"/measurements/"+h,schemaPath:"#/$defs/measure/allOf/1/then/required",keyword:"required",params:{missingProperty:"size"},message:"must have required property 'size'"};i===null?i=[L]:i.push(L),a++}var E=P===a;R=E}if(!R){let P={instancePath:e+"/measurements/"+h,schemaPath:"#/$defs/measure/allOf/1/if",keyword:"if",params:{failingKeyword:"then"},message:'must match "then" schema'};i===null?i=[P]:i.push(P),a++}if(f&&typeof f=="object"&&!Array.isArray(f)){if(f.type===void 0||!N.call(f,"type")){let P={instancePath:e+"/measurements/"+h,schemaPath:"#/$defs/measure/required",keyword:"required",params:{missingProperty:"type"},message:"must have required property 'type'"};i===null?i=[P]:i.push(P),a++}if(f.center===void 0||!N.call(f,"center")){let P={instancePath:e+"/measurements/"+h,schemaPath:"#/$defs/measure/required",keyword:"required",params:{missingProperty:"center"},message:"must have required property 'center'"};i===null?i=[P]:i.push(P),a++}if(f.name!==void 0&&N.call(f,"name")&&typeof f.name!="string"){let P={instancePath:e+"/measurements/"+h+"/name",schemaPath:"#/$defs/measure/properties/name/type",keyword:"type",params:{type:"string"},message:"must be string"};i===null?i=[P]:i.push(P),a++}if(f.disabled!==void 0&&N.call(f,"disabled")&&typeof f.disabled!="boolean"){let P={instancePath:e+"/measurements/"+h+"/disabled",schemaPath:"#/$defs/measure/properties/disabled/type",keyword:"type",params:{type:"boolean"},message:"must be boolean"};i===null?i=[P]:i.push(P),a++}if(f.hidden!==void 0&&N.call(f,"hidden")&&typeof f.hidden!="boolean"){let P={instancePath:e+"/measurements/"+h+"/hidden",schemaPath:"#/$defs/measure/properties/hidden/type",keyword:"type",params:{type:"boolean"},message:"must be boolean"};i===null?i=[P]:i.push(P),a++}if(f.id!==void 0&&N.call(f,"id")){let P=f.id;if(typeof P=="string"){if(!ut.test(P)){let I={instancePath:e+"/measurements/"+h+"/id",schemaPath:"#/$defs/measure/properties/id/pattern",keyword:"pattern",params:{pattern:"^[a-zA-Z0-9_.-]{1,64}$"},message:'must match pattern "^[a-zA-Z0-9_.-]{1,64}$"'};i===null?i=[I]:i.push(I),a++}}else{let I={instancePath:e+"/measurements/"+h+"/id",schemaPath:"#/$defs/measure/properties/id/type",keyword:"type",params:{type:"string"},message:"must be string"};i===null?i=[I]:i.push(I),a++}}if(f.type!==void 0&&N.call(f,"type")){let P=f.type;if(!(P==="flowSection"||P==="speedRegion")){let I={instancePath:e+"/measurements/"+h+"/type",schemaPath:"#/$defs/measure/properties/type/enum",keyword:"enum",params:{allowedValues:fa.properties.type.enum},message:"must be equal to one of the allowed values"};i===null?i=[I]:i.push(I),a++}}if(f.center!==void 0&&N.call(f,"center")){let P=f.center;if(Array.isArray(P)){if(P.length>3){let L={instancePath:e+"/measurements/"+h+"/center",schemaPath:"#/$defs/measure/properties/center/maxItems",keyword:"maxItems",params:{limit:3},message:"must NOT have more than 3 items"};i===null?i=[L]:i.push(L),a++}if(P.length<3){let L={instancePath:e+"/measurements/"+h+"/center",schemaPath:"#/$defs/measure/properties/center/minItems",keyword:"minItems",params:{limit:3},message:"must NOT have fewer than 3 items"};i===null?i=[L]:i.push(L),a++}let I=P.length;for(let L=0;L<I;L++){let O=P[L];if(!(typeof O=="number"&&isFinite(O))){let X={instancePath:e+"/measurements/"+h+"/center/"+L,schemaPath:"#/$defs/measure/properties/center/items/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[X]:i.push(X),a++}}}else{let I={instancePath:e+"/measurements/"+h+"/center",schemaPath:"#/$defs/measure/properties/center/type",keyword:"type",params:{type:"array"},message:"must be array"};i===null?i=[I]:i.push(I),a++}}if(f.normal!==void 0&&N.call(f,"normal")){let P=f.normal,I=fa.properties.normal.enum;if(!($i(P,I[0])||$i(P,I[1])||$i(P,I[2])||$i(P,I[3])||$i(P,I[4])||$i(P,I[5]))){let L={instancePath:e+"/measurements/"+h+"/normal",schemaPath:"#/$defs/measure/properties/normal/enum",keyword:"enum",params:{allowedValues:fa.properties.normal.enum},message:"must be equal to one of the allowed values"};i===null?i=[L]:i.push(L),a++}}if(f.width!==void 0&&N.call(f,"width")){let P=f.width;if(typeof P=="number"&&isFinite(P)){if(P<=0||isNaN(P)){let I={instancePath:e+"/measurements/"+h+"/width",schemaPath:"#/$defs/measure/properties/width/exclusiveMinimum",keyword:"exclusiveMinimum",params:{comparison:">",limit:0},message:"must be > 0"};i===null?i=[I]:i.push(I),a++}}else{let I={instancePath:e+"/measurements/"+h+"/width",schemaPath:"#/$defs/measure/properties/width/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[I]:i.push(I),a++}}if(f.height!==void 0&&N.call(f,"height")){let P=f.height;if(typeof P=="number"&&isFinite(P)){if(P<=0||isNaN(P)){let I={instancePath:e+"/measurements/"+h+"/height",schemaPath:"#/$defs/measure/properties/height/exclusiveMinimum",keyword:"exclusiveMinimum",params:{comparison:">",limit:0},message:"must be > 0"};i===null?i=[I]:i.push(I),a++}}else{let I={instancePath:e+"/measurements/"+h+"/height",schemaPath:"#/$defs/measure/properties/height/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[I]:i.push(I),a++}}if(f.size!==void 0&&N.call(f,"size")){let P=f.size;if(Array.isArray(P)){if(P.length>3){let L={instancePath:e+"/measurements/"+h+"/size",schemaPath:"#/$defs/measure/properties/size/maxItems",keyword:"maxItems",params:{limit:3},message:"must NOT have more than 3 items"};i===null?i=[L]:i.push(L),a++}if(P.length<3){let L={instancePath:e+"/measurements/"+h+"/size",schemaPath:"#/$defs/measure/properties/size/minItems",keyword:"minItems",params:{limit:3},message:"must NOT have fewer than 3 items"};i===null?i=[L]:i.push(L),a++}let I=P.length;for(let L=0;L<I;L++){let O=P[L];if(typeof O=="number"&&isFinite(O)){if(O<=0||isNaN(O)){let X={instancePath:e+"/measurements/"+h+"/size/"+L,schemaPath:"#/$defs/measure/properties/size/items/exclusiveMinimum",keyword:"exclusiveMinimum",params:{comparison:">",limit:0},message:"must be > 0"};i===null?i=[X]:i.push(X),a++}}else{let X={instancePath:e+"/measurements/"+h+"/size/"+L,schemaPath:"#/$defs/measure/properties/size/items/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[X]:i.push(X),a++}}}else{let I={instancePath:e+"/measurements/"+h+"/size",schemaPath:"#/$defs/measure/properties/size/type",keyword:"type",params:{type:"array"},message:"must be array"};i===null?i=[I]:i.push(I),a++}}if(f.track!==void 0&&N.call(f,"track")){let P=f.track;if(typeof P=="string"){if(!ut.test(P)){let I={instancePath:e+"/measurements/"+h+"/track",schemaPath:"#/$defs/measure/properties/track/pattern",keyword:"pattern",params:{pattern:"^[a-zA-Z0-9_.-]{1,64}$"},message:'must match pattern "^[a-zA-Z0-9_.-]{1,64}$"'};i===null?i=[I]:i.push(I),a++}}else{let I={instancePath:e+"/measurements/"+h+"/track",schemaPath:"#/$defs/measure/properties/track/type",keyword:"type",params:{type:"string"},message:"must be string"};i===null?i=[I]:i.push(I),a++}}}else{let P={instancePath:e+"/measurements/"+h,schemaPath:"#/$defs/measure/type",keyword:"type",params:{type:"object"},message:"must be object"};i===null?i=[P]:i.push(P),a++}}}else{let p={instancePath:e+"/measurements",schemaPath:"#/properties/measurements/type",keyword:"type",params:{type:"array"},message:"must be array"};i===null?i=[p]:i.push(p),a++}}if(o.controls!==void 0&&N.call(o,"controls")){let x=o.controls;if(Array.isArray(x)){if(x.length>80){let h={instancePath:e+"/controls",schemaPath:"#/properties/controls/maxItems",keyword:"maxItems",params:{limit:80},message:"must NOT have more than 80 items"};i===null?i=[h]:i.push(h),a++}if(x.length<0){let h={instancePath:e+"/controls",schemaPath:"#/properties/controls/minItems",keyword:"minItems",params:{limit:0},message:"must NOT have fewer than 0 items"};i===null?i=[h]:i.push(h),a++}let p=x.length;for(let h=0;h<p;h++){let f=x[h];if(f&&typeof f=="object"&&!Array.isArray(f)){if(f.id===void 0||!N.call(f,"id")){let g={instancePath:e+"/controls/"+h,schemaPath:"#/$defs/control/required",keyword:"required",params:{missingProperty:"id"},message:"must have required property 'id'"};i===null?i=[g]:i.push(g),a++}if(f.targets===void 0||!N.call(f,"targets")){let g={instancePath:e+"/controls/"+h,schemaPath:"#/$defs/control/required",keyword:"required",params:{missingProperty:"targets"},message:"must have required property 'targets'"};i===null?i=[g]:i.push(g),a++}if(f.id!==void 0&&N.call(f,"id")){let g=f.id;if(typeof g=="string"){if(!ut.test(g)){let _={instancePath:e+"/controls/"+h+"/id",schemaPath:"#/$defs/control/properties/id/pattern",keyword:"pattern",params:{pattern:"^[a-zA-Z0-9_.-]{1,64}$"},message:'must match pattern "^[a-zA-Z0-9_.-]{1,64}$"'};i===null?i=[_]:i.push(_),a++}}else{let _={instancePath:e+"/controls/"+h+"/id",schemaPath:"#/$defs/control/properties/id/type",keyword:"type",params:{type:"string"},message:"must be string"};i===null?i=[_]:i.push(_),a++}}if(f.label!==void 0&&N.call(f,"label")&&typeof f.label!="string"){let g={instancePath:e+"/controls/"+h+"/label",schemaPath:"#/$defs/control/properties/label/type",keyword:"type",params:{type:"string"},message:"must be string"};i===null?i=[g]:i.push(g),a++}if(f.unit!==void 0&&N.call(f,"unit")&&typeof f.unit!="string"){let g={instancePath:e+"/controls/"+h+"/unit",schemaPath:"#/$defs/control/properties/unit/type",keyword:"type",params:{type:"string"},message:"must be string"};i===null?i=[g]:i.push(g),a++}if(f.min!==void 0&&N.call(f,"min")){let g=f.min;if(!(typeof g=="number"&&isFinite(g))){let _={instancePath:e+"/controls/"+h+"/min",schemaPath:"#/$defs/control/properties/min/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[_]:i.push(_),a++}}if(f.max!==void 0&&N.call(f,"max")){let g=f.max;if(!(typeof g=="number"&&isFinite(g))){let _={instancePath:e+"/controls/"+h+"/max",schemaPath:"#/$defs/control/properties/max/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[_]:i.push(_),a++}}if(f.targets!==void 0&&N.call(f,"targets")){let g=f.targets;if(Array.isArray(g)){if(g.length>350){let v={instancePath:e+"/controls/"+h+"/targets",schemaPath:"#/$defs/control/properties/targets/maxItems",keyword:"maxItems",params:{limit:350},message:"must NOT have more than 350 items"};i===null?i=[v]:i.push(v),a++}if(g.length<1){let v={instancePath:e+"/controls/"+h+"/targets",schemaPath:"#/$defs/control/properties/targets/minItems",keyword:"minItems",params:{limit:1},message:"must NOT have fewer than 1 items"};i===null?i=[v]:i.push(v),a++}let _=g.length;for(let v=0;v<_;v++){let A=g[v];if(A&&typeof A=="object"&&!Array.isArray(A)){if(A.field===void 0||!N.call(A,"field")){let R={instancePath:e+"/controls/"+h+"/targets/"+v,schemaPath:"#/$defs/control/properties/targets/items/required",keyword:"required",params:{missingProperty:"field"},message:"must have required property 'field'"};i===null?i=[R]:i.push(R),a++}if(A.scope!==void 0&&N.call(A,"scope")){let R=A.scope;if(!(R==="object"||R==="domain"||R==="settings"||R==="measurement"||R==="link")){let k={instancePath:e+"/controls/"+h+"/targets/"+v+"/scope",schemaPath:"#/$defs/control/properties/targets/items/properties/scope/enum",keyword:"enum",params:{allowedValues:wh.properties.targets.items.properties.scope.enum},message:"must be equal to one of the allowed values"};i===null?i=[k]:i.push(k),a++}}if(A.id!==void 0&&N.call(A,"id")){let R=A.id;if(typeof R=="string"){if(!ut.test(R)){let k={instancePath:e+"/controls/"+h+"/targets/"+v+"/id",schemaPath:"#/$defs/control/properties/targets/items/properties/id/pattern",keyword:"pattern",params:{pattern:"^[a-zA-Z0-9_.-]{1,64}$"},message:'must match pattern "^[a-zA-Z0-9_.-]{1,64}$"'};i===null?i=[k]:i.push(k),a++}}else{let k={instancePath:e+"/controls/"+h+"/targets/"+v+"/id",schemaPath:"#/$defs/control/properties/targets/items/properties/id/type",keyword:"type",params:{type:"string"},message:"must be string"};i===null?i=[k]:i.push(k),a++}}if(A.field!==void 0&&N.call(A,"field")){let R=A.field;if(typeof R=="string"){if(!Sh.test(R)){let k={instancePath:e+"/controls/"+h+"/targets/"+v+"/field",schemaPath:"#/$defs/control/properties/targets/items/properties/field/pattern",keyword:"pattern",params:{pattern:"^(area|limitArea|crest|cutoff|cd|sill|flow|diameter|drag|resistance|clogging|capturePct|skimmer|inner|width|height|resolution|level|frequency|angle|amplitude|radius|duration|spray\\.(holes|length|bodyRadius)|(center|position|rotation|size)\\.[012]|keyframes\\.[0-9]+\\.(time|ax|az|omega|alpha))$"},message:'must match pattern "^(area|limitArea|crest|cutoff|cd|sill|flow|diameter|drag|resistance|clogging|capturePct|skimmer|inner|width|height|resolution|level|frequency|angle|amplitude|radius|duration|spray\\.(holes|length|bodyRadius)|(center|position|rotation|size)\\.[012]|keyframes\\.[0-9]+\\.(time|ax|az|omega|alpha))$"'};i===null?i=[k]:i.push(k),a++}}else{let k={instancePath:e+"/controls/"+h+"/targets/"+v+"/field",schemaPath:"#/$defs/control/properties/targets/items/properties/field/type",keyword:"type",params:{type:"string"},message:"must be string"};i===null?i=[k]:i.push(k),a++}}if(A.scale!==void 0&&N.call(A,"scale")){let R=A.scale;if(!(typeof R=="number"&&isFinite(R))){let I={instancePath:e+"/controls/"+h+"/targets/"+v+"/scale",schemaPath:"#/$defs/control/properties/targets/items/properties/scale/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[I]:i.push(I),a++}let k=a,P=a;if(R!==0){let I={};i===null?i=[I]:i.push(I),a++}var C=P===a;if(C){let I={instancePath:e+"/controls/"+h+"/targets/"+v+"/scale",schemaPath:"#/$defs/control/properties/targets/items/properties/scale/not",keyword:"not",params:{},message:"must NOT be valid"};i===null?i=[I]:i.push(I),a++}else a=k,i!==null&&(k?i.length=k:i=null)}if(A.offset!==void 0&&N.call(A,"offset")){let R=A.offset;if(!(typeof R=="number"&&isFinite(R))){let k={instancePath:e+"/controls/"+h+"/targets/"+v+"/offset",schemaPath:"#/$defs/control/properties/targets/items/properties/offset/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[k]:i.push(k),a++}}}else{let R={instancePath:e+"/controls/"+h+"/targets/"+v,schemaPath:"#/$defs/control/properties/targets/items/type",keyword:"type",params:{type:"object"},message:"must be object"};i===null?i=[R]:i.push(R),a++}}}else{let _={instancePath:e+"/controls/"+h+"/targets",schemaPath:"#/$defs/control/properties/targets/type",keyword:"type",params:{type:"array"},message:"must be array"};i===null?i=[_]:i.push(_),a++}}}else{let g={instancePath:e+"/controls/"+h,schemaPath:"#/$defs/control/type",keyword:"type",params:{type:"object"},message:"must be object"};i===null?i=[g]:i.push(g),a++}}}else{let p={instancePath:e+"/controls",schemaPath:"#/properties/controls/type",keyword:"type",params:{type:"array"},message:"must be array"};i===null?i=[p]:i.push(p),a++}}if(o.values!==void 0&&N.call(o,"values")){let x=o.values;if(x&&typeof x=="object"&&!Array.isArray(x))for(let p of Object.keys(x)){let h=x[p];if(!(typeof h=="number"&&isFinite(h))){let f={instancePath:e+"/values/"+p.replace(/~/g,"~0").replace(/\//g,"~1"),schemaPath:"#/properties/values/additionalProperties/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[f]:i.push(f),a++}}else{let p={instancePath:e+"/values",schemaPath:"#/properties/values/type",keyword:"type",params:{type:"object"},message:"must be object"};i===null?i=[p]:i.push(p),a++}}if(o.ui!==void 0&&N.call(o,"ui")){let x=o.ui;if(x&&typeof x=="object"&&!Array.isArray(x)){if(x.title!==void 0&&N.call(x,"title")&&typeof x.title!="string"){let p={instancePath:e+"/ui/title",schemaPath:"#/properties/ui/properties/title/type",keyword:"type",params:{type:"string"},message:"must be string"};i===null?i=[p]:i.push(p),a++}if(x.hint!==void 0&&N.call(x,"hint")&&typeof x.hint!="string"){let p={instancePath:e+"/ui/hint",schemaPath:"#/properties/ui/properties/hint/type",keyword:"type",params:{type:"string"},message:"must be string"};i===null?i=[p]:i.push(p),a++}if(x.display!==void 0&&N.call(x,"display")){let p=x.display;if(!(p==="lines"||p==="particles"||p==="slice"||p==="vectors"||p==="off")){let h={instancePath:e+"/ui/display",schemaPath:"#/properties/ui/properties/display/enum",keyword:"enum",params:{allowedValues:ci.properties.ui.properties.display.enum},message:"must be equal to one of the allowed values"};i===null?i=[h]:i.push(h),a++}}if(x.plane!==void 0&&N.call(x,"plane")){let p=x.plane;if(p&&typeof p=="object"&&!Array.isArray(p)){if(p.axis!==void 0&&N.call(p,"axis")){let h=p.axis;if(!(h==="x"||h==="y"||h==="z"||h==="free"||h==="average")){let f={instancePath:e+"/ui/plane/axis",schemaPath:"#/properties/ui/properties/plane/properties/axis/enum",keyword:"enum",params:{allowedValues:ci.properties.ui.properties.plane.properties.axis.enum},message:"must be equal to one of the allowed values"};i===null?i=[f]:i.push(f),a++}}if(p.at!==void 0&&N.call(p,"at")){let h=p.at;if(typeof h=="number"&&isFinite(h)){if(h>100||isNaN(h)){let f={instancePath:e+"/ui/plane/at",schemaPath:"#/properties/ui/properties/plane/properties/at/maximum",keyword:"maximum",params:{comparison:"<=",limit:100},message:"must be <= 100"};i===null?i=[f]:i.push(f),a++}if(h<0||isNaN(h)){let f={instancePath:e+"/ui/plane/at",schemaPath:"#/properties/ui/properties/plane/properties/at/minimum",keyword:"minimum",params:{comparison:">=",limit:0},message:"must be >= 0"};i===null?i=[f]:i.push(f),a++}}else{let f={instancePath:e+"/ui/plane/at",schemaPath:"#/properties/ui/properties/plane/properties/at/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[f]:i.push(f),a++}}if(p.yaw!==void 0&&N.call(p,"yaw")){let h=p.yaw;if(typeof h=="number"&&isFinite(h)){if(h>180||isNaN(h)){let f={instancePath:e+"/ui/plane/yaw",schemaPath:"#/properties/ui/properties/plane/properties/yaw/maximum",keyword:"maximum",params:{comparison:"<=",limit:180},message:"must be <= 180"};i===null?i=[f]:i.push(f),a++}if(h<-180||isNaN(h)){let f={instancePath:e+"/ui/plane/yaw",schemaPath:"#/properties/ui/properties/plane/properties/yaw/minimum",keyword:"minimum",params:{comparison:">=",limit:-180},message:"must be >= -180"};i===null?i=[f]:i.push(f),a++}}else{let f={instancePath:e+"/ui/plane/yaw",schemaPath:"#/properties/ui/properties/plane/properties/yaw/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[f]:i.push(f),a++}}if(p.tilt!==void 0&&N.call(p,"tilt")){let h=p.tilt;if(typeof h=="number"&&isFinite(h)){if(h>90||isNaN(h)){let f={instancePath:e+"/ui/plane/tilt",schemaPath:"#/properties/ui/properties/plane/properties/tilt/maximum",keyword:"maximum",params:{comparison:"<=",limit:90},message:"must be <= 90"};i===null?i=[f]:i.push(f),a++}if(h<-90||isNaN(h)){let f={instancePath:e+"/ui/plane/tilt",schemaPath:"#/properties/ui/properties/plane/properties/tilt/minimum",keyword:"minimum",params:{comparison:">=",limit:-90},message:"must be >= -90"};i===null?i=[f]:i.push(f),a++}}else{let f={instancePath:e+"/ui/plane/tilt",schemaPath:"#/properties/ui/properties/plane/properties/tilt/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[f]:i.push(f),a++}}if(p.heat!==void 0&&N.call(p,"heat")){let h=p.heat;if(!(h==="speed"||h==="slow"||h==="none")){let f={instancePath:e+"/ui/plane/heat",schemaPath:"#/properties/ui/properties/plane/properties/heat/enum",keyword:"enum",params:{allowedValues:ci.properties.ui.properties.plane.properties.heat.enum},message:"must be equal to one of the allowed values"};i===null?i=[f]:i.push(f),a++}}if(p.density!==void 0&&N.call(p,"density")){let h=p.density;if(!(typeof h=="number"&&!(h%1)&&!isNaN(h)&&isFinite(h))){let f={instancePath:e+"/ui/plane/density",schemaPath:"#/properties/ui/properties/plane/properties/density/type",keyword:"type",params:{type:"integer"},message:"must be integer"};i===null?i=[f]:i.push(f),a++}if(typeof h=="number"&&isFinite(h)){if(h>45||isNaN(h)){let f={instancePath:e+"/ui/plane/density",schemaPath:"#/properties/ui/properties/plane/properties/density/maximum",keyword:"maximum",params:{comparison:"<=",limit:45},message:"must be <= 45"};i===null?i=[f]:i.push(f),a++}if(h<6||isNaN(h)){let f={instancePath:e+"/ui/plane/density",schemaPath:"#/properties/ui/properties/plane/properties/density/minimum",keyword:"minimum",params:{comparison:">=",limit:6},message:"must be >= 6"};i===null?i=[f]:i.push(f),a++}}}if(p.length!==void 0&&N.call(p,"length")){let h=p.length;if(typeof h=="number"&&isFinite(h)){if(h>1.6||isNaN(h)){let f={instancePath:e+"/ui/plane/length",schemaPath:"#/properties/ui/properties/plane/properties/length/maximum",keyword:"maximum",params:{comparison:"<=",limit:1.6},message:"must be <= 1.6"};i===null?i=[f]:i.push(f),a++}if(h<.5||isNaN(h)){let f={instancePath:e+"/ui/plane/length",schemaPath:"#/properties/ui/properties/plane/properties/length/minimum",keyword:"minimum",params:{comparison:">=",limit:.5},message:"must be >= 0.5"};i===null?i=[f]:i.push(f),a++}}else{let f={instancePath:e+"/ui/plane/length",schemaPath:"#/properties/ui/properties/plane/properties/length/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[f]:i.push(f),a++}}}else{let h={instancePath:e+"/ui/plane",schemaPath:"#/properties/ui/properties/plane/type",keyword:"type",params:{type:"object"},message:"must be object"};i===null?i=[h]:i.push(h),a++}}if(x.locate!==void 0&&N.call(x,"locate")){let p=x.locate;if(!(p==="min"||p==="max")){let h={instancePath:e+"/ui/locate",schemaPath:"#/properties/ui/properties/locate/enum",keyword:"enum",params:{allowedValues:ci.properties.ui.properties.locate.enum},message:"must be equal to one of the allowed values"};i===null?i=[h]:i.push(h),a++}}if(x.seconds!==void 0&&N.call(x,"seconds")){let p=x.seconds;if(typeof p=="number"&&isFinite(p)){if(p>180||isNaN(p)){let h={instancePath:e+"/ui/seconds",schemaPath:"#/properties/ui/properties/seconds/maximum",keyword:"maximum",params:{comparison:"<=",limit:180},message:"must be <= 180"};i===null?i=[h]:i.push(h),a++}if(p<=0||isNaN(p)){let h={instancePath:e+"/ui/seconds",schemaPath:"#/properties/ui/properties/seconds/exclusiveMinimum",keyword:"exclusiveMinimum",params:{comparison:">",limit:0},message:"must be > 0"};i===null?i=[h]:i.push(h),a++}}else{let h={instancePath:e+"/ui/seconds",schemaPath:"#/properties/ui/properties/seconds/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[h]:i.push(h),a++}}if(x.camera!==void 0&&N.call(x,"camera")){let p=x.camera;if(Array.isArray(p)){if(p.length>3){let f={instancePath:e+"/ui/camera",schemaPath:"#/properties/ui/properties/camera/maxItems",keyword:"maxItems",params:{limit:3},message:"must NOT have more than 3 items"};i===null?i=[f]:i.push(f),a++}if(p.length<3){let f={instancePath:e+"/ui/camera",schemaPath:"#/properties/ui/properties/camera/minItems",keyword:"minItems",params:{limit:3},message:"must NOT have fewer than 3 items"};i===null?i=[f]:i.push(f),a++}let h=p.length;for(let f=0;f<h;f++){let g=p[f];if(!(typeof g=="number"&&isFinite(g))){let _={instancePath:e+"/ui/camera/"+f,schemaPath:"#/properties/ui/properties/camera/items/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[_]:i.push(_),a++}}}else{let h={instancePath:e+"/ui/camera",schemaPath:"#/properties/ui/properties/camera/type",keyword:"type",params:{type:"array"},message:"must be array"};i===null?i=[h]:i.push(h),a++}}if(x.profile!==void 0&&N.call(x,"profile")){let p=x.profile;if(p&&typeof p=="object"&&!Array.isArray(p)){if(p.z===void 0||!N.call(p,"z")){let h={instancePath:e+"/ui/profile",schemaPath:"#/$defs/profile/required",keyword:"required",params:{missingProperty:"z"},message:"must have required property 'z'"};i===null?i=[h]:i.push(h),a++}if(p.name!==void 0&&N.call(p,"name")&&typeof p.name!="string"){let h={instancePath:e+"/ui/profile/name",schemaPath:"#/$defs/profile/properties/name/type",keyword:"type",params:{type:"string"},message:"must be string"};i===null?i=[h]:i.push(h),a++}if(p.note!==void 0&&N.call(p,"note")&&typeof p.note!="string"){let h={instancePath:e+"/ui/profile/note",schemaPath:"#/$defs/profile/properties/note/type",keyword:"type",params:{type:"string"},message:"must be string"};i===null?i=[h]:i.push(h),a++}if(p.z!==void 0&&N.call(p,"z")){let h=p.z;if(Array.isArray(h)){if(h.length>2){let g={instancePath:e+"/ui/profile/z",schemaPath:"#/$defs/profile/properties/z/maxItems",keyword:"maxItems",params:{limit:2},message:"must NOT have more than 2 items"};i===null?i=[g]:i.push(g),a++}if(h.length<2){let g={instancePath:e+"/ui/profile/z",schemaPath:"#/$defs/profile/properties/z/minItems",keyword:"minItems",params:{limit:2},message:"must NOT have fewer than 2 items"};i===null?i=[g]:i.push(g),a++}let f=h.length;for(let g=0;g<f;g++){let _=h[g];if(!(typeof _=="number"&&isFinite(_))){let v={instancePath:e+"/ui/profile/z/"+g,schemaPath:"#/$defs/profile/properties/z/items/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[v]:i.push(v),a++}}}else{let f={instancePath:e+"/ui/profile/z",schemaPath:"#/$defs/profile/properties/z/type",keyword:"type",params:{type:"array"},message:"must be array"};i===null?i=[f]:i.push(f),a++}}if(p.labels!==void 0&&N.call(p,"labels")){let h=p.labels;if(Array.isArray(h)){let f=h.length;for(let g=0;g<f;g++){let _=h[g];if(_&&typeof _=="object"&&!Array.isArray(_)){if(_.x===void 0||!N.call(_,"x")){let v={instancePath:e+"/ui/profile/labels/"+g,schemaPath:"#/$defs/profile/properties/labels/items/required",keyword:"required",params:{missingProperty:"x"},message:"must have required property 'x'"};i===null?i=[v]:i.push(v),a++}if(_.text===void 0||!N.call(_,"text")){let v={instancePath:e+"/ui/profile/labels/"+g,schemaPath:"#/$defs/profile/properties/labels/items/required",keyword:"required",params:{missingProperty:"text"},message:"must have required property 'text'"};i===null?i=[v]:i.push(v),a++}if(_.x!==void 0&&N.call(_,"x")){let v=_.x;if(!(typeof v=="number"&&isFinite(v))){let A={instancePath:e+"/ui/profile/labels/"+g+"/x",schemaPath:"#/$defs/profile/properties/labels/items/properties/x/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[A]:i.push(A),a++}}if(_.y!==void 0&&N.call(_,"y")){let v=_.y;if(!(typeof v=="number"&&isFinite(v))){let A={instancePath:e+"/ui/profile/labels/"+g+"/y",schemaPath:"#/$defs/profile/properties/labels/items/properties/y/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[A]:i.push(A),a++}}if(_.text!==void 0&&N.call(_,"text")&&typeof _.text!="string"){let v={instancePath:e+"/ui/profile/labels/"+g+"/text",schemaPath:"#/$defs/profile/properties/labels/items/properties/text/type",keyword:"type",params:{type:"string"},message:"must be string"};i===null?i=[v]:i.push(v),a++}}else{let v={instancePath:e+"/ui/profile/labels/"+g,schemaPath:"#/$defs/profile/properties/labels/items/type",keyword:"type",params:{type:"object"},message:"must be object"};i===null?i=[v]:i.push(v),a++}}}else{let f={instancePath:e+"/ui/profile/labels",schemaPath:"#/$defs/profile/properties/labels/type",keyword:"type",params:{type:"array"},message:"must be array"};i===null?i=[f]:i.push(f),a++}}}else{let h={instancePath:e+"/ui/profile",schemaPath:"#/$defs/profile/type",keyword:"type",params:{type:"object"},message:"must be object"};i===null?i=[h]:i.push(h),a++}}if(x.storage!==void 0&&N.call(x,"storage")&&typeof x.storage!="string"){let p={instancePath:e+"/ui/storage",schemaPath:"#/properties/ui/properties/storage/type",keyword:"type",params:{type:"string"},message:"must be string"};i===null?i=[p]:i.push(p),a++}if(x.referenceFlow!==void 0&&N.call(x,"referenceFlow")){let p=x.referenceFlow;if(typeof p=="string"){if(!ut.test(p)){let h={instancePath:e+"/ui/referenceFlow",schemaPath:"#/properties/ui/properties/referenceFlow/pattern",keyword:"pattern",params:{pattern:"^[a-zA-Z0-9_.-]{1,64}$"},message:'must match pattern "^[a-zA-Z0-9_.-]{1,64}$"'};i===null?i=[h]:i.push(h),a++}}else{let h={instancePath:e+"/ui/referenceFlow",schemaPath:"#/properties/ui/properties/referenceFlow/type",keyword:"type",params:{type:"string"},message:"must be string"};i===null?i=[h]:i.push(h),a++}}}else{let p={instancePath:e+"/ui",schemaPath:"#/properties/ui/type",keyword:"type",params:{type:"object"},message:"must be object"};i===null?i=[p]:i.push(p),a++}}}else{let x={instancePath:e,schemaPath:"#/type",keyword:"type",params:{type:"object"},message:"must be object"};i===null?i=[x]:i.push(x),a++}return Vs.errors=i,a===0}Vs.evaluated={props:{version:!0,name:!0,domain:!0,water:!0,hydraulics:!0,tracking:!0,objects:!0,settings:!0,measurements:!0,controls:!0,values:!0,ui:!0},dynamicProps:!1,dynamicItems:!1};var Yi=(o,e,t=1,n=0)=>({id:o,field:e,scale:t,offset:n}),ui=(o,e,t,n,s,r)=>({id:o,label:e,unit:t,targets:n,min:s,max:r}),jl=(o,e,t)=>ui("flow",t,"L/h",[Yi(o,"flow"),Yi(e,"flow")],0,2e4);function $l(o){let e=t=>o.objects.find(n=>n.id===t);if(o.rear){let t=e("wallMain"),n=t?t.position[2]-t.size[2]/2:15,[s,r]=o.domain.size;o.settings.coarse=!0,o.ui??={title:"\u80CC\u6EE4\u8BBE\u8BA1",seconds:8,hint:"\u84DD\u677F\u4E0B\u901A\uFF0C\u7EFF\u677F\u4E0A\u7FFB\u3002\u56FA\u5B9A\u6DB2\u4F4D\uFF0C\u4E0D\u8BA1\u6EE4\u6750\u963B\u529B\u3002",camera:[.5,.72,1],storage:"flowlab-rear",referenceFlow:"return",streamlineSeed:"sill",portSeeds:12,profile:{name:"\u80CC\u6EE4\u5256\u9762",z:[0,n],note:"\u84DD\u8272\u677F\u4E0B\u901A    \xB7    \u7EFF\u8272\u677F\u4E0A\u7FFB",labels:[{x:8,text:"01  \u8FDB\u6C34\u4ED3"},{x:19,text:"\u4E0A\u5347"},{x:30.5,text:"02  \u4E2D\u4ED3"},{x:42,text:"\u4E0A\u5347"},{x:52.5,text:"03  \u6CF5\u4ED3"},{x:8,y:o.domain.level-2,text:"\u4E3B\u7F38\u8FDB\u6C34"},{x:52,y:5,text:"\u56DE\u6C34\u6CF5",color:"#df722a"}]}};for(let a of o.objects)a.style==="divider"&&(a.opacity=.23),["under","over"].includes(a.style)&&(a.opacity=.75,a.profile=!0);e("return")&&(e("return").connectTo="pickup");let i=(a,...l)=>[0,1].flatMap(c=>l.map(u=>Yi(a+c,...u)));if(o.controls??=[jl("return","pickup","\u56DE\u6C34\u6D41\u91CF"),ui("gap","\u4E24\u7EC4\u5E95\u7F1D","cm",i("under",["size.1",-1,r],["position.1",.5,r/2]),1,r-1),ui("crest","\u4E0A\u7FFB\u677F\u9AD8","cm",i("over",["size.1"],["position.1",.5]),1,r-1),ui("angle","\u56DE\u6C34\u4EF0\u89D2","\xB0",[Yi("return","rotation.2")],-90,90)],!o.measurements){let a=(l,c,u,d,m,y,b)=>({id:l,type:"flowSection",name:c,center:u,normal:d,width:m,height:y,...b?{track:b}:{}});o.measurements=[a("entry","\u4E3B\u7F38\u5165\u6EE4",[s/2,r/2,n],[0,0,-1],s,r)];for(let l of[0,1]){let c=e("under"+l),u=e("over"+l);if(!c||!u)continue;let d=c.position[0]+c.size[0]/2,m=u.position[0]-u.size[0]/2,y=(b,w)=>a("meter-"+b.id,w+" "+(l+1),[b.position[0],r/2,n/2],[1,0,0],n,r,b.id);o.measurements.push(y(c,"\u5E95\u7F1D"),a("rise"+l,"\u4E0A\u5347\u9053 "+(l+1),[(d+m)/2,o.domain.level/2,n/2],[0,1,0],m-d,n),y(u,"\u677F\u9876"))}}delete o.rear}o.photo&&(o.ui??={title:"\u5C3C\u7279\u5229 2 \u53F7\u58C1\u6302",hint:"\u9ED8\u8BA4\u6D41\u91CF\u3001\u4EF0\u89D2\u548C\u8868\u5438\u5360\u6BD4\u5747\u4E3A\u4F30\u503C\u3002\u8868\u5438\u5173\u95ED\u65F6\u586B 0\u3002",seconds:20,scaleLayout:!0,trim:!0,portSeeds:36,camera:[.24,.32,1],storage:"flowlab-studio"},o.controls??=[jl("bar","suction","\u8FC7\u6EE4\u6D41\u91CF"),ui("angle","\u56DE\u6C34\u4EF0\u89D2","\xB0",[Yi("bar","rotation.2")],-90,90),ui("share","\u8868\u9762\u5438\u6C34\u5360\u6BD4","%",[Yi("suction","skimmer")],0,100)],delete o.photo),o.machine&&(o.ui??={title:"\u504F\u5FC3\u8F6C\u76D8",hint:"\u6574\u673A\u4EC5\u4F5C\u53C2\u7167\u3002\u5F53\u524D\u6C42\u89E3\u5355\u7BA1\u6C34\u6D41\uFF0C\u4E0D\u542B\u5316\u5B66\u53CD\u5E94\u6216\u7403\u6DB2\u8026\u5408\u3002",seconds:5},o.controls??=[ui("swing","\u5355\u4FA7\u6446\u5E45","\xB0",[{scope:"settings",field:"angle"}],0,90),ui("freq","\u9891\u7387","Hz",[{scope:"settings",field:"frequency"}],0,20)]),o.controls&&Array.isArray(o.controls)&&(o.controls=o.controls.filter(t=>!Array.isArray(t.targets)||t.targets.every(n=>n.scope&&n.scope!=="object"||e(n.id))))}var et=Number.isFinite,Hs=o=>Array.isArray(o)&&o.length===3&&o.every(et),Yl=/^[a-zA-Z0-9_.-]{1,64}$/,Re=(o,e)=>{if(!o)throw Error(e)},Ah=[[2,1],[0,2],[0,1]];function Zl(o,e){let t=String(e.field).split("."),n=e.scope==="link"?o.water?.links?.find(r=>r.id===e.id):e.scope==="settings"?o.settings:e.scope==="domain"?o.domain:e.scope==="measurement"?o.measurements.find(r=>r.id===e.id):o.objects.find(r=>r.id===e.id);Re(n&&/^(area|length|friction|lossK|limitArea|crest|cutoff|cd|sill|flow|diameter|drag|resistance|clogging|capturePct|skimmer|inner|width|height|resolution|level|frequency|angle|amplitude|radius|duration|spray\.(holes|length|bodyRadius)|(center|position|rotation|size)\.[012]|keyframes\.\d+\.(time|ax|az|omega|alpha))$/.test(e.field),"\u65E0\u6548\u7ED1\u5B9A "+e.id+" / "+e.field);for(let r of t.slice(0,-1))Re(n&&Object.hasOwn(n,r),"\u7ED1\u5B9A\u8DEF\u5F84\u4E0D\u5B58\u5728"),n=n[r];let s=t.at(-1);return Re(n&&Object.hasOwn(n,s)&&et(n[s]),"\u5B57\u6BB5\u987B\u4E3A\u5DF2\u6709\u6570\u5B57 "+e.field),{o:n,key:s}}function Kl(o,e){for(let[t,n]of Object.entries(e)){let s=o.controls.find(r=>r.id===t);Re(s&&et(n)&&n>=(s.min??-1/0)&&n<=(s.max??1/0),"\u63A7\u4EF6\u4E0D\u5B58\u5728\u6216\u8D85\u51FA\u8303\u56F4 "+t);for(let r of s.targets){let{o:i,key:a}=Zl(o,r);i[a]=n*(r.scale??1)+(r.offset??0)}}}function Th(o,e){Re(o&&typeof o=="object"&&!Array.isArray(o),"\u5207\u9762\u53C2\u6570\u5E94\u4E3A\u5BF9\u8C61"),o.axis!==void 0&&Re(["z","x","y","average","free"].includes(o.axis)&&!(o.axis==="average"&&e==="slice"),"\u5207\u9762\u65B9\u5411\u65E0\u6548"),o.heat!==void 0&&Re(["speed","slow","none"].includes(o.heat),"\u77E2\u91CF\u5E95\u8272\u65E0\u6548");for(let[t,n,s]of[["at",0,100],["yaw",-180,180],["tilt",-90,90],["density",6,45],["length",.5,1.6]]){let r=o[t];r!==void 0&&Re(et(r)&&r>=n&&r<=s&&(t!=="density"||Number.isInteger(r)),"\u5207\u9762\u53C2\u6570\u65E0\u6548 "+t)}}function Gs(o){o.measurements??=[],o.controls??=[],o.ui??={};let{ui:e,measurements:t,controls:n,settings:s}=o;Re(Array.isArray(t)&&t.length<=100&&Array.isArray(n)&&n.length<=80,"\u6700\u591A 100 \u4E2A\u6D4B\u91CF\u548C 80 \u4E2A\u63A7\u4EF6"),Re(typeof e=="object"&&!Array.isArray(e),"ui \u5E94\u4E3A\u5BF9\u8C61");let r=new Set(o.objects.map(a=>a.id));for(let[a,l]of t.entries())l.id??="meter-"+(a+1),Re(Yl.test(l.id)&&typeof l.id=="string"&&!r.has(l.id),"\u6D4B\u91CF ID \u65E0\u6548\u6216\u91CD\u590D "+l.id),r.add(l.id),l.name=String(l.name||l.id).slice(0,50),Re(["flowSection","speedRegion"].includes(l.type)&&Hs(l.center),"\u6D4B\u91CF\u9700\u8981\u7C7B\u578B\u548C center"),l.type==="flowSection"?(Re(Hs(l.normal)&&l.normal.filter(c=>c!==0).length===1&&Math.hypot(...l.normal)===1,"\u65AD\u9762\u6CD5\u5411\u987B\u4E3A \xB1X\u3001\xB1Y \u6216 \xB1Z \u7684\u5355\u4F4D\u5411\u91CF"),Re([l.width,l.height].every(c=>et(c)&&c>0),"\u65AD\u9762\u5BBD\u9AD8\u5FC5\u987B\u4E3A\u6B63\u6570")):Re(Hs(l.size)&&l.size.every(c=>c>0),"\u533A\u57DF\u9700\u8981\u6B63\u7684\u4E09\u7EF4\u5C3A\u5BF8"),l.track&&Re(o.objects.some(c=>c.id===l.track),"\u65AD\u9762\u8DDF\u968F\u5BF9\u8C61\u4E0D\u5B58\u5728 "+l.track);let i=new Set;for(let a of n){Re(typeof a.id=="string"&&Yl.test(a.id)&&!i.has(a.id)&&Array.isArray(a.targets)&&a.targets.length>0&&a.targets.length<=350,"\u63A7\u4EF6 ID \u91CD\u590D\u6216\u7F3A\u5C11\u7ED1\u5B9A"),i.add(a.id),a.label=String(a.label||a.id).slice(0,48),a.unit=String(a.unit||"").slice(0,18),Re((a.min==null||et(a.min))&&(a.max==null||et(a.max))&&!(a.min>a.max),"\u63A7\u4EF6\u8303\u56F4\u4E0D\u5408\u6CD5");for(let l of a.targets)Re(et(l.scale??1)&&(l.scale??1)!==0&&et(l.offset??0),"\u7ED1\u5B9A\u7CFB\u6570\u4E0D\u5408\u6CD5"),Zl(o,l)}if(e.locate!=null&&Re(["min","max"].includes(e.locate),"ui.locate \u5E94\u53D6 min \u6216 max"),e.display!=null&&Re(["lines","slice","vectors","particles","off"].includes(e.display),"\u663E\u793A\u6A21\u5F0F\u65E0\u6548"),e.plane!=null&&Th(e.plane,e.display),e.seconds!=null&&Re(et(e.seconds)&&e.seconds>0&&e.seconds<=180,"\u5B9A\u65F6\u65F6\u95F4\u8D85\u51FA\u8303\u56F4"),e.camera&&Re(Hs(e.camera)&&Math.hypot(...e.camera)>0,"\u76F8\u673A\u65B9\u5411\u65E0\u6548"),e.profile){let a=e.profile;Re(Array.isArray(a.z)&&a.z.length===2&&a.z.every(et)&&a.z[0]<a.z[1]&&a.z[1]>0&&a.z[0]<o.domain.size[2],"\u5256\u9762 z \u8303\u56F4\u65E0\u6548"),Re(Array.isArray(a.labels??[])&&(a.labels??[]).every(l=>et(l.x)&&(l.y==null||et(l.y))&&typeof l.text=="string"),"\u6807\u6CE8\u9700\u5305\u542B x\u3001text \u548C\u53EF\u9009 y")}if(s.motion==="timeline"||s.keyframes!=null){let a=s.keyframes;Re(Array.isArray(a)&&a.length>=2&&a.length<=5e3,"\u8FD0\u52A8\u65F6\u95F4\u8868\u9700 2 \u81F3 5000 \u4E2A\u5173\u952E\u5E27");for(let[l,c]of a.entries())Re(et(c.time)&&(l?c.time>a[l-1].time:c.time===0)&&["ax","az","omega","alpha"].every(u=>et(c[u]??0)),"\u8FD0\u52A8\u65F6\u95F4\u987B\u4ECE 0 \u5F00\u59CB\u4E14\u4E25\u683C\u9012\u589E\uFF0C\u7F3A\u7701\u5206\u91CF\u4E3A 0")}return o}function Jl(o,e){let t=o.keyframes,n=t.at(-1).time;if(o.loop&&(e%=n),e>n)return[0,0,0,0];let s=1;for(;s<t.length-1&&e>t[s].time;)s++;let r=t[s-1],i=t[s],a=(e-r.time)/(i.time-r.time);return["ax","az","alpha","omega"].map(l=>(r[l]??0)*(1-a)+(i[l]??0)*a)}function pa(o,e,t,n,s){let r=[e.nx,e.ny,e.nz],i=[1,e.sy,e.sx],{step:a}=e,l=[],c=[];for(let u of o.measurements){if(u.disabled)continue;let{id:d,name:m}=u,y=u.center.slice();if(u.type==="speedRegion"){let v=n.filter(A=>s(e,A).every((R,k)=>R>=y[k]-u.size[k]/2&&R<y[k]+u.size[k]/2));c.push({id:d,name:m,ids:v});continue}let b=u.normal.findIndex(v=>v!==0),[w,T]=Ah[b],E=u.normal[b];u.track&&(y[b]=o.objects.find(v=>v.id===u.track).position[b]);let C=Math.round(y[b]/a[b]),x=[],p=(v,A)=>[Math.max(1,Math.ceil((y[v]-A/2)/a[v]+.5)),Math.min(r[v]+1,Math.ceil((y[v]+A/2)/a[v]+.5))],[h,f]=p(w,u.width),[g,_]=p(T,u.height);if(C>0&&C<r[b])for(let v=h;v<f;v++)for(let A=g;A<_;A++){let R=(C+1)*i[b]+v*i[w]+A*i[T];t[R]&&t[R-i[b]]&&x.push(R+b*e.M)}y[b]=C*a[b],l.push({id:d,name:m,center:y,faces:x,area:a[w]*a[T],sign:E})}return{planes:l,zones:c}}var Ql={controls:[{id:"flow",label:"\u6D41\u91CF",unit:"L/h",min:0,max:3e3,targets:[{id:"in",field:"flow"},{id:"out",field:"flow"}]}],values:{flow:600},measurements:[{type:"flowSection",id:"gate",center:[10,5,5],normal:[1,0,0],width:10,height:10},{type:"speedRegion",id:"zone",center:[5,5,5],size:[5,5,5]}],axes:"Section width/height axes for normals X,Y,Z are Z/Y, X/Z, X/Y. Optional track object id follows normal coordinate. Point probe is an object.",ui:{display:"vectors",plane:{axis:"average",heat:"slow",density:18,length:1},locate:"max",title:"\u53C2\u6570",hint:"",seconds:8,profile:{name:"\u6B63\u5256\u9762",z:[0,10]}},binding:"targets = {id,field,scale=1,offset=0,scope=object|domain|settings|measurement|link}. field = value * scale + offset",timeline:"settings.motion = timeline, keyframes [{time:0,ax:0,az:0,omega:0,alpha:0},...], time s, cm/s\xB2, rad/s, rad/s\xB2. loop optional."};var ec={name:"\u6EE4\u6750\u4E0E\u9C7C\u4FBF \xB7 \u4E09\u4ED3\u80CC\u6EE4",domain:{shape:"box",size:[60,40,40],level:36},settings:{resolution:60,motion:"none",frequency:1,angle:7,radius:5.5,amplitude:1,duration:5,coarse:!0},objects:[{type:"box",position:[1,20,15.5],size:[2,40,1],rotation:[0,0,0],role:"solid",id:"wallLeft",name:"\u8FDB\u6C34\u7A97\u5DE6\u6846",color:"#416679",style:"divider",opacity:.23},{type:"box",position:[8,16,15.5],size:[12,32,1],rotation:[0,0,0],role:"solid",id:"sill",name:"\u8FDB\u6C34\u7A97\u4E0B\u6CBF",color:"#416679",style:"divider",opacity:.23},{type:"box",position:[37,20,15.5],size:[46,40,1],rotation:[0,0,0],role:"solid",id:"wallMain",name:"\u4E3B\u7F38\u9694\u677F",color:"#416679",style:"divider",opacity:.23},{type:"box",position:[16.5,22,7.5],size:[1,36,15],rotation:[0,0,0],role:"solid",id:"under0",name:"\u4E0B\u901A\u677F 1",color:"#15567d",style:"under",opacity:.75,profile:!0},{type:"box",position:[21.5,16,7.5],size:[1,32,15],rotation:[0,0,0],role:"solid",id:"over0",name:"\u4E0A\u7FFB\u677F 1",color:"#009585",style:"over",opacity:.75,profile:!0},{type:"box",position:[39.5,22,7.5],size:[1,36,15],rotation:[0,0,0],role:"solid",id:"under1",name:"\u4E0B\u901A\u677F 2",color:"#15567d",style:"under",opacity:.75,profile:!0},{type:"box",position:[44.5,16,7.5],size:[1,32,15],rotation:[0,0,0],role:"solid",id:"over1",name:"\u4E0A\u7FFB\u677F 2",color:"#009585",style:"over",opacity:.75,profile:!0},{type:"inlet",position:[53,32,19],size:[9,9,9],rotation:[0,-138,-12],role:"reference",diameter:3.6,flow:600,id:"return",name:"\u4E3B\u7F38\u56DE\u6C34",style:"return",connectTo:"pickup"},{type:"outlet",position:[52,5,7.5],size:[9,9,9],rotation:[0,0,90],role:"reference",diameter:5,flow:600,id:"pickup",name:"\u6CF5\u4ED3\u5438\u6C34",style:"pickup"},{type:"media",material:"floss",id:"pad",name:"\u8FDB\u6C34\u4ED3 \xB7 \u7269\u7406\u68C9",position:[8,24,7.5],size:[16,4,15],clogging:0},{type:"media",material:"rings",id:"bio",name:"\u4E2D\u4ED3 \xB7 \u9676\u74F7\u73AF",position:[30.5,15,7.5],size:[17,16,15]}],version:1,ui:{title:"\u80CC\u6EE4\u8BBE\u8BA1",seconds:8,hint:"\u5207\u5230\u300C\u8FC7\u6EE4\u300D\u53EF\u8FFD\u8E2A\u9C7C\u4FBF\u3001\u542F\u7528\u6CF5\u66F2\u7EBF\u3002\u6EE4\u6750\u53C2\u6570\u4E3A\u8BD5\u7B97\u503C\u3002",camera:[.5,.72,1],storage:"flowlab.filtered",referenceFlow:"return",streamlineSeed:"sill",portSeeds:12,profile:{name:"\u80CC\u6EE4\u5256\u9762",z:[0,15],note:"\u84DD\u8272\u677F\u4E0B\u901A    \xB7    \u7EFF\u8272\u677F\u4E0A\u7FFB",labels:[{x:8,text:"01  \u8FDB\u6C34\u4ED3"},{x:19,text:"\u4E0A\u5347"},{x:30.5,text:"02  \u4E2D\u4ED3"},{x:42,text:"\u4E0A\u5347"},{x:52.5,text:"03  \u6CF5\u4ED3"},{x:8,y:34,text:"\u4E3B\u7F38\u8FDB\u6C34"},{x:52,y:5,text:"\u56DE\u6C34\u6CF5",color:"#df722a"}]}},controls:[{id:"flow",label:"\u56DE\u6C34\u6D41\u91CF",unit:"L/h",targets:[{id:"return",field:"flow",scale:1,offset:0},{id:"pickup",field:"flow",scale:1,offset:0}],min:0,max:2e4},{id:"gap",label:"\u4E24\u7EC4\u5E95\u7F1D",unit:"cm",targets:[{id:"under0",field:"size.1",scale:-1,offset:40},{id:"under0",field:"position.1",scale:.5,offset:20},{id:"under1",field:"size.1",scale:-1,offset:40},{id:"under1",field:"position.1",scale:.5,offset:20}],min:1,max:39},{id:"crest",label:"\u4E0A\u7FFB\u677F\u9AD8",unit:"cm",targets:[{id:"over0",field:"size.1",scale:1,offset:0},{id:"over0",field:"position.1",scale:.5,offset:0},{id:"over1",field:"size.1",scale:1,offset:0},{id:"over1",field:"position.1",scale:.5,offset:0}],min:1,max:39},{id:"angle",label:"\u56DE\u6C34\u4EF0\u89D2",unit:"\xB0",targets:[{id:"return",field:"rotation.2",scale:1,offset:0}],min:-90,max:90},{id:"clog",label:"\u7269\u7406\u68C9\u5835\u585E",unit:"%",min:0,max:100,targets:[{id:"pad",field:"clogging"}]}],measurements:[{id:"entry",type:"flowSection",name:"\u4E3B\u7F38\u5165\u6EE4",center:[30,20,15],normal:[0,0,-1],width:60,height:40},{id:"meter-under0",type:"flowSection",name:"\u5E95\u7F1D 1",center:[16.5,20,7.5],normal:[1,0,0],width:15,height:40,track:"under0"},{id:"rise0",type:"flowSection",name:"\u4E0A\u5347\u9053 1",center:[19,18,7.5],normal:[0,1,0],width:4,height:15},{id:"meter-over0",type:"flowSection",name:"\u677F\u9876 1",center:[21.5,20,7.5],normal:[1,0,0],width:15,height:40,track:"over0"},{id:"meter-under1",type:"flowSection",name:"\u5E95\u7F1D 2",center:[39.5,20,7.5],normal:[1,0,0],width:15,height:40,track:"under1"},{id:"rise1",type:"flowSection",name:"\u4E0A\u5347\u9053 2",center:[42,18,7.5],normal:[0,1,0],width:4,height:15},{id:"meter-over1",type:"flowSection",name:"\u677F\u9876 2",center:[44.5,20,7.5],normal:[1,0,0],width:15,height:40,track:"over1"}],tracking:{count:400,seconds:90,seed:42,settling:.35,lift:1.5,entry:"entry",returnId:"return",center:[30,18,28],size:[60,36,24],release:"volume"}};var tc={name:"\u4E09\u4ED3\u80CC\u6EE4\u7F38 \xB7 60 \xD7 40 \xD7 40",domain:{shape:"box",size:[60,40,40],level:36},settings:{resolution:60,motion:"none",frequency:1,angle:7,radius:5.5,amplitude:1,duration:5,coarse:!0},objects:[{type:"box",position:[1,20,15.5],size:[2,40,1],rotation:[0,0,0],role:"solid",id:"wallLeft",name:"\u8FDB\u6C34\u7A97\u5DE6\u6846",color:"#416679",style:"divider",opacity:.23},{type:"box",position:[8,16,15.5],size:[12,32,1],rotation:[0,0,0],role:"solid",id:"sill",name:"\u8FDB\u6C34\u7A97\u4E0B\u6CBF",color:"#416679",style:"divider",opacity:.23},{type:"box",position:[37,20,15.5],size:[46,40,1],rotation:[0,0,0],role:"solid",id:"wallMain",name:"\u4E3B\u7F38\u9694\u677F",color:"#416679",style:"divider",opacity:.23},{type:"box",position:[16.5,22,7.5],size:[1,36,15],rotation:[0,0,0],role:"solid",id:"under0",name:"\u4E0B\u901A\u677F 1",color:"#15567d",style:"under",opacity:.75,profile:!0},{type:"box",position:[21.5,16,7.5],size:[1,32,15],rotation:[0,0,0],role:"solid",id:"over0",name:"\u4E0A\u7FFB\u677F 1",color:"#009585",style:"over",opacity:.75,profile:!0},{type:"box",position:[39.5,22,7.5],size:[1,36,15],rotation:[0,0,0],role:"solid",id:"under1",name:"\u4E0B\u901A\u677F 2",color:"#15567d",style:"under",opacity:.75,profile:!0},{type:"box",position:[44.5,16,7.5],size:[1,32,15],rotation:[0,0,0],role:"solid",id:"over1",name:"\u4E0A\u7FFB\u677F 2",color:"#009585",style:"over",opacity:.75,profile:!0},{type:"inlet",position:[53,32,19],size:[9,9,9],rotation:[0,-138,-12],role:"reference",diameter:3.6,flow:600,id:"return",name:"\u4E3B\u7F38\u56DE\u6C34",style:"return",connectTo:"pickup"},{type:"outlet",position:[52,5,7.5],size:[9,9,9],rotation:[0,0,90],role:"reference",diameter:5,flow:600,id:"pickup",name:"\u6CF5\u4ED3\u5438\u6C34",style:"pickup"}],version:1,ui:{title:"\u80CC\u6EE4\u8BBE\u8BA1",seconds:8,hint:"\u80CC\u6EE4\u51C0\u6DF1 15 cm\u3002\u84DD\u677F\u4E0B\u901A\uFF0C\u7EFF\u677F\u4E0A\u7FFB\u3002\u56FA\u5B9A\u6DB2\u4F4D\uFF0C\u4E0D\u8BA1\u6EE4\u6750\u963B\u529B\u3002",camera:[.5,.72,1],storage:"flowlab-rear",referenceFlow:"return",streamlineSeed:"sill",portSeeds:12,profile:{name:"\u80CC\u6EE4\u5256\u9762",z:[0,15],note:"\u84DD\u8272\u677F\u4E0B\u901A    \xB7    \u7EFF\u8272\u677F\u4E0A\u7FFB",labels:[{x:8,text:"01  \u8FDB\u6C34\u4ED3"},{x:19,text:"\u4E0A\u5347"},{x:30.5,text:"02  \u4E2D\u4ED3"},{x:42,text:"\u4E0A\u5347"},{x:52.5,text:"03  \u6CF5\u4ED3"},{x:8,y:34,text:"\u4E3B\u7F38\u8FDB\u6C34"},{x:52,y:5,text:"\u56DE\u6C34\u6CF5",color:"#df722a"}]}},controls:[{id:"flow",label:"\u56DE\u6C34\u6D41\u91CF",unit:"L/h",targets:[{id:"return",field:"flow",scale:1,offset:0},{id:"pickup",field:"flow",scale:1,offset:0}],min:0,max:2e4},{id:"gap",label:"\u4E24\u7EC4\u5E95\u7F1D",unit:"cm",targets:[{id:"under0",field:"size.1",scale:-1,offset:40},{id:"under0",field:"position.1",scale:.5,offset:20},{id:"under1",field:"size.1",scale:-1,offset:40},{id:"under1",field:"position.1",scale:.5,offset:20}],min:1,max:39},{id:"crest",label:"\u4E0A\u7FFB\u677F\u9AD8",unit:"cm",targets:[{id:"over0",field:"size.1",scale:1,offset:0},{id:"over0",field:"position.1",scale:.5,offset:0},{id:"over1",field:"size.1",scale:1,offset:0},{id:"over1",field:"position.1",scale:.5,offset:0}],min:1,max:39},{id:"angle",label:"\u56DE\u6C34\u4EF0\u89D2",unit:"\xB0",targets:[{id:"return",field:"rotation.2",scale:1,offset:0}],min:-90,max:90}],measurements:[{id:"entry",type:"flowSection",name:"\u4E3B\u7F38\u5165\u6EE4",center:[30,20,15],normal:[0,0,-1],width:60,height:40},{id:"meter-under0",type:"flowSection",name:"\u5E95\u7F1D 1",center:[16.5,20,7.5],normal:[1,0,0],width:15,height:40,track:"under0"},{id:"rise0",type:"flowSection",name:"\u4E0A\u5347\u9053 1",center:[19,18,7.5],normal:[0,1,0],width:4,height:15},{id:"meter-over0",type:"flowSection",name:"\u677F\u9876 1",center:[21.5,20,7.5],normal:[1,0,0],width:15,height:40,track:"over0"},{id:"meter-under1",type:"flowSection",name:"\u5E95\u7F1D 2",center:[39.5,20,7.5],normal:[1,0,0],width:15,height:40,track:"under1"},{id:"rise1",type:"flowSection",name:"\u4E0A\u5347\u9053 2",center:[42,18,7.5],normal:[0,1,0],width:4,height:15},{id:"meter-over1",type:"flowSection",name:"\u677F\u9876 2",center:[44.5,20,7.5],normal:[1,0,0],width:15,height:40,track:"over1"}]};var ic={name:"\u5C3C\u7279\u5229 2 \u53F7 \xB7 \u6211\u7684\u8349\u7F38",confirmedTankCm:{length:60,width:30,height:35},domain:{size:[60,35,30],shape:"box",level:32},settings:{resolution:48,motion:"none",frequency:1,angle:7,radius:5.5,amplitude:1,duration:5},objects:[{type:"inlet",position:[34.2,21.6,4.3],size:[7.5,7.5,7.5],rotation:[0,-90,22],role:"reference",diameter:.3,flow:450,id:"bar",name:"\u96E8\u6DCB\u7BA1 \xB7 \u56DE\u6C34",spray:{length:12.4,holes:12,bodyRadius:.73}},{type:"outlet",position:[17.4,14.4,4.8],size:[7.5,7.5,7.5],rotation:[0,0,90],role:"reference",diameter:2.4,flow:450,id:"suction",name:"\u8FC7\u6EE4\u5438\u6C34",skimmer:15},{type:"box",position:[56.3,16.6,3.6],size:[3.45,27.2,3.1],rotation:[0,0,0],role:"solid",id:"heater",name:"\u53F3\u540E\u4FA7\u52A0\u70ED\u68D2",style:"heater",color:"#202326"},{type:"box",position:[30,1.4,15],size:[60,2.8,30],rotation:[0,0,0],role:"solid",id:"sand",name:"\u6DF1\u8272\u5E95\u5E8A",color:"#453029"},{type:"polygon",position:[27.8,2.82,14.8],size:[50,.34,26],rotation:[0,0,0],role:"reference",points:[[3,0],[15,1],[29,0],[40,4],[51,14],[50,20],[52,24],[43,23],[39,25],[23,26],[8,25],[2,24],[3,21],[0,19],[1,10]],id:"pink",name:"\u7C89\u7802\u94FA\u9762",color:"#fb9b79"},{type:"rock",position:[42,5,12],size:[16,5.2,11],rotation:[2,-7,-5],role:"solid",id:"slate0",name:"\u53F3\u4FA7\u5C42\u5CA9 1",color:"#76664a"},{type:"rock",position:[48,5,14],size:[10,5.6,10],rotation:[2,-10,13],role:"solid",id:"slate1",name:"\u53F3\u4FA7\u5C42\u5CA9 2",color:"#948257"},{type:"rock",position:[43,7,13],size:[17,3.3,12],rotation:[2,5,8],role:"solid",id:"slate2",name:"\u53F3\u4FA7\u5C42\u5CA9 3",color:"#726448"},{type:"rock",position:[45,8.8,12],size:[16,2.7,11],rotation:[2,7,4],role:"solid",id:"slate3",name:"\u53F3\u4FA7\u5C42\u5CA9 4",color:"#a59a65"},{type:"rock",position:[46,10,12],size:[13,2,9],rotation:[2,-8,4],role:"solid",id:"slate4",name:"\u53F3\u4FA7\u5C42\u5CA9 5",color:"#bfb673"},{type:"rock",position:[39,9.4,13],size:[9,2.5,8],rotation:[2,17,-9],role:"solid",id:"slate5",name:"\u53F3\u4FA7\u5C42\u5CA9 6",color:"#ada267"},{type:"rock",position:[32,4.1,8],size:[12,3.8,8],rotation:[2,-10,4],role:"solid",id:"slate6",name:"\u540E\u666F\u5C0F\u77F3",color:"#86654e"},{type:"plant",position:[8,2.9,11],size:[6,8,6],rotation:[0,0,0],role:"reference",id:"plant0",name:"\u5DE6\u4FA7\u8349\u4E1B 1",style:"feather",drag:1.5},{type:"plant",position:[11.6,2.9,7],size:[7.7,15,7.7],rotation:[0,0,0],role:"reference",id:"plant1",name:"\u5DE6\u4FA7\u8349\u4E1B 2",style:"feather",drag:1.5},{type:"plant",position:[14.3,2.9,12],size:[7,11,7],rotation:[0,0,0],role:"reference",id:"plant2",name:"\u5DE6\u4FA7\u8349\u4E1B 3",style:"feather",drag:1.5},{type:"plant",position:[18.4,2.9,10],size:[7.8,12.5,7.8],rotation:[0,0,0],role:"reference",id:"plant3",name:"\u5DE6\u4FA7\u8349\u4E1B 4",style:"feather",drag:1.5},{type:"plant",position:[13,2.9,16.3],size:[6.6,5.3,6.6],rotation:[0,0,0],role:"reference",id:"plant4",name:"\u5DE6\u4FA7\u8349\u4E1B 5",style:"feather",drag:1.5},{type:"plant",position:[19,2.9,16],size:[7,6,7],rotation:[0,0,0],role:"reference",id:"plant5",name:"\u5DE6\u4FA7\u8349\u4E1B 6",style:"feather",drag:1.5},{type:"plant",position:[23.5,2.9,12.8],size:[8,7.7,8],rotation:[0,0,0],role:"reference",id:"plant6",name:"\u5DE6\u4FA7\u8349\u4E1B 7",style:"feather",drag:1.5},{type:"plant",position:[25.8,2.9,17],size:[7.6,5,7.6],rotation:[0,0,0],role:"reference",id:"plant7",name:"\u5DE6\u4FA7\u8349\u4E1B 8",style:"feather",drag:1.5},{type:"plant",position:[28.6,2.9,8.7],size:[5.7,6,5.7],rotation:[0,0,0],role:"reference",id:"plant8",name:"\u5DE6\u4FA7\u8349\u4E1B 9",style:"feather",drag:1.5},{type:"plant",position:[33.7,2.9,6.4],size:[6.5,10,6.5],rotation:[0,0,0],role:"reference",id:"plant9",name:"\u540E\u6392\u6C34\u8349 10",style:"feather",drag:1.5},{type:"plant",position:[37.8,2.9,5],size:[6.4,11,6.4],rotation:[0,0,0],role:"reference",id:"plant10",name:"\u540E\u6392\u6C34\u8349 11",style:"feather",drag:1.5},{type:"plant",position:[44,2.9,4],size:[6.2,8.5,6.2],rotation:[0,0,0],role:"reference",id:"plant11",name:"\u540E\u6392\u6C34\u8349 12",style:"feather",drag:1.5},{type:"plant",position:[48,2.9,5],size:[6,8.2,6],rotation:[0,0,0],role:"reference",id:"plant12",name:"\u540E\u6392\u6C34\u8349 13",style:"feather",drag:1.5},{type:"plant",position:[50,2.9,26.8],size:[4.3,3.2,4.3],rotation:[0,0,0],role:"reference",id:"plant13",name:"\u524D\u666F\u5C0F\u8349",style:"leaf",drag:1.5},{type:"probe",position:[30,29,23],size:[7.5,7.5,7.5],rotation:[0,0,0],role:"reference",id:"p0",name:"\u524D\u4E0A\u65B9",hidden:!0},{type:"probe",position:[30,6,23],size:[7.5,7.5,7.5],rotation:[0,0,0],role:"reference",id:"p1",name:"\u524D\u6392\u8FD1\u5E95",hidden:!0},{type:"probe",position:[14,8,10],size:[7.5,7.5,7.5],rotation:[0,0,0],role:"reference",id:"p2",name:"\u5DE6\u4FA7\u8349\u5185",hidden:!0},{type:"probe",position:[44,6,3],size:[7.5,7.5,7.5],rotation:[0,0,0],role:"reference",id:"p3",name:"\u77F3\u666F\u80CC\u540E",hidden:!0},{type:"probe",position:[55,6,22],size:[7.5,7.5,7.5],rotation:[0,0,0],role:"reference",id:"p4",name:"\u53F3\u524D\u89D2",hidden:!0}],version:1,ui:{title:"\u5C3C\u7279\u5229 2 \u53F7\u58C1\u6302",hint:"\u9ED8\u8BA4\u6D41\u91CF\u3001\u4EF0\u89D2\u548C\u8868\u5438\u5360\u6BD4\u5747\u4E3A\u4F30\u503C\u3002\u8868\u5438\u5173\u95ED\u65F6\u586B 0\u3002",seconds:20,scaleLayout:!0,trim:!0,portSeeds:36,camera:[.24,.32,1],storage:"flowlab-studio"},controls:[{id:"flow",label:"\u8FC7\u6EE4\u6D41\u91CF",unit:"L/h",targets:[{id:"bar",field:"flow",scale:1,offset:0},{id:"suction",field:"flow",scale:1,offset:0}],min:0,max:2e4},{id:"angle",label:"\u56DE\u6C34\u4EF0\u89D2",unit:"\xB0",targets:[{id:"bar",field:"rotation.2",scale:1,offset:0}],min:-90,max:90},{id:"share",label:"\u8868\u9762\u5438\u6C34\u5360\u6BD4",unit:"%",targets:[{id:"suction",field:"skimmer",scale:1,offset:0}],min:0,max:100}],measurements:[]};var nc={version:1,name:"\u6321\u677F\u6DF7\u5408\u901A\u9053",domain:{shape:"box",size:[60,20,20],level:17},settings:{resolution:42,motion:"none",frequency:1,angle:7,radius:5.5,amplitude:1,duration:5},objects:[{type:"inlet",position:[3,10,6],size:[4.25,4.25,4.25],rotation:[0,0,0],role:"reference",diameter:3,flow:600,id:"in",name:"\u8FDB\u6C34\u53E3 1"},{type:"outlet",position:[57,9,13],size:[4.25,4.25,4.25],rotation:[0,0,0],role:"reference",diameter:3,flow:600,id:"out",name:"\u51FA\u6C34\u53E3 2"},{type:"box",position:[15,8.5,7],size:[2,17,14],rotation:[0,0,0],role:"solid",id:"wall0",name:"\u6321\u677F 1"},{type:"box",position:[30,8.5,13],size:[2,17,14],rotation:[0,0,0],role:"solid",id:"wall1",name:"\u6321\u677F 2"},{type:"box",position:[45,8.5,7],size:[2,17,14],rotation:[0,0,0],role:"solid",id:"wall2",name:"\u6321\u677F 3"}],measurements:[],controls:[],ui:{}};var sc={version:1,name:"\u81EA\u7136\u9020\u666F\u7F38",domain:{shape:"box",size:[90,45,45],level:39},settings:{resolution:42,motion:"none",frequency:1,angle:7,radius:5.5,amplitude:1,duration:5},objects:[{type:"inlet",position:[8,32,17],size:[9.75,9.75,9.75],rotation:[0,-6,-5],role:"reference",diameter:4.6,flow:1800,id:"in",name:"\u8FDB\u6C34\u53E3 01"},{type:"outlet",position:[82,13,25],size:[9.75,9.75,9.75],rotation:[0,0,0],role:"reference",diameter:4.6,flow:1800,id:"out",name:"\u51FA\u6C34\u53E3 01"},{type:"box",position:[45,1.2,22.5],size:[89.8,2.4,44.8],rotation:[0,0,0],role:"solid",id:"sand",name:"\u5E95\u7802",color:"#ccb795"},{type:"rock",position:[25,10,22],size:[19,18,16],rotation:[0,24,-12],role:"solid",id:"stone0",name:"\u9020\u666F\u77F3 01"},{type:"rock",position:[39,13,17],size:[21,24,18],rotation:[0,-15,10],role:"solid",id:"stone1",name:"\u9020\u666F\u77F3 02"},{type:"rock",position:[52,8,23],size:[18,14,14],rotation:[0,-22,-12],role:"solid",id:"stone2",name:"\u9020\u666F\u77F3 03"},{type:"rock",position:[33,6,31],size:[13,9,10],rotation:[0,32,10],role:"solid",id:"stone3",name:"\u9020\u666F\u77F3 04"},{type:"rock",position:[66,7,13],size:[15,11,13],rotation:[0,-10,-12],role:"solid",id:"stone4",name:"\u9020\u666F\u77F3 05"},{type:"rock",position:[59,5,30],size:[11,6,8],rotation:[0,12,10],role:"solid",id:"stone5",name:"\u9020\u666F\u77F3 06"},{type:"plant",position:[11,2.3,11],size:[8.96,14,8.96],rotation:[0,0,0],role:"reference",id:"grass0",name:"\u6C34\u8349 1"},{type:"plant",position:[16,2.3,26],size:[7.68,12,7.68],rotation:[0,0,0],role:"reference",id:"grass1",name:"\u6C34\u8349 2"},{type:"plant",position:[20,2.3,30],size:[5.76,9,5.76],rotation:[0,0,0],role:"reference",id:"grass2",name:"\u6C34\u8349 3"},{type:"plant",position:[30,2.3,10],size:[12.16,19,12.16],rotation:[0,0,0],role:"reference",id:"grass3",name:"\u6C34\u8349 4"},{type:"plant",position:[45,2.3,10],size:[8.32,13,8.32],rotation:[0,0,0],role:"reference",id:"grass4",name:"\u6C34\u8349 5"},{type:"plant",position:[50,2.3,29],size:[4.48,7,4.48],rotation:[0,0,0],role:"reference",id:"grass5",name:"\u6C34\u8349 6"},{type:"plant",position:[56,2.3,14],size:[7.68,12,7.68],rotation:[0,0,0],role:"reference",id:"grass6",name:"\u6C34\u8349 7"},{type:"plant",position:[69,2.3,19],size:[4.48,7,4.48],rotation:[0,0,0],role:"reference",id:"grass7",name:"\u6C34\u8349 8"},{type:"plant",position:[74,2.3,10],size:[10.88,17,10.88],rotation:[0,0,0],role:"reference",id:"grass8",name:"\u6C34\u8349 9"},{type:"plant",position:[73,2.3,32],size:[5.12,8,5.12],rotation:[0,0,0],role:"reference",id:"grass9",name:"\u6C34\u8349 10"},{type:"plant",position:[25,2.3,35],size:[3.2,5,3.2],rotation:[0,0,0],role:"reference",id:"grass10",name:"\u6C34\u8349 11"},{type:"plant",position:[44,2.3,32],size:[3.84,6,3.84],rotation:[0,0,0],role:"reference",id:"grass11",name:"\u6C34\u8349 12"}],measurements:[],controls:[],ui:{}};var rc={version:1,name:"NO\u2083 \u68C0\u6D4B\u673A \xB7 \u53CD\u5E94\u7BA1 01",domain:{shape:"cylinder",size:[1.6,5.25,1.6],level:2.984},settings:{resolution:26,motion:"rotary",frequency:1,angle:7,radius:5.5,amplitude:1,duration:5},objects:[{type:"probe",position:[.8,.95,.8],size:[.4,.4,.4],rotation:[0,0,0],role:"reference",name:"\u6BD4\u8272\u5149\u8F74",id:"optical"}],machine:!0,ui:{title:"\u504F\u5FC3\u8F6C\u76D8",hint:"\u6574\u673A\u4EC5\u4F5C\u53C2\u7167\u3002\u5F53\u524D\u6C42\u89E3\u5355\u7BA1\u6C34\u6D41\uFF0C\u4E0D\u542B\u5316\u5B66\u53CD\u5E94\u6216\u7403\u6DB2\u8026\u5408\u3002",seconds:5},controls:[{id:"swing",label:"\u5355\u4FA7\u6446\u5E45",unit:"\xB0",targets:[{scope:"settings",field:"angle"}],min:0,max:90},{id:"freq",label:"\u9891\u7387",unit:"Hz",targets:[{scope:"settings",field:"frequency"}],min:0,max:20}],measurements:[]};var ac={version:1,name:"\u53CC\u652F\u8DEF \xB7 \u5206\u6D41\u5B9E\u9A8C",domain:{shape:"box",size:[48,22,26],level:20},settings:{resolution:48,motion:"none",coarse:!0},objects:[{id:"supply",type:"inlet",name:"\u4F9B\u6C34\u53E3",position:[4,10,13],diameter:4,flow:720},{id:"fin",type:"box",name:"\u5BFC\u6D41\u677F",position:[29.5,11,13],size:[37,22,2],color:"#1c7086",opacity:.62},{id:"a",type:"outlet",name:"A \u652F\u8DEF",position:[42,10,6],diameter:4,flow:240},{id:"b",type:"outlet",name:"B \u652F\u8DEF",position:[42,10,20],diameter:4,flow:480},{id:"sensor",type:"probe",name:"\u5206\u6D41\u524D",position:[9,10,13],hidden:!0}],measurements:[{id:"up",type:"flowSection",name:"\u5206\u6D41\u524D",center:[9,10,13],normal:[1,0,0],width:26,height:20},{id:"a1",type:"flowSection",name:"A \u652F\u8DEF",center:[27,10,6],normal:[1,0,0],width:12,height:20},{id:"b1",type:"flowSection",name:"B \u652F\u8DEF",center:[27,10,20],normal:[1,0,0],width:12,height:20},{id:"zone",type:"speedRegion",name:"A \u652F\u8DEF\u4E2D\u6BB5",center:[26,10,6],size:[12,20,12]}],controls:[{id:"split",label:"A \u652F\u8DEF\u8BBE\u5B9A",unit:"L/h",min:0,max:720,targets:[{id:"a",field:"flow"},{id:"b",field:"flow",scale:-1,offset:720}]},{id:"pitch",label:"\u4F9B\u6C34\u4EF0\u89D2",unit:"\xB0",min:-60,max:60,targets:[{id:"supply",field:"rotation.2"}]}],ui:{title:"\u53CC\u652F\u8DEF\u5206\u914D",seconds:5,hint:"\u603B\u4F9B\u6C34 720 L/h\uFF0CB \u81EA\u52A8\u53D6\u5269\u4F59\u6D41\u91CF\u3002\u4E24\u652F\u8DEF\u7684\u5B9E\u9645\u51C0\u6D41\u91CF\u5728\u4E0B\u65B9\u6D4B\u91CF\u3002",camera:[.45,1.2,1]}};var oc={version:1,name:"\u8109\u51B2\u6447\u6643 \xB7 \u5B9E\u9A8C\u69FD",domain:{shape:"box",size:[24,14,10],level:10},settings:{resolution:28,motion:"timeline",radius:0,loop:!0,keyframes:[{time:0},{time:.15,ax:45},{time:.4,ax:-45},{time:.55},{time:1.2}]},objects:[{type:"box",id:"step",name:"\u5E95\u90E8\u6321\u677F",position:[12,2.5,5],size:[1.5,5,10],color:"#3c8491"},{type:"probe",id:"sensor",position:[4,8,5],name:"\u5DE6\u4FA7\u6D4B\u70B9"}],controls:[{id:"acc",label:"\u5CF0\u503C\u52A0\u901F\u5EA6",unit:"cm/s\xB2",min:0,max:80,targets:[{scope:"settings",field:"keyframes.1.ax"},{scope:"settings",field:"keyframes.2.ax",scale:-1}]}],measurements:[{id:"over",name:"\u8D8A\u677F\u65AD\u9762",type:"flowSection",normal:[1,0,0],center:[12,5,5],width:10,height:10}],ui:{title:"\u6C34\u5E73\u8109\u51B2",hint:"\u6BCF 1.2 \u79D2\u91CD\u590D\u4E00\u6B21\uFF0C\u524D 0.55 \u79D2\u65BD\u52A0\u6B63\u53CD\u5411\u52A0\u901F\u5EA6\u3002",seconds:1.2}};var lc={version:1,name:"\u4FA7\u6EE4 \xB7 \u4E0B\u901A\u9694\u677F",domain:{shape:"box",size:[60,40,40],level:36},settings:{resolution:60,coarse:!0},objects:[{id:"side",type:"box",name:"\u4FA7\u6EE4\u8FDB\u6C34\u5830",position:[49.5,16,20],size:[1,32,40],opacity:.28},{id:"wall",type:"box",name:"\u6CF5\u4ED3\u6321\u677F",position:[55,22,20.5],size:[10,36,1],opacity:.28},{id:"seal",type:"box",name:"\u6CF5\u4ED3\u5C01\u677F",position:[49.5,36,30],size:[1,8,20],opacity:.28},{id:"pad",type:"media",material:"floss",name:"\u4FA7\u6EE4\u68C9",position:[55,24,10],size:[10,4,20]},{id:"in",type:"inlet",name:"\u56DE\u6C34",position:[46,28,30],rotation:[0,180,-10],flow:900,diameter:3},{id:"out",type:"outlet",name:"\u6CF5\u5438\u53E3",position:[55,6,31],flow:900,diameter:3}],water:{preset:"custom",coupled:!0,seconds:90,tanks:[{id:"main",name:"\u4E3B\u7F38",rect:[0,0,49,40],area:1960,height:40,level:36},{id:"filter",name:"\u8FDB\u6C34\u4ED3",rect:[50,0,10,20],area:200,height:40,level:36},{id:"end",name:"\u6CF5\u4ED3",rect:[50,21,10,19],area:190,height:40,level:36}],links:[{id:"weir",type:"weir",from:"main",to:"filter",width:20,crest:32},{id:"gap",type:"opening",from:"filter",to:"end",height:4,area:40,media:["pad"]},{id:"pump",type:"pump",from:"end",to:"main",cutoff:6,flow:900,intake:"out",returnId:"in"}]},controls:[{id:"flow",label:"\u56DE\u6C34\u6D41\u91CF",unit:"L/h",min:0,max:1e4,targets:[{id:"in",field:"flow"},{id:"out",field:"flow"},{scope:"link",id:"pump",field:"flow"}]},{id:"clog",label:"\u6EE4\u68C9\u5835\u585E",unit:"%",min:0,max:100,targets:[{id:"pad",field:"clogging"}]}],ui:{hint:"\u70B9\u300C\u6C34\u4F4D\u300D\u6BD4\u8F83\u4E0D\u540C\u6D41\u91CF\u548C\u6EE4\u68C9\u5835\u585E\u7A0B\u5EA6\u3002\u4FEE\u6539\u51E0\u4F55\u540E\u8FD8\u9700\u540C\u6B65\u81EA\u5B9A\u4E49\u6C34\u8DEF\u7684\u622A\u9762\u3002"}};var cc={version:1,name:"\u5468\u8F6C\u7BB1 \xB7 \u4E0A\u6EE4\u505C\u6CF5",domain:{shape:"box",size:[80,45,40],level:40},objects:[{id:"in",type:"inlet",name:"\u4E0A\u6EE4\u56DE\u6C34",position:[5,38,10],rotation:[0,0,-35],flow:1600,diameter:4},{id:"out",type:"outlet",name:"\u4E0A\u6C34\u6CF5",position:[75,6,32],flow:1600,diameter:4}],water:{preset:"custom",coupled:!0,seconds:150,stopAt:45,restartAt:95,tanks:[{id:"main",name:"\u4E3B\u7F38",rect:[0,0,80,40],area:3200,height:45,level:40},{id:"box",name:"\u4E0A\u6EE4\u7BB1",rect:[25,5,30,30],area:900,height:25,base:50,level:12}],links:[{id:"lift",type:"pump",from:"main",to:"box",intake:"out",flow:1600,cutoff:6},{id:"overflow",returnId:"in",type:"weir",from:"box",to:"main",width:10,crest:10,limitArea:7.07},{id:"reverse",reverseId:"out",type:"backflow",from:"box",to:"main",area:2,cutoff:6}]},controls:[{id:"flow",label:"\u4E0A\u6C34\u6D41\u91CF",unit:"L/h",min:0,max:1e4,targets:[{id:"in",field:"flow"},{id:"out",field:"flow"},{scope:"link",id:"lift",field:"flow"}]},{id:"drain",label:"\u4E0B\u6C34\u622A\u9762",unit:"cm\xB2",min:.5,max:100,targets:[{id:"overflow",scope:"link",field:"limitArea"}]}],ui:{hint:"\u5468\u8F6C\u7BB1\u4E0E\u4E3B\u7F38\u8054\u52A8\u3002\u4E0A\u6C34\u6CF5\u63A5\u5438\u53E3\uFF0C\u4E0B\u6C34\u5830\u63A5\u56DE\u6C34\u53E3\uFF0C\u505C\u7535\u65F6\u4E0A\u6C34\u7BA1\u53CD\u5411\u6392\u6C34\u3002"}};var uc={version:1,name:"\u4F20\u7EDF\u6EA2\u6D41\u5E95\u6EE4 \xB7 \u53F3\u4FA7\u53CC\u8FDB\u6C34",domain:{shape:"box",size:[90,50,40],level:45.6},settings:{resolution:45,surface:"fixed"},objects:[{id:"return",type:"inlet",name:"\u9E2D\u5634\u56DE\u6C34",position:[72,42,20],rotation:[0,180,-6],flow:1800,diameter:4.5},{id:"drain",type:"outlet",name:"\u6EA2\u6D41\u7ACB\u7BA1",position:[85,44,30],rotation:[0,0,-90],flow:1800,diameter:4.5},{id:"screen",type:"box",name:"\u53F3\u4FA7\u6EA2\u6D41\u9694\u677F",position:[79,23,20],size:[2,38,40],color:"#274258",opacity:.52},{id:"guard",type:"box",name:"\u6ED1\u52A8\u6321\u6C99\u677F",position:[79,1,20],size:[2,2,40],color:"#344c5c",opacity:.82},{id:"rearPost",type:"box",name:"\u540E\u5C01\u8FB9",position:[79,26,5],size:[2,48,10],color:"#26435a",opacity:.42},{id:"frontPost",type:"box",name:"\u524D\u5C01\u8FB9",position:[79,26,35],size:[2,48,10],color:"#26435a",opacity:.42},{id:"lipTop",type:"box",role:"reference",name:"\u9E2D\u5634\u4E0A\u6CBF",position:[72.5,43.35,20],size:[4,.35,9],rotation:[0,0,6],color:"#294254"},{id:"lipBottom",type:"box",role:"reference",name:"\u9E2D\u5634\u4E0B\u6CBF",position:[72.5,40.65,20],size:[4,.35,9],rotation:[0,0,6],color:"#294254"},{id:"valve",type:"cylinder",role:"reference",name:"\u4E0B\u6C34\u8C03\u8282\u9600",position:[46,-14,30],size:[5,7,5],rotation:[0,0,90],color:"#bb5234"},{id:"handle",type:"box",role:"reference",name:"\u9600\u67C4",position:[46,-10.8,30],size:[10,1.3,2.5],color:"#d86031"},{id:"tray",type:"box",role:"reference",name:"\u5E72\u6E7F\u5206\u79BB\u6EF4\u6D41\u76D2",position:[19,-30,20],size:[23,7,33],color:"#557b91",opacity:.24},{id:"pad",type:"media",networkOnly:!0,name:"\u6EF4\u6D41\u76D2\u6EE4\u68C9",material:"floss",position:[19,-30,20],size:[22,4,32],opacity:.65},{id:"foam",type:"media",networkOnly:!0,name:"\u9996\u4ED3\u751F\u5316\u68C9",material:"sponge",position:[19,-56,20],size:[21,15,32],opacity:.45},{id:"rings",type:"media",networkOnly:!0,name:"\u57F9\u83CC\u4ED3\u9676\u74F7\u73AF",material:"rings",position:[51,-57,20],size:[24,14,32],opacity:.44},{id:"heater",type:"box",name:"\u52A0\u70ED\u68D2 \xB7 \u793A\u610F",role:"reference",style:"heater",position:[19,-48,35],size:[2.5,18,2],rotation:[0,0,90],color:"#2c3945"},{id:"under1",type:"box",role:"reference",name:"\u9996\u4ED3\u4E0B\u901A\u677F",position:[31,-50.5,20],size:[1,31,34],color:"#456072",opacity:.54},{id:"over",type:"box",role:"reference",name:"\u4E0A\u7FFB\u677F",position:[37,-57.5,20],size:[1,25,34],color:"#456072",opacity:.54},{id:"under2",type:"box",role:"reference",name:"\u6CF5\u4ED3\u4E0B\u901A\u677F",position:[65,-50.5,20],size:[1,31,34],color:"#456072",opacity:.54}],water:{preset:"custom",coupled:!0,seconds:120,stopAt:30,restartAt:70,warnCm:1,tanks:[{id:"main",name:"\u4E3B\u7F38",rect:[0,0,78,40],base:70,height:50,level:45.6,area:3120},{id:"tower",name:"\u6EA2\u6D41\u4E95",rect:[80,0,10,40],base:70,height:50,level:45.55,area:400},{id:"first",name:"\u7269\u7406\u4ED3",rect:[7.5,3,23,34],height:35,level:26.4,area:782,schematic:!0},{id:"rise",name:"\u4E0A\u5347\u9053",rect:[31.5,3,5,34],height:35,level:26,area:170,schematic:!0},{id:"bio",name:"\u57F9\u83CC\u4ED3",rect:[37.5,3,27,34],height:35,level:21.5,area:918,schematic:!0},{id:"end",name:"\u6CF5\u4ED3",rect:[65.5,3,17,34],height:35,level:21.4,area:578,schematic:!0}],links:[{id:"upper",type:"opening",from:"main",to:"tower",area:160,sill:42,height:8,path:[[74,114,24],[83,114,24]]},{id:"lower",type:"opening",from:"main",to:"tower",area:40,sill:2,height:2,path:[[74,73,20],[85,73,20],[85,111,20]]},{id:"down",type:"weir",from:"tower",to:"first",intake:"drain",width:14,crest:44,limitArea:5,path:[[85,56,30],[19,56,30],[19,46,30]]},{id:"under",type:"opening",from:"first",to:"rise",area:136,height:4,media:["pad","foam"],path:[[19,40,30],[19,2,30],[34,2,30],[34,25,30]]},{id:"spillway",type:"weir",from:"rise",to:"bio",width:34,crest:25,path:[[34,25.5,30],[50,25.5,30],[50,21,30]]},{id:"underBio",type:"opening",from:"bio",to:"end",area:136,height:4,media:["rings"],path:[[50,21,30],[50,2,30],[74,2,30],[74,6,30]]},{id:"pump",type:"pump",from:"end",to:"main",returnId:"return",flow:1800,cutoff:6,path:[[74,6,12],[74,49,12],[85,49,12],[85,112,12],[85,112,20]]},{id:"back",type:"backflow",from:"main",to:"end",reverseId:"return",area:3.14,cutoff:42,length:115,friction:.03,lossK:3}]},controls:[{id:"flow",label:"\u56DE\u6C34\u6CF5\u6D41\u91CF",unit:"L/h",min:0,max:6e3,targets:[{scope:"link",id:"pump",field:"flow"},{id:"return",field:"flow"},{id:"drain",field:"flow"}]},{id:"angle",label:"\u9E2D\u5634\u4EF0\u89D2",unit:"\xB0",min:-45,max:5,targets:[{id:"return",field:"rotation.2"},{id:"lipTop",field:"rotation.2",scale:-1},{id:"lipBottom",field:"rotation.2",scale:-1}]},{id:"gap",label:"\u5E95\u90E8\u8FDB\u6C34\u7F1D",unit:"cm",min:2,max:6,targets:[{scope:"link",id:"lower",field:"height"},{scope:"link",id:"lower",field:"area",scale:20},{id:"screen",field:"size.1",scale:-1,offset:40},{id:"screen",field:"position.1",scale:.5,offset:22}]},{id:"valve",label:"\u4E0B\u6C34\u9600\u51C0\u9762\u79EF",unit:"cm\xB2",min:.5,max:10,targets:[{scope:"link",id:"down",field:"limitArea"}]},{id:"clog",label:"\u6EE4\u68C9\u5835\u585E",unit:"%",min:0,max:100,targets:[{id:"pad",field:"clogging"}]},{id:"break",label:"\u56DE\u6C34\u7834\u8679\u5438\u9AD8\u5EA6",unit:"cm",min:42,max:45.5,targets:[{scope:"link",id:"back",field:"cutoff"}]}],measurements:[{id:"top",type:"flowSection",name:"\u4E0A\u8FDB\u6C34\u7A97",normal:[1,0,0],center:[79,46,20],width:20,height:8},{id:"bottom",type:"flowSection",name:"\u4E0B\u8FDB\u6C34\u7A97",normal:[1,0,0],center:[79,5,20],width:20,height:6},{id:"floor",type:"speedRegion",name:"\u4E3B\u7F38\u5E95\u90E8 4 cm",center:[39,2,20],size:[78,4,40]}],ui:{camera:[.19,.18,1],title:"\u4F20\u7EDF\u6EA2\u6D41\u5E95\u6EE4",hint:"\u53F3\u4FA7\u4E0A\u4E0B\u7A97\u901A\u5165\u6EA2\u6D41\u4E95\uFF0C\u8D8A\u5830\u540E\u91CD\u529B\u4E0B\u6C34\u3002\u70B9\u300C\u6D4B\u8BD5\u300D\u770B 30 \u79D2\u505C\u6CF5\u300170 \u79D2\u590D\u7535\u3002\u5E95\u7F38\u6309\u5206\u4ED3\u6C34\u91CF\u8BA1\u7B97\uFF0C\u6EF4\u6D41\u76D2\u6EE4\u68C9\u6309\u7B49\u6548\u4E32\u8054\u963B\u529B\u4F30\u7B97\u3002"}};var hc={version:1,name:"\u8679\u5438\u80CC\u5305 \xB7 \u5E95\u6EE4\u65AD\u7535",domain:{shape:"box",size:[60,35,30],level:32},objects:[{id:"in",type:"inlet",name:"\u5E95\u6EE4\u56DE\u6C34",position:[5,29,5],rotation:[0,-10,-10],flow:950,diameter:2.5},{id:"out",type:"outlet",name:"\u80CC\u5305\u5438\u6C34",position:[54,31,5],flow:950,diameter:4}],water:{preset:"backpack",coupled:!0,seconds:180,base:75,stopAt:20,restartAt:55,sumpArea:800,sumpHeight:35,sumpLevel:20,diameter:2,returnDiameter:1.6,cutoff:5,crest:31,width:12,breakLevel:29,uDiameter:2.5,boxArea:120,mouth:3,retention:9,primed:!0},controls:[{id:"flow",label:"\u56DE\u6C34\u6D41\u91CF",unit:"L/h",min:0,max:6e3,targets:[{id:"in",field:"flow"},{id:"out",field:"flow"}]}],ui:{hint:"\u70B9\u300C\u6D4B\u8BD5\u300D\uFF0C\u628A U \u7BA1\u53E3\u9AD8\u4ECE 3 \u8C03\u81F3 9.5 cm \u518D\u8BD5\u4E00\u6B21\u3002\u4E3B\u7F38\u6EA2\u6D41\u8FDB\u5165\u5185\u76D2\uFF0C\u7ECF U \u7BA1\u548C\u5916\u76D2\u6D41\u81F3\u5E95\u6EE4\uFF0C\u6CF5\u56DE\u4E3B\u7F38\u3002"}};var dc={version:1,name:"\u2460 \u5BF9\u89D2\u659C\u55B7 \xB7 \u88F8\u7F38",domain:{shape:"box",size:[60,25,22],level:20},settings:{resolution:60,motion:"none",surface:"fixed",coarse:!0},objects:[{id:"jet",name:"\u56DE\u6C34\u55B7\u53E3 \xB7 \u8FDB\u7F38",type:"inlet",position:[56,10,17],rotation:[0,168.05582281155367,0],flow:600,diameter:3.2},{id:"suction",name:"\u6C34\u6CF5\u5438\u53E3 \xB7 \u51FA\u7F38",type:"outlet",position:[4,10,6],rotation:[0,180,0],flow:600,diameter:3.2}],controls:[{id:"flow",label:"\u5FAA\u73AF\u6D41\u91CF",unit:"L/h",min:0,max:2500,targets:[{id:"jet",field:"flow"},{id:"suction",field:"flow"}]},{id:"angle",label:"\u55B7\u53E3\u6C34\u5E73\u89D2",unit:"\xB0",min:-360,max:360,targets:[{id:"jet",field:"rotation.1"}]},{id:"pitch",label:"\u55B7\u53E3\u4EF0\u89D2",unit:"\xB0",min:-90,max:90,targets:[{id:"jet",field:"rotation.2"}]},{id:"jetX",label:"\u55B7\u53E3 X",unit:"cm",min:0,max:60,targets:[{id:"jet",field:"position.0"}]},{id:"jetZ",label:"\u55B7\u53E3 Z",unit:"cm",min:0,max:22,targets:[{id:"jet",field:"position.2"}]},{id:"jetY",label:"\u55B7\u53E3 Y",unit:"cm",min:0,max:20,targets:[{id:"jet",field:"position.1"}]},{id:"suctionX",label:"\u5438\u53E3 X",unit:"cm",min:0,max:60,targets:[{id:"suction",field:"position.0"}]},{id:"suctionZ",label:"\u5438\u53E3 Z",unit:"cm",min:0,max:22,targets:[{id:"suction",field:"position.2"}]},{id:"suctionY",label:"\u5438\u53E3 Y",unit:"cm",min:0,max:20,targets:[{id:"suction",field:"position.1"}]},{id:"suctionAngle",label:"\u5438\u5165\u6C34\u5E73\u89D2",unit:"\xB0",min:-360,max:360,targets:[{id:"suction",field:"rotation.1"}]},{id:"diam",label:"\u55B7\u53E3\u76F4\u5F84",unit:"cm",min:.5,max:8,targets:[{id:"jet",field:"diameter"}]}],measurements:[{id:"mid0",name:"\u540E\u534A\u5E45 \xB7 \u5411\u53F3\u4E3A\u6B63",type:"flowSection",center:[30,10,5.5],normal:[1,0,0],width:11,height:20},{id:"mid1",name:"\u524D\u534A\u5E45 \xB7 \u5411\u53F3\u4E3A\u6B63",type:"flowSection",center:[30,10,16.5],normal:[1,0,0],width:11,height:20},{id:"left",name:"\u5DE6\u7AEF 10 cm",type:"speedRegion",center:[5,10,11],size:[10,20,22]},{id:"floor",name:"\u8DDD\u5E95 3 cm \u5185",type:"speedRegion",center:[30,1.5,11],size:[60,3,22]}],ui:{title:"\u88F8\u7F38\u6D41\u8DEF \xB7 \u5E03\u5C40 1",seconds:60,camera:[0,1,.008],display:"lines",hint:"\u4FEF\u89C6\u3002X \u5411\u53F3\uFF0CZ \u5411\u524D\uFF0CY \u79BB\u5E95\u3002\u55B7\u53E3 180\xB0 \u5411\u5DE6\uFF0C90\xB0 \u5411\u540E\u3002\u6539\u4F4D\u7F6E\u540E\u53EF\u62D6\u52A8\u89C6\u89D2\uFF0C\u70B9\u6C34\u53E3\u4E5F\u80FD\u76F4\u63A5\u79FB\u52A8\u3002"}};var fc={version:1,name:"\u2461 \u4E2D\u7EBF\u5BF9\u7F6E \xB7 \u88F8\u7F38",domain:{shape:"box",size:[60,25,22],level:20},settings:{resolution:60,motion:"none",surface:"fixed",coarse:!0},objects:[{id:"jet",name:"\u56DE\u6C34\u55B7\u53E3 \xB7 \u8FDB\u7F38",type:"inlet",position:[56,10,11],rotation:[0,180,0],flow:600,diameter:3.2},{id:"suction",name:"\u6C34\u6CF5\u5438\u53E3 \xB7 \u51FA\u7F38",type:"outlet",position:[4,10,11],rotation:[0,180,0],flow:600,diameter:3.2}],controls:[{id:"flow",label:"\u5FAA\u73AF\u6D41\u91CF",unit:"L/h",min:0,max:2500,targets:[{id:"jet",field:"flow"},{id:"suction",field:"flow"}]},{id:"angle",label:"\u55B7\u53E3\u6C34\u5E73\u89D2",unit:"\xB0",min:-360,max:360,targets:[{id:"jet",field:"rotation.1"}]},{id:"pitch",label:"\u55B7\u53E3\u4EF0\u89D2",unit:"\xB0",min:-90,max:90,targets:[{id:"jet",field:"rotation.2"}]},{id:"jetX",label:"\u55B7\u53E3 X",unit:"cm",min:0,max:60,targets:[{id:"jet",field:"position.0"}]},{id:"jetZ",label:"\u55B7\u53E3 Z",unit:"cm",min:0,max:22,targets:[{id:"jet",field:"position.2"}]},{id:"jetY",label:"\u55B7\u53E3 Y",unit:"cm",min:0,max:20,targets:[{id:"jet",field:"position.1"}]},{id:"suctionX",label:"\u5438\u53E3 X",unit:"cm",min:0,max:60,targets:[{id:"suction",field:"position.0"}]},{id:"suctionZ",label:"\u5438\u53E3 Z",unit:"cm",min:0,max:22,targets:[{id:"suction",field:"position.2"}]},{id:"suctionY",label:"\u5438\u53E3 Y",unit:"cm",min:0,max:20,targets:[{id:"suction",field:"position.1"}]},{id:"suctionAngle",label:"\u5438\u5165\u6C34\u5E73\u89D2",unit:"\xB0",min:-360,max:360,targets:[{id:"suction",field:"rotation.1"}]},{id:"diam",label:"\u55B7\u53E3\u76F4\u5F84",unit:"cm",min:.5,max:8,targets:[{id:"jet",field:"diameter"}]}],measurements:[{id:"mid0",name:"\u540E\u534A\u5E45 \xB7 \u5411\u53F3\u4E3A\u6B63",type:"flowSection",center:[30,10,5.5],normal:[1,0,0],width:11,height:20},{id:"mid1",name:"\u524D\u534A\u5E45 \xB7 \u5411\u53F3\u4E3A\u6B63",type:"flowSection",center:[30,10,16.5],normal:[1,0,0],width:11,height:20},{id:"left",name:"\u5DE6\u7AEF 10 cm",type:"speedRegion",center:[5,10,11],size:[10,20,22]},{id:"floor",name:"\u8DDD\u5E95 3 cm \u5185",type:"speedRegion",center:[30,1.5,11],size:[60,3,22]}],ui:{title:"\u88F8\u7F38\u6D41\u8DEF \xB7 \u5E03\u5C40 2",seconds:60,camera:[0,1,.008],display:"lines",hint:"\u4FEF\u89C6\u3002X \u5411\u53F3\uFF0CZ \u5411\u524D\uFF0CY \u79BB\u5E95\u3002\u55B7\u53E3 180\xB0 \u5411\u5DE6\uFF0C90\xB0 \u5411\u540E\u3002\u6539\u4F4D\u7F6E\u540E\u53EF\u62D6\u52A8\u89C6\u89D2\uFF0C\u70B9\u6C34\u53E3\u4E5F\u80FD\u76F4\u63A5\u79FB\u52A8\u3002"}};var pc={version:1,name:"\u2462 \u8D34\u8FB9\u5BF9\u7F6E \xB7 \u88F8\u7F38",domain:{shape:"box",size:[60,25,22],level:20},settings:{resolution:60,motion:"none",surface:"fixed",coarse:!0},objects:[{id:"jet",name:"\u56DE\u6C34\u55B7\u53E3 \xB7 \u8FDB\u7F38",type:"inlet",position:[56,10,17],rotation:[0,180,0],flow:600,diameter:3.2},{id:"suction",name:"\u6C34\u6CF5\u5438\u53E3 \xB7 \u51FA\u7F38",type:"outlet",position:[4,10,17],rotation:[0,180,0],flow:600,diameter:3.2}],controls:[{id:"flow",label:"\u5FAA\u73AF\u6D41\u91CF",unit:"L/h",min:0,max:2500,targets:[{id:"jet",field:"flow"},{id:"suction",field:"flow"}]},{id:"angle",label:"\u55B7\u53E3\u6C34\u5E73\u89D2",unit:"\xB0",min:-360,max:360,targets:[{id:"jet",field:"rotation.1"}]},{id:"pitch",label:"\u55B7\u53E3\u4EF0\u89D2",unit:"\xB0",min:-90,max:90,targets:[{id:"jet",field:"rotation.2"}]},{id:"jetX",label:"\u55B7\u53E3 X",unit:"cm",min:0,max:60,targets:[{id:"jet",field:"position.0"}]},{id:"jetZ",label:"\u55B7\u53E3 Z",unit:"cm",min:0,max:22,targets:[{id:"jet",field:"position.2"}]},{id:"jetY",label:"\u55B7\u53E3 Y",unit:"cm",min:0,max:20,targets:[{id:"jet",field:"position.1"}]},{id:"suctionX",label:"\u5438\u53E3 X",unit:"cm",min:0,max:60,targets:[{id:"suction",field:"position.0"}]},{id:"suctionZ",label:"\u5438\u53E3 Z",unit:"cm",min:0,max:22,targets:[{id:"suction",field:"position.2"}]},{id:"suctionY",label:"\u5438\u53E3 Y",unit:"cm",min:0,max:20,targets:[{id:"suction",field:"position.1"}]},{id:"suctionAngle",label:"\u5438\u5165\u6C34\u5E73\u89D2",unit:"\xB0",min:-360,max:360,targets:[{id:"suction",field:"rotation.1"}]},{id:"diam",label:"\u55B7\u53E3\u76F4\u5F84",unit:"cm",min:.5,max:8,targets:[{id:"jet",field:"diameter"}]}],measurements:[{id:"mid0",name:"\u540E\u534A\u5E45 \xB7 \u5411\u53F3\u4E3A\u6B63",type:"flowSection",center:[30,10,5.5],normal:[1,0,0],width:11,height:20},{id:"mid1",name:"\u524D\u534A\u5E45 \xB7 \u5411\u53F3\u4E3A\u6B63",type:"flowSection",center:[30,10,16.5],normal:[1,0,0],width:11,height:20},{id:"left",name:"\u5DE6\u7AEF 10 cm",type:"speedRegion",center:[5,10,11],size:[10,20,22]},{id:"floor",name:"\u8DDD\u5E95 3 cm \u5185",type:"speedRegion",center:[30,1.5,11],size:[60,3,22]}],ui:{title:"\u88F8\u7F38\u6D41\u8DEF \xB7 \u5E03\u5C40 3",seconds:60,camera:[0,1,.008],display:"lines",hint:"\u4FEF\u89C6\u3002X \u5411\u53F3\uFF0CZ \u5411\u524D\uFF0CY \u79BB\u5E95\u3002\u55B7\u53E3 180\xB0 \u5411\u5DE6\uFF0C90\xB0 \u5411\u540E\u3002\u6539\u4F4D\u7F6E\u540E\u53EF\u62D6\u52A8\u89C6\u89D2\uFF0C\u70B9\u6C34\u53E3\u4E5F\u80FD\u76F4\u63A5\u79FB\u52A8\u3002"}};var mc={version:1,name:"\u2463 \u540C\u7AEF\u5206\u4FA7 \xB7 \u88F8\u7F38",domain:{shape:"box",size:[60,25,22],level:20},settings:{resolution:60,motion:"none",surface:"fixed",coarse:!0},objects:[{id:"jet",name:"\u56DE\u6C34\u55B7\u53E3 \xB7 \u8FDB\u7F38",type:"inlet",position:[56,10,17],rotation:[0,180,0],flow:600,diameter:3.2},{id:"suction",name:"\u6C34\u6CF5\u5438\u53E3 \xB7 \u51FA\u7F38",type:"outlet",position:[56,10,6],rotation:[0,0,0],flow:600,diameter:3.2}],controls:[{id:"flow",label:"\u5FAA\u73AF\u6D41\u91CF",unit:"L/h",min:0,max:2500,targets:[{id:"jet",field:"flow"},{id:"suction",field:"flow"}]},{id:"angle",label:"\u55B7\u53E3\u6C34\u5E73\u89D2",unit:"\xB0",min:-360,max:360,targets:[{id:"jet",field:"rotation.1"}]},{id:"pitch",label:"\u55B7\u53E3\u4EF0\u89D2",unit:"\xB0",min:-90,max:90,targets:[{id:"jet",field:"rotation.2"}]},{id:"jetX",label:"\u55B7\u53E3 X",unit:"cm",min:0,max:60,targets:[{id:"jet",field:"position.0"}]},{id:"jetZ",label:"\u55B7\u53E3 Z",unit:"cm",min:0,max:22,targets:[{id:"jet",field:"position.2"}]},{id:"jetY",label:"\u55B7\u53E3 Y",unit:"cm",min:0,max:20,targets:[{id:"jet",field:"position.1"}]},{id:"suctionX",label:"\u5438\u53E3 X",unit:"cm",min:0,max:60,targets:[{id:"suction",field:"position.0"}]},{id:"suctionZ",label:"\u5438\u53E3 Z",unit:"cm",min:0,max:22,targets:[{id:"suction",field:"position.2"}]},{id:"suctionY",label:"\u5438\u53E3 Y",unit:"cm",min:0,max:20,targets:[{id:"suction",field:"position.1"}]},{id:"suctionAngle",label:"\u5438\u5165\u6C34\u5E73\u89D2",unit:"\xB0",min:-360,max:360,targets:[{id:"suction",field:"rotation.1"}]},{id:"diam",label:"\u55B7\u53E3\u76F4\u5F84",unit:"cm",min:.5,max:8,targets:[{id:"jet",field:"diameter"}]}],measurements:[{id:"mid0",name:"\u540E\u534A\u5E45 \xB7 \u5411\u53F3\u4E3A\u6B63",type:"flowSection",center:[30,10,5.5],normal:[1,0,0],width:11,height:20},{id:"mid1",name:"\u524D\u534A\u5E45 \xB7 \u5411\u53F3\u4E3A\u6B63",type:"flowSection",center:[30,10,16.5],normal:[1,0,0],width:11,height:20},{id:"left",name:"\u5DE6\u7AEF 10 cm",type:"speedRegion",center:[5,10,11],size:[10,20,22]},{id:"floor",name:"\u8DDD\u5E95 3 cm \u5185",type:"speedRegion",center:[30,1.5,11],size:[60,3,22]}],ui:{title:"\u88F8\u7F38\u6D41\u8DEF \xB7 \u5E03\u5C40 4",seconds:60,camera:[0,1,.008],display:"lines",hint:"\u4FEF\u89C6\u3002X \u5411\u53F3\uFF0CZ \u5411\u524D\uFF0CY \u79BB\u5E95\u3002\u55B7\u53E3 180\xB0 \u5411\u5DE6\uFF0C90\xB0 \u5411\u540E\u3002\u6539\u4F4D\u7F6E\u540E\u53EF\u62D6\u52A8\u89C6\u89D2\uFF0C\u70B9\u6C34\u53E3\u4E5F\u80FD\u76F4\u63A5\u79FB\u52A8\u3002"}};var ou=1;var lu=3,Ss=0,cu=1,po=2;var uu=1;var hu=100;var du=204,fu=205;var Ha=0,Ga=1,Wa=2,br=3,Xa=4,qa=5,ja=6,$a=7,Gr=0,pu=1,mu=2;var mo=1,go=2,yo=3,xo=4,_o=5,bo=6,vo=7,Ya="attached",gu="detached",wo=300;var yu=302;var Li=1e3,Ii=1001,Zn=1002,hn=1003,Mo=1004;var So=1005;var An=1006,Ao=1007;var As=1008;var To=1009;var Wr=1015;var Eo=1023;var xu=1028;var Di=2300,ki=2301,yr=2302,Za=2303,Ka=2400,Ja=2401,Qa=2402,_u=2500;var Ro=0,Ts=1,Tn=2;var Po=0;var Co="",Be="srgb",gt="srgb-linear",eo="linear",xr="srgb";var _r=7680;var bu=519;var Io=35044;var xi=2e3,Kn=2001;function Gh(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function Wh(o){return ArrayBuffer.isView(o)&&!(o instanceof DataView)}function vr(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}var gc={},dn=null;function to(...o){let e="THREE."+o.shift();dn?dn("log",e,...o):console.log(e,...o)}function vu(o){let e=o[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=o[1];t&&t.isStackTrace?o[0]+=" "+t.getLocation():o[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return o}function Ae(...o){o=vu(o);let e="THREE."+o.shift();if(dn)dn("warn",e,...o);else{let t=o[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...o)}}function Ne(...o){o=vu(o);let e="THREE."+o.shift();if(dn)dn("error",e,...o);else{let t=o[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...o)}}function cn(...o){let e=o.join(" ");e in gc||(gc[e]=!0,Ae(...o))}var Xh={[Ha]:Ha,[Wa]:ja,[Xa]:Xa,[br]:qa,[Ga]:Ga,[ja]:Wa,[$a]:$a,[qa]:br},_i=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,i=s.length;r<i;r++)s[r].call(this,e);e.target=null}}},Ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],yc=1234567,qn=Math.PI/180,fn=180/Math.PI;function Lt(){let o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ze[o&255]+Ze[o>>8&255]+Ze[o>>16&255]+Ze[o>>24&255]+"-"+Ze[e&255]+Ze[e>>8&255]+"-"+Ze[e>>16&15|64]+Ze[e>>24&255]+"-"+Ze[t&63|128]+Ze[t>>8&255]+"-"+Ze[t>>16&255]+Ze[t>>24&255]+Ze[n&255]+Ze[n>>8&255]+Ze[n>>16&255]+Ze[n>>24&255]).toLowerCase()}function ge(o,e,t){return Math.max(e,Math.min(t,o))}function No(o,e){return(o%e+e)%e}function qh(o,e,t,n,s){return n+(o-e)*(s-n)/(t-e)}function jh(o,e,t){return o!==e?(t-o)/(e-o):0}function jn(o,e,t){return(1-t)*o+t*e}function $h(o,e,t,n){return jn(o,e,1-Math.exp(-t*n))}function Yh(o,e=1){return e-Math.abs(No(o,e*2)-e)}function Zh(o,e,t){return o<=e?0:o>=t?1:(o=(o-e)/(t-e),o*o*(3-2*o))}function Kh(o,e,t){return o<=e?0:o>=t?1:(o=(o-e)/(t-e),o*o*o*(o*(o*6-15)+10))}function Jh(o,e){return o+Math.floor(Math.random()*(e-o+1))}function Qh(o,e){return o+Math.random()*(e-o)}function ed(o){return o*(.5-Math.random())}function td(o){o!==void 0&&(yc=o);let e=yc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function id(o){return o*qn}function nd(o){return o*fn}function sd(o){return o>0&&Number.isInteger(o)&&2**Math.round(Math.log2(o))===o}function rd(o){return Math.pow(2,Math.ceil(Math.log(o)/Math.LN2))}function wu(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function ad(o,e,t,n,s){let r=Math.cos,i=Math.sin,a=r(t/2),l=i(t/2),c=r((e+n)/2),u=i((e+n)/2),d=r((e-n)/2),m=i((e-n)/2),y=r((n-e)/2),b=i((n-e)/2);switch(s){case"XYX":o.set(a*u,l*d,l*m,a*c);break;case"YZY":o.set(l*m,a*u,l*d,a*c);break;case"ZXZ":o.set(l*d,l*m,a*u,a*c);break;case"XZX":o.set(a*u,l*b,l*y,a*c);break;case"YXY":o.set(l*y,a*u,l*b,a*c);break;case"ZYZ":o.set(l*b,l*y,a*u,a*c);break;default:Ae("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Xr(o){switch(o.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Lo(o,e){if(e.constructor===Float32Array)return o;let t=Xr(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(o/t,-1)}function Do(o,e){if(e.constructor===Float32Array)return o;let t=Xr(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(o*t)}var qr={DEG2RAD:qn,RAD2DEG:fn,generateUUID:Lt,clamp:ge,euclideanModulo:No,mapLinear:qh,inverseLerp:jh,lerp:jn,damp:$h,pingpong:Yh,smoothstep:Zh,smootherstep:Kh,randInt:Jh,randFloat:Qh,randFloatSpread:ed,seededRandom:td,degToRad:id,radToDeg:nd,isPowerOfTwo:sd,ceilPowerOfTwo:rd,floorPowerOfTwo:wu,setQuaternionFromProperEuler:ad,normalize:Do,denormalize:Lo},ne=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ge(this.x,e.x,t.x),this.y=ge(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ge(this.x,e,t),this.y=ge(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ge(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ge(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,i=this.y-e.y;return this.x=r*n-i*s+e.x,this.y=r*s+i*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Je=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,i,a){let l=n[s+0],c=n[s+1],u=n[s+2],d=n[s+3],m=r[i+0],y=r[i+1],b=r[i+2],w=r[i+3];if(d!==w||l!==m||c!==y||u!==b){let T=l*m+c*y+u*b+d*w;T<0&&(m=-m,y=-y,b=-b,w=-w,T=-T);let E=1-a;if(T<.9995){let C=Math.acos(T),x=Math.sin(C);E=Math.sin(E*C)/x,a=Math.sin(a*C)/x,l=l*E+m*a,c=c*E+y*a,u=u*E+b*a,d=d*E+w*a}else{l=l*E+m*a,c=c*E+y*a,u=u*E+b*a,d=d*E+w*a;let C=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=C,c*=C,u*=C,d*=C}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,i){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],d=r[i],m=r[i+1],y=r[i+2],b=r[i+3];return e[t]=a*b+u*d+l*y-c*m,e[t+1]=l*b+u*m+c*d-a*y,e[t+2]=c*b+u*y+a*m-l*d,e[t+3]=u*b-a*d-l*m-c*y,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,i=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),d=a(r/2),m=l(n/2),y=l(s/2),b=l(r/2);switch(i){case"XYZ":this._x=m*u*d+c*y*b,this._y=c*y*d-m*u*b,this._z=c*u*b+m*y*d,this._w=c*u*d-m*y*b;break;case"YXZ":this._x=m*u*d+c*y*b,this._y=c*y*d-m*u*b,this._z=c*u*b-m*y*d,this._w=c*u*d+m*y*b;break;case"ZXY":this._x=m*u*d-c*y*b,this._y=c*y*d+m*u*b,this._z=c*u*b+m*y*d,this._w=c*u*d-m*y*b;break;case"ZYX":this._x=m*u*d-c*y*b,this._y=c*y*d+m*u*b,this._z=c*u*b-m*y*d,this._w=c*u*d+m*y*b;break;case"YZX":this._x=m*u*d+c*y*b,this._y=c*y*d+m*u*b,this._z=c*u*b-m*y*d,this._w=c*u*d-m*y*b;break;case"XZY":this._x=m*u*d-c*y*b,this._y=c*y*d-m*u*b,this._z=c*u*b+m*y*d,this._w=c*u*d+m*y*b;break;default:Ae("Quaternion: .setFromEuler() encountered an unknown order: "+i)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],i=t[1],a=t[5],l=t[9],c=t[2],u=t[6],d=t[10],m=n+a+d;if(m>0){let y=.5/Math.sqrt(m+1);this._w=.25/y,this._x=(u-l)*y,this._y=(r-c)*y,this._z=(i-s)*y}else if(n>a&&n>d){let y=2*Math.sqrt(1+n-a-d);this._w=(u-l)/y,this._x=.25*y,this._y=(s+i)/y,this._z=(r+c)/y}else if(a>d){let y=2*Math.sqrt(1+a-n-d);this._w=(r-c)/y,this._x=(s+i)/y,this._y=.25*y,this._z=(l+u)/y}else{let y=2*Math.sqrt(1+d-n-a);this._w=(i-s)/y,this._x=(r+c)/y,this._y=(l+u)/y,this._z=.25*y}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ge(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,i=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+i*a+s*c-r*l,this._y=s*u+i*l+r*a-n*c,this._z=r*u+i*c+n*l-s*a,this._w=i*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,i=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,i=-i,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+i*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+i*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(xc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(xc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,i=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*i,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*i,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*i,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,i=e.y,a=e.z,l=e.w,c=2*(i*s-a*n),u=2*(a*t-r*s),d=2*(r*n-i*t);return this.x=t+l*c+i*d-a*u,this.y=n+l*u+a*c-r*d,this.z=s+l*d+r*u-i*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ge(this.x,e.x,t.x),this.y=ge(this.y,e.y,t.y),this.z=ge(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ge(this.x,e,t),this.y=ge(this.y,e,t),this.z=ge(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ge(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,i=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*i-n*l,this.z=n*a-s*i,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ma.copy(this).projectOnVector(e),this.sub(ma)}reflect(e){return this.sub(ma.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ge(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ma=new F,xc=new Je,pe=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,i,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,i,a,l,c)}set(e,t,n,s,r,i,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=i,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,i=n[0],a=n[3],l=n[6],c=n[1],u=n[4],d=n[7],m=n[2],y=n[5],b=n[8],w=s[0],T=s[3],E=s[6],C=s[1],x=s[4],p=s[7],h=s[2],f=s[5],g=s[8];return r[0]=i*w+a*C+l*h,r[3]=i*T+a*x+l*f,r[6]=i*E+a*p+l*g,r[1]=c*w+u*C+d*h,r[4]=c*T+u*x+d*f,r[7]=c*E+u*p+d*g,r[2]=m*w+y*C+b*h,r[5]=m*T+y*x+b*f,r[8]=m*E+y*p+b*g,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],i=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*i*u-t*a*c-n*r*u+n*a*l+s*r*c-s*i*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],i=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=u*i-a*c,m=a*l-u*r,y=c*r-i*l,b=t*d+n*m+s*y;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);let w=1/b;return e[0]=d*w,e[1]=(s*c-u*n)*w,e[2]=(a*n-s*i)*w,e[3]=m*w,e[4]=(u*t-s*l)*w,e[5]=(s*r-a*t)*w,e[6]=y*w,e[7]=(n*l-c*t)*w,e[8]=(i*t-n*r)*w,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,i,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*i+c*a)+i+e,-s*c,s*l,-s*(-c*i+l*a)+a+t,0,0,1),this}scale(e,t){return cn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ga.makeScale(e,t)),this}rotate(e){return cn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ga.makeRotation(-e)),this}translate(e,t){return cn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ga.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ga=new pe,_c=new pe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bc=new pe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function od(){let o={enabled:!0,workingColorSpace:gt,spaces:{},convert:function(s,r,i){return this.enabled===!1||r===i||!r||!i||(this.spaces[r].transfer===xr&&(s.r=ei(s.r),s.g=ei(s.g),s.b=ei(s.b)),this.spaces[r].primaries!==this.spaces[i].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[i].fromXYZ)),this.spaces[i].transfer===xr&&(s.r=un(s.r),s.g=un(s.g),s.b=un(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Co?eo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,i){return s.copy(this.spaces[i].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return o.define({[gt]:{primaries:e,whitePoint:n,transfer:eo,toXYZ:_c,fromXYZ:bc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Be},outputColorSpaceConfig:{drawingBufferColorSpace:Be}},[Be]:{primaries:e,whitePoint:n,transfer:xr,toXYZ:_c,fromXYZ:bc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Be}}}),o}var it=od();function ei(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function un(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}var Zi,wr=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Zi===void 0&&(Zi=vr("canvas")),Zi.width=e.width,Zi.height=e.height;let s=Zi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Zi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=vr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let i=0;i<r.length;i++)r[i]=ei(r[i]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ei(t[n]/255)*255):t[n]=ei(t[n]);return{data:t,width:e.width,height:e.height}}else return Ae("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ld=0,Mr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ld++}),this.uuid=Lt(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let i=0,a=s.length;i<a;i++)s[i].isDataTexture?r.push(ya(s[i].image)):r.push(ya(s[i]))}else r=ya(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function ya(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?wr.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(Ae("Texture: Unable to serialize Texture."),{})}var cd=0,xa=new F,It=class o extends _i{constructor(e=o.DEFAULT_IMAGE,t=o.DEFAULT_MAPPING,n=Ii,s=Ii,r=An,i=As,a=Eo,l=To,c=o.DEFAULT_ANISOTROPY,u=Co){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cd++}),this.uuid=Lt(),this.name="",this.source=new Mr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=i,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ne(0,0),this.repeat=new ne(1,1),this.center=new ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(xa).x}get height(){return this.source.getSize(xa).y}get depth(){return this.source.getSize(xa).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ae(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ae(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==wo)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Li:e.x=e.x-Math.floor(e.x);break;case Ii:e.x=e.x<0?0:1;break;case Zn:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Li:e.y=e.y-Math.floor(e.y);break;case Ii:e.y=e.y<0?0:1;break;case Zn:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};It.DEFAULT_IMAGE=null;It.DEFAULT_MAPPING=wo;It.DEFAULT_ANISOTROPY=1;var Mt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*s+i[12]*r,this.y=i[1]*t+i[5]*n+i[9]*s+i[13]*r,this.z=i[2]*t+i[6]*n+i[10]*s+i[14]*r,this.w=i[3]*t+i[7]*n+i[11]*s+i[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],d=l[8],m=l[1],y=l[5],b=l[9],w=l[2],T=l[6],E=l[10];if(Math.abs(u-m)<.01&&Math.abs(d-w)<.01&&Math.abs(b-T)<.01){if(Math.abs(u+m)<.1&&Math.abs(d+w)<.1&&Math.abs(b+T)<.1&&Math.abs(c+y+E-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(c+1)/2,p=(y+1)/2,h=(E+1)/2,f=(u+m)/4,g=(d+w)/4,_=(b+T)/4;return x>p&&x>h?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=f/n,r=g/n):p>h?p<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(p),n=f/s,r=_/s):h<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(h),n=g/r,s=_/r),this.set(n,s,r,t),this}let C=Math.sqrt((T-b)*(T-b)+(d-w)*(d-w)+(m-u)*(m-u));return Math.abs(C)<.001&&(C=1),this.x=(T-b)/C,this.y=(d-w)/C,this.z=(m-u)/C,this.w=Math.acos((c+y+E-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ge(this.x,e.x,t.x),this.y=ge(this.y,e.y,t.y),this.z=ge(this.z,e.z,t.z),this.w=ge(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ge(this.x,e,t),this.y=ge(this.y,e,t),this.z=ge(this.z,e,t),this.w=ge(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ge(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var _e=class o{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,i,a,l,c,u,d,m,y,b,w,T){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,i,a,l,c,u,d,m,y,b,w,T)}set(e,t,n,s,r,i,a,l,c,u,d,m,y,b,w,T){let E=this.elements;return E[0]=e,E[4]=t,E[8]=n,E[12]=s,E[1]=r,E[5]=i,E[9]=a,E[13]=l,E[2]=c,E[6]=u,E[10]=d,E[14]=m,E[3]=y,E[7]=b,E[11]=w,E[15]=T,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new o().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Ki.setFromMatrixColumn(e,0).length(),r=1/Ki.setFromMatrixColumn(e,1).length(),i=1/Ki.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*i,t[9]=n[9]*i,t[10]=n[10]*i,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,i=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let m=i*u,y=i*d,b=a*u,w=a*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=y+b*c,t[5]=m-w*c,t[9]=-a*l,t[2]=w-m*c,t[6]=b+y*c,t[10]=i*l}else if(e.order==="YXZ"){let m=l*u,y=l*d,b=c*u,w=c*d;t[0]=m+w*a,t[4]=b*a-y,t[8]=i*c,t[1]=i*d,t[5]=i*u,t[9]=-a,t[2]=y*a-b,t[6]=w+m*a,t[10]=i*l}else if(e.order==="ZXY"){let m=l*u,y=l*d,b=c*u,w=c*d;t[0]=m-w*a,t[4]=-i*d,t[8]=b+y*a,t[1]=y+b*a,t[5]=i*u,t[9]=w-m*a,t[2]=-i*c,t[6]=a,t[10]=i*l}else if(e.order==="ZYX"){let m=i*u,y=i*d,b=a*u,w=a*d;t[0]=l*u,t[4]=b*c-y,t[8]=m*c+w,t[1]=l*d,t[5]=w*c+m,t[9]=y*c-b,t[2]=-c,t[6]=a*l,t[10]=i*l}else if(e.order==="YZX"){let m=i*l,y=i*c,b=a*l,w=a*c;t[0]=l*u,t[4]=w-m*d,t[8]=b*d+y,t[1]=d,t[5]=i*u,t[9]=-a*u,t[2]=-c*u,t[6]=y*d+b,t[10]=m-w*d}else if(e.order==="XZY"){let m=i*l,y=i*c,b=a*l,w=a*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=m*d+w,t[5]=i*u,t[9]=y*d-b,t[2]=b*d-y,t[6]=a*u,t[10]=w*d+m}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ud,e,hd)}lookAt(e,t,n){let s=this.elements;return pt.subVectors(e,t),pt.lengthSq()===0&&(pt.z=1),pt.normalize(),hi.crossVectors(n,pt),hi.lengthSq()===0&&(Math.abs(n.z)===1?pt.x+=1e-4:pt.z+=1e-4,pt.normalize(),hi.crossVectors(n,pt)),hi.normalize(),Ws.crossVectors(pt,hi),s[0]=hi.x,s[4]=Ws.x,s[8]=pt.x,s[1]=hi.y,s[5]=Ws.y,s[9]=pt.y,s[2]=hi.z,s[6]=Ws.z,s[10]=pt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,i=n[0],a=n[4],l=n[8],c=n[12],u=n[1],d=n[5],m=n[9],y=n[13],b=n[2],w=n[6],T=n[10],E=n[14],C=n[3],x=n[7],p=n[11],h=n[15],f=s[0],g=s[4],_=s[8],v=s[12],A=s[1],R=s[5],k=s[9],P=s[13],I=s[2],L=s[6],O=s[10],X=s[14],V=s[3],M=s[7],S=s[11],D=s[15];return r[0]=i*f+a*A+l*I+c*V,r[4]=i*g+a*R+l*L+c*M,r[8]=i*_+a*k+l*O+c*S,r[12]=i*v+a*P+l*X+c*D,r[1]=u*f+d*A+m*I+y*V,r[5]=u*g+d*R+m*L+y*M,r[9]=u*_+d*k+m*O+y*S,r[13]=u*v+d*P+m*X+y*D,r[2]=b*f+w*A+T*I+E*V,r[6]=b*g+w*R+T*L+E*M,r[10]=b*_+w*k+T*O+E*S,r[14]=b*v+w*P+T*X+E*D,r[3]=C*f+x*A+p*I+h*V,r[7]=C*g+x*R+p*L+h*M,r[11]=C*_+x*k+p*O+h*S,r[15]=C*v+x*P+p*X+h*D,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],i=e[1],a=e[5],l=e[9],c=e[13],u=e[2],d=e[6],m=e[10],y=e[14],b=e[3],w=e[7],T=e[11],E=e[15],C=l*y-c*m,x=a*y-c*d,p=a*m-l*d,h=i*y-c*u,f=i*m-l*u,g=i*d-a*u;return t*(w*C-T*x+E*p)-n*(b*C-T*h+E*f)+s*(b*x-w*h+E*g)-r*(b*p-w*f+T*g)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],i=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(i*u-a*c)-n*(r*u-a*l)+s*(r*c-i*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],i=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=e[9],m=e[10],y=e[11],b=e[12],w=e[13],T=e[14],E=e[15],C=t*a-n*i,x=t*l-s*i,p=t*c-r*i,h=n*l-s*a,f=n*c-r*a,g=s*c-r*l,_=u*w-d*b,v=u*T-m*b,A=u*E-y*b,R=d*T-m*w,k=d*E-y*w,P=m*E-y*T,I=C*P-x*k+p*R+h*A-f*v+g*_;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/I;return e[0]=(a*P-l*k+c*R)*L,e[1]=(s*k-n*P-r*R)*L,e[2]=(w*g-T*f+E*h)*L,e[3]=(m*f-d*g-y*h)*L,e[4]=(l*A-i*P-c*v)*L,e[5]=(t*P-s*A+r*v)*L,e[6]=(T*p-b*g-E*x)*L,e[7]=(u*g-m*p+y*x)*L,e[8]=(i*k-a*A+c*_)*L,e[9]=(n*A-t*k-r*_)*L,e[10]=(b*f-w*p+E*C)*L,e[11]=(d*p-u*f-y*C)*L,e[12]=(a*v-i*R-l*_)*L,e[13]=(t*R-n*v+s*_)*L,e[14]=(w*x-b*h-T*C)*L,e[15]=(u*h-d*x+m*C)*L,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,i=e.x,a=e.y,l=e.z,c=r*i,u=r*a;return this.set(c*i+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*i,0,c*l-s*a,u*l+s*i,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,i){return this.set(1,n,r,0,e,1,i,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,i=t._y,a=t._z,l=t._w,c=r+r,u=i+i,d=a+a,m=r*c,y=r*u,b=r*d,w=i*u,T=i*d,E=a*d,C=l*c,x=l*u,p=l*d,h=n.x,f=n.y,g=n.z;return s[0]=(1-(w+E))*h,s[1]=(y+p)*h,s[2]=(b-x)*h,s[3]=0,s[4]=(y-p)*f,s[5]=(1-(m+E))*f,s[6]=(T+C)*f,s[7]=0,s[8]=(b+x)*g,s[9]=(T-C)*g,s[10]=(1-(m+w))*g,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let i=Ki.set(s[0],s[1],s[2]).length(),a=Ki.set(s[4],s[5],s[6]).length(),l=Ki.set(s[8],s[9],s[10]).length();r<0&&(i=-i),Rt.copy(this);let c=1/i,u=1/a,d=1/l;return Rt.elements[0]*=c,Rt.elements[1]*=c,Rt.elements[2]*=c,Rt.elements[4]*=u,Rt.elements[5]*=u,Rt.elements[6]*=u,Rt.elements[8]*=d,Rt.elements[9]*=d,Rt.elements[10]*=d,t.setFromRotationMatrix(Rt),n.x=i,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,i,a=xi,l=!1){let c=this.elements,u=2*r/(t-e),d=2*r/(n-s),m=(t+e)/(t-e),y=(n+s)/(n-s),b,w;if(l)b=r/(i-r),w=i*r/(i-r);else if(a===xi)b=-(i+r)/(i-r),w=-2*i*r/(i-r);else if(a===Kn)b=-i/(i-r),w=-i*r/(i-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=m,c[12]=0,c[1]=0,c[5]=d,c[9]=y,c[13]=0,c[2]=0,c[6]=0,c[10]=b,c[14]=w,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,i,a=xi,l=!1){let c=this.elements,u=2/(t-e),d=2/(n-s),m=-(t+e)/(t-e),y=-(n+s)/(n-s),b,w;if(l)b=1/(i-r),w=i/(i-r);else if(a===xi)b=-2/(i-r),w=-(i+r)/(i-r);else if(a===Kn)b=-1/(i-r),w=-r/(i-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=m,c[1]=0,c[5]=d,c[9]=0,c[13]=y,c[2]=0,c[6]=0,c[10]=b,c[14]=w,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ki=new F,Rt=new _e,ud=new F(0,0,0),hd=new F(1,1,1),hi=new F,Ws=new F,pt=new F,vc=new _e,wc=new Je,Ot=class o{constructor(e=0,t=0,n=0,s=o.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],i=s[4],a=s[8],l=s[1],c=s[5],u=s[9],d=s[2],m=s[6],y=s[10];switch(t){case"XYZ":this._y=Math.asin(ge(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,y),this._z=Math.atan2(-i,r)):(this._x=Math.atan2(m,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ge(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,y),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ge(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-d,y),this._z=Math.atan2(-i,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ge(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(m,y),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-i,c));break;case"YZX":this._z=Math.asin(ge(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,y));break;case"XZY":this._z=Math.asin(-ge(i,-1,1)),Math.abs(i)<.9999999?(this._x=Math.atan2(m,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,y),this._y=0);break;default:Ae("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return vc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(vc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return wc.setFromEuler(this),this.setFromQuaternion(wc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ot.DEFAULT_ORDER="XYZ";var Sr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},dd=0,Mc=new F,Ji=new Je,$t=new _e,Xs=new F,Fn=new F,fd=new F,pd=new Je,Sc=new F(1,0,0),Ac=new F(0,1,0),Tc=new F(0,0,1),Ec={type:"added"},md={type:"removed"},Qi={type:"childadded",child:null},_a={type:"childremoved",child:null},He=class o extends _i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dd++}),this.uuid=Lt(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=o.DEFAULT_UP.clone();let e=new F,t=new Ot,n=new Je,s=new F(1,1,1);function r(){n.setFromEuler(t,!1)}function i(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(i),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new _e},normalMatrix:{value:new pe}}),this.matrix=new _e,this.matrixWorld=new _e,this.matrixAutoUpdate=o.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=o.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Sr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ji.setFromAxisAngle(e,t),this.quaternion.multiply(Ji),this}rotateOnWorldAxis(e,t){return Ji.setFromAxisAngle(e,t),this.quaternion.premultiply(Ji),this}rotateX(e){return this.rotateOnAxis(Sc,e)}rotateY(e){return this.rotateOnAxis(Ac,e)}rotateZ(e){return this.rotateOnAxis(Tc,e)}translateOnAxis(e,t){return Mc.copy(e).applyQuaternion(this.quaternion),this.position.add(Mc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Sc,e)}translateY(e){return this.translateOnAxis(Ac,e)}translateZ(e){return this.translateOnAxis(Tc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4($t.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Xs.copy(e):Xs.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Fn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$t.lookAt(Fn,Xs,this.up):$t.lookAt(Xs,Fn,this.up),this.quaternion.setFromRotationMatrix($t),s&&($t.extractRotation(s.matrixWorld),Ji.setFromRotationMatrix($t),this.quaternion.premultiply(Ji.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ne("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ec),Qi.child=e,this.dispatchEvent(Qi),Qi.child=null):Ne("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(md),_a.child=e,this.dispatchEvent(_a),_a.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),$t.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),$t.multiply(e.parent.matrixWorld)),e.applyMatrix4($t),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ec),Qi.child=e,this.dispatchEvent(Qi),Qi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let i=this.children[n].getObjectByProperty(e,t);if(i!==void 0)return i}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,i=s.length;r<i;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fn,e,fd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fn,pd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=i(e.geometries),l=i(e.materials),c=i(e.textures),u=i(e.images),d=i(e.shapes),m=i(e.skeletons),y=i(e.animations),b=i(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),m.length>0&&(n.skeletons=m),y.length>0&&(n.animations=y),b.length>0&&(n.nodes=b)}return n.object=s,n;function i(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};He.DEFAULT_UP=new F(0,1,0);He.DEFAULT_MATRIX_AUTO_UPDATE=!0;He.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ti=class extends He{constructor(){super(),this.isGroup=!0,this.type="Group"}};var Mu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},di={h:0,s:0,l:0},qs={h:0,s:0,l:0};function ba(o,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?o+(e-o)*6*t:t<1/2?e:t<2/3?o+(e-o)*6*(2/3-t):o}var de=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Be){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=it.workingColorSpace){return this.r=e,this.g=t,this.b=n,it.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=it.workingColorSpace){if(e=No(e,1),t=ge(t,0,1),n=ge(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=ba(i,r,e+1/3),this.g=ba(i,r,e),this.b=ba(i,r,e-1/3)}return it.colorSpaceToWorking(this,s),this}setStyle(e,t=Be){function n(r){r!==void 0&&parseFloat(r)<1&&Ae("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,i=s[1],a=s[2];switch(i){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ae("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],i=r.length;if(i===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(r,16),t);Ae("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Be){let n=Mu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ae("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ei(e.r),this.g=ei(e.g),this.b=ei(e.b),this}copyLinearToSRGB(e){return this.r=un(e.r),this.g=un(e.g),this.b=un(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Be){return it.workingToColorSpace(Ke.copy(this),e),Math.round(ge(Ke.r*255,0,255))*65536+Math.round(ge(Ke.g*255,0,255))*256+Math.round(ge(Ke.b*255,0,255))}getHexString(e=Be){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.workingToColorSpace(Ke.copy(this),t);let n=Ke.r,s=Ke.g,r=Ke.b,i=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+i)/2;if(a===i)l=0,c=0;else{let d=i-a;switch(c=u<=.5?d/(i+a):d/(2-i-a),i){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=it.workingColorSpace){return it.workingToColorSpace(Ke.copy(this),t),e.r=Ke.r,e.g=Ke.g,e.b=Ke.b,e}getStyle(e=Be){it.workingToColorSpace(Ke.copy(this),e);let t=Ke.r,n=Ke.g,s=Ke.b;return e!==Be?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(di),this.setHSL(di.h+e,di.s+t,di.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(di),e.getHSL(qs);let n=jn(di.h,qs.h,t),s=jn(di.s,qs.s,t),r=jn(di.l,qs.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ke=new de;de.NAMES=Mu;var Pt=new F,Yt=new F,va=new F,Zt=new F,en=new F,tn=new F,Rc=new F,wa=new F,Ma=new F,Sa=new F,Aa=new Mt,Ta=new Mt,Ea=new Mt,yi=class o{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Pt.subVectors(e,t),s.cross(Pt);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Pt.subVectors(s,t),Yt.subVectors(n,t),va.subVectors(e,t);let i=Pt.dot(Pt),a=Pt.dot(Yt),l=Pt.dot(va),c=Yt.dot(Yt),u=Yt.dot(va),d=i*c-a*a;if(d===0)return r.set(0,0,0),null;let m=1/d,y=(c*l-a*u)*m,b=(i*u-a*l)*m;return r.set(1-y-b,b,y)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Zt)===null?!1:Zt.x>=0&&Zt.y>=0&&Zt.x+Zt.y<=1}static getInterpolation(e,t,n,s,r,i,a,l){return this.getBarycoord(e,t,n,s,Zt)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Zt.x),l.addScaledVector(i,Zt.y),l.addScaledVector(a,Zt.z),l)}static getInterpolatedAttribute(e,t,n,s,r,i){return Aa.setScalar(0),Ta.setScalar(0),Ea.setScalar(0),Aa.fromBufferAttribute(e,t),Ta.fromBufferAttribute(e,n),Ea.fromBufferAttribute(e,s),i.setScalar(0),i.addScaledVector(Aa,r.x),i.addScaledVector(Ta,r.y),i.addScaledVector(Ea,r.z),i}static isFrontFacing(e,t,n,s){return Pt.subVectors(n,t),Yt.subVectors(e,t),Pt.cross(Yt).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Pt.subVectors(this.c,this.b),Yt.subVectors(this.a,this.b),Pt.cross(Yt).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return o.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return o.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return o.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return o.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return o.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,i,a;en.subVectors(s,n),tn.subVectors(r,n),wa.subVectors(e,n);let l=en.dot(wa),c=tn.dot(wa);if(l<=0&&c<=0)return t.copy(n);Ma.subVectors(e,s);let u=en.dot(Ma),d=tn.dot(Ma);if(u>=0&&d<=u)return t.copy(s);let m=l*d-u*c;if(m<=0&&l>=0&&u<=0&&l-u>0)return i=l/(l-u),t.copy(n).addScaledVector(en,i);Sa.subVectors(e,r);let y=en.dot(Sa),b=tn.dot(Sa);if(b>=0&&y<=b)return t.copy(r);let w=y*c-l*b;if(w<=0&&c>=0&&b<=0)return a=c/(c-b),t.copy(n).addScaledVector(tn,a);let T=u*b-y*d;if(T<=0&&d-u>=0&&y-b>=0)return Rc.subVectors(r,s),a=(d-u)/(d-u+(y-b)),t.copy(s).addScaledVector(Rc,a);let E=1/(T+w+m);return i=w*E,a=m*E,t.copy(n).addScaledVector(en,i).addScaledVector(tn,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},nt=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ct.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ct.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ct.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let i=0,a=r.count;i<a;i++)e.isMesh===!0?e.getVertexPosition(i,Ct):Ct.fromBufferAttribute(r,i),Ct.applyMatrix4(e.matrixWorld),this.expandByPoint(Ct);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),js.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),js.copy(n.boundingBox)),js.applyMatrix4(e.matrixWorld),this.union(js)}let s=e.children;for(let r=0,i=s.length;r<i;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ct),Ct.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Un),$s.subVectors(this.max,Un),nn.subVectors(e.a,Un),sn.subVectors(e.b,Un),rn.subVectors(e.c,Un),fi.subVectors(sn,nn),pi.subVectors(rn,sn),Ei.subVectors(nn,rn);let t=[0,-fi.z,fi.y,0,-pi.z,pi.y,0,-Ei.z,Ei.y,fi.z,0,-fi.x,pi.z,0,-pi.x,Ei.z,0,-Ei.x,-fi.y,fi.x,0,-pi.y,pi.x,0,-Ei.y,Ei.x,0];return!Ra(t,nn,sn,rn,$s)||(t=[1,0,0,0,1,0,0,0,1],!Ra(t,nn,sn,rn,$s))?!1:(Ys.crossVectors(fi,pi),t=[Ys.x,Ys.y,Ys.z],Ra(t,nn,sn,rn,$s))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ct).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ct).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Kt[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Kt[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Kt[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Kt[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Kt[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Kt[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Kt[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Kt[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Kt),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Kt=[new F,new F,new F,new F,new F,new F,new F,new F],Ct=new F,js=new nt,nn=new F,sn=new F,rn=new F,fi=new F,pi=new F,Ei=new F,Un=new F,$s=new F,Ys=new F,Ri=new F;function Ra(o,e,t,n,s){for(let r=0,i=o.length-3;r<=i;r+=3){Ri.fromArray(o,r);let a=s.x*Math.abs(Ri.x)+s.y*Math.abs(Ri.y)+s.z*Math.abs(Ri.z),l=e.dot(Ri),c=t.dot(Ri),u=n.dot(Ri);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Ge=new F,Zs=new ne,gd=0,We=class extends _i{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:gd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Io,this.updateRanges=[],this.gpuType=Wr,this.version=0,this._normalizationScale=e!==void 0?Xr(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Zs.fromBufferAttribute(this,t),Zs.applyMatrix3(e),this.setXY(t,Zs.x,Zs.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ge.fromBufferAttribute(this,t),Ge.applyMatrix3(e),this.setXYZ(t,Ge.x,Ge.y,Ge.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ge.fromBufferAttribute(this,t),Ge.applyMatrix4(e),this.setXYZ(t,Ge.x,Ge.y,Ge.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ge.fromBufferAttribute(this,t),Ge.applyNormalMatrix(e),this.setXYZ(t,Ge.x,Ge.y,Ge.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ge.fromBufferAttribute(this,t),Ge.transformDirection(e),this.setXYZ(t,Ge.x,Ge.y,Ge.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Lo(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Do(e,this.array)}};var Ar=class extends We{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Tr=class extends We{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var we=class extends We{constructor(e,t,n){super(new Float32Array(e),t,n)}},yd=new nt,On=new F,Pa=new F,ht=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):yd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,i=e.length;r<i;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;On.subVectors(e,this.center);let t=On.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(On,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Pa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(On.copy(e.center).add(Pa)),this.expandByPoint(On.copy(e.center).sub(Pa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},xd=0,wt=new _e,Ca=new He,an=new F,mt=new nt,Bn=new nt,je=new F,De=class o extends _i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xd++}),this.uuid=Lt(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Gh(e)?Tr:Ar)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new pe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return wt.makeRotationFromQuaternion(e),this.applyMatrix4(wt),this}rotateX(e){return wt.makeRotationX(e),this.applyMatrix4(wt),this}rotateY(e){return wt.makeRotationY(e),this.applyMatrix4(wt),this}rotateZ(e){return wt.makeRotationZ(e),this.applyMatrix4(wt),this}translate(e,t,n){return wt.makeTranslation(e,t,n),this.applyMatrix4(wt),this}scale(e,t,n){return wt.makeScale(e,t,n),this.applyMatrix4(wt),this}lookAt(e){return Ca.lookAt(e),Ca.updateMatrix(),this.applyMatrix4(Ca.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(an).negate(),this.translate(an.x,an.y,an.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let i=e[s];n.push(i.x,i.y,i.z||0)}this.setAttribute("position",new we(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ae("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new nt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ne("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];mt.setFromBufferAttribute(r),this.morphTargetsRelative?(je.addVectors(this.boundingBox.min,mt.min),this.boundingBox.expandByPoint(je),je.addVectors(this.boundingBox.max,mt.max),this.boundingBox.expandByPoint(je)):(this.boundingBox.expandByPoint(mt.min),this.boundingBox.expandByPoint(mt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ne('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ht);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ne("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(mt.setFromBufferAttribute(e),t)for(let r=0,i=t.length;r<i;r++){let a=t[r];Bn.setFromBufferAttribute(a),this.morphTargetsRelative?(je.addVectors(mt.min,Bn.min),mt.expandByPoint(je),je.addVectors(mt.max,Bn.max),mt.expandByPoint(je)):(mt.expandByPoint(Bn.min),mt.expandByPoint(Bn.max))}mt.getCenter(n);let s=0;for(let r=0,i=e.count;r<i;r++)je.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(je));if(t)for(let r=0,i=t.length;r<i;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)je.fromBufferAttribute(a,c),l&&(an.fromBufferAttribute(e,c),je.add(an)),s=Math.max(s,n.distanceToSquared(je))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ne('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ne("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,i=this.getAttribute("tangent");(i===void 0||i.count!==n.count)&&(i=new We(new Float32Array(4*n.count),4),this.setAttribute("tangent",i));let a=[],l=[],c=new Uint8Array(n.count);for(let v=0;v<n.count;v++)a[v]=new F,l[v]=new F;let u=new F,d=new F,m=new F,y=new ne,b=new ne,w=new ne,T=new F,E=new F;function C(v,A,R){c[v]=c[A]=c[R]=1,u.fromBufferAttribute(n,v),d.fromBufferAttribute(n,A),m.fromBufferAttribute(n,R),y.fromBufferAttribute(r,v),b.fromBufferAttribute(r,A),w.fromBufferAttribute(r,R),d.sub(u),m.sub(u),b.sub(y),w.sub(y);let k=1/(b.x*w.y-w.x*b.y);isFinite(k)&&(T.copy(d).multiplyScalar(w.y).addScaledVector(m,-b.y).multiplyScalar(k),E.copy(m).multiplyScalar(b.x).addScaledVector(d,-w.x).multiplyScalar(k),a[v].add(T),a[A].add(T),a[R].add(T),l[v].add(E),l[A].add(E),l[R].add(E))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let v=0,A=x.length;v<A;++v){let R=x[v],k=R.start,P=R.count;for(let I=k,L=k+P;I<L;I+=3)C(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let p=new F,h=new F,f=new F,g=new F;function _(v){f.fromBufferAttribute(s,v),g.copy(f);let A=a[v];p.copy(A),p.sub(f.multiplyScalar(f.dot(A))).normalize(),h.crossVectors(g,A);let k=h.dot(l[v])<0?-1:1;i.setXYZW(v,p.x,p.y,p.z,k)}for(let v=0,A=n.count;v<A;++v)c[v]&&_(v);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new We(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let m=0,y=n.count;m<y;m++)n.setXYZ(m,0,0,0);let s=new F,r=new F,i=new F,a=new F,l=new F,c=new F,u=new F,d=new F;if(e)for(let m=0,y=e.count;m<y;m+=3){let b=e.getX(m+0),w=e.getX(m+1),T=e.getX(m+2);s.fromBufferAttribute(t,b),r.fromBufferAttribute(t,w),i.fromBufferAttribute(t,T),u.subVectors(i,r),d.subVectors(s,r),u.cross(d),a.fromBufferAttribute(n,b),l.fromBufferAttribute(n,w),c.fromBufferAttribute(n,T),a.add(u),l.add(u),c.add(u),n.setXYZ(b,a.x,a.y,a.z),n.setXYZ(w,l.x,l.y,l.z),n.setXYZ(T,c.x,c.y,c.z)}else for(let m=0,y=t.count;m<y;m+=3)s.fromBufferAttribute(t,m+0),r.fromBufferAttribute(t,m+1),i.fromBufferAttribute(t,m+2),u.subVectors(i,r),d.subVectors(s,r),u.cross(d),n.setXYZ(m+0,u.x,u.y,u.z),n.setXYZ(m+1,u.x,u.y,u.z),n.setXYZ(m+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)je.fromBufferAttribute(e,t),je.normalize(),e.setXYZ(t,je.x,je.y,je.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,d=a.normalized,m=new c.constructor(l.length*u),y=0,b=0;for(let w=0,T=l.length;w<T;w++){a.isInterleavedBufferAttribute?y=l[w]*a.data.stride+a.offset:y=l[w]*u;for(let E=0;E<u;E++)m[b++]=c[y++]}return new We(m,u,d)}if(this.index===null)return Ae("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new o,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,d=c.length;u<d;u++){let m=c[u],y=e(m,n);l.push(y)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let i=this.groups;for(let a=0,l=i.length;a<l;a++){let c=i[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,m=c.length;d<m;d++){let y=c[d];u.push(y.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let i=this.groups;i.length>0&&(e.data.groups=JSON.parse(JSON.stringify(i)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],d=r[c];for(let m=0,y=d.length;m<y;m++)u.push(d[m].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let i=e.groups;for(let c=0,u=i.length;c<u;c++){let d=i[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},pn=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Io,this.updateRanges=[],this.version=0,this.uuid=Lt()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Pc(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Pc(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Pc(o){return o.buffer._uuid===void 0&&(o.buffer._uuid=Lt()),o.byteOffset===0&&o.byteLength===o.buffer.byteLength?o.buffer._uuid:o.buffer._uuid+":"+o.byteOffset+":"+o.byteLength}var tt=new F,mn=class o{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Xr(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)tt.fromBufferAttribute(this,t),tt.applyMatrix4(e),this.setXYZ(t,tt.x,tt.y,tt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)tt.fromBufferAttribute(this,t),tt.applyNormalMatrix(e),this.setXYZ(t,tt.x,tt.y,tt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)tt.fromBufferAttribute(this,t),tt.transformDirection(e),this.setXYZ(t,tt.x,tt.y,tt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){to("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new We(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new o(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){to("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Lo(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Do(e,this.data.array)}},Ia=new F,_d=new F,bd=new pe,Ft=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Ia.subVectors(n,t).cross(_d.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Ia),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let i=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(i<0||i>1)?null:t.copy(e.start).addScaledVector(s,i)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||bd.getNormalMatrix(e),s=this.coplanarPoint(Ia).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},vd=0,st=class extends _i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vd++}),this.uuid=Lt(),this.name="",this.type="Material",this.blending=uu,this.side=Ss,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=du,this.blendDst=fu,this.blendEquation=hu,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new de(0,0,0),this.blendAlpha=0,this.depthFunc=br,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_r,this.stencilZFail=_r,this.stencilZPass=_r,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ae(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ae(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let i=[];for(let a in r){let l=r[a];delete l.metadata,i.push(l)}return i}if(t){let r=s(e.textures),i=s(e.images);r.length>0&&(n.textures=r),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new de().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Ft().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ne().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ne().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Jt=new F,Na=new F,Ks=new F,Js=new F,Fi=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Jt)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Jt.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Jt.copy(this.origin).addScaledVector(this.direction,t),Jt.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Na.copy(e).add(t).multiplyScalar(.5),Ks.copy(t).sub(e).normalize(),Js.copy(this.origin).sub(Na);let r=e.distanceTo(t)*.5,i=-this.direction.dot(Ks),a=Js.dot(this.direction),l=-Js.dot(Ks),c=Js.lengthSq(),u=Math.abs(1-i*i),d,m,y,b;if(u>0)if(d=i*l-a,m=i*a-l,b=r*u,d>=0)if(m>=-b)if(m<=b){let w=1/u;d*=w,m*=w,y=d*(d+i*m+2*a)+m*(i*d+m+2*l)+c}else m=r,d=Math.max(0,-(i*m+a)),y=-d*d+m*(m+2*l)+c;else m=-r,d=Math.max(0,-(i*m+a)),y=-d*d+m*(m+2*l)+c;else m<=-b?(d=Math.max(0,-(-i*r+a)),m=d>0?-r:Math.min(Math.max(-r,-l),r),y=-d*d+m*(m+2*l)+c):m<=b?(d=0,m=Math.min(Math.max(-r,-l),r),y=m*(m+2*l)+c):(d=Math.max(0,-(i*r+a)),m=d>0?r:Math.min(Math.max(-r,-l),r),y=-d*d+m*(m+2*l)+c);else m=i>0?-r:r,d=Math.max(0,-(i*m+a)),y=-d*d+m*(m+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Na).addScaledVector(Ks,m),y}intersectSphere(e,t){if(e.radius<0)return null;Jt.subVectors(e.center,this.origin);let n=Jt.dot(this.direction),s=Jt.dot(Jt)-n*n,r=e.radius*e.radius;if(s>r)return null;let i=Math.sqrt(r-s),a=n-i,l=n+i;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,i,a,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,m=this.origin;return c>=0?(n=(e.min.x-m.x)*c,s=(e.max.x-m.x)*c):(n=(e.max.x-m.x)*c,s=(e.min.x-m.x)*c),u>=0?(r=(e.min.y-m.y)*u,i=(e.max.y-m.y)*u):(r=(e.max.y-m.y)*u,i=(e.min.y-m.y)*u),n>i||r>s||((r>n||isNaN(n))&&(n=r),(i<s||isNaN(s))&&(s=i),d>=0?(a=(e.min.z-m.z)*d,l=(e.max.z-m.z)*d):(a=(e.max.z-m.z)*d,l=(e.min.z-m.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Jt)!==null}intersectTriangle(e,t,n,s,r){let i=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,d=e.x-i.x,m=e.y-i.y,y=e.z-i.z,b=t.x-i.x,w=t.y-i.y,T=t.z-i.z,E=n.x-i.x,C=n.y-i.y,x=n.z-i.z,p=Math.abs(l),h=Math.abs(c),f=Math.abs(u),g,_,v,A,R,k,P,I,L,O,X,V;if(p>=h&&p>=f?(v=l,k=d,L=b,V=E,l>=0?(g=c,_=u,A=m,R=y,P=w,I=T,O=C,X=x):(g=u,_=c,A=y,R=m,P=T,I=w,O=x,X=C)):h>=f?(v=c,k=m,L=w,V=C,c>=0?(g=u,_=l,A=y,R=d,P=T,I=b,O=x,X=E):(g=l,_=u,A=d,R=y,P=b,I=T,O=E,X=x)):(v=u,k=y,L=T,V=x,u>=0?(g=l,_=c,A=d,R=m,P=b,I=w,O=E,X=C):(g=c,_=l,A=m,R=d,P=w,I=b,O=C,X=E)),v===0)return null;let M=g/v,S=_/v,D=1/v,$=A-M*k,Z=R-S*k,oe=P-M*L,Q=I-S*L,le=O-M*V,q=X-S*V,U=le*Q-q*oe,ie=$*q-Z*le,G=oe*Z-Q*$;if(s){if(U<0||ie<0||G<0)return null}else if((U<0||ie<0||G<0)&&(U>0||ie>0||G>0))return null;let ee=U+ie+G;if(ee===0)return null;let W=D*(U*k+ie*L+G*V);return(ee>0?W<0:W>0)?null:this.at(W/ee,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Bt=class extends st{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new de(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ot,this.combine=Gr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Cc=new _e,Pi=new Fi,Qs=new ht,Ic=new F,er=new F,tr=new F,ir=new F,La=new F,nr=new F,Nc=new F,sr=new F,yt=class extends He{constructor(e=new De,t=new Bt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,i=s.length;r<i;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,i=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){nr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],d=r[l];u!==0&&(La.fromBufferAttribute(d,e),i?nr.addScaledVector(La,u):nr.addScaledVector(La.sub(t),u))}t.add(nr)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Qs.copy(n.boundingSphere),Qs.applyMatrix4(r),Pi.copy(e.ray).recast(e.near),!(Qs.containsPoint(Pi.origin)===!1&&(Pi.intersectSphere(Qs,Ic)===null||Pi.origin.distanceToSquared(Ic)>(e.far-e.near)**2))&&(Cc.copy(r).invert(),Pi.copy(e.ray).applyMatrix4(Cc),!(n.boundingBox!==null&&Pi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Pi)))}_computeIntersections(e,t,n){let s,r=this.geometry,i=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,m=r.groups,y=r.drawRange;if(a!==null)if(Array.isArray(i))for(let b=0,w=m.length;b<w;b++){let T=m[b],E=i[T.materialIndex],C=Math.max(T.start,y.start),x=Math.min(a.count,Math.min(T.start+T.count,y.start+y.count));for(let p=C,h=x;p<h;p+=3){let f=a.getX(p),g=a.getX(p+1),_=a.getX(p+2);s=rr(this,E,e,n,c,u,d,f,g,_),s&&(s.faceIndex=Math.floor(p/3),s.face.materialIndex=T.materialIndex,t.push(s))}}else{let b=Math.max(0,y.start),w=Math.min(a.count,y.start+y.count);for(let T=b,E=w;T<E;T+=3){let C=a.getX(T),x=a.getX(T+1),p=a.getX(T+2);s=rr(this,i,e,n,c,u,d,C,x,p),s&&(s.faceIndex=Math.floor(T/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(i))for(let b=0,w=m.length;b<w;b++){let T=m[b],E=i[T.materialIndex],C=Math.max(T.start,y.start),x=Math.min(l.count,Math.min(T.start+T.count,y.start+y.count));for(let p=C,h=x;p<h;p+=3){let f=p,g=p+1,_=p+2;s=rr(this,E,e,n,c,u,d,f,g,_),s&&(s.faceIndex=Math.floor(p/3),s.face.materialIndex=T.materialIndex,t.push(s))}}else{let b=Math.max(0,y.start),w=Math.min(l.count,y.start+y.count);for(let T=b,E=w;T<E;T+=3){let C=T,x=T+1,p=T+2;s=rr(this,i,e,n,c,u,d,C,x,p),s&&(s.faceIndex=Math.floor(T/3),t.push(s))}}}};function wd(o,e,t,n,s,r,i,a){let l;if(e.side===cu?l=n.intersectTriangle(i,r,s,!0,a):l=n.intersectTriangle(s,r,i,e.side===Ss,a),l===null)return null;sr.copy(a),sr.applyMatrix4(o.matrixWorld);let c=t.ray.origin.distanceTo(sr);return c<t.near||c>t.far?null:{distance:c,point:sr.clone(),object:o}}function rr(o,e,t,n,s,r,i,a,l,c){o.getVertexPosition(a,er),o.getVertexPosition(l,tr),o.getVertexPosition(c,ir);let u=wd(o,e,t,n,er,tr,ir,Nc);if(u){let d=new F;yi.getBarycoord(Nc,er,tr,ir,d),s&&(u.uv=yi.getInterpolatedAttribute(s,a,l,c,d,new ne)),r&&(u.uv1=yi.getInterpolatedAttribute(r,a,l,c,d,new ne)),i&&(u.normal=yi.getInterpolatedAttribute(i,a,l,c,d,new F),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let m={a,b:l,c,normal:new F,materialIndex:0};yi.getNormal(er,tr,ir,m.normal),u.face=m,u.barycoord=d}return u}var zn=new Mt,Lc=new Mt,Dc=new Mt,Md=new Mt,kc=new _e,ar=new F,Da=new ht,Fc=new _e,ka=new Fi,Jn=class extends yt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ya,this.bindMatrix=new _e,this.bindMatrixInverse=new _e,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new nt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ar),this.boundingBox.expandByPoint(ar)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ht),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,ar),this.boundingSphere.expandByPoint(ar)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Da.copy(this.boundingSphere),Da.applyMatrix4(s),e.ray.intersectsSphere(Da)!==!1&&(Fc.copy(s).invert(),ka.copy(e.ray).applyMatrix4(Fc),!(this.boundingBox!==null&&ka.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,ka)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Mt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Ya?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===gu?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ae("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Lc.fromBufferAttribute(s.attributes.skinIndex,e),Dc.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(zn.copy(t),t.set(0,0,0,0)):(zn.set(t.x,t.y,t.z,1),t.set(0,0,0)),zn.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let i=Dc.getComponent(r);if(i!==0){let a=Lc.getComponent(r);kc.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Md.copy(zn).applyMatrix4(kc),i)}}return t.isVector4&&(t.w=zn.w),t.applyMatrix4(this.bindMatrixInverse)}},gn=class extends He{constructor(){super(),this.isBone=!0,this.type="Bone"}},Qn=class extends It{constructor(e=null,t=1,n=1,s,r,i,a,l,c=hn,u=hn,d,m){super(null,i,a,l,c,u,s,r,d,m),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Uc=new _e,Sd=new _e,es=class o{constructor(e=[],t=[]){this.uuid=Lt(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ae("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new _e)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new _e;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let a=e[r]?e[r].matrixWorld:Sd;Uc.multiplyMatrices(a,t[r]),Uc.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new o(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Qn(t,e,e,Eo,Wr);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],i=t[r];i===void 0&&(Ae("Skeleton: No bone found with UUID:",r),i=new gn),this.bones.push(i),this.boneInverses.push(new _e().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let i=t[s];e.bones.push(i.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},ii=class extends We{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},on=new _e,Oc=new _e,or=[],Bc=new nt,Ad=new _e,Vn=new yt,Hn=new ht,ts=class extends yt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ii(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Ad)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new nt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,on),Bc.copy(e.boundingBox).applyMatrix4(on),this.boundingBox.union(Bc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ht),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,on),Hn.copy(e.boundingSphere).applyMatrix4(on),this.boundingSphere.union(Hn)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,i=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[i+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Vn.geometry=this.geometry,Vn.material=this.material,Vn.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Hn.copy(this.boundingSphere),Hn.applyMatrix4(n),e.ray.intersectsSphere(Hn)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,on),Oc.multiplyMatrices(n,on),Vn.matrixWorld=Oc,Vn.raycast(e,or);for(let i=0,a=or.length;i<a;i++){let l=or[i];l.instanceId=r,l.object=this,t.push(l)}or.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ii(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Qn(new Float32Array(s*this.count),s,this.count,xu,Wr));let r=this.morphTexture.source.data.data,i=0;for(let c=0;c<n.length;c++)i+=n[c];let a=this.geometry.morphTargetsRelative?1:1-i,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ci=new ht,Td=new ne(.5,.5),lr=new F,Er=class{constructor(e=new Ft,t=new Ft,n=new Ft,s=new Ft,r=new Ft,i=new Ft){this.planes=[e,t,n,s,r,i]}set(e,t,n,s,r,i){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(i),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=xi,n=!1){let s=this.planes,r=e.elements,i=r[0],a=r[1],l=r[2],c=r[3],u=r[4],d=r[5],m=r[6],y=r[7],b=r[8],w=r[9],T=r[10],E=r[11],C=r[12],x=r[13],p=r[14],h=r[15];if(s[0].setComponents(c-i,y-u,E-b,h-C).normalize(),s[1].setComponents(c+i,y+u,E+b,h+C).normalize(),s[2].setComponents(c+a,y+d,E+w,h+x).normalize(),s[3].setComponents(c-a,y-d,E-w,h-x).normalize(),n)s[4].setComponents(l,m,T,p).normalize(),s[5].setComponents(c-l,y-m,E-T,h-p).normalize();else if(s[4].setComponents(c-l,y-m,E-T,h-p).normalize(),t===xi)s[5].setComponents(c+l,y+m,E+T,h+p).normalize();else if(t===Kn)s[5].setComponents(l,m,T,p).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ci.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ci.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ci)}intersectsSprite(e){Ci.center.set(0,0,0);let t=Td.distanceTo(e.center);return Ci.radius=.7071067811865476+t,Ci.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ci)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(lr.x=s.normal.x>0?e.max.x:e.min.x,lr.y=s.normal.y>0?e.max.y:e.min.y,lr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(lr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var zt=class extends st{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new de(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Rr=new F,Pr=new F,zc=new _e,Gn=new Fi,cr=new ht,Fa=new F,Vc=new F,Ui=class extends He{constructor(e=new De,t=new zt){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Rr.fromBufferAttribute(t,s-1),Pr.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Rr.distanceTo(Pr);e.setAttribute("lineDistance",new we(n,1))}else Ae("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,i=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),cr.copy(n.boundingSphere),cr.applyMatrix4(s),cr.radius+=r,e.ray.intersectsSphere(cr)===!1)return;zc.copy(s).invert(),Gn.copy(e.ray).applyMatrix4(zc);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,m=n.attributes.position;if(u!==null){let y=Math.max(0,i.start),b=Math.min(u.count,i.start+i.count);for(let w=y,T=b-1;w<T;w+=c){let E=u.getX(w),C=u.getX(w+1),x=ur(this,e,Gn,l,E,C,w);x&&t.push(x)}if(this.isLineLoop){let w=u.getX(b-1),T=u.getX(y),E=ur(this,e,Gn,l,w,T,b-1);E&&t.push(E)}}else{let y=Math.max(0,i.start),b=Math.min(m.count,i.start+i.count);for(let w=y,T=b-1;w<T;w+=c){let E=ur(this,e,Gn,l,w,w+1,w);E&&t.push(E)}if(this.isLineLoop){let w=ur(this,e,Gn,l,b-1,y,b-1);w&&t.push(w)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,i=s.length;r<i;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ur(o,e,t,n,s,r,i){let a=o.geometry.attributes.position;if(Rr.fromBufferAttribute(a,s),Pr.fromBufferAttribute(a,r),t.distanceSqToSegment(Rr,Pr,Fa,Vc)>n)return;Fa.applyMatrix4(o.matrixWorld);let c=e.ray.origin.distanceTo(Fa);if(!(c<e.near||c>e.far))return{distance:c,point:Vc.clone().applyMatrix4(o.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:o}}var Hc=new F,Gc=new F,bi=class extends Ui{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Hc.fromBufferAttribute(t,s),Gc.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Hc.distanceTo(Gc);e.setAttribute("lineDistance",new we(n,1))}else Ae("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},is=class extends Ui{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Nt=class extends st{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new de(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Wc=new _e,io=new Fi,hr=new ht,dr=new F,ni=class extends He{constructor(e=new De,t=new Nt){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,i=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),hr.copy(n.boundingSphere),hr.applyMatrix4(s),hr.radius+=r,e.ray.intersectsSphere(hr)===!1)return;Wc.copy(s).invert(),io.copy(e.ray).applyMatrix4(Wc);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){let m=Math.max(0,i.start),y=Math.min(c.count,i.start+i.count);for(let b=m,w=y;b<w;b++){let T=c.getX(b);dr.fromBufferAttribute(d,T),Xc(dr,T,l,s,e,t,this)}}else{let m=Math.max(0,i.start),y=Math.min(d.count,i.start+i.count);for(let b=m,w=y;b<w;b++)dr.fromBufferAttribute(d,b),Xc(dr,b,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,i=s.length;r<i;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Xc(o,e,t,n,s,r,i){let a=io.distanceSqToPoint(o);if(a<t){let l=new F;io.closestPointToPoint(o,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:i})}}var ns=class o extends De{constructor(e=1,t=1,n=1,s=1,r=1,i=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:i};let a=this;s=Math.floor(s),r=Math.floor(r),i=Math.floor(i);let l=[],c=[],u=[],d=[],m=0,y=0;b("z","y","x",-1,-1,n,t,e,i,r,0),b("z","y","x",1,-1,n,t,-e,i,r,1),b("x","z","y",1,1,e,n,t,s,i,2),b("x","z","y",1,-1,e,n,-t,s,i,3),b("x","y","z",1,-1,e,t,n,s,r,4),b("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new we(c,3)),this.setAttribute("normal",new we(u,3)),this.setAttribute("uv",new we(d,2));function b(w,T,E,C,x,p,h,f,g,_,v){let A=p/g,R=h/_,k=p/2,P=h/2,I=f/2,L=g+1,O=_+1,X=0,V=0,M=new F;for(let S=0;S<O;S++){let D=S*R-P;for(let $=0;$<L;$++){let Z=$*A-k;M[w]=Z*C,M[T]=D*x,M[E]=I,c.push(M.x,M.y,M.z),M[w]=0,M[T]=0,M[E]=f>0?1:-1,u.push(M.x,M.y,M.z),d.push($/g),d.push(1-S/_),X+=1}}for(let S=0;S<_;S++)for(let D=0;D<g;D++){let $=m+D+L*S,Z=m+D+L*(S+1),oe=m+(D+1)+L*(S+1),Q=m+(D+1)+L*S;l.push($,Z,Q),l.push(Z,oe,Q),V+=6}a.addGroup(y,V,v),y+=V,m+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new o(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var yn=class o extends De{constructor(e=1,t=1,n=1,s=32,r=1,i=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],m=[],y=[],b=0,w=[],T=n/2,E=0;C(),i===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(u),this.setAttribute("position",new we(d,3)),this.setAttribute("normal",new we(m,3)),this.setAttribute("uv",new we(y,2));function C(){let p=new F,h=new F,f=0,g=(t-e)/n;for(let _=0;_<=r;_++){let v=[],A=_/r,R=A*(t-e)+e;for(let k=0;k<=s;k++){let P=k/s,I=P*l+a,L=Math.sin(I),O=Math.cos(I);h.x=R*L,h.y=-A*n+T,h.z=R*O,d.push(h.x,h.y,h.z),p.set(L,g,O).normalize(),m.push(p.x,p.y,p.z),y.push(P,1-A),v.push(b++)}w.push(v)}for(let _=0;_<s;_++)for(let v=0;v<r;v++){let A=w[v][_],R=w[v+1][_],k=w[v+1][_+1],P=w[v][_+1];(e>0||v!==0)&&(u.push(A,R,P),f+=3),(t>0||v!==r-1)&&(u.push(R,k,P),f+=3)}c.addGroup(E,f,0),E+=f}function x(p){let h=b,f=new ne,g=new F,_=0,v=p===!0?e:t,A=p===!0?1:-1;for(let k=1;k<=s;k++)d.push(0,T*A,0),m.push(0,A,0),y.push(.5,.5),b++;let R=b;for(let k=0;k<=s;k++){let I=k/s*l+a,L=Math.cos(I),O=Math.sin(I);g.x=v*O,g.y=T*A,g.z=v*L,d.push(g.x,g.y,g.z),m.push(0,A,0),f.x=L*.5+.5,f.y=O*.5*A+.5,y.push(f.x,f.y),b++}for(let k=0;k<s;k++){let P=h+k,I=R+k;p===!0?u.push(I,I+1,P):u.push(I+1,I,P),_+=3}c.addGroup(E,_,p===!0?1:2),E+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new o(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ss=class o extends yn{constructor(e=1,t=1,n=32,s=1,r=!1,i=0,a=Math.PI*2){super(0,e,t,n,s,r,i,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:i,thetaLength:a}}static fromJSON(e){return new o(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Cr=class o extends De{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],i=[];a(s),c(n),u(),this.setAttribute("position",new we(r,3)),this.setAttribute("normal",new we(r.slice(),3)),this.setAttribute("uv",new we(i,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(C){let x=new F,p=new F,h=new F;for(let f=0;f<t.length;f+=3)y(t[f+0],x),y(t[f+1],p),y(t[f+2],h),l(x,p,h,C)}function l(C,x,p,h){let f=h+1,g=[];for(let _=0;_<=f;_++){g[_]=[];let v=C.clone().lerp(p,_/f),A=x.clone().lerp(p,_/f),R=f-_;for(let k=0;k<=R;k++)k===0&&_===f?g[_][k]=v:g[_][k]=v.clone().lerp(A,k/R)}for(let _=0;_<f;_++)for(let v=0;v<2*(f-_)-1;v++){let A=Math.floor(v/2);v%2===0?(m(g[_][A+1]),m(g[_+1][A]),m(g[_][A])):(m(g[_][A+1]),m(g[_+1][A+1]),m(g[_+1][A]))}}function c(C){let x=new F;for(let p=0;p<r.length;p+=3)x.x=r[p+0],x.y=r[p+1],x.z=r[p+2],x.normalize().multiplyScalar(C),r[p+0]=x.x,r[p+1]=x.y,r[p+2]=x.z}function u(){let C=new F;for(let x=0;x<r.length;x+=3){C.x=r[x+0],C.y=r[x+1],C.z=r[x+2];let p=T(C)/2/Math.PI+.5,h=E(C)/Math.PI+.5;i.push(p,1-h)}b(),d()}function d(){for(let C=0;C<i.length;C+=6){let x=i[C+0],p=i[C+2],h=i[C+4],f=Math.max(x,p,h),g=Math.min(x,p,h);f>.9&&g<.1&&(x<.2&&(i[C+0]+=1),p<.2&&(i[C+2]+=1),h<.2&&(i[C+4]+=1))}}function m(C){r.push(C.x,C.y,C.z)}function y(C,x){let p=C*3;x.x=e[p+0],x.y=e[p+1],x.z=e[p+2]}function b(){let C=new F,x=new F,p=new F,h=new F,f=new ne,g=new ne,_=new ne;for(let v=0,A=0;v<r.length;v+=9,A+=6){C.set(r[v+0],r[v+1],r[v+2]),x.set(r[v+3],r[v+4],r[v+5]),p.set(r[v+6],r[v+7],r[v+8]),f.set(i[A+0],i[A+1]),g.set(i[A+2],i[A+3]),_.set(i[A+4],i[A+5]),h.copy(C).add(x).add(p).divideScalar(3);let R=T(h);w(f,A+0,C,R),w(g,A+2,x,R),w(_,A+4,p,R)}}function w(C,x,p,h){h<0&&C.x===1&&(i[x]=C.x-1),p.x===0&&p.z===0&&(i[x]=h/2/Math.PI+.5)}function T(C){return Math.atan2(C.z,-C.x)}function E(C){return Math.atan2(-C.y,Math.sqrt(C.x*C.x+C.z*C.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new o(e.vertices,e.indices,e.radius,e.detail)}};var xt=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ae("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let i=1;i<=e;i++)n=this.getPoint(i/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,i;t?i=t:i=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-i,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===i)return s/(r-1);let u=n[s],m=n[s+1]-u,y=(i-u)/m;return(s+y)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let i=this.getPoint(s),a=this.getPoint(r),l=t||(i.isVector2?new ne:new F);return l.copy(a).sub(i).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new F,s=[],r=[],i=[],a=new F,l=new _e;for(let y=0;y<=e;y++){let b=y/e;s[y]=this.getTangentAt(b,new F)}r[0]=new F,i[0]=new F;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),m=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),m<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),i[0].crossVectors(s[0],r[0]);for(let y=1;y<=e;y++){if(r[y]=r[y-1].clone(),i[y]=i[y-1].clone(),a.crossVectors(s[y-1],s[y]),a.length()>Number.EPSILON){a.normalize();let b=Math.acos(ge(s[y-1].dot(s[y]),-1,1));r[y].applyMatrix4(l.makeRotationAxis(a,b))}i[y].crossVectors(s[y],r[y])}if(t===!0){let y=Math.acos(ge(r[0].dot(r[e]),-1,1));y/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(y=-y);for(let b=1;b<=e;b++)r[b].applyMatrix4(l.makeRotationAxis(s[b],y*b)),i[b].crossVectors(s[b],r[b])}return{tangents:s,normals:r,binormals:i}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},xn=class extends xt{constructor(e=0,t=0,n=1,s=1,r=0,i=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=i,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ne){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(i?r=0:r=s),this.aClockwise===!0&&!i&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),m=l-this.aX,y=c-this.aY;l=m*u-y*d+this.aX,c=m*d+y*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ir=class extends xn{constructor(e,t,n,s,r,i){super(e,t,n,n,s,r,i),this.isArcCurve=!0,this.type="ArcCurve"}};function ko(){let o=0,e=0,t=0,n=0;function s(r,i,a,l){o=r,e=a,t=-3*r+3*i-2*a-l,n=2*r-2*i+a+l}return{initCatmullRom:function(r,i,a,l,c){s(i,a,c*(a-r),c*(l-i))},initNonuniformCatmullRom:function(r,i,a,l,c,u,d){let m=(i-r)/c-(a-r)/(c+u)+(a-i)/u,y=(a-i)/u-(l-i)/(u+d)+(l-a)/d;m*=u,y*=u,s(i,a,m,y)},calc:function(r){let i=r*r,a=i*r;return o+e*r+t*i+n*a}}}var qc=new F,jc=new F,Ua=new ko,Oa=new ko,Ba=new ko,Nr=class extends xt{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new F){let n=t,s=this.points,r=s.length,i=(r-(this.closed?0:1))*e,a=Math.floor(i),l=i-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(jc.subVectors(s[0],s[1]).add(s[0]),c=jc);let d=s[a%r],m=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(qc.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=qc),this.curveType==="centripetal"||this.curveType==="chordal"){let y=this.curveType==="chordal"?.5:.25,b=Math.pow(c.distanceToSquared(d),y),w=Math.pow(d.distanceToSquared(m),y),T=Math.pow(m.distanceToSquared(u),y);w<1e-4&&(w=1),b<1e-4&&(b=w),T<1e-4&&(T=w),Ua.initNonuniformCatmullRom(c.x,d.x,m.x,u.x,b,w,T),Oa.initNonuniformCatmullRom(c.y,d.y,m.y,u.y,b,w,T),Ba.initNonuniformCatmullRom(c.z,d.z,m.z,u.z,b,w,T)}else this.curveType==="catmullrom"&&(Ua.initCatmullRom(c.x,d.x,m.x,u.x,this.tension),Oa.initCatmullRom(c.y,d.y,m.y,u.y,this.tension),Ba.initCatmullRom(c.z,d.z,m.z,u.z,this.tension));return n.set(Ua.calc(l),Oa.calc(l),Ba.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new F().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function $c(o,e,t,n,s){let r=(n-e)*.5,i=(s-t)*.5,a=o*o,l=o*a;return(2*t-2*n+r+i)*l+(-3*t+3*n-2*r-i)*a+r*o+t}function Ed(o,e){let t=1-o;return t*t*e}function Rd(o,e){return 2*(1-o)*o*e}function Pd(o,e){return o*o*e}function $n(o,e,t,n){return Ed(o,e)+Rd(o,t)+Pd(o,n)}function Cd(o,e){let t=1-o;return t*t*t*e}function Id(o,e){let t=1-o;return 3*t*t*o*e}function Nd(o,e){return 3*(1-o)*o*o*e}function Ld(o,e){return o*o*o*e}function Yn(o,e,t,n,s){return Cd(o,e)+Id(o,t)+Nd(o,n)+Ld(o,s)}var rs=class extends xt{constructor(e=new ne,t=new ne,n=new ne,s=new ne){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ne){let n=t,s=this.v0,r=this.v1,i=this.v2,a=this.v3;return n.set(Yn(e,s.x,r.x,i.x,a.x),Yn(e,s.y,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Lr=class extends xt{constructor(e=new F,t=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new F){let n=t,s=this.v0,r=this.v1,i=this.v2,a=this.v3;return n.set(Yn(e,s.x,r.x,i.x,a.x),Yn(e,s.y,r.y,i.y,a.y),Yn(e,s.z,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},as=class extends xt{constructor(e=new ne,t=new ne){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ne){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ne){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Dr=class extends xt{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},os=class extends xt{constructor(e=new ne,t=new ne,n=new ne){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ne){let n=t,s=this.v0,r=this.v1,i=this.v2;return n.set($n(e,s.x,r.x,i.x),$n(e,s.y,r.y,i.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},kr=class extends xt{constructor(e=new F,t=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){let n=t,s=this.v0,r=this.v1,i=this.v2;return n.set($n(e,s.x,r.x,i.x),$n(e,s.y,r.y,i.y),$n(e,s.z,r.z,i.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ls=class extends xt{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ne){let n=t,s=this.points,r=(s.length-1)*e,i=Math.floor(r),a=r-i,l=s[i===0?i:i-1],c=s[i],u=s[i>s.length-2?s.length-1:i+1],d=s[i>s.length-3?s.length-1:i+2];return n.set($c(a,l.x,c.x,u.x,d.x),$c(a,l.y,c.y,u.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ne().fromArray(s))}return this}},no=Object.freeze({__proto__:null,ArcCurve:Ir,CatmullRomCurve3:Nr,CubicBezierCurve:rs,CubicBezierCurve3:Lr,EllipseCurve:xn,LineCurve:as,LineCurve3:Dr,QuadraticBezierCurve:os,QuadraticBezierCurve3:kr,SplineCurve:ls}),Fr=class extends xt{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new no[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let i=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-i/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let i=r[s],a=i.isEllipseCurve?e*2:i.isLineCurve||i.isLineCurve3?1:i.isSplineCurve?e*i.points.length:e,l=i.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new no[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Oi=class extends Fr{constructor(e){super(),this.type="Path",this.currentPoint=new ne,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new as(this.currentPoint.clone(),new ne(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new os(this.currentPoint.clone(),new ne(e,t),new ne(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,i){let a=new rs(this.currentPoint.clone(),new ne(e,t),new ne(n,s),new ne(r,i));return this.curves.push(a),this.currentPoint.set(r,i),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ls(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,i){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,i),this}absarc(e,t,n,s,r,i){return this.absellipse(e,t,n,n,s,r,i),this}ellipse(e,t,n,s,r,i,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,s,r,i,a,l),this}absellipse(e,t,n,s,r,i,a,l){let c=new xn(e,t,n,s,r,i,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},_n=class extends Oi{constructor(e){super(e),this.uuid=Lt(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Oi().fromJSON(s))}return this}};function Dd(o,e,t=2){let n=e&&e.length,s=n?e[0]*t:o.length,r=Su(o,0,s,t,!0),i=[];if(!r||r.next===r.prev)return i;let a,l,c;if(n&&(r=Bd(o,e,r,t)),o.length>80*t){a=o[0],l=o[1];let u=a,d=l;for(let m=t;m<s;m+=t){let y=o[m],b=o[m+1];y<a&&(a=y),b<l&&(l=b),y>u&&(u=y),b>d&&(d=b)}c=Math.max(u-a,d-l),c=c!==0?32767/c:0}return cs(r,i,t,a,l,c,0),i}function Su(o,e,t,n,s){let r;if(s===Zd(o,e,t,n)>0)for(let i=e;i<t;i+=n)r=Yc(i/n|0,o[i],o[i+1],r);else for(let i=t-n;i>=e;i-=n)r=Yc(i/n|0,o[i],o[i+1],r);return r&&bn(r,r.next)&&(hs(r),r=r.next),r}function Bi(o,e){if(!o)return o;e||(e=o);let t=o,n;do if(n=!1,!t.steiner&&(bn(t,t.next)||Le(t.prev,t,t.next)===0)){if(hs(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function cs(o,e,t,n,s,r,i){if(!o)return;!i&&r&&Wd(o,n,s,r);let a=o;for(;o.prev!==o.next;){let l=o.prev,c=o.next;if(r?Fd(o,n,s,r):kd(o)){e.push(l.i,o.i,c.i),hs(o),o=c.next,a=c.next;continue}if(o=c,o===a){i?i===1?(o=Ud(Bi(o),e),cs(o,e,t,n,s,r,2)):i===2&&Od(o,e,t,n,s,r):cs(Bi(o),e,t,n,s,r,1);break}}}function kd(o){let e=o.prev,t=o,n=o.next;if(Le(e,t,n)>=0)return!1;let s=e.x,r=t.x,i=n.x,a=e.y,l=t.y,c=n.y,u=Math.min(s,r,i),d=Math.min(a,l,c),m=Math.max(s,r,i),y=Math.max(a,l,c),b=n.next;for(;b!==e;){if(b.x>=u&&b.x<=m&&b.y>=d&&b.y<=y&&Wn(s,a,r,l,i,c,b.x,b.y)&&Le(b.prev,b,b.next)>=0)return!1;b=b.next}return!0}function Fd(o,e,t,n){let s=o.prev,r=o,i=o.next;if(Le(s,r,i)>=0)return!1;let a=s.x,l=r.x,c=i.x,u=s.y,d=r.y,m=i.y,y=Math.min(a,l,c),b=Math.min(u,d,m),w=Math.max(a,l,c),T=Math.max(u,d,m),E=so(y,b,e,t,n),C=so(w,T,e,t,n),x=o.prevZ,p=o.nextZ;for(;x&&x.z>=E&&p&&p.z<=C;){if(x.x>=y&&x.x<=w&&x.y>=b&&x.y<=T&&x!==s&&x!==i&&Wn(a,u,l,d,c,m,x.x,x.y)&&Le(x.prev,x,x.next)>=0||(x=x.prevZ,p.x>=y&&p.x<=w&&p.y>=b&&p.y<=T&&p!==s&&p!==i&&Wn(a,u,l,d,c,m,p.x,p.y)&&Le(p.prev,p,p.next)>=0))return!1;p=p.nextZ}for(;x&&x.z>=E;){if(x.x>=y&&x.x<=w&&x.y>=b&&x.y<=T&&x!==s&&x!==i&&Wn(a,u,l,d,c,m,x.x,x.y)&&Le(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;p&&p.z<=C;){if(p.x>=y&&p.x<=w&&p.y>=b&&p.y<=T&&p!==s&&p!==i&&Wn(a,u,l,d,c,m,p.x,p.y)&&Le(p.prev,p,p.next)>=0)return!1;p=p.nextZ}return!0}function Ud(o,e){let t=o;do{let n=t.prev,s=t.next.next;!bn(n,s)&&Tu(n,t,t.next,s)&&us(n,s)&&us(s,n)&&(e.push(n.i,t.i,s.i),hs(t),hs(t.next),t=o=s),t=t.next}while(t!==o);return Bi(t)}function Od(o,e,t,n,s,r){let i=o;do{let a=i.next.next;for(;a!==i.prev;){if(i.i!==a.i&&jd(i,a)){let l=Eu(i,a);i=Bi(i,i.next),l=Bi(l,l.next),cs(i,e,t,n,s,r,0),cs(l,e,t,n,s,r,0);return}a=a.next}i=i.next}while(i!==o)}function Bd(o,e,t,n){let s=[];for(let r=0,i=e.length;r<i;r++){let a=e[r]*n,l=r<i-1?e[r+1]*n:o.length,c=Su(o,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(qd(c))}s.sort(zd);for(let r=0;r<s.length;r++)t=Vd(s[r],t);return t}function zd(o,e){let t=o.x-e.x;if(t===0&&(t=o.y-e.y,t===0)){let n=(o.next.y-o.y)/(o.next.x-o.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Vd(o,e){let t=Hd(o,e);if(!t)return e;let n=Eu(t,o);return Bi(n,n.next),Bi(t,t.next)}function Hd(o,e){let t=e,n=o.x,s=o.y,r=-1/0,i;if(bn(o,t))return t;do{if(bn(o,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,i=t.x<t.next.x?t:t.next,d===n))return i}t=t.next}while(t!==e);if(!i)return null;let a=i,l=i.x,c=i.y,u=1/0;t=i;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Au(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let d=Math.abs(s-t.y)/(n-t.x);us(t,o)&&(d<u||d===u&&(t.x>i.x||t.x===i.x&&Gd(i,t)))&&(i=t,u=d)}t=t.next}while(t!==a);return i}function Gd(o,e){return Le(o.prev,o,e.prev)<0&&Le(e.next,o,o.next)<0}function Wd(o,e,t,n){let s=o;do s.z===0&&(s.z=so(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==o);s.prevZ.nextZ=null,s.prevZ=null,Xd(s)}function Xd(o){let e,t=1;do{let n=o,s;o=null;let r=null;for(e=0;n;){e++;let i=n,a=0;for(let c=0;c<t&&(a++,i=i.nextZ,!!i);c++);let l=t;for(;a>0||l>0&&i;)a!==0&&(l===0||!i||n.z<=i.z)?(s=n,n=n.nextZ,a--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:o=s,s.prevZ=r,r=s;n=i}r.nextZ=null,t*=2}while(e>1);return o}function so(o,e,t,n,s){return o=(o-t)*s|0,e=(e-n)*s|0,o=(o|o<<8)&16711935,o=(o|o<<4)&252645135,o=(o|o<<2)&858993459,o=(o|o<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,o|e<<1}function qd(o){let e=o,t=o;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==o);return t}function Au(o,e,t,n,s,r,i,a){return(s-i)*(e-a)>=(o-i)*(r-a)&&(o-i)*(n-a)>=(t-i)*(e-a)&&(t-i)*(r-a)>=(s-i)*(n-a)}function Wn(o,e,t,n,s,r,i,a){return!(o===i&&e===a)&&Au(o,e,t,n,s,r,i,a)}function jd(o,e){return o.next.i!==e.i&&o.prev.i!==e.i&&!$d(o,e)&&(us(o,e)&&us(e,o)&&Yd(o,e)&&(Le(o.prev,o,e.prev)||Le(o,e.prev,e))||bn(o,e)&&Le(o.prev,o,o.next)>0&&Le(e.prev,e,e.next)>0)}function Le(o,e,t){return(e.y-o.y)*(t.x-e.x)-(e.x-o.x)*(t.y-e.y)}function bn(o,e){return o.x===e.x&&o.y===e.y}function Tu(o,e,t,n){let s=pr(Le(o,e,t)),r=pr(Le(o,e,n)),i=pr(Le(t,n,o)),a=pr(Le(t,n,e));return!!(s!==r&&i!==a||s===0&&fr(o,t,e)||r===0&&fr(o,n,e)||i===0&&fr(t,o,n)||a===0&&fr(t,e,n))}function fr(o,e,t){return e.x<=Math.max(o.x,t.x)&&e.x>=Math.min(o.x,t.x)&&e.y<=Math.max(o.y,t.y)&&e.y>=Math.min(o.y,t.y)}function pr(o){return o>0?1:o<0?-1:0}function $d(o,e){let t=o;do{if(t.i!==o.i&&t.next.i!==o.i&&t.i!==e.i&&t.next.i!==e.i&&Tu(t,t.next,o,e))return!0;t=t.next}while(t!==o);return!1}function us(o,e){return Le(o.prev,o,o.next)<0?Le(o,e,o.next)>=0&&Le(o,o.prev,e)>=0:Le(o,e,o.prev)<0||Le(o,o.next,e)<0}function Yd(o,e){let t=o,n=!1,s=(o.x+e.x)/2,r=(o.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==o);return n}function Eu(o,e){let t=ro(o.i,o.x,o.y),n=ro(e.i,e.x,e.y),s=o.next,r=e.prev;return o.next=e,e.prev=o,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Yc(o,e,t,n){let s=ro(o,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function hs(o){o.next.prev=o.prev,o.prev.next=o.next,o.prevZ&&(o.prevZ.nextZ=o.nextZ),o.nextZ&&(o.nextZ.prevZ=o.prevZ)}function ro(o,e,t){return{i:o,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Zd(o,e,t,n){let s=0;for(let r=e,i=t-n;r<t;r+=n)s+=(o[i]-o[r])*(o[r+1]+o[i+1]),i=r;return s}var ao=class{static triangulate(e,t,n=2){return Dd(e,t,n)}},Ni=class o{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return o.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Zc(e),Kc(n,e);let i=e.length;t.forEach(Zc);for(let l=0;l<t.length;l++)s.push(i),i+=t[l].length,Kc(n,t[l]);let a=ao.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Zc(o){let e=o.length;e>2&&o[e-1].equals(o[0])&&o.pop()}function Kc(o,e){for(let t=0;t<e.length;t++)o.push(e[t].x),o.push(e[t].y)}var ds=class o extends De{constructor(e=new _n([new ne(.5,.5),new ne(-.5,.5),new ne(-.5,-.5),new ne(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];i(c)}this.setAttribute("position",new we(s,3)),this.setAttribute("uv",new we(r,2)),this.computeVertexNormals();function i(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,m=t.bevelEnabled!==void 0?t.bevelEnabled:!0,y=t.bevelThickness!==void 0?t.bevelThickness:.2,b=t.bevelSize!==void 0?t.bevelSize:y-.1,w=t.bevelOffset!==void 0?t.bevelOffset:0,T=t.bevelSegments!==void 0?t.bevelSegments:3,E=t.extrudePath,C=t.UVGenerator!==void 0?t.UVGenerator:Kd,x,p=!1,h,f,g,_;if(E){x=E.getSpacedPoints(u),p=!0,m=!1;let B=E.isCatmullRomCurve3?E.closed:!1;h=E.computeFrenetFrames(u,B),f=new F,g=new F,_=new F}m||(T=0,y=0,b=0,w=0);let v=a.extractPoints(c),A=v.shape,R=v.holes;if(!Ni.isClockWise(A)){A=A.reverse();for(let B=0,H=R.length;B<H;B++){let j=R[B];Ni.isClockWise(j)&&(R[B]=j.reverse())}}function P(B){let j=10000000000000001e-36,Y=B[0];for(let z=1;z<=B.length;z++){let te=z%B.length,J=B[te],ce=J.x-Y.x,re=J.y-Y.y,fe=ce*ce+re*re,Se=Math.max(Math.abs(J.x),Math.abs(J.y),Math.abs(Y.x),Math.abs(Y.y)),ae=j*Se*Se;if(fe<=ae){B.splice(te,1),z--;continue}Y=J}}P(A),R.forEach(P);let I=R.length,L=A;for(let B=0;B<I;B++){let H=R[B];A=A.concat(H)}function O(B,H,j){return H||Ne("ExtrudeGeometry: vec does not exist"),B.clone().addScaledVector(H,j)}let X=A.length;function V(B,H,j){let Y,z,te,J=B.x-H.x,ce=B.y-H.y,re=j.x-B.x,fe=j.y-B.y,Se=J*J+ce*ce,ae=J*fe-ce*re;if(Math.abs(ae)>Number.EPSILON){let he=Math.sqrt(Se),ue=Math.sqrt(re*re+fe*fe),xe=H.x-ce/he,ve=H.y+J/he,Ee=j.x-fe/ue,Ce=j.y+re/ue,Oe=((Ee-xe)*fe-(Ce-ve)*re)/(J*fe-ce*re);Y=xe+J*Oe-B.x,z=ve+ce*Oe-B.y;let ze=Y*Y+z*z;if(ze<=2)return new ne(Y,z);te=Math.sqrt(ze/2)}else{let he=!1;J>Number.EPSILON?re>Number.EPSILON&&(he=!0):J<-Number.EPSILON?re<-Number.EPSILON&&(he=!0):Math.sign(ce)===Math.sign(fe)&&(he=!0),he?(Y=-ce,z=J,te=Math.sqrt(Se)):(Y=J,z=ce,te=Math.sqrt(Se/2))}return new ne(Y/te,z/te)}let M=[];for(let B=0,H=L.length,j=H-1,Y=B+1;B<H;B++,j++,Y++)j===H&&(j=0),Y===H&&(Y=0),M[B]=V(L[B],L[j],L[Y]);let S=[],D,$=M.concat();for(let B=0,H=I;B<H;B++){let j=R[B];D=[];for(let Y=0,z=j.length,te=z-1,J=Y+1;Y<z;Y++,te++,J++)te===z&&(te=0),J===z&&(J=0),D[Y]=V(j[Y],j[te],j[J]);S.push(D),$=$.concat(D)}let Z;if(T===0)Z=Ni.triangulateShape(L,R);else{let B=[],H=[];for(let j=0;j<T;j++){let Y=j/T,z=y*Math.cos(Y*Math.PI/2),te=b*Math.sin(Y*Math.PI/2)+w;for(let J=0,ce=L.length;J<ce;J++){let re=O(L[J],M[J],te);ie(re.x,re.y,-z),Y===0&&B.push(re)}for(let J=0,ce=I;J<ce;J++){let re=R[J];D=S[J];let fe=[];for(let Se=0,ae=re.length;Se<ae;Se++){let he=O(re[Se],D[Se],te);ie(he.x,he.y,-z),Y===0&&fe.push(he)}Y===0&&H.push(fe)}}Z=Ni.triangulateShape(B,H)}let oe=Z.length,Q=b+w;for(let B=0;B<X;B++){let H=m?O(A[B],$[B],Q):A[B];p?(g.copy(h.normals[0]).multiplyScalar(H.x),f.copy(h.binormals[0]).multiplyScalar(H.y),_.copy(x[0]).add(g).add(f),ie(_.x,_.y,_.z)):ie(H.x,H.y,0)}for(let B=1;B<=u;B++)for(let H=0;H<X;H++){let j=m?O(A[H],$[H],Q):A[H];p?(g.copy(h.normals[B]).multiplyScalar(j.x),f.copy(h.binormals[B]).multiplyScalar(j.y),_.copy(x[B]).add(g).add(f),ie(_.x,_.y,_.z)):ie(j.x,j.y,d/u*B)}for(let B=T-1;B>=0;B--){let H=B/T,j=y*Math.cos(H*Math.PI/2),Y=b*Math.sin(H*Math.PI/2)+w;for(let z=0,te=L.length;z<te;z++){let J=O(L[z],M[z],Y);ie(J.x,J.y,d+j)}for(let z=0,te=R.length;z<te;z++){let J=R[z];D=S[z];for(let ce=0,re=J.length;ce<re;ce++){let fe=O(J[ce],D[ce],Y);p?ie(fe.x,fe.y+x[u-1].y,x[u-1].x+j):ie(fe.x,fe.y,d+j)}}}le(),q();function le(){let B=s.length/3;if(m){let H=0,j=X*H;for(let Y=0;Y<oe;Y++){let z=Z[Y];G(z[2]+j,z[1]+j,z[0]+j)}H=u+T*2,j=X*H;for(let Y=0;Y<oe;Y++){let z=Z[Y];G(z[0]+j,z[1]+j,z[2]+j)}}else{for(let H=0;H<oe;H++){let j=Z[H];G(j[2],j[1],j[0])}for(let H=0;H<oe;H++){let j=Z[H];G(j[0]+X*u,j[1]+X*u,j[2]+X*u)}}n.addGroup(B,s.length/3-B,0)}function q(){let B=s.length/3,H=0;U(L,H),H+=L.length;for(let j=0,Y=R.length;j<Y;j++){let z=R[j];U(z,H),H+=z.length}n.addGroup(B,s.length/3-B,1)}function U(B,H){let j=B.length;for(;--j>=0;){let Y=j,z=j-1;z<0&&(z=B.length-1);for(let te=0,J=u+T*2;te<J;te++){let ce=X*te,re=X*(te+1),fe=H+Y+ce,Se=H+z+ce,ae=H+z+re,he=H+Y+re;ee(fe,Se,ae,he)}}}function ie(B,H,j){l.push(B),l.push(H),l.push(j)}function G(B,H,j){W(B),W(H),W(j);let Y=s.length/3,z=C.generateTopUV(n,s,Y-3,Y-2,Y-1);K(z[0]),K(z[1]),K(z[2])}function ee(B,H,j,Y){W(B),W(H),W(Y),W(H),W(j),W(Y);let z=s.length/3,te=C.generateSideWallUV(n,s,z-6,z-3,z-2,z-1);K(te[0]),K(te[1]),K(te[3]),K(te[1]),K(te[2]),K(te[3])}function W(B){s.push(l[B*3+0]),s.push(l[B*3+1]),s.push(l[B*3+2])}function K(B){r.push(B.x),r.push(B.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Jd(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,i=e.shapes.length;r<i;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new no[s.type]().fromJSON(s)),new o(n,e.options)}},Kd={generateTopUV:function(o,e,t,n,s){let r=e[t*3],i=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],u=e[s*3+1];return[new ne(r,i),new ne(a,l),new ne(c,u)]},generateSideWallUV:function(o,e,t,n,s,r){let i=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],d=e[n*3+2],m=e[s*3],y=e[s*3+1],b=e[s*3+2],w=e[r*3],T=e[r*3+1],E=e[r*3+2];return Math.abs(a-u)<Math.abs(i-c)?[new ne(i,1-l),new ne(c,1-d),new ne(m,1-b),new ne(w,1-E)]:[new ne(a,1-l),new ne(u,1-d),new ne(y,1-b),new ne(T,1-E)]}};function Jd(o,e,t){if(t.shapes=[],Array.isArray(o))for(let n=0,s=o.length;n<s;n++){let r=o[n];t.shapes.push(r.uuid)}else t.shapes.push(o.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var fs=class o extends Cr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new o(e.radius,e.detail)}};var ps=class o extends De{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,i=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:i,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(i+a,Math.PI),c=0,u=[],d=new F,m=new F,y=[],b=[],w=[],T=[];for(let E=0;E<=n;E++){let C=[],x=E/n,p=i+x*a,h=e*Math.cos(p),f=Math.sqrt(e*e-h*h),g=0;E===0&&i===0?g=.5/t:E===n&&l===Math.PI&&(g=-.5/t);for(let _=0;_<=t;_++){let v=_/t,A=s+v*r;d.x=-f*Math.cos(A),d.y=h,d.z=f*Math.sin(A),b.push(d.x,d.y,d.z),m.copy(d).normalize(),w.push(m.x,m.y,m.z),T.push(v+g,1-x),C.push(c++)}u.push(C)}for(let E=0;E<n;E++)for(let C=0;C<t;C++){let x=u[E][C+1],p=u[E][C],h=u[E+1][C],f=u[E+1][C+1];(E!==0||i>0)&&y.push(x,p,f),(E!==n-1||l<Math.PI)&&y.push(p,h,f)}this.setIndex(y),this.setAttribute("position",new we(b,3)),this.setAttribute("normal",new we(w,3)),this.setAttribute("uv",new we(T,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new o(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function Ru(o){let e={};for(let t in o){e[t]={};for(let n in o[t]){let s=o[t][n];if(Jc(s))s.isRenderTargetTexture?(Ae("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Jc(s[0])){let r=[];for(let i=0,a=s.length;i<a;i++)r[i]=s[i].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function at(o){let e={};for(let t=0;t<o.length;t++){let n=Ru(o[t]);for(let s in n)e[s]=n[s]}return e}function Jc(o){return o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)}var zi=class extends st{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new de(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new de(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Po,this.normalScale=new ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ot,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},rt=class extends zi{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ne(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ge(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new de(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new de(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new de(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return cn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){cn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},ms=class extends st{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new de(16777215),this.specular=new de(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new de(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Po,this.normalScale=new ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ot,this.combine=Gr,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function gi(o,e){return!o||o.constructor===e?o:typeof e.BYTES_PER_ELEMENT=="number"?new e(o):Array.prototype.slice.call(o)}function Xn(o){return o!==void 0&&o.inTangents!==void 0&&o.outTangents!==void 0}function Qd(o){function e(s,r){return o[s]-o[r]}let t=o.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Qc(o,e,t){let n=o.length,s=new o.constructor(n);for(let r=0,i=0;i!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[i++]=o[a+l]}return s}function ef(o,e,t,n){let s=1,r=o[0];for(;r!==void 0&&r[n]===void 0;)r=o[s++];if(r===void 0)return;let i=r[n];if(i!==void 0)if(Array.isArray(i))do i=r[n],i!==void 0&&(e.push(r.time),t.push(...i)),r=o[s++];while(r!==void 0);else if(i.toArray!==void 0)do i=r[n],i!==void 0&&(e.push(r.time),i.toArray(t,t.length)),r=o[s++];while(r!==void 0);else do i=r[n],i!==void 0&&(e.push(r.time),t.push(i)),r=o[s++];while(r!==void 0)}var Vt=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];i:{e:{let i;t:{n:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break n;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}i=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}i=n,n=0;break t}break i}for(;n<i;){let a=n+i>>>1;e<t[a]?i=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let i=0;i!==s;++i)t[i]=n[r+i];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ur=class extends Vt{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ka,endingEnd:Ka}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,i=e+1,a=s[r],l=s[i];if(a===void 0)switch(this.getSettings_().endingStart){case Ja:r=e,a=2*t-n;break;case Qa:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ja:i=e,l=2*n-t;break;case Qa:i=1,l=n+s[1]-s[0];break;default:i=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=i*u}interpolate_(e,t,n,s){let r=this.resultBuffer,i=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,d=this._offsetNext,m=this._weightPrev,y=this._weightNext,b=(n-t)/(s-t),w=b*b,T=w*b,E=-m*T+2*m*w-m*b,C=(1+m)*T+(-1.5-2*m)*w+(-.5+m)*b+1,x=(-1-y)*T+(1.5+y)*w+.5*b,p=y*T-y*w;for(let h=0;h!==a;++h)r[h]=E*i[u+h]+C*i[c+h]+x*i[l+h]+p*i[d+h];return r}},Or=class extends Vt{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,i=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(s-t),d=1-u;for(let m=0;m!==a;++m)r[m]=i[c+m]*d+i[l+m]*u;return r}},Br=class extends Vt{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},zr=class extends Vt{interpolate_(e,t,n,s){let r=this.resultBuffer,i=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,d=this.outTangents;if(!u||!d){let b=(n-t)/(s-t),w=1-b;for(let T=0;T!==a;++T)r[T]=i[c+T]*w+i[l+T]*b;return r}let m=a*2,y=e-1;for(let b=0;b!==a;++b){let w=i[c+b],T=i[l+b],E=y*m+b*2,C=d[E],x=d[E+1],p=e*m+b*2,h=u[p],f=u[p+1],g=nf(n,t,C,h,s);r[b]=Pu(g,w,x,f,T)}return r}};function Pu(o,e,t,n,s){let r=1-o;return r*r*r*e+3*r*r*o*t+3*r*o*o*n+o*o*o*s}function tf(o,e,t,n,s){let r=1-o;return 3*r*r*(t-e)+6*r*o*(n-t)+3*o*o*(s-n)}function nf(o,e,t,n,s){let r=(o-e)/(s-e);for(let i=0;i<8;i++){let a=Pu(r,e,t,n,s)-o;if(Math.abs(a)<1e-10)break;let l=tf(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var dt=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=gi(t,this.TimeBufferType),this.values=gi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:gi(e.times,Array),values:gi(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Xn(e.settings)&&(n.settings={inTangents:gi(e.settings.inTangents,Array),outTangents:gi(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Br(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Or(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ur(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new zr(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Di:t=this.InterpolantFactoryMethodDiscrete;break;case ki:t=this.InterpolantFactoryMethodLinear;break;case yr:t=this.InterpolantFactoryMethodSmooth;break;case Za:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ae("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Di;case this.InterpolantFactoryMethodLinear:return ki;case this.InterpolantFactoryMethodSmooth:return yr;case this.InterpolantFactoryMethodBezier:return Za}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Xn(this.settings)&&(eu(this.settings.inTangents,e),eu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Xn(this.settings)&&(tu(this.settings.inTangents,e),tu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,i=s-1;for(;r!==s&&n[r]<e;)++r;for(;i!==-1&&n[i]>t;)--i;if(++i,r!==0||i!==s){r>=i&&(i=Math.max(i,1),r=i-1);let a=this.getValueSize();this.times=n.slice(r,i),this.values=this.values.slice(r*a,i*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ne("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ne("KeyframeTrack: Track is empty.",this),e=!1);let i=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Ne("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(i!==null&&i>l){Ne("KeyframeTrack: Out of order keys.",this,a,l,i),e=!1;break}i=l}if(s!==void 0&&Wh(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Ne("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===yr,r=e.length-1,i=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let d=a*n,m=d-n,y=d+n;for(let b=0;b!==n;++b){let w=t[d+b];if(w!==t[m+b]||w!==t[y+b]){l=!0;break}}}if(l){if(a!==i){e[i]=e[a];let d=a*n,m=i*n;for(let y=0;y!==n;++y)t[m+y]=t[d+y]}++i}}if(r>0){e[i]=e[r];for(let a=r*n,l=i*n,c=0;c!==n;++c)t[l+c]=t[a+c];++i}return i!==e.length?(this.times=e.slice(0,i),this.values=t.slice(0,i*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Xn(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function eu(o,e){for(let t=0,n=o.length;t!==n;t+=2)o[t]+=e}function tu(o,e){for(let t=0,n=o.length;t!==n;t+=2)o[t]*=e}dt.prototype.ValueTypeName="";dt.prototype.TimeBufferType=Float32Array;dt.prototype.ValueBufferType=Float32Array;dt.prototype.DefaultInterpolation=ki;var si=class extends dt{constructor(e,t,n){super(e,t,n)}};si.prototype.ValueTypeName="bool";si.prototype.ValueBufferType=Array;si.prototype.DefaultInterpolation=Di;si.prototype.InterpolantFactoryMethodLinear=void 0;si.prototype.InterpolantFactoryMethodSmooth=void 0;var gs=class extends dt{constructor(e,t,n,s){super(e,t,n,s)}};gs.prototype.ValueTypeName="color";var ri=class extends dt{constructor(e,t,n,s){super(e,t,n,s)}};ri.prototype.ValueTypeName="number";var Vr=class extends Vt{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,i=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)Je.slerpFlat(r,0,i,c-a,i,c,l);return r}},ai=class extends dt{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Vr(this.times,this.values,this.getValueSize(),e)}};ai.prototype.ValueTypeName="quaternion";ai.prototype.InterpolantFactoryMethodSmooth=void 0;var oi=class extends dt{constructor(e,t,n){super(e,t,n)}};oi.prototype.ValueTypeName="string";oi.prototype.ValueBufferType=Array;oi.prototype.DefaultInterpolation=Di;oi.prototype.InterpolantFactoryMethodLinear=void 0;oi.prototype.InterpolantFactoryMethodSmooth=void 0;var vi=class extends dt{constructor(e,t,n,s){super(e,t,n,s)}};vi.prototype.ValueTypeName="vector";var ys=class{constructor(e="",t=-1,n=[],s=_u){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Lt(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let i=0,a=n.length;i!==a;++i)t.push(rf(n[i]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,i=n.length;r!==i;++r)t.push(dt.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,i=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let u=Qd(l);l=Qc(l,1,u),c=Qc(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),i.push(new ri(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,i)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],u=c.name.match(r);if(u&&u.length>1){let d=u[1],m=s[d];m||(s[d]=m=[]),m.push(c)}}let i=[];for(let a in s)i.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return i}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function sf(o){switch(o.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ri;case"vector":case"vector2":case"vector3":case"vector4":return vi;case"color":return gs;case"quaternion":return ai;case"bool":case"boolean":return si;case"string":return oi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+o)}function rf(o){if(o.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=sf(o.type);if(o.times===void 0){let n=[],s=[];ef(o.keys,n,s,"value"),o.times=n,o.values=s}let t;return e.parse!==void 0?t=e.parse(o):t=new e(o.name,o.times,o.values,o.interpolation),Xn(o.settings)&&(t.settings={inTangents:gi(o.settings.inTangents,Float32Array),outTangents:gi(o.settings.outTangents,Float32Array)}),t}var Ut={enabled:!1,files:{},add:function(o,e){this.enabled!==!1&&(iu(o)||(this.files[o]=e))},get:function(o){if(this.enabled!==!1&&!iu(o))return this.files[o]},remove:function(o){delete this.files[o]},clear:function(){this.files={}}};function iu(o){try{let e=o.slice(o.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var vn=class{constructor(e,t,n){let s=this,r=!1,i=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,i,a),r=!0},this.itemEnd=function(u){i++,s.onProgress!==void 0&&s.onProgress(u,i,a),i===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,m=c.length;d<m;d+=2){let y=c[d],b=c[d+1];if(y.global&&(y.lastIndex=0),y.test(u))return b}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Cu=new vn,ft=class{constructor(e){this.manager=e!==void 0?e:Cu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ft.DEFAULT_MATERIAL_NAME="__DEFAULT";var Qt={},oo=class extends Error{constructor(e,t){super(e),this.response=t}},Ht=class extends ft{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Ut.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Qt[e]!==void 0){Qt[e].push({onLoad:t,onProgress:n,onError:s});return}Qt[e]=[],Qt[e].push({onLoad:t,onProgress:n,onError:s});let i=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(i).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ae("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=Qt[e],d=c.body.getReader(),m=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),y=m?parseInt(m):0,b=y!==0,w=0,T=new ReadableStream({start(E){C();function C(){d.read().then(({done:x,value:p})=>{if(x)E.close();else{w+=p.byteLength;let h=new ProgressEvent("progress",{lengthComputable:b,loaded:w,total:y});for(let f=0,g=u.length;f<g;f++){let _=u[f];_.onProgress&&_.onProgress(h)}E.enqueue(p),C()}},x=>{E.error(x)})}}});return new Response(T)}else throw new oo(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a==="")return c.text();{let d=/charset="?([^;"\s]*)"?/i.exec(a),m=d&&d[1]?d[1].toLowerCase():void 0,y=new TextDecoder(m);return c.arrayBuffer().then(b=>y.decode(b))}}}).then(c=>{Ut.add(`file:${e}`,c);let u=Qt[e];delete Qt[e];for(let d=0,m=u.length;d<m;d++){let y=u[d];y.onLoad&&y.onLoad(c)}}).catch(c=>{let u=Qt[e];if(u===void 0)throw this.manager.itemError(e),c;delete Qt[e];for(let d=0,m=u.length;d<m;d++){let y=u[d];y.onError&&y.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ln=new WeakMap,Hr=class extends ft{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,i=Ut.get(`image:${e}`);if(i!==void 0){if(i.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(i),r.manager.itemEnd(e)},0);else{let d=ln.get(i);d===void 0&&(d=[],ln.set(i,d)),d.push({onLoad:t,onError:s})}return i}let a=vr("img");function l(){u(),t&&t(this);let d=ln.get(this)||[];for(let m=0;m<d.length;m++){let y=d[m];y.onLoad&&y.onLoad(this)}ln.delete(this),r.manager.itemEnd(e)}function c(d){u(),s&&s(d),Ut.remove(`image:${e}`);let m=ln.get(this)||[];for(let y=0;y<m.length;y++){let b=m[y];b.onError&&b.onError(d)}ln.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ut.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var xs=class extends ft{constructor(e){super(e)}load(e,t,n,s){let r=new It,i=new Hr(this.manager);return i.setPriority(this.priority),i.setCache(this.cache),i.setCrossOrigin(this.crossOrigin),i.setPath(this.path),i.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},wn=class extends He{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new de(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var za=new _e,nu=new F,su=new F,Mn=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ne(512,512),this.mapType=To,this.map=null,this.mapPass=null,this.matrix=new _e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Er,this._frameExtents=new ne(1,1),this._viewportCount=1,this._viewports=[new Mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;nu.setFromMatrixPosition(e.matrixWorld),t.position.copy(nu),su.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(su),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){za.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(za,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,i=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Kn||e.reversedDepth?t.set(.5*i,0,0,.5*i+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*i,0,0,.5*i+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(za)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},mr=new F,gr=new Je,kt=new F,_s=class extends He{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _e,this.projectionMatrix=new _e,this.projectionMatrixInverse=new _e,this.coordinateSystem=xi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(mr,gr,kt),kt.x===1&&kt.y===1&&kt.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(mr,gr,kt.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(mr,gr,kt),kt.x===1&&kt.y===1&&kt.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(mr,gr,kt.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},mi=new F,ru=new ne,au=new ne,Vi=class extends _s{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=fn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(qn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return fn*2*Math.atan(Math.tan(qn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(mi.x,mi.y).multiplyScalar(-e/mi.z),mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(mi.x,mi.y).multiplyScalar(-e/mi.z)}getViewSize(e,t){return this.getViewBounds(e,ru,au),t.subVectors(au,ru)}setViewOffset(e,t,n,s,r,i){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=i,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(qn*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,i=this.view;if(this.view!==null&&this.view.enabled){let l=i.fullWidth,c=i.fullHeight;r+=i.offsetX*s/l,t-=i.offsetY*n/c,s*=i.width/l,n*=i.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},lo=class extends Mn{constructor(){super(new Vi(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=fn*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},bs=class extends wn{constructor(e,t,n=0,s=Math.PI/3,r=0,i=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(He.DEFAULT_UP),this.updateMatrix(),this.target=new He,this.distance=n,this.angle=s,this.penumbra=r,this.decay=i,this.map=null,this.shadow=new lo}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},co=class extends Mn{constructor(){super(new Vi(90,1,.5,500)),this.isPointLightShadow=!0}},vs=class extends wn{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new co}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Sn=class extends _s{constructor(e=-1,t=1,n=1,s=-1,r=.1,i=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=i,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,i){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=i,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,i=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,i=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,i,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},uo=class extends Mn{constructor(){super(new Sn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ws=class extends wn{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(He.DEFAULT_UP),this.updateMatrix(),this.target=new He,this.shadow=new uo}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var li=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Va=new WeakMap,Ms=class extends ft{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ae("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ae("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,i=Ut.get(`image-bitmap:${e}`);if(i!==void 0){if(r.manager.itemStart(e),i.then){i.then(c=>{Va.has(i)===!0?(s&&s(Va.get(i)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(i),r.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Ut.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Va.set(l,c),Ut.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Ut.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Fo="\\[\\]\\.:\\/",af=new RegExp("["+Fo+"]","g"),Uo="[^"+Fo+"]",of="[^"+Fo.replace("\\.","")+"]",lf=/((?:WC+[\/:])*)/.source.replace("WC",Uo),cf=/(WCOD+)?/.source.replace("WCOD",of),uf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Uo),hf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Uo),df=new RegExp("^"+lf+cf+uf+hf+"$"),ff=["material","materials","bones","map"],ho=class{constructor(e,t,n){let s=n||Pe.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Pe=class o{constructor(e,t,n){this.path=t,this.parsedPath=n||o.parseTrackName(t),this.node=o.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new o.Composite(e,t,n):new o(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(af,"")}static parseTrackName(e){let t=df.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ff.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let i=0;i<r.length;i++){let a=r[i];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=o.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ae("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ne("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ne("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ne("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ne("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ne("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let i=e[s];if(i===void 0){let c=t.nodeName;Ne("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=i,this.propertyIndex=r}else i.fromArray!==void 0&&i.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=i):Array.isArray(i)?(l=this.BindingType.EntireArray,this.resolvedProperty=i):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pe.Composite=ho;Pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pe.prototype.GetterByBindingType=[Pe.prototype._getValue_direct,Pe.prototype._getValue_array,Pe.prototype._getValue_arrayElement,Pe.prototype._getValue_toArray];Pe.prototype.SetterByBindingTypeAndVersioning=[[Pe.prototype._setValue_direct,Pe.prototype._setValue_direct_setNeedsUpdate,Pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_array,Pe.prototype._setValue_array_setNeedsUpdate,Pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_arrayElement,Pe.prototype._setValue_arrayElement_setNeedsUpdate,Pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_fromArray,Pe.prototype._setValue_fromArray_setNeedsUpdate,Pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var qg=new Float32Array(1);var fo=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ae("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");var pf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,mf=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,gf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,yf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_f=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bf=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,vf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wf=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Mf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Af=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Tf=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Ef=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Rf=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Pf=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Cf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,If=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Nf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Lf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Df=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,kf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ff=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Uf=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Of=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Bf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Wf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Xf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,qf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,jf=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,$f=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Yf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Zf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Kf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Jf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ep=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,tp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ip=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,np=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,rp=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,ap=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,op=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cp=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,up=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,hp=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,dp=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,fp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,pp=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,mp=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,gp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,yp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_p=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,bp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,vp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,wp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Mp=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ap=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Tp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ep=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Rp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pp=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Cp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ip=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Np=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Lp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Fp=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Up=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Op=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Bp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Vp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Hp=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Gp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Wp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Xp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,qp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,jp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$p=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Yp=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Zp=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Kp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Jp=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Qp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,em=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,tm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,im=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,nm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,sm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,rm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,am=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,om=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,lm=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,cm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,um=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,hm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,dm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,fm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,pm=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gm=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ym=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_m=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,bm=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,vm=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,wm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Mm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Am=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Tm=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Em=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Rm=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Pm=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Cm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Im=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Nm=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Lm=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Dm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,km=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Fm=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Um=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Om=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Bm=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,zm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Vm=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Hm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Gm=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Wm=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Xm=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,qm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,be={alphahash_fragment:pf,alphahash_pars_fragment:mf,alphamap_fragment:gf,alphamap_pars_fragment:yf,alphatest_fragment:xf,alphatest_pars_fragment:_f,aomap_fragment:bf,aomap_pars_fragment:vf,batching_pars_vertex:wf,batching_vertex:Mf,begin_vertex:Sf,beginnormal_vertex:Af,bsdfs:Tf,iridescence_fragment:Ef,bumpmap_pars_fragment:Rf,clipping_planes_fragment:Pf,clipping_planes_pars_fragment:Cf,clipping_planes_pars_vertex:If,clipping_planes_vertex:Nf,color_fragment:Lf,color_pars_fragment:Df,color_pars_vertex:kf,color_vertex:Ff,common:Uf,defaultnormal_vertex:Of,displacementmap_pars_vertex:Bf,displacementmap_vertex:zf,emissivemap_fragment:Vf,emissivemap_pars_fragment:Hf,colorspace_fragment:Gf,colorspace_pars_fragment:Wf,envmap_fragment:Xf,envmap_common_pars_fragment:qf,envmap_pars_fragment:jf,envmap_pars_vertex:$f,envmap_physical_pars_fragment:rp,envmap_vertex:Yf,fog_vertex:Zf,fog_pars_vertex:Kf,fog_fragment:Jf,fog_pars_fragment:Qf,gradientmap_pars_fragment:ep,lightmap_pars_fragment:tp,lights_lambert_fragment:ip,lights_lambert_pars_fragment:np,lights_pars_begin:sp,lights_toon_fragment:ap,lights_toon_pars_fragment:op,lights_phong_fragment:lp,lights_phong_pars_fragment:cp,lights_physical_fragment:up,lights_physical_pars_fragment:hp,lights_fragment_begin:dp,lights_fragment_maps:fp,lights_fragment_end:pp,lightprobes_pars_fragment:mp,logdepthbuf_fragment:gp,logdepthbuf_pars_fragment:yp,logdepthbuf_pars_vertex:xp,logdepthbuf_vertex:_p,map_fragment:bp,map_pars_fragment:vp,map_particle_fragment:wp,map_particle_pars_fragment:Mp,metalnessmap_fragment:Sp,metalnessmap_pars_fragment:Ap,morphinstance_vertex:Tp,morphcolor_vertex:Ep,morphnormal_vertex:Rp,morphtarget_pars_vertex:Pp,morphtarget_vertex:Cp,normal_fragment_begin:Ip,normal_fragment_maps:Np,normal_pars_fragment:Lp,normal_pars_vertex:Dp,normal_vertex:kp,normalmap_pars_fragment:Fp,clearcoat_normal_fragment_begin:Up,clearcoat_normal_fragment_maps:Op,clearcoat_pars_fragment:Bp,iridescence_pars_fragment:zp,opaque_fragment:Vp,packing:Hp,premultiplied_alpha_fragment:Gp,project_vertex:Wp,dithering_fragment:Xp,dithering_pars_fragment:qp,roughnessmap_fragment:jp,roughnessmap_pars_fragment:$p,shadowmap_pars_fragment:Yp,shadowmap_pars_vertex:Zp,shadowmap_vertex:Kp,shadowmask_pars_fragment:Jp,skinbase_vertex:Qp,skinning_pars_vertex:em,skinning_vertex:tm,skinnormal_vertex:im,specularmap_fragment:nm,specularmap_pars_fragment:sm,tonemapping_fragment:rm,tonemapping_pars_fragment:am,transmission_fragment:om,transmission_pars_fragment:lm,uv_pars_fragment:cm,uv_pars_vertex:um,uv_vertex:hm,worldpos_vertex:dm,background_vert:fm,background_frag:pm,backgroundCube_vert:mm,backgroundCube_frag:gm,cube_vert:ym,cube_frag:xm,depth_vert:_m,depth_frag:bm,distance_vert:vm,distance_frag:wm,equirect_vert:Mm,equirect_frag:Sm,linedashed_vert:Am,linedashed_frag:Tm,meshbasic_vert:Em,meshbasic_frag:Rm,meshlambert_vert:Pm,meshlambert_frag:Cm,meshmatcap_vert:Im,meshmatcap_frag:Nm,meshnormal_vert:Lm,meshnormal_frag:Dm,meshphong_vert:km,meshphong_frag:Fm,meshphysical_vert:Um,meshphysical_frag:Om,meshtoon_vert:Bm,meshtoon_frag:zm,points_vert:Vm,points_frag:Hm,shadow_vert:Gm,shadow_frag:Wm,sprite_vert:Xm,sprite_frag:qm},se={common:{diffuse:{value:new de(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pe}},envmap:{envMap:{value:null},envMapRotation:{value:new pe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pe},normalScale:{value:new ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new de(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new de(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0},uvTransform:{value:new pe}},sprite:{diffuse:{value:new de(16777215)},opacity:{value:1},center:{value:new ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}}},Iu={basic:{uniforms:at([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.fog]),vertexShader:be.meshbasic_vert,fragmentShader:be.meshbasic_frag},lambert:{uniforms:at([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.fog,se.lights,{emissive:{value:new de(0)},envMapIntensity:{value:1}}]),vertexShader:be.meshlambert_vert,fragmentShader:be.meshlambert_frag},phong:{uniforms:at([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.fog,se.lights,{emissive:{value:new de(0)},specular:{value:new de(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:be.meshphong_vert,fragmentShader:be.meshphong_frag},standard:{uniforms:at([se.common,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.roughnessmap,se.metalnessmap,se.fog,se.lights,{emissive:{value:new de(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:be.meshphysical_vert,fragmentShader:be.meshphysical_frag},toon:{uniforms:at([se.common,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.gradientmap,se.fog,se.lights,{emissive:{value:new de(0)}}]),vertexShader:be.meshtoon_vert,fragmentShader:be.meshtoon_frag},matcap:{uniforms:at([se.common,se.bumpmap,se.normalmap,se.displacementmap,se.fog,{matcap:{value:null}}]),vertexShader:be.meshmatcap_vert,fragmentShader:be.meshmatcap_frag},points:{uniforms:at([se.points,se.fog]),vertexShader:be.points_vert,fragmentShader:be.points_frag},dashed:{uniforms:at([se.common,se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:be.linedashed_vert,fragmentShader:be.linedashed_frag},depth:{uniforms:at([se.common,se.displacementmap]),vertexShader:be.depth_vert,fragmentShader:be.depth_frag},normal:{uniforms:at([se.common,se.bumpmap,se.normalmap,se.displacementmap,{opacity:{value:1}}]),vertexShader:be.meshnormal_vert,fragmentShader:be.meshnormal_frag},sprite:{uniforms:at([se.sprite,se.fog]),vertexShader:be.sprite_vert,fragmentShader:be.sprite_frag},background:{uniforms:{uvTransform:{value:new pe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:be.background_vert,fragmentShader:be.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new pe}},vertexShader:be.backgroundCube_vert,fragmentShader:be.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:be.cube_vert,fragmentShader:be.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:be.equirect_vert,fragmentShader:be.equirect_frag},distance:{uniforms:at([se.common,se.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:be.distance_vert,fragmentShader:be.distance_frag},shadow:{uniforms:at([se.lights,se.fog,{color:{value:new de(0)},opacity:{value:1}}]),vertexShader:be.shadow_vert,fragmentShader:be.shadow_frag}};Iu.physical={uniforms:at([Iu.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pe},clearcoatNormalScale:{value:new ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new pe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pe},sheen:{value:0},sheenColor:{value:new de(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pe},transmissionSamplerSize:{value:new ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pe},attenuationDistance:{value:0},attenuationColor:{value:new de(0)},specularColor:{value:new de(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pe},anisotropyVector:{value:new ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pe}}]),vertexShader:be.meshphysical_vert,fragmentShader:be.meshphysical_frag};var jm=new pe;jm.set(-1,0,0,0,1,0,0,0,1);var Xb={[mo]:"LINEAR_TONE_MAPPING",[go]:"REINHARD_TONE_MAPPING",[yo]:"CINEON_TONE_MAPPING",[xo]:"ACES_FILMIC_TONE_MAPPING",[bo]:"AGX_TONE_MAPPING",[vo]:"NEUTRAL_TONE_MAPPING",[_o]:"CUSTOM_TONE_MAPPING"};var qb=new Float32Array(16),jb=new Float32Array(9),$b=new Float32Array(4);var Yb={[mo]:"Linear",[go]:"Reinhard",[yo]:"Cineon",[xo]:"ACESFilmic",[bo]:"AgX",[vo]:"Neutral",[_o]:"Custom"};var Zb={[ou]:"SHADOWMAP_TYPE_PCF",[lu]:"SHADOWMAP_TYPE_VSM"};var Kb={[yu]:"ENVMAP_MODE_REFRACTION"};var Jb={[Gr]:"ENVMAP_BLENDING_MULTIPLY",[pu]:"ENVMAP_BLENDING_MIX",[mu]:"ENVMAP_BLENDING_ADD"};var $m=new pe;$m.set(-1,0,0,0,1,0,0,0,1);var Qb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);var Oo={rear:tc,pond1:dc,pond2:fc,pond3:pc,pond4:mc,mytank:ic,filtered:ec,side:lc,tote:cc,overflow:uc,backpack:hc,split:ac,waves:oc,tank:sc,no3:rc,channel:nc},Bo={media:"\u6EE4\u6750",inlet:"\u8FDB\u6C34\u53E3",outlet:"\u51FA\u6C34\u53E3",pump:"\u9020\u6D41\u6CF5",rock:"\u9020\u666F\u77F3",plant:"\u6C34\u8349",box:"\u957F\u65B9\u4F53",cylinder:"\u5706\u67F1",sphere:"\u7403\u4F53",cone:"\u5706\u9525",polygon:"\u62C9\u4F38\u591A\u8FB9\u5F62",pipe:"\u7BA1\u9053",mesh:"\u5BFC\u5165\u7F51\u683C",probe:"\u6D4B\u70B9"},Du={solid:"\u5B9E\u4F53\u969C\u788D",void:"\u5207\u9664\u5B9E\u4F53",water:"\u6D41\u4F53\u533A",reference:"\u53C2\u8003\u6A21\u578B"};var Rs=o=>["inlet","outlet","pump"].includes(o.type),Hi=o=>structuredClone(o),Gt=o=>new F(...o),En=o=>new Ot(...o.rotation.map(e=>e*Math.PI/180),"YXZ"),zo=o=>new F(1,0,0).applyEuler(En(o)).toArray(),Ps=(o=258)=>()=>(o=Math.imul(1664525,o)+1013904223>>>0)/4294967296,Vo=o=>["rock","box","cylinder","sphere","cone","mesh","polygon","pipe"].includes(o.type);function Lu(o,e){let{size:[t,n,s],level:r}=e.domain,i=Math.min(t,s,r),a=i*.25,l={type:o,position:[t*.5,a*.5,s*.5],size:[a,a,a],rotation:[0,0,0],role:Vo({type:o})?"solid":"reference"};if(o==="media"&&Object.assign(l,Us()),o==="plant"&&(l.position[1]=0),o==="polygon"&&(l.points=[[0,0],[1,0],[1,.4],[.5,1],[0,.6]]),o==="pipe"&&Object.assign(l,{inner:.73,size:[a,2*a,a],position:[t/2,a,s/2]}),Rs(l)){let c=o==="outlet";Object.assign(l,{position:[c?t-i*.15:i*.15,r*(c?.38:.77),s*.5],diameter:+(i*.11).toFixed(3),flow:Math.max(1,Math.round(1200*(i/32)**2)),rotation:[0,0,0]})}return o==="probe"&&(l.position=[t/2,r/2,s/2]),l}function wi(o="tank"){if(o==="blank")return Dt({name:"\u672A\u547D\u540D\u5B9E\u9A8C",domain:{shape:"box",size:[90,45,45],level:39},objects:[]});if(!Object.hasOwn(Oo,o))throw Error("\u672A\u77E5\u6A21\u677F "+o);return Dt(Oo[o])}function ke(o,e){if(!o)throw Error(e)}function _t(o,e,t,n){return ke(typeof o=="number"&&Number.isFinite(o)&&o>=e&&o<=t,n+" \u5E94\u5728 "+e+" \u548C "+t+" \u4E4B\u95F4"),o}function Es(o,e,t=-1e5){return ke(Array.isArray(o)&&o.length===3,"\u9700\u63D0\u4F9B "+e+" [x,y,z]"),o.map(n=>_t(n,t,1e5,e))}function Dt(o){ke(o&&typeof o=="object"&&o.domain,"\u7F3A\u5C11 domain \u6D41\u4F53\u5BB9\u5668"),ke(!o.version||o.version===1,"\u9879\u76EE\u7248\u672C\u4E0D\u517C\u5BB9");let e=Hi(o),t=e.domain;e.version=1,e.name=String(e.name||"\u65B0\u5EFA\u5B9E\u9A8C").slice(0,70),ke(["box","cylinder","custom"].includes(t.shape),"\u5BB9\u5668\u5E94\u4E3A box\u3001cylinder \u6216 custom"),t.size=Es(t.size,"\u5BB9\u5668\u5C3A\u5BF8",.01),_t(t.level,.001,t.size[1],"\u6C34\u4F4D"),e.settings={resolution:42,motion:"none",frequency:1,angle:7,radius:5.5,amplitude:1,duration:5,...e.settings};let n=e.settings;for(let[a,l,c]of[["resolution",16,90],["frequency",0,20],["angle",0,90],["radius",0,200],["amplitude",0,200],["duration",0,600]])_t(n[a],l,c,a);ke(["none","rotary","x","z","orbit","timeline"].includes(n.motion),"\u4E0D\u652F\u6301\u7684\u8FD0\u52A8"),e.objects??=[],ke(Array.isArray(e.objects)&&e.objects.length<=350,"\u5355\u9879\u76EE\u6700\u591A 350 \u4E2A\u5BF9\u8C61");let s=e.objects.filter(a=>a.type==="flowSection"||a.type==="speedRegion");if(s.length&&(e.objects=e.objects.filter(a=>!s.includes(a)),e.measurements=[...e.measurements||[],...s]),(Ti.includes(e.water?.preset)||qt(e)&&[...Os,"loop"].includes(e.water.preset))&&t.shape==="box"){for(let a of["inlet","outlet"])if(!e.objects.some(l=>l.type===a&&!l.disabled)){let l=Lu(a,e),c=a==="outlet",u="filter-"+a,d=u,m=1;for(;e.objects.some(y=>y.id===d);)d=u+"-"+m++;l.position[2]=t.size[2]*.16,c&&!["loop","hob","tray"].includes(e.water.preset)&&(l.position[1]=Math.min(t.level,e.water.crest??t.level*.95)),l.flow=e.water.flow??e.objects.find(y=>y.type===(c?"inlet":"outlet")&&!y.disabled)?.flow??l.flow,e.objects.push({...l,id:d,name:c?"\u8FC7\u6EE4\u5438\u53E3":"\u8FC7\u6EE4\u56DE\u6C34"})}}let r=new Set,i=0;return e.objects=e.objects.map((a,l)=>{ke(Object.hasOwn(Bo,a.type),"\u672A\u77E5\u7C7B\u578B "+a.type);let c={...Lu(a.type,e),...a.type==="media"&&a.material&&["floss","sponge","rings","custom"].includes(a.material)?Us(a.material):{},...a};return c.id||(c.id=c.type+"-"+(l+1)),ke(typeof c.id=="string"&&/^[\w.-]{1,64}$/.test(c.id)&&!r.has(c.id)&&c.id!=="domain","ID \u91CD\u590D\u6216\u65E0\u6548 "+c.id),r.add(c.id),c.name=String(c.name||Bo[c.type]+" "+(l+1)).slice(0,64),c.size=Es(c.size,"\u5C3A\u5BF8",1e-4),c.position=Es(c.position,"\u4F4D\u7F6E"),c.rotation=Es(c.rotation,"\u89D2\u5EA6"),ke(Object.hasOwn(Du,c.role),"\u672A\u77E5\u51E0\u4F55\u7528\u9014"),c.type==="pipe"&&_t(c.inner,.01,.99,"\u7BA1\u5F84\u6BD4"),Rs(c)&&(_t(c.diameter,1e-4,1e4,"\u76F4\u5F84"),_t(c.flow,0,1e8,"\u6D41\u91CF")),c.spray&&(ke(c.type==="inlet","\u96E8\u6DCB\u7BA1\u5FC5\u987B\u662F\u8FDB\u6C34\u53E3"),c.spray.bodyRadius!=null&&_t(c.spray.bodyRadius,.01,1e3,"\u7BA1\u4F53\u534A\u5F84"),_t(c.spray.length,.1,1e4,"\u96E8\u6DCB\u7BA1\u957F\u5EA6"),_t(c.spray.holes,2,60,"\u5B54\u6570"),ke(Number.isInteger(c.spray.holes),"\u5B54\u6570\u5E94\u4E3A\u6574\u6570")),c.skimmer!=null&&(ke(c.type==="outlet","\u8868\u9762\u5438\u53E3\u5FC5\u987B\u662F\u51FA\u6C34\u53E3"),_t(c.skimmer,0,100,"\u8868\u5438\u6BD4\u4F8B")),c.drag!=null&&_t(c.drag,0,100,"\u690D\u88AB\u963B\u529B"),c.opacity!=null&&_t(c.opacity,0,1,"\u4E0D\u900F\u660E\u5EA6"),c.color&&ke(/^#[0-9a-f]{6}$/i.test(c.color),"\u989C\u8272\u683C\u5F0F #rrggbb"),c.type==="polygon"&&ke(Array.isArray(c.points)&&c.points.length>=3&&c.points.length<1e3&&c.points.every(u=>Array.isArray(u)&&u.length===2&&u.every(Number.isFinite)),"\u591A\u8FB9\u5F62\u81F3\u5C11\u9700\u8981 3 \u4E2A\u4E8C\u7EF4\u70B9"),c.type==="mesh"&&(ke(Array.isArray(c.vertices)&&c.vertices.length>=9&&c.vertices.length%9===0&&c.vertices.every(u=>Number.isFinite(u)&&Math.abs(u)<1e7),"\u7F51\u683C\u9700\u8981\u4E09\u89D2\u5F62\u5750\u6807"),i+=c.vertices.length,ke(i<=27e5,"\u8BF7\u5C06\u603B\u9762\u6570\u7B80\u5316\u5230 30 \u4E07\u4EE5\u5185")),c}),(e.rear||e.photo||e.machine&&!e.ui)&&$l(e),Il(e),ke(Object.hasOwn(kl,n.surface??"auto"),"\u6C34\u9762\u6A21\u5F0F\u5E94\u4E3A auto\u3001fixed \u6216 wave"),e.water!=null&&Dn(e),Gs(e)}function Ho(o,e){return Dt(Go(o,e))}function Go(o,e){let t=e.template?wi(e.template):e.scene?Dt(e.scene):Hi(o);ke(t,"\u8BF7\u63D0\u4F9B scene \u6216 template"),e.name&&(t.name=e.name);for(let n of["controls","measurements","ui"])e[n]!=null&&(t[n]=Hi(e[n]));for(let n of["tracking","hydraulics"])if(Object.hasOwn(e,n)){let s=e[n];s===null?delete t[n]:(ke(typeof s=="object"&&!Array.isArray(s),n+" \u5E94\u4E3A\u5BF9\u8C61"),t[n]={...t[n],...Hi(s)})}Object.hasOwn(e,"water")&&(e.water===null?delete t.water:t.water=Hi(e.water),e.controls||(t.controls=t.controls.filter(n=>n.targets.every(s=>s.scope!=="link"||t.water?.links?.some(r=>r.id===s.id&&Object.hasOwn(r,s.field)))))),e.domain&&Object.assign(t.domain,e.domain),e.settings&&Object.assign(t.settings,e.settings);for(let n of e.ops||[]){let s=t.objects.findIndex(r=>r.id===n.id);if(n.op==="add")t.objects.push(n.object);else if(n.op==="clear")t.objects=[];else if(n.op==="set"){ke(s>=0,"\u627E\u4E0D\u5230\u5BF9\u8C61 "+n.id);let r=t.objects[s];r.type==="media"&&n.patch?.material&&r.material!==n.patch.material&&Object.assign(r,Us(n.patch.material)),Object.assign(r,n.patch)}else if(n.op==="delete")ke(s>=0,"\u627E\u4E0D\u5230\u5BF9\u8C61 "+n.id),t.objects.splice(s,1);else if(n.op==="array"){ke(s>=0,"\u627E\u4E0D\u5230\u9635\u5217\u5BF9\u8C61");let r=t.objects[s];_t(n.count,2,100,"\u6570\u91CF"),Es(n.step,"\u9635\u5217\u6B65\u957F");for(let i=1;i<n.count;i++)t.objects.push({...r,id:r.id+"-"+i,name:(r.name||r.id)+" "+(i+1),position:r.position.map((a,l)=>a+i*n.step[l])})}else throw Error("\u672A\u77E5\u64CD\u4F5C "+n.op)}if(e.ops?.some(n=>["clear","delete"].includes(n.op))){let n=new Set(t.objects.map(s=>s.id));t.controls=t.controls.filter(s=>s.targets.every(r=>r.scope&&r.scope!=="object"||n.has(r.id))),t.tracking?.returnId&&!n.has(t.tracking.returnId)&&(t.tracking.returnId="");for(let s of t.measurements)s.track&&!n.has(s.track)&&delete s.track}return e.values&&Kl(t,e.values),t}function ku(o){let e;switch(o.type){case"media":case"box":e=new ns;break;case"sphere":e=new ps(.5,32,20);break;case"cylinder":e=new yn(.5,.5,48);break;case"cone":e=new ss(.5,40);break;case"polygon":case"pipe":{let n=new _n;if(o.type==="pipe"){n.absarc(0,0,.5,0,Math.PI*2);let s=new Oi;s.absarc(0,0,o.inner*.5,0,Math.PI*2,!0),n.holes.push(s)}else o.points.forEach(([s,r],i)=>i?n.lineTo(s,-r):n.moveTo(s,-r));e=new ds(n,{depth:1,bevelEnabled:!1,curveSegments:28}),e.rotateX(-Math.PI/2);break}case"mesh":e=new De,e.setAttribute("position",new we(o.vertices,3)),e.computeVertexNormals();break;case"rock":{e=new fs(.5,2);let n=e.attributes.position,s=o.id.split("").reduce((r,i)=>r+i.charCodeAt(0),0);for(let r=0;r<n.count;r++){let i=n.getX(r),a=n.getY(r),l=n.getZ(r),c=1+.14*Math.sin(8*i+5*l+s)*Math.sin(a*8+3*l)+.06*Math.cos(17*l-9*a+s);n.setXYZ(r,i*c*(1-.42*a)+.24*a,Math.max(-.33,a*c),l*c)}e.computeVertexNormals();break}default:throw Error("\u4E0D\u652F\u6301\u7684\u7F51\u683C")}e.center(),e.computeBoundingBox();let t=e.boundingBox.getSize(new F);return e.scale(...t.toArray().map(n=>n>1e-9?1/n:1)),e}function Fu(o,e){let t=o.domain.size,s=e.size.map((r,i)=>r/t[i]);for(let r of o.objects)r.position=r.position.map((i,a)=>i*s[a]),r.size=r.size.map((i,a)=>i*s[a]),Rs(r)&&!o.ui?.scaleLayout&&(r.diameter*=Math.min(...s)),r.spray&&(r.spray.length*=s[0]);o.domain=e}var Wo={version:1,...Ql,water:"Optional {preset:loop|hob|tray|rearbox|sidebox|ports|rear|sump|siphon|backpack|custom,seconds,stopAt,restartAt,coupled:true,particles:false}. Run outage for pump restart and overflow by phase, levels for storage, or simulate for dynamic 3D boundaries. For custom links bind intake, returnId and reverseId. Use fixed surface with coupled, wave separately.",units:"cm, L/h, degrees, seconds. X right, Y up, Z front. Positions are centers from back-left floor. +X port normal, YXZ Euler rotation [x,y,z]. Outlet points downstream into drain.",filtration:"media = porous box, resistance /s, clogging %, capturePct per cm, local axis for series head. tracking = frozen field transport. hydraulics.curve = [L/h,cm] pairs",ports:{spray:"inlet only {holes:2..60,length:cm between end holes,bodyRadius:cm}, diameter is per hole. [0,-90,22] faces front/up",skimmer:"outlet surface share 0..100 (%)",drag:"plant resistance 0..100 /s"},photoDesign:{preset:"mytank",params:"flow L/h, elevation degrees, skimmer %, holes, holeDiameter cm, span cm, drag per second"},rearDesign:{preset:"rear",params:"depth 15 cm, flow 600 L/h, level 36 cm, gap 4 cm, crest 32 cm, angle -12 deg"},templates:["blank",...Object.keys(Oo)],types:Bo,roles:Du,operations:["add object","set id patch","delete id","array id count step","clear"],domain:{shape:"box | cylinder | custom",size:"[length,height,width]",level:"water depth"},settings:{resolution:"16-90",motion:"none|x|z|orbit|rotary|timeline",angle:"deg",radius:"cm",frequency:"Hz",duration:"s",amplitude:"cm"}};function Uu(o,e){if(o.type==="inlet"&&o.spray){let{length:t,holes:n}=o.spray,s=Gt([0,0,-1]).applyEuler(En(o)),r=Gt(zo(o));return Array.from({length:n},(i,a)=>({...o,flow:o.flow/n,position:Gt(o.position).addScaledVector(s,t*(a/(n-1)-.5)).addScaledVector(r,o.spray.bodyRadius||.75).toArray()}))}if(o.type==="outlet"&&o.skimmer!=null){let[t,,n]=o.position;return[{...o,flow:o.flow*(1-o.skimmer/100)},{...o,flow:o.flow*o.skimmer/100,position:[t,e-.4,n+1.55],diameter:2.2}].filter(s=>s.flow>0)}return[o]}function Ou(o,e){let{nx:t,ny:n,nz:s,sx:r,sy:i,step:a}=e,l=ku(o);l.applyMatrix4(new _e().compose(Gt(o.position),new Je().setFromEuler(En(o)),Gt(o.size)));let c=l.attributes.position,u=l.index?.array,d=new Map,m=[];for(let y=0;y<(u?.length||c.count);y+=3){let b=u?u[y]:y,w=u?u[y+1]:y+1,T=u?u[y+2]:y+2,E=c.getX(b),C=c.getZ(b),x=c.getX(w)-E,p=c.getZ(w)-C,h=c.getX(T)-E,f=c.getZ(T)-C,g=x*f-p*h;if(Math.abs(g)<1e-13)continue;let _=Math.max(1,Math.ceil((E+Math.min(0,x,h))/a[0]+.4999)),v=Math.min(t,Math.floor((E+Math.max(0,x,h))/a[0]+.5001)),A=Math.max(1,Math.ceil((C+Math.min(0,p,f))/a[2]+.4999)),R=Math.min(s,Math.floor((C+Math.max(0,p,f))/a[2]+.5001));for(let k=A;k<=R;k++)for(let P=_;P<=v;P++){let I=(P-.4999983)*a[0]-E,L=(k-.4999991)*a[2]-C,O=(I*f-L*h)/g,X=(x*L-p*I)/g;if(O<0||X<0||O+X>1)continue;let V=P+k*r;d.has(V)||d.set(V,[]),d.get(V).push(c.getY(b)*(1-O-X)+c.getY(w)*O+c.getY(T)*X)}}for(let[y,b]of d){b.sort((w,T)=>w-T);for(let w=0;w+1<b.length;w+=2){let T=Math.max(1,Math.ceil(b[w]/a[1]+.5)),E=Math.min(n,Math.floor(b[w+1]/a[1]+.5));for(let C=T;C<=E;C++)m.push(y+C*i)}}return l.dispose(),m}function Cs(o,e){let t=new Error(o);throw e&&(t.portId=e.id),t}var Is="\u55B7\u5B54\u5C0F\u4E8E\u4E24\u683C\uFF0C\u8FD1\u573A\u6D41\u901F\u4EC5\u4F9B\u53C2\u8003";function jr(o,e=!1){let{shape:t,size:[n,s,r]}=o.domain,i=e?s:o.domain.level,a=Math.max(n,i,r)/o.settings.resolution,[l,c,u]=[n,i,r].map(M=>Math.max(4,Math.round(M/a))),d=l+2,m=d*(u+2),y=m*(c+2),b=[n/l,i/c,r/u],w=new Uint8Array(y),T=[],E={nx:l,ny:c,nz:u,sx:d,sy:m,M:y,step:b,l:n,h:s,w:r,level:i};for(let M=1;M<=c;M++)for(let S=1;S<=u;S++)for(let D=1;D<=l;D++)(t==="box"||t==="cylinder"&&((D-.5)/l-.5)**2+((S-.5)/u-.5)**2<=.25)&&(w[D+S*d+M*m]=1);let C=new Uint8Array(y);for(let M of o.objects)if(Vo(M)&&M.role!=="reference"&&!M.disabled){let S=Ou(M,E);S.length||T.push(M.name+" \u672A\u8986\u76D6\u7F51\u683C\u4E2D\u5FC3\uFF0C\u8BF7\u52A0\u5BC6\u6216\u68C0\u67E5\u5750\u6807\u548C\u5C01\u95ED\u6027");for(let D of S)M.role==="water"?w[D]=1:C[D]=M.role==="solid"?1:0}let x=[];for(let M=0;M<y;M++)C[M]&&(w[M]=0),w[M]&&x.push(M);if(!x.length)throw Error("\u6D41\u4F53\u533A\u4E3A\u7A7A\u3002\u81EA\u5B9A\u4E49\u5BB9\u5668\u9700\u6DFB\u52A0\u7528\u9014\u4E3A\u300C\u6D41\u4F53\u533A\u300D\u7684\u5C01\u95ED\u6A21\u578B\u3002");let p=new Int32Array(y),h=[];for(let M of x)if(!p[M]){let S=[M],D=h.length+1;p[M]=D;for(let $=0;$<S.length;$++)for(let Z of[1,-1,d,-d,m,-m]){let oe=S[$]+Z;w[oe]&&!p[oe]&&(p[oe]=D,S.push(oe))}h.push({count:S.length,in:0,out:0})}let f=b[0]*b[1]*b[2],g=[],_=o.objects.some(M=>M.type==="media"&&!M.disabled&&!M.networkOnly)?new Uint16Array(y):null;for(let M of o.objects.filter(S=>S.type==="media"&&!S.disabled&&!S.networkOnly)){let S=[...new Set(Ou(M,E).filter($=>w[$]))];S.length||Cs(M.name+" \u672A\u8986\u76D6\u6C34\u57DF\u7F51\u683C\uFF0C\u8BF7\u68C0\u67E5\u4F4D\u7F6E\u6216\u52A0\u5BC6\u7F51\u683C",M);let D=Gt([0,0,0]);D[M.axis]=1,D.applyEuler(En(M)),g.push({o:M,ids:S,axis:D.toArray(),rate:In(M)});for(let $ of S)_[$]&&Cs(M.name+" \u4E0E\u5176\u4ED6\u6EE4\u6750\u91CD\u53E0\uFF0C\u8BF7\u5206\u5F00\u653E\u7F6E",M),_[$]=g.length;S.length*f<.85*M.size.reduce(($,Z)=>$*Z)&&T.push(M.name+" \u90E8\u5206\u672A\u6D78\u6CA1\u6216\u88AB\u906E\u6321\uFF0C\u4E32\u8054\u538B\u964D\u4F30\u7B97\u53EF\u80FD\u504F\u4F4E")}if(o.tracking?.entry&&!o.measurements.some(M=>!M.disabled&&M.type==="flowSection"&&M.id===o.tracking.entry))throw Error("tracking.entry \u5E94\u5F15\u7528\u542F\u7528\u7684\u5165\u6EE4\u65AD\u9762");if(o.tracking?.returnId&&!o.objects.some(M=>M.type==="inlet"&&!M.disabled&&M.id===o.tracking.returnId))throw Error("tracking.returnId \u5E94\u5F15\u7528\u542F\u7528\u7684\u56DE\u6C34\u53E3");if(o.tracking?.release==="point"&&!w[ot(E,o.tracking.center)])throw Error("tracking.center \u6295\u653E\u70B9\u4E0D\u5728\u6C34\u57DF\u5185");let v=Ol(o),A=v?o.objects.map(M=>v.rates.has(M.id)?{...M,flow:e?1:v.rates.get(M.id)}:M):o.objects,R=Nl(e?{objects:o.objects}:v?{objects:A}:o,g);if(v&&(R.mode="reference",e||T.push("\u4E09\u7EF4\u6D41\u573A\u53D6\u521D\u59CB\u6C34\u4F4D\u548C\u6D41\u91CF\u3002\u5206\u4ED3\u53D8\u5316\u4E0E\u65AD\u7535\u8BF7\u770B\u300C\u6D4B\u8BD5\u300D\u3002")),!v&&o.hydraulics&&h.filter(M=>M.count>1).length>1)throw Error("\u6CF5\u66F2\u7EBF\u53EA\u652F\u6301\u5355\u4E00\u8FDE\u901A\u5FAA\u73AF\u6C34\u57DF");!v&&o.hydraulics&&!R.flowLh&&T.push("\u6CF5\u626C\u7A0B\u4E0D\u8DB3\uFF0C\u5FAA\u73AF\u505C\u6B62");let k=[],P=new Float64Array(y),I=new Float64Array(y*4),L=Math.max(...b);for(let M of o.objects.filter(S=>S.type==="plant"&&S.drag&&!S.disabled)){let S=new Je().setFromEuler(En(M)).invert(),D=Gt(M.size).multiplyScalar(.5),$=Gt(M.position),Z=Gt([0,0,0]);for(let oe of x){Z.fromArray(qe(E,oe)).sub($).applyQuaternion(S).divide(D);let Q=Z.x**2+(Z.y-1)**2+Z.z**2;Q<1&&(I[4*oe]=Math.max(I[4*oe],M.drag*(1-Q*Q)))}}for(let M of A.filter(S=>Rs(S)&&!S.disabled&&S.flow).flatMap(S=>Uu(S,i))){let S=zo(M),D=M.diameter/2,$=Math.max(D,L*1.06),Z=Math.max(D*.82,L*1.25),oe=1e20,Q=-1,le=[],[q,U,ie]=M.position;(q<0||U<0||ie<0||q>n||U>i||ie>r)&&Cs(M.name+" \u4E2D\u5FC3\u5FC5\u987B\u5728\u6C34\u5185\u6216\u8FB9\u754C\u4E0A",M);for(let W of x){let K=(W%d-.5)*b[0]-q,B=((W/m|0)-.5)*b[1]-U,H=((W%m/d|0)-.5)*b[2]-ie,j=K*K+B*B+H*H,Y=K*S[0]+B*S[1]+H*S[2];j<oe&&(oe=j,Q=p[W]-1);let z=Math.max(0,1-(j-Y*Y)/(1.6*$*$))*Math.max(0,1-Y*Y/(1.45*Z*Z));z>0&&le.push([W,z])}let G=le.filter(([W])=>p[W]===Q+1);if((!G.length||Math.sqrt(oe)>Math.max(L*1.3,D))&&Cs(M.name+" \u88AB\u963B\u6321\u6216\u4E0D\u5728\u6D41\u4F53\u533A",M),M.spray&&M.diameter<L*1.9){let W=Is;T.includes(W)||T.push(W)}else M.diameter<L*1.9&&T.push(M.name+" \u7BA1\u5F84\u5C0F\u4E8E\u4E24\u683C\uFF0C\u5C40\u90E8\u5C04\u6D41\u5C06\u88AB\u5C55\u5BBD");let ee=h[Q];M.type==="inlet"&&(ee.in+=M.flow),M.type==="outlet"&&(ee.out+=M.flow),k.push({o:M,active:G,dir:S,r:D,wid:$,depth:Z,reg:ee})}if(e)return{g:E,wet:w,cells:x,src:P,jets:I,filters:g,layer:_,hydraulic:R,loops:v.loops,ports:k,actual:[],warnings:T,volume:0,maxSpeed:0};let O=!!v;for(let[M,S]of h.entries()){if(O){if(Math.abs(S.in-S.out)>1e-8){let D=x.filter($=>p[$]===M+1&&$>=c*m);if(!D.length)throw Error("\u72EC\u7ACB\u6C34\u53E3\u6240\u5728\u6C34\u57DF\u672A\u63A5\u89E6\u9876\u90E8\u6C34\u9762");for(let $ of D)P[$]+=(S.out-S.in)/(3.6*f*D.length);T.push("\u521D\u59CB\u4E09\u7EF4\u53C2\u8003\u573A\u5728\u9876\u90E8\u5747\u644A\u50A8\u6C34\u901A\u91CF\uFF0C\u8FDB\u51FA\u6C34\u53E3\u4FDD\u7559\u8BBE\u5B9A\u6D41\u91CF")}continue}!S.in!=!S.out&&Cs("\u6BCF\u4E2A\u8FDE\u901A\u6C34\u57DF\u90FD\u987B\u540C\u65F6\u6709\u8FDB\u6C34\u548C\u51FA\u6C34\u3002\u8BF7\u68C0\u67E5\u9694\u677F\u3001\u5F00\u53E3\u4E0E\u6C34\u4F4D\u3002\u4EC5\u63A8\u52A8\u7F38\u5185\u6C34\u6D41\u8BF7\u4F7F\u7528\u9020\u6D41\u6CF5\u3002",k.find(D=>D.reg===S&&D.o.type!=="pump")?.o),Math.abs(S.in-S.out)>1e-4&&T.push("\u56FA\u5B9A\u6C34\u91CF\u6A21\u5F0F\u5DF2\u6309\u6BD4\u4F8B\u5C06\u51FA\u6C34\u8C03\u6574\u5230 "+S.in+" L/h")}let X=0,V=[];for(let M of k){let{o:S,active:D,dir:$,r:Z,wid:oe,depth:Q,reg:le}=M,q=S.type==="outlet",U=S.flow*(q&&!O?le.in/le.out:1)*(v||S.type==="pump"||!o.hydraulics?1:R.flowLh/R.ratedLh),ie=D.reduce((W,K)=>W+K[1],0),G=U/3.6/(Math.PI*oe*(S.spray?Math.max(.05,Math.min(Z,oe)):oe));X=Math.max(X,Math.abs(G)),S.type==="inlet"&&(M.inflow=U/3.6/f/ie);let ee=V.find(W=>W.id===S.id);ee?ee.flow+=U:V.push({id:S.id,type:S.type,flow:U,direction:$,...S.spray?{holes:S.spray.holes,subgrid:Z<oe}:{},...S.skimmer!=null?{surfacePct:S.skimmer}:{}});for(let[W,K]of D){S.type!=="pump"&&(P[W]+=(q?-1:1)*U/3.6/f*K/ie);let B=K*Math.abs(G)/Q*(S.skimmer!=null?0:q?1.2:3);I[4*W]+=B;for(let H=0;H<3;H++)I[4*W+1+H]+=B*$[H]*G}}return h.length>1&&T.push("\u68C0\u6D4B\u5230 "+h.length+" \u4E2A\u4E92\u4E0D\u8FDE\u901A\u7684\u6C34\u57DF"),o.settings.motion!=="none"&&o.settings.motion==="rotary"&&o.settings.radius===0&&T.push("\u504F\u5FC3\u534A\u5F84\u4E3A\u96F6\uFF0C\u4EC5\u81EA\u8F6C"),{g:E,wet:w,cells:x,src:P,jets:I,maxSpeed:X,filters:g,layer:_,hydraulic:R,loops:v?.loops||[],ports:k,actual:V,warnings:T,volume:f*x.length/1e3}}function ot(o,e){let[t,n,s]=e.map((r,i)=>Math.floor(r/o.step[i])+1);return t<1||n<1||s<1||t>o.nx||n>o.ny||s>o.nz?0:t+s*o.sx+n*o.sy}function qe(o,e){return[(e%o.sx-.5)*o.step[0],((e/o.sy|0)-.5)*o.step[1],((e%o.sy/o.sx|0)-.5)*o.step[2]]}var Gi=(o,e,t)=>Math.max(e,Math.min(t,o));function $r(o,e){let t=jt(o,o.water,!1,Math.max(.1,(o.water.seconds||180)/12e3)),{tanks:n,links:s}=t,r=n.find(q=>q.id==="main")||n[0],i=q=>q===r||!q.schematic&&q.rect&&q.base===r.base&&q.rect[0]>=0&&q.rect[1]>=0&&q.rect[0]+q.rect[2]<=a.l+1e-4&&q.rect[1]+q.rect[3]<=a.w+1e-4,{g:a,wet:l,cells:c,src:u,jets:d,actual:m,hydraulic:y}=e,{step:[b,w,T],sx:E,sy:C,M:x,ny:p,nx:h,nz:f}=a,g=b*w*T,_=d.slice(),v=c.slice(),A=l.slice(),R=n.map((q,U)=>i(q)?{i:U,t:q,cells:[],top:[]}:null),k=new Map(R.filter(Boolean).map(q=>[q.t.id,q])),P=new Int16Array(C),I=new Map(o.objects.map(q=>[q.id,q]));for(let q=1;q<=f;q++)for(let U=1;U<=h;U++){let ie=1/0;for(let G of R)if(G){let[ee,W,K,B]=G.t.rect||[0,0,a.l,a.w],H=(U-.5)*b,j=(q-.5)*T,Y=(H-Gi(H,ee,ee+K))**2+(j-Gi(j,W,W+B))**2;Y<ie&&(P[U+q*E]=G.i,ie=Y)}}let L=s.flatMap((q,U)=>(q.media||[]).filter(ie=>I.get(ie).networkOnly).map(ie=>{let G=I.get(ie),ee=G.size["xyz".indexOf(G.axis)];return{id:ie,j:U,link:q.id,slope:ua(G),area:G.size.reduce((W,K)=>W*K)/ee}})),O=y.mediaHeadCm/(y.ratedLh||1),X=e.ports.map(q=>({...q,original:q.active})),V=Bs(s,t.frames[0].flow);for(let q of X){if(q.o.type!=="pump"&&!V.has(q.o.id))throw Error("\u8054\u7B97\u9700\u5C06\u6C34\u53E3\u7ED1\u5B9A\u5230\u6C34\u8DEF\uFF1A"+q.o.name);q.chamber=R[P[Gi(Math.floor(q.o.position[0]/b)+1,1,h)+Gi(Math.floor(q.o.position[2]/T)+1,1,f)*E]],m.some(U=>U.id===q.o.id)||m.push({id:q.o.id,type:q.o.type,flow:0,direction:q.dir,...q.o.spray?{holes:q.o.spray.holes,subgrid:q.r<q.wid}:{},...q.o.skimmer!=null?{surfacePct:q.o.skimmer}:{}})}let M="",S=0,D=[],$=-1,Z=new Int32Array(x);function oe(q){S++,c.length=0,l.fill(0),Z.fill(0),D=[];for(let U of R)U&&(U.cells=[],U.top=[]);for(let U of v){let ie=R[P[U%C]],G=Math.floor(U/C);G>q[ie.i]||(l[U]=A[U],c.push(U),ie.cells.push(U),G===q[ie.i]&&ie.top.push(U))}for(let U of c)if(!Z[U]){let ie=[U],G=D.length+1,ee=[];Z[U]=G;for(let W=0;W<ie.length;W++){let K=ie[W];l[K+C]||ee.push(K);for(let B of[1,-1,E,-E,C,-C])l[K+B]&&!Z[K+B]&&(ie.push(K+B),Z[K+B]=G)}D.push({top:ee,balance:0})}for(let U of R)U&&!U.top.length&&U.cells.length&&(U.top=U.cells.filter(ie=>!l[ie+C]));for(let U of X){if(U.active=U.original.filter(([ie])=>l[ie]&&P[ie%C]===U.chamber.i),!U.active.length&&U.chamber.top.length){let[ie,,G]=U.o.position,ee=W=>((W%E-.5)*b-ie)**2+((Math.floor(W%C/E)-.5)*T-G)**2;U.active=[[U.chamber.top.reduce((W,K)=>ee(W)<=ee(K)?W:K),1]]}U.sum=U.active.reduce((ie,G)=>ie+G[1],0)}e.volume=g*c.length/1e3}function Q(q){return Bl(t,Math.min(q,t.seconds))}function le(q){let U=Q(q),ie=U.depth.map(z=>z<=1e-7?0:Gi(Math.round(z/w),1,p)),G=ie.join(","),ee=G!==M;ee&&(M=G,oe(ie));let W=Bs(s,U.flow),K=0,B=new Float64Array(n.length);for(let z of D)z.balance=0;u.fill(0),d.set(_);let H=(z,te)=>{u[z]+=te/g,D[Z[z]-1].balance+=te};for(let z=0;z<s.length;z++){let te=s[z],J=k.get(te.from),ce=k.get(te.to),re=U.flow[z]/3.6;if(J&&(B[J.i]-=re),ce&&(B[ce.i]+=re),re&&J&&ce&&J!==ce&&!te.intake&&!te.returnId&&J.top.length&&ce.top.length&&Z[J.top[0]]!==Z[ce.top[0]])for(let[fe,Se,ae]of[[J,ce,-re],[ce,J,re]]){let[he,ue,xe,ve]=Se.t.rect,Ee=ze=>{let[Ve,,lt]=qe(a,ze);return(Ve-Gi(Ve,he,he+xe))**2+(lt-Gi(lt,ue,ue+ve))**2},Ce=fe.top.reduce((ze,Ve)=>Math.min(ze,Ee(Ve)),1/0),Oe=fe.top.filter(ze=>Ee(ze)<=Ce+.001);for(let ze of Oe)H(ze,ae/Oe.length)}}for(let z of R)if(z?.top.length&&B[z.i])for(let te of z.top)H(te,-B[z.i]/z.top.length);for(let z of m)z.flow=W.get(z.id)??I.get(z.id).flow;e.ports=[];for(let z of X){let{o:te,active:J,dir:ce,wid:re,r:fe,depth:Se,sum:ae}=z,he=(W.get(te.id)??1)*te.flow;if(!he||!J.length)continue;let ue=te.type==="outlet",xe=he/3.6/(Math.PI*re*(te.spray?Math.max(.05,Math.min(re,fe)):re));K=Math.max(K,Math.abs(xe)),z.inflow=te.type==="inlet"&&he>0?he/3.6/g/ae:0,e.ports.push(he<0?{...z,o:{...te,type:ue?"inlet":"outlet"}}:z);for(let[ve,Ee]of J){te.type!=="pump"&&H(ve,(ue?-1:1)*he/3.6*Ee/ae);let Ce=Ee*Math.abs(xe)/Se*(te.skimmer!=null?0:ue?1.2:3);d[4*ve]+=Ce;for(let Oe=0;Oe<3;Oe++)d[4*ve+1+Oe]+=Ce*ce[Oe]*xe}}let j=0;for(let{top:z,balance:te}of D)if(z.length&&Math.abs(te)>1e-8){j+=Math.abs(te);for(let J of z)u[J]-=te/(g*z.length)}let Y=s.findIndex(z=>z.type==="pump"||z.type==="loop");return y.flowLh=Y<0?m.reduce((z,te)=>z+(te.type==="inlet"?te.flow:0),0):U.flow[Y],e.externalMedia=L.map(({id:z,j:te,link:J,slope:ce,area:re})=>{let fe=U.flow[te];return{id:z,link:J,networkOnly:!0,flowLh:fe,normalCms:fe/(3.6*re),headCm:ce*Math.abs(fe)/3.6}}),y.mediaHeadCm=e.externalMedia.reduce((z,te)=>z+te.headCm,O*y.flowLh),y.mode="coupled",e.maxSpeed=K,$=q,{version:S,changed:ee,next:U.next,correctionLh:j*3.6}}return{model:t,at:Q,update:le,get lastTime(){return $}}}function Bu(o={}){let{flow:e=600,level:t=36,gap:n=4,crest:s=32,depth:r=15,angle:i=-12}=o,a=r,l=[];if(!(a>=10&&a<=22&&n>=1&&n<=12&&s>n&&s<t&&t<=40&&t>=15))throw Error("\u8BF7\u68C0\u67E5\u80CC\u6EE4\u6DF1\u5EA6\u3001\u5E95\u7F1D\u3001\u7FFB\u6C34\u677F\u9AD8\u5EA6\u4E0E\u6C34\u4F4D");let c=(d,m,y,b,w,T,E,C,x,p)=>l.push({id:d,type:"box",name:m,position:[y+T/2,b+E/2,w+C/2],size:[T,E,C],color:x,style:p}),u=(d,m,y,b,w,T)=>c(d,m,y,b,a,w,T,1,"#416679","divider");u("wallLeft","\u8FDB\u6C34\u7A97\u5DE6\u6846",0,0,2,40),u("sill","\u8FDB\u6C34\u7A97\u4E0B\u6CBF",2,0,12,t-4),u("wallMain","\u4E3B\u7F38\u9694\u677F",14,0,46,40);for(let[d,m]of[16,39].entries())c("under"+d,"\u4E0B\u901A\u677F "+(d+1),m,n,0,1,40-n,a,"#15567d","under"),c("over"+d,"\u4E0A\u7FFB\u677F "+(d+1),m+5,0,0,1,s,a,"#009585","over");return l.push({id:"return",name:"\u4E3B\u7F38\u56DE\u6C34",type:"inlet",position:[53,t-4,a+4],rotation:[0,-138,i],diameter:3.6,flow:e,style:"return"},{id:"pickup",name:"\u6CF5\u4ED3\u5438\u6C34",type:"outlet",position:[52,5,a/2],rotation:[0,0,90],diameter:5,flow:e,style:"pickup"}),{name:"\u4E09\u4ED3\u80CC\u6EE4\u7F38 \xB7 60 \xD7 40 \xD7 40",rear:!0,domain:{shape:"box",size:[60,40,40],level:t},settings:{resolution:60},objects:l}}function Yr(o){if(o.preset==="rear")return Dt(Bu(o));let e=wi(o.preset||"tank");if(o.preset==="filtered"){if(o.clogging!=null&&(e.objects.find(t=>t.id==="pad").clogging=o.clogging),o.settling!=null&&(e.tracking.settling=o.settling),o.flow!=null)for(let t of e.objects)(t.type==="inlet"||t.type==="outlet")&&(t.flow=o.flow)}else if(e.machine){o.volumeMl&&(e.domain.level=o.volumeMl/(Math.PI*.8*.8));for(let t of["radius","angle","frequency","duration"])o[t]!=null&&(e.settings[t]=o[t])}else{let[t,n,s]=e.domain.size,r=[o.length??t,o.height??n,o.width??s],i=o.level??r[1]*e.domain.level/n;Fu(e,{...e.domain,size:r,level:i}),o.bare&&(e.objects=e.objects.filter(c=>["inlet","outlet"].includes(c.type)));let a=e.objects.find(c=>c.type==="inlet"),l=e.objects.find(c=>c.type==="outlet");for(let c of[a,l])if(c){if(o.flow!=null&&(c.flow=o.flow),e.ui?.scaleLayout){c.spray?(c.spray.length=o.span??c.spray.length,c.spray.holes=o.holes??c.spray.holes,c.rotation[2]=o.elevation??c.rotation[2],c.diameter=o.holeDiameter??c.diameter):c.skimmer=o.skimmer??c.skimmer;continue}o.diameter!=null&&(c.diameter=o.diameter);let u=c===a?o.inlet:o.outlet;if(u&&!["left-high","left-low","right-high","right-low"].includes(u))throw Error("\u6C34\u53E3\u4F4D\u7F6E\u5E94\u4E3A left-high, left-low, right-high, right-low");let d=u?u.startsWith("right"):c===l,m=u?u.endsWith("high"):c===a;(u||o.level!=null||o.bare)&&(c.position=[r[0]*(d?.92:.08),i*(m?.82:.34),r[2]*(m?.36:.62)],c.rotation=[0,d===(c===a)?180:0,c===a?m?-6:6:0])}if(o.drag!=null)for(let c of e.objects)c.type==="plant"&&(c.drag=o.drag);if(o.probes){if(!Number.isInteger(o.probes)||o.probes<1||o.probes>30)throw Error("\u6D4B\u70B9\u6570\u91CF\u8303\u56F4 1\u201330");for(let c=0;c<o.probes;c++)e.objects.push({id:"probe-"+(c+1),type:"probe",name:"\u6D4B\u70B9 "+(c+1),position:[r[0]*(c+1)/(o.probes+1),i*.62,r[2]*.75]})}}return o.name&&(e.name=o.name),Dt(e)}function Zr(o){let e=o.trim().toLowerCase(),t=i=>{let a=e.match(i);return a?Number(a[1]):void 0};if(/no[3₃]|试管|反应管/.test(e))return{preset:"no3",volumeMl:t(/([\d.]+)\s*(?:ml|毫升)/),frequency:t(/([\d.]+)\s*(?:hz|赫兹)/),angle:t(/([\d.]+)\s*[度°]/),duration:t(/([\d.]+)\s*(?:s|秒)/)};let n=e.match(/([\d.]+)\s*[x×*]\s*([\d.]+)\s*[x×*]\s*([\d.]+)/);if(/背滤/.test(e)){if(n&&(+n[1]!=60||+n[2]!=40||+n[3]!=40))throw Error("\u80CC\u6EE4\u5FEB\u6377\u6A21\u677F\u9002\u7528 60 \xD7 40 \xD7 40 cm\uFF0C\u5176\u4ED6\u5C3A\u5BF8\u8BF7\u7528\u9879\u76EE JSON");return{preset:"rear",depth:t(/背滤(?:净深|深|宽)\s*([\d.]+)/),gap:t(/底缝\s*([\d.]+)/),crest:t(/板高\s*([\d.]+)/),level:t(/水(?:位|深)\s*([\d.]+)/),flow:t(/流量\s*([\d.]+)/)}}let s=/尼特利|我的(?:鱼|草)?缸|雨淋管/.test(e);if(!s&&!n&&!/缸|水槽|水位|流量|水口/.test(e))throw Error("\u8BF7\u53C2\u8003\u4E0A\u65B9\u683C\u5F0F\uFF0C\u590D\u6742\u9879\u76EE\u8BF7\u4F7F\u7528 Agent JSON");let r=i=>{let a=e.match(new RegExp("([\u5DE6\u53F3][\u4E0A\u4E0B])(?:\u65B9|\u4FA7)?(?:"+i+"\u6C34|"+i+"\u53E3)|"+i+"\u6C34(?:\u53E3)?(?:\u5728|\u653E\u5728)?([\u5DE6\u53F3][\u4E0A\u4E0B])")),l=a?.[1]||a?.[2];return l?(l[0]==="\u53F3"?"right":"left")+"-"+(l[1]==="\u4E0A"?"high":"low"):void 0};return{preset:s?"mytank":"tank",name:s?void 0:"\u81EA\u5B9A\u4E49\u9C7C\u7F38",elevation:/水平/.test(e)?0:t(/(?:仰角|上仰|仰|向上)\s*(-?[\d.]+)/)??(/(?:下倾|向下)\s*([\d.]+)/.test(e)?-t(/(?:下倾|向下)\s*([\d.]+)/):void 0),skimmer:/(?:表吸|除油膜)关闭|关闭(?:表吸|除油膜)/.test(e)?0:t(/(?:表吸|除油膜)\s*([\d.]+)/),holes:t(/(\d+)\s*孔(?!径)/),holeDiameter:t(/孔径\s*([\d.]+)\s*(?:mm|毫米)/)?t(/孔径\s*([\d.]+)/)/10:t(/孔径\s*([\d.]+)/),length:n?+n[1]:t(/长\s*([\d.]+)/),width:n?+n[2]:t(/宽\s*([\d.]+)/),height:n?+n[3]:t(/高\s*([\d.]+)/),level:t(/水(?:位|深)\s*([\d.]+)/),flow:t(/流量\s*([\d.]+)/)??t(/([\d.]+)\s*(?:l\/h|升每小时)/),diameter:t(/(?:管径|口径)\s*([\d.]+)/),bare:/裸缸|空缸|无造景/.test(e),probes:t(/(\d+)\s*个?测点/),inlet:r("\u8FDB"),outlet:r("\u51FA")}}var Rn=o=>o!==null&&typeof o=="object"&&!Array.isArray(o),Xo=Number.isFinite,qo=o=>Array.isArray(o)&&o.length>12?"["+o.length+" \u9879]":Rn(o)?o.id?"ID "+String(o.id).slice(0,64):"\u5BF9\u8C61":typeof o=="string"?o.slice(0,150):Array.isArray(o)?o.map(e=>Rn(e)||Array.isArray(e)?"\u2026":qo(e)):o;function zu({keyword:o,params:e,message:t}){switch(o){case"required":return"\u7F3A\u5C11\u5FC5\u586B\u5B57\u6BB5 "+e.missingProperty;case"type":return"\u671F\u671B\u7C7B\u578B "+e.type;case"minimum":case"maximum":case"exclusiveMinimum":return"\u6570\u503C\u5E94\u6EE1\u8DB3 "+e.comparison+" "+e.limit;case"minItems":return"\u81F3\u5C11\u9700\u8981 "+e.limit+" \u9879";case"maxItems":return"\u6700\u591A\u5141\u8BB8 "+e.limit+" \u9879";case"enum":return"\u5141\u8BB8\u503C "+JSON.stringify(e.allowedValues);case"const":return"\u8981\u6C42\u503C "+JSON.stringify(e.allowedValue);case"pattern":return"\u683C\u5F0F\u4E0D\u5339\u914D "+e.pattern;default:return t}}var Vu="\u6CBF\u524D\u540E\u65B9\u5411\u53D6\u5E73\u5747\u3002\u8BF7\u8F93\u5165\u4E24\u4E2A\u6570\u503C [\u8D77\u70B9,\u7EC8\u70B9]\uFF0C\u5355\u4F4D cm\uFF0C\u8D77\u70B9\u5C0F\u4E8E\u7EC8\u70B9\u4E14\u533A\u95F4\u4E0E\u6C34\u57DF\u76F8\u4EA4\u3002";function jo(o){return JSON.parse(o.trim().replace(/^```(?:json)?\s*|\s*```$/gi,""))}function Ns(o,e){let t=[],n={format:"FlowLab/diagnostics/1",projectVersion:1,status:"ok",issues:t},s,r,i,a,l=(g,_,v,A,R,k={})=>{t.push({severity:g,code:_,path:v,message:A,actual:qo(R),...k})};function c(){return n.status=t.some(g=>g.severity==="error")?"blocked":t.some(g=>g.severity==="repair")?"review":"ok",{report:n,candidate:n.status==="blocked"?void 0:s,preview:r,alternative:a,seconds:i}}let u;try{u=typeof o=="string"?jo(o):Hi(o)}catch(g){let _=g.message.match(/line (\d+) column (\d+)/);return l("error","json.syntax","/",g.message,void 0,_?{line:+_[1],column:+_[2]}:{}),c()}let d;try{if(!Rn(u))throw Error("\u8BF7\u63D0\u4F9B\u5B8C\u6574\u9879\u76EE\u6216\u4FEE\u6539\u6307\u4EE4\u5BF9\u8C61");if(i=u.seconds,i!=null&&(!Xo(i)||i<0||i>180))throw Error("seconds \u5E94\u4E3A 0 \u5230 180 \u4E4B\u95F4\u7684\u6570\u5B57");if("version"in u||"objects"in u)d=u;else if(Rn(u.scene)&&Object.keys(u).length===1)d=u.scene;else{if(!["scene","template","domain","settings","design","description","ops","values","measurements","controls","ui","name","tracking","hydraulics","water"].some(g=>Object.hasOwn(u,g)))throw Error("\u6CA1\u6709\u627E\u5230\u9879\u76EE\u5B57\u6BB5\u6216\u4FEE\u6539\u6307\u4EE4");(u.design||u.description)&&(u.scene=Yr(u.design||Zr(u.description)),delete u.template),d=Go(e,u)}}catch(g){return l("error","request.invalid","/",g.message),c()}n.name=typeof d.name=="string"?d.name.slice(0,70):"\u65B0\u5EFA\u5B9E\u9A8C";let m={objects:new Set,controls:new Set,measurements:new Set},y=new Set,b=(g,_,v,A,R)=>{m[g].has(_)||(m[g].add(_),l("repair",g+".omit",A||"/"+g+"/"+_,v,R??d[g]?.[_],{action:"\u672C\u6B21\u5BFC\u5165\u8DF3\u8FC7\u8BE5\u9879",id:qo(d[g]?.[_]?.id??R?.id)}))};function w(g,_,v,A,R="\u672C\u6B21\u5BFC\u5165\u5FFD\u7565\u8BE5\u5B57\u6BB5"){Object.hasOwn(g,_)&&(l("repair","optional.omit",v,A,g[_],{action:R}),delete g[_])}let T=d.ui?.profile?.z,E=d.domain?.size?.[2];if(Rn(d.ui?.profile)&&!(Array.isArray(T)&&T.length===2&&T.every(Xo)&&T[0]<T[1]&&T[1]>0&&T[0]<E)){let g=Array.isArray(T)&&T.length>=2&&T.length<=1e3&&T.every(Xo)?[Math.min(...T),Math.max(...T)]:null;g&&g[0]<g[1]&&g[0]>=0&&g[1]<=E?(l("repair","profile.range","/ui/profile/z",Vu,T,{action:"\u6309\u6700\u5C0F\u503C\u548C\u6700\u5927\u503C\u53D6\u8303\u56F4",suggested:g}),d.ui.profile.z=g,a="omitProfile"):(l("repair","profile.invalid","/ui/profile/z",Vu,T,{action:"\u672C\u6B21\u4E0D\u52A0\u8F7D\u5256\u9762"}),delete d.ui.profile)}if(!kn(d))for(let g of kn.errors){if(g.keyword==="if")continue;let _=g.keyword==="required"?g.instancePath+"/"+g.params.missingProperty:g.instancePath||"/",v=_.split("/").slice(1),[A,R,k]=v,P=v.reduce((L,O)=>L?.[O],d),I=zu(g);if(A==="ui"){if(!R){w(d,"ui","/ui",I);continue}R==="profile"&&k==="labels"&&Rn(d.ui.profile)?w(d.ui.profile,"labels","/ui/profile/labels",I):w(d.ui,R,"/ui/"+R,I)}else["measurements","controls"].includes(A)?R?d[A]&&b(A,+R,I,_,P):w(d,A,_,I):A==="objects"&&R!=null&&["color","opacity","hidden"].includes(k)?w(d.objects[R],k,_,I,"\u4F7F\u7528\u9ED8\u8BA4\u663E\u793A\u6837\u5F0F"):A==="objects"&&d.objects?.[R]?.type==="probe"?b(A,+R,I,_,P):y.has(_)||(y.add(_),l("error","schema."+g.keyword,_,I,P))}if(t.some(g=>g.severity==="error"))return c();d.ui?.camera&&Math.hypot(...d.ui.camera)===0&&w(d.ui,"camera","/ui/camera","\u76F8\u673A\u65B9\u5411\u4E0D\u80FD\u662F\u96F6\u5411\u91CF");let C=new Set(["domain"]);for(let[g,_]of d.objects.entries())_.id&&C.has(_.id)&&l("error","object.duplicate","/objects/"+g+"/id","\u5BF9\u8C61 ID \u91CD\u590D\u6216\u4FDD\u7559\uFF0C\u8BF7\u540C\u65F6\u68C0\u67E5\u7ED1\u5B9A\u5F15\u7528",_.id),_.id&&C.add(_.id);if(d.domain.level>d.domain.size[1]&&l("error","domain.level","/domain/level","\u6C34\u4F4D\u8D85\u8FC7\u5BB9\u5668\u9AD8\u5EA6 "+d.domain.size[1]+" cm",d.domain.level),t.some(g=>g.severity==="error"))return c();let{controls:x,measurements:p,...h}=d,f=d.objects.map((g,_)=>_).filter(g=>!m.objects.has(g));m.objects.size&&(h.objects=f.map(g=>d.objects[g]));try{s=Dt(h);for(let[g,_]of[["measurements",p],["controls",x]]){if(!_)continue;let v=s[g]=[];for(let[A,R]of _.entries())if(!m[g].has(A)){g==="measurements"&&(R.id??="meter-"+(A+1)),v.push(R);try{Gs(s)}catch(k){v.pop(),b(g,A,k.message,void 0,R)}}}if(!kn(s))throw Error(zu(kn.errors[0]))}catch(g){return l("error","project.invalid","/",g.message),c()}try{let g=jr(s,qt(s));qt(s)&&$r(s,g).update(0);let{g:_,wet:v,cells:A,actual:R,volume:k,warnings:P}=g;n.summary={objects:s.objects.length,measurements:s.measurements.length,controls:s.controls.length,grid:[_.nx,_.ny,_.nz],fluidCells:A.length,volumeL:k,ports:R};for(let I of P)I!==Is&&l("warning","grid.warning","/objects",I);if(P.includes(Is))for(let I of R.filter(L=>L.subgrid)){let L=s.objects.findIndex(X=>X.id===I.id),O=s.objects[L];O.diameter>=Math.max(..._.step)*1.9||l("warning","spray.subgrid","/objects/"+f[L]+"/diameter","\u5355\u5B54\u76F4\u5F84 "+O.diameter+" cm\uFF0C\u6700\u5927\u7F51\u683C\u8FB9\u957F "+Number(Math.max(..._.step).toFixed(4))+" cm\u3002"+Is,O.diameter,{id:O.id})}for(let[I,L]of s.objects.entries())L.type==="probe"&&!L.disabled&&!v[ot(_,L.position)]&&l("warning","probe.dry","/objects/"+f[I]+"/position","\u6D4B\u70B9\u843D\u5728\u6C34\u57DF\u5916\u6216\u5B9E\u4F53\u5185\uFF0C\u8BFB\u6570\u5C06\u4E3A\u7A7A",L.position,{id:L.id})}catch(g){let _=s.objects.findIndex(v=>v.id===g.portId);l("error","grid.blocked",_<0?"/domain":"/objects/"+f[_]+"/position",g.message,s.objects[_]?.position,{id:g.portId}),r=s}return c()}var Me={type:"number"},vt={type:"string"},St={type:"boolean"},me=(o,e,t="number")=>({type:t,minimum:o,maximum:e}),$e={type:"number",exclusiveMinimum:0},Xe=(o,e,t=e)=>({type:"array",items:o,minItems:e,maxItems:t}),Ye=(o,e=[])=>({type:"object",properties:o,required:e}),Ls=o=>({$ref:"#/$defs/"+o}),bt={type:"string",pattern:"^[a-zA-Z0-9_.-]{1,64}$"},Pn=Xe(Me,3),Hu=Xe($e,3),Kr=(o,...e)=>({if:{properties:{type:{const:o}},required:["type"]},then:{required:e}}),Ym=Ye({scope:{enum:["object","domain","settings","measurement","link"]},id:bt,field:{type:"string",pattern:"^(area|limitArea|crest|cutoff|cd|sill|flow|diameter|drag|resistance|clogging|capturePct|skimmer|inner|width|height|resolution|level|frequency|angle|amplitude|radius|duration|spray\\.(holes|length|bodyRadius)|(center|position|rotation|size)\\.[012]|keyframes\\.[0-9]+\\.(time|ax|az|omega|alpha))$"},scale:{type:"number",not:{const:0}},offset:Me},["field"]),Gu={name:vt,disabled:St,hidden:St,id:bt},Wu=Ye({...Gu,type:{enum:["media","inlet","outlet","pump","box","cylinder","cone","sphere","rock","plant","polygon","pipe","mesh","probe"]},role:{enum:["solid","void","water","reference"]},position:Pn,size:Xe(me(1e-4,1e5),3),rotation:Pn,networkOnly:St,material:{enum:["floss","sponge","rings","custom"]},axis:{enum:["x","y","z"]},resistance:me(0,500),clogging:me(0,100),capturePct:me(0,100),flow:me(0,1e8),diameter:me(1e-4,1e4),inner:me(.01,.99),color:{type:"string",pattern:"^#[0-9a-fA-F]{6}$"},opacity:me(0,1),drag:me(0,100),skimmer:me(0,100),spray:Ye({holes:me(2,60,"integer"),length:me(.1,1e4),bodyRadius:me(.01,1e3)},["holes","length"]),points:Xe(Xe(Me,2),3,999),vertices:Xe(Me,9,27e5)},["type"]);Wu.allOf=[Kr("mesh","vertices"),Kr("polygon","points"),{if:{required:["spray"]},then:{properties:{type:{const:"inlet"}}}},{if:{required:["skimmer"]},then:{properties:{type:{const:"outlet"}}}}];var Xu=Ye({...Gu,type:{enum:["flowSection","speedRegion"]},center:Pn,normal:{enum:[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]]},width:$e,height:$e,size:Hu,track:bt},["type","center"]);Xu.allOf=[Kr("flowSection","normal","width","height"),Kr("speedRegion","size")];var qu=Ye({surface:{enum:["auto","fixed","wave"]},resolution:me(16,90),motion:{enum:["none","rotary","x","z","orbit","timeline"]},frequency:me(0,20),angle:me(0,90),radius:me(0,200),amplitude:me(0,200),duration:me(0,600),coarse:St,loop:St,keyframes:Xe(Ye({time:{type:"number",minimum:0},ax:Me,az:Me,omega:Me,alpha:Me},["time"]),2,5e3)});qu.allOf=[{if:{required:["motion"],properties:{motion:{const:"timeline"}}},then:{required:["keyframes"]}}];var Zm=Ye({name:vt,note:vt,z:{...Xe(Me,2),description:"\u4EC5\u4E24\u4E2A\u7AEF\u70B9 [\u8D77\u70B9,\u7EC8\u70B9]\uFF0C\u6CBF Z \u8F74\u4ECE\u540E\u5411\u524D\u53D6\u5E73\u5747\uFF0C\u5355\u4F4D cm\u3002\u8D77\u70B9\u5C0F\u4E8E\u7EC8\u70B9\uFF0C\u533A\u95F4\u987B\u4E0E\u6C34\u57DF\u76F8\u4EA4\u3002"},labels:{type:"array",items:Ye({x:Me,y:Me,text:vt},["x","text"])}},["z"]),Jr={$schema:"https://json-schema.org/draft/2020-12/schema",$id:"urn:flowlab:project:1",title:"FlowLab \u9879\u76EE v1",description:"\u5B8C\u6574\u9879\u76EE\uFF0C\u5398\u7C73\u3001\u79D2\u3001\u5EA6\u3001L/h\u3002\u539F\u70B9\u5728\u5DE6\u540E\u4E0B\uFF0CX \u5411\u53F3\u3001Y \u5411\u4E0A\u3001Z \u5411\u524D\u3002\u4F4D\u7F6E\u662F\u4E2D\u5FC3\uFF0C\u5C3A\u5BF8\u4E3A\u957F\u3001\u9AD8\u3001\u5BBD\u3002\u5F15\u7528\u3001\u8FDE\u901A\u6027\u548C\u51E0\u4F55\u7EA6\u675F\u53E6\u7528 diagnose \u68C0\u67E5\u3002",...Ye({version:{const:1},name:vt,domain:Ye({shape:{enum:["box","cylinder","custom"]},size:Xe(me(.01,1e5),3),level:me(.001,1e5)},["shape","size","level"]),water:Ye({coupled:St,particles:St,preset:{enum:["hob","tray","sidebox","rearbox","loop","ports","rear","sump","siphon","backpack","custom"]},seconds:me(.1,3600),warnCm:me(0,1e3),stopAt:me(0,3600),restartAt:me(0,3600),area:$e,flow:me(0,1e7),capturePct:me(0,100),cutoff:Me,base:Me,sumpArea:$e,sumpHeight:$e,sumpLevel:Me,uDiameter:$e,boxArea:$e,retention:Me,mouth:Me,diameter:$e,width:$e,crest:Me,primed:St,breakLevel:Me,returnDiameter:me(0,500),tanks:Xe(Ye({id:bt,name:vt,rect:Xe(Me,4),round:St,schematic:St,area:$e,height:$e,base:Me,level:Me},["id","area","height","level"]),1,32),links:Xe(Ye({id:bt,type:{enum:["fill","drain","loop","pump","opening","weir","siphon","backflow"]},from:bt,to:bt,intake:bt,returnId:bt,reverseId:bt,path:Xe(Pn,2,64),diameter:$e,length:Me,lossK:Me,friction:Me,flow:Me,cutoff:Me,cd:Me,area:$e,sill:Me,height:$e,width:$e,crest:Me,limitArea:$e,wetBoth:St,capturePct:Me,primed:St,media:Xe(bt,0,32)},["id","type"]),0,80)},["preset"]),hydraulics:Ye({curve:Xe(Xe(me(0,1e6),2),2,32),staticHead:me(0,1e5),pipeHead:me(0,1e5)},["curve"]),tracking:Ye({count:me(1,3e3,"integer"),seconds:me(.1,300),seed:me(0,2147483647,"integer"),release:{enum:["volume","point","bottom"]},center:Pn,size:Hu,settling:me(0,50),lift:me(0,100),entry:vt,returnId:vt}),objects:Xe(Ls("geometry"),0,350),settings:Ls("settings"),measurements:Xe(Ls("measure"),0,100),controls:Xe(Ls("control"),0,80),values:{type:"object",additionalProperties:Me},ui:Ye({title:vt,hint:vt,display:{enum:["lines","particles","slice","vectors","off"]},plane:Ye({axis:{enum:["x","y","z","free","average"]},at:me(0,100),yaw:me(-180,180),tilt:me(-90,90),heat:{enum:["speed","slow","none"]},density:me(6,45,"integer"),length:me(.5,1.6)}),locate:{enum:["min","max"]},seconds:{...$e,maximum:180},camera:Pn,profile:Ls("profile"),storage:vt,referenceFlow:bt})},["domain","objects"]),$defs:{geometry:Wu,settings:qu,measure:Xu,profile:Zm,control:Ye({id:bt,label:vt,unit:vt,min:Me,max:Me,targets:Xe(Ym,1,350)},["id","targets"])}};import{existsSync as fg,readFileSync as ks,writeFileSync as Xi,renameSync as pg}from"node:fs";import{resolve as Al,dirname as mg,join as El}from"node:path";import{fileURLToPath as gg}from"node:url";import{createInterface as yg}from"node:readline";var Qr=class extends ft{constructor(e){super(e)}load(e,t,n,s){let r=this,i=new Ht(this.manager);i.setPriority(this.priority),i.setCache(this.cache),i.setPath(this.path),i.setResponseType("arraybuffer"),i.setRequestHeader(this.requestHeader),i.setWithCredentials(this.withCredentials),i.load(e,function(a){try{t(r.parse(a))}catch(l){s?s(l):console.error(l),r.manager.itemError(e)}},n,s)}parse(e){function t(c){let u=new DataView(c),d=32/8*3+32/8*3*3+16/8,m=u.getUint32(80,!0);if(80+32/8+m*d===u.byteLength)return!0;let b=[115,111,108,105,100];for(let w=0;w<5;w++)if(n(b,u,w))return!1;return!0}function n(c,u,d){for(let m=0,y=c.length;m<y;m++)if(c[m]!==u.getUint8(d+m))return!1;return!0}function s(c){let u=new DataView(c),d=u.getUint32(80,!0),m,y,b,w=!1,T,E,C,x,p;for(let R=0;R<=70;R++)u.getUint32(R,!1)==1129270351&&u.getUint8(R+4)==82&&u.getUint8(R+5)==61&&(w=!0,T=new Float32Array(d*3*3),E=u.getUint8(R+6)/255,C=u.getUint8(R+7)/255,x=u.getUint8(R+8)/255,p=u.getUint8(R+9)/255);let h=84,f=50,g=new De,_=new Float32Array(d*3*3),v=new Float32Array(d*3*3),A=new de;for(let R=0;R<d;R++){let k=h+R*f,P=u.getFloat32(k,!0),I=u.getFloat32(k+4,!0),L=u.getFloat32(k+8,!0);if(w){let O=u.getUint16(k+48,!0);(O&32768)===0?(m=(O&31)/31,y=(O>>5&31)/31,b=(O>>10&31)/31):(m=E,y=C,b=x)}for(let O=1;O<=3;O++){let X=k+O*12,V=R*3*3+(O-1)*3;_[V]=u.getFloat32(X,!0),_[V+1]=u.getFloat32(X+4,!0),_[V+2]=u.getFloat32(X+8,!0),v[V]=P,v[V+1]=I,v[V+2]=L,w&&(A.setRGB(m,y,b,Be),T[V]=A.r,T[V+1]=A.g,T[V+2]=A.b)}}return g.setAttribute("position",new We(_,3)),g.setAttribute("normal",new We(v,3)),w&&(g.setAttribute("color",new We(T,3)),g.hasColors=!0,g.alpha=p),g}function r(c){let u=new De,d=/solid([\s\S]*?)endsolid/g,m=/facet([\s\S]*?)endfacet/g,y=/solid\s(.+)/,b=0,w=/[\s]+([+-]?(?:\d*)(?:\.\d*)?(?:[eE][+-]?\d+)?)/.source,T=new RegExp("vertex"+w+w+w,"g"),E=new RegExp("normal"+w+w+w,"g"),C=[],x=[],p=[],h=new F,f,g=0,_=0,v=0;for(;(f=d.exec(c))!==null;){_=v;let A=f[0],R=(f=y.exec(A))!==null?f[1]:"";for(p.push(R);(f=m.exec(A))!==null;){let I=0,L=0,O=f[0];for(;(f=E.exec(O))!==null;)h.x=parseFloat(f[1]),h.y=parseFloat(f[2]),h.z=parseFloat(f[3]),L++;for(;(f=T.exec(O))!==null;)C.push(parseFloat(f[1]),parseFloat(f[2]),parseFloat(f[3])),x.push(h.x,h.y,h.z),I++,v++;L!==1&&console.error("THREE.STLLoader: Something isn't right with the normal of face number "+b),I!==3&&console.error("THREE.STLLoader: Something isn't right with the vertices of face number "+b),b++}let k=_,P=v-_;u.userData.groupNames=p,u.addGroup(k,P,g),g++}return u.setAttribute("position",new we(C,3)),u.setAttribute("normal",new we(x,3)),u}function i(c){return typeof c!="string"?new TextDecoder().decode(c):c}function a(c){if(typeof c=="string"){let u=new Uint8Array(c.length);for(let d=0;d<c.length;d++)u[d]=c.charCodeAt(d)&255;return u.buffer||u}else return c}let l=a(e);return t(l)?s(l):r(i(e))}};var Km=/^[og]\s*(.+)?/,Jm=/^mtllib /,Qm=/^usemtl /,eg=/^usemap /,ea=/\s+/,ju=new F,$o=new F,$u=new F,Yu=new F,At=new F,ta=new de;function tg(){let o={objects:[],object:{},vertices:[],normals:[],colors:[],uvs:[],materials:{},materialLibraries:[],startObject:function(e,t){if(this.object&&this.object.fromDeclaration===!1){this.object.name=e,this.object.fromDeclaration=t!==!1;return}let n=this.object&&typeof this.object.currentMaterial=="function"?this.object.currentMaterial():void 0;if(this.object&&typeof this.object._finalize=="function"&&this.object._finalize(!0),this.object={name:e||"",fromDeclaration:t!==!1,geometry:{vertices:[],normals:[],colors:[],uvs:[],hasUVIndices:!1},materials:[],smooth:!0,startMaterial:function(s,r){let i=this._finalize(!1);i&&(i.inherited||i.groupCount<=0)&&this.materials.splice(i.index,1);let a={index:this.materials.length,name:s||"",mtllib:Array.isArray(r)&&r.length>0?r[r.length-1]:"",smooth:i!==void 0?i.smooth:this.smooth,groupStart:i!==void 0?i.groupEnd:0,groupEnd:-1,groupCount:-1,inherited:!1,clone:function(l){let c={index:typeof l=="number"?l:this.index,name:this.name,mtllib:this.mtllib,smooth:this.smooth,groupStart:0,groupEnd:-1,groupCount:-1,inherited:!1};return c.clone=this.clone.bind(c),c}};return this.materials.push(a),a},currentMaterial:function(){if(this.materials.length>0)return this.materials[this.materials.length-1]},_finalize:function(s){let r=this.currentMaterial();if(r&&r.groupEnd===-1&&(r.groupEnd=this.geometry.vertices.length/3,r.groupCount=r.groupEnd-r.groupStart,r.inherited=!1),s&&this.materials.length>1)for(let i=this.materials.length-1;i>=0;i--)this.materials[i].groupCount<=0&&this.materials.splice(i,1);return s&&this.materials.length===0&&this.materials.push({name:"",smooth:this.smooth}),r}},n&&n.name&&typeof n.clone=="function"){let s=n.clone(0);s.inherited=!0,this.object.materials.push(s)}this.objects.push(this.object)},finalize:function(){this.object&&typeof this.object._finalize=="function"&&this.object._finalize(!0)},parseVertexIndex:function(e,t){let n=parseInt(e,10);return(n>=0?n-1:n+t/3)*3},parseNormalIndex:function(e,t){let n=parseInt(e,10);return(n>=0?n-1:n+t/3)*3},parseUVIndex:function(e,t){let n=parseInt(e,10);return(n>=0?n-1:n+t/2)*2},addVertex:function(e,t,n){let s=this.vertices,r=this.object.geometry.vertices;r.push(s[e+0],s[e+1],s[e+2]),r.push(s[t+0],s[t+1],s[t+2]),r.push(s[n+0],s[n+1],s[n+2])},addVertexPoint:function(e){let t=this.vertices;this.object.geometry.vertices.push(t[e+0],t[e+1],t[e+2])},addVertexLine:function(e){let t=this.vertices;this.object.geometry.vertices.push(t[e+0],t[e+1],t[e+2])},addNormal:function(e,t,n){let s=this.normals,r=this.object.geometry.normals;r.push(s[e+0],s[e+1],s[e+2]),r.push(s[t+0],s[t+1],s[t+2]),r.push(s[n+0],s[n+1],s[n+2])},addFaceNormal:function(e,t,n){let s=this.vertices,r=this.object.geometry.normals;ju.fromArray(s,e),$o.fromArray(s,t),$u.fromArray(s,n),At.subVectors($u,$o),Yu.subVectors(ju,$o),At.cross(Yu),At.normalize(),r.push(At.x,At.y,At.z),r.push(At.x,At.y,At.z),r.push(At.x,At.y,At.z)},addColor:function(e,t,n){let s=this.colors,r=this.object.geometry.colors;s[e]!==void 0&&r.push(s[e+0],s[e+1],s[e+2]),s[t]!==void 0&&r.push(s[t+0],s[t+1],s[t+2]),s[n]!==void 0&&r.push(s[n+0],s[n+1],s[n+2])},addUV:function(e,t,n){let s=this.uvs,r=this.object.geometry.uvs;r.push(s[e+0],s[e+1]),r.push(s[t+0],s[t+1]),r.push(s[n+0],s[n+1])},addDefaultUV:function(){let e=this.object.geometry.uvs;e.push(0,0),e.push(0,0),e.push(0,0)},addUVLine:function(e){let t=this.uvs;this.object.geometry.uvs.push(t[e+0],t[e+1])},addFace:function(e,t,n,s,r,i,a,l,c){let u=this.vertices.length,d=this.parseVertexIndex(e,u),m=this.parseVertexIndex(t,u),y=this.parseVertexIndex(n,u);if(this.addVertex(d,m,y),this.addColor(d,m,y),a!==void 0&&a!==""){let b=this.normals.length;d=this.parseNormalIndex(a,b),m=this.parseNormalIndex(l,b),y=this.parseNormalIndex(c,b),this.addNormal(d,m,y)}else this.addFaceNormal(d,m,y);if(s!==void 0&&s!==""){let b=this.uvs.length;d=this.parseUVIndex(s,b),m=this.parseUVIndex(r,b),y=this.parseUVIndex(i,b),this.addUV(d,m,y),this.object.geometry.hasUVIndices=!0}else this.addDefaultUV()},addPointGeometry:function(e){this.object.geometry.type="Points";let t=this.vertices.length;for(let n=0,s=e.length;n<s;n++){let r=this.parseVertexIndex(e[n],t);this.addVertexPoint(r),this.addColor(r)}},addLineGeometry:function(e,t){this.object.geometry.type="Line";let n=this.vertices.length,s=this.uvs.length;for(let r=0,i=e.length-1;r<i;r++)this.addVertexLine(this.parseVertexIndex(e[r],n)),this.addVertexLine(this.parseVertexIndex(e[r+1],n));for(let r=0,i=t.length-1;r<i;r++)this.addUVLine(this.parseUVIndex(t[r],s)),this.addUVLine(this.parseUVIndex(t[r+1],s))}};return o.startObject("",!1),o}var ia=class extends ft{constructor(e){super(e),this.materials=null}load(e,t,n,s){let r=this,i=new Ht(this.manager);i.setPriority(this.priority),i.setCache(this.cache),i.setPath(this.path),i.setRequestHeader(this.requestHeader),i.setWithCredentials(this.withCredentials),i.load(e,function(a){try{t(r.parse(a))}catch(l){s?s(l):console.error(l),r.manager.itemError(e)}},n,s)}setMaterials(e){return this.materials=e,this}parse(e){let t=new tg;e.indexOf(`\r
`)!==-1&&(e=e.replace(/\r\n/g,`
`)),e.indexOf(`\\
`)!==-1&&(e=e.replace(/\\\n/g,""));let n=e.split(`
`),s=[];for(let a=0,l=n.length;a<l;a++){let c=n[a].trimStart();if(c.length===0)continue;let u=c.charAt(0);if(u!=="#")if(u==="v"){let d=c.split(ea);switch(d[0]){case"v":t.vertices.push(parseFloat(d[1]),parseFloat(d[2]),parseFloat(d[3])),d.length>=7?(ta.setRGB(parseFloat(d[4]),parseFloat(d[5]),parseFloat(d[6]),Be),t.colors.push(ta.r,ta.g,ta.b)):t.colors.push(void 0,void 0,void 0);break;case"vn":t.normals.push(parseFloat(d[1]),parseFloat(d[2]),parseFloat(d[3]));break;case"vt":t.uvs.push(parseFloat(d[1]),parseFloat(d[2]));break}}else if(u==="f"){let m=c.slice(1).trim().split(ea),y=[];for(let w=0,T=m.length;w<T;w++){let E=m[w];if(E.length>0){let C=E.split("/");y.push(C)}}let b=y[0];for(let w=1,T=y.length-1;w<T;w++){let E=y[w],C=y[w+1];t.addFace(b[0],E[0],C[0],b[1],E[1],C[1],b[2],E[2],C[2])}}else if(u==="l"){let d=c.substring(1).trim().split(ea),m=[],y=[];if(c.indexOf("/")===-1)m=d;else for(let b=0,w=d.length;b<w;b++){let T=d[b].split("/");T[0]!==""&&m.push(T[0]),T[1]!==""&&y.push(T[1])}t.addLineGeometry(m,y)}else if(u==="p"){let m=c.slice(1).trim().split(ea);t.addPointGeometry(m)}else if((s=Km.exec(c))!==null){let d=(" "+s[0].slice(1).trim()).slice(1);t.startObject(d)}else if(Qm.test(c))t.object.startMaterial(c.substring(7).trim(),t.materialLibraries);else if(Jm.test(c))t.materialLibraries.push(c.substring(7).trim());else if(eg.test(c))console.warn('THREE.OBJLoader: Rendering identifier "usemap" not supported. Textures must be defined in MTL files.');else if(u==="s"){if(s=c.split(" "),s.length>1){let m=s[1].trim().toLowerCase();t.object.smooth=m!=="0"&&m!=="off"}else t.object.smooth=!0;let d=t.object.currentMaterial();d&&(d.smooth=t.object.smooth)}else{if(c==="\0")continue;console.warn('THREE.OBJLoader: Unexpected line: "'+c+'"')}}t.finalize();let r=new ti;if(r.materialLibraries=[].concat(t.materialLibraries),!(t.objects.length===1&&t.objects[0].geometry.vertices.length===0)===!0)for(let a=0,l=t.objects.length;a<l;a++){let c=t.objects[a],u=c.geometry,d=c.materials,m=u.type==="Line",y=u.type==="Points",b=!1;if(u.vertices.length===0)continue;let w=new De;w.setAttribute("position",new we(u.vertices,3)),u.normals.length>0&&w.setAttribute("normal",new we(u.normals,3)),u.colors.length>0&&(b=!0,w.setAttribute("color",new we(u.colors,3))),u.hasUVIndices===!0&&w.setAttribute("uv",new we(u.uvs,2));let T=[];for(let C=0,x=d.length;C<x;C++){let p=d[C],h=p.name+"_"+p.smooth+"_"+b,f=t.materials[h];if(this.materials!==null){if(f=this.materials.create(p.name),m&&f&&!(f instanceof zt)){let g=new zt;st.prototype.copy.call(g,f),g.color.copy(f.color),f=g}else if(y&&f&&!(f instanceof Nt)){let g=new Nt({size:10,sizeAttenuation:!1});st.prototype.copy.call(g,f),g.color.copy(f.color),g.map=f.map,f=g}}f===void 0&&(m?f=new zt:y?f=new Nt({size:1,sizeAttenuation:!1}):f=new ms,f.name=p.name,f.flatShading=!p.smooth,f.vertexColors=b,t.materials[h]=f),T.push(f)}let E;if(T.length>1){for(let C=0,x=d.length;C<x;C++){let p=d[C];w.addGroup(p.groupStart,p.groupCount,C)}m?E=new bi(w,T):y?E=new ni(w,T):E=new yt(w,T)}else m?E=new bi(w,T[0]):y?E=new ni(w,T[0]):E=new yt(w,T[0]);E.name=c.name,r.add(E)}else if(t.vertices.length>0){let a=new Nt({size:1,sizeAttenuation:!1}),l=new De;l.setAttribute("position",new we(t.vertices,3)),t.colors.length>0&&t.colors[0]!==void 0&&(l.setAttribute("color",new we(t.colors,3)),a.vertexColors=!0);let c=new ni(l,a);r.add(c)}return r}};function Yo(o,e){if(e===Ro)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),o;if(e===Tn||e===Ts){let t=o.getIndex();if(t===null){let r=[],i=o.getAttribute("position");if(i!==void 0){for(let a=0;a<i.count;a++)r.push(a);o.setIndex(r),t=o.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),o}let n=t.count-2,s=[];if(e===Tn)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),o.setIndex(s),o.clearGroups(),o}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),o}function Zu(o){let e=new Map,t=new Map,n=o.clone();return Ku(o,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,i=e.get(s),a=i.skeleton.bones;r.skeleton=i.skeleton.clone(),r.bindMatrix.copy(i.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Ku(o,e,t){t(o,e);for(let n=0;n<o.children.length;n++)Ku(o.children[n],e.children[n],t)}var na=class extends ft{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new il(t)}),this.register(function(t){return new nl(t)}),this.register(function(t){return new sl(t)}),this.register(function(t){return new fl(t)}),this.register(function(t){return new pl(t)}),this.register(function(t){return new ml(t)}),this.register(function(t){return new al(t)}),this.register(function(t){return new ol(t)}),this.register(function(t){return new ll(t)}),this.register(function(t){return new cl(t)}),this.register(function(t){return new tl(t)}),this.register(function(t){return new ul(t)}),this.register(function(t){return new rl(t)}),this.register(function(t){return new dl(t)}),this.register(function(t){return new hl(t)}),this.register(function(t){return new Qo(t)}),this.register(function(t){return new sa(t,ye.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new sa(t,ye.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new gl(t)})}load(e,t,n,s){let r=this,i;if(this.resourcePath!=="")i=this.resourcePath;else if(this.path!==""){let c=li.extractUrlBase(e);i=li.resolveURL(c,this.path)}else i=li.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Ht(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,i,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,i={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===ih){try{i[ye.KHR_BINARY_GLTF]=new yl(e)}catch(d){s&&s(d);return}r=JSON.parse(i[ye.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Sl(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let d=this.pluginCallbacks[u](c);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[d.name]=d,i[d.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let d=r.extensionsUsed[u],m=r.extensionsRequired||[];switch(d){case ye.KHR_MATERIALS_UNLIT:i[d]=new el;break;case ye.KHR_DRACO_MESH_COMPRESSION:i[d]=new xl(r,this.dracoLoader);break;case ye.KHR_TEXTURE_TRANSFORM:i[d]=new _l;break;case ye.KHR_MESH_QUANTIZATION:i[d]=new bl;break;default:m.indexOf(d)>=0&&a[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}c.setExtensions(i),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function ig(){let o={};return{get:function(e){return o[e]},add:function(e,t){o[e]=t},remove:function(e){delete o[e]},removeAll:function(){o={}}}}function Fe(o,e,t){let n=o.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var ye={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Qo=class{constructor(e){this.parser=e,this.name=ye.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new de(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],gt);let d=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new ws(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new vs(u),c.distance=d;break;case"spot":c=new bs(u),c.distance=d,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Wt(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},el=class{constructor(){this.name=ye.KHR_MATERIALS_UNLIT}getMaterialType(){return Bt}extendParams(e,t,n){let s=[];e.color=new de(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let i=r.baseColorFactor;e.color.setRGB(i[0],i[1],i[2],gt),e.opacity=i[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Be))}return Promise.all(s)}},tl=class{constructor(e){this.parser=e,this.name=ye.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Fe(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},il=class{constructor(e){this.parser=e,this.name=ye.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Fe(this.parser,e,this.name)!==null?rt:null}extendMaterialParams(e,t){let n=Fe(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ne(r,r)}return Promise.all(s)}},nl=class{constructor(e){this.parser=e,this.name=ye.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Fe(this.parser,e,this.name)!==null?rt:null}extendMaterialParams(e,t){let n=Fe(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},sl=class{constructor(e){this.parser=e,this.name=ye.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Fe(this.parser,e,this.name)!==null?rt:null}extendMaterialParams(e,t){let n=Fe(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},rl=class{constructor(e){this.parser=e,this.name=ye.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Fe(this.parser,e,this.name)!==null?rt:null}extendMaterialParams(e,t){let n=Fe(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},al=class{constructor(e){this.parser=e,this.name=ye.KHR_MATERIALS_SHEEN}getMaterialType(e){return Fe(this.parser,e,this.name)!==null?rt:null}extendMaterialParams(e,t){let n=Fe(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new de(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],gt)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Be)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},ol=class{constructor(e){this.parser=e,this.name=ye.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Fe(this.parser,e,this.name)!==null?rt:null}extendMaterialParams(e,t){let n=Fe(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},ll=class{constructor(e){this.parser=e,this.name=ye.KHR_MATERIALS_VOLUME}getMaterialType(e){return Fe(this.parser,e,this.name)!==null?rt:null}extendMaterialParams(e,t){let n=Fe(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new de().setRGB(r[0],r[1],r[2],gt),Promise.all(s)}},cl=class{constructor(e){this.parser=e,this.name=ye.KHR_MATERIALS_IOR}getMaterialType(e){return Fe(this.parser,e,this.name)!==null?rt:null}extendMaterialParams(e,t){let n=Fe(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},ul=class{constructor(e){this.parser=e,this.name=ye.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Fe(this.parser,e,this.name)!==null?rt:null}extendMaterialParams(e,t){let n=Fe(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new de().setRGB(r[0],r[1],r[2],gt),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Be)),Promise.all(s)}},hl=class{constructor(e){this.parser=e,this.name=ye.EXT_MATERIALS_BUMP}getMaterialType(e){return Fe(this.parser,e,this.name)!==null?rt:null}extendMaterialParams(e,t){let n=Fe(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},dl=class{constructor(e){this.parser=e,this.name=ye.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Fe(this.parser,e,this.name)!==null?rt:null}extendMaterialParams(e,t){let n=Fe(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},fl=class{constructor(e){this.parser=e,this.name=ye.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],i=t.options.ktx2Loader;if(!i){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,i)}},pl=class{constructor(e){this.parser=e,this.name=ye.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let i=r.extensions[t],a=s.images[i.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,i.source,l)}},ml=class{constructor(e){this.parser=e,this.name=ye.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let i=r.extensions[t],a=s.images[i.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,i.source,l)}},sa=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,u=s.count,d=s.byteStride,m=new Uint8Array(a,l,c);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(u,d,m,s.mode,s.filter).then(function(y){return y.buffer}):i.ready.then(function(){let y=new ArrayBuffer(u*d);return i.decodeGltfBuffer(new Uint8Array(y),u,d,m,s.mode,s.filter),y})})}else return null}},gl=class{constructor(e){this.name=ye.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==Tt.TRIANGLES&&c.mode!==Tt.TRIANGLE_STRIP&&c.mode!==Tt.TRIANGLE_FAN&&c.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],l={};for(let c in i)a.push(this.parser.getDependency("accessor",i[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let u=c.pop(),d=u.isGroup?u.children:[u],m=c[0].count,y=[];for(let b of d){let w=new _e,T=new F,E=new Je,C=new F(1,1,1),x=new ts(b.geometry,b.material,m);for(let h=0;h<m;h++)l.TRANSLATION&&T.fromBufferAttribute(l.TRANSLATION,h),l.ROTATION&&E.fromBufferAttribute(l.ROTATION,h),l.SCALE&&C.fromBufferAttribute(l.SCALE,h),x.setMatrixAt(h,w.compose(T,E,C));let p=null;for(let h in l)if(h==="_COLOR_0"){let f=l[h];x.instanceColor=new ii(f.array,f.itemSize,f.normalized)}else if(h!=="TRANSLATION"&&h!=="ROTATION"&&h!=="SCALE"){if(p===null){let g=x.geometry;p=new De,p.name=g.name;for(let _ in g.attributes)p.setAttribute(_,g.attributes[_]);for(let _ in g.morphAttributes)p.morphAttributes[_]=g.morphAttributes[_];g.index!==null&&p.setIndex(g.index),p.morphTargetsRelative=g.morphTargetsRelative;for(let _ of g.groups)p.addGroup(_.start,_.count,_.materialIndex);g.boundingBox!==null&&(p.boundingBox=g.boundingBox.clone()),g.boundingSphere!==null&&(p.boundingSphere=g.boundingSphere.clone()),p.drawRange.start=g.drawRange.start,p.drawRange.count=g.drawRange.count,p.userData=Object.assign({},g.userData),x.geometry=p}let f=l[h];p.setAttribute(h,new ii(f.array,f.itemSize,f.normalized))}He.prototype.copy.call(x,b),this.parser.assignFinalMaterial(x),y.push(x)}return u.isGroup?(u.clear(),u.add(...y),u):y[0]}))}},ih="glTF",Ds=12,Ju={JSON:1313821514,BIN:5130562},yl=class{constructor(e){this.name=ye.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ds),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==ih)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Ds,r=new DataView(e,Ds),i=0;for(;i<s;){let a=r.getUint32(i,!0);i+=4;let l=r.getUint32(i,!0);if(i+=4,l===Ju.JSON){let c=new Uint8Array(e,Ds+i,a);this.content=n.decode(c)}else if(l===Ju.BIN){let c=Ds+i;this.body=e.slice(c,c+a)}i+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},xl=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ye.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,i=e.extensions[this.name].attributes,a={},l={},c={};for(let u in i){let d=wl[u]||u.toLowerCase();a[d]=i[u]}for(let u in e.attributes){let d=wl[u]||u.toLowerCase();if(i[u]!==void 0){let m=n.accessors[e.attributes[u]],y=Cn[m.componentType];c[d]=y.name,l[d]=m.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(d,m){s.decodeDracoFile(u,function(y){for(let b in y.attributes){let w=y.attributes[b],T=l[b];T!==void 0&&(w.normalized=T)}d(y)},a,c,gt,m)})})}},_l=class{constructor(){this.name=ye.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},bl=class{constructor(){this.name=ye.KHR_MESH_QUANTIZATION}},ra=class extends Vt{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let i=0;i!==s;i++)t[i]=n[r+i];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,i=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=s-t,d=(n-t)/u,m=d*d,y=m*d,b=e*c,w=b-c,T=-2*y+3*m,E=y-m,C=1-T,x=E-m+d;for(let p=0;p!==a;p++){let h=i[w+p+a],f=i[w+p+l]*u,g=i[b+p+a],_=i[b+p]*u;r[p]=C*h+x*f+T*g+E*_}return r}},ng=new Je,vl=class extends ra{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return ng.fromArray(r).normalize().toArray(r),r}},Tt={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Cn={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Qu={9728:hn,9729:An,9984:Mo,9985:Ao,9986:So,9987:As},eh={33071:Ii,33648:Zn,10497:Li},Zo={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},wl={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Mi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},sg={CUBICSPLINE:void 0,LINEAR:ki,STEP:Di},Ko={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function rg(o){return o.DefaultMaterial===void 0&&(o.DefaultMaterial=new zi({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ss})),o.DefaultMaterial}function Wi(o,e,t){for(let n in t.extensions)o[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Wt(o,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(o.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function ag(o,e,t){let n=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let d=e[c];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(s=!0),d.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(o);let i=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){let d=e[c];if(n){let m=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):o.attributes.position;i.push(m)}if(s){let m=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):o.attributes.normal;a.push(m)}if(r){let m=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):o.attributes.color;l.push(m)}}return Promise.all([Promise.all(i),Promise.all(a),Promise.all(l)]).then(function(c){let u=c[0],d=c[1],m=c[2];return n&&(o.morphAttributes.position=u),s&&(o.morphAttributes.normal=d),r&&(o.morphAttributes.color=m),o.morphTargetsRelative=!0,o})}function og(o,e){if(o.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)o.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(o.morphTargetInfluences.length===t.length){o.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)o.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function lg(o){let e,t=o.extensions&&o.extensions[ye.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Jo(t.attributes):e=o.indices+":"+Jo(o.attributes)+":"+o.mode,o.targets!==void 0)for(let n=0,s=o.targets.length;n<s;n++)e+=":"+Jo(o.targets[n]);return e}function Jo(o){let e="",t=Object.keys(o).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+o[t[n]]+";";return e}function Ml(o){switch(o){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function cg(o){return o.search(/\.jpe?g($|\?)/i)>0||o.search(/^data\:image\/jpeg/)===0?"image/jpeg":o.search(/\.webp($|\?)/i)>0||o.search(/^data\:image\/webp/)===0?"image/webp":o.search(/\.ktx2($|\?)/i)>0||o.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var ug=new _e,Sl=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new ig,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,i=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,i=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&i<98?(this.textureLoader=new xs(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Ms(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ht(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(i){return i._markDefs&&i._markDefs()}),Promise.all(this._invokeAll(function(i){return i.beforeRoot&&i.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(i){let a={scene:i[0][s.scene||0],scenes:i[0],animations:i[1],cameras:i[2],asset:s.asset,parser:n,userData:{}};return Wi(r,a,s),Wt(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let i=t[s].joints;for(let a=0,l=i.length;a<l;a++)e[i[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let i=e[s];i.mesh!==void 0&&(this._addNodeRef(this.meshCache,i.mesh),i.skin!==void 0&&(n[i.mesh].isSkinnedMesh=!0)),i.camera!==void 0&&this._addNodeRef(this.cameraCache,i.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(i,a)=>{let l=this.associations.get(i);l!=null&&this.associations.set(a,l);for(let[c,u]of i.children.entries())r(u,a.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,i){return n.getDependency(e,i)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ye.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,i){n.load(li.resolveURL(t.uri,s.path),r,void 0,function(){i(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let i=Zo[s.type],a=Cn[s.componentType],l=s.normalized===!0,c=new a(s.count*i);return Promise.resolve(new We(c,i,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(i){let a=i[0],l=Zo[s.type],c=Cn[s.componentType],u=c.BYTES_PER_ELEMENT,d=u*l,m=s.byteOffset||0,y=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,b=s.normalized===!0,w,T;if(y&&y!==d){let E=Math.floor(m/y),C="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+E+":"+s.count,x=t.cache.get(C);x||(w=new c(a,E*y,s.count*y/u),x=new pn(w,y/u),t.cache.add(C,x)),T=new mn(x,l,m%y/u,b)}else a===null?w=new c(s.count*l):w=new c(a,m,s.count*l),T=new We(w,l,b);if(s.sparse!==void 0){let E=Zo.SCALAR,C=Cn[s.sparse.indices.componentType],x=s.sparse.indices.byteOffset||0,p=s.sparse.values.byteOffset||0,h=new C(i[1],x,s.sparse.count*E),f=new c(i[2],p,s.sparse.count*l);a!==null&&(T=new We(T.array.slice(),T.itemSize,T.normalized)),T.normalized=!1;for(let g=0,_=h.length;g<_;g++){let v=h[g];if(T.setX(v,f[g*l]),l>=2&&T.setY(v,f[g*l+1]),l>=3&&T.setZ(v,f[g*l+2]),l>=4&&T.setW(v,f[g*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}T.normalized=b}return T})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let l=n.manager.getHandler(i.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,i=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+i.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=i.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let m=(r.samplers||{})[i.sampler]||{};return u.magFilter=Qu[m.magFilter]||An,u.minFilter=Qu[m.minFilter]||As,u.wrapS=eh[m.wrapS]||Li,u.wrapT=eh[m.wrapT]||Li,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==hn&&u.minFilter!==An,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(m=>m.clone());let i=s.images[e],a=self.URL||self.webkitURL,l=i.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&i.bufferView!==void 0)u=n.getDependency("bufferView",i.bufferView).then(function(m){return new Promise(function(y,b){t.parse(m,y,b)})});else{if(i.bufferView!==void 0)l=n.getDependency("bufferView",i.bufferView).then(function(m){c=!0;let y=new Blob([m],{type:i.mimeType});return l=a.createObjectURL(y),l});else if(i.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(l).then(function(m){return new Promise(function(y,b){let w=y;t.isImageBitmapLoader===!0&&(w=function(T){let E=new It(T);E.needsUpdate=!0,y(E)}),t.load(li.resolveURL(m,r.path),w,void 0,b)})})}let d=u.then(function(m){return c===!0&&a.revokeObjectURL(l),Wt(m,i),m.userData.mimeType=i.mimeType||cg(i.uri),m}).catch(function(m){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),m});return this.sourceCache[e]=d,d}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(i){if(!i)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(i=i.clone(),i.channel=n.texCoord),r.extensions[ye.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[ye.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(i);i=r.extensions[ye.KHR_TEXTURE_TRANSFORM].extendTexture(i,a),r.associations.set(i,l)}}return s!==void 0&&(i.colorSpace=s),e[t]=i,i})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,i=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Nt,st.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new zt,st.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||i){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),i&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),i&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return zi}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],i,a={},l=r.extensions||{},c=[];if(l[ye.KHR_MATERIALS_UNLIT]){let d=s[ye.KHR_MATERIALS_UNLIT];i=d.getMaterialType(),c.push(d.extendParams(a,r,t))}else{let d=r.pbrMetallicRoughness||{};if(a.color=new de(1,1,1),a.opacity=1,Array.isArray(d.baseColorFactor)){let m=d.baseColorFactor;a.color.setRGB(m[0],m[1],m[2],gt),a.opacity=m[3]}d.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",d.baseColorTexture,Be)),a.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,a.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",d.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",d.metallicRoughnessTexture))),i=this._invokeOne(function(m){return m.getMaterialType&&m.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(m){return m.extendMaterialParams&&m.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=po);let u=r.alphaMode||Ko.OPAQUE;if(u===Ko.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===Ko.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&i!==Bt&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new ne(1,1),r.normalTexture.scale!==void 0)){let d=r.normalTexture.scale;a.normalScale.set(d,d)}if(r.occlusionTexture!==void 0&&i!==Bt&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&i!==Bt){let d=r.emissiveFactor;a.emissive=new de().setRGB(d[0],d[1],d[2],gt)}return r.emissiveTexture!==void 0&&i!==Bt&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Be)),Promise.all(c).then(function(){let d=new i(a);return r.name&&(d.name=r.name),Wt(d,r),t.associations.set(d,{materials:e}),r.extensions&&Wi(s,d,r),d})}createUniqueName(e){let t=Pe.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[ye.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return th(l,a,t)})}let i=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],u=lg(c),d=s[u];if(d)i.push(d.promise);else{let m;c.extensions&&c.extensions[ye.KHR_DRACO_MESH_COMPRESSION]?m=r(c):m=th(new De,c,t),c.mode===Tt.TRIANGLE_STRIP?m=m.then(y=>Yo(y,Ts)):c.mode===Tt.TRIANGLE_FAN&&(m=m.then(y=>Yo(y,Tn))),s[u]={primitive:c,promise:m},i.push(m)}}return Promise.all(i)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],i=r.primitives,a=[];for(let l=0,c=i.length;l<c;l++){let u=i[l].material===void 0?rg(this.cache):this.getDependency("material",i[l].material);a.push(u)}return a.push(t.loadGeometries(i)),Promise.all(a).then(async function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],d=[];for(let y=0,b=u.length;y<b;y++){let w=u[y],T=i[y],E,C=c[y];if(T.mode===Tt.TRIANGLES||T.mode===Tt.TRIANGLE_STRIP||T.mode===Tt.TRIANGLE_FAN||T.mode===void 0){let x=r.isSkinnedMesh===!0,p=w.hasAttribute("skinIndex")&&w.hasAttribute("skinWeight");x&&p===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),E=x&&p?new Jn(w,C):new yt(w,C),E.isSkinnedMesh===!0&&E.normalizeSkinWeights()}else if(T.mode===Tt.LINES)E=new bi(w,C);else if(T.mode===Tt.LINE_STRIP)E=new Ui(w,C);else if(T.mode===Tt.LINE_LOOP)E=new is(w,C);else if(T.mode===Tt.POINTS)E=new ni(w,C);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+T.mode);Object.keys(E.geometry.morphAttributes).length>0&&og(E,r),E.name=t.createUniqueName(r.name||"mesh_"+e),Wt(E,r),T.extensions&&Wi(s,E,T),t.assignFinalMaterial(E),d.push(E)}for(let y=0,b=d.length;y<b;y++)t.associations.set(d[y],{meshes:e,primitives:y});if(d.length===1)return r.extensions&&Wi(s,d[0],r),d[0];let m=new ti;r.extensions&&Wi(s,m,r),t.associations.set(m,{meshes:e});for(let y=0,b=d.length;y<b;y++)m.add(d[y]);return m})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Vi(qr.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Sn(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Wt(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),i=s,a=[],l=[];for(let c=0,u=i.length;c<u;c++){let d=i[c];if(d){a.push(d);let m=new _e;r!==null&&m.fromArray(r.array,c*16),l.push(m)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new es(a,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,i=[],a=[],l=[],c=[],u=[];for(let d=0,m=s.channels.length;d<m;d++){let y=s.channels[d],b=s.samplers[y.sampler],w=y.target,T=w.node,E=s.parameters!==void 0?s.parameters[b.input]:b.input,C=s.parameters!==void 0?s.parameters[b.output]:b.output;w.node!==void 0&&(i.push(this.getDependency("node",T)),a.push(this.getDependency("accessor",E)),l.push(this.getDependency("accessor",C)),c.push(b),u.push(w))}return Promise.all([Promise.all(i),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(d){let m=d[0],y=d[1],b=d[2],w=d[3],T=d[4],E=[];for(let x=0,p=m.length;x<p;x++){let h=m[x],f=y[x],g=b[x],_=w[x],v=T[x];if(h===void 0)continue;h.updateMatrix&&h.updateMatrix();let A=n._createAnimationTracks(h,f,g,_,v);if(A)for(let R=0;R<A.length;R++)E.push(A[R])}let C=new ys(r,void 0,E);return Wt(C,s),C})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let i=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&i.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),i})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),i=[],a=s.children||[];for(let c=0,u=a.length;c<u;c++)i.push(n.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(i),l]).then(function(c){let u=c[0],d=c[1],m=c[2];m!==null&&u.traverse(function(y){y.isSkinnedMesh&&y.bind(m,ug)});for(let y=0,b=d.length;y<b;y++)u.add(d[y]);if(u.userData.pivot!==void 0&&d.length>0){let y=u.userData.pivot,b=d[0];u.pivot=new F().fromArray(y),u.position.x-=y[0],u.position.y-=y[1],u.position.z-=y[2],b.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],i=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(r.isBone===!0?u=new gn:c.length>1?u=new ti:c.length===1?u=c[0]:u=new He,u!==c[0])for(let d=0,m=c.length;d<m;d++)u.add(c[d]);if(r.name&&(u.userData.name=r.name,u.name=i),Wt(u,r),r.extensions&&Wi(n,u,r),r.matrix!==void 0){let d=new _e;d.fromArray(r.matrix),u.applyMatrix4(d)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let d=s.associations.get(u);s.associations.set(u,{...d})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new ti;n.name&&(r.name=s.createUniqueName(n.name)),Wt(r,n),n.extensions&&Wi(t,r,n);let i=n.nodes||[],a=[];for(let l=0,c=i.length;l<c;l++)a.push(s.getDependency("node",i[l]));return Promise.all(a).then(function(l){for(let u=0,d=l.length;u<d;u++){let m=l[u];m.parent!==null?r.add(Zu(m)):r.add(m)}let c=u=>{let d=new Map;for(let[m,y]of s.associations)(m instanceof st||m instanceof It)&&d.set(m,y);return u.traverse(m=>{let y=s.associations.get(m);y!=null&&d.set(m,y)}),d};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let i=[],a=e.name?e.name:e.uuid,l=[];function c(y){y.morphTargetInfluences&&l.push(y.name?y.name:y.uuid)}Mi[r.path]===Mi.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(a);let u;switch(Mi[r.path]){case Mi.weights:u=ri;break;case Mi.rotation:u=ai;break;case Mi.translation:case Mi.scale:u=vi;break;default:n.itemSize===1?u=ri:u=vi;break}let d=s.interpolation!==void 0?sg[s.interpolation]:ki,m=this._getArrayFromAccessor(n);for(let y=0,b=l.length;y<b;y++){let w=new u(l[y]+"."+Mi[r.path],t.array,m,d);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(w),i.push(w)}return i}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Ml(t.constructor),s=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof ai?vl:ra;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function hg(o,e,t){let n=e.attributes,s=new nt;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new F(l[0],l[1],l[2]),new F(c[0],c[1],c[2])),a.normalized){let u=Ml(Cn[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new F,l=new F;for(let c=0,u=r.length;c<u;c++){let d=r[c];if(d.POSITION!==void 0){let m=t.json.accessors[d.POSITION],y=m.min,b=m.max;if(y!==void 0&&b!==void 0){if(l.setX(Math.max(Math.abs(y[0]),Math.abs(b[0]))),l.setY(Math.max(Math.abs(y[1]),Math.abs(b[1]))),l.setZ(Math.max(Math.abs(y[2]),Math.abs(b[2]))),m.normalized){let w=Ml(Cn[m.componentType]);l.multiplyScalar(w)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}o.boundingBox=s;let i=new ht;s.getCenter(i.center),i.radius=s.min.distanceTo(s.max)/2,o.boundingSphere=i}function th(o,e,t){let n=e.attributes,s=[];function r(i,a){return t.getDependency("accessor",i).then(function(l){o.setAttribute(a,l)})}for(let i in n){let a=wl[i]||i.toLowerCase();a in o.attributes||s.push(r(n[i],a))}if(e.indices!==void 0&&!o.index){let i=t.getDependency("accessor",e.indices).then(function(a){o.setIndex(a)});s.push(i)}return it.workingColorSpace!==gt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${it.workingColorSpace}" not supported.`),Wt(o,e),hg(o,e,t),Promise.all(s).then(function(){return e.targets!==void 0?ag(o,e.targets,t):o})}async function nh(o,e){let t;if(e==="stl")t=new yt(new Qr().parse(o));else if(e==="obj")t=new ia().parse(new TextDecoder().decode(o));else if(e==="glb"){let i=new vn;i.setURLModifier(a=>{if(!/^(blob:|data:)/.test(a))throw Error("\u53EA\u652F\u6301\u5185\u5D4C\u8D44\u6E90\u7684 GLB");return a}),t=(await new na(i).parseAsync(o,"")).scene}else throw Error("\u652F\u6301\u9879\u76EE JSON\u3001STL\u3001OBJ\u3001GLB");t.updateMatrixWorld(!0);let n=[],s=new nt,r=new F;if(t.traverse(i=>{if(!i.isMesh)return;let a=i.geometry.attributes.position,l=i.geometry.index;if((l?.count||a.count)*3+n.length>27e5)throw Error("\u8BF7\u5148\u5C06\u603B\u9762\u6570\u7B80\u5316\u5230 30 \u4E07\u4EE5\u5185");for(let c=0;c<(l?.count||a.count);c++)r.fromBufferAttribute(a,l?l.getX(c):c).applyMatrix4(i.matrixWorld),n.push(r.x,r.y,r.z),s.expandByPoint(r)}),!n.length)throw Error("\u6A21\u578B\u4E2D\u6CA1\u6709\u4E09\u89D2\u9762");return{vertices:n,size:s.getSize(r).toArray().map(i=>Math.max(1e-4,i))}}function sh(o,e,t,n,s,r=!1){let{g:i,wet:a,filters:l,layer:c,cells:u,ports:d,hydraulic:m}=e,{step:y,M:b,sx:w,sy:T}=i,E=[1,T,w],C=Math.min(...y),{count:x,seconds:p,seed:h,settling:f,lift:g,release:_,entry:v,returnId:A}=o,R=v&&t.find(G=>G.id===v);if(v&&!R)throw Error("\u8BF7\u9009\u62E9\u6709\u6548\u7684\u5165\u6EE4\u65AD\u9762");let k=new Set(R?.faces),P=new Uint16Array(b),I=[],L=[null],O=new Map;for(let G of e.loops)O.set(G.intake,L.length+1),L.push({...G,targets:[]});if(m.flowLh>0||m.mode==="reference")for(let{o:G,active:ee}of d){if(G.type==="outlet")for(let[W]of ee)P[W]=O.get(G.id)||1;if(G.type==="inlet"){let W=ee.reduce((K,B)=>K[1]>B[1]?K:B)[0];G.id===A&&I.push(W);for(let K of L)K?.returnId===G.id&&K.targets.push(W)}}if(A&&m.flowLh>0&&!I.length)throw Error("\u56DE\u6C34\u53E3\u672A\u542F\u7528");let X=Ps(h),V=[];if(_==="point"){if(!a[ot(i,o.center)])throw Error("\u6295\u653E\u70B9\u4E0D\u5728\u6C34\u57DF\u5185")}else{for(let G of u){if(_==="bottom"&&a[G-T])continue;qe(i,G).every((W,K)=>Math.abs(W-o.center[K])<=o.size[K]/2)&&V.push(G)}if(!V.length)throw Error("\u6295\u653E\u8303\u56F4\u5185\u6CA1\u6709\u7B26\u5408\u6761\u4EF6\u7684\u6E7F\u7F51\u683C\u4E2D\u5FC3")}let M=r?121:0,S=new Float32Array(M*x*3),D=new Uint8Array(M*x),$=new Uint8Array(M*x),Z=new Map,oe=Object.fromEntries(l.map(({o:G})=>[G.id,0])),Q={fieldSeconds:s,seconds:p,count:x,seed:h,entered:0,captured:0,exited:0,returned:0,settled:0,moving:0,byMedia:oe,heatmap:[],...O.size?{virtualCaptured:0}:{}},le=[0,0,0],q=[0,0,0],U=0,ie=0;for(let G=0;G<x;G++){let J=function(){for(;z<M&&z*p/(M-1)<=B+1e-8;){let re=z++*x+G;S.set(W,3*re),D[re]=Y}},ce=function(re=B){H||(H=!0,Q.entered++,U+=re)},ee=Ps(h+Math.imul(G+1,2654435761)>>>0),W=_==="point"?[...o.center]:qe(i,V[Math.floor(X()*V.length)]);if(_!=="point")for(let re=0;re<3;re++)W[re]+=y[re]*(_==="bottom"&&re===1?-.499:X()-.5);let K=ot(i,W),B=0,H=!1,j=!1,Y=0,z=0,te=-Math.log(1-ee());for(;;){if(++ie>18e6)throw Error("\u8FFD\u8E2A\u8D85\u8FC7\u5DE5\u4F5C\u91CF\u4E0A\u9650\uFF0C\u8BF7\u51CF\u5C11\u9897\u7C92\u6570\u91CF\u6216\u7F29\u77ED\u65F6\u957F");if(P[K]){R||ce();let ae=L[P[K]-1],he=ae?.targets??I;if(ae?.capturePct&&ee()*100<ae.capturePct){Q.captured++,Q.virtualCaptured++,Y=2;break}if(!he.length){Y=3,Q.exited++;break}if(z<M&&($[z*x+G]=1),K=he[Math.floor(ee()*he.length)],P[K])throw Error("\u56DE\u6C34\u53E3\u4E0E\u5438\u6C34\u533A\u57DF\u91CD\u53E0");let ue=qe(i,K);for(let xe=0;xe<3;xe++)W[xe]=ue[xe];j||(Q.returned++,j=!0)}for(let ae=0;ae<3;ae++){let he=K+ae*b,ue=W[ae]/y[ae]%1;le[ae]=n[he]+ue*(n[he+E[ae]]-n[he])}le[1]-=f;let re=!a[K-T]&&W[1]%y[1]<y[1]*.002;if(Y=0,re&&le[1]<=0){let ae=Math.hypot(le[0],le[2]);if(ae<=g){Y=1;break}le[0]*=.55,le[2]*=.55,le[1]=ae>2*g?.25*ae:0}if(B>=p-1e-9)break;J();let fe=Math.min(p-B,.18,.35*C/Math.max(.001,Math.abs(le[0]),Math.abs(le[1]),Math.abs(le[2]))),Se=K;for(let ae=0;ae<3;ae++){let he=W[ae],ue=le[ae]*fe,xe=he+ue,ve=Math.floor(he/y[ae]),Ee=Math.floor(xe/y[ae])-ve;if(Ee){let Ce=K+Ee*E[ae];if(a[Ce]){if(R&&R.sign===Ee&&k.has(Math.max(K,Ce)+b*ae)){let Oe=(Math.max(ve,ve+Ee)*y[ae]-he)/ue;ce(B+fe*Oe)}K=Ce,W[ae]=xe}else W[ae]=(ve+(Ee>0?.999999:1e-6))*y[ae]}else W[ae]=xe;q[ae]=W[ae]-he}if(B+=fe,c){let ae=.5*Math.hypot(...q);if(ae>0)for(let he of[Se,K]){if(!c[he])continue;let{o:ue}=l[c[he]-1];if(te+=ae*Math.log1p(-ue.capturePct/100),ue.capturePct>0&&te<=0){Y=2,Q.captured++,oe[ue.id]++;break}}if(Y===2)break}}Y===1?(Q.settled++,Z.set(K,(Z.get(K)||0)+1)):Y===0&&Q.moving++,B=p,J()}return Q.enteredPct=100*Q.entered/x,Q.capturePct=100*Q.captured/x,Q.firstEntryMeanS=Q.entered?U/Q.entered:null,Q.heatmap=[...Z].map(([G,ee])=>({center:qe(i,G),count:ee})).sort((G,ee)=>ee.count-G.count),{results:Q,paths:S,states:D,frames:M,jumps:$}}function rh(o,{results:e,paths:t,states:n,frames:s,jumps:r}){return{scene:o,results:e,frames:s,order:"frame, particle, xyz (cm)",stateCodes:["moving","settled","captured","exited"],paths:Array.from(t),states:Array.from(n),jumps:Array.from(r)}}function ah(o,e){let{g:t,wet:n,cells:s,src:r}=o,{M:i,sx:a,sy:l,step:c}=t,u=[1,l,a],d=c.map(f=>1/f),m=new Map,y=null;function b(){m.clear(),y=null}function w(f){if(!["green","red"].includes(f))throw Error("\u793A\u8E2A\u989C\u8272\u5E94\u4E3A green \u6216 red");return m.has(f)||m.set(f,{c:new Float64Array(i),added:0,removed:0,dry:0,drops:0,pulses:0,left:0}),y??=new Float64Array(i),m.get(f)}function T(f="green",g=2,_=null){if(!Number.isFinite(g)||g<=0||g>60)throw Error("\u55B7\u53E3\u6295\u653E\u65F6\u95F4\u9700\u5927\u4E8E 0 \u4E14\u4E0D\u8D85\u8FC7 60 \u79D2");if(!o.ports.some(A=>A.inflow>0&&(_===null||A.o.id===_)))throw Error("\u5F53\u524D\u6CA1\u6709\u5339\u914D\u7684\u56DE\u6C34\u55B7\u53E3\u5728\u51FA\u6C34");let v=w(f);if(v.left>0)throw Error("\u8BE5\u989C\u8272\u6B63\u5728\u968F\u56DE\u6C34\u6295\u653E");v.left=g,v.portId=_,v.pulses++}function E(f,g="green",_=2*Math.max(...c)){if(!["green","red"].includes(g))throw Error("\u793A\u8E2A\u989C\u8272\u5E94\u4E3A green \u6216 red");if(!Array.isArray(f)||f.length!==3||!f.every(Number.isFinite))throw Error("\u8BF7\u6307\u5B9A\u6295\u653E\u4F4D\u7F6E [x,y,z]\uFF0C\u5355\u4F4D cm");if(!Number.isFinite(_)||_<=0||_>Math.max(t.l,t.level,t.w))throw Error("\u6295\u653E\u534A\u5F84\u8D85\u51FA\u8303\u56F4");let v=ot(t,f);if(!n[v])throw Error("\u8BF7\u5728\u6C34\u4E2D\u6295\u653E\uFF0C\u907F\u5F00\u5B9E\u4F53\u548C\u7A7A\u6C14");let A=w(g),R=[v],k=new Uint8Array(i);k[v]=1,A.drops++;for(let P=0;P<R.length;P++){let I=R[P],L=qe(t,I),O=Math.hypot(L[0]-f[0],L[1]-f[1],L[2]-f[2])/_;if(I!==v&&O>1)continue;let X=I===v?1:Math.exp(-3*O*O);A.c[I]+=X,A.added+=X;for(let V of[1,-1,a,-a,l,-l])n[I+V]&&!k[I+V]&&(k[I+V]=1,R.push(I+V))}}function C(){for(let f of m.values())for(let g=0;g<i;g++)n[g]||(f.dry+=f.c[g],f.c[g]=0)}function x(f){if(!m.size)return;let g=0;for(let A=0;A<s.length;A++){let R=s[A],k=Math.max(0,-r[R]);for(let P=0;P<3;P++){let I=R+i*P,L=u[P];k+=d[P]*(Math.max(0,e[I+L])-Math.min(0,e[I]))}g=Math.max(g,k)}let _=Math.max(1,Math.ceil(g*f/.56)),v=f/_;for(let A of m.values())for(let R=0;R<_;R++){let k=A.c,P=y;P.set(k);for(let I=0;I<s.length;I++){let L=s[I];if(r[L]<0){let O=-v*r[L]*k[L];A.removed+=O,P[L]-=O}for(let O=0;O<3;O++){let X=e[L+O*i],V=u[O],M=L-V;if(!X||!n[M])continue;let S=X>0?M:L,D=X>0?V:-V;if(!k[S])continue;let $=n[S-D]?k[S]-k[S-D]:0,Z=k[S+D]-k[S],oe=$*Z>0?Math.abs($)<Math.abs(Z)?$:Z:0,Q=v*d[O]*X,le=Q*(k[S]+.5*(1-Math.abs(Q))*oe);P[M]-=le,P[L]+=le}}if(A.left>0){let I=Math.min(v,A.left);for(let L of o.ports)if(!(!(L.inflow>0)||A.portId!==null&&A.portId!==L.o.id))for(let[O,X]of L.active){let V=I*L.inflow*X;P[O]+=V,A.added+=V}A.left=A.left-v<1e-10?0:A.left-v}A.c=P,y=k}}function p(){if(!m.size)return null;let f=new Uint8Array(i*2),g={};for(let[_,v]of m){let{added:A,removed:R,dry:k,drops:P,c:I}=v,L=_==="green"?0:1,O=0;for(let V=0;V<s.length;V++){let M=s[V];O+=I[M],f[2*M+L]=Math.min(255,Math.round(255*Math.sqrt(I[M])))}let X=A||1;g[_]={drops:P,pulses:v.pulses,secondsLeft:v.left,added:A,remaining:O/X,removed:R/X,dry:k/X}}return{pixels:f,stats:g}}function h(f){let g=ot(t,f);return n[g]?{green:m.get("green")?.c[g]??0,red:m.get("red")?.c[g]??0}:null}return{inject:E,doseReturns:T,advance:x,clear:b,remask:C,snapshot:p,sample:h}}function oh(o,e,t){let{g:n,cells:s,wet:r,filters:i,layer:a}=e,{M:l,sx:c,sy:u,step:d}=n,m=[1,u,c],y=o.tracking||ca(o.domain),{count:b,release:w,settling:T,lift:E}=y,C=new Float64Array(3*b),x=new Uint8Array(b),p=Ps(y.seed),h=s.filter(P=>(w!=="bottom"||!r[P-u])&&qe(n,P).every((I,L)=>Math.abs(I-y.center[L])<=y.size[L]/2));if(w==="point"?!r[ot(n,y.center)]:!h.length)throw Error("\u521D\u59CB\u6C34\u57DF\u5185\u6CA1\u6709\u6709\u6548\u7684\u9897\u7C92\u6295\u653E\u70B9");for(let P=0;P<b;P++){let I=w==="point"?y.center:qe(n,h[Math.floor(p()*h.length)]);if(w!=="point")for(let L=0;L<3;L++)I[L]+=d[L]*(w==="bottom"&&L===1?-.499:p()-.5);C.set(I,P*3)}let f=new Map,g=[0,0,0],_,v=0;function A(){for(let P=0;P<b;P++)if(x[P]<2){let I=C.subarray(3*P,3*P+3);for(;I[1]>0&&!r[ot(n,I)];)I[1]-=d[1];I[1]<=0&&(x[P]=3)}}function R(P){if(_!==e.ports){_=e.ports,f.clear();for(let{o:I,active:L}of _)if(I.type==="outlet"){let O=e.loops.find(V=>V.intake===I.id),X=O?_.filter(V=>V.o.id===O.returnId&&V.o.type==="inlet"):[];for(let[V]of L)f.set(V,{targets:X,capture:O?.capturePct??(I.id===o.objects.find(M=>M.type==="outlet"&&!M.disabled)?.id?o.water.capturePct:0)})}}for(let I=0;I<b;I++){if(x[I]>=2)continue;let L=C.subarray(3*I,3*I+3),O=ot(n,L),X=f.get(O);if(X){X.capture&&p()*100<X.capture?x[I]=2:X.targets.length?(L.set(qe(n,X.targets[Math.floor(p()*X.targets.length)].active[0][0])),v++):x[I]=3;continue}for(let V=0;V<3;V++){let M=O+V*l;g[V]=t[M]+L[V]/d[V]%1*(t[M+m[V]]-t[M])}if(g[1]-=T,x[I]=0,!r[O-u]&&L[1]%d[1]<d[1]*.002&&g[1]<=0){let V=Math.hypot(g[0],g[2]);if(V<=E){x[I]=1;continue}g[0]*=.55,g[2]*=.55,g[1]=V>2*E?.25*V:0}for(let V=0;V<3;V++){let M=Math.sign(g[V]),S=Math.min(.96*d[V],Math.abs(g[V]*P))*M,D=L[V]+S,$=Math.floor(L[V]/d[V]);if(Math.floor(D/d[V])!==$){if(!r[O+M*m[V]]){L[V]=($+(M>0?.999999:1e-6))*d[V];continue}O+=M*m[V]}L[V]=D;let Z=a?.[O];if(Z&&S&&p()<1-(1-i[Z-1].o.capturePct/100)**Math.abs(S)){x[I]=2;break}}}}function k(){let P=[0,0,0,0];for(let V of x)P[V]++;let[I,L,O,X]=P;return{paths:C,states:x,results:{count:b,moving:I,settled:L,captured:O,exited:X,returned:v}}}return{clip:A,move:R,snapshot:k}}var lh;function dg(o){let e=Dt(o),t=e.settings,n=Nn(e),s=jr(e,qt(e)),r=qt(e)?$r(e,s):null,i=r?.update(0),a=!0,{g:l,wet:c,src:u,jets:d,cells:m,warnings:y,maxSpeed:b,volume:w,actual:T,filters:E,hydraulic:C}=s,{step:x,nx:p,ny:h,nz:f,M:g,sy:_}=l,v=Math.min(...x);lh??=new WebAssembly.Module(Uint8Array.from(atob("AGFzbQEAAAABRQtgAAF/YAF/AX9gAABgBH9/f38AYAJ/fwF/YAd8fHx8fHx/AXxgAAF8YAR8fHx8AGAHf39/fHx8fwF/YAF/AGADfHx8AAINAQNlbnYFYWJvcnQAAwMTEgEBBAEBAAIFAAIGBwAACAAJCgUDAQABBqcBHX8BQQALfwFBAAt/AUEAC38BQQALfwFBAAt8AUQAAAAAAAAAAAt8AUQAAAAAAAAAAAt8AUQAAAAAAAAAAAt/AUEAC38BQQALfwFBAAt/AUEAC38BQQALfwFBAAt/AUEAC38BQQALfwFBAAt/AUEAC38BQQALfwFBAAt/AUEAC38BQQALfwFBAAt/AUEAC38BQQALfwFBAAt/AUEAC38BQQALfwFBAAsHaAsEaW5pdAAPCXNvdXJjZVB0cgAJBmpldFB0cgAOBnJlbWFzawAKBXNldHVwAAYIbWVkaWFQdHIADQRzdGVwAAgEcmVhZAALB2ZhY2VQdHIAEAtjb2Fyc2VTZXR1cAARBm1lbW9yeQIACAEHDAEICtYuEjIBAX8gAEH///8/SwRAQaAIQdAIQTNBPBAAAAsgAEEDdCIAQQYQAyIBQQAgAPwLACABCzMBAX8gAEH/////AEsEQEGgCEHQCEEzQTwQAAALIABBAnQiAEEFEAMiAUEAIAD8CwAgAQvGAQEFfyAAQez///8DSwRAQZAJQdAJQdYAQR4QAAALIABBEGoiA0H8////A0sEQEGQCUHQCUEhQR0QAAALIwlBBGoiAiADQRNqQXBxQQRrIgNqIgQ/ACIFQRB0QQ9qQXBxIgZLBEAgBSAEIAZrQf//A2pBgIB8cUEQdiIGIAUgBkobQABBAEgEQCAGQABBAEgEQAALCwsjCSAEJAkgAzYCACACQQRrIgNBADYCBCADQQA2AgggAyABNgIMIAMgADYCECACQRBqCy4BAX8gAEH8////A0sEQEGgCEHQCEEzQTwQAAALIABBBBADIgFBACAA/AsAIAELMwEBfyAAQf////8ASwRAQaAIQdAIQTNBPBAAAAsgAEECdCIAQQcQAyIBQQAgAPwLACABC4cCAgF8An9BACQEA0AgASMCSARAIwogAWotAAAEQCMEIgJBAWokBCMLIAJBAnRqIAE2AgAjCiABQQFqai0AACMKIAFBAWtqLQAAakH/AXG4IwUiACAAoqMjCiMBIAFqai0AACMKIAEjAWtqLQAAakH/AXG4IwYiACAAoqOgIwojACABamotAAAjCiABIwBrai0AAGpB/wFxuCMHIgAgAKKjoCEAIwgEfyMDIAEjAW1GBUEACwRAIABEAAAAAAAAAEAjBiIAIACio6AhAAsjDyABQQN0akQAAAAAAADwPyAAo0QAAAAAAAAAACAARAAAAAAAAAAAZBs5AwALIAFBAWohAQwBCwsjFQttAEH8CSQJQQAQBCQKQQAQAiQLQQAQASQMQQAQASQNQQAQASQOQQAQASQPQQAQASQQQQAQASQRQQAQASQSQQAQASQTQQAQASQUQQAQBSQVQQAQASQWQQAQASQXQQAQAiQZQQAQASQaQQAQASQbC+gVAg58Dn9EAAAAAAAA8D8jBaMiDiAOoiELRAAAAAAAAPA/IwajIgwgDKIhCkQAAAAAAADwPyMHoyIPIA+iIQ0jGARAIAAgCyAKIA0QDAtEAAAAAAAA8D8gAER7FK5H4Xq0P6KhIREjCARAA0AgFiMBSARAIwMjAWwgFmoiFyMKai0AAARAIBZBA3QiFSMUaiMTIBVqKwMAIghEAAAAAACojkCiIxMgFkEBakEDdGorAwAgCKEjCiAXQQFqai0AALiiIxMgFkEBa0EDdGorAwAgCKEjCiAXQQFrai0AALiioCALoiMTIBYjAGpBA3RqKwMAIAihIwojACAXamotAAC4oiMTIBYjAGtBA3RqKwMAIAihIwogFyMAa2otAAC4oqAgDaKgRClcj8L1CFJAoqEgASADIAWioSAWIwBvtyMAQQFrt0QAAAAAAADgP6KhIwWiIgmiIAIgFiMAbbcjASMAbUEBa7dEAAAAAAAA4D+ioSMHoiIIoqAgBCAEokQAAAAAAADgP6IgCSAJoiAIIAiioCAFIAWgIAiioKKgoTkDACMCIBcjAWpqQQN0IhUjEmojESAVaisDACARojkDAAsgFkEBaiEWDAELCwsDQCAbIwRIBEAjCyAbQQJ0aigCACIiIwBvISAgIiMBbyMAbSEhQQAhGgNAIBpBA0gEQCAiIBoEfyMBIwAgGkEBRhsFQQELIhlrIhcjCmotAAAEQCAiIBojAmxqIRUgGgR8IxEgIkEDdGorAwAjESAiQQFqIhZBA3RqKwMAoCMRIBdBA3RqKwMAoCMRIBYgGWtBA3RqKwMAoEQAAAAAAADQP6IFIxEgFUEDdGorAwALIRMgFSEWIBpBAUYEfCMRIBZBA3RqKwMABSMRICIjAmoiGEEDdGorAwAjESAYIwFqIhdBA3RqKwMAoCMRIBggGWtBA3RqKwMAoCMRIBcgGWtBA3RqKwMAoEQAAAAAAADQP6ILmiAAoiAMokSuR+F6FK7vP6RErkfhehSu77+lIQIgGkECRgR8IxEgFUEDdGorAwAFIxEgIiMCQQF0aiIYQQN0aisDACMRIBgjAGoiF0EDdGorAwCgIxEgGCAZa0EDdGorAwCgIxEgFyAZa0EDdGorAwCgRAAAAAAAANA/ogsiFJogAKIgD6JErkfhehSu7z+kRK5H4XoUru+/pSEBIBOaIACiIA6iRK5H4XoUru8/pESuR+F6FK7vv6UiBUQAAAAAAAAAAGMEQCAWQQFrIRYgBUQAAAAAAADwP6AhBQsgAkQAAAAAAAAAAGMEQCAWIwFrIRYgAkQAAAAAAADwP6AhAgsgAUQAAAAAAAAAAGMEQCAWIwBrIRYgAUQAAAAAAADwP6AhAQsgESMRIBZBA3RqKwMAIgggBSMRIBZBAWpBA3RqKwMAIAihoqAiCSABIxEgFiMAaiIXQQN0aisDACIIIAUjESAXQQFqQQN0aisDACAIoaKgIAmhoqAiCCACIxEgFiMBaiIWQQN0aisDACICIAUjESAWQQFqQQN0aisDACACoaKgIgIgASMRIBYjAGoiFkEDdGorAwAiASAFIxEgFkEBakEDdGorAwAgAaGioCACoaKgIAihoqCiIQEgGkUEQCABIAAgA5ogIbcjASMAbUEBa7dEAAAAAAAA4D+ioaIjB6IgBCAEoCAUoqGioCEBCyAaQQJGBEAgASAAIAMgILcjAEEBa7dEAAAAAAAA4D+ioaIjBaIgBCAEoCAToqCioCEBCyMNICJBAnQiF0EDdGorAwAjDSAiIBlrQQJ0IhZBA3RqKwMAoEQAAAAAAADgP6IiAkQAAAAAAAAAAGQEQCABIw0gFyAaakEBakEDdGorAwAjDSAWIBpqQQFqQQN0aisDAKBEAAAAAAAA4D+iIAKjIAGhIAAgAqJEzczMzMzM7D+koqAhAQsgFUEDdCIVIxJqIxgEfCABIxcgFWorAwCiBSABCzkDAAsgGkEBaiEaDAELCyAbQQFqIRsMAQsLA0AgHiMESARAIwsgHkECdGooAgAiFkEDdCIVIxBqIwwgFWorAwAjEiAWQQFqQQN0aisDACMSIBVqKwMAoSAOoiMSIBYjAmoiFSMBakEDdGorAwAjEiAVQQN0aisDAKEgDKKgIxIgFiMCQQF0aiIVIwBqQQN0aisDACMSIBVBA3RqKwMAoSAPoqChIACjOQMAIwgEfyMDIBYjAW1GBUEACwRAIxAgFkEDdGoiFSAVKwMAIAogCqAjFCAWIwFvQQN0aisDAKKgOQMACyAeQQFqIR4MAQsLA0AgBiAcSgRAIxxBAUoEfyAcQQZvBUEBC0UEQCALIAogDRASC0EAIRkDQCAZIwRIBEAjCyMEIBlrQQFrIBkgHEEBcRtBAnRqKAIAIhhBA3QiFiMOaiIVIBUrAwAjDyAWaisDACMQIBZqKwMAAnwjGEUEQCALIw4gGEEBakEDdGorAwAjDiAYQQFrQQN0aisDAKCiIAojDiAYIwFqQQN0aisDACMOIBgjAWtBA3RqKwMAoKKgIA0jDiAYIwBqQQN0aisDACMOIBgjAGtBA3RqKwMAoKKgDAELIBgjAmoiFyMCaiEWIAsgGEEBakEDdCIVIw5qKwMAIxcgFWorAwCiIw4gGEEBa0EDdGorAwAjFyAYQQN0aisDAKKgoiAKIw4gGCMBakEDdGorAwAjFyAXIwFqQQN0aisDAKIjDiAYIwFrQQN0aisDACMXIBdBA3RqKwMAoqCioCANIw4gGCMAakEDdGorAwAjFyAWIwBqQQN0aisDAKIjDiAYIwBrQQN0aisDACMXIBZBA3RqKwMAoqCioAugoiMOIBhBA3RqKwMAoUSF61G4HoX7P6KgOQMAIBlBAWohGQwBCwsgHEEBaiEcDAELCwNAIB8jBEgEQCMLIB9BAnRqKAIAIhlBAWsiFyMKai0AAARAIw4hFiMOIRUgGUEDdCIGIxFqIxIgBmorAwAgACMYBHwjFyAGaisDAAVEAAAAAAAA8D8LoiAOoiAWIBlBA3RqKwMAIBUgF0EDdGorAwChoqE5AwALIBkjAWsiGCMKai0AAARAIw4hFyMOIRYgGSMCaiIVQQN0IgYjEWojEiAGaisDACAAIxgEfCMXIBVBA3RqKwMABUQAAAAAAADwPwuiIAyiIBcgGUEDdGorAwAgFiAYQQN0aisDAKGioTkDAAsgGSMAayIYIwpqLQAABEAjDiEXIw4hFiAZIwJBAXRqIhVBA3QiBiMRaiMSIAZqKwMAIAAjGAR8IxcgFUEDdGorAwAFRAAAAAAAAPA/C6IgD6IgFyAZQQN0aisDACAWIBhBA3RqKwMAoaKhOQMACyMIBH8jAyAZIwFtRgVBAAsEQCMBIBkjAmpqQQN0IgYjEWoiFiMSIAZqKwMAIAAgAKAgDKIgGSMBbyIGQQN0IhUjFGorAwAjDiAZQQN0aisDAKGioTkDACMTIAZBA3RqIgYgBisDACAAIBYrAwCioDkDACAQRAAAAAAAAPA/oCEQIAcjEyAVaisDAKAhBwsgEiMRIBlBA3RqKwMAmSMRIBkjAmpBA3RqKwMAmSMRIBkjAkEBdGpBA3RqKwMAmaWlpSESIB9BAWohHwwBCwsgEEQAAAAAAAAAAGRBACMIGwRAA0AgHSMBSARAIwogHSMDIwFsamotAAAEQCMTIB1BA3RqIgYgBisDACAHIBCjoTkDAAsgHUEBaiEdDAELCwsgEgsEACMMC9wBAQR/QQAkHANAIAAjAkgEQCMOIABBA3RqRAAAAAAAAAAAOQMAQQAhAQNAIAFBA0gEQCAAIAEjAmxqIQIgAQR/IwEjACABQQFGGwVBAQshAyMKIABqLQAABH8jCiAAIANrai0AAAVBAAtFBEAgAkEDdCIDIxFqRAAAAAAAAAAAOQMAIxIgA2pEAAAAAAAAAAA5AwAjFSAAQQNsIAFqQQJ0akMAAAAAOAIACyMYBEAjFyACQQN0akQAAAAAAAAAADkDAAsgAUEBaiEBDAELCyAAQQFqIQAMAQsLEAYaC/8CAgZ/AXwDQCACIwRIBEAjFSMLIAJBAnRqKAIAIgBBA2wiBUECdGogAEEDdCIEIxFqKwMAIxEgAEEBakEDdGorAwCgRAAAAAAAAOA/orY4AgAjFSAFQQFqQQJ0aiMRIAAjAmoiA0EDdGorAwAjESADIwFqQQN0aisDAKBEAAAAAAAA4D+itjgCACMVIAVBAmpBAnRqIxEgACMCQQF0aiIFQQN0aisDACMRIAUjAGpBA3RqKwMAoEQAAAAAAADgP6K2OAIAIAYjESAAQQFqQQN0aisDACAEIxFqKwMAoSMFoyMRIAMjAWpBA3RqKwMAIxEgA0EDdGorAwChIwajoCMRIAUjAGpBA3RqKwMAIxEgBUEDdGorAwChIwejoCMMIARqKwMAoSIGIAaioCEGIAJBAWohAgwBCwsDQCABIwFIBEAjFSMCQQNsIAFqQQJ0aiMTIAFBA3RqKwMAtjgCACABQQFqIQEMAQsLIwQEfCAGIwS3o58FRAAAAAAAAAAACwubBAIHfwF8A0AgBCMcTCMcQQFKcQRAIxogBEEDdGpEAAAAAAAAAAA5AwAgBEEBaiEEDAELCwNAIAUjBEgEQCMLIAVBAnRqKAIAIQlBACEEA0AgBEEDSARAIAkgBAR/IwEjACAEQQFGGwVBAQtrIggjCmotAAAEQCMXIAkgBCMCbGpBA3RqRAAAAAAAAPA/IABEAAAAAAAA4D+iIxYgCUEDdGorAwAjFiAIQQN0aisDAKCiRAAAAAAAAPA/oKMiCzkDACMcQQFKBH8jGSAJQQJ0aigCACMZIAhBAnRqKAIARwVBAAsEQCMaIxkgCUECdGooAgAiByMZIAhBAnRqKAIAIgogByAKSCIIG0EDdGojGiAHIAogCBtBA3RqKwMAIAsgAiADIARBAUYbIAEgBBuioDkDAAsLIARBAWohBAwBCwsgBUEBaiEFDAELCwNAIAYjBEgEQCMLIAZBAnRqKAIAIgQjAmoiBSMCaiEHIARBA3QiCCMPakQAAAAAAADwPyABIxcgCGorAwAjFyAEQQFqQQN0aisDAKCiIAIjFyAFQQN0aisDACMXIAUjAWpBA3RqKwMAoKKgIAMjFyAHQQN0aisDACMXIAcjAGpBA3RqKwMAoKKgIAIgAqBEAAAAAAAAAAAjCAR/IwMgBCMBbUYFQQALG6AiAKNEAAAAAAAAAAAgAEQAAAAAAAAAAGQbOQMAIAZBAWohBgwBCwsLFwBBASQYIwIQASQWIwJBA2wQASQXIxYLBAAjDQuNAQAgAEECaiQAIwAgAkECamwkASMBIAFBAmpsJAIgASQDIAMkBSAEJAYgBSQHIAZBAEckCCMCEAQkCiMCEAIkCyMCEAEkDCMCQQJ0EAEkDSMCEAEkDiMCEAEkDyMCEAEkECMCQQNsEAEkESMCQQNsEAEkEiMBEAEkEyMBEAEkFCMBIwJBA2xqEAUkFSMKCwQAIxEL2wMCBn8BfEEAJBwjCEEBIABBAEwgACMCTnIEf0EABSMKIABqLQAACxsEQA8LIwQQAiEFIwIQAiQZIAUgADYCACMZIABBAnRqQQE2AgBBASEAA0AgACACSgRAIAUgAkECdGooAgAhBEEAIQEDQCABQQZIBEAgBEEAIAFBAkgEf0EBBSMAIwEgAUEESBsLIgZrIAYgAUEBcRtqIgYjCmotAAAEfyMZIAZBAnRqKAIABUEBC0UEQCMZIAZBAnRqIxkgBEECdGooAgBBAWo2AgAgBSAAQQJ0aiAGNgIAIABBAWohAAsgAUEBaiEBDAELCyACQQFqIQIMAQsLIAAjBEcEQA8LIxkgBSAAQQFrQQJ0aigCAEECdGooAgAkHCMcQQFqEAEkGiMcQQFqEAEkGwNAIAMjBEgEQCMZIwsgA0ECdGooAgAiAUECdGooAgAhAkEAIQADQCAAQQNIBEAgAiMZIAAEfyMBIwAgAEEBRhsFQQELIAFqQQJ0aigCACIER0EAIAQbBEAjGiACIAQgAiAESBtBA3RqIgQrAwAhByAEIAdEAAAAAAAA8D8gAAR8IwYjByAAQQFGGwUjBQsiByAHoqOgOQMACyAAQQFqIQAMAQsLIANBAWohAwwBCwsL0QQCAnwIf0EBIQUDQCAFIxxMBEAjGyAFQQN0akQAAAAAAAAAADkDACAFQQFqIQUMAQsLA0AgBiMESARAIw4hCyMPIQUjGyMZIwsgBkECdGooAgAiCUECdGooAgBBA3RqIgggCCsDACMQIAlBA3RqKwMAAnwjGEUEQCAAIw4gCUEBakEDdGorAwAjDiAJQQFrQQN0aisDAKCiIAEjDiAJIwFqQQN0aisDACMOIAkjAWtBA3RqKwMAoKKgIAIjDiAJIwBqQQN0aisDACMOIAkjAGtBA3RqKwMAoKKgDAELIAkjAmoiCiMCaiEMIAAgCUEBakEDdCIIIw5qKwMAIxcgCGorAwCiIw4gCUEBa0EDdGorAwAjFyAJQQN0aisDAKKgoiABIw4gCSMBakEDdGorAwAjFyAKIwFqQQN0aisDAKIjDiAJIwFrQQN0aisDACMXIApBA3RqKwMAoqCioCACIw4gCSMAakEDdGorAwAjFyAMIwBqQQN0aisDAKIjDiAJIwBrQQN0aisDACMXIAxBA3RqKwMAoqCioAugIAsgCUEDdCIIaisDACAFIAhqKwMAo6GgOQMAIAZBAWohBgwBCwtBASEFA0AgBSMcTARAIAQgBUEDdCIGIxtqIggrAwCgIQQgCCADOQMAIAUjHEgEQCADIAQjGiAGaisDAKOhIQMLIAVBAWohBQwBCwsDQCAHIwRIBEAjDiMLIAdBAnRqKAIAIgVBA3RqIgYgBisDACMbIxkgBUECdGooAgBBA3RqKwMAoDkDACAHQQFqIQcMAQsLCwvZAQgAQYwICwEsAEGYCAsjAgAAABwAAABJAG4AdgBhAGwAaQBkACAAbABlAG4AZwB0AGgAQbwICwE8AEHICAstAgAAACYAAAB+AGwAaQBiAC8AcwB0AGEAdABpAGMAYQByAHIAYQB5AC4AdABzAEH8CAsBPABBiAkLLwIAAAAoAAAAQQBsAGwAbwBjAGEAdABpAG8AbgAgAHQAbwBvACAAbABhAHIAZwBlAEG8CQsBPABByAkLJQIAAAAeAAAAfgBsAGkAYgAvAHIAdAAvAHMAdAB1AGIALgB0AHM="),ee=>ee.charCodeAt(0)));let A=new WebAssembly.Instance(lh,{env:{abort(){throw Error("\u8BA1\u7B97\u4E2D\u65AD")}}}).exports,R=A.init(p,h,f,...x,n),k=A.memory.buffer;if(new Uint8Array(k,R,g).set(c),new Float64Array(k,A.sourcePtr(),g).set(u),new Float64Array(k,A.jetPtr(),4*g).set(d),E.length){let ee=A.mediaPtr(),W=new Float64Array(A.memory.buffer,ee,g);for(let{ids:K,rate:B}of E)for(let H of K)W[H]=B}let P=A.setup();if(t.coarse&&!r&&!n&&m.length>1){let ee=m.reduce((W,K)=>u[W]<u[K]?W:K);A.coarseSetup(ee)}let I=new Float32Array(A.memory.buffer,P,g*3+_),L=new Float64Array(A.memory.buffer,A.facePtr(),3*g),O=ah(s,L),X=r&&e.water.particles?oh(e,s,L):null,{planes:V,zones:M}=pa(e,l,c,m,qe),S=0,D=0,$=0,Z=e.objects.filter(ee=>ee.type==="probe"&&!ee.disabled),oe=t.frequency*2*Math.PI,Q=.62/Math.sqrt(981/v+8*72.14/v**3),le={g:l,wet:c,actual:T,volume:w,warnings:y,version:i?.version};function q(){i=r.update(S),new Float64Array(A.memory.buffer,A.sourcePtr(),g).set(u),new Float64Array(A.memory.buffer,A.jetPtr(),4*g).set(d),i.changed&&(new Uint8Array(A.memory.buffer,R,g).set(c),A.remask(),a=!0,le.volume=s.volume,le.version=i.version,{planes:V,zones:M}=pa(e,l,c,m,qe),O.remask(),X?.clip())}n&&e.domain.shape==="custom"&&y.push("\u8FD0\u52A8\u8FB9\u754C\u53EA\u4F5C\u7528\u4E8E\u8BA1\u7B97\u57DF\u9876\u90E8\u7684\u6DB2\u9762"),b>600&&y.push("\u5C04\u6D41\u901F\u5EA6\u8FC7\u9AD8\uFF0C\u5EFA\u8BAE\u589E\u5927\u53E3\u5F84\u6216\u51CF\u5C0F\u6D41\u91CF");function U(ee=1/0){let W=Math.min(n?Q:.04,.56*v/Math.max(.001,$,s.maxSpeed)),K=i?Math.min(ee,i.next-S):1/0,B=Number.isFinite(K)?K/Math.max(1,Math.ceil(K/W-1e-9)):Math.min(W,ee),H=S+.5*B,j=H*oe,Y=0,z=0,te=0,J=0;if(t.motion==="timeline")[Y,z,te,J]=Jl(t,H);else if(n&&t.motion!=="none"&&(H<t.duration||!t.duration)){let ce=t.amplitude*oe**2;if(t.motion==="rotary"){let re=t.angle*Math.PI/180,fe=t.duration?Math.min(.5,t.duration/2):.5,Se=t.duration?Math.min(H,t.duration-H):H,ae=Math.PI/fe,he=Se<fe?.5-.5*Math.cos(ae*Se):1,ue=Se<fe?.5*ae*Math.sin(ae*Se)*(t.duration&&H>t.duration*.5?-1:1):0,xe=Se<fe?.5*ae*ae*Math.cos(ae*Se):0;J=re*(ue*Math.sin(j)+he*oe*Math.cos(j)),te=re*((xe-he*oe**2)*Math.sin(j)+2*ue*oe*Math.cos(j))}else Y=t.motion==="z"?0:ce*Math.sin(j),z=t.motion==="x"?0:ce*(t.motion==="z"?Math.sin(j):Math.cos(j))}if($=A.step(B,Y,z,te,J,t.radius,a?Math.min(500,Math.max(100,4*p)):n?18:12),!Number.isFinite($)||$>5e3||B<1e-10)throw Error("\u8D85\u51FA\u7A33\u5B9A\u8BA1\u7B97\u8303\u56F4\uFF0C\u8BF7\u51CF\u5C0F\u6D41\u91CF\u6216\u8FD0\u52A8\u5F3A\u5EA6");return O.advance(B),X?.move(B),D++,S+=B,a=!1,i&&S>=i.next-1e-8&&q(),B}function ie(){let ee=A.read(),W=0,K=0,B=-1,H=1/0,j,Y,z=0,te=0;for(let ue of m){let xe=ue*3,ve=Math.sqrt(I[xe]**2+I[xe+1]**2+I[xe+2]**2);ve>B&&(B=ve,Y=ue),ve<H&&(H=ve,j=ue),W+=ve,ve<1&&K++}for(let ue=0;ue<_;ue++)z=Math.min(z,I[g*3+ue]),te=Math.max(te,I[g*3+ue]);if(!Number.isFinite(W)||te>l.level*.45||z<-l.level*.45)throw Error("\u8D85\u8FC7\u5C0F\u5E45\u6DB2\u9762\u6A21\u578B\u7684\u9002\u7528\u8303\u56F4");let J=Z.map(ue=>{let xe=ot(l,ue.position);return{id:ue.id,velocity:c[xe]?Array.from(I.subarray(3*xe,3*xe+3)):null}}),ce=ue=>({position:qe(l,ue),velocity:Array.from(I.subarray(3*ue,3*ue+3)),speedCms:Math.hypot(...I.subarray(3*ue,3*ue+3))});m.length||(B=H=0,j=Y=0);let re={min:ce(j),max:ce(Y)},fe=M.map(({id:ue,name:xe,ids:ve})=>{let Ee=1/0,Ce=0,Oe=0;for(let ze of ve){let Ve=ze*3,lt=Math.hypot(I[Ve],I[Ve+1],I[Ve+2]);Ee=Math.min(Ee,lt),Ce=Math.max(Ce,lt),Oe+=lt}return{id:ue,name:xe,count:ve.length,minCms:ve.length?Ee:null,maxCms:ve.length?Ce:null,meanCms:ve.length?Oe/ve.length:null}}),Se=V.map(({id:ue,name:xe,center:ve,faces:Ee,area:Ce,sign:Oe})=>{let ze=0,Ve=0;for(let lt of Ee){let Pl=L[lt]*Oe;ze+=Pl,Ve+=Math.max(0,-Pl)}return{id:ue,name:xe,center:ve,meanNormalCms:Ee.length?ze/Ee.length:null,areaCm2:Ce*Ee.length,netLh:ze*Ce*3.6,reverseLh:Ve*Ce*3.6}}),ae=E.map(({o:ue,ids:xe,axis:ve,rate:Ee})=>{r&&(xe=xe.filter(lt=>c[lt]));let Ce=0;for(let lt of xe)Ce+=ve[0]*I[3*lt]+ve[1]*I[3*lt+1]+ve[2]*I[3*lt+2];let Oe=ue.size["xyz".indexOf(ue.axis)],ze=Ce/(xe.length||1),Ve=Ce*x[0]*x[1]*x[2]/Oe*3.6;return{id:ue.id,rate:Ee,normalCms:ze,flowLh:Ve,headCm:Ee*Math.abs(ze)*Oe/981}});s.externalMedia&&ae.push(...s.externalMedia);let he;if(r){let{depth:ue,flow:xe,spillL:ve}=r.at(S),{events:Ee,alerts:Ce,tanks:Oe,links:ze}=r.model;he={time:S,depth:ue,flow:xe,spillL:ve,tanks:Oe.map(Ve=>Ve.id),links:ze.map(Ve=>Ve.id),events:Ee.filter(Ve=>Ve.time<=S+1e-8),alerts:Ce.filter(Ve=>Ve.time<=S+1e-8),correctionLh:i.correctionLh,version:i.version,particles:X?.snapshot().results}}return{time:S,steps:D,...he?{coupling:he}:{},extrema:re,hydraulic:C,media:ae,minCms:H,sections:Se,regions:fe,volumeL:s.volume,grid:[p,h,f],fluidCells:m.length,maxCms:B,meanCms:W/(m.length||1),slowPct:100*K/(m.length||1),divRms:ee,levelSpanMm:10*(te-z),ports:T,probes:J,warnings:[...y,...te+l.level>l.h?["\u9884\u6D4B\u6DB2\u9762\u8D85\u8FC7\u5BB9\u5668\u9876\u90E8\uFF0C\u672A\u6A21\u62DF\u6EA2\u6D41"]:[]]}}function G(ee=e.tracking,W=!1){return sh(ee,s,V,L,S,W)}return{link:r,particles:X,dye:O,get time(){return S},next:U,meta:le,data:I,result:ie,track:G}}function ch(o,e,t){let n=["x_cm,y_cm,z_cm,vx_cm_s,vy_cm_s,vz_cm_s,speed_cm_s"];for(let s=0;s<e.length;s++)if(e[s]){let r=t.subarray(3*s,3*s+3);n.push([...qe(o,s),...r,Math.hypot(...r)].map(i=>i.toFixed(6)).join(","))}return n.join(`
`)}function uh(o,e,t=!1){if(!(Number.isFinite(e)&&e>=0&&e<=180))throw Error("\u4EFF\u771F\u65F6\u957F\u5E94\u4E3A 0 \u5230 180 \u79D2");let n=dg(o),s=0;for(;n.time<e-1e-9;)if(n.next(e-n.time),++s>8e4)throw Error("\u8D85\u51FA 80000 \u6B65\uFF0C\u8BF7\u964D\u4F4E\u7CBE\u5EA6\u6216\u7F29\u77ED\u65F6\u957F");let r=n.result();o.water&&e>0&&(r.water=n.link?.model??jt(o));let i=e>0&&o.tracking&&!n.particles?n.track(o.tracking,t):null;return i&&(r.tracking=i.results),{report:r,...n.meta,data:n.data,replay:t?i:null}}var Rl=mg(gg(import.meta.url)),oa=El(Rl,"agent-scene.json"),xg=o=>JSON.parse(ks(o,"utf8")),Fs=()=>fg(oa)?xg(oa).scene||wi():wi();function Tl(o){if(o.action==="diagnose"){let{action:n,...s}=o;return Ns(s,Fs()).report}if((o.design||o.description)&&(o.scene=Yr(o.design||Zr(o.description)),delete o.template),o.action==="schema")return{...Wo,projectSchema:Jr,example:wi("channel")};let e=Ho(o.scene||(o.template?null:Fs()),o);if(o.outage!==void 0&&o.action!=="outage")throw Error("outage \u53C2\u6570\u4EC5\u7528\u4E8E outage \u547D\u4EE4\u6216 flow_outage");if(o.action==="outage"){if(o.seconds!=null)throw Error("\u505C\u7535\u8BD5\u7B97\u65F6\u957F\u8BF7\u586B\u5199 outage.seconds");return Vl(e,o.outage)}if(o.action==="levels")return jt(e);if(o.action==="get")return e;let t=uh(e,o.seconds??(o.action==="simulate"?3:0),o.action==="run"&&!!aa);if(o.action==="publish"){let n=oa+"."+process.pid;Xi(n,JSON.stringify({rev:Date.now(),scene:e})),pg(n,oa)}return{scene:e,report:t.report,field:t}}var[Ue,Si,Qe,hh,aa]=process.argv.slice(2),Xt=o=>console.log(JSON.stringify(o));if(Ue==="mcp"){let o={type:"object",additionalProperties:{type:"object"}},e={type:"object",additionalProperties:!1,description:'Read-only overrides. Use links and tanks keyed by ID, e.g. {"links":{"down":{"crest":37}}}. Units cm, cm\xB2, L/h and seconds.',properties:{seconds:{type:"number",minimum:.1,maximum:3600},stopAt:{type:"number",minimum:0},restartAt:{type:"number",minimum:0},holdSeconds:{type:"number",exclusiveMinimum:0},minFraction:{type:"number",exclusiveMinimum:0,maximum:1},tanks:o,links:o}},t=["schema","get","levels","outage","simulate","publish","diagnose"].map(n=>({name:"flow_"+n,description:{outage:"Check power failure, spills by phase, pump restart and sustained circulation. Use a project or template and optional outage overrides. No publishing.",levels:"Simulate water storage, power loss and siphon break without running CFD; time in water.seconds",diagnose:"Inspect a full project passed as scene. Returns issues and suggested changes without modifying or publishing.",schema:"Get modeling conventions and example",get:"Get current or build new project JSON",simulate:"Build and simulate a scene without changing the browser project",publish:"Explicitly publish a validated scene to this local workspace for preview"}[n],inputSchema:{type:"object",properties:{...n==="outage"?{outage:e}:{},design:{type:"object",description:"Aquarium design in cm: length, width, height, level, flow, diameter, inlet and outlet (left-high, left-low, right-high, right-low), probes, bare. Or preset rear (60x40x40) with depth, flow, level, gap, crest and angle. Or preset mytank (photo aquarium) with flow, elevation deg, skimmer %, holes, holeDiameter cm, span cm and drag /s. Or preset no3 with frequency, angle, duration, volumeMl."},template:{type:"string",enum:Wo.templates},scene:{type:"object"},name:{type:"string"},domain:{type:"object"},settings:{type:"object"},water:Jr.properties.water,tracking:{type:"object",description:"Frozen-field particle experiment. Use template filtered or supply count, seconds, settling, lift, center, size, entry and returnId."},hydraulics:{type:"object",description:"Series pump curve [L/h,cm] pairs, staticHead and pipeHead in cm"},controls:{type:"array",items:{type:"object"}},values:{type:"object"},measurements:{type:"array",items:{type:"object"}},ui:{type:"object"},ops:{type:"array",items:{type:"object"}},...n==="outage"?{}:{seconds:{type:"number",minimum:0,maximum:180}}}}}));for await(let n of yg({input:process.stdin})){let s;try{if(s=JSON.parse(n),s.id===void 0)continue;let r={};if(s.method==="initialize")r={protocolVersion:s.params.protocolVersion,capabilities:{tools:{}},serverInfo:{name:"flowlab",version:"1.0.0"}};else if(s.method==="tools/list")r={tools:t};else if(s.method==="tools/call"){if(!t.some(a=>a.name===s.params.name))throw Error("Unknown tool");let i=Tl({...s.params.arguments,action:s.params.name.slice(5)});r={content:[{type:"text",text:JSON.stringify(i.report||i)}]}}else if(s.method!=="ping"){Xt({jsonrpc:"2.0",id:s.id,error:{code:-32601,message:"Method not found"}});continue}Xt({jsonrpc:"2.0",id:s.id,result:r})}catch(r){Xt({jsonrpc:"2.0",id:s?.id??null,result:{isError:!0,content:[{type:"text",text:r.message}]}})}}}else try{if(Ue==="schema"||!Ue)Xt(Si==="--json"?Jr:Tl({action:"schema"}));else if(Ue==="diagnose"||Ue==="repair"){let o=ks(Si==="-"?0:Si,"utf8"),{report:e,candidate:t,alternative:n}=Ns(o,Fs());if(Ue==="repair"&&t){if(!Qe||Qe.startsWith("--"))throw Error("\u8BF7\u6307\u5B9A\u65B0\u7684\u9879\u76EE JSON \u8F93\u51FA\u8DEF\u5F84");if(process.argv[5]&&process.argv[5]!=="--omit-profile")throw Error("\u65E0\u6CD5\u8BC6\u522B\u7684\u4FEE\u590D\u9009\u9879");process.argv[5]==="--omit-profile"&&n&&(delete t.ui.profile,e.profileOmitted=!0);let s=Ns(t);if(s.report.status!=="ok")throw Error("\u4FEE\u590D\u540E\u672A\u901A\u8FC7\u590D\u67E5\uFF0C\u5DF2\u505C\u6B62\u5199\u5165");Xi(Qe,JSON.stringify(t,null,2)+`
`,{flag:"wx"}),e.saved=Qe,e.rechecked=s.report.status}else e.status!=="ok"&&(process.exitCode=e.status==="review"?2:1);Xt(e)}else if(Ue==="template")Xt(wi(Si));else if(Ue==="get")Xt(Fs());else if(Ue==="mesh"){let o=ks(Si),e=Si.toLowerCase().split(".").pop(),{vertices:t,size:n}=await nh(o.buffer.slice(o.byteOffset,o.byteOffset+o.byteLength),e),s=Number(hh??1);if(!(s>0))throw Error("Positive unit scale required");let r=n.map(l=>l*s),i={id:"body",type:"mesh",vertices:t,size:r,position:r.map(l=>l/2),role:"water"},a=Ho(null,{template:"blank",domain:{shape:"custom",size:r,level:r[1]},ops:[{op:"add",object:i}]});Xi(Qe,JSON.stringify(a)),Xt({size:r,faces:t.length/9})}else{if(!["build","validate","levels","outage","run","publish","page"].includes(Ue))throw Error("Commands: template, mesh, schema, diagnose, repair, page, build, levels, outage, run, validate, publish, get, mcp");let o=ks(Si==="-"?0:Si,"utf8");if(Ue==="validate"){let{report:s}=Ns(o,Fs());if(s.status!=="ok")throw process.exitCode=s.status==="review"?2:1,Error(JSON.stringify(s))}let e=jo(o),t=e.version||e.domain&&e.objects?{scene:e,outage:e.outage}:e,n=Tl({...t,action:Ue,seconds:Ue==="run"?Number(hh??e.seconds??3):Ue==="outage"?t.seconds:0});if(Ue==="levels"||Ue==="outage")Xt(n);else if(Ue==="page"){if(!Qe||Al(Qe)===El(Rl,"index.html"))throw Error("\u8BF7\u9009\u62E9\u65B0\u7684 HTML \u6587\u4EF6\u540D");let s=ks(El(Rl,"index.html"),"utf8"),r=JSON.stringify(n.scene).replaceAll("<","\\u003c");Xi(Qe,s.replace("<body>",()=>'<body><script type="application/json" id="embedded">'+r+"</script>"))}if(Ue==="build"&&Qe&&Xi(Qe,JSON.stringify(n.scene,null,2)),Ue==="run"&&aa){if(!n.field.replay)throw Error("\u5BFC\u51FA\u9897\u7C92\u8F68\u8FF9\u9700\u8981 tracking \u8BBE\u7F6E\u4E0E\u6B63\u7684\u6C34\u6D41\u4EFF\u771F\u65F6\u957F");if(Qe&&Al(aa)===Al(Qe))throw Error("\u8BF7\u5206\u5F00\u4FDD\u5B58\u6D41\u573A CSV \u4E0E\u8F68\u8FF9 JSON");Xi(aa,JSON.stringify(rh(n.scene,n.field.replay)),{flag:"wx"})}Ue==="run"&&Qe&&Qe!=="-"&&Xi(Qe,ch(n.field.g,n.field.wet,n.field.data)),Ue!=="levels"&&Ue!=="outage"&&Xt(Ue==="build"&&!Qe?n.scene:n.report)}}catch(o){console.error(o.message),process.exitCode??=1}
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

/*Required Notice: Copyright (c) 2026 fishoil (FlowLab)

FlowLab is offered under the PolyForm Noncommercial License 1.0.0.
For commercial licensing inquiries, contact fishoil via the project repository.
Third-party components remain subject to their respective licenses.

# PolyForm Noncommercial License 1.0.0

<https://polyformproject.org/licenses/noncommercial/1.0.0>

## Acceptance

In order to get any license under these terms, you must agree
to them as both strict obligations and conditions to all
your licenses.

## Copyright License

The licensor grants you a copyright license for the
software to do everything you might do with the software
that would otherwise infringe the licensor's copyright
in it for any permitted purpose.  However, you may
only distribute the software according to [Distribution
License](#distribution-license) and make changes or new works
based on the software according to [Changes and New Works
License](#changes-and-new-works-license).

## Distribution License

The licensor grants you an additional copyright license
to distribute copies of the software.  Your license
to distribute covers distributing the software with
changes and new works permitted by [Changes and New Works
License](#changes-and-new-works-license).

## Notices

You must ensure that anyone who gets a copy of any part of
the software from you also gets a copy of these terms or the
URL for them above, as well as copies of any plain-text lines
beginning with `Required Notice:` that the licensor provided
with the software.  For example:

> Required Notice: Copyright Yoyodyne, Inc. (http://example.com)

## Changes and New Works License

The licensor grants you an additional copyright license to
make changes and new works based on the software for any
permitted purpose.

## Patent License

The licensor grants you a patent license for the software that
covers patent claims the licensor can license, or becomes able
to license, that you would infringe by using the software.

## Noncommercial Purposes

Any noncommercial purpose is a permitted purpose.

## Personal Uses

Personal use for research, experiment, and testing for
the benefit of public knowledge, personal study, private
entertainment, hobby projects, amateur pursuits, or religious
observance, without any anticipated commercial application,
is use for a permitted purpose.

## Noncommercial Organizations

Use by any charitable organization, educational institution,
public research organization, public safety or health
organization, environmental protection organization,
or government institution is use for a permitted purpose
regardless of the source of funding or obligations resulting
from the funding.

## Fair Use

You may have "fair use" rights for the software under the
law. These terms do not limit them.

## No Other Rights

These terms do not allow you to sublicense or transfer any of
your licenses to anyone else, or prevent the licensor from
granting licenses to anyone else.  These terms do not imply
any other licenses.

## Patent Defense

If you make any written claim that the software infringes or
contributes to infringement of any patent, your patent license
for the software granted under these terms ends immediately. If
your company makes such a claim, your patent license ends
immediately for work on behalf of your company.

## Violations

The first time you are notified in writing that you have
violated any of these terms, or done anything with the software
not covered by your licenses, your licenses can nonetheless
continue if you come into full compliance with these terms,
and take practical steps to correct past violations, within
32 days of receiving notice.  Otherwise, all your licenses
end immediately.

## No Liability

***As far as the law allows, the software comes as is, without
any warranty or condition, and the licensor will not be liable
to you for any damages arising out of these terms or the use
or nature of the software, under any kind of legal claim.***

## Definitions

The **licensor** is the individual or entity offering these
terms, and the **software** is the software the licensor makes
available under these terms.

**You** refers to the individual or entity agreeing to these
terms.

**Your company** is any legal entity, sole proprietorship,
or other kind of organization that you work for, plus all
organizations that have control over, are under the control of,
or are under common control with that organization.  **Control**
means ownership of substantially all the assets of an entity,
or the power to direct its management and policies by vote,
contract, or otherwise.  Control can be direct or indirect.

**Your licenses** are all the licenses granted to you for the
software under these terms.

**Use** means anything you do with the software requiring one
of your licenses.

Third-party notices

three
The MIT License

Copyright © 2010-2026 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.

lucide
ISC License

Copyright (c) 2026 Lucide Icons and Contributors

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted, provided that the above
copyright notice and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.

---

The following Lucide icons are derived from the Feather project:

airplay, alert-circle, alert-octagon, alert-triangle, aperture, arrow-down-circle, arrow-down-left, arrow-down-right, arrow-down, arrow-left-circle, arrow-left, arrow-right-circle, arrow-right, arrow-up-circle, arrow-up-left, arrow-up-right, arrow-up, at-sign, calendar, cast, check, chevron-down, chevron-left, chevron-right, chevron-up, chevrons-down, chevrons-left, chevrons-right, chevrons-up, circle, clipboard, clock, code, columns, command, compass, corner-down-left, corner-down-right, corner-left-down, corner-left-up, corner-right-down, corner-right-up, corner-up-left, corner-up-right, crosshair, database, divide-circle, divide-square, dollar-sign, download, external-link, feather, frown, hash, headphones, help-circle, info, italic, key, layout, life-buoy, link-2, link, loader, lock, log-in, log-out, maximize, meh, minimize, minimize-2, minus-circle, minus-square, minus, monitor, moon, more-horizontal, more-vertical, move, music, navigation-2, navigation, octagon, pause-circle, percent, plus-circle, plus-square, plus, power, radio, rss, search, server, share, shopping-bag, sidebar, smartphone, smile, square, table-2, tablet, target, terminal, trash-2, trash, triangle, tv, type, upload, x-circle, x-octagon, x-square, x, zoom-in, zoom-out

The MIT License (MIT) (for the icons listed above)

Copyright (c) 2013-present Cole Bemis

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

assemblyscript
                                 Apache License
                           Version 2.0, January 2004
                        http://www.apache.org/licenses/

   TERMS AND CONDITIONS FOR USE, REPRODUCTION, AND DISTRIBUTION

   1. Definitions.

      "License" shall mean the terms and conditions for use, reproduction,
      and distribution as defined by Sections 1 through 9 of this document.

      "Licensor" shall mean the copyright owner or entity authorized by
      the copyright owner that is granting the License.

      "Legal Entity" shall mean the union of the acting entity and all
      other entities that control, are controlled by, or are under common
      control with that entity. For the purposes of this definition,
      "control" means (i) the power, direct or indirect, to cause the
      direction or management of such entity, whether by contract or
      otherwise, or (ii) ownership of fifty percent (50%) or more of the
      outstanding shares, or (iii) beneficial ownership of such entity.

      "You" (or "Your") shall mean an individual or Legal Entity
      exercising permissions granted by this License.

      "Source" form shall mean the preferred form for making modifications,
      including but not limited to software source code, documentation
      source, and configuration files.

      "Object" form shall mean any form resulting from mechanical
      transformation or translation of a Source form, including but
      not limited to compiled object code, generated documentation,
      and conversions to other media types.

      "Work" shall mean the work of authorship, whether in Source or
      Object form, made available under the License, as indicated by a
      copyright notice that is included in or attached to the work
      (an example is provided in the Appendix below).

      "Derivative Works" shall mean any work, whether in Source or Object
      form, that is based on (or derived from) the Work and for which the
      editorial revisions, annotations, elaborations, or other modifications
      represent, as a whole, an original work of authorship. For the purposes
      of this License, Derivative Works shall not include works that remain
      separable from, or merely link (or bind by name) to the interfaces of,
      the Work and Derivative Works thereof.

      "Contribution" shall mean any work of authorship, including
      the original version of the Work and any modifications or additions
      to that Work or Derivative Works thereof, that is intentionally
      submitted to Licensor for inclusion in the Work by the copyright owner
      or by an individual or Legal Entity authorized to submit on behalf of
      the copyright owner. For the purposes of this definition, "submitted"
      means any form of electronic, verbal, or written communication sent
      to the Licensor or its representatives, including but not limited to
      communication on electronic mailing lists, source code control systems,
      and issue tracking systems that are managed by, or on behalf of, the
      Licensor for the purpose of discussing and improving the Work, but
      excluding communication that is conspicuously marked or otherwise
      designated in writing by the copyright owner as "Not a Contribution."

      "Contributor" shall mean Licensor and any individual or Legal Entity
      on behalf of whom a Contribution has been received by Licensor and
      subsequently incorporated within the Work.

   2. Grant of Copyright License. Subject to the terms and conditions of
      this License, each Contributor hereby grants to You a perpetual,
      worldwide, non-exclusive, no-charge, royalty-free, irrevocable
      copyright license to reproduce, prepare Derivative Works of,
      publicly display, publicly perform, sublicense, and distribute the
      Work and such Derivative Works in Source or Object form.

   3. Grant of Patent License. Subject to the terms and conditions of
      this License, each Contributor hereby grants to You a perpetual,
      worldwide, non-exclusive, no-charge, royalty-free, irrevocable
      (except as stated in this section) patent license to make, have made,
      use, offer to sell, sell, import, and otherwise transfer the Work,
      where such license applies only to those patent claims licensable
      by such Contributor that are necessarily infringed by their
      Contribution(s) alone or by combination of their Contribution(s)
      with the Work to which such Contribution(s) was submitted. If You
      institute patent litigation against any entity (including a
      cross-claim or counterclaim in a lawsuit) alleging that the Work
      or a Contribution incorporated within the Work constitutes direct
      or contributory patent infringement, then any patent licenses
      granted to You under this License for that Work shall terminate
      as of the date such litigation is filed.

   4. Redistribution. You may reproduce and distribute copies of the
      Work or Derivative Works thereof in any medium, with or without
      modifications, and in Source or Object form, provided that You
      meet the following conditions:

      (a) You must give any other recipients of the Work or
          Derivative Works a copy of this License; and

      (b) You must cause any modified files to carry prominent notices
          stating that You changed the files; and

      (c) You must retain, in the Source form of any Derivative Works
          that You distribute, all copyright, patent, trademark, and
          attribution notices from the Source form of the Work,
          excluding those notices that do not pertain to any part of
          the Derivative Works; and

      (d) If the Work includes a "NOTICE" text file as part of its
          distribution, then any Derivative Works that You distribute must
          include a readable copy of the attribution notices contained
          within such NOTICE file, excluding those notices that do not
          pertain to any part of the Derivative Works, in at least one
          of the following places: within a NOTICE text file distributed
          as part of the Derivative Works; within the Source form or
          documentation, if provided along with the Derivative Works; or,
          within a display generated by the Derivative Works, if and
          wherever such third-party notices normally appear. The contents
          of the NOTICE file are for informational purposes only and
          do not modify the License. You may add Your own attribution
          notices within Derivative Works that You distribute, alongside
          or as an addendum to the NOTICE text from the Work, provided
          that such additional attribution notices cannot be construed
          as modifying the License.

      You may add Your own copyright statement to Your modifications and
      may provide additional or different license terms and conditions
      for use, reproduction, or distribution of Your modifications, or
      for any such Derivative Works as a whole, provided Your use,
      reproduction, and distribution of the Work otherwise complies with
      the conditions stated in this License.

   5. Submission of Contributions. Unless You explicitly state otherwise,
      any Contribution intentionally submitted for inclusion in the Work
      by You to the Licensor shall be under the terms and conditions of
      this License, without any additional terms or conditions.
      Notwithstanding the above, nothing herein shall supersede or modify
      the terms of any separate license agreement you may have executed
      with Licensor regarding such Contributions.

   6. Trademarks. This License does not grant permission to use the trade
      names, trademarks, service marks, or product names of the Licensor,
      except as required for reasonable and customary use in describing the
      origin of the Work and reproducing the content of the NOTICE file.

   7. Disclaimer of Warranty. Unless required by applicable law or
      agreed to in writing, Licensor provides the Work (and each
      Contributor provides its Contributions) on an "AS IS" BASIS,
      WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or
      implied, including, without limitation, any warranties or conditions
      of TITLE, NON-INFRINGEMENT, MERCHANTABILITY, or FITNESS FOR A
      PARTICULAR PURPOSE. You are solely responsible for determining the
      appropriateness of using or redistributing the Work and assume any
      risks associated with Your exercise of permissions under this License.

   8. Limitation of Liability. In no event and under no legal theory,
      whether in tort (including negligence), contract, or otherwise,
      unless required by applicable law (such as deliberate and grossly
      negligent acts) or agreed to in writing, shall any Contributor be
      liable to You for damages, including any direct, indirect, special,
      incidental, or consequential damages of any character arising as a
      result of this License or out of the use or inability to use the
      Work (including but not limited to damages for loss of goodwill,
      work stoppage, computer failure or malfunction, or any and all
      other commercial damages or losses), even if such Contributor
      has been advised of the possibility of such damages.

   9. Accepting Warranty or Additional Liability. While redistributing
      the Work or Derivative Works thereof, You may choose to offer,
      and charge a fee for, acceptance of support, warranty, indemnity,
      or other liability obligations and/or rights consistent with this
      License. However, in accepting such obligations, You may act only
      on Your own behalf and on Your sole responsibility, not on behalf
      of any other Contributor, and only if You agree to indemnify,
      defend, and hold each Contributor harmless for any liability
      incurred by, or claims asserted against, such Contributor by reason
      of your accepting any such warranty or additional liability.

   END OF TERMS AND CONDITIONS

   APPENDIX: How to apply the Apache License to your work.

      To apply the Apache License to your work, attach the following
      boilerplate notice, with the fields enclosed by brackets "{}"
      replaced with your own identifying information. (Don't include
      the brackets!)  The text should be enclosed in the appropriate
      comment syntax for the file format. We also recommend that a
      file or class name and description of purpose be included on the
      same "printed page" as the copyright notice for easier
      identification within third-party archives.

   Copyright {yyyy} {name of copyright owner}

   Licensed under the Apache License, Version 2.0 (the "License");
   you may not use this file except in compliance with the License.
   You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.

ajv
The MIT License (MIT)

Copyright (c) 2015-2021 Evgeny Poberezkin

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.



fast-deep-equal
MIT License

Copyright (c) 2017 Evgeny Poberezkin

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.


fflate
MIT License

Copyright (c) 2026 Arjun Barrett

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.*/