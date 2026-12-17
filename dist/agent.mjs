var Il=(o,e)=>()=>{try{return e||o((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};var Wl=Il((Lg,Gl)=>{"use strict";Gl.exports=function o(e,t){if(e===t)return!0;if(e&&t&&typeof e=="object"&&typeof t=="object"){if(e.constructor!==t.constructor)return!1;var n,s,a;if(Array.isArray(e)){if(n=e.length,n!=t.length)return!1;for(s=n;s--!==0;)if(!o(e[s],t[s]))return!1;return!0}if(e.constructor===RegExp)return e.source===t.source&&e.flags===t.flags;if(e.valueOf!==Object.prototype.valueOf)return e.valueOf()===t.valueOf();if(e.toString!==Object.prototype.toString)return e.toString()===t.toString();if(a=Object.keys(e),n=a.length,n!==Object.keys(t).length)return!1;for(s=n;s--!==0;)if(!Object.prototype.hasOwnProperty.call(t,a[s]))return!1;for(s=n;s--!==0;){var i=a[s];if(!o(e[i],t[i]))return!1}return!0}return e!==e&&t!==t}});var Xl=Il(pa=>{"use strict";Object.defineProperty(pa,"__esModule",{value:!0});var ql=Wl();ql.code='require("ajv/dist/runtime/equal").default';pa.default=ql});var ca={floss:{name:"\u7269\u7406\u68C9",resistance:55,capturePct:42,color:"#089baf"},sponge:{name:"\u751F\u5316\u68C9",resistance:18,capturePct:9,color:"#4161bb"},rings:{name:"\u9676\u74F7\u73AF",resistance:7,capturePct:1,color:"#ca823c"},custom:{name:"\u81EA\u5B9A\u4E49\u6EE4\u6750",resistance:10,capturePct:0,color:"#7572b8"}};function Us(o="floss"){if(!Object.hasOwn(ca,o))throw Error("\u672A\u77E5\u6EE4\u6750\u7C7B\u578B");let{name:e,...t}=ca[o];return{...t,material:o,clogging:0,axis:"y",opacity:.36,role:"reference"}}function ua(o){let[e,,t]=o.size;return{count:300,seconds:60,seed:42,settling:.5,lift:2,release:"volume",center:[e/2,o.level/2,t/2],size:[e,o.level,t],entry:"",returnId:""}}function Nl(o){let e=(n,s)=>{if(!n)throw Error(s)},t=(n,s,a)=>Number.isFinite(n)&&n>=s&&n<=a;for(let n of o.objects)n.type==="media"&&(e(n.networkOnly==null||typeof n.networkOnly=="boolean","networkOnly \u5E94\u4E3A\u5E03\u5C14\u503C"),e(Object.hasOwn(ca,n.material)&&["x","y","z"].includes(n.axis)&&n.role==="reference","\u6EE4\u6750\u9700\u8981\u6750\u6599\u3001\u5C40\u90E8\u8FC7\u6C34\u8F74\u4E0E reference \u7528\u9014"),e(t(n.clogging,0,100)&&t(n.resistance,0,500)&&t(n.capturePct,0,100),"\u6EE4\u6750\u963B\u529B\u5E94\u4E3A 0\u2013500\uFF0C\u5835\u585E\u548C\u6BCF\u5398\u7C73\u622A\u7559\u7387\u4E3A 0\u2013100%"));if(o.hydraulics!=null){let n=o.hydraulics;e(n&&typeof n=="object"&&!Array.isArray(n),"hydraulics \u5E94\u4E3A\u5BF9\u8C61"),n.staticHead??=0,n.pipeHead??=0,e(t(n.staticHead,0,1e5)&&t(n.pipeHead,0,1e5),"\u9759\u626C\u7A0B\u548C\u7BA1\u635F\u5E94\u4E3A\u975E\u8D1F\u5398\u7C73\u6570");let s=n.curve;e(Array.isArray(s)&&s.length>=2&&s.length<=32&&s.every((a,i)=>Array.isArray(a)&&a.length===2&&t(a[0],0,1e6)&&t(a[1],0,1e5)&&(!i||a[0]>s[i-1][0]&&a[1]<s[i-1][1]))&&s[0][0]===0&&s.at(-1)[1]===0,"\u6CF5\u66F2\u7EBF\u6309 [L/h,cm] \u4ECE\u96F6\u6D41\u91CF\u5230\u96F6\u626C\u7A0B\uFF0C\u6D41\u91CF\u9012\u589E\u4E14\u626C\u7A0B\u9012\u51CF")}if(o.tracking!=null){let n=o.tracking;e(n&&typeof n=="object"&&!Array.isArray(n),"tracking \u5E94\u4E3A\u5BF9\u8C61");let s=o.tracking={...ua(o.domain),...n};e(["volume","bottom","point"].includes(s.release)&&[s.size,s.center].every(a=>Array.isArray(a)&&a.length===3&&a.every(Number.isFinite))&&s.size.every(a=>a>0),"\u8BF7\u68C0\u67E5\u6295\u653E\u65B9\u5F0F\u3001\u4E2D\u5FC3\u548C\u5C3A\u5BF8"),e(Number.isInteger(s.count)&&t(s.count,1,3e3)&&t(s.seconds,.1,300)&&Number.isInteger(s.seed)&&t(s.seed,0,2147483647),"\u9897\u7C92\u6570 1\u20133000\uFF0C\u8FFD\u8E2A\u65F6\u957F 0.1\u2013300 \u79D2\uFF0C\u79CD\u5B50\u4E3A\u975E\u8D1F\u6574\u6570"),e(t(s.settling,0,50)&&t(s.lift,0,100),"\u6C89\u901F 0\u201350\u3001\u8D77\u52A8\u6D41\u901F 0\u2013100 cm/s"),e([s.entry,s.returnId].every(a=>typeof a=="string"&&/^[a-zA-Z0-9_.-]{0,64}$/.test(a)),"\u65E0\u6548\u5165\u6EE4\u65AD\u9762\u6216\u56DE\u6C34\u53E3 ID")}}function Nn(o){return o.resistance*(1+9*(o.clogging/100)**2)}function Ll(o,e){let t=o.objects.reduce((r,l)=>r+(l.type==="inlet"&&!l.disabled?l.flow:0),0),n=o.hydraulics;if(n&&!t)throw Error("\u6CF5\u66F2\u7EBF\u9700\u8981\u6709\u8BBE\u5B9A\u6D41\u91CF\u7684\u8FDB\u6C34\u53E3");let a=e.map(({o:r})=>{let l="xyz".indexOf(r.axis),c=r.size[l],u=r.size.reduce((d,m)=>d*m,1)/c;return{id:r.id,rate:Nn(r),length:c,area:u}}).reduce((r,l)=>r+l.rate*l.length/(3.6*l.area*981),0),i=t;if(n){let r=n.curve,l=0,c=r.at(-1)[0];for(let u=0;u<54;u++){let d=(l+c)/2,m=r.findIndex(C=>C[0]>=d),[f,x]=r[m-1],[v,A]=r[m];x+(A-x)*(d-f)/(v-f)>n.staticHead+n.pipeHead*(d/t)**2+a*d?l=d:c=d}i=l}return{mode:n?"curve":"fixed",ratedLh:t,flowLh:i,mediaHeadCm:a*i,systemHeadCm:n?n.staticHead+n.pipeHead*(i/t)**2+a*i:null}}var Dl={loop:"\u5916\u7F6E\u6EE4\u6876 \xB7 \u95ED\u8DEF",hob:"\u58C1\u6302\u8FC7\u6EE4",tray:"\u5468\u8F6C\u7BB1\u4E0A\u6EE4",sidebox:"\u4FA7\u6EE4\u6A21\u5757",rearbox:"\u80CC\u6EE4\u6A21\u5757",ports:"\u72EC\u7ACB\u8FDB\u6392\u6C34",rear:"\u4E09\u4ED3\u80CC\u6EE4",sump:"\u6EA2\u6D41\u5E95\u6EE4",backpack:"\u8679\u5438\u80CC\u5305\u8F6C\u5E95\u6EE4",siphon:"\u76F4\u7BA1\u8679\u5438",custom:"\u81EA\u5B9A\u4E49\u6C34\u8DEF"},Fl={auto:"\u81EA\u52A8",fixed:"\u56FA\u5B9A\u6C34\u9762",wave:"\u5C0F\u5E45\u81EA\u7531\u9762"},Ln=o=>o.settings.surface==="wave"||(o.settings.surface??"auto")==="auto"&&o.settings.motion!=="none",gh=(o,e)=>Object.hasOwn(o,e),Ce=(o,e)=>{if(!o)throw Error(e)},kl=o=>typeof o=="string"&&/^[\w.-]{1,64}$/.test(o),Te=(o,e,t,n)=>Ce(Number.isFinite(o)&&o>=e&&o<=t,n+" \u5E94\u5728 "+e+" \u81F3 "+t+" \u4E4B\u95F4"),Ai=(o,e)=>o.objects.find(t=>t.id===e&&!t.disabled),Xi=(o,e)=>o.objects.filter(t=>t.type===e&&!t.disabled);function yh(o){if(["sill","under0","over0","under1","over1","pickup","return"].every(n=>Ai(o,n)))return"rear";let e=Xi(o,"inlet"),t=Xi(o,"outlet");return e.length===1&&t.length===1&&e[0].flow===t[0].flow?"loop":"ports"}var Ti=["hob","tray","sidebox","rearbox"],zs=["sump","backpack","siphon"],Xt=o=>!!o.water&&(o.water.coupled??(o.water.particles||zs.includes(o.water.preset)||Ti.includes(o.water.preset)))&&!Ln(o);function kn(o,e=yh(o)){let t={preset:e,seconds:90};if(e==="loop"&&(t.capturePct=0),Ti.includes(e)){let[n,s,a]=o.domain.size,i=o.domain.level,r=e==="sidebox"||e==="rearbox",l=e==="tray",c=r?(e==="sidebox"?a:n)*Math.min(10,n*.2,a*.4):Math.min(n*a*.6,l?900:150);Object.assign(t,{sumpArea:c,sumpHeight:r?s:l?25:14,sumpLevel:r?i:l?12:9,crest:r?Math.max(0,i-1):l?10:8,width:Math.min(10,n,a),diameter:3,base:r?0:l?s+4:Math.max(0,s-7),capturePct:0})}if(["siphon","sump","backpack"].includes(e)&&Object.assign(t,{seconds:180,base:75,sumpArea:800,sumpHeight:35,sumpLevel:20,diameter:2,cutoff:5,crest:Math.max(0,o.domain.level-1),width:12,breakLevel:Math.max(0,o.domain.level-3),returnDiameter:1.6,stopAt:20,restartAt:55,...e==="siphon"?{primed:!0}:e==="backpack"?{primed:!0,uDiameter:2.5,retention:9,mouth:3,boxArea:120}:{}}),e==="custom"){let n=Ol(o,kn(o,"ports"));t.tanks=n.tanks,t.links=n.links}return t}function Ol(o,e){let[t,n,s]=o.domain.size,a=o.domain.level,i=(k,D,T,y=a,g=n,h=0)=>({id:k,name:D,area:T,level:y,height:g,base:h}),r=i("main","\u4E3B\u7F38",e.area??t*s*(o.domain.shape==="cylinder"?Math.PI/4:1));o.domain.shape!=="custom"&&(r.rect=[0,0,t,s],o.domain.shape==="cylinder"&&(r.round=!0));let l=Xi(o,"inlet"),c=Xi(o,"outlet");if(e.preset==="custom")return{tanks:structuredClone(e.tanks),links:structuredClone(e.links)};if(e.preset==="ports")return{tanks:[r],links:[...l.map(k=>({id:k.id,type:"fill",to:"main",flow:k.flow,returnId:k.id})),...c.map(k=>({id:k.id,type:"drain",from:"main",flow:k.flow,intake:k.id,cutoff:k.position[1]}))]};let u=l[0],d=c[0];(e.preset==="loop"||e.preset==="rear")&&Ce(l.length===1&&c.length===1,"\u8BE5\u65B9\u6848\u9700\u8981\u4E00\u4E2A\u8FDB\u6C34\u53E3\u548C\u4E00\u4E2A\u5438\u53E3\uFF0C\u591A\u56DE\u8DEF\u8BF7\u7528\u81EA\u5B9A\u4E49\u6C34\u8DEF");let m=l.length===1&&c.length===1?{returnId:u.id,intake:d.id}:{},f={id:"pump",type:"pump",from:"end",to:"main",flow:e.flow??u?.flow??1500,...m};if(e.preset==="loop")return{tanks:[r],links:[{...f,type:"loop",from:"main",cutoff:d.position[1],capturePct:e.capturePct??0}]};if(Ti.includes(e.preset)){Ce(u&&d,"\u8FC7\u6EE4\u6A21\u5757\u9700\u8981\u8FDB\u51FA\u6C34\u53E3");let k=["sidebox","rearbox"].includes(e.preset),D=i("filter",Dl[e.preset],e.sumpArea,e.sumpLevel,e.sumpHeight,e.base),T=Math.min(t,Math.sqrt(e.sumpArea*2));D.rect=e.preset==="sidebox"?[t,0,e.sumpArea/s,s]:e.preset==="rearbox"?[0,-e.sumpArea/t,t,e.sumpArea/t]:e.preset==="tray"?[(t-T)/2,(s-e.sumpArea/T)/2,T,e.sumpArea/T]:[Math.min(Math.max(0,d.position[0]-T/2),t-T),-e.sumpArea/T,T,e.sumpArea/T],D.schematic=!0;let y={id:"overflow",type:"weir",width:e.width,crest:e.crest,limitArea:Math.PI*e.diameter**2/4},g={id:"pump",type:"pump",flow:f.flow,capturePct:e.capturePct??0};return{tanks:[r,D],links:k?[{...y,from:"main",to:"filter",intake:d.id},{...g,from:"filter",to:"main",returnId:u.id,cutoff:e.cutoff??Math.min(5,e.sumpLevel*.5)}]:[{...g,from:"main",to:"filter",intake:d.id,cutoff:e.cutoff??d.position[1]},{...y,from:"filter",to:"main",returnId:u.id}]}}if(e.preset==="rear"){let[k,D,T,y,g]=["sill","under0","over0","under1","over1"].map(O=>Ai(o,O));Ce([k,D,T,y,g].every(O=>O?.type==="box"&&O.rotation.every(Y=>Y===0)),"\u80CC\u6EE4\u9884\u8BBE\u9700\u8981\u6807\u51C6\u8FDB\u6C34\u7A97\u548C\u56DB\u5757\u7AD6\u76F4\u9694\u677F");let h=D.size[2],p=(O,Y,te)=>O.position[Y]+te*O.size[Y]/2,b=[p(D,0,-1),p(T,0,-1)-p(D,0,1),p(y,0,-1)-p(T,0,1),p(g,0,-1)-p(y,0,1),t-p(g,0,1)];r.area=t*(s-p(k,2,1));let _=["first","rise1","middle","rise2","end"],M=[r,...b.map((O,Y)=>i(_[Y],["\u8FDB\u6C34\u4ED3","\u4E0A\u5347\u9053 1","\u6EE4\u6750\u4ED3","\u4E0A\u5347\u9053 2","\u6CF5\u4ED3"][Y],O*h))],I=p(k,2,1);r.rect=[0,I,t,s-I];let B=[0,...[D,T,y,g].map(O=>p(O,0,1))];for(let O=0;O<5;O++)M[O+1].rect=[B[O],0,b[O],h];let W=(O,Y,te,se,ce)=>({id:O,type:"weir",from:Y,to:te,crest:p(se,1,1),width:ce}),z=(O,Y,te,se,ce)=>({id:O,type:"opening",from:Y,to:te,area:h*p(se,1,-1),height:p(se,1,-1),...Ai(o,ce)?{media:[ce]}:{}}),L=[W("window","main","first",k,k.size[0]),z("under0","first","rise1",D,"pad"),W("over0","rise1","middle",T,h),z("under1","middle","rise2",y,"bio"),W("over1","rise2","end",g,h)];return p(k,1,-1)>1e-6&&L.push({id:"slot",type:"opening",from:"main",to:"first",area:k.size[0]*p(k,1,-1),height:p(k,1,-1)}),L.push({...f,cutoff:e.cutoff??d.position[1]}),{tanks:M,links:L}}r.base=e.base;let x=k=>Math.PI*k*k/4;Te(e.diameter,.01,500,"\u4E0B\u6C34\u5185\u5F84"),Te(e.returnDiameter,0,500,"\u56DE\u6C34\u5185\u5F84");let v=e.preset==="siphon"?{type:"siphon",area:x(e.diameter),cutoff:e.crest,primed:e.primed,cd:.55}:{type:"weir",width:e.width,crest:e.crest,limitArea:x(e.diameter)};delete f.intake;let A=d?{intake:d.id}:{},P=[{id:"down",from:"main",to:"end",...v,...A},{...f,cutoff:e.cutoff}];e.returnDiameter&&P.push({id:"back",from:"main",to:"end",type:"backflow",cutoff:e.breakLevel,area:x(e.returnDiameter),...u?{reverseId:u.id}:{}});let C=i("end","\u5E95\u6EE4\u4ED3",e.sumpArea,e.sumpLevel,e.sumpHeight),R=Math.sqrt(e.sumpArea*2),E=R/2;if(C.rect=[(t-R)/2,(s-E)/2,R,E],C.schematic=!0,e.preset==="backpack"){Te(e.uDiameter,.01,500,"U \u7BA1\u5185\u5F84");let k=Math.max(0,a-15),D=e.base+k,T=n-k;Te(e.retention,0,T,"\u4FDD\u6C34\u5830\u9AD8\u5EA6");let y=i("inner","\u7F38\u5185\u76D2",e.boxArea,Math.max(0,a-k-1.5),T,D),g=i("outer","\u7F38\u5916\u76D2",e.boxArea,Math.min(T,Math.max(e.retention,11)),T,D),h=Math.sqrt(e.boxArea),[p,,b]=d?.position||[t,0,s/2],_=Math.min(Math.max(0,b-h/2),Math.max(0,s-h)),M=p>=t/2;return y.rect=[M?t:-h,_,h,h],g.rect=[M?t+h:-2*h,_,h,h],y.schematic=g.schematic=!0,P.splice(0,1,{id:"entry",type:"weir",from:"main",to:"inner",crest:e.crest,width:e.width,...A},{id:"bridge",type:"siphon",from:"inner",to:"outer",cutoff:e.mouth,wetBoth:!0,primed:e.primed,area:x(e.uDiameter)},{id:"down",from:"outer",to:"end",...v,crest:e.retention}),{tanks:[r,y,g,C],links:P}}return{tanks:[r,C],links:P}}function Dn(o,e=o.water){if(Ce(e&&gh(Dl,e.preset),"\u8BF7\u9009\u62E9\u6C34\u8DEF\u65B9\u6848"),zs.includes(e.preset)||Ti.includes(e.preset)){let r=kn(o,e.preset);delete r.stopAt,delete r.restartAt,e={...r,...e}}Te(e.warnCm??1,0,1e3,"\u9884\u8B66\u8DDD\u79BB / cm"),Te(e.seconds??90,.1,3600,"\u6C34\u4F4D\u65F6\u957F / s"),e.stopAt!=null&&Te(e.stopAt,0,3600,"\u505C\u7535\u65F6\u95F4"),e.restartAt!=null&&(Te(e.restartAt,0,3600,"\u6765\u7535\u65F6\u95F4"),Ce(e.restartAt>e.stopAt,"\u6765\u7535\u5E94\u665A\u4E8E\u505C\u7535")),["sump","siphon","backpack"].includes(e.preset)&&Te(e.base,0,1e4,"\u4E3B\u7F38\u5E95\u6807\u9AD8");for(let r of["coupled","particles"])e[r]!=null&&Ce(typeof e[r]=="boolean",r+" \u5E94\u4E3A\u5E03\u5C14\u503C");if(e.particles&&(Ln(o)||e.coupled===!1))throw Error("\u52A8\u6001\u9897\u7C92\u9700\u8981\u5F00\u542F\u5206\u4ED3\u8054\u7B97");if(e.coupled&&Ln(o))throw Error("\u5206\u4ED3\u8054\u7B97\u8BF7\u4F7F\u7528\u56FA\u5B9A\u6C34\u9762\u5E76\u5173\u95ED\u5BB9\u5668\u6643\u52A8");Ti.includes(e.preset)&&Te(e.diameter,.01,500,"\u8FC7\u6C34\u5185\u5F84");let{tanks:t,links:n}=Ol(o,e);Ce(Array.isArray(t)&&t.length&&t.length<=32&&Array.isArray(n)&&n.length<=80,"\u6C34\u8DEF\u9700\u8981 1\u201332 \u4E2A\u6C34\u4ED3\uFF0C\u6700\u591A 80 \u6761\u8FDE\u63A5");let s=new Map,a=new Set,i=new Set;for(let[r,l]of t.entries())Ce(kl(l?.id)&&!s.has(l.id),"\u6C34\u4ED3 ID \u65E0\u6548\u6216\u91CD\u590D"),s.set(l.id,r),l.name=String(l.name||l.id).slice(0,45),l.base??=0,l.rect!=null&&Ce(Array.isArray(l.rect)&&l.rect.length===4&&l.rect.every((c,u)=>Number.isFinite(c)&&Math.abs(c)<=1e5&&(u<2||c>0)),"\u6C34\u4ED3 rect \u5E94\u4E3A [\u8D77\u70B9 X, \u8D77\u70B9 Z, \u957F, \u5BBD]\uFF0C\u957F\u5BBD\u9700\u4E3A\u6B63"),l.round!=null&&Ce(typeof l.round=="boolean","\u6C34\u4ED3 round \u5E94\u4E3A\u5E03\u5C14\u503C"),Te(l.area,.01,1e8,l.name+" \u9762\u79EF"),Te(l.height,.01,1e5,l.name+" \u9AD8\u5EA6"),Te(l.level,0,l.height,l.name+" \u521D\u59CB\u6C34\u6DF1"),Te(l.base,-1e5,1e5,"\u5E95\u6807\u9AD8");for(let r of n){Ce(kl(r?.id)&&!a.has(r.id),"\u8FDE\u63A5 ID \u65E0\u6548\u6216\u91CD\u590D"),a.add(r.id);let l=r.type;Ce(["fill","drain","pump","loop","weir","opening","siphon","backflow"].includes(l),"\u672A\u77E5\u8FDE\u63A5 "+l),Ce((l==="fill"?r.from==null:s.has(r.from))&&(l==="drain"?r.to==null:s.has(r.to))&&r.from===r.to==(l==="loop"),r.id+" \u7684\u8D77\u6B62\u6C34\u4ED3\u65E0\u6548"),["fill","drain","pump","loop"].includes(l)&&Te(r.flow,0,1e7,r.id+" \u6D41\u91CF"),r.capturePct!=null&&Te(r.capturePct,0,100,"\u8FC7\u6EE4\u622A\u7559\u7387"),["pump","loop","drain","backflow","siphon"].includes(l)&&Te(r.cutoff??0,0,t[s.get(r.from)].height,r.id+" \u505C\u6D41\u6DF1\u5EA6"),l==="weir"&&(Te(r.crest,0,t[s.get(r.from)].height,"\u5830\u9876\u9AD8\u5EA6"),Te(r.width,.01,1e5,"\u5830\u5BBD")),l==="opening"&&(Te(r.sill??0,0,1e5,"\u5F00\u53E3\u5E95\u9AD8"),Te(r.height??1,.001,1e5,"\u5F00\u53E3\u9AD8\u5EA6")),["opening","backflow","siphon"].includes(l)&&Te(r.area,1e-4,1e8,"\u8FC7\u6D41\u9762\u79EF"),r.limitArea!=null&&Te(r.limitArea,1e-4,1e8,"\u4E0B\u6C34\u622A\u9762"),r.wetBoth!=null&&Ce(l==="siphon"&&typeof r.wetBoth=="boolean"&&(!r.wetBoth||(r.cutoff??0)<=t[s.get(r.to)].height),"\u53CC\u7AEF\u4FDD\u6C34\u6761\u4EF6\u65E0\u6548"),r.primed!=null&&Ce(typeof r.primed=="boolean","primed \u5E94\u4E3A\u5E03\u5C14\u503C"),Te(r.cd??.62,.001,1,"\u6D41\u91CF\u7CFB\u6570"),r.path!=null&&Ce(["weir","opening","pump","loop","siphon"].includes(l)&&!r.wetBoth&&Array.isArray(r.path)&&r.path.length>=2&&r.path.length<=64&&r.path.every(c=>Array.isArray(c)&&c.length===3&&c.every(u=>Number.isFinite(u)&&Math.abs(u)<=1e5)),r.id+" \u7684 path \u5E94\u4E3A 2\u201364 \u4E2A [X, \u6807\u9AD8, Z] \u5750\u6807"),r.media!=null&&Ce(l==="opening"&&Array.isArray(r.media)&&r.media.length<=32&&r.media.every(c=>Ai(o,c)?.type==="media"),"\u5F00\u53E3\u9700\u5F15\u7528\u542F\u7528\u7684\u6EE4\u6750"),r.reverseId!=null&&Ce(l==="backflow"&&["inlet","outlet"].includes(Ai(o,r.reverseId)?.type),"\u5012\u704C\u6C34\u53E3\u4E0D\u5B58\u5728"),(r.length!=null||r.lossK!=null)&&(Ce(["pump","loop","siphon","weir","backflow","opening"].includes(l),"\u8BE5\u8FDE\u63A5\u4E0D\u652F\u6301\u7BA1\u635F"),Te(r.length??0,0,1e6,"\u7BA1\u957F"),Te(r.lossK??0,0,1e6,"\u5C40\u90E8\u635F\u5931\u7CFB\u6570"),Te(r.friction??.03,0,1,"\u6CBF\u7A0B\u6469\u963B\u7CFB\u6570"),l==="pump"||l==="loop"?Te(r.diameter,.01,500,"\u6CF5\u7BA1\u5185\u5F84"):Ce(r.area||r.limitArea,"\u8BF7\u63D0\u4F9B\u7BA1\u8DEF\u8FC7\u6C34\u9762\u79EF"));for(let[c,u]of[["returnId","inlet"],["intake","outlet"]])if(r[c]!=null){let d=r[c];Ce(Ai(o,d)?.type===u&&!i.has(d)&&["pump","loop","weir","siphon","opening",u==="inlet"?"fill":"drain"].includes(l),"\u6C34\u53E3\u4E0D\u5B58\u5728\u3001\u7C7B\u578B\u4E0D\u7B26\u6216\u91CD\u590D\u7ED1\u5B9A "+d),i.add(d)}}if(Xt({...o,water:e}))for(let r of[...Xi(o,"inlet"),...Xi(o,"outlet")])Ce(i.has(r.id)||n.some(l=>l.reverseId===r.id),"\u8054\u7B97\u9700\u5C06\u6C34\u53E3\u7ED1\u5B9A\u5230\u6C34\u8DEF\uFF1A"+r.name+"\uFF0C\u591A\u56DE\u8DEF\u8BF7\u9009\u62E9\u81EA\u5B9A\u4E49\u6C34\u8DEF");return o.hydraulics&&Ce(n.filter(r=>["pump","loop"].includes(r.type)).length===1,"\u6CF5\u66F2\u7EBF\u9700\u8981\u552F\u4E00\u7684\u5FAA\u73AF\u6CF5\uFF0C\u72EC\u7ACB\u8FDB\u6392\u6C34\u8BF7\u5148\u5173\u95ED\u6CF5\u66F2\u7EBF"),{tanks:t,links:n}}function xh(o,e,t,n){if(!o||!e)return e;let s=o.curve,a=0,i=s.at(-1)[0];for(let r=0;r<26;r++){let l=(a+i)/2,c=s.findIndex(x=>x[0]>=l),[u,d]=s[c-1],[m,f]=s[c];d+(f-d)*(l-u)/(m-u)>Math.max(0,o.staticHead+t)+o.pipeHead*(l/e)**2+_h(n,l)?a=l:i=l}return a}function Ul(o,e){let t=Math.sqrt(4*e/Math.PI);return(o.lossK??0)+(o.friction??.03)*(o.length??0)/t}function _h(o,e){if(!o.diameter)return 0;let t=Math.PI*o.diameter**2/4;return Ul(o,t)*(e/(3.6*t))**2/1962}function bh(o){let e=o.cd??.62,t=o.area??o.limitArea;return!t||!o.length&&!o.lossK?e:1/Math.sqrt(e**-2+Ul(o,t))}function ha(o){let e=o.size["xyz".indexOf(o.axis)],t=o.size.reduce((n,s)=>n*s)/e;return Nn(o)*e/(981*t)}function vh(o,e){return(e.media||[]).reduce((t,n)=>t+ha(Ai(o,n)),0)}var wh={stop:"\u505C\u7535",restart:"\u6765\u7535",spill:"\u6EA2\u6C34",dry:"\u5438\u53E3\u9732\u51FA / \u505C\u6D41",break:"\u65AD\u8679\u5438",unprimed:"\u672A\u704C\u6C34",stall:"\u626C\u7A0B\u4E0D\u8DB3"};function jt(o,e=o.water??kn(o),t=!1,n=1/0,s=null){let{tanks:a,links:i}=Dn(o,e),r=t?0:e.seconds??(["sump","siphon","backpack"].includes(e.preset)?180:90),l=Math.min(n,r/180),c=a.length,u=i.length,d=Q=>a.findIndex(oe=>oe.id===Q),m=i.map(Q=>({q:Q,a:d(Q.from),b:d(Q.to),cd:bh(Q),k:vh(o,Q),primed:Q.primed??!0,locked:!1})),f=a.map(Q=>Q.area),x=a.map(Q=>Q.base),v=a.map(Q=>Q.level),A=[...v],P=[...v],C=a.map(()=>0),R=new Float64Array(c),E=new Float64Array(c),k=new Float64Array(u),D=[],T=[],y=new Set,g=[],h=e.warnCm??1,p=()=>v.reduce((Q,oe,S)=>Q+oe*f[S],0),b=p(),_=0,M=0,I=0,B=!1,W=0,z=0,L=0,O=(Q,oe,S=_)=>{y.has(Q+":"+oe)||(y.add(Q+":"+oe),D.push({time:S,kind:Q,id:oe,label:wh[Q]}))};function Y(Q,oe){let S=a[oe].id,w=Q+":"+S;y.has(w)||(y.add(w),T.push({kind:Q,time:_,id:S,label:Q==="high"?"\u9AD8\u6C34\u4F4D\u9884\u8B66":"\u4F4E\u6C34\u4F4D\u9884\u8B66",depth:v[oe]}))}let te=e.stopAt??1/0,se=e.restartAt??1/0;for(;;){let Q=_>=te-1e-9&&_<se-1e-9;if(Q!==B&&(B=Q,O(B?"stop":"restart","power"),!B))for(let w of m)w.locked&&y.delete("dry:"+w.q.id),w.locked=!1;if(h&&!t){for(let w=0;w<c;w++)a[w].height-v[w]<=h+1e-8&&Y("high",w);for(let{q:w,a:F}of m)w.flow>0&&["pump","loop","drain"].includes(w.type)&&v[F]-(w.cutoff??0)<=h+1e-8&&Y("low",F)}let oe=_>=r-1e-9,S=oe?0:Math.min(.02,r-_,...[te,se].map(w=>w>_+1e-9?w-_:1/0));R.fill(0),E.fill(0);for(let w=0;w<u;w++){let F=m[w],{q:G,a:j,b:$,cd:H,k:V}=F,q=G.type,Z=v[j]+x[j],K=v[$]+x[$],X=Z-K,ee=G.cutoff??0,J=0;if(q==="fill")J=G.flow/3.6;else if(q==="opening"||q==="weir"){let le=x[j]+(q==="weir"?G.crest:G.sill??0),re=Math.max(Z,K)-le,fe=Math.max(0,Math.min(Z,K)-le);if(re>0&&re>fe){let Ae=re-fe;if(q==="weir")J=H*2/3*G.width*Math.sqrt(1962)*(re**1.5-fe**1.5),G.limitArea&&(J=Math.min(J,H*G.limitArea*Math.sqrt(1962*Math.abs(X))));else{let ae=H*G.area*Math.min(1,re/(G.height??1));J=2*Ae/(V+Math.sqrt(V*V+4*Ae/(1962*ae*ae)))}S&&(J=Math.min(J,Math.abs(X)/(S*(1/f[j]+1/f[$])),re*f[X>0?j:$]/S)),J*=Math.sign(X)}}else q==="backflow"||q==="siphon"?q==="backflow"&&!B?F.primed=!0:F.primed?v[j]<=ee+1e-8||G.wetBoth&&v[$]<=ee+1e-8?(F.primed=!1,q==="siphon"&&O("break",G.id)):(X>0||G.wetBoth)&&(J=H*G.area*Math.sqrt(1962*Math.abs(X)),S&&(J=Math.min(J,Math.abs(X)/(S*(1/f[j]+1/f[$])))),J*=Math.sign(X)):G.primed===!1&&O("unprimed",G.id):(q==="drain"||!B)&&(v[j]<=ee+1e-8&&G.flow?(q!=="drain"&&(F.locked=!0),O("dry",G.id)):F.locked||(J=(q==="drain"?G.flow:xh(o.hydraulics,G.flow,-X,G))/3.6,!J&&G.flow&&O("stall",G.id)));if(k[w]=J,j!==$){let le=J<0?$:j;le>=0&&(R[le]+=Math.abs(J))}}for(let w=0;w<u;w++){let{a:F,b:G}=m[w],j=k[w]<0?G:F;if(F===G)continue;j>=0&&R[j]*S>v[j]*f[j]&&(k[w]*=v[j]*f[j]/(R[j]*S));let $=k[w]*S;F>=0?E[F]-=$:M+=$,G>=0?E[G]+=$:I+=$}if(S)for(let w=0;w<u;w++){let{q:F}=m[w],G=Math.sign(k[w]),[j,$]=G<0?[m[w].b,m[w].a]:[m[w].a,m[w].b];if(j<0||j===$||!G||F.type==="weir"||F.type==="opening")continue;let H=Math.min(Math.abs(k[w])*S,((F.cutoff??0)-v[j])*f[j]-E[j]);H>0&&(k[w]-=G*H/S,E[j]+=H,$>=0?E[$]-=H:I-=H)}if((oe||D.length+T.length!==L||_>=z*l-1e-9)&&(L=D.length+T.length,g.push({time:_,depth:[...v],flow:Array.from(k,w=>3.6*w),spillL:C.reduce((w,F)=>w+F,0)/1e3}),z=Math.floor(_/(l||1)+1e-8)+1),oe)break;for(let w=0;w<c;w++){if(v[w]=Math.max(0,v[w]+E[w]/f[w]),v[w]>a[w].height){let F=(v[w]-a[w].height)*f[w];C[w]+=F,v[w]=a[w].height,C[w]>1e-6&&O("spill",a[w].id,_+S)}A[w]=Math.min(A[w],v[w]),P[w]=Math.max(P[w],v[w])}s?.(_,S,k,v,C),_+=S,W++}let ce=C.reduce((Q,oe)=>Q+oe,0);return{seconds:r,steps:W,initialL:b/1e3,finalL:p()/1e3,addedL:M/1e3,removedL:I/1e3,spillL:ce/1e3,balanceErrorL:(p()+ce-b-M+I)/1e3,events:D,alerts:T,warnCm:h,tanks:a.map((Q,oe)=>({...Q,min:A[oe],max:P[oe],end:v[oe],spillL:C[oe]/1e3})),links:i,frames:g}}function Bs(o,e){let t=new Map;function n(s,a){s&&t.set(s,(t.get(s)||0)+a)}return o.forEach((s,a)=>{n(s.intake,e[a]),n(s.returnId,e[a]),n(s.reverseId,-e[a])}),t}function zl(o){if(!o.water)return null;let{links:e,frames:t}=jt(o,o.water,!0);return{rates:Bs(e,t[0].flow),loops:e.filter(n=>n.type==="loop"&&n.intake&&n.returnId)}}function Bl(o,e){let t=o.frames,n=0,s=t.length;for(;n+1<s;){let l=n+s>>1;t[l].time<=e+1e-8?n=l:s=l}let a=t[n],i=t[s]||a,r=Math.max(0,Math.min(1,(e-a.time)/(i.time-a.time||1)));return{time:e,depth:a.depth.map((l,c)=>l+(i.depth[c]-l)*r),flow:a.flow,spillL:a.spillL+r*(i.spillL-a.spillL),next:t[s]?.time??1/0}}var Rt=1e-8,ut=o=>Math.round(o*1e6)/1e6,da=o=>o!==null&&typeof o=="object"&&!Array.isArray(o),Mh=["area","level","height","base"],ji=["cd","length","lossK","friction"],Sh={pump:["flow","cutoff","diameter",...ji],loop:["flow","cutoff","diameter",...ji],fill:["flow"],drain:["flow","cutoff"],opening:["area","height","sill",...ji],weir:["width","crest","limitArea",...ji],siphon:["cutoff","area","primed",...ji],backflow:["area","cutoff",...ji]};function Vl(o,e={},t=!1){if(!da(e))throw Error("\u8BD5\u7B97\u4FEE\u6539\u5E94\u6309 ID \u5206\u7EC4");for(let[n,s]of Object.entries(e)){let a=o.find(r=>r.id===n);if(!a||!da(s))throw Error("\u65E0\u6548\u7684\u8BD5\u7B97\u5BF9\u8C61\u6216\u53C2\u6570 "+n);let i=t?Mh:Sh[a.type];for(let[r,l]of Object.entries(s)){if(!i.includes(r)||(r==="primed"?typeof l!="boolean":!Number.isFinite(l)))throw Error("\u65E0\u6548\u7684\u8BD5\u7B97\u53C2\u6570 "+n+"."+r);a[r]=l}}}function Ah(o,e,t){let n=d=>o.findIndex(m=>m.id===d),s=o.length,a=n(t.to),i=n(t.from),r=[];e.forEach((d,m)=>{["opening","weir","siphon"].includes(d.type)&&r.push([n(d.from),n(d.to),m])});let l=new Float64Array(s*s),c=new Int32Array(s),u=new Int32Array(s);return d=>{l.fill(0);for(let[f,x,v]of r){let A=d[v];l[A>=0?f*s+x:x*s+f]+=Math.abs(A)}let m=0;for(;;){c.fill(-1),c[a]=a,u[0]=a;for(let x=0,v=1;x<v&&c[i]<0;x++){let A=u[x];for(let P=0;P<s;P++)c[P]<0&&l[A*s+P]>Rt&&(c[P]=A,u[v++]=P)}if(c[i]<0)return m;let f=1/0;for(let x=i;x!==a;x=c[x])f=Math.min(f,l[c[x]*s+x]);for(let x=i;x!==a;x=c[x])l[c[x]*s+x]-=f,l[x*s+c[x]]+=f;m+=f}}}function Hl(o,e={}){let t=["seconds","stopAt","restartAt","holdSeconds","minFraction","tanks","links"];if(!da(e)||Object.keys(e).some(_=>!t.includes(_)))throw Error("outage \u53EF\u7528\u53C2\u6570\u4E3A "+t.join(", "));let n=o.water??kn(o),{tanks:s,links:a}=Dn(o,n);if(e.stopAt===null||e.restartAt===null||e.seconds===null)throw Error("\u8BD5\u7B97\u65F6\u95F4\u4E0D\u80FD\u4E3A null");Vl(s,e.tanks,!0),Vl(a,e.links);let i=e.seconds??n.seconds??180,r=e.stopAt??n.stopAt??Math.min(20,i/4),l=e.restartAt??n.restartAt??Math.min(r+35,(r+i)/2),{holdSeconds:c=5,minFraction:u=.9}=e;if(![i,r,l,c,u].every(Number.isFinite)||!(r>=0&&r<l&&l<i&&c>0&&u>0&&u<=1))throw Error("\u9700\u6EE1\u8DB3 0 \u2264 \u505C\u7535 < \u6765\u7535 < \u603B\u65F6\u957F\uFF0C\u6301\u7EED\u65F6\u95F4\u4E3A\u6B63\uFF0C\u6D41\u91CF\u6BD4\u4F8B\u5728 (0,1] \u5185");let d=[];if(a.forEach((_,M)=>{(_.type==="pump"||_.type==="loop")&&d.push({id:_.id,i:M,type:_.type,startedAt:null,beforeLh:null,endLh:0})}),!d.length)throw Error("\u8BD5\u7B97\u505C\u7535\u9700\u8981 pump \u6216 loop\uFF0C\u72EC\u7ACB\u8FDB\u6392\u6C34\u4E0D\u53D7\u5F00\u5173\u63A7\u5236");let m=d.length===1,f=d[0],x=m&&f.type==="pump"?Ah(s,a,a[f.i]):null,v=()=>s.map((_,M)=>({id:_.id,name:_.name,peakCm:null,spillL:0,firstSpillAt:null})),A=v(),P=v(),C=v(),R=null,E=null,k=s.map(()=>0),D=s.map(_=>_.level);function T(_,M,I,B,W){let z=_<r-Rt?A:_<l-Rt?P:C;for(let L=0;L<s.length;L++){let O=z[L],Y=W[L]-k[L];Y>Rt&&O.firstSpillAt===null&&(O.firstSpillAt=ut(_+M)),O.spillL+=Y/1e3,O.peakCm=Math.max(O.peakCm??D[L],B[L]),D[L]=B[L],k[L]=W[L]}for(let L of d){let O=I[L.i]*3.6;z===A&&(L.beforeLh=O),z===C&&(O>Rt&&L.startedAt===null&&(L.startedAt=ut(_)),L.endLh=O)}z!==C||!m||(E=x?x(I)*3.6:f.endLh,f.endLh>Rt&&E+Rt>=u*f.endLh&&f.endLh+Rt>=u*(f.beforeLh??0)?R??=_:R=null)}let y={preset:"custom",tanks:s,links:a,seconds:i,stopAt:r,restartAt:l,warnCm:n.warnCm},g=jt(o,y,!1,1/0,T);function h(_){let M=_.reduce((I,B)=>I+B.spillL,0);return{overflow:M>1e-9,spillL:ut(M),tanks:_.map((I,B)=>({...I,spillL:ut(I.spillL),peakCm:I.peakCm==null?null:ut(I.peakCm),minFreeboardCm:I.peakCm==null?null:ut(s[B].height-I.peakCm)}))}}let p=R===null?0:i-R,b=m?f.endLh<=Rt?f.startedAt===null?"pump_not_started":"pump_stopped":p+Rt>=c?"restored":i-l+Rt<c?"short_observation":"not_confirmed":"multiple_pumps";return{project:o.name,scenario:{preset:n.preset,stopAt:r,restartAt:l,seconds:i,holdSeconds:c,minFraction:u,autoSchedule:["stopAt","restartAt","seconds"].filter(_=>e[_]==null&&n[_]==null),pumpAutoRestartAssumed:!0,changes:e},before:h(A),outage:h(P),after:h(C),pumps:d.map(({id:_,startedAt:M,beforeLh:I,endLh:B})=>({id:_,startedAt:M,beforeLh:I===null?null:ut(I),endLh:ut(B)})),circulation:{status:b,returnLh:E===null?null:ut(E),sustainedSeconds:ut(p),confirmedAt:b==="restored"?ut(R+c):null},events:g.events.map(_=>({..._,time:ut(_.time)})),alerts:g.alerts.map(_=>({..._,time:ut(_.time)})),spillL:ut(g.spillL),balanceErrorL:g.balanceErrorL}}var On=Vs,ci={$schema:"https://json-schema.org/draft/2020-12/schema",$id:"urn:flowlab:project:1",title:"FlowLab \u9879\u76EE v1",description:"\u5B8C\u6574\u9879\u76EE\uFF0C\u5398\u7C73\u3001\u79D2\u3001\u5EA6\u3001L/h\u3002\u539F\u70B9\u5728\u5DE6\u540E\u4E0B\uFF0CX \u5411\u53F3\u3001Y \u5411\u4E0A\u3001Z \u5411\u524D\u3002\u4F4D\u7F6E\u662F\u4E2D\u5FC3\uFF0C\u5C3A\u5BF8\u4E3A\u957F\u3001\u9AD8\u3001\u5BBD\u3002\u5F15\u7528\u3001\u8FDE\u901A\u6027\u548C\u51E0\u4F55\u7EA6\u675F\u53E6\u7528 diagnose \u68C0\u67E5\u3002",type:"object",properties:{version:{const:1},name:{type:"string"},domain:{type:"object",properties:{shape:{enum:["box","cylinder","custom"]},size:{type:"array",items:{type:"number",minimum:.01,maximum:1e5},minItems:3,maxItems:3},level:{type:"number",minimum:.001,maximum:1e5}},required:["shape","size","level"]},water:{type:"object",properties:{coupled:{type:"boolean"},particles:{type:"boolean"},preset:{enum:["hob","tray","sidebox","rearbox","loop","ports","rear","sump","siphon","backpack","custom"]},seconds:{type:"number",minimum:.1,maximum:3600},warnCm:{type:"number",minimum:0,maximum:1e3},stopAt:{type:"number",minimum:0,maximum:3600},restartAt:{type:"number",minimum:0,maximum:3600},area:{type:"number",exclusiveMinimum:0},flow:{type:"number",minimum:0,maximum:1e7},capturePct:{type:"number",minimum:0,maximum:100},cutoff:{type:"number"},base:{type:"number"},sumpArea:{type:"number",exclusiveMinimum:0},sumpHeight:{type:"number",exclusiveMinimum:0},sumpLevel:{type:"number"},uDiameter:{type:"number",exclusiveMinimum:0},boxArea:{type:"number",exclusiveMinimum:0},retention:{type:"number"},mouth:{type:"number"},diameter:{type:"number",exclusiveMinimum:0},width:{type:"number",exclusiveMinimum:0},crest:{type:"number"},primed:{type:"boolean"},breakLevel:{type:"number"},returnDiameter:{type:"number",minimum:0,maximum:500},tanks:{type:"array",items:{type:"object",properties:{id:{type:"string",pattern:"^[a-zA-Z0-9_.-]{1,64}$"},name:{type:"string"},rect:{type:"array",items:{type:"number"},minItems:4,maxItems:4},round:{type:"boolean"},schematic:{type:"boolean"},area:{type:"number",exclusiveMinimum:0},height:{type:"number",exclusiveMinimum:0},base:{type:"number"},level:{type:"number"}},required:["id","area","height","level"]},minItems:1,maxItems:32},links:{type:"array",items:{type:"object",properties:{id:{type:"string",pattern:"^[a-zA-Z0-9_.-]{1,64}$"},type:{enum:["fill","drain","loop","pump","opening","weir","siphon","backflow"]},from:{type:"string",pattern:"^[a-zA-Z0-9_.-]{1,64}$"},to:{type:"string",pattern:"^[a-zA-Z0-9_.-]{1,64}$"},intake:{type:"string",pattern:"^[a-zA-Z0-9_.-]{1,64}$"},returnId:{type:"string",pattern:"^[a-zA-Z0-9_.-]{1,64}$"},reverseId:{type:"string",pattern:"^[a-zA-Z0-9_.-]{1,64}$"},path:{type:"array",items:{type:"array",items:{type:"number"},minItems:3,maxItems:3},minItems:2,maxItems:64},diameter:{type:"number",exclusiveMinimum:0},length:{type:"number"},lossK:{type:"number"},friction:{type:"number"},flow:{type:"number"},cutoff:{type:"number"},cd:{type:"number"},area:{type:"number",exclusiveMinimum:0},sill:{type:"number"},height:{type:"number",exclusiveMinimum:0},width:{type:"number",exclusiveMinimum:0},crest:{type:"number"},limitArea:{type:"number",exclusiveMinimum:0},wetBoth:{type:"boolean"},capturePct:{type:"number"},primed:{type:"boolean"},media:{type:"array",items:{type:"string",pattern:"^[a-zA-Z0-9_.-]{1,64}$"},minItems:0,maxItems:32}},required:["id","type"]},minItems:0,maxItems:80}},required:["preset"]},hydraulics:{type:"object",properties:{curve:{type:"array",items:{type:"array",items:{type:"number",minimum:0,maximum:1e6},minItems:2,maxItems:2},minItems:2,maxItems:32},staticHead:{type:"number",minimum:0,maximum:1e5},pipeHead:{type:"number",minimum:0,maximum:1e5}},required:["curve"]},tracking:{type:"object",properties:{count:{type:"integer",minimum:1,maximum:3e3},seconds:{type:"number",minimum:.1,maximum:300},seed:{type:"integer",minimum:0,maximum:2147483647},release:{enum:["volume","point","bottom"]},center:{type:"array",items:{type:"number"},minItems:3,maxItems:3},size:{type:"array",items:{type:"number",exclusiveMinimum:0},minItems:3,maxItems:3},settling:{type:"number",minimum:0,maximum:50},lift:{type:"number",minimum:0,maximum:100},entry:{type:"string"},returnId:{type:"string"}},required:[]},objects:{type:"array",items:{$ref:"#/$defs/geometry"},minItems:0,maxItems:350},settings:{$ref:"#/$defs/settings"},measurements:{type:"array",items:{$ref:"#/$defs/measure"},minItems:0,maxItems:100},controls:{type:"array",items:{$ref:"#/$defs/control"},minItems:0,maxItems:80},values:{type:"object",additionalProperties:{type:"number"}},ui:{type:"object",properties:{title:{type:"string"},hint:{type:"string"},display:{enum:["lines","particles","slice","vectors","off"]},plane:{type:"object",properties:{axis:{enum:["x","y","z","free","average"]},at:{type:"number",minimum:0,maximum:100},yaw:{type:"number",minimum:-180,maximum:180},tilt:{type:"number",minimum:-90,maximum:90},heat:{enum:["speed","slow","none"]},density:{type:"integer",minimum:6,maximum:45},length:{type:"number",minimum:.5,maximum:1.6}},required:[]},locate:{enum:["min","max"]},seconds:{type:"number",exclusiveMinimum:0,maximum:180},camera:{type:"array",items:{type:"number"},minItems:3,maxItems:3},profile:{$ref:"#/$defs/profile"},storage:{type:"string"},referenceFlow:{type:"string",pattern:"^[a-zA-Z0-9_.-]{1,64}$"}},required:[]}},required:["domain","objects"],$defs:{geometry:{type:"object",properties:{name:{type:"string"},disabled:{type:"boolean"},hidden:{type:"boolean"},id:{type:"string",pattern:"^[a-zA-Z0-9_.-]{1,64}$"},type:{enum:["media","inlet","outlet","pump","box","cylinder","cone","sphere","rock","plant","polygon","pipe","mesh","probe"]},role:{enum:["solid","void","water","reference"]},position:{type:"array",items:{type:"number"},minItems:3,maxItems:3},size:{type:"array",items:{type:"number",minimum:1e-4,maximum:1e5},minItems:3,maxItems:3},rotation:{type:"array",items:{type:"number"},minItems:3,maxItems:3},networkOnly:{type:"boolean"},material:{enum:["floss","sponge","rings","custom"]},axis:{enum:["x","y","z"]},resistance:{type:"number",minimum:0,maximum:500},clogging:{type:"number",minimum:0,maximum:100},capturePct:{type:"number",minimum:0,maximum:100},flow:{type:"number",minimum:0,maximum:1e8},diameter:{type:"number",minimum:1e-4,maximum:1e4},inner:{type:"number",minimum:.01,maximum:.99},color:{type:"string",pattern:"^#[0-9a-fA-F]{6}$"},opacity:{type:"number",minimum:0,maximum:1},drag:{type:"number",minimum:0,maximum:100},skimmer:{type:"number",minimum:0,maximum:100},nozzleMesh:{type:"object",properties:{width:{type:"number",minimum:.01,maximum:1e3},height:{type:"number",minimum:.01,maximum:1e3},vertices:{type:"array",items:{type:"number"},minItems:9,maxItems:27e5}},required:["width","height","vertices"]},nozzle:{oneOf:[{type:"object",properties:{kind:{const:"duckbill"},width:{type:"number",minimum:.01,maximum:1e3},height:{type:"number",minimum:.01,maximum:1e3},spread:{type:"number",minimum:0,maximum:140}},required:["kind","width","height","spread"]},{type:"object",properties:{kind:{const:"diffuser"},spread:{type:"number",minimum:0,maximum:140}},required:["kind","spread"]},{type:"object",properties:{kind:{const:"swirl"},angle:{type:"number",minimum:-70,maximum:70}},required:["kind","angle"]}]},spray:{type:"object",properties:{holes:{type:"integer",minimum:2,maximum:60},length:{type:"number",minimum:.1,maximum:1e4},bodyRadius:{type:"number",minimum:.01,maximum:1e3}},required:["holes","length"]},points:{type:"array",items:{type:"array",items:{type:"number"},minItems:2,maxItems:2},minItems:3,maxItems:999},vertices:{type:"array",items:{type:"number"},minItems:9,maxItems:27e5}},required:["type"],allOf:[{if:{properties:{type:{const:"mesh"}},required:["type"]},then:{required:["vertices"]}},{if:{properties:{type:{const:"polygon"}},required:["type"]},then:{required:["points"]}},{if:{required:["nozzle"]},then:{properties:{type:{enum:["inlet","pump"]}},not:{required:["spray"]}}},{if:{required:["spray"]},then:{properties:{type:{const:"inlet"}}}},{if:{required:["skimmer"]},then:{properties:{type:{const:"outlet"}}}}]},settings:{type:"object",properties:{surface:{enum:["auto","fixed","wave"]},resolution:{type:"number",minimum:16,maximum:90},motion:{enum:["none","rotary","x","z","orbit","timeline"]},frequency:{type:"number",minimum:0,maximum:20},angle:{type:"number",minimum:0,maximum:90},radius:{type:"number",minimum:0,maximum:200},amplitude:{type:"number",minimum:0,maximum:200},duration:{type:"number",minimum:0,maximum:600},coarse:{type:"boolean"},loop:{type:"boolean"},keyframes:{type:"array",items:{type:"object",properties:{time:{type:"number",minimum:0},ax:{type:"number"},az:{type:"number"},omega:{type:"number"},alpha:{type:"number"}},required:["time"]},minItems:2,maxItems:5e3}},required:[],allOf:[{if:{required:["motion"],properties:{motion:{const:"timeline"}}},then:{required:["keyframes"]}}]},measure:{type:"object",properties:{name:{type:"string"},disabled:{type:"boolean"},hidden:{type:"boolean"},id:{type:"string",pattern:"^[a-zA-Z0-9_.-]{1,64}$"},type:{enum:["flowSection","speedRegion"]},center:{type:"array",items:{type:"number"},minItems:3,maxItems:3},normal:{enum:[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]]},width:{type:"number",exclusiveMinimum:0},height:{type:"number",exclusiveMinimum:0},size:{type:"array",items:{type:"number",exclusiveMinimum:0},minItems:3,maxItems:3},track:{type:"string",pattern:"^[a-zA-Z0-9_.-]{1,64}$"}},required:["type","center"],allOf:[{if:{properties:{type:{const:"flowSection"}},required:["type"]},then:{required:["normal","width","height"]}},{if:{properties:{type:{const:"speedRegion"}},required:["type"]},then:{required:["size"]}}]},profile:{type:"object",properties:{name:{type:"string"},note:{type:"string"},z:{type:"array",items:{type:"number"},minItems:2,maxItems:2,description:"\u4EC5\u4E24\u4E2A\u7AEF\u70B9 [\u8D77\u70B9,\u7EC8\u70B9]\uFF0C\u6CBF Z \u8F74\u4ECE\u540E\u5411\u524D\u53D6\u5E73\u5747\uFF0C\u5355\u4F4D cm\u3002\u8D77\u70B9\u5C0F\u4E8E\u7EC8\u70B9\uFF0C\u533A\u95F4\u987B\u4E0E\u6C34\u57DF\u76F8\u4EA4\u3002"},labels:{type:"array",items:{type:"object",properties:{x:{type:"number"},y:{type:"number"},text:{type:"string"}},required:["x","text"]}}},required:["z"]},control:{type:"object",properties:{id:{type:"string",pattern:"^[a-zA-Z0-9_.-]{1,64}$"},label:{type:"string"},unit:{type:"string"},min:{type:"number"},max:{type:"number"},targets:{type:"array",items:{type:"object",properties:{scope:{enum:["object","domain","settings","measurement","link"]},id:{type:"string",pattern:"^[a-zA-Z0-9_.-]{1,64}$"},field:{type:"string",pattern:"^(area|limitArea|crest|cutoff|cd|sill|flow|diameter|drag|resistance|clogging|capturePct|skimmer|inner|width|height|resolution|level|frequency|angle|amplitude|radius|duration|nozzle\\.(width|height|spread|angle)|spray\\.(holes|length|bodyRadius)|(center|position|rotation|size)\\.[012]|keyframes\\.[0-9]+\\.(time|ax|az|omega|alpha))$"},scale:{type:"number",not:{const:0}},offset:{type:"number"}},required:["field"]},minItems:1,maxItems:350}},required:["id","targets"]}}},Fn={type:"object",properties:{name:{type:"string"},disabled:{type:"boolean"},hidden:{type:"boolean"},id:{type:"string",pattern:"^[a-zA-Z0-9_.-]{1,64}$"},type:{enum:["media","inlet","outlet","pump","box","cylinder","cone","sphere","rock","plant","polygon","pipe","mesh","probe"]},role:{enum:["solid","void","water","reference"]},position:{type:"array",items:{type:"number"},minItems:3,maxItems:3},size:{type:"array",items:{type:"number",minimum:1e-4,maximum:1e5},minItems:3,maxItems:3},rotation:{type:"array",items:{type:"number"},minItems:3,maxItems:3},networkOnly:{type:"boolean"},material:{enum:["floss","sponge","rings","custom"]},axis:{enum:["x","y","z"]},resistance:{type:"number",minimum:0,maximum:500},clogging:{type:"number",minimum:0,maximum:100},capturePct:{type:"number",minimum:0,maximum:100},flow:{type:"number",minimum:0,maximum:1e8},diameter:{type:"number",minimum:1e-4,maximum:1e4},inner:{type:"number",minimum:.01,maximum:.99},color:{type:"string",pattern:"^#[0-9a-fA-F]{6}$"},opacity:{type:"number",minimum:0,maximum:1},drag:{type:"number",minimum:0,maximum:100},skimmer:{type:"number",minimum:0,maximum:100},nozzleMesh:{type:"object",properties:{width:{type:"number",minimum:.01,maximum:1e3},height:{type:"number",minimum:.01,maximum:1e3},vertices:{type:"array",items:{type:"number"},minItems:9,maxItems:27e5}},required:["width","height","vertices"]},nozzle:{oneOf:[{type:"object",properties:{kind:{const:"duckbill"},width:{type:"number",minimum:.01,maximum:1e3},height:{type:"number",minimum:.01,maximum:1e3},spread:{type:"number",minimum:0,maximum:140}},required:["kind","width","height","spread"]},{type:"object",properties:{kind:{const:"diffuser"},spread:{type:"number",minimum:0,maximum:140}},required:["kind","spread"]},{type:"object",properties:{kind:{const:"swirl"},angle:{type:"number",minimum:-70,maximum:70}},required:["kind","angle"]}]},spray:{type:"object",properties:{holes:{type:"integer",minimum:2,maximum:60},length:{type:"number",minimum:.1,maximum:1e4},bodyRadius:{type:"number",minimum:.01,maximum:1e3}},required:["holes","length"]},points:{type:"array",items:{type:"array",items:{type:"number"},minItems:2,maxItems:2},minItems:3,maxItems:999},vertices:{type:"array",items:{type:"number"},minItems:9,maxItems:27e5}},required:["type"],allOf:[{if:{properties:{type:{const:"mesh"}},required:["type"]},then:{required:["vertices"]}},{if:{properties:{type:{const:"polygon"}},required:["type"]},then:{required:["points"]}},{if:{required:["nozzle"]},then:{properties:{type:{enum:["inlet","pump"]}},not:{required:["spray"]}}},{if:{required:["spray"]},then:{properties:{type:{const:"inlet"}}}},{if:{required:["skimmer"]},then:{properties:{type:{const:"outlet"}}}}]},jl={type:"object",properties:{surface:{enum:["auto","fixed","wave"]},resolution:{type:"number",minimum:16,maximum:90},motion:{enum:["none","rotary","x","z","orbit","timeline"]},frequency:{type:"number",minimum:0,maximum:20},angle:{type:"number",minimum:0,maximum:90},radius:{type:"number",minimum:0,maximum:200},amplitude:{type:"number",minimum:0,maximum:200},duration:{type:"number",minimum:0,maximum:600},coarse:{type:"boolean"},loop:{type:"boolean"},keyframes:{type:"array",items:{type:"object",properties:{time:{type:"number",minimum:0},ax:{type:"number"},az:{type:"number"},omega:{type:"number"},alpha:{type:"number"}},required:["time"]},minItems:2,maxItems:5e3}},required:[],allOf:[{if:{required:["motion"],properties:{motion:{const:"timeline"}}},then:{required:["keyframes"]}}]},fa={type:"object",properties:{name:{type:"string"},disabled:{type:"boolean"},hidden:{type:"boolean"},id:{type:"string",pattern:"^[a-zA-Z0-9_.-]{1,64}$"},type:{enum:["flowSection","speedRegion"]},center:{type:"array",items:{type:"number"},minItems:3,maxItems:3},normal:{enum:[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]]},width:{type:"number",exclusiveMinimum:0},height:{type:"number",exclusiveMinimum:0},size:{type:"array",items:{type:"number",exclusiveMinimum:0},minItems:3,maxItems:3},track:{type:"string",pattern:"^[a-zA-Z0-9_.-]{1,64}$"}},required:["type","center"],allOf:[{if:{properties:{type:{const:"flowSection"}},required:["type"]},then:{required:["normal","width","height"]}},{if:{properties:{type:{const:"speedRegion"}},required:["type"]},then:{required:["size"]}}]},Th={type:"object",properties:{id:{type:"string",pattern:"^[a-zA-Z0-9_.-]{1,64}$"},label:{type:"string"},unit:{type:"string"},min:{type:"number"},max:{type:"number"},targets:{type:"array",items:{type:"object",properties:{scope:{enum:["object","domain","settings","measurement","link"]},id:{type:"string",pattern:"^[a-zA-Z0-9_.-]{1,64}$"},field:{type:"string",pattern:"^(area|limitArea|crest|cutoff|cd|sill|flow|diameter|drag|resistance|clogging|capturePct|skimmer|inner|width|height|resolution|level|frequency|angle|amplitude|radius|duration|nozzle\\.(width|height|spread|angle)|spray\\.(holes|length|bodyRadius)|(center|position|rotation|size)\\.[012]|keyframes\\.[0-9]+\\.(time|ax|az|omega|alpha))$"},scale:{type:"number",not:{const:0}},offset:{type:"number"}},required:["field"]},minItems:1,maxItems:350}},required:["id","targets"]};var N=Object.prototype.hasOwnProperty,$i=Xl().default,ht=new RegExp("^[a-zA-Z0-9_.-]{1,64}$","u"),Eh=new RegExp("^#[0-9a-fA-F]{6}$","u"),Rh=new RegExp("^(area|limitArea|crest|cutoff|cd|sill|flow|diameter|drag|resistance|clogging|capturePct|skimmer|inner|width|height|resolution|level|frequency|angle|amplitude|radius|duration|nozzle\\.(width|height|spread|angle)|spray\\.(holes|length|bodyRadius)|(center|position|rotation|size)\\.[012]|keyframes\\.[0-9]+\\.(time|ax|az|omega|alpha))$","u");function Vs(o,{instancePath:e="",parentData:t,parentDataProperty:n,rootData:s=o,dynamicAnchors:a={}}={}){let i=null,r=0,l=Vs.evaluated;if(l.dynamicProps&&(l.props=void 0),l.dynamicItems&&(l.items=void 0),o&&typeof o=="object"&&!Array.isArray(o)){if(o.domain===void 0||!N.call(o,"domain")){let y={instancePath:e,schemaPath:"#/required",keyword:"required",params:{missingProperty:"domain"},message:"must have required property 'domain'"};i===null?i=[y]:i.push(y),r++}if(o.objects===void 0||!N.call(o,"objects")){let y={instancePath:e,schemaPath:"#/required",keyword:"required",params:{missingProperty:"objects"},message:"must have required property 'objects'"};i===null?i=[y]:i.push(y),r++}if(o.version!==void 0&&N.call(o,"version")&&o.version!==1){let y={instancePath:e+"/version",schemaPath:"#/properties/version/const",keyword:"const",params:{allowedValue:1},message:"must be equal to constant"};i===null?i=[y]:i.push(y),r++}if(o.name!==void 0&&N.call(o,"name")&&typeof o.name!="string"){let y={instancePath:e+"/name",schemaPath:"#/properties/name/type",keyword:"type",params:{type:"string"},message:"must be string"};i===null?i=[y]:i.push(y),r++}if(o.domain!==void 0&&N.call(o,"domain")){let y=o.domain;if(y&&typeof y=="object"&&!Array.isArray(y)){if(y.shape===void 0||!N.call(y,"shape")){let g={instancePath:e+"/domain",schemaPath:"#/properties/domain/required",keyword:"required",params:{missingProperty:"shape"},message:"must have required property 'shape'"};i===null?i=[g]:i.push(g),r++}if(y.size===void 0||!N.call(y,"size")){let g={instancePath:e+"/domain",schemaPath:"#/properties/domain/required",keyword:"required",params:{missingProperty:"size"},message:"must have required property 'size'"};i===null?i=[g]:i.push(g),r++}if(y.level===void 0||!N.call(y,"level")){let g={instancePath:e+"/domain",schemaPath:"#/properties/domain/required",keyword:"required",params:{missingProperty:"level"},message:"must have required property 'level'"};i===null?i=[g]:i.push(g),r++}if(y.shape!==void 0&&N.call(y,"shape")){let g=y.shape;if(!(g==="box"||g==="cylinder"||g==="custom")){let h={instancePath:e+"/domain/shape",schemaPath:"#/properties/domain/properties/shape/enum",keyword:"enum",params:{allowedValues:ci.properties.domain.properties.shape.enum},message:"must be equal to one of the allowed values"};i===null?i=[h]:i.push(h),r++}}if(y.size!==void 0&&N.call(y,"size")){let g=y.size;if(Array.isArray(g)){if(g.length>3){let p={instancePath:e+"/domain/size",schemaPath:"#/properties/domain/properties/size/maxItems",keyword:"maxItems",params:{limit:3},message:"must NOT have more than 3 items"};i===null?i=[p]:i.push(p),r++}if(g.length<3){let p={instancePath:e+"/domain/size",schemaPath:"#/properties/domain/properties/size/minItems",keyword:"minItems",params:{limit:3},message:"must NOT have fewer than 3 items"};i===null?i=[p]:i.push(p),r++}let h=g.length;for(let p=0;p<h;p++){let b=g[p];if(typeof b=="number"&&isFinite(b)){if(b>1e5||isNaN(b)){let _={instancePath:e+"/domain/size/"+p,schemaPath:"#/properties/domain/properties/size/items/maximum",keyword:"maximum",params:{comparison:"<=",limit:1e5},message:"must be <= 100000"};i===null?i=[_]:i.push(_),r++}if(b<.01||isNaN(b)){let _={instancePath:e+"/domain/size/"+p,schemaPath:"#/properties/domain/properties/size/items/minimum",keyword:"minimum",params:{comparison:">=",limit:.01},message:"must be >= 0.01"};i===null?i=[_]:i.push(_),r++}}else{let _={instancePath:e+"/domain/size/"+p,schemaPath:"#/properties/domain/properties/size/items/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[_]:i.push(_),r++}}}else{let h={instancePath:e+"/domain/size",schemaPath:"#/properties/domain/properties/size/type",keyword:"type",params:{type:"array"},message:"must be array"};i===null?i=[h]:i.push(h),r++}}if(y.level!==void 0&&N.call(y,"level")){let g=y.level;if(typeof g=="number"&&isFinite(g)){if(g>1e5||isNaN(g)){let h={instancePath:e+"/domain/level",schemaPath:"#/properties/domain/properties/level/maximum",keyword:"maximum",params:{comparison:"<=",limit:1e5},message:"must be <= 100000"};i===null?i=[h]:i.push(h),r++}if(g<.001||isNaN(g)){let h={instancePath:e+"/domain/level",schemaPath:"#/properties/domain/properties/level/minimum",keyword:"minimum",params:{comparison:">=",limit:.001},message:"must be >= 0.001"};i===null?i=[h]:i.push(h),r++}}else{let h={instancePath:e+"/domain/level",schemaPath:"#/properties/domain/properties/level/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[h]:i.push(h),r++}}}else{let g={instancePath:e+"/domain",schemaPath:"#/properties/domain/type",keyword:"type",params:{type:"object"},message:"must be object"};i===null?i=[g]:i.push(g),r++}}if(o.water!==void 0&&N.call(o,"water")){let y=o.water;if(y&&typeof y=="object"&&!Array.isArray(y)){if(y.preset===void 0||!N.call(y,"preset")){let g={instancePath:e+"/water",schemaPath:"#/properties/water/required",keyword:"required",params:{missingProperty:"preset"},message:"must have required property 'preset'"};i===null?i=[g]:i.push(g),r++}if(y.coupled!==void 0&&N.call(y,"coupled")&&typeof y.coupled!="boolean"){let g={instancePath:e+"/water/coupled",schemaPath:"#/properties/water/properties/coupled/type",keyword:"type",params:{type:"boolean"},message:"must be boolean"};i===null?i=[g]:i.push(g),r++}if(y.particles!==void 0&&N.call(y,"particles")&&typeof y.particles!="boolean"){let g={instancePath:e+"/water/particles",schemaPath:"#/properties/water/properties/particles/type",keyword:"type",params:{type:"boolean"},message:"must be boolean"};i===null?i=[g]:i.push(g),r++}if(y.preset!==void 0&&N.call(y,"preset")){let g=y.preset;if(!(g==="hob"||g==="tray"||g==="sidebox"||g==="rearbox"||g==="loop"||g==="ports"||g==="rear"||g==="sump"||g==="siphon"||g==="backpack"||g==="custom")){let h={instancePath:e+"/water/preset",schemaPath:"#/properties/water/properties/preset/enum",keyword:"enum",params:{allowedValues:ci.properties.water.properties.preset.enum},message:"must be equal to one of the allowed values"};i===null?i=[h]:i.push(h),r++}}if(y.seconds!==void 0&&N.call(y,"seconds")){let g=y.seconds;if(typeof g=="number"&&isFinite(g)){if(g>3600||isNaN(g)){let h={instancePath:e+"/water/seconds",schemaPath:"#/properties/water/properties/seconds/maximum",keyword:"maximum",params:{comparison:"<=",limit:3600},message:"must be <= 3600"};i===null?i=[h]:i.push(h),r++}if(g<.1||isNaN(g)){let h={instancePath:e+"/water/seconds",schemaPath:"#/properties/water/properties/seconds/minimum",keyword:"minimum",params:{comparison:">=",limit:.1},message:"must be >= 0.1"};i===null?i=[h]:i.push(h),r++}}else{let h={instancePath:e+"/water/seconds",schemaPath:"#/properties/water/properties/seconds/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[h]:i.push(h),r++}}if(y.warnCm!==void 0&&N.call(y,"warnCm")){let g=y.warnCm;if(typeof g=="number"&&isFinite(g)){if(g>1e3||isNaN(g)){let h={instancePath:e+"/water/warnCm",schemaPath:"#/properties/water/properties/warnCm/maximum",keyword:"maximum",params:{comparison:"<=",limit:1e3},message:"must be <= 1000"};i===null?i=[h]:i.push(h),r++}if(g<0||isNaN(g)){let h={instancePath:e+"/water/warnCm",schemaPath:"#/properties/water/properties/warnCm/minimum",keyword:"minimum",params:{comparison:">=",limit:0},message:"must be >= 0"};i===null?i=[h]:i.push(h),r++}}else{let h={instancePath:e+"/water/warnCm",schemaPath:"#/properties/water/properties/warnCm/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[h]:i.push(h),r++}}if(y.stopAt!==void 0&&N.call(y,"stopAt")){let g=y.stopAt;if(typeof g=="number"&&isFinite(g)){if(g>3600||isNaN(g)){let h={instancePath:e+"/water/stopAt",schemaPath:"#/properties/water/properties/stopAt/maximum",keyword:"maximum",params:{comparison:"<=",limit:3600},message:"must be <= 3600"};i===null?i=[h]:i.push(h),r++}if(g<0||isNaN(g)){let h={instancePath:e+"/water/stopAt",schemaPath:"#/properties/water/properties/stopAt/minimum",keyword:"minimum",params:{comparison:">=",limit:0},message:"must be >= 0"};i===null?i=[h]:i.push(h),r++}}else{let h={instancePath:e+"/water/stopAt",schemaPath:"#/properties/water/properties/stopAt/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[h]:i.push(h),r++}}if(y.restartAt!==void 0&&N.call(y,"restartAt")){let g=y.restartAt;if(typeof g=="number"&&isFinite(g)){if(g>3600||isNaN(g)){let h={instancePath:e+"/water/restartAt",schemaPath:"#/properties/water/properties/restartAt/maximum",keyword:"maximum",params:{comparison:"<=",limit:3600},message:"must be <= 3600"};i===null?i=[h]:i.push(h),r++}if(g<0||isNaN(g)){let h={instancePath:e+"/water/restartAt",schemaPath:"#/properties/water/properties/restartAt/minimum",keyword:"minimum",params:{comparison:">=",limit:0},message:"must be >= 0"};i===null?i=[h]:i.push(h),r++}}else{let h={instancePath:e+"/water/restartAt",schemaPath:"#/properties/water/properties/restartAt/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[h]:i.push(h),r++}}if(y.area!==void 0&&N.call(y,"area")){let g=y.area;if(typeof g=="number"&&isFinite(g)){if(g<=0||isNaN(g)){let h={instancePath:e+"/water/area",schemaPath:"#/properties/water/properties/area/exclusiveMinimum",keyword:"exclusiveMinimum",params:{comparison:">",limit:0},message:"must be > 0"};i===null?i=[h]:i.push(h),r++}}else{let h={instancePath:e+"/water/area",schemaPath:"#/properties/water/properties/area/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[h]:i.push(h),r++}}if(y.flow!==void 0&&N.call(y,"flow")){let g=y.flow;if(typeof g=="number"&&isFinite(g)){if(g>1e7||isNaN(g)){let h={instancePath:e+"/water/flow",schemaPath:"#/properties/water/properties/flow/maximum",keyword:"maximum",params:{comparison:"<=",limit:1e7},message:"must be <= 10000000"};i===null?i=[h]:i.push(h),r++}if(g<0||isNaN(g)){let h={instancePath:e+"/water/flow",schemaPath:"#/properties/water/properties/flow/minimum",keyword:"minimum",params:{comparison:">=",limit:0},message:"must be >= 0"};i===null?i=[h]:i.push(h),r++}}else{let h={instancePath:e+"/water/flow",schemaPath:"#/properties/water/properties/flow/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[h]:i.push(h),r++}}if(y.capturePct!==void 0&&N.call(y,"capturePct")){let g=y.capturePct;if(typeof g=="number"&&isFinite(g)){if(g>100||isNaN(g)){let h={instancePath:e+"/water/capturePct",schemaPath:"#/properties/water/properties/capturePct/maximum",keyword:"maximum",params:{comparison:"<=",limit:100},message:"must be <= 100"};i===null?i=[h]:i.push(h),r++}if(g<0||isNaN(g)){let h={instancePath:e+"/water/capturePct",schemaPath:"#/properties/water/properties/capturePct/minimum",keyword:"minimum",params:{comparison:">=",limit:0},message:"must be >= 0"};i===null?i=[h]:i.push(h),r++}}else{let h={instancePath:e+"/water/capturePct",schemaPath:"#/properties/water/properties/capturePct/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[h]:i.push(h),r++}}if(y.cutoff!==void 0&&N.call(y,"cutoff")){let g=y.cutoff;if(!(typeof g=="number"&&isFinite(g))){let h={instancePath:e+"/water/cutoff",schemaPath:"#/properties/water/properties/cutoff/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[h]:i.push(h),r++}}if(y.base!==void 0&&N.call(y,"base")){let g=y.base;if(!(typeof g=="number"&&isFinite(g))){let h={instancePath:e+"/water/base",schemaPath:"#/properties/water/properties/base/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[h]:i.push(h),r++}}if(y.sumpArea!==void 0&&N.call(y,"sumpArea")){let g=y.sumpArea;if(typeof g=="number"&&isFinite(g)){if(g<=0||isNaN(g)){let h={instancePath:e+"/water/sumpArea",schemaPath:"#/properties/water/properties/sumpArea/exclusiveMinimum",keyword:"exclusiveMinimum",params:{comparison:">",limit:0},message:"must be > 0"};i===null?i=[h]:i.push(h),r++}}else{let h={instancePath:e+"/water/sumpArea",schemaPath:"#/properties/water/properties/sumpArea/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[h]:i.push(h),r++}}if(y.sumpHeight!==void 0&&N.call(y,"sumpHeight")){let g=y.sumpHeight;if(typeof g=="number"&&isFinite(g)){if(g<=0||isNaN(g)){let h={instancePath:e+"/water/sumpHeight",schemaPath:"#/properties/water/properties/sumpHeight/exclusiveMinimum",keyword:"exclusiveMinimum",params:{comparison:">",limit:0},message:"must be > 0"};i===null?i=[h]:i.push(h),r++}}else{let h={instancePath:e+"/water/sumpHeight",schemaPath:"#/properties/water/properties/sumpHeight/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[h]:i.push(h),r++}}if(y.sumpLevel!==void 0&&N.call(y,"sumpLevel")){let g=y.sumpLevel;if(!(typeof g=="number"&&isFinite(g))){let h={instancePath:e+"/water/sumpLevel",schemaPath:"#/properties/water/properties/sumpLevel/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[h]:i.push(h),r++}}if(y.uDiameter!==void 0&&N.call(y,"uDiameter")){let g=y.uDiameter;if(typeof g=="number"&&isFinite(g)){if(g<=0||isNaN(g)){let h={instancePath:e+"/water/uDiameter",schemaPath:"#/properties/water/properties/uDiameter/exclusiveMinimum",keyword:"exclusiveMinimum",params:{comparison:">",limit:0},message:"must be > 0"};i===null?i=[h]:i.push(h),r++}}else{let h={instancePath:e+"/water/uDiameter",schemaPath:"#/properties/water/properties/uDiameter/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[h]:i.push(h),r++}}if(y.boxArea!==void 0&&N.call(y,"boxArea")){let g=y.boxArea;if(typeof g=="number"&&isFinite(g)){if(g<=0||isNaN(g)){let h={instancePath:e+"/water/boxArea",schemaPath:"#/properties/water/properties/boxArea/exclusiveMinimum",keyword:"exclusiveMinimum",params:{comparison:">",limit:0},message:"must be > 0"};i===null?i=[h]:i.push(h),r++}}else{let h={instancePath:e+"/water/boxArea",schemaPath:"#/properties/water/properties/boxArea/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[h]:i.push(h),r++}}if(y.retention!==void 0&&N.call(y,"retention")){let g=y.retention;if(!(typeof g=="number"&&isFinite(g))){let h={instancePath:e+"/water/retention",schemaPath:"#/properties/water/properties/retention/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[h]:i.push(h),r++}}if(y.mouth!==void 0&&N.call(y,"mouth")){let g=y.mouth;if(!(typeof g=="number"&&isFinite(g))){let h={instancePath:e+"/water/mouth",schemaPath:"#/properties/water/properties/mouth/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[h]:i.push(h),r++}}if(y.diameter!==void 0&&N.call(y,"diameter")){let g=y.diameter;if(typeof g=="number"&&isFinite(g)){if(g<=0||isNaN(g)){let h={instancePath:e+"/water/diameter",schemaPath:"#/properties/water/properties/diameter/exclusiveMinimum",keyword:"exclusiveMinimum",params:{comparison:">",limit:0},message:"must be > 0"};i===null?i=[h]:i.push(h),r++}}else{let h={instancePath:e+"/water/diameter",schemaPath:"#/properties/water/properties/diameter/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[h]:i.push(h),r++}}if(y.width!==void 0&&N.call(y,"width")){let g=y.width;if(typeof g=="number"&&isFinite(g)){if(g<=0||isNaN(g)){let h={instancePath:e+"/water/width",schemaPath:"#/properties/water/properties/width/exclusiveMinimum",keyword:"exclusiveMinimum",params:{comparison:">",limit:0},message:"must be > 0"};i===null?i=[h]:i.push(h),r++}}else{let h={instancePath:e+"/water/width",schemaPath:"#/properties/water/properties/width/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[h]:i.push(h),r++}}if(y.crest!==void 0&&N.call(y,"crest")){let g=y.crest;if(!(typeof g=="number"&&isFinite(g))){let h={instancePath:e+"/water/crest",schemaPath:"#/properties/water/properties/crest/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[h]:i.push(h),r++}}if(y.primed!==void 0&&N.call(y,"primed")&&typeof y.primed!="boolean"){let g={instancePath:e+"/water/primed",schemaPath:"#/properties/water/properties/primed/type",keyword:"type",params:{type:"boolean"},message:"must be boolean"};i===null?i=[g]:i.push(g),r++}if(y.breakLevel!==void 0&&N.call(y,"breakLevel")){let g=y.breakLevel;if(!(typeof g=="number"&&isFinite(g))){let h={instancePath:e+"/water/breakLevel",schemaPath:"#/properties/water/properties/breakLevel/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[h]:i.push(h),r++}}if(y.returnDiameter!==void 0&&N.call(y,"returnDiameter")){let g=y.returnDiameter;if(typeof g=="number"&&isFinite(g)){if(g>500||isNaN(g)){let h={instancePath:e+"/water/returnDiameter",schemaPath:"#/properties/water/properties/returnDiameter/maximum",keyword:"maximum",params:{comparison:"<=",limit:500},message:"must be <= 500"};i===null?i=[h]:i.push(h),r++}if(g<0||isNaN(g)){let h={instancePath:e+"/water/returnDiameter",schemaPath:"#/properties/water/properties/returnDiameter/minimum",keyword:"minimum",params:{comparison:">=",limit:0},message:"must be >= 0"};i===null?i=[h]:i.push(h),r++}}else{let h={instancePath:e+"/water/returnDiameter",schemaPath:"#/properties/water/properties/returnDiameter/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[h]:i.push(h),r++}}if(y.tanks!==void 0&&N.call(y,"tanks")){let g=y.tanks;if(Array.isArray(g)){if(g.length>32){let p={instancePath:e+"/water/tanks",schemaPath:"#/properties/water/properties/tanks/maxItems",keyword:"maxItems",params:{limit:32},message:"must NOT have more than 32 items"};i===null?i=[p]:i.push(p),r++}if(g.length<1){let p={instancePath:e+"/water/tanks",schemaPath:"#/properties/water/properties/tanks/minItems",keyword:"minItems",params:{limit:1},message:"must NOT have fewer than 1 items"};i===null?i=[p]:i.push(p),r++}let h=g.length;for(let p=0;p<h;p++){let b=g[p];if(b&&typeof b=="object"&&!Array.isArray(b)){if(b.id===void 0||!N.call(b,"id")){let _={instancePath:e+"/water/tanks/"+p,schemaPath:"#/properties/water/properties/tanks/items/required",keyword:"required",params:{missingProperty:"id"},message:"must have required property 'id'"};i===null?i=[_]:i.push(_),r++}if(b.area===void 0||!N.call(b,"area")){let _={instancePath:e+"/water/tanks/"+p,schemaPath:"#/properties/water/properties/tanks/items/required",keyword:"required",params:{missingProperty:"area"},message:"must have required property 'area'"};i===null?i=[_]:i.push(_),r++}if(b.height===void 0||!N.call(b,"height")){let _={instancePath:e+"/water/tanks/"+p,schemaPath:"#/properties/water/properties/tanks/items/required",keyword:"required",params:{missingProperty:"height"},message:"must have required property 'height'"};i===null?i=[_]:i.push(_),r++}if(b.level===void 0||!N.call(b,"level")){let _={instancePath:e+"/water/tanks/"+p,schemaPath:"#/properties/water/properties/tanks/items/required",keyword:"required",params:{missingProperty:"level"},message:"must have required property 'level'"};i===null?i=[_]:i.push(_),r++}if(b.id!==void 0&&N.call(b,"id")){let _=b.id;if(typeof _=="string"){if(!ht.test(_)){let M={instancePath:e+"/water/tanks/"+p+"/id",schemaPath:"#/properties/water/properties/tanks/items/properties/id/pattern",keyword:"pattern",params:{pattern:"^[a-zA-Z0-9_.-]{1,64}$"},message:'must match pattern "^[a-zA-Z0-9_.-]{1,64}$"'};i===null?i=[M]:i.push(M),r++}}else{let M={instancePath:e+"/water/tanks/"+p+"/id",schemaPath:"#/properties/water/properties/tanks/items/properties/id/type",keyword:"type",params:{type:"string"},message:"must be string"};i===null?i=[M]:i.push(M),r++}}if(b.name!==void 0&&N.call(b,"name")&&typeof b.name!="string"){let _={instancePath:e+"/water/tanks/"+p+"/name",schemaPath:"#/properties/water/properties/tanks/items/properties/name/type",keyword:"type",params:{type:"string"},message:"must be string"};i===null?i=[_]:i.push(_),r++}if(b.rect!==void 0&&N.call(b,"rect")){let _=b.rect;if(Array.isArray(_)){if(_.length>4){let I={instancePath:e+"/water/tanks/"+p+"/rect",schemaPath:"#/properties/water/properties/tanks/items/properties/rect/maxItems",keyword:"maxItems",params:{limit:4},message:"must NOT have more than 4 items"};i===null?i=[I]:i.push(I),r++}if(_.length<4){let I={instancePath:e+"/water/tanks/"+p+"/rect",schemaPath:"#/properties/water/properties/tanks/items/properties/rect/minItems",keyword:"minItems",params:{limit:4},message:"must NOT have fewer than 4 items"};i===null?i=[I]:i.push(I),r++}let M=_.length;for(let I=0;I<M;I++){let B=_[I];if(!(typeof B=="number"&&isFinite(B))){let W={instancePath:e+"/water/tanks/"+p+"/rect/"+I,schemaPath:"#/properties/water/properties/tanks/items/properties/rect/items/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[W]:i.push(W),r++}}}else{let M={instancePath:e+"/water/tanks/"+p+"/rect",schemaPath:"#/properties/water/properties/tanks/items/properties/rect/type",keyword:"type",params:{type:"array"},message:"must be array"};i===null?i=[M]:i.push(M),r++}}if(b.round!==void 0&&N.call(b,"round")&&typeof b.round!="boolean"){let _={instancePath:e+"/water/tanks/"+p+"/round",schemaPath:"#/properties/water/properties/tanks/items/properties/round/type",keyword:"type",params:{type:"boolean"},message:"must be boolean"};i===null?i=[_]:i.push(_),r++}if(b.schematic!==void 0&&N.call(b,"schematic")&&typeof b.schematic!="boolean"){let _={instancePath:e+"/water/tanks/"+p+"/schematic",schemaPath:"#/properties/water/properties/tanks/items/properties/schematic/type",keyword:"type",params:{type:"boolean"},message:"must be boolean"};i===null?i=[_]:i.push(_),r++}if(b.area!==void 0&&N.call(b,"area")){let _=b.area;if(typeof _=="number"&&isFinite(_)){if(_<=0||isNaN(_)){let M={instancePath:e+"/water/tanks/"+p+"/area",schemaPath:"#/properties/water/properties/tanks/items/properties/area/exclusiveMinimum",keyword:"exclusiveMinimum",params:{comparison:">",limit:0},message:"must be > 0"};i===null?i=[M]:i.push(M),r++}}else{let M={instancePath:e+"/water/tanks/"+p+"/area",schemaPath:"#/properties/water/properties/tanks/items/properties/area/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[M]:i.push(M),r++}}if(b.height!==void 0&&N.call(b,"height")){let _=b.height;if(typeof _=="number"&&isFinite(_)){if(_<=0||isNaN(_)){let M={instancePath:e+"/water/tanks/"+p+"/height",schemaPath:"#/properties/water/properties/tanks/items/properties/height/exclusiveMinimum",keyword:"exclusiveMinimum",params:{comparison:">",limit:0},message:"must be > 0"};i===null?i=[M]:i.push(M),r++}}else{let M={instancePath:e+"/water/tanks/"+p+"/height",schemaPath:"#/properties/water/properties/tanks/items/properties/height/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[M]:i.push(M),r++}}if(b.base!==void 0&&N.call(b,"base")){let _=b.base;if(!(typeof _=="number"&&isFinite(_))){let M={instancePath:e+"/water/tanks/"+p+"/base",schemaPath:"#/properties/water/properties/tanks/items/properties/base/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[M]:i.push(M),r++}}if(b.level!==void 0&&N.call(b,"level")){let _=b.level;if(!(typeof _=="number"&&isFinite(_))){let M={instancePath:e+"/water/tanks/"+p+"/level",schemaPath:"#/properties/water/properties/tanks/items/properties/level/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[M]:i.push(M),r++}}}else{let _={instancePath:e+"/water/tanks/"+p,schemaPath:"#/properties/water/properties/tanks/items/type",keyword:"type",params:{type:"object"},message:"must be object"};i===null?i=[_]:i.push(_),r++}}}else{let h={instancePath:e+"/water/tanks",schemaPath:"#/properties/water/properties/tanks/type",keyword:"type",params:{type:"array"},message:"must be array"};i===null?i=[h]:i.push(h),r++}}if(y.links!==void 0&&N.call(y,"links")){let g=y.links;if(Array.isArray(g)){if(g.length>80){let p={instancePath:e+"/water/links",schemaPath:"#/properties/water/properties/links/maxItems",keyword:"maxItems",params:{limit:80},message:"must NOT have more than 80 items"};i===null?i=[p]:i.push(p),r++}if(g.length<0){let p={instancePath:e+"/water/links",schemaPath:"#/properties/water/properties/links/minItems",keyword:"minItems",params:{limit:0},message:"must NOT have fewer than 0 items"};i===null?i=[p]:i.push(p),r++}let h=g.length;for(let p=0;p<h;p++){let b=g[p];if(b&&typeof b=="object"&&!Array.isArray(b)){if(b.id===void 0||!N.call(b,"id")){let _={instancePath:e+"/water/links/"+p,schemaPath:"#/properties/water/properties/links/items/required",keyword:"required",params:{missingProperty:"id"},message:"must have required property 'id'"};i===null?i=[_]:i.push(_),r++}if(b.type===void 0||!N.call(b,"type")){let _={instancePath:e+"/water/links/"+p,schemaPath:"#/properties/water/properties/links/items/required",keyword:"required",params:{missingProperty:"type"},message:"must have required property 'type'"};i===null?i=[_]:i.push(_),r++}if(b.id!==void 0&&N.call(b,"id")){let _=b.id;if(typeof _=="string"){if(!ht.test(_)){let M={instancePath:e+"/water/links/"+p+"/id",schemaPath:"#/properties/water/properties/links/items/properties/id/pattern",keyword:"pattern",params:{pattern:"^[a-zA-Z0-9_.-]{1,64}$"},message:'must match pattern "^[a-zA-Z0-9_.-]{1,64}$"'};i===null?i=[M]:i.push(M),r++}}else{let M={instancePath:e+"/water/links/"+p+"/id",schemaPath:"#/properties/water/properties/links/items/properties/id/type",keyword:"type",params:{type:"string"},message:"must be string"};i===null?i=[M]:i.push(M),r++}}if(b.type!==void 0&&N.call(b,"type")){let _=b.type;if(!(_==="fill"||_==="drain"||_==="loop"||_==="pump"||_==="opening"||_==="weir"||_==="siphon"||_==="backflow")){let M={instancePath:e+"/water/links/"+p+"/type",schemaPath:"#/properties/water/properties/links/items/properties/type/enum",keyword:"enum",params:{allowedValues:ci.properties.water.properties.links.items.properties.type.enum},message:"must be equal to one of the allowed values"};i===null?i=[M]:i.push(M),r++}}if(b.from!==void 0&&N.call(b,"from")){let _=b.from;if(typeof _=="string"){if(!ht.test(_)){let M={instancePath:e+"/water/links/"+p+"/from",schemaPath:"#/properties/water/properties/links/items/properties/from/pattern",keyword:"pattern",params:{pattern:"^[a-zA-Z0-9_.-]{1,64}$"},message:'must match pattern "^[a-zA-Z0-9_.-]{1,64}$"'};i===null?i=[M]:i.push(M),r++}}else{let M={instancePath:e+"/water/links/"+p+"/from",schemaPath:"#/properties/water/properties/links/items/properties/from/type",keyword:"type",params:{type:"string"},message:"must be string"};i===null?i=[M]:i.push(M),r++}}if(b.to!==void 0&&N.call(b,"to")){let _=b.to;if(typeof _=="string"){if(!ht.test(_)){let M={instancePath:e+"/water/links/"+p+"/to",schemaPath:"#/properties/water/properties/links/items/properties/to/pattern",keyword:"pattern",params:{pattern:"^[a-zA-Z0-9_.-]{1,64}$"},message:'must match pattern "^[a-zA-Z0-9_.-]{1,64}$"'};i===null?i=[M]:i.push(M),r++}}else{let M={instancePath:e+"/water/links/"+p+"/to",schemaPath:"#/properties/water/properties/links/items/properties/to/type",keyword:"type",params:{type:"string"},message:"must be string"};i===null?i=[M]:i.push(M),r++}}if(b.intake!==void 0&&N.call(b,"intake")){let _=b.intake;if(typeof _=="string"){if(!ht.test(_)){let M={instancePath:e+"/water/links/"+p+"/intake",schemaPath:"#/properties/water/properties/links/items/properties/intake/pattern",keyword:"pattern",params:{pattern:"^[a-zA-Z0-9_.-]{1,64}$"},message:'must match pattern "^[a-zA-Z0-9_.-]{1,64}$"'};i===null?i=[M]:i.push(M),r++}}else{let M={instancePath:e+"/water/links/"+p+"/intake",schemaPath:"#/properties/water/properties/links/items/properties/intake/type",keyword:"type",params:{type:"string"},message:"must be string"};i===null?i=[M]:i.push(M),r++}}if(b.returnId!==void 0&&N.call(b,"returnId")){let _=b.returnId;if(typeof _=="string"){if(!ht.test(_)){let M={instancePath:e+"/water/links/"+p+"/returnId",schemaPath:"#/properties/water/properties/links/items/properties/returnId/pattern",keyword:"pattern",params:{pattern:"^[a-zA-Z0-9_.-]{1,64}$"},message:'must match pattern "^[a-zA-Z0-9_.-]{1,64}$"'};i===null?i=[M]:i.push(M),r++}}else{let M={instancePath:e+"/water/links/"+p+"/returnId",schemaPath:"#/properties/water/properties/links/items/properties/returnId/type",keyword:"type",params:{type:"string"},message:"must be string"};i===null?i=[M]:i.push(M),r++}}if(b.reverseId!==void 0&&N.call(b,"reverseId")){let _=b.reverseId;if(typeof _=="string"){if(!ht.test(_)){let M={instancePath:e+"/water/links/"+p+"/reverseId",schemaPath:"#/properties/water/properties/links/items/properties/reverseId/pattern",keyword:"pattern",params:{pattern:"^[a-zA-Z0-9_.-]{1,64}$"},message:'must match pattern "^[a-zA-Z0-9_.-]{1,64}$"'};i===null?i=[M]:i.push(M),r++}}else{let M={instancePath:e+"/water/links/"+p+"/reverseId",schemaPath:"#/properties/water/properties/links/items/properties/reverseId/type",keyword:"type",params:{type:"string"},message:"must be string"};i===null?i=[M]:i.push(M),r++}}if(b.path!==void 0&&N.call(b,"path")){let _=b.path;if(Array.isArray(_)){if(_.length>64){let I={instancePath:e+"/water/links/"+p+"/path",schemaPath:"#/properties/water/properties/links/items/properties/path/maxItems",keyword:"maxItems",params:{limit:64},message:"must NOT have more than 64 items"};i===null?i=[I]:i.push(I),r++}if(_.length<2){let I={instancePath:e+"/water/links/"+p+"/path",schemaPath:"#/properties/water/properties/links/items/properties/path/minItems",keyword:"minItems",params:{limit:2},message:"must NOT have fewer than 2 items"};i===null?i=[I]:i.push(I),r++}let M=_.length;for(let I=0;I<M;I++){let B=_[I];if(Array.isArray(B)){if(B.length>3){let z={instancePath:e+"/water/links/"+p+"/path/"+I,schemaPath:"#/properties/water/properties/links/items/properties/path/items/maxItems",keyword:"maxItems",params:{limit:3},message:"must NOT have more than 3 items"};i===null?i=[z]:i.push(z),r++}if(B.length<3){let z={instancePath:e+"/water/links/"+p+"/path/"+I,schemaPath:"#/properties/water/properties/links/items/properties/path/items/minItems",keyword:"minItems",params:{limit:3},message:"must NOT have fewer than 3 items"};i===null?i=[z]:i.push(z),r++}let W=B.length;for(let z=0;z<W;z++){let L=B[z];if(!(typeof L=="number"&&isFinite(L))){let O={instancePath:e+"/water/links/"+p+"/path/"+I+"/"+z,schemaPath:"#/properties/water/properties/links/items/properties/path/items/items/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[O]:i.push(O),r++}}}else{let W={instancePath:e+"/water/links/"+p+"/path/"+I,schemaPath:"#/properties/water/properties/links/items/properties/path/items/type",keyword:"type",params:{type:"array"},message:"must be array"};i===null?i=[W]:i.push(W),r++}}}else{let M={instancePath:e+"/water/links/"+p+"/path",schemaPath:"#/properties/water/properties/links/items/properties/path/type",keyword:"type",params:{type:"array"},message:"must be array"};i===null?i=[M]:i.push(M),r++}}if(b.diameter!==void 0&&N.call(b,"diameter")){let _=b.diameter;if(typeof _=="number"&&isFinite(_)){if(_<=0||isNaN(_)){let M={instancePath:e+"/water/links/"+p+"/diameter",schemaPath:"#/properties/water/properties/links/items/properties/diameter/exclusiveMinimum",keyword:"exclusiveMinimum",params:{comparison:">",limit:0},message:"must be > 0"};i===null?i=[M]:i.push(M),r++}}else{let M={instancePath:e+"/water/links/"+p+"/diameter",schemaPath:"#/properties/water/properties/links/items/properties/diameter/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[M]:i.push(M),r++}}if(b.length!==void 0&&N.call(b,"length")){let _=b.length;if(!(typeof _=="number"&&isFinite(_))){let M={instancePath:e+"/water/links/"+p+"/length",schemaPath:"#/properties/water/properties/links/items/properties/length/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[M]:i.push(M),r++}}if(b.lossK!==void 0&&N.call(b,"lossK")){let _=b.lossK;if(!(typeof _=="number"&&isFinite(_))){let M={instancePath:e+"/water/links/"+p+"/lossK",schemaPath:"#/properties/water/properties/links/items/properties/lossK/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[M]:i.push(M),r++}}if(b.friction!==void 0&&N.call(b,"friction")){let _=b.friction;if(!(typeof _=="number"&&isFinite(_))){let M={instancePath:e+"/water/links/"+p+"/friction",schemaPath:"#/properties/water/properties/links/items/properties/friction/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[M]:i.push(M),r++}}if(b.flow!==void 0&&N.call(b,"flow")){let _=b.flow;if(!(typeof _=="number"&&isFinite(_))){let M={instancePath:e+"/water/links/"+p+"/flow",schemaPath:"#/properties/water/properties/links/items/properties/flow/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[M]:i.push(M),r++}}if(b.cutoff!==void 0&&N.call(b,"cutoff")){let _=b.cutoff;if(!(typeof _=="number"&&isFinite(_))){let M={instancePath:e+"/water/links/"+p+"/cutoff",schemaPath:"#/properties/water/properties/links/items/properties/cutoff/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[M]:i.push(M),r++}}if(b.cd!==void 0&&N.call(b,"cd")){let _=b.cd;if(!(typeof _=="number"&&isFinite(_))){let M={instancePath:e+"/water/links/"+p+"/cd",schemaPath:"#/properties/water/properties/links/items/properties/cd/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[M]:i.push(M),r++}}if(b.area!==void 0&&N.call(b,"area")){let _=b.area;if(typeof _=="number"&&isFinite(_)){if(_<=0||isNaN(_)){let M={instancePath:e+"/water/links/"+p+"/area",schemaPath:"#/properties/water/properties/links/items/properties/area/exclusiveMinimum",keyword:"exclusiveMinimum",params:{comparison:">",limit:0},message:"must be > 0"};i===null?i=[M]:i.push(M),r++}}else{let M={instancePath:e+"/water/links/"+p+"/area",schemaPath:"#/properties/water/properties/links/items/properties/area/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[M]:i.push(M),r++}}if(b.sill!==void 0&&N.call(b,"sill")){let _=b.sill;if(!(typeof _=="number"&&isFinite(_))){let M={instancePath:e+"/water/links/"+p+"/sill",schemaPath:"#/properties/water/properties/links/items/properties/sill/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[M]:i.push(M),r++}}if(b.height!==void 0&&N.call(b,"height")){let _=b.height;if(typeof _=="number"&&isFinite(_)){if(_<=0||isNaN(_)){let M={instancePath:e+"/water/links/"+p+"/height",schemaPath:"#/properties/water/properties/links/items/properties/height/exclusiveMinimum",keyword:"exclusiveMinimum",params:{comparison:">",limit:0},message:"must be > 0"};i===null?i=[M]:i.push(M),r++}}else{let M={instancePath:e+"/water/links/"+p+"/height",schemaPath:"#/properties/water/properties/links/items/properties/height/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[M]:i.push(M),r++}}if(b.width!==void 0&&N.call(b,"width")){let _=b.width;if(typeof _=="number"&&isFinite(_)){if(_<=0||isNaN(_)){let M={instancePath:e+"/water/links/"+p+"/width",schemaPath:"#/properties/water/properties/links/items/properties/width/exclusiveMinimum",keyword:"exclusiveMinimum",params:{comparison:">",limit:0},message:"must be > 0"};i===null?i=[M]:i.push(M),r++}}else{let M={instancePath:e+"/water/links/"+p+"/width",schemaPath:"#/properties/water/properties/links/items/properties/width/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[M]:i.push(M),r++}}if(b.crest!==void 0&&N.call(b,"crest")){let _=b.crest;if(!(typeof _=="number"&&isFinite(_))){let M={instancePath:e+"/water/links/"+p+"/crest",schemaPath:"#/properties/water/properties/links/items/properties/crest/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[M]:i.push(M),r++}}if(b.limitArea!==void 0&&N.call(b,"limitArea")){let _=b.limitArea;if(typeof _=="number"&&isFinite(_)){if(_<=0||isNaN(_)){let M={instancePath:e+"/water/links/"+p+"/limitArea",schemaPath:"#/properties/water/properties/links/items/properties/limitArea/exclusiveMinimum",keyword:"exclusiveMinimum",params:{comparison:">",limit:0},message:"must be > 0"};i===null?i=[M]:i.push(M),r++}}else{let M={instancePath:e+"/water/links/"+p+"/limitArea",schemaPath:"#/properties/water/properties/links/items/properties/limitArea/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[M]:i.push(M),r++}}if(b.wetBoth!==void 0&&N.call(b,"wetBoth")&&typeof b.wetBoth!="boolean"){let _={instancePath:e+"/water/links/"+p+"/wetBoth",schemaPath:"#/properties/water/properties/links/items/properties/wetBoth/type",keyword:"type",params:{type:"boolean"},message:"must be boolean"};i===null?i=[_]:i.push(_),r++}if(b.capturePct!==void 0&&N.call(b,"capturePct")){let _=b.capturePct;if(!(typeof _=="number"&&isFinite(_))){let M={instancePath:e+"/water/links/"+p+"/capturePct",schemaPath:"#/properties/water/properties/links/items/properties/capturePct/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[M]:i.push(M),r++}}if(b.primed!==void 0&&N.call(b,"primed")&&typeof b.primed!="boolean"){let _={instancePath:e+"/water/links/"+p+"/primed",schemaPath:"#/properties/water/properties/links/items/properties/primed/type",keyword:"type",params:{type:"boolean"},message:"must be boolean"};i===null?i=[_]:i.push(_),r++}if(b.media!==void 0&&N.call(b,"media")){let _=b.media;if(Array.isArray(_)){if(_.length>32){let I={instancePath:e+"/water/links/"+p+"/media",schemaPath:"#/properties/water/properties/links/items/properties/media/maxItems",keyword:"maxItems",params:{limit:32},message:"must NOT have more than 32 items"};i===null?i=[I]:i.push(I),r++}if(_.length<0){let I={instancePath:e+"/water/links/"+p+"/media",schemaPath:"#/properties/water/properties/links/items/properties/media/minItems",keyword:"minItems",params:{limit:0},message:"must NOT have fewer than 0 items"};i===null?i=[I]:i.push(I),r++}let M=_.length;for(let I=0;I<M;I++){let B=_[I];if(typeof B=="string"){if(!ht.test(B)){let W={instancePath:e+"/water/links/"+p+"/media/"+I,schemaPath:"#/properties/water/properties/links/items/properties/media/items/pattern",keyword:"pattern",params:{pattern:"^[a-zA-Z0-9_.-]{1,64}$"},message:'must match pattern "^[a-zA-Z0-9_.-]{1,64}$"'};i===null?i=[W]:i.push(W),r++}}else{let W={instancePath:e+"/water/links/"+p+"/media/"+I,schemaPath:"#/properties/water/properties/links/items/properties/media/items/type",keyword:"type",params:{type:"string"},message:"must be string"};i===null?i=[W]:i.push(W),r++}}}else{let M={instancePath:e+"/water/links/"+p+"/media",schemaPath:"#/properties/water/properties/links/items/properties/media/type",keyword:"type",params:{type:"array"},message:"must be array"};i===null?i=[M]:i.push(M),r++}}}else{let _={instancePath:e+"/water/links/"+p,schemaPath:"#/properties/water/properties/links/items/type",keyword:"type",params:{type:"object"},message:"must be object"};i===null?i=[_]:i.push(_),r++}}}else{let h={instancePath:e+"/water/links",schemaPath:"#/properties/water/properties/links/type",keyword:"type",params:{type:"array"},message:"must be array"};i===null?i=[h]:i.push(h),r++}}}else{let g={instancePath:e+"/water",schemaPath:"#/properties/water/type",keyword:"type",params:{type:"object"},message:"must be object"};i===null?i=[g]:i.push(g),r++}}if(o.hydraulics!==void 0&&N.call(o,"hydraulics")){let y=o.hydraulics;if(y&&typeof y=="object"&&!Array.isArray(y)){if(y.curve===void 0||!N.call(y,"curve")){let g={instancePath:e+"/hydraulics",schemaPath:"#/properties/hydraulics/required",keyword:"required",params:{missingProperty:"curve"},message:"must have required property 'curve'"};i===null?i=[g]:i.push(g),r++}if(y.curve!==void 0&&N.call(y,"curve")){let g=y.curve;if(Array.isArray(g)){if(g.length>32){let p={instancePath:e+"/hydraulics/curve",schemaPath:"#/properties/hydraulics/properties/curve/maxItems",keyword:"maxItems",params:{limit:32},message:"must NOT have more than 32 items"};i===null?i=[p]:i.push(p),r++}if(g.length<2){let p={instancePath:e+"/hydraulics/curve",schemaPath:"#/properties/hydraulics/properties/curve/minItems",keyword:"minItems",params:{limit:2},message:"must NOT have fewer than 2 items"};i===null?i=[p]:i.push(p),r++}let h=g.length;for(let p=0;p<h;p++){let b=g[p];if(Array.isArray(b)){if(b.length>2){let M={instancePath:e+"/hydraulics/curve/"+p,schemaPath:"#/properties/hydraulics/properties/curve/items/maxItems",keyword:"maxItems",params:{limit:2},message:"must NOT have more than 2 items"};i===null?i=[M]:i.push(M),r++}if(b.length<2){let M={instancePath:e+"/hydraulics/curve/"+p,schemaPath:"#/properties/hydraulics/properties/curve/items/minItems",keyword:"minItems",params:{limit:2},message:"must NOT have fewer than 2 items"};i===null?i=[M]:i.push(M),r++}let _=b.length;for(let M=0;M<_;M++){let I=b[M];if(typeof I=="number"&&isFinite(I)){if(I>1e6||isNaN(I)){let B={instancePath:e+"/hydraulics/curve/"+p+"/"+M,schemaPath:"#/properties/hydraulics/properties/curve/items/items/maximum",keyword:"maximum",params:{comparison:"<=",limit:1e6},message:"must be <= 1000000"};i===null?i=[B]:i.push(B),r++}if(I<0||isNaN(I)){let B={instancePath:e+"/hydraulics/curve/"+p+"/"+M,schemaPath:"#/properties/hydraulics/properties/curve/items/items/minimum",keyword:"minimum",params:{comparison:">=",limit:0},message:"must be >= 0"};i===null?i=[B]:i.push(B),r++}}else{let B={instancePath:e+"/hydraulics/curve/"+p+"/"+M,schemaPath:"#/properties/hydraulics/properties/curve/items/items/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[B]:i.push(B),r++}}}else{let _={instancePath:e+"/hydraulics/curve/"+p,schemaPath:"#/properties/hydraulics/properties/curve/items/type",keyword:"type",params:{type:"array"},message:"must be array"};i===null?i=[_]:i.push(_),r++}}}else{let h={instancePath:e+"/hydraulics/curve",schemaPath:"#/properties/hydraulics/properties/curve/type",keyword:"type",params:{type:"array"},message:"must be array"};i===null?i=[h]:i.push(h),r++}}if(y.staticHead!==void 0&&N.call(y,"staticHead")){let g=y.staticHead;if(typeof g=="number"&&isFinite(g)){if(g>1e5||isNaN(g)){let h={instancePath:e+"/hydraulics/staticHead",schemaPath:"#/properties/hydraulics/properties/staticHead/maximum",keyword:"maximum",params:{comparison:"<=",limit:1e5},message:"must be <= 100000"};i===null?i=[h]:i.push(h),r++}if(g<0||isNaN(g)){let h={instancePath:e+"/hydraulics/staticHead",schemaPath:"#/properties/hydraulics/properties/staticHead/minimum",keyword:"minimum",params:{comparison:">=",limit:0},message:"must be >= 0"};i===null?i=[h]:i.push(h),r++}}else{let h={instancePath:e+"/hydraulics/staticHead",schemaPath:"#/properties/hydraulics/properties/staticHead/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[h]:i.push(h),r++}}if(y.pipeHead!==void 0&&N.call(y,"pipeHead")){let g=y.pipeHead;if(typeof g=="number"&&isFinite(g)){if(g>1e5||isNaN(g)){let h={instancePath:e+"/hydraulics/pipeHead",schemaPath:"#/properties/hydraulics/properties/pipeHead/maximum",keyword:"maximum",params:{comparison:"<=",limit:1e5},message:"must be <= 100000"};i===null?i=[h]:i.push(h),r++}if(g<0||isNaN(g)){let h={instancePath:e+"/hydraulics/pipeHead",schemaPath:"#/properties/hydraulics/properties/pipeHead/minimum",keyword:"minimum",params:{comparison:">=",limit:0},message:"must be >= 0"};i===null?i=[h]:i.push(h),r++}}else{let h={instancePath:e+"/hydraulics/pipeHead",schemaPath:"#/properties/hydraulics/properties/pipeHead/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[h]:i.push(h),r++}}}else{let g={instancePath:e+"/hydraulics",schemaPath:"#/properties/hydraulics/type",keyword:"type",params:{type:"object"},message:"must be object"};i===null?i=[g]:i.push(g),r++}}if(o.tracking!==void 0&&N.call(o,"tracking")){let y=o.tracking;if(y&&typeof y=="object"&&!Array.isArray(y)){if(y.count!==void 0&&N.call(y,"count")){let g=y.count;if(!(typeof g=="number"&&!(g%1)&&!isNaN(g)&&isFinite(g))){let h={instancePath:e+"/tracking/count",schemaPath:"#/properties/tracking/properties/count/type",keyword:"type",params:{type:"integer"},message:"must be integer"};i===null?i=[h]:i.push(h),r++}if(typeof g=="number"&&isFinite(g)){if(g>3e3||isNaN(g)){let h={instancePath:e+"/tracking/count",schemaPath:"#/properties/tracking/properties/count/maximum",keyword:"maximum",params:{comparison:"<=",limit:3e3},message:"must be <= 3000"};i===null?i=[h]:i.push(h),r++}if(g<1||isNaN(g)){let h={instancePath:e+"/tracking/count",schemaPath:"#/properties/tracking/properties/count/minimum",keyword:"minimum",params:{comparison:">=",limit:1},message:"must be >= 1"};i===null?i=[h]:i.push(h),r++}}}if(y.seconds!==void 0&&N.call(y,"seconds")){let g=y.seconds;if(typeof g=="number"&&isFinite(g)){if(g>300||isNaN(g)){let h={instancePath:e+"/tracking/seconds",schemaPath:"#/properties/tracking/properties/seconds/maximum",keyword:"maximum",params:{comparison:"<=",limit:300},message:"must be <= 300"};i===null?i=[h]:i.push(h),r++}if(g<.1||isNaN(g)){let h={instancePath:e+"/tracking/seconds",schemaPath:"#/properties/tracking/properties/seconds/minimum",keyword:"minimum",params:{comparison:">=",limit:.1},message:"must be >= 0.1"};i===null?i=[h]:i.push(h),r++}}else{let h={instancePath:e+"/tracking/seconds",schemaPath:"#/properties/tracking/properties/seconds/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[h]:i.push(h),r++}}if(y.seed!==void 0&&N.call(y,"seed")){let g=y.seed;if(!(typeof g=="number"&&!(g%1)&&!isNaN(g)&&isFinite(g))){let h={instancePath:e+"/tracking/seed",schemaPath:"#/properties/tracking/properties/seed/type",keyword:"type",params:{type:"integer"},message:"must be integer"};i===null?i=[h]:i.push(h),r++}if(typeof g=="number"&&isFinite(g)){if(g>2147483647||isNaN(g)){let h={instancePath:e+"/tracking/seed",schemaPath:"#/properties/tracking/properties/seed/maximum",keyword:"maximum",params:{comparison:"<=",limit:2147483647},message:"must be <= 2147483647"};i===null?i=[h]:i.push(h),r++}if(g<0||isNaN(g)){let h={instancePath:e+"/tracking/seed",schemaPath:"#/properties/tracking/properties/seed/minimum",keyword:"minimum",params:{comparison:">=",limit:0},message:"must be >= 0"};i===null?i=[h]:i.push(h),r++}}}if(y.release!==void 0&&N.call(y,"release")){let g=y.release;if(!(g==="volume"||g==="point"||g==="bottom")){let h={instancePath:e+"/tracking/release",schemaPath:"#/properties/tracking/properties/release/enum",keyword:"enum",params:{allowedValues:ci.properties.tracking.properties.release.enum},message:"must be equal to one of the allowed values"};i===null?i=[h]:i.push(h),r++}}if(y.center!==void 0&&N.call(y,"center")){let g=y.center;if(Array.isArray(g)){if(g.length>3){let p={instancePath:e+"/tracking/center",schemaPath:"#/properties/tracking/properties/center/maxItems",keyword:"maxItems",params:{limit:3},message:"must NOT have more than 3 items"};i===null?i=[p]:i.push(p),r++}if(g.length<3){let p={instancePath:e+"/tracking/center",schemaPath:"#/properties/tracking/properties/center/minItems",keyword:"minItems",params:{limit:3},message:"must NOT have fewer than 3 items"};i===null?i=[p]:i.push(p),r++}let h=g.length;for(let p=0;p<h;p++){let b=g[p];if(!(typeof b=="number"&&isFinite(b))){let _={instancePath:e+"/tracking/center/"+p,schemaPath:"#/properties/tracking/properties/center/items/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[_]:i.push(_),r++}}}else{let h={instancePath:e+"/tracking/center",schemaPath:"#/properties/tracking/properties/center/type",keyword:"type",params:{type:"array"},message:"must be array"};i===null?i=[h]:i.push(h),r++}}if(y.size!==void 0&&N.call(y,"size")){let g=y.size;if(Array.isArray(g)){if(g.length>3){let p={instancePath:e+"/tracking/size",schemaPath:"#/properties/tracking/properties/size/maxItems",keyword:"maxItems",params:{limit:3},message:"must NOT have more than 3 items"};i===null?i=[p]:i.push(p),r++}if(g.length<3){let p={instancePath:e+"/tracking/size",schemaPath:"#/properties/tracking/properties/size/minItems",keyword:"minItems",params:{limit:3},message:"must NOT have fewer than 3 items"};i===null?i=[p]:i.push(p),r++}let h=g.length;for(let p=0;p<h;p++){let b=g[p];if(typeof b=="number"&&isFinite(b)){if(b<=0||isNaN(b)){let _={instancePath:e+"/tracking/size/"+p,schemaPath:"#/properties/tracking/properties/size/items/exclusiveMinimum",keyword:"exclusiveMinimum",params:{comparison:">",limit:0},message:"must be > 0"};i===null?i=[_]:i.push(_),r++}}else{let _={instancePath:e+"/tracking/size/"+p,schemaPath:"#/properties/tracking/properties/size/items/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[_]:i.push(_),r++}}}else{let h={instancePath:e+"/tracking/size",schemaPath:"#/properties/tracking/properties/size/type",keyword:"type",params:{type:"array"},message:"must be array"};i===null?i=[h]:i.push(h),r++}}if(y.settling!==void 0&&N.call(y,"settling")){let g=y.settling;if(typeof g=="number"&&isFinite(g)){if(g>50||isNaN(g)){let h={instancePath:e+"/tracking/settling",schemaPath:"#/properties/tracking/properties/settling/maximum",keyword:"maximum",params:{comparison:"<=",limit:50},message:"must be <= 50"};i===null?i=[h]:i.push(h),r++}if(g<0||isNaN(g)){let h={instancePath:e+"/tracking/settling",schemaPath:"#/properties/tracking/properties/settling/minimum",keyword:"minimum",params:{comparison:">=",limit:0},message:"must be >= 0"};i===null?i=[h]:i.push(h),r++}}else{let h={instancePath:e+"/tracking/settling",schemaPath:"#/properties/tracking/properties/settling/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[h]:i.push(h),r++}}if(y.lift!==void 0&&N.call(y,"lift")){let g=y.lift;if(typeof g=="number"&&isFinite(g)){if(g>100||isNaN(g)){let h={instancePath:e+"/tracking/lift",schemaPath:"#/properties/tracking/properties/lift/maximum",keyword:"maximum",params:{comparison:"<=",limit:100},message:"must be <= 100"};i===null?i=[h]:i.push(h),r++}if(g<0||isNaN(g)){let h={instancePath:e+"/tracking/lift",schemaPath:"#/properties/tracking/properties/lift/minimum",keyword:"minimum",params:{comparison:">=",limit:0},message:"must be >= 0"};i===null?i=[h]:i.push(h),r++}}else{let h={instancePath:e+"/tracking/lift",schemaPath:"#/properties/tracking/properties/lift/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[h]:i.push(h),r++}}if(y.entry!==void 0&&N.call(y,"entry")&&typeof y.entry!="string"){let g={instancePath:e+"/tracking/entry",schemaPath:"#/properties/tracking/properties/entry/type",keyword:"type",params:{type:"string"},message:"must be string"};i===null?i=[g]:i.push(g),r++}if(y.returnId!==void 0&&N.call(y,"returnId")&&typeof y.returnId!="string"){let g={instancePath:e+"/tracking/returnId",schemaPath:"#/properties/tracking/properties/returnId/type",keyword:"type",params:{type:"string"},message:"must be string"};i===null?i=[g]:i.push(g),r++}}else{let g={instancePath:e+"/tracking",schemaPath:"#/properties/tracking/type",keyword:"type",params:{type:"object"},message:"must be object"};i===null?i=[g]:i.push(g),r++}}if(o.objects!==void 0&&N.call(o,"objects")){let y=o.objects;if(Array.isArray(y)){if(y.length>350){let h={instancePath:e+"/objects",schemaPath:"#/properties/objects/maxItems",keyword:"maxItems",params:{limit:350},message:"must NOT have more than 350 items"};i===null?i=[h]:i.push(h),r++}if(y.length<0){let h={instancePath:e+"/objects",schemaPath:"#/properties/objects/minItems",keyword:"minItems",params:{limit:0},message:"must NOT have fewer than 0 items"};i===null?i=[h]:i.push(h),r++}let g=y.length;for(let h=0;h<g;h++){let p=y[h],b=r,_=!0,M=r;if(p&&typeof p=="object"&&!Array.isArray(p)){let S;if((p.type===void 0||!N.call(p,"type"))&&(S="type")){let w={};i===null?i=[w]:i.push(w),r++}else if(p.type!==void 0&&N.call(p,"type")&&p.type!=="mesh"){let w={};i===null?i=[w]:i.push(w),r++}}var c=M===r;if(r=b,i!==null&&(b?i.length=b:i=null),c){let S=r;if(p&&typeof p=="object"&&!Array.isArray(p)&&(p.vertices===void 0||!N.call(p,"vertices"))){let F={instancePath:e+"/objects/"+h,schemaPath:"#/$defs/geometry/allOf/0/then/required",keyword:"required",params:{missingProperty:"vertices"},message:"must have required property 'vertices'"};i===null?i=[F]:i.push(F),r++}var c=S===r;_=c}if(!_){let S={instancePath:e+"/objects/"+h,schemaPath:"#/$defs/geometry/allOf/0/if",keyword:"if",params:{failingKeyword:"then"},message:'must match "then" schema'};i===null?i=[S]:i.push(S),r++}let I=r,B=!0,W=r;if(p&&typeof p=="object"&&!Array.isArray(p)){let S;if((p.type===void 0||!N.call(p,"type"))&&(S="type")){let w={};i===null?i=[w]:i.push(w),r++}else if(p.type!==void 0&&N.call(p,"type")&&p.type!=="polygon"){let w={};i===null?i=[w]:i.push(w),r++}}var u=W===r;if(r=I,i!==null&&(I?i.length=I:i=null),u){let S=r;if(p&&typeof p=="object"&&!Array.isArray(p)&&(p.points===void 0||!N.call(p,"points"))){let F={instancePath:e+"/objects/"+h,schemaPath:"#/$defs/geometry/allOf/1/then/required",keyword:"required",params:{missingProperty:"points"},message:"must have required property 'points'"};i===null?i=[F]:i.push(F),r++}var u=S===r;B=u}if(!B){let S={instancePath:e+"/objects/"+h,schemaPath:"#/$defs/geometry/allOf/1/if",keyword:"if",params:{failingKeyword:"then"},message:'must match "then" schema'};i===null?i=[S]:i.push(S),r++}let z=r,L=!0,O=r;if(p&&typeof p=="object"&&!Array.isArray(p)){let S;if((p.nozzle===void 0||!N.call(p,"nozzle"))&&(S="nozzle")){let w={};i===null?i=[w]:i.push(w),r++}}var d=O===r;if(r=z,i!==null&&(z?i.length=z:i=null),d){let S=r,w=r,F=r;if(p&&typeof p=="object"&&!Array.isArray(p)){let j;if((p.spray===void 0||!N.call(p,"spray"))&&(j="spray")){let $={};i===null?i=[$]:i.push($),r++}}var m=F===r;if(m){let j={instancePath:e+"/objects/"+h,schemaPath:"#/$defs/geometry/allOf/2/then/not",keyword:"not",params:{},message:"must NOT be valid"};i===null?i=[j]:i.push(j),r++}else r=w,i!==null&&(w?i.length=w:i=null);if(p&&typeof p=="object"&&!Array.isArray(p)&&p.type!==void 0&&N.call(p,"type")){let j=p.type;if(!(j==="inlet"||j==="pump")){let $={instancePath:e+"/objects/"+h+"/type",schemaPath:"#/$defs/geometry/allOf/2/then/properties/type/enum",keyword:"enum",params:{allowedValues:Fn.allOf[2].then.properties.type.enum},message:"must be equal to one of the allowed values"};i===null?i=[$]:i.push($),r++}}var d=S===r;if(L=d,L){var f={};f.type=!0}}if(!L){let S={instancePath:e+"/objects/"+h,schemaPath:"#/$defs/geometry/allOf/2/if",keyword:"if",params:{failingKeyword:"then"},message:'must match "then" schema'};i===null?i=[S]:i.push(S),r++}f!==!0&&(f=f||{},f.type=!0);let Y=r,te=!0,se=r;if(p&&typeof p=="object"&&!Array.isArray(p)){let S;if((p.spray===void 0||!N.call(p,"spray"))&&(S="spray")){let w={};i===null?i=[w]:i.push(w),r++}}var x=se===r;if(r=Y,i!==null&&(Y?i.length=Y:i=null),x){let S=r;if(p&&typeof p=="object"&&!Array.isArray(p)&&p.type!==void 0&&N.call(p,"type")&&p.type!=="inlet"){let F={instancePath:e+"/objects/"+h+"/type",schemaPath:"#/$defs/geometry/allOf/3/then/properties/type/const",keyword:"const",params:{allowedValue:"inlet"},message:"must be equal to constant"};i===null?i=[F]:i.push(F),r++}var x=S===r;if(te=x,te){var v={};v.type=!0}}if(!te){let S={instancePath:e+"/objects/"+h,schemaPath:"#/$defs/geometry/allOf/3/if",keyword:"if",params:{failingKeyword:"then"},message:'must match "then" schema'};i===null?i=[S]:i.push(S),r++}f!==!0&&v!==void 0&&(v===!0?f=!0:(f=f||{},Object.assign(f,v)));let ce=r,Q=!0,oe=r;if(p&&typeof p=="object"&&!Array.isArray(p)){let S;if((p.skimmer===void 0||!N.call(p,"skimmer"))&&(S="skimmer")){let w={};i===null?i=[w]:i.push(w),r++}}var A=oe===r;if(r=ce,i!==null&&(ce?i.length=ce:i=null),A){let S=r;if(p&&typeof p=="object"&&!Array.isArray(p)&&p.type!==void 0&&N.call(p,"type")&&p.type!=="outlet"){let F={instancePath:e+"/objects/"+h+"/type",schemaPath:"#/$defs/geometry/allOf/4/then/properties/type/const",keyword:"const",params:{allowedValue:"outlet"},message:"must be equal to constant"};i===null?i=[F]:i.push(F),r++}var A=S===r;if(Q=A,Q){var P={};P.type=!0}}if(!Q){let S={instancePath:e+"/objects/"+h,schemaPath:"#/$defs/geometry/allOf/4/if",keyword:"if",params:{failingKeyword:"then"},message:'must match "then" schema'};i===null?i=[S]:i.push(S),r++}if(f!==!0&&P!==void 0&&(P===!0?f=!0:(f=f||{},Object.assign(f,P))),p&&typeof p=="object"&&!Array.isArray(p)){if(p.type===void 0||!N.call(p,"type")){let S={instancePath:e+"/objects/"+h,schemaPath:"#/$defs/geometry/required",keyword:"required",params:{missingProperty:"type"},message:"must have required property 'type'"};i===null?i=[S]:i.push(S),r++}if(f!==!0&&(f=f||{},f.name=!0,f.disabled=!0,f.hidden=!0,f.id=!0,f.type=!0,f.role=!0,f.position=!0,f.size=!0,f.rotation=!0,f.networkOnly=!0,f.material=!0,f.axis=!0,f.resistance=!0,f.clogging=!0,f.capturePct=!0,f.flow=!0,f.diameter=!0,f.inner=!0,f.color=!0,f.opacity=!0,f.drag=!0,f.skimmer=!0,f.nozzleMesh=!0,f.nozzle=!0,f.spray=!0,f.points=!0,f.vertices=!0),p.name!==void 0&&N.call(p,"name")&&typeof p.name!="string"){let S={instancePath:e+"/objects/"+h+"/name",schemaPath:"#/$defs/geometry/properties/name/type",keyword:"type",params:{type:"string"},message:"must be string"};i===null?i=[S]:i.push(S),r++}if(p.disabled!==void 0&&N.call(p,"disabled")&&typeof p.disabled!="boolean"){let S={instancePath:e+"/objects/"+h+"/disabled",schemaPath:"#/$defs/geometry/properties/disabled/type",keyword:"type",params:{type:"boolean"},message:"must be boolean"};i===null?i=[S]:i.push(S),r++}if(p.hidden!==void 0&&N.call(p,"hidden")&&typeof p.hidden!="boolean"){let S={instancePath:e+"/objects/"+h+"/hidden",schemaPath:"#/$defs/geometry/properties/hidden/type",keyword:"type",params:{type:"boolean"},message:"must be boolean"};i===null?i=[S]:i.push(S),r++}if(p.id!==void 0&&N.call(p,"id")){let S=p.id;if(typeof S=="string"){if(!ht.test(S)){let w={instancePath:e+"/objects/"+h+"/id",schemaPath:"#/$defs/geometry/properties/id/pattern",keyword:"pattern",params:{pattern:"^[a-zA-Z0-9_.-]{1,64}$"},message:'must match pattern "^[a-zA-Z0-9_.-]{1,64}$"'};i===null?i=[w]:i.push(w),r++}}else{let w={instancePath:e+"/objects/"+h+"/id",schemaPath:"#/$defs/geometry/properties/id/type",keyword:"type",params:{type:"string"},message:"must be string"};i===null?i=[w]:i.push(w),r++}}if(p.type!==void 0&&N.call(p,"type")){let S=p.type;if(!(S==="media"||S==="inlet"||S==="outlet"||S==="pump"||S==="box"||S==="cylinder"||S==="cone"||S==="sphere"||S==="rock"||S==="plant"||S==="polygon"||S==="pipe"||S==="mesh"||S==="probe")){let w={instancePath:e+"/objects/"+h+"/type",schemaPath:"#/$defs/geometry/properties/type/enum",keyword:"enum",params:{allowedValues:Fn.properties.type.enum},message:"must be equal to one of the allowed values"};i===null?i=[w]:i.push(w),r++}}if(p.role!==void 0&&N.call(p,"role")){let S=p.role;if(!(S==="solid"||S==="void"||S==="water"||S==="reference")){let w={instancePath:e+"/objects/"+h+"/role",schemaPath:"#/$defs/geometry/properties/role/enum",keyword:"enum",params:{allowedValues:Fn.properties.role.enum},message:"must be equal to one of the allowed values"};i===null?i=[w]:i.push(w),r++}}if(p.position!==void 0&&N.call(p,"position")){let S=p.position;if(Array.isArray(S)){if(S.length>3){let F={instancePath:e+"/objects/"+h+"/position",schemaPath:"#/$defs/geometry/properties/position/maxItems",keyword:"maxItems",params:{limit:3},message:"must NOT have more than 3 items"};i===null?i=[F]:i.push(F),r++}if(S.length<3){let F={instancePath:e+"/objects/"+h+"/position",schemaPath:"#/$defs/geometry/properties/position/minItems",keyword:"minItems",params:{limit:3},message:"must NOT have fewer than 3 items"};i===null?i=[F]:i.push(F),r++}let w=S.length;for(let F=0;F<w;F++){let G=S[F];if(!(typeof G=="number"&&isFinite(G))){let j={instancePath:e+"/objects/"+h+"/position/"+F,schemaPath:"#/$defs/geometry/properties/position/items/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[j]:i.push(j),r++}}}else{let w={instancePath:e+"/objects/"+h+"/position",schemaPath:"#/$defs/geometry/properties/position/type",keyword:"type",params:{type:"array"},message:"must be array"};i===null?i=[w]:i.push(w),r++}}if(p.size!==void 0&&N.call(p,"size")){let S=p.size;if(Array.isArray(S)){if(S.length>3){let F={instancePath:e+"/objects/"+h+"/size",schemaPath:"#/$defs/geometry/properties/size/maxItems",keyword:"maxItems",params:{limit:3},message:"must NOT have more than 3 items"};i===null?i=[F]:i.push(F),r++}if(S.length<3){let F={instancePath:e+"/objects/"+h+"/size",schemaPath:"#/$defs/geometry/properties/size/minItems",keyword:"minItems",params:{limit:3},message:"must NOT have fewer than 3 items"};i===null?i=[F]:i.push(F),r++}let w=S.length;for(let F=0;F<w;F++){let G=S[F];if(typeof G=="number"&&isFinite(G)){if(G>1e5||isNaN(G)){let j={instancePath:e+"/objects/"+h+"/size/"+F,schemaPath:"#/$defs/geometry/properties/size/items/maximum",keyword:"maximum",params:{comparison:"<=",limit:1e5},message:"must be <= 100000"};i===null?i=[j]:i.push(j),r++}if(G<1e-4||isNaN(G)){let j={instancePath:e+"/objects/"+h+"/size/"+F,schemaPath:"#/$defs/geometry/properties/size/items/minimum",keyword:"minimum",params:{comparison:">=",limit:1e-4},message:"must be >= 0.0001"};i===null?i=[j]:i.push(j),r++}}else{let j={instancePath:e+"/objects/"+h+"/size/"+F,schemaPath:"#/$defs/geometry/properties/size/items/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[j]:i.push(j),r++}}}else{let w={instancePath:e+"/objects/"+h+"/size",schemaPath:"#/$defs/geometry/properties/size/type",keyword:"type",params:{type:"array"},message:"must be array"};i===null?i=[w]:i.push(w),r++}}if(p.rotation!==void 0&&N.call(p,"rotation")){let S=p.rotation;if(Array.isArray(S)){if(S.length>3){let F={instancePath:e+"/objects/"+h+"/rotation",schemaPath:"#/$defs/geometry/properties/rotation/maxItems",keyword:"maxItems",params:{limit:3},message:"must NOT have more than 3 items"};i===null?i=[F]:i.push(F),r++}if(S.length<3){let F={instancePath:e+"/objects/"+h+"/rotation",schemaPath:"#/$defs/geometry/properties/rotation/minItems",keyword:"minItems",params:{limit:3},message:"must NOT have fewer than 3 items"};i===null?i=[F]:i.push(F),r++}let w=S.length;for(let F=0;F<w;F++){let G=S[F];if(!(typeof G=="number"&&isFinite(G))){let j={instancePath:e+"/objects/"+h+"/rotation/"+F,schemaPath:"#/$defs/geometry/properties/rotation/items/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[j]:i.push(j),r++}}}else{let w={instancePath:e+"/objects/"+h+"/rotation",schemaPath:"#/$defs/geometry/properties/rotation/type",keyword:"type",params:{type:"array"},message:"must be array"};i===null?i=[w]:i.push(w),r++}}if(p.networkOnly!==void 0&&N.call(p,"networkOnly")&&typeof p.networkOnly!="boolean"){let S={instancePath:e+"/objects/"+h+"/networkOnly",schemaPath:"#/$defs/geometry/properties/networkOnly/type",keyword:"type",params:{type:"boolean"},message:"must be boolean"};i===null?i=[S]:i.push(S),r++}if(p.material!==void 0&&N.call(p,"material")){let S=p.material;if(!(S==="floss"||S==="sponge"||S==="rings"||S==="custom")){let w={instancePath:e+"/objects/"+h+"/material",schemaPath:"#/$defs/geometry/properties/material/enum",keyword:"enum",params:{allowedValues:Fn.properties.material.enum},message:"must be equal to one of the allowed values"};i===null?i=[w]:i.push(w),r++}}if(p.axis!==void 0&&N.call(p,"axis")){let S=p.axis;if(!(S==="x"||S==="y"||S==="z")){let w={instancePath:e+"/objects/"+h+"/axis",schemaPath:"#/$defs/geometry/properties/axis/enum",keyword:"enum",params:{allowedValues:Fn.properties.axis.enum},message:"must be equal to one of the allowed values"};i===null?i=[w]:i.push(w),r++}}if(p.resistance!==void 0&&N.call(p,"resistance")){let S=p.resistance;if(typeof S=="number"&&isFinite(S)){if(S>500||isNaN(S)){let w={instancePath:e+"/objects/"+h+"/resistance",schemaPath:"#/$defs/geometry/properties/resistance/maximum",keyword:"maximum",params:{comparison:"<=",limit:500},message:"must be <= 500"};i===null?i=[w]:i.push(w),r++}if(S<0||isNaN(S)){let w={instancePath:e+"/objects/"+h+"/resistance",schemaPath:"#/$defs/geometry/properties/resistance/minimum",keyword:"minimum",params:{comparison:">=",limit:0},message:"must be >= 0"};i===null?i=[w]:i.push(w),r++}}else{let w={instancePath:e+"/objects/"+h+"/resistance",schemaPath:"#/$defs/geometry/properties/resistance/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[w]:i.push(w),r++}}if(p.clogging!==void 0&&N.call(p,"clogging")){let S=p.clogging;if(typeof S=="number"&&isFinite(S)){if(S>100||isNaN(S)){let w={instancePath:e+"/objects/"+h+"/clogging",schemaPath:"#/$defs/geometry/properties/clogging/maximum",keyword:"maximum",params:{comparison:"<=",limit:100},message:"must be <= 100"};i===null?i=[w]:i.push(w),r++}if(S<0||isNaN(S)){let w={instancePath:e+"/objects/"+h+"/clogging",schemaPath:"#/$defs/geometry/properties/clogging/minimum",keyword:"minimum",params:{comparison:">=",limit:0},message:"must be >= 0"};i===null?i=[w]:i.push(w),r++}}else{let w={instancePath:e+"/objects/"+h+"/clogging",schemaPath:"#/$defs/geometry/properties/clogging/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[w]:i.push(w),r++}}if(p.capturePct!==void 0&&N.call(p,"capturePct")){let S=p.capturePct;if(typeof S=="number"&&isFinite(S)){if(S>100||isNaN(S)){let w={instancePath:e+"/objects/"+h+"/capturePct",schemaPath:"#/$defs/geometry/properties/capturePct/maximum",keyword:"maximum",params:{comparison:"<=",limit:100},message:"must be <= 100"};i===null?i=[w]:i.push(w),r++}if(S<0||isNaN(S)){let w={instancePath:e+"/objects/"+h+"/capturePct",schemaPath:"#/$defs/geometry/properties/capturePct/minimum",keyword:"minimum",params:{comparison:">=",limit:0},message:"must be >= 0"};i===null?i=[w]:i.push(w),r++}}else{let w={instancePath:e+"/objects/"+h+"/capturePct",schemaPath:"#/$defs/geometry/properties/capturePct/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[w]:i.push(w),r++}}if(p.flow!==void 0&&N.call(p,"flow")){let S=p.flow;if(typeof S=="number"&&isFinite(S)){if(S>1e8||isNaN(S)){let w={instancePath:e+"/objects/"+h+"/flow",schemaPath:"#/$defs/geometry/properties/flow/maximum",keyword:"maximum",params:{comparison:"<=",limit:1e8},message:"must be <= 100000000"};i===null?i=[w]:i.push(w),r++}if(S<0||isNaN(S)){let w={instancePath:e+"/objects/"+h+"/flow",schemaPath:"#/$defs/geometry/properties/flow/minimum",keyword:"minimum",params:{comparison:">=",limit:0},message:"must be >= 0"};i===null?i=[w]:i.push(w),r++}}else{let w={instancePath:e+"/objects/"+h+"/flow",schemaPath:"#/$defs/geometry/properties/flow/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[w]:i.push(w),r++}}if(p.diameter!==void 0&&N.call(p,"diameter")){let S=p.diameter;if(typeof S=="number"&&isFinite(S)){if(S>1e4||isNaN(S)){let w={instancePath:e+"/objects/"+h+"/diameter",schemaPath:"#/$defs/geometry/properties/diameter/maximum",keyword:"maximum",params:{comparison:"<=",limit:1e4},message:"must be <= 10000"};i===null?i=[w]:i.push(w),r++}if(S<1e-4||isNaN(S)){let w={instancePath:e+"/objects/"+h+"/diameter",schemaPath:"#/$defs/geometry/properties/diameter/minimum",keyword:"minimum",params:{comparison:">=",limit:1e-4},message:"must be >= 0.0001"};i===null?i=[w]:i.push(w),r++}}else{let w={instancePath:e+"/objects/"+h+"/diameter",schemaPath:"#/$defs/geometry/properties/diameter/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[w]:i.push(w),r++}}if(p.inner!==void 0&&N.call(p,"inner")){let S=p.inner;if(typeof S=="number"&&isFinite(S)){if(S>.99||isNaN(S)){let w={instancePath:e+"/objects/"+h+"/inner",schemaPath:"#/$defs/geometry/properties/inner/maximum",keyword:"maximum",params:{comparison:"<=",limit:.99},message:"must be <= 0.99"};i===null?i=[w]:i.push(w),r++}if(S<.01||isNaN(S)){let w={instancePath:e+"/objects/"+h+"/inner",schemaPath:"#/$defs/geometry/properties/inner/minimum",keyword:"minimum",params:{comparison:">=",limit:.01},message:"must be >= 0.01"};i===null?i=[w]:i.push(w),r++}}else{let w={instancePath:e+"/objects/"+h+"/inner",schemaPath:"#/$defs/geometry/properties/inner/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[w]:i.push(w),r++}}if(p.color!==void 0&&N.call(p,"color")){let S=p.color;if(typeof S=="string"){if(!Eh.test(S)){let w={instancePath:e+"/objects/"+h+"/color",schemaPath:"#/$defs/geometry/properties/color/pattern",keyword:"pattern",params:{pattern:"^#[0-9a-fA-F]{6}$"},message:'must match pattern "^#[0-9a-fA-F]{6}$"'};i===null?i=[w]:i.push(w),r++}}else{let w={instancePath:e+"/objects/"+h+"/color",schemaPath:"#/$defs/geometry/properties/color/type",keyword:"type",params:{type:"string"},message:"must be string"};i===null?i=[w]:i.push(w),r++}}if(p.opacity!==void 0&&N.call(p,"opacity")){let S=p.opacity;if(typeof S=="number"&&isFinite(S)){if(S>1||isNaN(S)){let w={instancePath:e+"/objects/"+h+"/opacity",schemaPath:"#/$defs/geometry/properties/opacity/maximum",keyword:"maximum",params:{comparison:"<=",limit:1},message:"must be <= 1"};i===null?i=[w]:i.push(w),r++}if(S<0||isNaN(S)){let w={instancePath:e+"/objects/"+h+"/opacity",schemaPath:"#/$defs/geometry/properties/opacity/minimum",keyword:"minimum",params:{comparison:">=",limit:0},message:"must be >= 0"};i===null?i=[w]:i.push(w),r++}}else{let w={instancePath:e+"/objects/"+h+"/opacity",schemaPath:"#/$defs/geometry/properties/opacity/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[w]:i.push(w),r++}}if(p.drag!==void 0&&N.call(p,"drag")){let S=p.drag;if(typeof S=="number"&&isFinite(S)){if(S>100||isNaN(S)){let w={instancePath:e+"/objects/"+h+"/drag",schemaPath:"#/$defs/geometry/properties/drag/maximum",keyword:"maximum",params:{comparison:"<=",limit:100},message:"must be <= 100"};i===null?i=[w]:i.push(w),r++}if(S<0||isNaN(S)){let w={instancePath:e+"/objects/"+h+"/drag",schemaPath:"#/$defs/geometry/properties/drag/minimum",keyword:"minimum",params:{comparison:">=",limit:0},message:"must be >= 0"};i===null?i=[w]:i.push(w),r++}}else{let w={instancePath:e+"/objects/"+h+"/drag",schemaPath:"#/$defs/geometry/properties/drag/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[w]:i.push(w),r++}}if(p.skimmer!==void 0&&N.call(p,"skimmer")){let S=p.skimmer;if(typeof S=="number"&&isFinite(S)){if(S>100||isNaN(S)){let w={instancePath:e+"/objects/"+h+"/skimmer",schemaPath:"#/$defs/geometry/properties/skimmer/maximum",keyword:"maximum",params:{comparison:"<=",limit:100},message:"must be <= 100"};i===null?i=[w]:i.push(w),r++}if(S<0||isNaN(S)){let w={instancePath:e+"/objects/"+h+"/skimmer",schemaPath:"#/$defs/geometry/properties/skimmer/minimum",keyword:"minimum",params:{comparison:">=",limit:0},message:"must be >= 0"};i===null?i=[w]:i.push(w),r++}}else{let w={instancePath:e+"/objects/"+h+"/skimmer",schemaPath:"#/$defs/geometry/properties/skimmer/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[w]:i.push(w),r++}}if(p.nozzleMesh!==void 0&&N.call(p,"nozzleMesh")){let S=p.nozzleMesh;if(S&&typeof S=="object"&&!Array.isArray(S)){if(S.width===void 0||!N.call(S,"width")){let w={instancePath:e+"/objects/"+h+"/nozzleMesh",schemaPath:"#/$defs/geometry/properties/nozzleMesh/required",keyword:"required",params:{missingProperty:"width"},message:"must have required property 'width'"};i===null?i=[w]:i.push(w),r++}if(S.height===void 0||!N.call(S,"height")){let w={instancePath:e+"/objects/"+h+"/nozzleMesh",schemaPath:"#/$defs/geometry/properties/nozzleMesh/required",keyword:"required",params:{missingProperty:"height"},message:"must have required property 'height'"};i===null?i=[w]:i.push(w),r++}if(S.vertices===void 0||!N.call(S,"vertices")){let w={instancePath:e+"/objects/"+h+"/nozzleMesh",schemaPath:"#/$defs/geometry/properties/nozzleMesh/required",keyword:"required",params:{missingProperty:"vertices"},message:"must have required property 'vertices'"};i===null?i=[w]:i.push(w),r++}if(S.width!==void 0&&N.call(S,"width")){let w=S.width;if(typeof w=="number"&&isFinite(w)){if(w>1e3||isNaN(w)){let F={instancePath:e+"/objects/"+h+"/nozzleMesh/width",schemaPath:"#/$defs/geometry/properties/nozzleMesh/properties/width/maximum",keyword:"maximum",params:{comparison:"<=",limit:1e3},message:"must be <= 1000"};i===null?i=[F]:i.push(F),r++}if(w<.01||isNaN(w)){let F={instancePath:e+"/objects/"+h+"/nozzleMesh/width",schemaPath:"#/$defs/geometry/properties/nozzleMesh/properties/width/minimum",keyword:"minimum",params:{comparison:">=",limit:.01},message:"must be >= 0.01"};i===null?i=[F]:i.push(F),r++}}else{let F={instancePath:e+"/objects/"+h+"/nozzleMesh/width",schemaPath:"#/$defs/geometry/properties/nozzleMesh/properties/width/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[F]:i.push(F),r++}}if(S.height!==void 0&&N.call(S,"height")){let w=S.height;if(typeof w=="number"&&isFinite(w)){if(w>1e3||isNaN(w)){let F={instancePath:e+"/objects/"+h+"/nozzleMesh/height",schemaPath:"#/$defs/geometry/properties/nozzleMesh/properties/height/maximum",keyword:"maximum",params:{comparison:"<=",limit:1e3},message:"must be <= 1000"};i===null?i=[F]:i.push(F),r++}if(w<.01||isNaN(w)){let F={instancePath:e+"/objects/"+h+"/nozzleMesh/height",schemaPath:"#/$defs/geometry/properties/nozzleMesh/properties/height/minimum",keyword:"minimum",params:{comparison:">=",limit:.01},message:"must be >= 0.01"};i===null?i=[F]:i.push(F),r++}}else{let F={instancePath:e+"/objects/"+h+"/nozzleMesh/height",schemaPath:"#/$defs/geometry/properties/nozzleMesh/properties/height/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[F]:i.push(F),r++}}if(S.vertices!==void 0&&N.call(S,"vertices")){let w=S.vertices;if(Array.isArray(w)){if(w.length>27e5){let G={instancePath:e+"/objects/"+h+"/nozzleMesh/vertices",schemaPath:"#/$defs/geometry/properties/nozzleMesh/properties/vertices/maxItems",keyword:"maxItems",params:{limit:27e5},message:"must NOT have more than 2700000 items"};i===null?i=[G]:i.push(G),r++}if(w.length<9){let G={instancePath:e+"/objects/"+h+"/nozzleMesh/vertices",schemaPath:"#/$defs/geometry/properties/nozzleMesh/properties/vertices/minItems",keyword:"minItems",params:{limit:9},message:"must NOT have fewer than 9 items"};i===null?i=[G]:i.push(G),r++}let F=w.length;for(let G=0;G<F;G++){let j=w[G];if(!(typeof j=="number"&&isFinite(j))){let $={instancePath:e+"/objects/"+h+"/nozzleMesh/vertices/"+G,schemaPath:"#/$defs/geometry/properties/nozzleMesh/properties/vertices/items/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[$]:i.push($),r++}}}else{let F={instancePath:e+"/objects/"+h+"/nozzleMesh/vertices",schemaPath:"#/$defs/geometry/properties/nozzleMesh/properties/vertices/type",keyword:"type",params:{type:"array"},message:"must be array"};i===null?i=[F]:i.push(F),r++}}}else{let w={instancePath:e+"/objects/"+h+"/nozzleMesh",schemaPath:"#/$defs/geometry/properties/nozzleMesh/type",keyword:"type",params:{type:"object"},message:"must be object"};i===null?i=[w]:i.push(w),r++}}if(p.nozzle!==void 0&&N.call(p,"nozzle")){let S=p.nozzle,w=r,F=!1,G=null,j=r;if(S&&typeof S=="object"&&!Array.isArray(S)){if(S.kind===void 0||!N.call(S,"kind")){let H={instancePath:e+"/objects/"+h+"/nozzle",schemaPath:"#/$defs/geometry/properties/nozzle/oneOf/0/required",keyword:"required",params:{missingProperty:"kind"},message:"must have required property 'kind'"};i===null?i=[H]:i.push(H),r++}if(S.width===void 0||!N.call(S,"width")){let H={instancePath:e+"/objects/"+h+"/nozzle",schemaPath:"#/$defs/geometry/properties/nozzle/oneOf/0/required",keyword:"required",params:{missingProperty:"width"},message:"must have required property 'width'"};i===null?i=[H]:i.push(H),r++}if(S.height===void 0||!N.call(S,"height")){let H={instancePath:e+"/objects/"+h+"/nozzle",schemaPath:"#/$defs/geometry/properties/nozzle/oneOf/0/required",keyword:"required",params:{missingProperty:"height"},message:"must have required property 'height'"};i===null?i=[H]:i.push(H),r++}if(S.spread===void 0||!N.call(S,"spread")){let H={instancePath:e+"/objects/"+h+"/nozzle",schemaPath:"#/$defs/geometry/properties/nozzle/oneOf/0/required",keyword:"required",params:{missingProperty:"spread"},message:"must have required property 'spread'"};i===null?i=[H]:i.push(H),r++}if(S.kind!==void 0&&N.call(S,"kind")&&S.kind!=="duckbill"){let H={instancePath:e+"/objects/"+h+"/nozzle/kind",schemaPath:"#/$defs/geometry/properties/nozzle/oneOf/0/properties/kind/const",keyword:"const",params:{allowedValue:"duckbill"},message:"must be equal to constant"};i===null?i=[H]:i.push(H),r++}if(S.width!==void 0&&N.call(S,"width")){let H=S.width;if(typeof H=="number"&&isFinite(H)){if(H>1e3||isNaN(H)){let V={instancePath:e+"/objects/"+h+"/nozzle/width",schemaPath:"#/$defs/geometry/properties/nozzle/oneOf/0/properties/width/maximum",keyword:"maximum",params:{comparison:"<=",limit:1e3},message:"must be <= 1000"};i===null?i=[V]:i.push(V),r++}if(H<.01||isNaN(H)){let V={instancePath:e+"/objects/"+h+"/nozzle/width",schemaPath:"#/$defs/geometry/properties/nozzle/oneOf/0/properties/width/minimum",keyword:"minimum",params:{comparison:">=",limit:.01},message:"must be >= 0.01"};i===null?i=[V]:i.push(V),r++}}else{let V={instancePath:e+"/objects/"+h+"/nozzle/width",schemaPath:"#/$defs/geometry/properties/nozzle/oneOf/0/properties/width/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[V]:i.push(V),r++}}if(S.height!==void 0&&N.call(S,"height")){let H=S.height;if(typeof H=="number"&&isFinite(H)){if(H>1e3||isNaN(H)){let V={instancePath:e+"/objects/"+h+"/nozzle/height",schemaPath:"#/$defs/geometry/properties/nozzle/oneOf/0/properties/height/maximum",keyword:"maximum",params:{comparison:"<=",limit:1e3},message:"must be <= 1000"};i===null?i=[V]:i.push(V),r++}if(H<.01||isNaN(H)){let V={instancePath:e+"/objects/"+h+"/nozzle/height",schemaPath:"#/$defs/geometry/properties/nozzle/oneOf/0/properties/height/minimum",keyword:"minimum",params:{comparison:">=",limit:.01},message:"must be >= 0.01"};i===null?i=[V]:i.push(V),r++}}else{let V={instancePath:e+"/objects/"+h+"/nozzle/height",schemaPath:"#/$defs/geometry/properties/nozzle/oneOf/0/properties/height/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[V]:i.push(V),r++}}if(S.spread!==void 0&&N.call(S,"spread")){let H=S.spread;if(typeof H=="number"&&isFinite(H)){if(H>140||isNaN(H)){let V={instancePath:e+"/objects/"+h+"/nozzle/spread",schemaPath:"#/$defs/geometry/properties/nozzle/oneOf/0/properties/spread/maximum",keyword:"maximum",params:{comparison:"<=",limit:140},message:"must be <= 140"};i===null?i=[V]:i.push(V),r++}if(H<0||isNaN(H)){let V={instancePath:e+"/objects/"+h+"/nozzle/spread",schemaPath:"#/$defs/geometry/properties/nozzle/oneOf/0/properties/spread/minimum",keyword:"minimum",params:{comparison:">=",limit:0},message:"must be >= 0"};i===null?i=[V]:i.push(V),r++}}else{let V={instancePath:e+"/objects/"+h+"/nozzle/spread",schemaPath:"#/$defs/geometry/properties/nozzle/oneOf/0/properties/spread/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[V]:i.push(V),r++}}}else{let H={instancePath:e+"/objects/"+h+"/nozzle",schemaPath:"#/$defs/geometry/properties/nozzle/oneOf/0/type",keyword:"type",params:{type:"object"},message:"must be object"};i===null?i=[H]:i.push(H),r++}var R=j===r;if(R){F=!0,G=0;var C={};C.kind=!0,C.width=!0,C.height=!0,C.spread=!0}let $=r;if(S&&typeof S=="object"&&!Array.isArray(S)){if(S.kind===void 0||!N.call(S,"kind")){let H={instancePath:e+"/objects/"+h+"/nozzle",schemaPath:"#/$defs/geometry/properties/nozzle/oneOf/1/required",keyword:"required",params:{missingProperty:"kind"},message:"must have required property 'kind'"};i===null?i=[H]:i.push(H),r++}if(S.spread===void 0||!N.call(S,"spread")){let H={instancePath:e+"/objects/"+h+"/nozzle",schemaPath:"#/$defs/geometry/properties/nozzle/oneOf/1/required",keyword:"required",params:{missingProperty:"spread"},message:"must have required property 'spread'"};i===null?i=[H]:i.push(H),r++}if(S.kind!==void 0&&N.call(S,"kind")&&S.kind!=="diffuser"){let H={instancePath:e+"/objects/"+h+"/nozzle/kind",schemaPath:"#/$defs/geometry/properties/nozzle/oneOf/1/properties/kind/const",keyword:"const",params:{allowedValue:"diffuser"},message:"must be equal to constant"};i===null?i=[H]:i.push(H),r++}if(S.spread!==void 0&&N.call(S,"spread")){let H=S.spread;if(typeof H=="number"&&isFinite(H)){if(H>140||isNaN(H)){let V={instancePath:e+"/objects/"+h+"/nozzle/spread",schemaPath:"#/$defs/geometry/properties/nozzle/oneOf/1/properties/spread/maximum",keyword:"maximum",params:{comparison:"<=",limit:140},message:"must be <= 140"};i===null?i=[V]:i.push(V),r++}if(H<0||isNaN(H)){let V={instancePath:e+"/objects/"+h+"/nozzle/spread",schemaPath:"#/$defs/geometry/properties/nozzle/oneOf/1/properties/spread/minimum",keyword:"minimum",params:{comparison:">=",limit:0},message:"must be >= 0"};i===null?i=[V]:i.push(V),r++}}else{let V={instancePath:e+"/objects/"+h+"/nozzle/spread",schemaPath:"#/$defs/geometry/properties/nozzle/oneOf/1/properties/spread/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[V]:i.push(V),r++}}}else{let H={instancePath:e+"/objects/"+h+"/nozzle",schemaPath:"#/$defs/geometry/properties/nozzle/oneOf/1/type",keyword:"type",params:{type:"object"},message:"must be object"};i===null?i=[H]:i.push(H),r++}var R=$===r;if(R&&F)F=!1,G=[G,1];else{R&&(F=!0,G=1,C!==!0&&(C=C||{},C.kind=!0,C.spread=!0));let H=r;if(S&&typeof S=="object"&&!Array.isArray(S)){if(S.kind===void 0||!N.call(S,"kind")){let q={instancePath:e+"/objects/"+h+"/nozzle",schemaPath:"#/$defs/geometry/properties/nozzle/oneOf/2/required",keyword:"required",params:{missingProperty:"kind"},message:"must have required property 'kind'"};i===null?i=[q]:i.push(q),r++}if(S.angle===void 0||!N.call(S,"angle")){let q={instancePath:e+"/objects/"+h+"/nozzle",schemaPath:"#/$defs/geometry/properties/nozzle/oneOf/2/required",keyword:"required",params:{missingProperty:"angle"},message:"must have required property 'angle'"};i===null?i=[q]:i.push(q),r++}if(S.kind!==void 0&&N.call(S,"kind")&&S.kind!=="swirl"){let q={instancePath:e+"/objects/"+h+"/nozzle/kind",schemaPath:"#/$defs/geometry/properties/nozzle/oneOf/2/properties/kind/const",keyword:"const",params:{allowedValue:"swirl"},message:"must be equal to constant"};i===null?i=[q]:i.push(q),r++}if(S.angle!==void 0&&N.call(S,"angle")){let q=S.angle;if(typeof q=="number"&&isFinite(q)){if(q>70||isNaN(q)){let Z={instancePath:e+"/objects/"+h+"/nozzle/angle",schemaPath:"#/$defs/geometry/properties/nozzle/oneOf/2/properties/angle/maximum",keyword:"maximum",params:{comparison:"<=",limit:70},message:"must be <= 70"};i===null?i=[Z]:i.push(Z),r++}if(q<-70||isNaN(q)){let Z={instancePath:e+"/objects/"+h+"/nozzle/angle",schemaPath:"#/$defs/geometry/properties/nozzle/oneOf/2/properties/angle/minimum",keyword:"minimum",params:{comparison:">=",limit:-70},message:"must be >= -70"};i===null?i=[Z]:i.push(Z),r++}}else{let Z={instancePath:e+"/objects/"+h+"/nozzle/angle",schemaPath:"#/$defs/geometry/properties/nozzle/oneOf/2/properties/angle/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[Z]:i.push(Z),r++}}}else{let q={instancePath:e+"/objects/"+h+"/nozzle",schemaPath:"#/$defs/geometry/properties/nozzle/oneOf/2/type",keyword:"type",params:{type:"object"},message:"must be object"};i===null?i=[q]:i.push(q),r++}var R=H===r;R&&F?(F=!1,G=[G,2]):R&&(F=!0,G=2,C!==!0&&(C=C||{},C.kind=!0,C.angle=!0))}if(F)r=w,i!==null&&(w?i.length=w:i=null);else{let H={instancePath:e+"/objects/"+h+"/nozzle",schemaPath:"#/$defs/geometry/properties/nozzle/oneOf",keyword:"oneOf",params:{passingSchemas:G},message:"must match exactly one schema in oneOf"};i===null?i=[H]:i.push(H),r++}}if(p.spray!==void 0&&N.call(p,"spray")){let S=p.spray;if(S&&typeof S=="object"&&!Array.isArray(S)){if(S.holes===void 0||!N.call(S,"holes")){let w={instancePath:e+"/objects/"+h+"/spray",schemaPath:"#/$defs/geometry/properties/spray/required",keyword:"required",params:{missingProperty:"holes"},message:"must have required property 'holes'"};i===null?i=[w]:i.push(w),r++}if(S.length===void 0||!N.call(S,"length")){let w={instancePath:e+"/objects/"+h+"/spray",schemaPath:"#/$defs/geometry/properties/spray/required",keyword:"required",params:{missingProperty:"length"},message:"must have required property 'length'"};i===null?i=[w]:i.push(w),r++}if(S.holes!==void 0&&N.call(S,"holes")){let w=S.holes;if(!(typeof w=="number"&&!(w%1)&&!isNaN(w)&&isFinite(w))){let F={instancePath:e+"/objects/"+h+"/spray/holes",schemaPath:"#/$defs/geometry/properties/spray/properties/holes/type",keyword:"type",params:{type:"integer"},message:"must be integer"};i===null?i=[F]:i.push(F),r++}if(typeof w=="number"&&isFinite(w)){if(w>60||isNaN(w)){let F={instancePath:e+"/objects/"+h+"/spray/holes",schemaPath:"#/$defs/geometry/properties/spray/properties/holes/maximum",keyword:"maximum",params:{comparison:"<=",limit:60},message:"must be <= 60"};i===null?i=[F]:i.push(F),r++}if(w<2||isNaN(w)){let F={instancePath:e+"/objects/"+h+"/spray/holes",schemaPath:"#/$defs/geometry/properties/spray/properties/holes/minimum",keyword:"minimum",params:{comparison:">=",limit:2},message:"must be >= 2"};i===null?i=[F]:i.push(F),r++}}}if(S.length!==void 0&&N.call(S,"length")){let w=S.length;if(typeof w=="number"&&isFinite(w)){if(w>1e4||isNaN(w)){let F={instancePath:e+"/objects/"+h+"/spray/length",schemaPath:"#/$defs/geometry/properties/spray/properties/length/maximum",keyword:"maximum",params:{comparison:"<=",limit:1e4},message:"must be <= 10000"};i===null?i=[F]:i.push(F),r++}if(w<.1||isNaN(w)){let F={instancePath:e+"/objects/"+h+"/spray/length",schemaPath:"#/$defs/geometry/properties/spray/properties/length/minimum",keyword:"minimum",params:{comparison:">=",limit:.1},message:"must be >= 0.1"};i===null?i=[F]:i.push(F),r++}}else{let F={instancePath:e+"/objects/"+h+"/spray/length",schemaPath:"#/$defs/geometry/properties/spray/properties/length/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[F]:i.push(F),r++}}if(S.bodyRadius!==void 0&&N.call(S,"bodyRadius")){let w=S.bodyRadius;if(typeof w=="number"&&isFinite(w)){if(w>1e3||isNaN(w)){let F={instancePath:e+"/objects/"+h+"/spray/bodyRadius",schemaPath:"#/$defs/geometry/properties/spray/properties/bodyRadius/maximum",keyword:"maximum",params:{comparison:"<=",limit:1e3},message:"must be <= 1000"};i===null?i=[F]:i.push(F),r++}if(w<.01||isNaN(w)){let F={instancePath:e+"/objects/"+h+"/spray/bodyRadius",schemaPath:"#/$defs/geometry/properties/spray/properties/bodyRadius/minimum",keyword:"minimum",params:{comparison:">=",limit:.01},message:"must be >= 0.01"};i===null?i=[F]:i.push(F),r++}}else{let F={instancePath:e+"/objects/"+h+"/spray/bodyRadius",schemaPath:"#/$defs/geometry/properties/spray/properties/bodyRadius/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[F]:i.push(F),r++}}}else{let w={instancePath:e+"/objects/"+h+"/spray",schemaPath:"#/$defs/geometry/properties/spray/type",keyword:"type",params:{type:"object"},message:"must be object"};i===null?i=[w]:i.push(w),r++}}if(p.points!==void 0&&N.call(p,"points")){let S=p.points;if(Array.isArray(S)){if(S.length>999){let F={instancePath:e+"/objects/"+h+"/points",schemaPath:"#/$defs/geometry/properties/points/maxItems",keyword:"maxItems",params:{limit:999},message:"must NOT have more than 999 items"};i===null?i=[F]:i.push(F),r++}if(S.length<3){let F={instancePath:e+"/objects/"+h+"/points",schemaPath:"#/$defs/geometry/properties/points/minItems",keyword:"minItems",params:{limit:3},message:"must NOT have fewer than 3 items"};i===null?i=[F]:i.push(F),r++}let w=S.length;for(let F=0;F<w;F++){let G=S[F];if(Array.isArray(G)){if(G.length>2){let $={instancePath:e+"/objects/"+h+"/points/"+F,schemaPath:"#/$defs/geometry/properties/points/items/maxItems",keyword:"maxItems",params:{limit:2},message:"must NOT have more than 2 items"};i===null?i=[$]:i.push($),r++}if(G.length<2){let $={instancePath:e+"/objects/"+h+"/points/"+F,schemaPath:"#/$defs/geometry/properties/points/items/minItems",keyword:"minItems",params:{limit:2},message:"must NOT have fewer than 2 items"};i===null?i=[$]:i.push($),r++}let j=G.length;for(let $=0;$<j;$++){let H=G[$];if(!(typeof H=="number"&&isFinite(H))){let V={instancePath:e+"/objects/"+h+"/points/"+F+"/"+$,schemaPath:"#/$defs/geometry/properties/points/items/items/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[V]:i.push(V),r++}}}else{let j={instancePath:e+"/objects/"+h+"/points/"+F,schemaPath:"#/$defs/geometry/properties/points/items/type",keyword:"type",params:{type:"array"},message:"must be array"};i===null?i=[j]:i.push(j),r++}}}else{let w={instancePath:e+"/objects/"+h+"/points",schemaPath:"#/$defs/geometry/properties/points/type",keyword:"type",params:{type:"array"},message:"must be array"};i===null?i=[w]:i.push(w),r++}}if(p.vertices!==void 0&&N.call(p,"vertices")){let S=p.vertices;if(Array.isArray(S)){if(S.length>27e5){let F={instancePath:e+"/objects/"+h+"/vertices",schemaPath:"#/$defs/geometry/properties/vertices/maxItems",keyword:"maxItems",params:{limit:27e5},message:"must NOT have more than 2700000 items"};i===null?i=[F]:i.push(F),r++}if(S.length<9){let F={instancePath:e+"/objects/"+h+"/vertices",schemaPath:"#/$defs/geometry/properties/vertices/minItems",keyword:"minItems",params:{limit:9},message:"must NOT have fewer than 9 items"};i===null?i=[F]:i.push(F),r++}let w=S.length;for(let F=0;F<w;F++){let G=S[F];if(!(typeof G=="number"&&isFinite(G))){let j={instancePath:e+"/objects/"+h+"/vertices/"+F,schemaPath:"#/$defs/geometry/properties/vertices/items/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[j]:i.push(j),r++}}}else{let w={instancePath:e+"/objects/"+h+"/vertices",schemaPath:"#/$defs/geometry/properties/vertices/type",keyword:"type",params:{type:"array"},message:"must be array"};i===null?i=[w]:i.push(w),r++}}}else{let S={instancePath:e+"/objects/"+h,schemaPath:"#/$defs/geometry/type",keyword:"type",params:{type:"object"},message:"must be object"};i===null?i=[S]:i.push(S),r++}}}else{let g={instancePath:e+"/objects",schemaPath:"#/properties/objects/type",keyword:"type",params:{type:"array"},message:"must be array"};i===null?i=[g]:i.push(g),r++}}if(o.settings!==void 0&&N.call(o,"settings")){let y=o.settings,g=r,h=!0,p=r;if(y&&typeof y=="object"&&!Array.isArray(y)){let b;if((y.motion===void 0||!N.call(y,"motion"))&&(b="motion")){let _={};i===null?i=[_]:i.push(_),r++}else if(y.motion!==void 0&&N.call(y,"motion")&&y.motion!=="timeline"){let _={};i===null?i=[_]:i.push(_),r++}}var E=p===r;if(r=g,i!==null&&(g?i.length=g:i=null),E){let b=r;if(y&&typeof y=="object"&&!Array.isArray(y)&&(y.keyframes===void 0||!N.call(y,"keyframes"))){let M={instancePath:e+"/settings",schemaPath:"#/$defs/settings/allOf/0/then/required",keyword:"required",params:{missingProperty:"keyframes"},message:"must have required property 'keyframes'"};i===null?i=[M]:i.push(M),r++}var E=b===r;h=E}if(!h){let b={instancePath:e+"/settings",schemaPath:"#/$defs/settings/allOf/0/if",keyword:"if",params:{failingKeyword:"then"},message:'must match "then" schema'};i===null?i=[b]:i.push(b),r++}if(y&&typeof y=="object"&&!Array.isArray(y)){if(y.surface!==void 0&&N.call(y,"surface")){let b=y.surface;if(!(b==="auto"||b==="fixed"||b==="wave")){let _={instancePath:e+"/settings/surface",schemaPath:"#/$defs/settings/properties/surface/enum",keyword:"enum",params:{allowedValues:jl.properties.surface.enum},message:"must be equal to one of the allowed values"};i===null?i=[_]:i.push(_),r++}}if(y.resolution!==void 0&&N.call(y,"resolution")){let b=y.resolution;if(typeof b=="number"&&isFinite(b)){if(b>90||isNaN(b)){let _={instancePath:e+"/settings/resolution",schemaPath:"#/$defs/settings/properties/resolution/maximum",keyword:"maximum",params:{comparison:"<=",limit:90},message:"must be <= 90"};i===null?i=[_]:i.push(_),r++}if(b<16||isNaN(b)){let _={instancePath:e+"/settings/resolution",schemaPath:"#/$defs/settings/properties/resolution/minimum",keyword:"minimum",params:{comparison:">=",limit:16},message:"must be >= 16"};i===null?i=[_]:i.push(_),r++}}else{let _={instancePath:e+"/settings/resolution",schemaPath:"#/$defs/settings/properties/resolution/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[_]:i.push(_),r++}}if(y.motion!==void 0&&N.call(y,"motion")){let b=y.motion;if(!(b==="none"||b==="rotary"||b==="x"||b==="z"||b==="orbit"||b==="timeline")){let _={instancePath:e+"/settings/motion",schemaPath:"#/$defs/settings/properties/motion/enum",keyword:"enum",params:{allowedValues:jl.properties.motion.enum},message:"must be equal to one of the allowed values"};i===null?i=[_]:i.push(_),r++}}if(y.frequency!==void 0&&N.call(y,"frequency")){let b=y.frequency;if(typeof b=="number"&&isFinite(b)){if(b>20||isNaN(b)){let _={instancePath:e+"/settings/frequency",schemaPath:"#/$defs/settings/properties/frequency/maximum",keyword:"maximum",params:{comparison:"<=",limit:20},message:"must be <= 20"};i===null?i=[_]:i.push(_),r++}if(b<0||isNaN(b)){let _={instancePath:e+"/settings/frequency",schemaPath:"#/$defs/settings/properties/frequency/minimum",keyword:"minimum",params:{comparison:">=",limit:0},message:"must be >= 0"};i===null?i=[_]:i.push(_),r++}}else{let _={instancePath:e+"/settings/frequency",schemaPath:"#/$defs/settings/properties/frequency/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[_]:i.push(_),r++}}if(y.angle!==void 0&&N.call(y,"angle")){let b=y.angle;if(typeof b=="number"&&isFinite(b)){if(b>90||isNaN(b)){let _={instancePath:e+"/settings/angle",schemaPath:"#/$defs/settings/properties/angle/maximum",keyword:"maximum",params:{comparison:"<=",limit:90},message:"must be <= 90"};i===null?i=[_]:i.push(_),r++}if(b<0||isNaN(b)){let _={instancePath:e+"/settings/angle",schemaPath:"#/$defs/settings/properties/angle/minimum",keyword:"minimum",params:{comparison:">=",limit:0},message:"must be >= 0"};i===null?i=[_]:i.push(_),r++}}else{let _={instancePath:e+"/settings/angle",schemaPath:"#/$defs/settings/properties/angle/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[_]:i.push(_),r++}}if(y.radius!==void 0&&N.call(y,"radius")){let b=y.radius;if(typeof b=="number"&&isFinite(b)){if(b>200||isNaN(b)){let _={instancePath:e+"/settings/radius",schemaPath:"#/$defs/settings/properties/radius/maximum",keyword:"maximum",params:{comparison:"<=",limit:200},message:"must be <= 200"};i===null?i=[_]:i.push(_),r++}if(b<0||isNaN(b)){let _={instancePath:e+"/settings/radius",schemaPath:"#/$defs/settings/properties/radius/minimum",keyword:"minimum",params:{comparison:">=",limit:0},message:"must be >= 0"};i===null?i=[_]:i.push(_),r++}}else{let _={instancePath:e+"/settings/radius",schemaPath:"#/$defs/settings/properties/radius/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[_]:i.push(_),r++}}if(y.amplitude!==void 0&&N.call(y,"amplitude")){let b=y.amplitude;if(typeof b=="number"&&isFinite(b)){if(b>200||isNaN(b)){let _={instancePath:e+"/settings/amplitude",schemaPath:"#/$defs/settings/properties/amplitude/maximum",keyword:"maximum",params:{comparison:"<=",limit:200},message:"must be <= 200"};i===null?i=[_]:i.push(_),r++}if(b<0||isNaN(b)){let _={instancePath:e+"/settings/amplitude",schemaPath:"#/$defs/settings/properties/amplitude/minimum",keyword:"minimum",params:{comparison:">=",limit:0},message:"must be >= 0"};i===null?i=[_]:i.push(_),r++}}else{let _={instancePath:e+"/settings/amplitude",schemaPath:"#/$defs/settings/properties/amplitude/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[_]:i.push(_),r++}}if(y.duration!==void 0&&N.call(y,"duration")){let b=y.duration;if(typeof b=="number"&&isFinite(b)){if(b>600||isNaN(b)){let _={instancePath:e+"/settings/duration",schemaPath:"#/$defs/settings/properties/duration/maximum",keyword:"maximum",params:{comparison:"<=",limit:600},message:"must be <= 600"};i===null?i=[_]:i.push(_),r++}if(b<0||isNaN(b)){let _={instancePath:e+"/settings/duration",schemaPath:"#/$defs/settings/properties/duration/minimum",keyword:"minimum",params:{comparison:">=",limit:0},message:"must be >= 0"};i===null?i=[_]:i.push(_),r++}}else{let _={instancePath:e+"/settings/duration",schemaPath:"#/$defs/settings/properties/duration/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[_]:i.push(_),r++}}if(y.coarse!==void 0&&N.call(y,"coarse")&&typeof y.coarse!="boolean"){let b={instancePath:e+"/settings/coarse",schemaPath:"#/$defs/settings/properties/coarse/type",keyword:"type",params:{type:"boolean"},message:"must be boolean"};i===null?i=[b]:i.push(b),r++}if(y.loop!==void 0&&N.call(y,"loop")&&typeof y.loop!="boolean"){let b={instancePath:e+"/settings/loop",schemaPath:"#/$defs/settings/properties/loop/type",keyword:"type",params:{type:"boolean"},message:"must be boolean"};i===null?i=[b]:i.push(b),r++}if(y.keyframes!==void 0&&N.call(y,"keyframes")){let b=y.keyframes;if(Array.isArray(b)){if(b.length>5e3){let M={instancePath:e+"/settings/keyframes",schemaPath:"#/$defs/settings/properties/keyframes/maxItems",keyword:"maxItems",params:{limit:5e3},message:"must NOT have more than 5000 items"};i===null?i=[M]:i.push(M),r++}if(b.length<2){let M={instancePath:e+"/settings/keyframes",schemaPath:"#/$defs/settings/properties/keyframes/minItems",keyword:"minItems",params:{limit:2},message:"must NOT have fewer than 2 items"};i===null?i=[M]:i.push(M),r++}let _=b.length;for(let M=0;M<_;M++){let I=b[M];if(I&&typeof I=="object"&&!Array.isArray(I)){if(I.time===void 0||!N.call(I,"time")){let B={instancePath:e+"/settings/keyframes/"+M,schemaPath:"#/$defs/settings/properties/keyframes/items/required",keyword:"required",params:{missingProperty:"time"},message:"must have required property 'time'"};i===null?i=[B]:i.push(B),r++}if(I.time!==void 0&&N.call(I,"time")){let B=I.time;if(typeof B=="number"&&isFinite(B)){if(B<0||isNaN(B)){let W={instancePath:e+"/settings/keyframes/"+M+"/time",schemaPath:"#/$defs/settings/properties/keyframes/items/properties/time/minimum",keyword:"minimum",params:{comparison:">=",limit:0},message:"must be >= 0"};i===null?i=[W]:i.push(W),r++}}else{let W={instancePath:e+"/settings/keyframes/"+M+"/time",schemaPath:"#/$defs/settings/properties/keyframes/items/properties/time/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[W]:i.push(W),r++}}if(I.ax!==void 0&&N.call(I,"ax")){let B=I.ax;if(!(typeof B=="number"&&isFinite(B))){let W={instancePath:e+"/settings/keyframes/"+M+"/ax",schemaPath:"#/$defs/settings/properties/keyframes/items/properties/ax/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[W]:i.push(W),r++}}if(I.az!==void 0&&N.call(I,"az")){let B=I.az;if(!(typeof B=="number"&&isFinite(B))){let W={instancePath:e+"/settings/keyframes/"+M+"/az",schemaPath:"#/$defs/settings/properties/keyframes/items/properties/az/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[W]:i.push(W),r++}}if(I.omega!==void 0&&N.call(I,"omega")){let B=I.omega;if(!(typeof B=="number"&&isFinite(B))){let W={instancePath:e+"/settings/keyframes/"+M+"/omega",schemaPath:"#/$defs/settings/properties/keyframes/items/properties/omega/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[W]:i.push(W),r++}}if(I.alpha!==void 0&&N.call(I,"alpha")){let B=I.alpha;if(!(typeof B=="number"&&isFinite(B))){let W={instancePath:e+"/settings/keyframes/"+M+"/alpha",schemaPath:"#/$defs/settings/properties/keyframes/items/properties/alpha/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[W]:i.push(W),r++}}}else{let B={instancePath:e+"/settings/keyframes/"+M,schemaPath:"#/$defs/settings/properties/keyframes/items/type",keyword:"type",params:{type:"object"},message:"must be object"};i===null?i=[B]:i.push(B),r++}}}else{let _={instancePath:e+"/settings/keyframes",schemaPath:"#/$defs/settings/properties/keyframes/type",keyword:"type",params:{type:"array"},message:"must be array"};i===null?i=[_]:i.push(_),r++}}}else{let b={instancePath:e+"/settings",schemaPath:"#/$defs/settings/type",keyword:"type",params:{type:"object"},message:"must be object"};i===null?i=[b]:i.push(b),r++}}if(o.measurements!==void 0&&N.call(o,"measurements")){let y=o.measurements;if(Array.isArray(y)){if(y.length>100){let h={instancePath:e+"/measurements",schemaPath:"#/properties/measurements/maxItems",keyword:"maxItems",params:{limit:100},message:"must NOT have more than 100 items"};i===null?i=[h]:i.push(h),r++}if(y.length<0){let h={instancePath:e+"/measurements",schemaPath:"#/properties/measurements/minItems",keyword:"minItems",params:{limit:0},message:"must NOT have fewer than 0 items"};i===null?i=[h]:i.push(h),r++}let g=y.length;for(let h=0;h<g;h++){let p=y[h],b=r,_=!0,M=r;if(p&&typeof p=="object"&&!Array.isArray(p)){let z;if((p.type===void 0||!N.call(p,"type"))&&(z="type")){let L={};i===null?i=[L]:i.push(L),r++}else if(p.type!==void 0&&N.call(p,"type")&&p.type!=="flowSection"){let L={};i===null?i=[L]:i.push(L),r++}}var k=M===r;if(r=b,i!==null&&(b?i.length=b:i=null),k){let z=r;if(p&&typeof p=="object"&&!Array.isArray(p)){if(p.normal===void 0||!N.call(p,"normal")){let O={instancePath:e+"/measurements/"+h,schemaPath:"#/$defs/measure/allOf/0/then/required",keyword:"required",params:{missingProperty:"normal"},message:"must have required property 'normal'"};i===null?i=[O]:i.push(O),r++}if(p.width===void 0||!N.call(p,"width")){let O={instancePath:e+"/measurements/"+h,schemaPath:"#/$defs/measure/allOf/0/then/required",keyword:"required",params:{missingProperty:"width"},message:"must have required property 'width'"};i===null?i=[O]:i.push(O),r++}if(p.height===void 0||!N.call(p,"height")){let O={instancePath:e+"/measurements/"+h,schemaPath:"#/$defs/measure/allOf/0/then/required",keyword:"required",params:{missingProperty:"height"},message:"must have required property 'height'"};i===null?i=[O]:i.push(O),r++}}var k=z===r;_=k}if(!_){let z={instancePath:e+"/measurements/"+h,schemaPath:"#/$defs/measure/allOf/0/if",keyword:"if",params:{failingKeyword:"then"},message:'must match "then" schema'};i===null?i=[z]:i.push(z),r++}let I=r,B=!0,W=r;if(p&&typeof p=="object"&&!Array.isArray(p)){let z;if((p.type===void 0||!N.call(p,"type"))&&(z="type")){let L={};i===null?i=[L]:i.push(L),r++}else if(p.type!==void 0&&N.call(p,"type")&&p.type!=="speedRegion"){let L={};i===null?i=[L]:i.push(L),r++}}var D=W===r;if(r=I,i!==null&&(I?i.length=I:i=null),D){let z=r;if(p&&typeof p=="object"&&!Array.isArray(p)&&(p.size===void 0||!N.call(p,"size"))){let O={instancePath:e+"/measurements/"+h,schemaPath:"#/$defs/measure/allOf/1/then/required",keyword:"required",params:{missingProperty:"size"},message:"must have required property 'size'"};i===null?i=[O]:i.push(O),r++}var D=z===r;B=D}if(!B){let z={instancePath:e+"/measurements/"+h,schemaPath:"#/$defs/measure/allOf/1/if",keyword:"if",params:{failingKeyword:"then"},message:'must match "then" schema'};i===null?i=[z]:i.push(z),r++}if(p&&typeof p=="object"&&!Array.isArray(p)){if(p.type===void 0||!N.call(p,"type")){let z={instancePath:e+"/measurements/"+h,schemaPath:"#/$defs/measure/required",keyword:"required",params:{missingProperty:"type"},message:"must have required property 'type'"};i===null?i=[z]:i.push(z),r++}if(p.center===void 0||!N.call(p,"center")){let z={instancePath:e+"/measurements/"+h,schemaPath:"#/$defs/measure/required",keyword:"required",params:{missingProperty:"center"},message:"must have required property 'center'"};i===null?i=[z]:i.push(z),r++}if(p.name!==void 0&&N.call(p,"name")&&typeof p.name!="string"){let z={instancePath:e+"/measurements/"+h+"/name",schemaPath:"#/$defs/measure/properties/name/type",keyword:"type",params:{type:"string"},message:"must be string"};i===null?i=[z]:i.push(z),r++}if(p.disabled!==void 0&&N.call(p,"disabled")&&typeof p.disabled!="boolean"){let z={instancePath:e+"/measurements/"+h+"/disabled",schemaPath:"#/$defs/measure/properties/disabled/type",keyword:"type",params:{type:"boolean"},message:"must be boolean"};i===null?i=[z]:i.push(z),r++}if(p.hidden!==void 0&&N.call(p,"hidden")&&typeof p.hidden!="boolean"){let z={instancePath:e+"/measurements/"+h+"/hidden",schemaPath:"#/$defs/measure/properties/hidden/type",keyword:"type",params:{type:"boolean"},message:"must be boolean"};i===null?i=[z]:i.push(z),r++}if(p.id!==void 0&&N.call(p,"id")){let z=p.id;if(typeof z=="string"){if(!ht.test(z)){let L={instancePath:e+"/measurements/"+h+"/id",schemaPath:"#/$defs/measure/properties/id/pattern",keyword:"pattern",params:{pattern:"^[a-zA-Z0-9_.-]{1,64}$"},message:'must match pattern "^[a-zA-Z0-9_.-]{1,64}$"'};i===null?i=[L]:i.push(L),r++}}else{let L={instancePath:e+"/measurements/"+h+"/id",schemaPath:"#/$defs/measure/properties/id/type",keyword:"type",params:{type:"string"},message:"must be string"};i===null?i=[L]:i.push(L),r++}}if(p.type!==void 0&&N.call(p,"type")){let z=p.type;if(!(z==="flowSection"||z==="speedRegion")){let L={instancePath:e+"/measurements/"+h+"/type",schemaPath:"#/$defs/measure/properties/type/enum",keyword:"enum",params:{allowedValues:fa.properties.type.enum},message:"must be equal to one of the allowed values"};i===null?i=[L]:i.push(L),r++}}if(p.center!==void 0&&N.call(p,"center")){let z=p.center;if(Array.isArray(z)){if(z.length>3){let O={instancePath:e+"/measurements/"+h+"/center",schemaPath:"#/$defs/measure/properties/center/maxItems",keyword:"maxItems",params:{limit:3},message:"must NOT have more than 3 items"};i===null?i=[O]:i.push(O),r++}if(z.length<3){let O={instancePath:e+"/measurements/"+h+"/center",schemaPath:"#/$defs/measure/properties/center/minItems",keyword:"minItems",params:{limit:3},message:"must NOT have fewer than 3 items"};i===null?i=[O]:i.push(O),r++}let L=z.length;for(let O=0;O<L;O++){let Y=z[O];if(!(typeof Y=="number"&&isFinite(Y))){let te={instancePath:e+"/measurements/"+h+"/center/"+O,schemaPath:"#/$defs/measure/properties/center/items/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[te]:i.push(te),r++}}}else{let L={instancePath:e+"/measurements/"+h+"/center",schemaPath:"#/$defs/measure/properties/center/type",keyword:"type",params:{type:"array"},message:"must be array"};i===null?i=[L]:i.push(L),r++}}if(p.normal!==void 0&&N.call(p,"normal")){let z=p.normal,L=fa.properties.normal.enum;if(!($i(z,L[0])||$i(z,L[1])||$i(z,L[2])||$i(z,L[3])||$i(z,L[4])||$i(z,L[5]))){let O={instancePath:e+"/measurements/"+h+"/normal",schemaPath:"#/$defs/measure/properties/normal/enum",keyword:"enum",params:{allowedValues:fa.properties.normal.enum},message:"must be equal to one of the allowed values"};i===null?i=[O]:i.push(O),r++}}if(p.width!==void 0&&N.call(p,"width")){let z=p.width;if(typeof z=="number"&&isFinite(z)){if(z<=0||isNaN(z)){let L={instancePath:e+"/measurements/"+h+"/width",schemaPath:"#/$defs/measure/properties/width/exclusiveMinimum",keyword:"exclusiveMinimum",params:{comparison:">",limit:0},message:"must be > 0"};i===null?i=[L]:i.push(L),r++}}else{let L={instancePath:e+"/measurements/"+h+"/width",schemaPath:"#/$defs/measure/properties/width/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[L]:i.push(L),r++}}if(p.height!==void 0&&N.call(p,"height")){let z=p.height;if(typeof z=="number"&&isFinite(z)){if(z<=0||isNaN(z)){let L={instancePath:e+"/measurements/"+h+"/height",schemaPath:"#/$defs/measure/properties/height/exclusiveMinimum",keyword:"exclusiveMinimum",params:{comparison:">",limit:0},message:"must be > 0"};i===null?i=[L]:i.push(L),r++}}else{let L={instancePath:e+"/measurements/"+h+"/height",schemaPath:"#/$defs/measure/properties/height/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[L]:i.push(L),r++}}if(p.size!==void 0&&N.call(p,"size")){let z=p.size;if(Array.isArray(z)){if(z.length>3){let O={instancePath:e+"/measurements/"+h+"/size",schemaPath:"#/$defs/measure/properties/size/maxItems",keyword:"maxItems",params:{limit:3},message:"must NOT have more than 3 items"};i===null?i=[O]:i.push(O),r++}if(z.length<3){let O={instancePath:e+"/measurements/"+h+"/size",schemaPath:"#/$defs/measure/properties/size/minItems",keyword:"minItems",params:{limit:3},message:"must NOT have fewer than 3 items"};i===null?i=[O]:i.push(O),r++}let L=z.length;for(let O=0;O<L;O++){let Y=z[O];if(typeof Y=="number"&&isFinite(Y)){if(Y<=0||isNaN(Y)){let te={instancePath:e+"/measurements/"+h+"/size/"+O,schemaPath:"#/$defs/measure/properties/size/items/exclusiveMinimum",keyword:"exclusiveMinimum",params:{comparison:">",limit:0},message:"must be > 0"};i===null?i=[te]:i.push(te),r++}}else{let te={instancePath:e+"/measurements/"+h+"/size/"+O,schemaPath:"#/$defs/measure/properties/size/items/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[te]:i.push(te),r++}}}else{let L={instancePath:e+"/measurements/"+h+"/size",schemaPath:"#/$defs/measure/properties/size/type",keyword:"type",params:{type:"array"},message:"must be array"};i===null?i=[L]:i.push(L),r++}}if(p.track!==void 0&&N.call(p,"track")){let z=p.track;if(typeof z=="string"){if(!ht.test(z)){let L={instancePath:e+"/measurements/"+h+"/track",schemaPath:"#/$defs/measure/properties/track/pattern",keyword:"pattern",params:{pattern:"^[a-zA-Z0-9_.-]{1,64}$"},message:'must match pattern "^[a-zA-Z0-9_.-]{1,64}$"'};i===null?i=[L]:i.push(L),r++}}else{let L={instancePath:e+"/measurements/"+h+"/track",schemaPath:"#/$defs/measure/properties/track/type",keyword:"type",params:{type:"string"},message:"must be string"};i===null?i=[L]:i.push(L),r++}}}else{let z={instancePath:e+"/measurements/"+h,schemaPath:"#/$defs/measure/type",keyword:"type",params:{type:"object"},message:"must be object"};i===null?i=[z]:i.push(z),r++}}}else{let g={instancePath:e+"/measurements",schemaPath:"#/properties/measurements/type",keyword:"type",params:{type:"array"},message:"must be array"};i===null?i=[g]:i.push(g),r++}}if(o.controls!==void 0&&N.call(o,"controls")){let y=o.controls;if(Array.isArray(y)){if(y.length>80){let h={instancePath:e+"/controls",schemaPath:"#/properties/controls/maxItems",keyword:"maxItems",params:{limit:80},message:"must NOT have more than 80 items"};i===null?i=[h]:i.push(h),r++}if(y.length<0){let h={instancePath:e+"/controls",schemaPath:"#/properties/controls/minItems",keyword:"minItems",params:{limit:0},message:"must NOT have fewer than 0 items"};i===null?i=[h]:i.push(h),r++}let g=y.length;for(let h=0;h<g;h++){let p=y[h];if(p&&typeof p=="object"&&!Array.isArray(p)){if(p.id===void 0||!N.call(p,"id")){let b={instancePath:e+"/controls/"+h,schemaPath:"#/$defs/control/required",keyword:"required",params:{missingProperty:"id"},message:"must have required property 'id'"};i===null?i=[b]:i.push(b),r++}if(p.targets===void 0||!N.call(p,"targets")){let b={instancePath:e+"/controls/"+h,schemaPath:"#/$defs/control/required",keyword:"required",params:{missingProperty:"targets"},message:"must have required property 'targets'"};i===null?i=[b]:i.push(b),r++}if(p.id!==void 0&&N.call(p,"id")){let b=p.id;if(typeof b=="string"){if(!ht.test(b)){let _={instancePath:e+"/controls/"+h+"/id",schemaPath:"#/$defs/control/properties/id/pattern",keyword:"pattern",params:{pattern:"^[a-zA-Z0-9_.-]{1,64}$"},message:'must match pattern "^[a-zA-Z0-9_.-]{1,64}$"'};i===null?i=[_]:i.push(_),r++}}else{let _={instancePath:e+"/controls/"+h+"/id",schemaPath:"#/$defs/control/properties/id/type",keyword:"type",params:{type:"string"},message:"must be string"};i===null?i=[_]:i.push(_),r++}}if(p.label!==void 0&&N.call(p,"label")&&typeof p.label!="string"){let b={instancePath:e+"/controls/"+h+"/label",schemaPath:"#/$defs/control/properties/label/type",keyword:"type",params:{type:"string"},message:"must be string"};i===null?i=[b]:i.push(b),r++}if(p.unit!==void 0&&N.call(p,"unit")&&typeof p.unit!="string"){let b={instancePath:e+"/controls/"+h+"/unit",schemaPath:"#/$defs/control/properties/unit/type",keyword:"type",params:{type:"string"},message:"must be string"};i===null?i=[b]:i.push(b),r++}if(p.min!==void 0&&N.call(p,"min")){let b=p.min;if(!(typeof b=="number"&&isFinite(b))){let _={instancePath:e+"/controls/"+h+"/min",schemaPath:"#/$defs/control/properties/min/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[_]:i.push(_),r++}}if(p.max!==void 0&&N.call(p,"max")){let b=p.max;if(!(typeof b=="number"&&isFinite(b))){let _={instancePath:e+"/controls/"+h+"/max",schemaPath:"#/$defs/control/properties/max/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[_]:i.push(_),r++}}if(p.targets!==void 0&&N.call(p,"targets")){let b=p.targets;if(Array.isArray(b)){if(b.length>350){let M={instancePath:e+"/controls/"+h+"/targets",schemaPath:"#/$defs/control/properties/targets/maxItems",keyword:"maxItems",params:{limit:350},message:"must NOT have more than 350 items"};i===null?i=[M]:i.push(M),r++}if(b.length<1){let M={instancePath:e+"/controls/"+h+"/targets",schemaPath:"#/$defs/control/properties/targets/minItems",keyword:"minItems",params:{limit:1},message:"must NOT have fewer than 1 items"};i===null?i=[M]:i.push(M),r++}let _=b.length;for(let M=0;M<_;M++){let I=b[M];if(I&&typeof I=="object"&&!Array.isArray(I)){if(I.field===void 0||!N.call(I,"field")){let B={instancePath:e+"/controls/"+h+"/targets/"+M,schemaPath:"#/$defs/control/properties/targets/items/required",keyword:"required",params:{missingProperty:"field"},message:"must have required property 'field'"};i===null?i=[B]:i.push(B),r++}if(I.scope!==void 0&&N.call(I,"scope")){let B=I.scope;if(!(B==="object"||B==="domain"||B==="settings"||B==="measurement"||B==="link")){let W={instancePath:e+"/controls/"+h+"/targets/"+M+"/scope",schemaPath:"#/$defs/control/properties/targets/items/properties/scope/enum",keyword:"enum",params:{allowedValues:Th.properties.targets.items.properties.scope.enum},message:"must be equal to one of the allowed values"};i===null?i=[W]:i.push(W),r++}}if(I.id!==void 0&&N.call(I,"id")){let B=I.id;if(typeof B=="string"){if(!ht.test(B)){let W={instancePath:e+"/controls/"+h+"/targets/"+M+"/id",schemaPath:"#/$defs/control/properties/targets/items/properties/id/pattern",keyword:"pattern",params:{pattern:"^[a-zA-Z0-9_.-]{1,64}$"},message:'must match pattern "^[a-zA-Z0-9_.-]{1,64}$"'};i===null?i=[W]:i.push(W),r++}}else{let W={instancePath:e+"/controls/"+h+"/targets/"+M+"/id",schemaPath:"#/$defs/control/properties/targets/items/properties/id/type",keyword:"type",params:{type:"string"},message:"must be string"};i===null?i=[W]:i.push(W),r++}}if(I.field!==void 0&&N.call(I,"field")){let B=I.field;if(typeof B=="string"){if(!Rh.test(B)){let W={instancePath:e+"/controls/"+h+"/targets/"+M+"/field",schemaPath:"#/$defs/control/properties/targets/items/properties/field/pattern",keyword:"pattern",params:{pattern:"^(area|limitArea|crest|cutoff|cd|sill|flow|diameter|drag|resistance|clogging|capturePct|skimmer|inner|width|height|resolution|level|frequency|angle|amplitude|radius|duration|nozzle\\.(width|height|spread|angle)|spray\\.(holes|length|bodyRadius)|(center|position|rotation|size)\\.[012]|keyframes\\.[0-9]+\\.(time|ax|az|omega|alpha))$"},message:'must match pattern "^(area|limitArea|crest|cutoff|cd|sill|flow|diameter|drag|resistance|clogging|capturePct|skimmer|inner|width|height|resolution|level|frequency|angle|amplitude|radius|duration|nozzle\\.(width|height|spread|angle)|spray\\.(holes|length|bodyRadius)|(center|position|rotation|size)\\.[012]|keyframes\\.[0-9]+\\.(time|ax|az|omega|alpha))$"'};i===null?i=[W]:i.push(W),r++}}else{let W={instancePath:e+"/controls/"+h+"/targets/"+M+"/field",schemaPath:"#/$defs/control/properties/targets/items/properties/field/type",keyword:"type",params:{type:"string"},message:"must be string"};i===null?i=[W]:i.push(W),r++}}if(I.scale!==void 0&&N.call(I,"scale")){let B=I.scale;if(!(typeof B=="number"&&isFinite(B))){let L={instancePath:e+"/controls/"+h+"/targets/"+M+"/scale",schemaPath:"#/$defs/control/properties/targets/items/properties/scale/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[L]:i.push(L),r++}let W=r,z=r;if(B!==0){let L={};i===null?i=[L]:i.push(L),r++}var T=z===r;if(T){let L={instancePath:e+"/controls/"+h+"/targets/"+M+"/scale",schemaPath:"#/$defs/control/properties/targets/items/properties/scale/not",keyword:"not",params:{},message:"must NOT be valid"};i===null?i=[L]:i.push(L),r++}else r=W,i!==null&&(W?i.length=W:i=null)}if(I.offset!==void 0&&N.call(I,"offset")){let B=I.offset;if(!(typeof B=="number"&&isFinite(B))){let W={instancePath:e+"/controls/"+h+"/targets/"+M+"/offset",schemaPath:"#/$defs/control/properties/targets/items/properties/offset/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[W]:i.push(W),r++}}}else{let B={instancePath:e+"/controls/"+h+"/targets/"+M,schemaPath:"#/$defs/control/properties/targets/items/type",keyword:"type",params:{type:"object"},message:"must be object"};i===null?i=[B]:i.push(B),r++}}}else{let _={instancePath:e+"/controls/"+h+"/targets",schemaPath:"#/$defs/control/properties/targets/type",keyword:"type",params:{type:"array"},message:"must be array"};i===null?i=[_]:i.push(_),r++}}}else{let b={instancePath:e+"/controls/"+h,schemaPath:"#/$defs/control/type",keyword:"type",params:{type:"object"},message:"must be object"};i===null?i=[b]:i.push(b),r++}}}else{let g={instancePath:e+"/controls",schemaPath:"#/properties/controls/type",keyword:"type",params:{type:"array"},message:"must be array"};i===null?i=[g]:i.push(g),r++}}if(o.values!==void 0&&N.call(o,"values")){let y=o.values;if(y&&typeof y=="object"&&!Array.isArray(y))for(let g of Object.keys(y)){let h=y[g];if(!(typeof h=="number"&&isFinite(h))){let p={instancePath:e+"/values/"+g.replace(/~/g,"~0").replace(/\//g,"~1"),schemaPath:"#/properties/values/additionalProperties/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[p]:i.push(p),r++}}else{let g={instancePath:e+"/values",schemaPath:"#/properties/values/type",keyword:"type",params:{type:"object"},message:"must be object"};i===null?i=[g]:i.push(g),r++}}if(o.ui!==void 0&&N.call(o,"ui")){let y=o.ui;if(y&&typeof y=="object"&&!Array.isArray(y)){if(y.title!==void 0&&N.call(y,"title")&&typeof y.title!="string"){let g={instancePath:e+"/ui/title",schemaPath:"#/properties/ui/properties/title/type",keyword:"type",params:{type:"string"},message:"must be string"};i===null?i=[g]:i.push(g),r++}if(y.hint!==void 0&&N.call(y,"hint")&&typeof y.hint!="string"){let g={instancePath:e+"/ui/hint",schemaPath:"#/properties/ui/properties/hint/type",keyword:"type",params:{type:"string"},message:"must be string"};i===null?i=[g]:i.push(g),r++}if(y.display!==void 0&&N.call(y,"display")){let g=y.display;if(!(g==="lines"||g==="particles"||g==="slice"||g==="vectors"||g==="off")){let h={instancePath:e+"/ui/display",schemaPath:"#/properties/ui/properties/display/enum",keyword:"enum",params:{allowedValues:ci.properties.ui.properties.display.enum},message:"must be equal to one of the allowed values"};i===null?i=[h]:i.push(h),r++}}if(y.plane!==void 0&&N.call(y,"plane")){let g=y.plane;if(g&&typeof g=="object"&&!Array.isArray(g)){if(g.axis!==void 0&&N.call(g,"axis")){let h=g.axis;if(!(h==="x"||h==="y"||h==="z"||h==="free"||h==="average")){let p={instancePath:e+"/ui/plane/axis",schemaPath:"#/properties/ui/properties/plane/properties/axis/enum",keyword:"enum",params:{allowedValues:ci.properties.ui.properties.plane.properties.axis.enum},message:"must be equal to one of the allowed values"};i===null?i=[p]:i.push(p),r++}}if(g.at!==void 0&&N.call(g,"at")){let h=g.at;if(typeof h=="number"&&isFinite(h)){if(h>100||isNaN(h)){let p={instancePath:e+"/ui/plane/at",schemaPath:"#/properties/ui/properties/plane/properties/at/maximum",keyword:"maximum",params:{comparison:"<=",limit:100},message:"must be <= 100"};i===null?i=[p]:i.push(p),r++}if(h<0||isNaN(h)){let p={instancePath:e+"/ui/plane/at",schemaPath:"#/properties/ui/properties/plane/properties/at/minimum",keyword:"minimum",params:{comparison:">=",limit:0},message:"must be >= 0"};i===null?i=[p]:i.push(p),r++}}else{let p={instancePath:e+"/ui/plane/at",schemaPath:"#/properties/ui/properties/plane/properties/at/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[p]:i.push(p),r++}}if(g.yaw!==void 0&&N.call(g,"yaw")){let h=g.yaw;if(typeof h=="number"&&isFinite(h)){if(h>180||isNaN(h)){let p={instancePath:e+"/ui/plane/yaw",schemaPath:"#/properties/ui/properties/plane/properties/yaw/maximum",keyword:"maximum",params:{comparison:"<=",limit:180},message:"must be <= 180"};i===null?i=[p]:i.push(p),r++}if(h<-180||isNaN(h)){let p={instancePath:e+"/ui/plane/yaw",schemaPath:"#/properties/ui/properties/plane/properties/yaw/minimum",keyword:"minimum",params:{comparison:">=",limit:-180},message:"must be >= -180"};i===null?i=[p]:i.push(p),r++}}else{let p={instancePath:e+"/ui/plane/yaw",schemaPath:"#/properties/ui/properties/plane/properties/yaw/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[p]:i.push(p),r++}}if(g.tilt!==void 0&&N.call(g,"tilt")){let h=g.tilt;if(typeof h=="number"&&isFinite(h)){if(h>90||isNaN(h)){let p={instancePath:e+"/ui/plane/tilt",schemaPath:"#/properties/ui/properties/plane/properties/tilt/maximum",keyword:"maximum",params:{comparison:"<=",limit:90},message:"must be <= 90"};i===null?i=[p]:i.push(p),r++}if(h<-90||isNaN(h)){let p={instancePath:e+"/ui/plane/tilt",schemaPath:"#/properties/ui/properties/plane/properties/tilt/minimum",keyword:"minimum",params:{comparison:">=",limit:-90},message:"must be >= -90"};i===null?i=[p]:i.push(p),r++}}else{let p={instancePath:e+"/ui/plane/tilt",schemaPath:"#/properties/ui/properties/plane/properties/tilt/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[p]:i.push(p),r++}}if(g.heat!==void 0&&N.call(g,"heat")){let h=g.heat;if(!(h==="speed"||h==="slow"||h==="none")){let p={instancePath:e+"/ui/plane/heat",schemaPath:"#/properties/ui/properties/plane/properties/heat/enum",keyword:"enum",params:{allowedValues:ci.properties.ui.properties.plane.properties.heat.enum},message:"must be equal to one of the allowed values"};i===null?i=[p]:i.push(p),r++}}if(g.density!==void 0&&N.call(g,"density")){let h=g.density;if(!(typeof h=="number"&&!(h%1)&&!isNaN(h)&&isFinite(h))){let p={instancePath:e+"/ui/plane/density",schemaPath:"#/properties/ui/properties/plane/properties/density/type",keyword:"type",params:{type:"integer"},message:"must be integer"};i===null?i=[p]:i.push(p),r++}if(typeof h=="number"&&isFinite(h)){if(h>45||isNaN(h)){let p={instancePath:e+"/ui/plane/density",schemaPath:"#/properties/ui/properties/plane/properties/density/maximum",keyword:"maximum",params:{comparison:"<=",limit:45},message:"must be <= 45"};i===null?i=[p]:i.push(p),r++}if(h<6||isNaN(h)){let p={instancePath:e+"/ui/plane/density",schemaPath:"#/properties/ui/properties/plane/properties/density/minimum",keyword:"minimum",params:{comparison:">=",limit:6},message:"must be >= 6"};i===null?i=[p]:i.push(p),r++}}}if(g.length!==void 0&&N.call(g,"length")){let h=g.length;if(typeof h=="number"&&isFinite(h)){if(h>1.6||isNaN(h)){let p={instancePath:e+"/ui/plane/length",schemaPath:"#/properties/ui/properties/plane/properties/length/maximum",keyword:"maximum",params:{comparison:"<=",limit:1.6},message:"must be <= 1.6"};i===null?i=[p]:i.push(p),r++}if(h<.5||isNaN(h)){let p={instancePath:e+"/ui/plane/length",schemaPath:"#/properties/ui/properties/plane/properties/length/minimum",keyword:"minimum",params:{comparison:">=",limit:.5},message:"must be >= 0.5"};i===null?i=[p]:i.push(p),r++}}else{let p={instancePath:e+"/ui/plane/length",schemaPath:"#/properties/ui/properties/plane/properties/length/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[p]:i.push(p),r++}}}else{let h={instancePath:e+"/ui/plane",schemaPath:"#/properties/ui/properties/plane/type",keyword:"type",params:{type:"object"},message:"must be object"};i===null?i=[h]:i.push(h),r++}}if(y.locate!==void 0&&N.call(y,"locate")){let g=y.locate;if(!(g==="min"||g==="max")){let h={instancePath:e+"/ui/locate",schemaPath:"#/properties/ui/properties/locate/enum",keyword:"enum",params:{allowedValues:ci.properties.ui.properties.locate.enum},message:"must be equal to one of the allowed values"};i===null?i=[h]:i.push(h),r++}}if(y.seconds!==void 0&&N.call(y,"seconds")){let g=y.seconds;if(typeof g=="number"&&isFinite(g)){if(g>180||isNaN(g)){let h={instancePath:e+"/ui/seconds",schemaPath:"#/properties/ui/properties/seconds/maximum",keyword:"maximum",params:{comparison:"<=",limit:180},message:"must be <= 180"};i===null?i=[h]:i.push(h),r++}if(g<=0||isNaN(g)){let h={instancePath:e+"/ui/seconds",schemaPath:"#/properties/ui/properties/seconds/exclusiveMinimum",keyword:"exclusiveMinimum",params:{comparison:">",limit:0},message:"must be > 0"};i===null?i=[h]:i.push(h),r++}}else{let h={instancePath:e+"/ui/seconds",schemaPath:"#/properties/ui/properties/seconds/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[h]:i.push(h),r++}}if(y.camera!==void 0&&N.call(y,"camera")){let g=y.camera;if(Array.isArray(g)){if(g.length>3){let p={instancePath:e+"/ui/camera",schemaPath:"#/properties/ui/properties/camera/maxItems",keyword:"maxItems",params:{limit:3},message:"must NOT have more than 3 items"};i===null?i=[p]:i.push(p),r++}if(g.length<3){let p={instancePath:e+"/ui/camera",schemaPath:"#/properties/ui/properties/camera/minItems",keyword:"minItems",params:{limit:3},message:"must NOT have fewer than 3 items"};i===null?i=[p]:i.push(p),r++}let h=g.length;for(let p=0;p<h;p++){let b=g[p];if(!(typeof b=="number"&&isFinite(b))){let _={instancePath:e+"/ui/camera/"+p,schemaPath:"#/properties/ui/properties/camera/items/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[_]:i.push(_),r++}}}else{let h={instancePath:e+"/ui/camera",schemaPath:"#/properties/ui/properties/camera/type",keyword:"type",params:{type:"array"},message:"must be array"};i===null?i=[h]:i.push(h),r++}}if(y.profile!==void 0&&N.call(y,"profile")){let g=y.profile;if(g&&typeof g=="object"&&!Array.isArray(g)){if(g.z===void 0||!N.call(g,"z")){let h={instancePath:e+"/ui/profile",schemaPath:"#/$defs/profile/required",keyword:"required",params:{missingProperty:"z"},message:"must have required property 'z'"};i===null?i=[h]:i.push(h),r++}if(g.name!==void 0&&N.call(g,"name")&&typeof g.name!="string"){let h={instancePath:e+"/ui/profile/name",schemaPath:"#/$defs/profile/properties/name/type",keyword:"type",params:{type:"string"},message:"must be string"};i===null?i=[h]:i.push(h),r++}if(g.note!==void 0&&N.call(g,"note")&&typeof g.note!="string"){let h={instancePath:e+"/ui/profile/note",schemaPath:"#/$defs/profile/properties/note/type",keyword:"type",params:{type:"string"},message:"must be string"};i===null?i=[h]:i.push(h),r++}if(g.z!==void 0&&N.call(g,"z")){let h=g.z;if(Array.isArray(h)){if(h.length>2){let b={instancePath:e+"/ui/profile/z",schemaPath:"#/$defs/profile/properties/z/maxItems",keyword:"maxItems",params:{limit:2},message:"must NOT have more than 2 items"};i===null?i=[b]:i.push(b),r++}if(h.length<2){let b={instancePath:e+"/ui/profile/z",schemaPath:"#/$defs/profile/properties/z/minItems",keyword:"minItems",params:{limit:2},message:"must NOT have fewer than 2 items"};i===null?i=[b]:i.push(b),r++}let p=h.length;for(let b=0;b<p;b++){let _=h[b];if(!(typeof _=="number"&&isFinite(_))){let M={instancePath:e+"/ui/profile/z/"+b,schemaPath:"#/$defs/profile/properties/z/items/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[M]:i.push(M),r++}}}else{let p={instancePath:e+"/ui/profile/z",schemaPath:"#/$defs/profile/properties/z/type",keyword:"type",params:{type:"array"},message:"must be array"};i===null?i=[p]:i.push(p),r++}}if(g.labels!==void 0&&N.call(g,"labels")){let h=g.labels;if(Array.isArray(h)){let p=h.length;for(let b=0;b<p;b++){let _=h[b];if(_&&typeof _=="object"&&!Array.isArray(_)){if(_.x===void 0||!N.call(_,"x")){let M={instancePath:e+"/ui/profile/labels/"+b,schemaPath:"#/$defs/profile/properties/labels/items/required",keyword:"required",params:{missingProperty:"x"},message:"must have required property 'x'"};i===null?i=[M]:i.push(M),r++}if(_.text===void 0||!N.call(_,"text")){let M={instancePath:e+"/ui/profile/labels/"+b,schemaPath:"#/$defs/profile/properties/labels/items/required",keyword:"required",params:{missingProperty:"text"},message:"must have required property 'text'"};i===null?i=[M]:i.push(M),r++}if(_.x!==void 0&&N.call(_,"x")){let M=_.x;if(!(typeof M=="number"&&isFinite(M))){let I={instancePath:e+"/ui/profile/labels/"+b+"/x",schemaPath:"#/$defs/profile/properties/labels/items/properties/x/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[I]:i.push(I),r++}}if(_.y!==void 0&&N.call(_,"y")){let M=_.y;if(!(typeof M=="number"&&isFinite(M))){let I={instancePath:e+"/ui/profile/labels/"+b+"/y",schemaPath:"#/$defs/profile/properties/labels/items/properties/y/type",keyword:"type",params:{type:"number"},message:"must be number"};i===null?i=[I]:i.push(I),r++}}if(_.text!==void 0&&N.call(_,"text")&&typeof _.text!="string"){let M={instancePath:e+"/ui/profile/labels/"+b+"/text",schemaPath:"#/$defs/profile/properties/labels/items/properties/text/type",keyword:"type",params:{type:"string"},message:"must be string"};i===null?i=[M]:i.push(M),r++}}else{let M={instancePath:e+"/ui/profile/labels/"+b,schemaPath:"#/$defs/profile/properties/labels/items/type",keyword:"type",params:{type:"object"},message:"must be object"};i===null?i=[M]:i.push(M),r++}}}else{let p={instancePath:e+"/ui/profile/labels",schemaPath:"#/$defs/profile/properties/labels/type",keyword:"type",params:{type:"array"},message:"must be array"};i===null?i=[p]:i.push(p),r++}}}else{let h={instancePath:e+"/ui/profile",schemaPath:"#/$defs/profile/type",keyword:"type",params:{type:"object"},message:"must be object"};i===null?i=[h]:i.push(h),r++}}if(y.storage!==void 0&&N.call(y,"storage")&&typeof y.storage!="string"){let g={instancePath:e+"/ui/storage",schemaPath:"#/properties/ui/properties/storage/type",keyword:"type",params:{type:"string"},message:"must be string"};i===null?i=[g]:i.push(g),r++}if(y.referenceFlow!==void 0&&N.call(y,"referenceFlow")){let g=y.referenceFlow;if(typeof g=="string"){if(!ht.test(g)){let h={instancePath:e+"/ui/referenceFlow",schemaPath:"#/properties/ui/properties/referenceFlow/pattern",keyword:"pattern",params:{pattern:"^[a-zA-Z0-9_.-]{1,64}$"},message:'must match pattern "^[a-zA-Z0-9_.-]{1,64}$"'};i===null?i=[h]:i.push(h),r++}}else{let h={instancePath:e+"/ui/referenceFlow",schemaPath:"#/properties/ui/properties/referenceFlow/type",keyword:"type",params:{type:"string"},message:"must be string"};i===null?i=[h]:i.push(h),r++}}}else{let g={instancePath:e+"/ui",schemaPath:"#/properties/ui/type",keyword:"type",params:{type:"object"},message:"must be object"};i===null?i=[g]:i.push(g),r++}}}else{let y={instancePath:e,schemaPath:"#/type",keyword:"type",params:{type:"object"},message:"must be object"};i===null?i=[y]:i.push(y),r++}return Vs.errors=i,r===0}Vs.evaluated={props:{version:!0,name:!0,domain:!0,water:!0,hydraulics:!0,tracking:!0,objects:!0,settings:!0,measurements:!0,controls:!0,values:!0,ui:!0},dynamicProps:!1,dynamicItems:!1};var zc=1;var Bc=3,Ts=0,Vc=1,fo=2;var Hc=1;var Gc=100;var Wc=204,qc=205;var Ha=0,Ga=1,Wa=2,xr=3,qa=4,Xa=5,ja=6,$a=7,Vr=0,Xc=1,jc=2;var mo=1,go=2,yo=3,xo=4,_o=5,bo=6,vo=7,Ya="attached",$c="detached",wo=300;var Yc=302;var Li=1e3,Ii=1001,Jn=1002,un=1003,Mo=1004;var So=1005;var Sn=1006,Ao=1007;var Es=1008;var To=1009;var Hr=1015;var Eo=1023;var Zc=1028;var ki=2300,Di=2301,mr=2302,Za=2303,Ka=2400,Ja=2401,Qa=2402,Kc=2500;var Ro=0,Rs=1,An=2;var Po=0;var Co="",Oe="srgb",yt="srgb-linear",eo="linear",gr="srgb";var yr=7680;var Jc=519;var Io=35044;var yi=2e3,Qn=2001;function Ph(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function Ch(o){return ArrayBuffer.isView(o)&&!(o instanceof DataView)}function _r(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}var $l={},hn=null;function to(...o){let e="THREE."+o.shift();hn?hn("log",e,...o):console.log(e,...o)}function Qc(o){let e=o[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=o[1];t&&t.isStackTrace?o[0]+=" "+t.getLocation():o[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return o}function Se(...o){o=Qc(o);let e="THREE."+o.shift();if(hn)hn("warn",e,...o);else{let t=o[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...o)}}function Ie(...o){o=Qc(o);let e="THREE."+o.shift();if(hn)hn("error",e,...o);else{let t=o[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...o)}}function ln(...o){let e=o.join(" ");e in $l||($l[e]=!0,Se(...o))}var Ih={[Ha]:Ha,[Wa]:ja,[qa]:qa,[xr]:Xa,[Ga]:Ga,[ja]:Wa,[$a]:$a,[Xa]:xr},xi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let a=s.indexOf(t);a!==-1&&s.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let a=0,i=s.length;a<i;a++)s[a].call(this,e);e.target=null}}},Ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Yl=1234567,$n=Math.PI/180,dn=180/Math.PI;function kt(){let o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ze[o&255]+Ze[o>>8&255]+Ze[o>>16&255]+Ze[o>>24&255]+"-"+Ze[e&255]+Ze[e>>8&255]+"-"+Ze[e>>16&15|64]+Ze[e>>24&255]+"-"+Ze[t&63|128]+Ze[t>>8&255]+"-"+Ze[t>>16&255]+Ze[t>>24&255]+Ze[n&255]+Ze[n>>8&255]+Ze[n>>16&255]+Ze[n>>24&255]).toLowerCase()}function ge(o,e,t){return Math.max(e,Math.min(t,o))}function No(o,e){return(o%e+e)%e}function Nh(o,e,t,n,s){return n+(o-e)*(s-n)/(t-e)}function Lh(o,e,t){return o!==e?(t-o)/(e-o):0}function Yn(o,e,t){return(1-t)*o+t*e}function kh(o,e,t,n){return Yn(o,e,1-Math.exp(-t*n))}function Dh(o,e=1){return e-Math.abs(No(o,e*2)-e)}function Fh(o,e,t){return o<=e?0:o>=t?1:(o=(o-e)/(t-e),o*o*(3-2*o))}function Oh(o,e,t){return o<=e?0:o>=t?1:(o=(o-e)/(t-e),o*o*o*(o*(o*6-15)+10))}function Uh(o,e){return o+Math.floor(Math.random()*(e-o+1))}function zh(o,e){return o+Math.random()*(e-o)}function Bh(o){return o*(.5-Math.random())}function Vh(o){o!==void 0&&(Yl=o);let e=Yl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Hh(o){return o*$n}function Gh(o){return o*dn}function Wh(o){return o>0&&Number.isInteger(o)&&2**Math.round(Math.log2(o))===o}function qh(o){return Math.pow(2,Math.ceil(Math.log(o)/Math.LN2))}function eu(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function Xh(o,e,t,n,s){let a=Math.cos,i=Math.sin,r=a(t/2),l=i(t/2),c=a((e+n)/2),u=i((e+n)/2),d=a((e-n)/2),m=i((e-n)/2),f=a((n-e)/2),x=i((n-e)/2);switch(s){case"XYX":o.set(r*u,l*d,l*m,r*c);break;case"YZY":o.set(l*m,r*u,l*d,r*c);break;case"ZXZ":o.set(l*d,l*m,r*u,r*c);break;case"XZX":o.set(r*u,l*x,l*f,r*c);break;case"YXY":o.set(l*f,r*u,l*x,r*c);break;case"ZYZ":o.set(l*x,l*f,r*u,r*c);break;default:Se("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Gr(o){switch(o.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Lo(o,e){if(e.constructor===Float32Array)return o;let t=Gr(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(o/t,-1)}function ko(o,e){if(e.constructor===Float32Array)return o;let t=Gr(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(o*t)}var Wr={DEG2RAD:$n,RAD2DEG:dn,generateUUID:kt,clamp:ge,euclideanModulo:No,mapLinear:Nh,inverseLerp:Lh,lerp:Yn,damp:kh,pingpong:Dh,smoothstep:Fh,smootherstep:Oh,randInt:Uh,randFloat:zh,randFloatSpread:Bh,seededRandom:Vh,degToRad:Hh,radToDeg:Gh,isPowerOfTwo:Wh,ceilPowerOfTwo:qh,floorPowerOfTwo:eu,setQuaternionFromProperEuler:Xh,normalize:ko,denormalize:Lo},ie=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ge(this.x,e.x,t.x),this.y=ge(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ge(this.x,e,t),this.y=ge(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ge(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ge(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),a=this.x-e.x,i=this.y-e.y;return this.x=a*n-i*s+e.x,this.y=a*s+i*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Je=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,a,i,r){let l=n[s+0],c=n[s+1],u=n[s+2],d=n[s+3],m=a[i+0],f=a[i+1],x=a[i+2],v=a[i+3];if(d!==v||l!==m||c!==f||u!==x){let A=l*m+c*f+u*x+d*v;A<0&&(m=-m,f=-f,x=-x,v=-v,A=-A);let P=1-r;if(A<.9995){let C=Math.acos(A),R=Math.sin(C);P=Math.sin(P*C)/R,r=Math.sin(r*C)/R,l=l*P+m*r,c=c*P+f*r,u=u*P+x*r,d=d*P+v*r}else{l=l*P+m*r,c=c*P+f*r,u=u*P+x*r,d=d*P+v*r;let C=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=C,c*=C,u*=C,d*=C}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,a,i){let r=n[s],l=n[s+1],c=n[s+2],u=n[s+3],d=a[i],m=a[i+1],f=a[i+2],x=a[i+3];return e[t]=r*x+u*d+l*f-c*m,e[t+1]=l*x+u*m+c*d-r*f,e[t+2]=c*x+u*f+r*m-l*d,e[t+3]=u*x-r*d-l*m-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,a=e._z,i=e._order,r=Math.cos,l=Math.sin,c=r(n/2),u=r(s/2),d=r(a/2),m=l(n/2),f=l(s/2),x=l(a/2);switch(i){case"XYZ":this._x=m*u*d+c*f*x,this._y=c*f*d-m*u*x,this._z=c*u*x+m*f*d,this._w=c*u*d-m*f*x;break;case"YXZ":this._x=m*u*d+c*f*x,this._y=c*f*d-m*u*x,this._z=c*u*x-m*f*d,this._w=c*u*d+m*f*x;break;case"ZXY":this._x=m*u*d-c*f*x,this._y=c*f*d+m*u*x,this._z=c*u*x+m*f*d,this._w=c*u*d-m*f*x;break;case"ZYX":this._x=m*u*d-c*f*x,this._y=c*f*d+m*u*x,this._z=c*u*x-m*f*d,this._w=c*u*d+m*f*x;break;case"YZX":this._x=m*u*d+c*f*x,this._y=c*f*d+m*u*x,this._z=c*u*x-m*f*d,this._w=c*u*d-m*f*x;break;case"XZY":this._x=m*u*d-c*f*x,this._y=c*f*d-m*u*x,this._z=c*u*x+m*f*d,this._w=c*u*d+m*f*x;break;default:Se("Quaternion: .setFromEuler() encountered an unknown order: "+i)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],a=t[8],i=t[1],r=t[5],l=t[9],c=t[2],u=t[6],d=t[10],m=n+r+d;if(m>0){let f=.5/Math.sqrt(m+1);this._w=.25/f,this._x=(u-l)*f,this._y=(a-c)*f,this._z=(i-s)*f}else if(n>r&&n>d){let f=2*Math.sqrt(1+n-r-d);this._w=(u-l)/f,this._x=.25*f,this._y=(s+i)/f,this._z=(a+c)/f}else if(r>d){let f=2*Math.sqrt(1+r-n-d);this._w=(a-c)/f,this._x=(s+i)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+d-n-r);this._w=(i-s)/f,this._x=(a+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ge(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,a=e._z,i=e._w,r=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+i*r+s*c-a*l,this._y=s*u+i*l+a*r-n*c,this._z=a*u+i*c+n*l-s*r,this._w=i*u-n*r-s*l-a*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,a=e._z,i=e._w,r=this.dot(e);r<0&&(n=-n,s=-s,a=-a,i=-i,r=-r);let l=1-t;if(r<.9995){let c=Math.acos(r),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+a*t,this._w=this._w*l+i*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+a*t,this._w=this._w*l+i*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Zl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Zl.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6]*s,this.y=a[1]*t+a[4]*n+a[7]*s,this.z=a[2]*t+a[5]*n+a[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,a=e.elements,i=1/(a[3]*t+a[7]*n+a[11]*s+a[15]);return this.x=(a[0]*t+a[4]*n+a[8]*s+a[12])*i,this.y=(a[1]*t+a[5]*n+a[9]*s+a[13])*i,this.z=(a[2]*t+a[6]*n+a[10]*s+a[14])*i,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,a=e.x,i=e.y,r=e.z,l=e.w,c=2*(i*s-r*n),u=2*(r*t-a*s),d=2*(a*n-i*t);return this.x=t+l*c+i*d-r*u,this.y=n+l*u+r*c-a*d,this.z=s+l*d+a*u-i*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s,this.y=a[1]*t+a[5]*n+a[9]*s,this.z=a[2]*t+a[6]*n+a[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ge(this.x,e.x,t.x),this.y=ge(this.y,e.y,t.y),this.z=ge(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ge(this.x,e,t),this.y=ge(this.y,e,t),this.z=ge(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ge(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,a=e.z,i=t.x,r=t.y,l=t.z;return this.x=s*l-a*r,this.y=a*i-n*l,this.z=n*r-s*i,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ma.copy(this).projectOnVector(e),this.sub(ma)}reflect(e){return this.sub(ma.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ge(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ma=new U,Zl=new Je,pe=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,a,i,r,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,a,i,r,l,c)}set(e,t,n,s,a,i,r,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=r,u[3]=t,u[4]=a,u[5]=l,u[6]=n,u[7]=i,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,a=this.elements,i=n[0],r=n[3],l=n[6],c=n[1],u=n[4],d=n[7],m=n[2],f=n[5],x=n[8],v=s[0],A=s[3],P=s[6],C=s[1],R=s[4],E=s[7],k=s[2],D=s[5],T=s[8];return a[0]=i*v+r*C+l*k,a[3]=i*A+r*R+l*D,a[6]=i*P+r*E+l*T,a[1]=c*v+u*C+d*k,a[4]=c*A+u*R+d*D,a[7]=c*P+u*E+d*T,a[2]=m*v+f*C+x*k,a[5]=m*A+f*R+x*D,a[8]=m*P+f*E+x*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],i=e[4],r=e[5],l=e[6],c=e[7],u=e[8];return t*i*u-t*r*c-n*a*u+n*r*l+s*a*c-s*i*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],i=e[4],r=e[5],l=e[6],c=e[7],u=e[8],d=u*i-r*c,m=r*l-u*a,f=c*a-i*l,x=t*d+n*m+s*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/x;return e[0]=d*v,e[1]=(s*c-u*n)*v,e[2]=(r*n-s*i)*v,e[3]=m*v,e[4]=(u*t-s*l)*v,e[5]=(s*a-r*t)*v,e[6]=f*v,e[7]=(n*l-c*t)*v,e[8]=(i*t-n*a)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,a,i,r){let l=Math.cos(a),c=Math.sin(a);return this.set(n*l,n*c,-n*(l*i+c*r)+i+e,-s*c,s*l,-s*(-c*i+l*r)+r+t,0,0,1),this}scale(e,t){return ln("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ga.makeScale(e,t)),this}rotate(e){return ln("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ga.makeRotation(-e)),this}translate(e,t){return ln("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ga.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ga=new pe,Kl=new pe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jl=new pe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function jh(){let o={enabled:!0,workingColorSpace:yt,spaces:{},convert:function(s,a,i){return this.enabled===!1||a===i||!a||!i||(this.spaces[a].transfer===gr&&(s.r=ei(s.r),s.g=ei(s.g),s.b=ei(s.b)),this.spaces[a].primaries!==this.spaces[i].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[i].fromXYZ)),this.spaces[i].transfer===gr&&(s.r=cn(s.r),s.g=cn(s.g),s.b=cn(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Co?eo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,i){return s.copy(this.spaces[i].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return o.define({[yt]:{primaries:e,whitePoint:n,transfer:eo,toXYZ:Kl,fromXYZ:Jl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Oe},outputColorSpaceConfig:{drawingBufferColorSpace:Oe}},[Oe]:{primaries:e,whitePoint:n,transfer:gr,toXYZ:Kl,fromXYZ:Jl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Oe}}}),o}var tt=jh();function ei(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function cn(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}var Yi,br=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Yi===void 0&&(Yi=_r("canvas")),Yi.width=e.width,Yi.height=e.height;let s=Yi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Yi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=_r("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),a=s.data;for(let i=0;i<a.length;i++)a[i]=ei(a[i]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ei(t[n]/255)*255):t[n]=ei(t[n]);return{data:t,width:e.width,height:e.height}}else return Se("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},$h=0,vr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:$h++}),this.uuid=kt(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let i=0,r=s.length;i<r;i++)s[i].isDataTexture?a.push(ya(s[i].image)):a.push(ya(s[i]))}else a=ya(s);n.url=a}return t||(e.images[this.uuid]=n),n}};function ya(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?br.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(Se("Texture: Unable to serialize Texture."),{})}var Yh=0,xa=new U,Nt=class o extends xi{constructor(e=o.DEFAULT_IMAGE,t=o.DEFAULT_MAPPING,n=Ii,s=Ii,a=Sn,i=Es,r=Eo,l=To,c=o.DEFAULT_ANISOTROPY,u=Co){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yh++}),this.uuid=kt(),this.name="",this.source=new vr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=a,this.minFilter=i,this.anisotropy=c,this.format=r,this.internalFormat=null,this.type=l,this.offset=new ie(0,0),this.repeat=new ie(1,1),this.center=new ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(xa).x}get height(){return this.source.getSize(xa).y}get depth(){return this.source.getSize(xa).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Se(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Se(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==wo)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Li:e.x=e.x-Math.floor(e.x);break;case Ii:e.x=e.x<0?0:1;break;case Jn:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Li:e.y=e.y-Math.floor(e.y);break;case Ii:e.y=e.y<0?0:1;break;case Jn:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Nt.DEFAULT_IMAGE=null;Nt.DEFAULT_MAPPING=wo;Nt.DEFAULT_ANISOTROPY=1;var Mt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,a=this.w,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*s+i[12]*a,this.y=i[1]*t+i[5]*n+i[9]*s+i[13]*a,this.z=i[2]*t+i[6]*n+i[10]*s+i[14]*a,this.w=i[3]*t+i[7]*n+i[11]*s+i[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,a,l=e.elements,c=l[0],u=l[4],d=l[8],m=l[1],f=l[5],x=l[9],v=l[2],A=l[6],P=l[10];if(Math.abs(u-m)<.01&&Math.abs(d-v)<.01&&Math.abs(x-A)<.01){if(Math.abs(u+m)<.1&&Math.abs(d+v)<.1&&Math.abs(x+A)<.1&&Math.abs(c+f+P-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let R=(c+1)/2,E=(f+1)/2,k=(P+1)/2,D=(u+m)/4,T=(d+v)/4,y=(x+A)/4;return R>E&&R>k?R<.01?(n=0,s=.707106781,a=.707106781):(n=Math.sqrt(R),s=D/n,a=T/n):E>k?E<.01?(n=.707106781,s=0,a=.707106781):(s=Math.sqrt(E),n=D/s,a=y/s):k<.01?(n=.707106781,s=.707106781,a=0):(a=Math.sqrt(k),n=T/a,s=y/a),this.set(n,s,a,t),this}let C=Math.sqrt((A-x)*(A-x)+(d-v)*(d-v)+(m-u)*(m-u));return Math.abs(C)<.001&&(C=1),this.x=(A-x)/C,this.y=(d-v)/C,this.z=(m-u)/C,this.w=Math.acos((c+f+P-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ge(this.x,e.x,t.x),this.y=ge(this.y,e.y,t.y),this.z=ge(this.z,e.z,t.z),this.w=ge(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ge(this.x,e,t),this.y=ge(this.y,e,t),this.z=ge(this.z,e,t),this.w=ge(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ge(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var xe=class o{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,a,i,r,l,c,u,d,m,f,x,v,A){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,a,i,r,l,c,u,d,m,f,x,v,A)}set(e,t,n,s,a,i,r,l,c,u,d,m,f,x,v,A){let P=this.elements;return P[0]=e,P[4]=t,P[8]=n,P[12]=s,P[1]=a,P[5]=i,P[9]=r,P[13]=l,P[2]=c,P[6]=u,P[10]=d,P[14]=m,P[3]=f,P[7]=x,P[11]=v,P[15]=A,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new o().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Zi.setFromMatrixColumn(e,0).length(),a=1/Zi.setFromMatrixColumn(e,1).length(),i=1/Zi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*a,t[5]=n[5]*a,t[6]=n[6]*a,t[7]=0,t[8]=n[8]*i,t[9]=n[9]*i,t[10]=n[10]*i,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,a=e.z,i=Math.cos(n),r=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(a),d=Math.sin(a);if(e.order==="XYZ"){let m=i*u,f=i*d,x=r*u,v=r*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=f+x*c,t[5]=m-v*c,t[9]=-r*l,t[2]=v-m*c,t[6]=x+f*c,t[10]=i*l}else if(e.order==="YXZ"){let m=l*u,f=l*d,x=c*u,v=c*d;t[0]=m+v*r,t[4]=x*r-f,t[8]=i*c,t[1]=i*d,t[5]=i*u,t[9]=-r,t[2]=f*r-x,t[6]=v+m*r,t[10]=i*l}else if(e.order==="ZXY"){let m=l*u,f=l*d,x=c*u,v=c*d;t[0]=m-v*r,t[4]=-i*d,t[8]=x+f*r,t[1]=f+x*r,t[5]=i*u,t[9]=v-m*r,t[2]=-i*c,t[6]=r,t[10]=i*l}else if(e.order==="ZYX"){let m=i*u,f=i*d,x=r*u,v=r*d;t[0]=l*u,t[4]=x*c-f,t[8]=m*c+v,t[1]=l*d,t[5]=v*c+m,t[9]=f*c-x,t[2]=-c,t[6]=r*l,t[10]=i*l}else if(e.order==="YZX"){let m=i*l,f=i*c,x=r*l,v=r*c;t[0]=l*u,t[4]=v-m*d,t[8]=x*d+f,t[1]=d,t[5]=i*u,t[9]=-r*u,t[2]=-c*u,t[6]=f*d+x,t[10]=m-v*d}else if(e.order==="XZY"){let m=i*l,f=i*c,x=r*l,v=r*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=m*d+v,t[5]=i*u,t[9]=f*d-x,t[2]=x*d-f,t[6]=r*u,t[10]=v*d+m}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Zh,e,Kh)}lookAt(e,t,n){let s=this.elements;return mt.subVectors(e,t),mt.lengthSq()===0&&(mt.z=1),mt.normalize(),ui.crossVectors(n,mt),ui.lengthSq()===0&&(Math.abs(n.z)===1?mt.x+=1e-4:mt.z+=1e-4,mt.normalize(),ui.crossVectors(n,mt)),ui.normalize(),Hs.crossVectors(mt,ui),s[0]=ui.x,s[4]=Hs.x,s[8]=mt.x,s[1]=ui.y,s[5]=Hs.y,s[9]=mt.y,s[2]=ui.z,s[6]=Hs.z,s[10]=mt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,a=this.elements,i=n[0],r=n[4],l=n[8],c=n[12],u=n[1],d=n[5],m=n[9],f=n[13],x=n[2],v=n[6],A=n[10],P=n[14],C=n[3],R=n[7],E=n[11],k=n[15],D=s[0],T=s[4],y=s[8],g=s[12],h=s[1],p=s[5],b=s[9],_=s[13],M=s[2],I=s[6],B=s[10],W=s[14],z=s[3],L=s[7],O=s[11],Y=s[15];return a[0]=i*D+r*h+l*M+c*z,a[4]=i*T+r*p+l*I+c*L,a[8]=i*y+r*b+l*B+c*O,a[12]=i*g+r*_+l*W+c*Y,a[1]=u*D+d*h+m*M+f*z,a[5]=u*T+d*p+m*I+f*L,a[9]=u*y+d*b+m*B+f*O,a[13]=u*g+d*_+m*W+f*Y,a[2]=x*D+v*h+A*M+P*z,a[6]=x*T+v*p+A*I+P*L,a[10]=x*y+v*b+A*B+P*O,a[14]=x*g+v*_+A*W+P*Y,a[3]=C*D+R*h+E*M+k*z,a[7]=C*T+R*p+E*I+k*L,a[11]=C*y+R*b+E*B+k*O,a[15]=C*g+R*_+E*W+k*Y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],a=e[12],i=e[1],r=e[5],l=e[9],c=e[13],u=e[2],d=e[6],m=e[10],f=e[14],x=e[3],v=e[7],A=e[11],P=e[15],C=l*f-c*m,R=r*f-c*d,E=r*m-l*d,k=i*f-c*u,D=i*m-l*u,T=i*d-r*u;return t*(v*C-A*R+P*E)-n*(x*C-A*k+P*D)+s*(x*R-v*k+P*T)-a*(x*E-v*D+A*T)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],a=e[1],i=e[5],r=e[9],l=e[2],c=e[6],u=e[10];return t*(i*u-r*c)-n*(a*u-r*l)+s*(a*c-i*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],i=e[4],r=e[5],l=e[6],c=e[7],u=e[8],d=e[9],m=e[10],f=e[11],x=e[12],v=e[13],A=e[14],P=e[15],C=t*r-n*i,R=t*l-s*i,E=t*c-a*i,k=n*l-s*r,D=n*c-a*r,T=s*c-a*l,y=u*v-d*x,g=u*A-m*x,h=u*P-f*x,p=d*A-m*v,b=d*P-f*v,_=m*P-f*A,M=C*_-R*b+E*p+k*h-D*g+T*y;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/M;return e[0]=(r*_-l*b+c*p)*I,e[1]=(s*b-n*_-a*p)*I,e[2]=(v*T-A*D+P*k)*I,e[3]=(m*D-d*T-f*k)*I,e[4]=(l*h-i*_-c*g)*I,e[5]=(t*_-s*h+a*g)*I,e[6]=(A*E-x*T-P*R)*I,e[7]=(u*T-m*E+f*R)*I,e[8]=(i*b-r*h+c*y)*I,e[9]=(n*h-t*b-a*y)*I,e[10]=(x*D-v*E+P*C)*I,e[11]=(d*E-u*D-f*C)*I,e[12]=(r*g-i*p-l*y)*I,e[13]=(t*p-n*g+s*y)*I,e[14]=(v*R-x*k-A*C)*I,e[15]=(u*k-d*R+m*C)*I,this}scale(e){let t=this.elements,n=e.x,s=e.y,a=e.z;return t[0]*=n,t[4]*=s,t[8]*=a,t[1]*=n,t[5]*=s,t[9]*=a,t[2]*=n,t[6]*=s,t[10]*=a,t[3]*=n,t[7]*=s,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),a=1-n,i=e.x,r=e.y,l=e.z,c=a*i,u=a*r;return this.set(c*i+n,c*r-s*l,c*l+s*r,0,c*r+s*l,u*r+n,u*l-s*i,0,c*l-s*r,u*l+s*i,a*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,a,i){return this.set(1,n,a,0,e,1,i,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,a=t._x,i=t._y,r=t._z,l=t._w,c=a+a,u=i+i,d=r+r,m=a*c,f=a*u,x=a*d,v=i*u,A=i*d,P=r*d,C=l*c,R=l*u,E=l*d,k=n.x,D=n.y,T=n.z;return s[0]=(1-(v+P))*k,s[1]=(f+E)*k,s[2]=(x-R)*k,s[3]=0,s[4]=(f-E)*D,s[5]=(1-(m+P))*D,s[6]=(A+C)*D,s[7]=0,s[8]=(x+R)*T,s[9]=(A-C)*T,s[10]=(1-(m+v))*T,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let a=this.determinantAffine();if(a===0)return n.set(1,1,1),t.identity(),this;let i=Zi.set(s[0],s[1],s[2]).length(),r=Zi.set(s[4],s[5],s[6]).length(),l=Zi.set(s[8],s[9],s[10]).length();a<0&&(i=-i),Pt.copy(this);let c=1/i,u=1/r,d=1/l;return Pt.elements[0]*=c,Pt.elements[1]*=c,Pt.elements[2]*=c,Pt.elements[4]*=u,Pt.elements[5]*=u,Pt.elements[6]*=u,Pt.elements[8]*=d,Pt.elements[9]*=d,Pt.elements[10]*=d,t.setFromRotationMatrix(Pt),n.x=i,n.y=r,n.z=l,this}makePerspective(e,t,n,s,a,i,r=yi,l=!1){let c=this.elements,u=2*a/(t-e),d=2*a/(n-s),m=(t+e)/(t-e),f=(n+s)/(n-s),x,v;if(l)x=a/(i-a),v=i*a/(i-a);else if(r===yi)x=-(i+a)/(i-a),v=-2*i*a/(i-a);else if(r===Qn)x=-i/(i-a),v=-i*a/(i-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return c[0]=u,c[4]=0,c[8]=m,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,a,i,r=yi,l=!1){let c=this.elements,u=2/(t-e),d=2/(n-s),m=-(t+e)/(t-e),f=-(n+s)/(n-s),x,v;if(l)x=1/(i-a),v=i/(i-a);else if(r===yi)x=-2/(i-a),v=-(i+a)/(i-a);else if(r===Qn)x=-1/(i-a),v=-a/(i-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return c[0]=u,c[4]=0,c[8]=0,c[12]=m,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=x,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Zi=new U,Pt=new xe,Zh=new U(0,0,0),Kh=new U(1,1,1),ui=new U,Hs=new U,mt=new U,Ql=new xe,ec=new Je,St=class o{constructor(e=0,t=0,n=0,s=o.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,a=s[0],i=s[4],r=s[8],l=s[1],c=s[5],u=s[9],d=s[2],m=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(ge(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-i,a)):(this._x=Math.atan2(m,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ge(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(r,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,a),this._z=0);break;case"ZXY":this._x=Math.asin(ge(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-i,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-ge(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(m,f),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-i,c));break;case"YZX":this._z=Math.asin(ge(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,a)):(this._x=0,this._y=Math.atan2(r,f));break;case"XZY":this._z=Math.asin(-ge(i,-1,1)),Math.abs(i)<.9999999?(this._x=Math.atan2(m,c),this._y=Math.atan2(r,a)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Se("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ql.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ql,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ec.setFromEuler(this),this.setFromQuaternion(ec,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};St.DEFAULT_ORDER="XYZ";var wr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Jh=0,tc=new U,Ki=new Je,$t=new xe,Gs=new U,Un=new U,Qh=new U,ed=new Je,ic=new U(1,0,0),nc=new U(0,1,0),sc=new U(0,0,1),rc={type:"added"},td={type:"removed"},Ji={type:"childadded",child:null},_a={type:"childremoved",child:null},He=class o extends xi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jh++}),this.uuid=kt(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=o.DEFAULT_UP.clone();let e=new U,t=new St,n=new Je,s=new U(1,1,1);function a(){n.setFromEuler(t,!1)}function i(){t.setFromQuaternion(n,void 0,!1)}t._onChange(a),n._onChange(i),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new xe},normalMatrix:{value:new pe}}),this.matrix=new xe,this.matrixWorld=new xe,this.matrixAutoUpdate=o.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=o.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new wr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ki.setFromAxisAngle(e,t),this.quaternion.multiply(Ki),this}rotateOnWorldAxis(e,t){return Ki.setFromAxisAngle(e,t),this.quaternion.premultiply(Ki),this}rotateX(e){return this.rotateOnAxis(ic,e)}rotateY(e){return this.rotateOnAxis(nc,e)}rotateZ(e){return this.rotateOnAxis(sc,e)}translateOnAxis(e,t){return tc.copy(e).applyQuaternion(this.quaternion),this.position.add(tc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ic,e)}translateY(e){return this.translateOnAxis(nc,e)}translateZ(e){return this.translateOnAxis(sc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4($t.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Gs.copy(e):Gs.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Un.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$t.lookAt(Un,Gs,this.up):$t.lookAt(Gs,Un,this.up),this.quaternion.setFromRotationMatrix($t),s&&($t.extractRotation(s.matrixWorld),Ki.setFromRotationMatrix($t),this.quaternion.premultiply(Ki.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ie("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(rc),Ji.child=e,this.dispatchEvent(Ji),Ji.child=null):Ie("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(td),_a.child=e,this.dispatchEvent(_a),_a.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),$t.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),$t.multiply(e.parent.matrixWorld)),e.applyMatrix4($t),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(rc),Ji.child=e,this.dispatchEvent(Ji),Ji.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let i=this.children[n].getObjectByProperty(e,t);if(i!==void 0)return i}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let a=0,i=s.length;a<i;a++)s[a].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Un,e,Qh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Un,ed,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*n-a[8]*s,a[13]+=n-a[1]*t-a[5]*n-a[9]*s,a[14]+=s-a[2]*t-a[6]*n-a[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let a=this.children;for(let i=0,r=a.length;i<r;i++)a[i].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(r=>({...r,boundingBox:r.boundingBox?r.boundingBox.toJSON():void 0,boundingSphere:r.boundingSphere?r.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(r=>({...r})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(r,l){return r[l.uuid]===void 0&&(r[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(e.geometries,this.geometry);let r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){let l=r.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];a(e.shapes,d)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let r=[];for(let l=0,c=this.material.length;l<c;l++)r.push(a(e.materials,this.material[l]));s.material=r}else s.material=a(e.materials,this.material);if(this.children.length>0){s.children=[];for(let r=0;r<this.children.length;r++)s.children.push(this.children[r].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let r=0;r<this.animations.length;r++){let l=this.animations[r];s.animations.push(a(e.animations,l))}}if(t){let r=i(e.geometries),l=i(e.materials),c=i(e.textures),u=i(e.images),d=i(e.shapes),m=i(e.skeletons),f=i(e.animations),x=i(e.nodes);r.length>0&&(n.geometries=r),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),m.length>0&&(n.skeletons=m),f.length>0&&(n.animations=f),x.length>0&&(n.nodes=x)}return n.object=s,n;function i(r){let l=[];for(let c in r){let u=r[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};He.DEFAULT_UP=new U(0,1,0);He.DEFAULT_MATRIX_AUTO_UPDATE=!0;He.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ti=class extends He{constructor(){super(),this.isGroup=!0,this.type="Group"}};var tu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hi={h:0,s:0,l:0},Ws={h:0,s:0,l:0};function ba(o,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?o+(e-o)*6*t:t<1/2?e:t<2/3?o+(e-o)*6*(2/3-t):o}var de=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Oe){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=tt.workingColorSpace){return this.r=e,this.g=t,this.b=n,tt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=tt.workingColorSpace){if(e=No(e,1),t=ge(t,0,1),n=ge(n,0,1),t===0)this.r=this.g=this.b=n;else{let a=n<=.5?n*(1+t):n+t-n*t,i=2*n-a;this.r=ba(i,a,e+1/3),this.g=ba(i,a,e),this.b=ba(i,a,e-1/3)}return tt.colorSpaceToWorking(this,s),this}setStyle(e,t=Oe){function n(a){a!==void 0&&parseFloat(a)<1&&Se("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,i=s[1],r=s[2];switch(i){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(r))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(r))return n(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(r))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:Se("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=s[1],i=a.length;if(i===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(a,16),t);Se("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Oe){let n=tu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Se("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ei(e.r),this.g=ei(e.g),this.b=ei(e.b),this}copyLinearToSRGB(e){return this.r=cn(e.r),this.g=cn(e.g),this.b=cn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Oe){return tt.workingToColorSpace(Ke.copy(this),e),Math.round(ge(Ke.r*255,0,255))*65536+Math.round(ge(Ke.g*255,0,255))*256+Math.round(ge(Ke.b*255,0,255))}getHexString(e=Oe){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.workingToColorSpace(Ke.copy(this),t);let n=Ke.r,s=Ke.g,a=Ke.b,i=Math.max(n,s,a),r=Math.min(n,s,a),l,c,u=(r+i)/2;if(r===i)l=0,c=0;else{let d=i-r;switch(c=u<=.5?d/(i+r):d/(2-i-r),i){case n:l=(s-a)/d+(s<a?6:0);break;case s:l=(a-n)/d+2;break;case a:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=tt.workingColorSpace){return tt.workingToColorSpace(Ke.copy(this),t),e.r=Ke.r,e.g=Ke.g,e.b=Ke.b,e}getStyle(e=Oe){tt.workingToColorSpace(Ke.copy(this),e);let t=Ke.r,n=Ke.g,s=Ke.b;return e!==Oe?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(hi),this.setHSL(hi.h+e,hi.s+t,hi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(hi),e.getHSL(Ws);let n=Yn(hi.h,Ws.h,t),s=Yn(hi.s,Ws.s,t),a=Yn(hi.l,Ws.l,t);return this.setHSL(n,s,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,a=e.elements;return this.r=a[0]*t+a[3]*n+a[6]*s,this.g=a[1]*t+a[4]*n+a[7]*s,this.b=a[2]*t+a[5]*n+a[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ke=new de;de.NAMES=tu;var Ct=new U,Yt=new U,va=new U,Zt=new U,Qi=new U,en=new U,ac=new U,wa=new U,Ma=new U,Sa=new U,Aa=new Mt,Ta=new Mt,Ea=new Mt,gi=class o{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Ct.subVectors(e,t),s.cross(Ct);let a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(e,t,n,s,a){Ct.subVectors(s,t),Yt.subVectors(n,t),va.subVectors(e,t);let i=Ct.dot(Ct),r=Ct.dot(Yt),l=Ct.dot(va),c=Yt.dot(Yt),u=Yt.dot(va),d=i*c-r*r;if(d===0)return a.set(0,0,0),null;let m=1/d,f=(c*l-r*u)*m,x=(i*u-r*l)*m;return a.set(1-f-x,x,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Zt)===null?!1:Zt.x>=0&&Zt.y>=0&&Zt.x+Zt.y<=1}static getInterpolation(e,t,n,s,a,i,r,l){return this.getBarycoord(e,t,n,s,Zt)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Zt.x),l.addScaledVector(i,Zt.y),l.addScaledVector(r,Zt.z),l)}static getInterpolatedAttribute(e,t,n,s,a,i){return Aa.setScalar(0),Ta.setScalar(0),Ea.setScalar(0),Aa.fromBufferAttribute(e,t),Ta.fromBufferAttribute(e,n),Ea.fromBufferAttribute(e,s),i.setScalar(0),i.addScaledVector(Aa,a.x),i.addScaledVector(Ta,a.y),i.addScaledVector(Ea,a.z),i}static isFrontFacing(e,t,n,s){return Ct.subVectors(n,t),Yt.subVectors(e,t),Ct.cross(Yt).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ct.subVectors(this.c,this.b),Yt.subVectors(this.a,this.b),Ct.cross(Yt).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return o.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return o.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,a){return o.getInterpolation(e,this.a,this.b,this.c,t,n,s,a)}containsPoint(e){return o.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return o.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,a=this.c,i,r;Qi.subVectors(s,n),en.subVectors(a,n),wa.subVectors(e,n);let l=Qi.dot(wa),c=en.dot(wa);if(l<=0&&c<=0)return t.copy(n);Ma.subVectors(e,s);let u=Qi.dot(Ma),d=en.dot(Ma);if(u>=0&&d<=u)return t.copy(s);let m=l*d-u*c;if(m<=0&&l>=0&&u<=0&&l-u>0)return i=l/(l-u),t.copy(n).addScaledVector(Qi,i);Sa.subVectors(e,a);let f=Qi.dot(Sa),x=en.dot(Sa);if(x>=0&&f<=x)return t.copy(a);let v=f*c-l*x;if(v<=0&&c>=0&&x<=0)return r=c/(c-x),t.copy(n).addScaledVector(en,r);let A=u*x-f*d;if(A<=0&&d-u>=0&&f-x>=0)return ac.subVectors(a,s),r=(d-u)/(d-u+(f-x)),t.copy(s).addScaledVector(ac,r);let P=1/(A+v+m);return i=v*P,r=m*P,t.copy(n).addScaledVector(Qi,i).addScaledVector(en,r)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},it=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(It.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(It.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=It.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let a=n.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let i=0,r=a.count;i<r;i++)e.isMesh===!0?e.getVertexPosition(i,It):It.fromBufferAttribute(a,i),It.applyMatrix4(e.matrixWorld),this.expandByPoint(It);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),qs.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),qs.copy(n.boundingBox)),qs.applyMatrix4(e.matrixWorld),this.union(qs)}let s=e.children;for(let a=0,i=s.length;a<i;a++)this.expandByObject(s[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,It),It.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(zn),Xs.subVectors(this.max,zn),tn.subVectors(e.a,zn),nn.subVectors(e.b,zn),sn.subVectors(e.c,zn),di.subVectors(nn,tn),pi.subVectors(sn,nn),Ei.subVectors(tn,sn);let t=[0,-di.z,di.y,0,-pi.z,pi.y,0,-Ei.z,Ei.y,di.z,0,-di.x,pi.z,0,-pi.x,Ei.z,0,-Ei.x,-di.y,di.x,0,-pi.y,pi.x,0,-Ei.y,Ei.x,0];return!Ra(t,tn,nn,sn,Xs)||(t=[1,0,0,0,1,0,0,0,1],!Ra(t,tn,nn,sn,Xs))?!1:(js.crossVectors(di,pi),t=[js.x,js.y,js.z],Ra(t,tn,nn,sn,Xs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,It).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(It).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Kt[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Kt[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Kt[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Kt[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Kt[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Kt[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Kt[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Kt[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Kt),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Kt=[new U,new U,new U,new U,new U,new U,new U,new U],It=new U,qs=new it,tn=new U,nn=new U,sn=new U,di=new U,pi=new U,Ei=new U,zn=new U,Xs=new U,js=new U,Ri=new U;function Ra(o,e,t,n,s){for(let a=0,i=o.length-3;a<=i;a+=3){Ri.fromArray(o,a);let r=s.x*Math.abs(Ri.x)+s.y*Math.abs(Ri.y)+s.z*Math.abs(Ri.z),l=e.dot(Ri),c=t.dot(Ri),u=n.dot(Ri);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>r)return!1}return!0}var We=new U,$s=new ie,id=0,qe=class extends xi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:id++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Io,this.updateRanges=[],this.gpuType=Hr,this.version=0,this._normalizationScale=e!==void 0?Gr(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)$s.fromBufferAttribute(this,t),$s.applyMatrix3(e),this.setXY(t,$s.x,$s.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)We.fromBufferAttribute(this,t),We.applyMatrix3(e),this.setXYZ(t,We.x,We.y,We.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)We.fromBufferAttribute(this,t),We.applyMatrix4(e),this.setXYZ(t,We.x,We.y,We.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)We.fromBufferAttribute(this,t),We.applyNormalMatrix(e),this.setXYZ(t,We.x,We.y,We.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)We.fromBufferAttribute(this,t),We.transformDirection(e),this.setXYZ(t,We.x,We.y,We.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Lo(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ko(e,this.array)}};var Mr=class extends qe{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Sr=class extends qe{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var we=class extends qe{constructor(e,t,n){super(new Float32Array(e),t,n)}},nd=new it,Bn=new U,Pa=new U,dt=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):nd.setFromPoints(e).getCenter(n);let s=0;for(let a=0,i=e.length;a<i;a++)s=Math.max(s,n.distanceToSquared(e[a]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Bn.subVectors(e,this.center);let t=Bn.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Bn,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Pa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Bn.copy(e.center).add(Pa)),this.expandByPoint(Bn.copy(e.center).sub(Pa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},sd=0,wt=new xe,Ca=new He,rn=new U,gt=new it,Vn=new it,je=new U,ke=class o extends xi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sd++}),this.uuid=kt(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ph(e)?Sr:Mr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let a=new pe().getNormalMatrix(e);n.applyNormalMatrix(a),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return wt.makeRotationFromQuaternion(e),this.applyMatrix4(wt),this}rotateX(e){return wt.makeRotationX(e),this.applyMatrix4(wt),this}rotateY(e){return wt.makeRotationY(e),this.applyMatrix4(wt),this}rotateZ(e){return wt.makeRotationZ(e),this.applyMatrix4(wt),this}translate(e,t,n){return wt.makeTranslation(e,t,n),this.applyMatrix4(wt),this}scale(e,t,n){return wt.makeScale(e,t,n),this.applyMatrix4(wt),this}lookAt(e){return Ca.lookAt(e),Ca.updateMatrix(),this.applyMatrix4(Ca.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(rn).negate(),this.translate(rn.x,rn.y,rn.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,a=e.length;s<a;s++){let i=e[s];n.push(i.x,i.y,i.z||0)}this.setAttribute("position",new we(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let a=e[s];t.setXYZ(s,a.x,a.y,a.z||0)}e.length>t.count&&Se("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new it);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ie("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let a=t[n];gt.setFromBufferAttribute(a),this.morphTargetsRelative?(je.addVectors(this.boundingBox.min,gt.min),this.boundingBox.expandByPoint(je),je.addVectors(this.boundingBox.max,gt.max),this.boundingBox.expandByPoint(je)):(this.boundingBox.expandByPoint(gt.min),this.boundingBox.expandByPoint(gt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ie('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new dt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ie("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(gt.setFromBufferAttribute(e),t)for(let a=0,i=t.length;a<i;a++){let r=t[a];Vn.setFromBufferAttribute(r),this.morphTargetsRelative?(je.addVectors(gt.min,Vn.min),gt.expandByPoint(je),je.addVectors(gt.max,Vn.max),gt.expandByPoint(je)):(gt.expandByPoint(Vn.min),gt.expandByPoint(Vn.max))}gt.getCenter(n);let s=0;for(let a=0,i=e.count;a<i;a++)je.fromBufferAttribute(e,a),s=Math.max(s,n.distanceToSquared(je));if(t)for(let a=0,i=t.length;a<i;a++){let r=t[a],l=this.morphTargetsRelative;for(let c=0,u=r.count;c<u;c++)je.fromBufferAttribute(r,c),l&&(rn.fromBufferAttribute(e,c),je.add(rn)),s=Math.max(s,n.distanceToSquared(je))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ie('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ie("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,a=t.uv,i=this.getAttribute("tangent");(i===void 0||i.count!==n.count)&&(i=new qe(new Float32Array(4*n.count),4),this.setAttribute("tangent",i));let r=[],l=[],c=new Uint8Array(n.count);for(let g=0;g<n.count;g++)r[g]=new U,l[g]=new U;let u=new U,d=new U,m=new U,f=new ie,x=new ie,v=new ie,A=new U,P=new U;function C(g,h,p){c[g]=c[h]=c[p]=1,u.fromBufferAttribute(n,g),d.fromBufferAttribute(n,h),m.fromBufferAttribute(n,p),f.fromBufferAttribute(a,g),x.fromBufferAttribute(a,h),v.fromBufferAttribute(a,p),d.sub(u),m.sub(u),x.sub(f),v.sub(f);let b=1/(x.x*v.y-v.x*x.y);isFinite(b)&&(A.copy(d).multiplyScalar(v.y).addScaledVector(m,-x.y).multiplyScalar(b),P.copy(m).multiplyScalar(x.x).addScaledVector(d,-v.x).multiplyScalar(b),r[g].add(A),r[h].add(A),r[p].add(A),l[g].add(P),l[h].add(P),l[p].add(P))}let R=this.groups;R.length===0&&(R=[{start:0,count:e.count}]);for(let g=0,h=R.length;g<h;++g){let p=R[g],b=p.start,_=p.count;for(let M=b,I=b+_;M<I;M+=3)C(e.getX(M+0),e.getX(M+1),e.getX(M+2))}let E=new U,k=new U,D=new U,T=new U;function y(g){D.fromBufferAttribute(s,g),T.copy(D);let h=r[g];E.copy(h),E.sub(D.multiplyScalar(D.dot(h))).normalize(),k.crossVectors(T,h);let b=k.dot(l[g])<0?-1:1;i.setXYZW(g,E.x,E.y,E.z,b)}for(let g=0,h=n.count;g<h;++g)c[g]&&y(g);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new qe(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let m=0,f=n.count;m<f;m++)n.setXYZ(m,0,0,0);let s=new U,a=new U,i=new U,r=new U,l=new U,c=new U,u=new U,d=new U;if(e)for(let m=0,f=e.count;m<f;m+=3){let x=e.getX(m+0),v=e.getX(m+1),A=e.getX(m+2);s.fromBufferAttribute(t,x),a.fromBufferAttribute(t,v),i.fromBufferAttribute(t,A),u.subVectors(i,a),d.subVectors(s,a),u.cross(d),r.fromBufferAttribute(n,x),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,A),r.add(u),l.add(u),c.add(u),n.setXYZ(x,r.x,r.y,r.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(A,c.x,c.y,c.z)}else for(let m=0,f=t.count;m<f;m+=3)s.fromBufferAttribute(t,m+0),a.fromBufferAttribute(t,m+1),i.fromBufferAttribute(t,m+2),u.subVectors(i,a),d.subVectors(s,a),u.cross(d),n.setXYZ(m+0,u.x,u.y,u.z),n.setXYZ(m+1,u.x,u.y,u.z),n.setXYZ(m+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)je.fromBufferAttribute(e,t),je.normalize(),e.setXYZ(t,je.x,je.y,je.z)}toNonIndexed(){function e(r,l){let c=r.array,u=r.itemSize,d=r.normalized,m=new c.constructor(l.length*u),f=0,x=0;for(let v=0,A=l.length;v<A;v++){r.isInterleavedBufferAttribute?f=l[v]*r.data.stride+r.offset:f=l[v]*u;for(let P=0;P<u;P++)m[x++]=c[f++]}return new qe(m,u,d)}if(this.index===null)return Se("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new o,n=this.index.array,s=this.attributes;for(let r in s){let l=s[r],c=e(l,n);t.setAttribute(r,c)}let a=this.morphAttributes;for(let r in a){let l=[],c=a[r];for(let u=0,d=c.length;u<d;u++){let m=c[u],f=e(m,n);l.push(f)}t.morphAttributes[r]=l}t.morphTargetsRelative=this.morphTargetsRelative;let i=this.groups;for(let r=0,l=i.length;r<l;r++){let c=i[r];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,m=c.length;d<m;d++){let f=c[d];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,a=!0)}a&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let i=this.groups;i.length>0&&(e.data.groups=JSON.parse(JSON.stringify(i)));let r=this.boundingSphere;return r!==null&&(e.data.boundingSphere=r.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let a=e.morphAttributes;for(let c in a){let u=[],d=a[c];for(let m=0,f=d.length;m<f;m++)u.push(d[m].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let i=e.groups;for(let c=0,u=i.length;c<u;c++){let d=i[c];this.addGroup(d.start,d.count,d.materialIndex)}let r=e.boundingBox;r!==null&&(this.boundingBox=r.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},pn=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Io,this.updateRanges=[],this.version=0,this.uuid=kt()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,a=this.stride;s<a;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=oc(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=oc(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function oc(o){return o.buffer._uuid===void 0&&(o.buffer._uuid=kt()),o.byteOffset===0&&o.byteLength===o.buffer.byteLength?o.buffer._uuid:o.buffer._uuid+":"+o.byteOffset+":"+o.byteLength}var et=new U,fn=class o{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Gr(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)et.fromBufferAttribute(this,t),et.applyMatrix4(e),this.setXYZ(t,et.x,et.y,et.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)et.fromBufferAttribute(this,t),et.applyNormalMatrix(e),this.setXYZ(t,et.x,et.y,et.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)et.fromBufferAttribute(this,t),et.transformDirection(e),this.setXYZ(t,et.x,et.y,et.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),a=this._normalize(a)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=a,this}clone(e){if(e===void 0){to("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[s+a])}return new qe(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new o(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){to("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[s+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Lo(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ko(e,this.data.array)}},Ia=new U,rd=new U,ad=new pe,Ot=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Ia.subVectors(n,t).cross(rd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Ia),a=this.normal.dot(s);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let i=-(e.start.dot(this.normal)+this.constant)/a;return n===!0&&(i<0||i>1)?null:t.copy(e.start).addScaledVector(s,i)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ad.getNormalMatrix(e),s=this.coplanarPoint(Ia).applyMatrix4(e),a=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},od=0,nt=class extends xi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:od++}),this.uuid=kt(),this.name="",this.type="Material",this.blending=Hc,this.side=Ts,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wc,this.blendDst=qc,this.blendEquation=Gc,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new de(0,0,0),this.blendAlpha=0,this.depthFunc=xr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Jc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=yr,this.stencilZFail=yr,this.stencilZPass=yr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Se(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Se(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(a){let i=[];for(let r in a){let l=a[r];delete l.metadata,i.push(l)}return i}if(t){let a=s(e.textures),i=s(e.images);a.length>0&&(n.textures=a),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new de().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Ot().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ie().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ie().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let a=0;a!==s;++a)n[a]=t[a].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Jt=new U,Na=new U,Ys=new U,Zs=new U,Fi=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Jt)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Jt.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Jt.copy(this.origin).addScaledVector(this.direction,t),Jt.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Na.copy(e).add(t).multiplyScalar(.5),Ys.copy(t).sub(e).normalize(),Zs.copy(this.origin).sub(Na);let a=e.distanceTo(t)*.5,i=-this.direction.dot(Ys),r=Zs.dot(this.direction),l=-Zs.dot(Ys),c=Zs.lengthSq(),u=Math.abs(1-i*i),d,m,f,x;if(u>0)if(d=i*l-r,m=i*r-l,x=a*u,d>=0)if(m>=-x)if(m<=x){let v=1/u;d*=v,m*=v,f=d*(d+i*m+2*r)+m*(i*d+m+2*l)+c}else m=a,d=Math.max(0,-(i*m+r)),f=-d*d+m*(m+2*l)+c;else m=-a,d=Math.max(0,-(i*m+r)),f=-d*d+m*(m+2*l)+c;else m<=-x?(d=Math.max(0,-(-i*a+r)),m=d>0?-a:Math.min(Math.max(-a,-l),a),f=-d*d+m*(m+2*l)+c):m<=x?(d=0,m=Math.min(Math.max(-a,-l),a),f=m*(m+2*l)+c):(d=Math.max(0,-(i*a+r)),m=d>0?a:Math.min(Math.max(-a,-l),a),f=-d*d+m*(m+2*l)+c);else m=i>0?-a:a,d=Math.max(0,-(i*m+r)),f=-d*d+m*(m+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Na).addScaledVector(Ys,m),f}intersectSphere(e,t){if(e.radius<0)return null;Jt.subVectors(e.center,this.origin);let n=Jt.dot(this.direction),s=Jt.dot(Jt)-n*n,a=e.radius*e.radius;if(s>a)return null;let i=Math.sqrt(a-s),r=n-i,l=n+i;return l<0?null:r<0?this.at(l,t):this.at(r,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,a,i,r,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,m=this.origin;return c>=0?(n=(e.min.x-m.x)*c,s=(e.max.x-m.x)*c):(n=(e.max.x-m.x)*c,s=(e.min.x-m.x)*c),u>=0?(a=(e.min.y-m.y)*u,i=(e.max.y-m.y)*u):(a=(e.max.y-m.y)*u,i=(e.min.y-m.y)*u),n>i||a>s||((a>n||isNaN(n))&&(n=a),(i<s||isNaN(s))&&(s=i),d>=0?(r=(e.min.z-m.z)*d,l=(e.max.z-m.z)*d):(r=(e.max.z-m.z)*d,l=(e.min.z-m.z)*d),n>l||r>s)||((r>n||n!==n)&&(n=r),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Jt)!==null}intersectTriangle(e,t,n,s,a){let i=this.origin,r=this.direction,l=r.x,c=r.y,u=r.z,d=e.x-i.x,m=e.y-i.y,f=e.z-i.z,x=t.x-i.x,v=t.y-i.y,A=t.z-i.z,P=n.x-i.x,C=n.y-i.y,R=n.z-i.z,E=Math.abs(l),k=Math.abs(c),D=Math.abs(u),T,y,g,h,p,b,_,M,I,B,W,z;if(E>=k&&E>=D?(g=l,b=d,I=x,z=P,l>=0?(T=c,y=u,h=m,p=f,_=v,M=A,B=C,W=R):(T=u,y=c,h=f,p=m,_=A,M=v,B=R,W=C)):k>=D?(g=c,b=m,I=v,z=C,c>=0?(T=u,y=l,h=f,p=d,_=A,M=x,B=R,W=P):(T=l,y=u,h=d,p=f,_=x,M=A,B=P,W=R)):(g=u,b=f,I=A,z=R,u>=0?(T=l,y=c,h=d,p=m,_=x,M=v,B=P,W=C):(T=c,y=l,h=m,p=d,_=v,M=x,B=C,W=P)),g===0)return null;let L=T/g,O=y/g,Y=1/g,te=h-L*b,se=p-O*b,ce=_-L*I,Q=M-O*I,oe=B-L*z,S=W-O*z,w=oe*Q-S*ce,F=te*S-se*oe,G=ce*se-Q*te;if(s){if(w<0||F<0||G<0)return null}else if((w<0||F<0||G<0)&&(w>0||F>0||G>0))return null;let j=w+F+G;if(j===0)return null;let $=Y*(w*b+F*I+G*z);return(j>0?$<0:$>0)?null:this.at($/j,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},zt=class extends nt{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new de(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new St,this.combine=Vr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},lc=new xe,Pi=new Fi,Ks=new dt,cc=new U,Js=new U,Qs=new U,er=new U,La=new U,tr=new U,uc=new U,ir=new U,xt=class extends He{constructor(e=new ke,t=new zt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,i=s.length;a<i;a++){let r=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=a}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,a=n.morphAttributes.position,i=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let r=this.morphTargetInfluences;if(a&&r){tr.set(0,0,0);for(let l=0,c=a.length;l<c;l++){let u=r[l],d=a[l];u!==0&&(La.fromBufferAttribute(d,e),i?tr.addScaledVector(La,u):tr.addScaledVector(La.sub(t),u))}t.add(tr)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ks.copy(n.boundingSphere),Ks.applyMatrix4(a),Pi.copy(e.ray).recast(e.near),!(Ks.containsPoint(Pi.origin)===!1&&(Pi.intersectSphere(Ks,cc)===null||Pi.origin.distanceToSquared(cc)>(e.far-e.near)**2))&&(lc.copy(a).invert(),Pi.copy(e.ray).applyMatrix4(lc),!(n.boundingBox!==null&&Pi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Pi)))}_computeIntersections(e,t,n){let s,a=this.geometry,i=this.material,r=a.index,l=a.attributes.position,c=a.attributes.uv,u=a.attributes.uv1,d=a.attributes.normal,m=a.groups,f=a.drawRange;if(r!==null)if(Array.isArray(i))for(let x=0,v=m.length;x<v;x++){let A=m[x],P=i[A.materialIndex],C=Math.max(A.start,f.start),R=Math.min(r.count,Math.min(A.start+A.count,f.start+f.count));for(let E=C,k=R;E<k;E+=3){let D=r.getX(E),T=r.getX(E+1),y=r.getX(E+2);s=nr(this,P,e,n,c,u,d,D,T,y),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=A.materialIndex,t.push(s))}}else{let x=Math.max(0,f.start),v=Math.min(r.count,f.start+f.count);for(let A=x,P=v;A<P;A+=3){let C=r.getX(A),R=r.getX(A+1),E=r.getX(A+2);s=nr(this,i,e,n,c,u,d,C,R,E),s&&(s.faceIndex=Math.floor(A/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(i))for(let x=0,v=m.length;x<v;x++){let A=m[x],P=i[A.materialIndex],C=Math.max(A.start,f.start),R=Math.min(l.count,Math.min(A.start+A.count,f.start+f.count));for(let E=C,k=R;E<k;E+=3){let D=E,T=E+1,y=E+2;s=nr(this,P,e,n,c,u,d,D,T,y),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=A.materialIndex,t.push(s))}}else{let x=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let A=x,P=v;A<P;A+=3){let C=A,R=A+1,E=A+2;s=nr(this,i,e,n,c,u,d,C,R,E),s&&(s.faceIndex=Math.floor(A/3),t.push(s))}}}};function ld(o,e,t,n,s,a,i,r){let l;if(e.side===Vc?l=n.intersectTriangle(i,a,s,!0,r):l=n.intersectTriangle(s,a,i,e.side===Ts,r),l===null)return null;ir.copy(r),ir.applyMatrix4(o.matrixWorld);let c=t.ray.origin.distanceTo(ir);return c<t.near||c>t.far?null:{distance:c,point:ir.clone(),object:o}}function nr(o,e,t,n,s,a,i,r,l,c){o.getVertexPosition(r,Js),o.getVertexPosition(l,Qs),o.getVertexPosition(c,er);let u=ld(o,e,t,n,Js,Qs,er,uc);if(u){let d=new U;gi.getBarycoord(uc,Js,Qs,er,d),s&&(u.uv=gi.getInterpolatedAttribute(s,r,l,c,d,new ie)),a&&(u.uv1=gi.getInterpolatedAttribute(a,r,l,c,d,new ie)),i&&(u.normal=gi.getInterpolatedAttribute(i,r,l,c,d,new U),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let m={a:r,b:l,c,normal:new U,materialIndex:0};gi.getNormal(Js,Qs,er,m.normal),u.face=m,u.barycoord=d}return u}var Hn=new Mt,hc=new Mt,dc=new Mt,cd=new Mt,pc=new xe,sr=new U,ka=new dt,fc=new xe,Da=new Fi,es=class extends xt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ya,this.bindMatrix=new xe,this.bindMatrixInverse=new xe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new it),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,sr),this.boundingBox.expandByPoint(sr)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new dt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,sr),this.boundingSphere.expandByPoint(sr)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ka.copy(this.boundingSphere),ka.applyMatrix4(s),e.ray.intersectsSphere(ka)!==!1&&(fc.copy(s).invert(),Da.copy(e.ray).applyMatrix4(fc),!(this.boundingBox!==null&&Da.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Da)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Mt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let a=1/e.manhattanLength();a!==1/0?e.multiplyScalar(a):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Ya?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===$c?this.bindMatrixInverse.copy(this.bindMatrix).invert():Se("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;hc.fromBufferAttribute(s.attributes.skinIndex,e),dc.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Hn.copy(t),t.set(0,0,0,0)):(Hn.set(t.x,t.y,t.z,1),t.set(0,0,0)),Hn.applyMatrix4(this.bindMatrix);for(let a=0;a<4;a++){let i=dc.getComponent(a);if(i!==0){let r=hc.getComponent(a);pc.multiplyMatrices(n.bones[r].matrixWorld,n.boneInverses[r]),t.addScaledVector(cd.copy(Hn).applyMatrix4(pc),i)}}return t.isVector4&&(t.w=Hn.w),t.applyMatrix4(this.bindMatrixInverse)}},mn=class extends He{constructor(){super(),this.isBone=!0,this.type="Bone"}},ts=class extends Nt{constructor(e=null,t=1,n=1,s,a,i,r,l,c=un,u=un,d,m){super(null,i,r,l,c,u,s,a,d,m),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},mc=new xe,ud=new xe,is=class o{constructor(e=[],t=[]){this.uuid=kt(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Se("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new xe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new xe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let a=0,i=e.length;a<i;a++){let r=e[a]?e[a].matrixWorld:ud;mc.multiplyMatrices(r,t[a]),mc.toArray(n,a*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new o(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ts(t,e,e,Eo,Hr);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let a=e.bones[n],i=t[a];i===void 0&&(Se("Skeleton: No bone found with UUID:",a),i=new mn),this.bones.push(i),this.boneInverses.push(new xe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,a=t.length;s<a;s++){let i=t[s];e.bones.push(i.uuid);let r=n[s];e.boneInverses.push(r.toArray())}return e}},ii=class extends qe{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},an=new xe,gc=new xe,rr=[],yc=new it,hd=new xe,Gn=new xt,Wn=new dt,ns=class extends xt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ii(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,hd)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new it),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,an),yc.copy(e.boundingBox).applyMatrix4(an),this.boundingBox.union(yc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new dt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,an),Wn.copy(e.boundingSphere).applyMatrix4(an),this.boundingSphere.union(Wn)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,a=n.length+1,i=e*a+1;for(let r=0;r<n.length;r++)n[r]=s[i+r]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Gn.geometry=this.geometry,Gn.material=this.material,Gn.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wn.copy(this.boundingSphere),Wn.applyMatrix4(n),e.ray.intersectsSphere(Wn)!==!1))for(let a=0;a<s;a++){this.getMatrixAt(a,an),gc.multiplyMatrices(n,an),Gn.matrixWorld=gc,Gn.raycast(e,rr);for(let i=0,r=rr.length;i<r;i++){let l=rr[i];l.instanceId=a,l.object=this,t.push(l)}rr.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ii(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ts(new Float32Array(s*this.count),s,this.count,Zc,Hr));let a=this.morphTexture.source.data.data,i=0;for(let c=0;c<n.length;c++)i+=n[c];let r=this.geometry.morphTargetsRelative?1:1-i,l=s*e;return a[l]=r,a.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ci=new dt,dd=new ie(.5,.5),ar=new U,Ar=class{constructor(e=new Ot,t=new Ot,n=new Ot,s=new Ot,a=new Ot,i=new Ot){this.planes=[e,t,n,s,a,i]}set(e,t,n,s,a,i){let r=this.planes;return r[0].copy(e),r[1].copy(t),r[2].copy(n),r[3].copy(s),r[4].copy(a),r[5].copy(i),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=yi,n=!1){let s=this.planes,a=e.elements,i=a[0],r=a[1],l=a[2],c=a[3],u=a[4],d=a[5],m=a[6],f=a[7],x=a[8],v=a[9],A=a[10],P=a[11],C=a[12],R=a[13],E=a[14],k=a[15];if(s[0].setComponents(c-i,f-u,P-x,k-C).normalize(),s[1].setComponents(c+i,f+u,P+x,k+C).normalize(),s[2].setComponents(c+r,f+d,P+v,k+R).normalize(),s[3].setComponents(c-r,f-d,P-v,k-R).normalize(),n)s[4].setComponents(l,m,A,E).normalize(),s[5].setComponents(c-l,f-m,P-A,k-E).normalize();else if(s[4].setComponents(c-l,f-m,P-A,k-E).normalize(),t===yi)s[5].setComponents(c+l,f+m,P+A,k+E).normalize();else if(t===Qn)s[5].setComponents(l,m,A,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ci.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ci.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ci)}intersectsSprite(e){Ci.center.set(0,0,0);let t=dd.distanceTo(e.center);return Ci.radius=.7071067811865476+t,Ci.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ci)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ar.x=s.normal.x>0?e.max.x:e.min.x,ar.y=s.normal.y>0?e.max.y:e.min.y,ar.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ar)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Bt=class extends nt{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new de(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Tr=new U,Er=new U,xc=new xe,qn=new Fi,or=new dt,Fa=new U,_c=new U,Oi=class extends He{constructor(e=new ke,t=new Bt){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,a=t.count;s<a;s++)Tr.fromBufferAttribute(t,s-1),Er.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Tr.distanceTo(Er);e.setAttribute("lineDistance",new we(n,1))}else Se("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,a=e.params.Line.threshold,i=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),or.copy(n.boundingSphere),or.applyMatrix4(s),or.radius+=a,e.ray.intersectsSphere(or)===!1)return;xc.copy(s).invert(),qn.copy(e.ray).applyMatrix4(xc);let r=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=r*r,c=this.isLineSegments?2:1,u=n.index,m=n.attributes.position;if(u!==null){let f=Math.max(0,i.start),x=Math.min(u.count,i.start+i.count);for(let v=f,A=x-1;v<A;v+=c){let P=u.getX(v),C=u.getX(v+1),R=lr(this,e,qn,l,P,C,v);R&&t.push(R)}if(this.isLineLoop){let v=u.getX(x-1),A=u.getX(f),P=lr(this,e,qn,l,v,A,x-1);P&&t.push(P)}}else{let f=Math.max(0,i.start),x=Math.min(m.count,i.start+i.count);for(let v=f,A=x-1;v<A;v+=c){let P=lr(this,e,qn,l,v,v+1,v);P&&t.push(P)}if(this.isLineLoop){let v=lr(this,e,qn,l,x-1,f,x-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,i=s.length;a<i;a++){let r=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=a}}}}};function lr(o,e,t,n,s,a,i){let r=o.geometry.attributes.position;if(Tr.fromBufferAttribute(r,s),Er.fromBufferAttribute(r,a),t.distanceSqToSegment(Tr,Er,Fa,_c)>n)return;Fa.applyMatrix4(o.matrixWorld);let c=e.ray.origin.distanceTo(Fa);if(!(c<e.near||c>e.far))return{distance:c,point:_c.clone().applyMatrix4(o.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:o}}var bc=new U,vc=new U,_i=class extends Oi{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,a=t.count;s<a;s+=2)bc.fromBufferAttribute(t,s),vc.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+bc.distanceTo(vc);e.setAttribute("lineDistance",new we(n,1))}else Se("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ss=class extends Oi{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Lt=class extends nt{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new de(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},wc=new xe,io=new Fi,cr=new dt,ur=new U,ni=class extends He{constructor(e=new ke,t=new Lt){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,a=e.params.Points.threshold,i=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),cr.copy(n.boundingSphere),cr.applyMatrix4(s),cr.radius+=a,e.ray.intersectsSphere(cr)===!1)return;wc.copy(s).invert(),io.copy(e.ray).applyMatrix4(wc);let r=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=r*r,c=n.index,d=n.attributes.position;if(c!==null){let m=Math.max(0,i.start),f=Math.min(c.count,i.start+i.count);for(let x=m,v=f;x<v;x++){let A=c.getX(x);ur.fromBufferAttribute(d,A),Mc(ur,A,l,s,e,t,this)}}else{let m=Math.max(0,i.start),f=Math.min(d.count,i.start+i.count);for(let x=m,v=f;x<v;x++)ur.fromBufferAttribute(d,x),Mc(ur,x,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,i=s.length;a<i;a++){let r=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=a}}}}};function Mc(o,e,t,n,s,a,i){let r=io.distanceSqToPoint(o);if(r<t){let l=new U;io.closestPointToPoint(o,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;a.push({distance:c,distanceToRay:Math.sqrt(r),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:i})}}var rs=class o extends ke{constructor(e=1,t=1,n=1,s=1,a=1,i=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:a,depthSegments:i};let r=this;s=Math.floor(s),a=Math.floor(a),i=Math.floor(i);let l=[],c=[],u=[],d=[],m=0,f=0;x("z","y","x",-1,-1,n,t,e,i,a,0),x("z","y","x",1,-1,n,t,-e,i,a,1),x("x","z","y",1,1,e,n,t,s,i,2),x("x","z","y",1,-1,e,n,-t,s,i,3),x("x","y","z",1,-1,e,t,n,s,a,4),x("x","y","z",-1,-1,e,t,-n,s,a,5),this.setIndex(l),this.setAttribute("position",new we(c,3)),this.setAttribute("normal",new we(u,3)),this.setAttribute("uv",new we(d,2));function x(v,A,P,C,R,E,k,D,T,y,g){let h=E/T,p=k/y,b=E/2,_=k/2,M=D/2,I=T+1,B=y+1,W=0,z=0,L=new U;for(let O=0;O<B;O++){let Y=O*p-_;for(let te=0;te<I;te++){let se=te*h-b;L[v]=se*C,L[A]=Y*R,L[P]=M,c.push(L.x,L.y,L.z),L[v]=0,L[A]=0,L[P]=D>0?1:-1,u.push(L.x,L.y,L.z),d.push(te/T),d.push(1-O/y),W+=1}}for(let O=0;O<y;O++)for(let Y=0;Y<T;Y++){let te=m+Y+I*O,se=m+Y+I*(O+1),ce=m+(Y+1)+I*(O+1),Q=m+(Y+1)+I*O;l.push(te,se,Q),l.push(se,ce,Q),z+=6}r.addGroup(f,z,g),f+=z,m+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new o(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var gn=class o extends ke{constructor(e=1,t=1,n=1,s=32,a=1,i=!1,r=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:a,openEnded:i,thetaStart:r,thetaLength:l};let c=this;s=Math.floor(s),a=Math.floor(a);let u=[],d=[],m=[],f=[],x=0,v=[],A=n/2,P=0;C(),i===!1&&(e>0&&R(!0),t>0&&R(!1)),this.setIndex(u),this.setAttribute("position",new we(d,3)),this.setAttribute("normal",new we(m,3)),this.setAttribute("uv",new we(f,2));function C(){let E=new U,k=new U,D=0,T=(t-e)/n;for(let y=0;y<=a;y++){let g=[],h=y/a,p=h*(t-e)+e;for(let b=0;b<=s;b++){let _=b/s,M=_*l+r,I=Math.sin(M),B=Math.cos(M);k.x=p*I,k.y=-h*n+A,k.z=p*B,d.push(k.x,k.y,k.z),E.set(I,T,B).normalize(),m.push(E.x,E.y,E.z),f.push(_,1-h),g.push(x++)}v.push(g)}for(let y=0;y<s;y++)for(let g=0;g<a;g++){let h=v[g][y],p=v[g+1][y],b=v[g+1][y+1],_=v[g][y+1];(e>0||g!==0)&&(u.push(h,p,_),D+=3),(t>0||g!==a-1)&&(u.push(p,b,_),D+=3)}c.addGroup(P,D,0),P+=D}function R(E){let k=x,D=new ie,T=new U,y=0,g=E===!0?e:t,h=E===!0?1:-1;for(let b=1;b<=s;b++)d.push(0,A*h,0),m.push(0,h,0),f.push(.5,.5),x++;let p=x;for(let b=0;b<=s;b++){let M=b/s*l+r,I=Math.cos(M),B=Math.sin(M);T.x=g*B,T.y=A*h,T.z=g*I,d.push(T.x,T.y,T.z),m.push(0,h,0),D.x=I*.5+.5,D.y=B*.5*h+.5,f.push(D.x,D.y),x++}for(let b=0;b<s;b++){let _=k+b,M=p+b;E===!0?u.push(M,M+1,_):u.push(M+1,M,_),y+=3}c.addGroup(P,y,E===!0?1:2),P+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new o(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},as=class o extends gn{constructor(e=1,t=1,n=32,s=1,a=!1,i=0,r=Math.PI*2){super(0,e,t,n,s,a,i,r),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:a,thetaStart:i,thetaLength:r}}static fromJSON(e){return new o(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Rr=class o extends ke{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let a=[],i=[];r(s),c(n),u(),this.setAttribute("position",new we(a,3)),this.setAttribute("normal",new we(a.slice(),3)),this.setAttribute("uv",new we(i,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function r(C){let R=new U,E=new U,k=new U;for(let D=0;D<t.length;D+=3)f(t[D+0],R),f(t[D+1],E),f(t[D+2],k),l(R,E,k,C)}function l(C,R,E,k){let D=k+1,T=[];for(let y=0;y<=D;y++){T[y]=[];let g=C.clone().lerp(E,y/D),h=R.clone().lerp(E,y/D),p=D-y;for(let b=0;b<=p;b++)b===0&&y===D?T[y][b]=g:T[y][b]=g.clone().lerp(h,b/p)}for(let y=0;y<D;y++)for(let g=0;g<2*(D-y)-1;g++){let h=Math.floor(g/2);g%2===0?(m(T[y][h+1]),m(T[y+1][h]),m(T[y][h])):(m(T[y][h+1]),m(T[y+1][h+1]),m(T[y+1][h]))}}function c(C){let R=new U;for(let E=0;E<a.length;E+=3)R.x=a[E+0],R.y=a[E+1],R.z=a[E+2],R.normalize().multiplyScalar(C),a[E+0]=R.x,a[E+1]=R.y,a[E+2]=R.z}function u(){let C=new U;for(let R=0;R<a.length;R+=3){C.x=a[R+0],C.y=a[R+1],C.z=a[R+2];let E=A(C)/2/Math.PI+.5,k=P(C)/Math.PI+.5;i.push(E,1-k)}x(),d()}function d(){for(let C=0;C<i.length;C+=6){let R=i[C+0],E=i[C+2],k=i[C+4],D=Math.max(R,E,k),T=Math.min(R,E,k);D>.9&&T<.1&&(R<.2&&(i[C+0]+=1),E<.2&&(i[C+2]+=1),k<.2&&(i[C+4]+=1))}}function m(C){a.push(C.x,C.y,C.z)}function f(C,R){let E=C*3;R.x=e[E+0],R.y=e[E+1],R.z=e[E+2]}function x(){let C=new U,R=new U,E=new U,k=new U,D=new ie,T=new ie,y=new ie;for(let g=0,h=0;g<a.length;g+=9,h+=6){C.set(a[g+0],a[g+1],a[g+2]),R.set(a[g+3],a[g+4],a[g+5]),E.set(a[g+6],a[g+7],a[g+8]),D.set(i[h+0],i[h+1]),T.set(i[h+2],i[h+3]),y.set(i[h+4],i[h+5]),k.copy(C).add(R).add(E).divideScalar(3);let p=A(k);v(D,h+0,C,p),v(T,h+2,R,p),v(y,h+4,E,p)}}function v(C,R,E,k){k<0&&C.x===1&&(i[R]=C.x-1),E.x===0&&E.z===0&&(i[R]=k/2/Math.PI+.5)}function A(C){return Math.atan2(C.z,-C.x)}function P(C){return Math.atan2(-C.y,Math.sqrt(C.x*C.x+C.z*C.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new o(e.vertices,e.indices,e.radius,e.detail)}};var _t=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Se("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),a=0;t.push(0);for(let i=1;i<=e;i++)n=this.getPoint(i/e),a+=n.distanceTo(s),t.push(a),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,a=n.length,i;t?i=t:i=e*n[a-1];let r=0,l=a-1,c;for(;r<=l;)if(s=Math.floor(r+(l-r)/2),c=n[s]-i,c<0)r=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===i)return s/(a-1);let u=n[s],m=n[s+1]-u,f=(i-u)/m;return(s+f)/(a-1)}getTangent(e,t){let s=e-1e-4,a=e+1e-4;s<0&&(s=0),a>1&&(a=1);let i=this.getPoint(s),r=this.getPoint(a),l=t||(i.isVector2?new ie:new U);return l.copy(r).sub(i).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,s=[],a=[],i=[],r=new U,l=new xe;for(let f=0;f<=e;f++){let x=f/e;s[f]=this.getTangentAt(x,new U)}a[0]=new U,i[0]=new U;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),m=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),m<=c&&n.set(0,0,1),r.crossVectors(s[0],n).normalize(),a[0].crossVectors(s[0],r),i[0].crossVectors(s[0],a[0]);for(let f=1;f<=e;f++){if(a[f]=a[f-1].clone(),i[f]=i[f-1].clone(),r.crossVectors(s[f-1],s[f]),r.length()>Number.EPSILON){r.normalize();let x=Math.acos(ge(s[f-1].dot(s[f]),-1,1));a[f].applyMatrix4(l.makeRotationAxis(r,x))}i[f].crossVectors(s[f],a[f])}if(t===!0){let f=Math.acos(ge(a[0].dot(a[e]),-1,1));f/=e,s[0].dot(r.crossVectors(a[0],a[e]))>0&&(f=-f);for(let x=1;x<=e;x++)a[x].applyMatrix4(l.makeRotationAxis(s[x],f*x)),i[x].crossVectors(s[x],a[x])}return{tangents:s,normals:a,binormals:i}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},yn=class extends _t{constructor(e=0,t=0,n=1,s=1,a=0,i=Math.PI*2,r=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=a,this.aEndAngle=i,this.aClockwise=r,this.aRotation=l}getPoint(e,t=new ie){let n=t,s=Math.PI*2,a=this.aEndAngle-this.aStartAngle,i=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=s;for(;a>s;)a-=s;a<Number.EPSILON&&(i?a=0:a=s),this.aClockwise===!0&&!i&&(a===s?a=-s:a=a-s);let r=this.aStartAngle+e*a,l=this.aX+this.xRadius*Math.cos(r),c=this.aY+this.yRadius*Math.sin(r);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),m=l-this.aX,f=c-this.aY;l=m*u-f*d+this.aX,c=m*d+f*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Pr=class extends yn{constructor(e,t,n,s,a,i){super(e,t,n,n,s,a,i),this.isArcCurve=!0,this.type="ArcCurve"}};function Do(){let o=0,e=0,t=0,n=0;function s(a,i,r,l){o=a,e=r,t=-3*a+3*i-2*r-l,n=2*a-2*i+r+l}return{initCatmullRom:function(a,i,r,l,c){s(i,r,c*(r-a),c*(l-i))},initNonuniformCatmullRom:function(a,i,r,l,c,u,d){let m=(i-a)/c-(r-a)/(c+u)+(r-i)/u,f=(r-i)/u-(l-i)/(u+d)+(l-r)/d;m*=u,f*=u,s(i,r,m,f)},calc:function(a){let i=a*a,r=i*a;return o+e*a+t*i+n*r}}}var Sc=new U,Ac=new U,Oa=new Do,Ua=new Do,za=new Do,Cr=class extends _t{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new U){let n=t,s=this.points,a=s.length,i=(a-(this.closed?0:1))*e,r=Math.floor(i),l=i-r;this.closed?r+=r>0?0:(Math.floor(Math.abs(r)/a)+1)*a:l===0&&r===a-1&&(r=a-2,l=1);let c,u;this.closed||r>0?c=s[(r-1)%a]:(Ac.subVectors(s[0],s[1]).add(s[0]),c=Ac);let d=s[r%a],m=s[(r+1)%a];if(this.closed||r+2<a?u=s[(r+2)%a]:(Sc.subVectors(s[a-1],s[a-2]).add(s[a-1]),u=Sc),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(d),f),v=Math.pow(d.distanceToSquared(m),f),A=Math.pow(m.distanceToSquared(u),f);v<1e-4&&(v=1),x<1e-4&&(x=v),A<1e-4&&(A=v),Oa.initNonuniformCatmullRom(c.x,d.x,m.x,u.x,x,v,A),Ua.initNonuniformCatmullRom(c.y,d.y,m.y,u.y,x,v,A),za.initNonuniformCatmullRom(c.z,d.z,m.z,u.z,x,v,A)}else this.curveType==="catmullrom"&&(Oa.initCatmullRom(c.x,d.x,m.x,u.x,this.tension),Ua.initCatmullRom(c.y,d.y,m.y,u.y,this.tension),za.initCatmullRom(c.z,d.z,m.z,u.z,this.tension));return n.set(Oa.calc(l),Ua.calc(l),za.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new U().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Tc(o,e,t,n,s){let a=(n-e)*.5,i=(s-t)*.5,r=o*o,l=o*r;return(2*t-2*n+a+i)*l+(-3*t+3*n-2*a-i)*r+a*o+t}function pd(o,e){let t=1-o;return t*t*e}function fd(o,e){return 2*(1-o)*o*e}function md(o,e){return o*o*e}function Zn(o,e,t,n){return pd(o,e)+fd(o,t)+md(o,n)}function gd(o,e){let t=1-o;return t*t*t*e}function yd(o,e){let t=1-o;return 3*t*t*o*e}function xd(o,e){return 3*(1-o)*o*o*e}function _d(o,e){return o*o*o*e}function Kn(o,e,t,n,s){return gd(o,e)+yd(o,t)+xd(o,n)+_d(o,s)}var os=class extends _t{constructor(e=new ie,t=new ie,n=new ie,s=new ie){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ie){let n=t,s=this.v0,a=this.v1,i=this.v2,r=this.v3;return n.set(Kn(e,s.x,a.x,i.x,r.x),Kn(e,s.y,a.y,i.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ir=class extends _t{constructor(e=new U,t=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new U){let n=t,s=this.v0,a=this.v1,i=this.v2,r=this.v3;return n.set(Kn(e,s.x,a.x,i.x,r.x),Kn(e,s.y,a.y,i.y,r.y),Kn(e,s.z,a.z,i.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ls=class extends _t{constructor(e=new ie,t=new ie){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ie){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ie){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Nr=class extends _t{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},cs=class extends _t{constructor(e=new ie,t=new ie,n=new ie){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ie){let n=t,s=this.v0,a=this.v1,i=this.v2;return n.set(Zn(e,s.x,a.x,i.x),Zn(e,s.y,a.y,i.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Lr=class extends _t{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,s=this.v0,a=this.v1,i=this.v2;return n.set(Zn(e,s.x,a.x,i.x),Zn(e,s.y,a.y,i.y),Zn(e,s.z,a.z,i.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},us=class extends _t{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ie){let n=t,s=this.points,a=(s.length-1)*e,i=Math.floor(a),r=a-i,l=s[i===0?i:i-1],c=s[i],u=s[i>s.length-2?s.length-1:i+1],d=s[i>s.length-3?s.length-1:i+2];return n.set(Tc(r,l.x,c.x,u.x,d.x),Tc(r,l.y,c.y,u.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ie().fromArray(s))}return this}},no=Object.freeze({__proto__:null,ArcCurve:Pr,CatmullRomCurve3:Cr,CubicBezierCurve:os,CubicBezierCurve3:Ir,EllipseCurve:yn,LineCurve:ls,LineCurve3:Nr,QuadraticBezierCurve:cs,QuadraticBezierCurve3:Lr,SplineCurve:us}),kr=class extends _t{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new no[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),a=0;for(;a<s.length;){if(s[a]>=n){let i=s[a]-n,r=this.curves[a],l=r.getLength(),c=l===0?0:1-i/l;return r.getPointAt(c,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,a=this.curves;s<a.length;s++){let i=a[s],r=i.isEllipseCurve?e*2:i.isLineCurve||i.isLineCurve3?1:i.isSplineCurve?e*i.points.length:e,l=i.getPoints(r);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new no[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ui=class extends kr{constructor(e){super(),this.type="Path",this.currentPoint=new ie,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ls(this.currentPoint.clone(),new ie(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let a=new cs(this.currentPoint.clone(),new ie(e,t),new ie(n,s));return this.curves.push(a),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,a,i){let r=new os(this.currentPoint.clone(),new ie(e,t),new ie(n,s),new ie(a,i));return this.curves.push(r),this.currentPoint.set(a,i),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new us(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,a,i){let r=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+r,t+l,n,s,a,i),this}absarc(e,t,n,s,a,i){return this.absellipse(e,t,n,n,s,a,i),this}ellipse(e,t,n,s,a,i,r,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,s,a,i,r,l),this}absellipse(e,t,n,s,a,i,r,l){let c=new yn(e,t,n,s,a,i,r,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},xn=class extends Ui{constructor(e){super(e),this.uuid=kt(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Ui().fromJSON(s))}return this}};function bd(o,e,t=2){let n=e&&e.length,s=n?e[0]*t:o.length,a=iu(o,0,s,t,!0),i=[];if(!a||a.next===a.prev)return i;let r,l,c;if(n&&(a=Ad(o,e,a,t)),o.length>80*t){r=o[0],l=o[1];let u=r,d=l;for(let m=t;m<s;m+=t){let f=o[m],x=o[m+1];f<r&&(r=f),x<l&&(l=x),f>u&&(u=f),x>d&&(d=x)}c=Math.max(u-r,d-l),c=c!==0?32767/c:0}return hs(a,i,t,r,l,c,0),i}function iu(o,e,t,n,s){let a;if(s===Fd(o,e,t,n)>0)for(let i=e;i<t;i+=n)a=Ec(i/n|0,o[i],o[i+1],a);else for(let i=t-n;i>=e;i-=n)a=Ec(i/n|0,o[i],o[i+1],a);return a&&_n(a,a.next)&&(ps(a),a=a.next),a}function zi(o,e){if(!o)return o;e||(e=o);let t=o,n;do if(n=!1,!t.steiner&&(_n(t,t.next)||Le(t.prev,t,t.next)===0)){if(ps(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function hs(o,e,t,n,s,a,i){if(!o)return;!i&&a&&Cd(o,n,s,a);let r=o;for(;o.prev!==o.next;){let l=o.prev,c=o.next;if(a?wd(o,n,s,a):vd(o)){e.push(l.i,o.i,c.i),ps(o),o=c.next,r=c.next;continue}if(o=c,o===r){i?i===1?(o=Md(zi(o),e),hs(o,e,t,n,s,a,2)):i===2&&Sd(o,e,t,n,s,a):hs(zi(o),e,t,n,s,a,1);break}}}function vd(o){let e=o.prev,t=o,n=o.next;if(Le(e,t,n)>=0)return!1;let s=e.x,a=t.x,i=n.x,r=e.y,l=t.y,c=n.y,u=Math.min(s,a,i),d=Math.min(r,l,c),m=Math.max(s,a,i),f=Math.max(r,l,c),x=n.next;for(;x!==e;){if(x.x>=u&&x.x<=m&&x.y>=d&&x.y<=f&&Xn(s,r,a,l,i,c,x.x,x.y)&&Le(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function wd(o,e,t,n){let s=o.prev,a=o,i=o.next;if(Le(s,a,i)>=0)return!1;let r=s.x,l=a.x,c=i.x,u=s.y,d=a.y,m=i.y,f=Math.min(r,l,c),x=Math.min(u,d,m),v=Math.max(r,l,c),A=Math.max(u,d,m),P=so(f,x,e,t,n),C=so(v,A,e,t,n),R=o.prevZ,E=o.nextZ;for(;R&&R.z>=P&&E&&E.z<=C;){if(R.x>=f&&R.x<=v&&R.y>=x&&R.y<=A&&R!==s&&R!==i&&Xn(r,u,l,d,c,m,R.x,R.y)&&Le(R.prev,R,R.next)>=0||(R=R.prevZ,E.x>=f&&E.x<=v&&E.y>=x&&E.y<=A&&E!==s&&E!==i&&Xn(r,u,l,d,c,m,E.x,E.y)&&Le(E.prev,E,E.next)>=0))return!1;E=E.nextZ}for(;R&&R.z>=P;){if(R.x>=f&&R.x<=v&&R.y>=x&&R.y<=A&&R!==s&&R!==i&&Xn(r,u,l,d,c,m,R.x,R.y)&&Le(R.prev,R,R.next)>=0)return!1;R=R.prevZ}for(;E&&E.z<=C;){if(E.x>=f&&E.x<=v&&E.y>=x&&E.y<=A&&E!==s&&E!==i&&Xn(r,u,l,d,c,m,E.x,E.y)&&Le(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function Md(o,e){let t=o;do{let n=t.prev,s=t.next.next;!_n(n,s)&&su(n,t,t.next,s)&&ds(n,s)&&ds(s,n)&&(e.push(n.i,t.i,s.i),ps(t),ps(t.next),t=o=s),t=t.next}while(t!==o);return zi(t)}function Sd(o,e,t,n,s,a){let i=o;do{let r=i.next.next;for(;r!==i.prev;){if(i.i!==r.i&&Ld(i,r)){let l=ru(i,r);i=zi(i,i.next),l=zi(l,l.next),hs(i,e,t,n,s,a,0),hs(l,e,t,n,s,a,0);return}r=r.next}i=i.next}while(i!==o)}function Ad(o,e,t,n){let s=[];for(let a=0,i=e.length;a<i;a++){let r=e[a]*n,l=a<i-1?e[a+1]*n:o.length,c=iu(o,r,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Nd(c))}s.sort(Td);for(let a=0;a<s.length;a++)t=Ed(s[a],t);return t}function Td(o,e){let t=o.x-e.x;if(t===0&&(t=o.y-e.y,t===0)){let n=(o.next.y-o.y)/(o.next.x-o.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Ed(o,e){let t=Rd(o,e);if(!t)return e;let n=ru(t,o);return zi(n,n.next),zi(t,t.next)}function Rd(o,e){let t=e,n=o.x,s=o.y,a=-1/0,i;if(_n(o,t))return t;do{if(_n(o,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>a&&(a=d,i=t.x<t.next.x?t:t.next,d===n))return i}t=t.next}while(t!==e);if(!i)return null;let r=i,l=i.x,c=i.y,u=1/0;t=i;do{if(n>=t.x&&t.x>=l&&n!==t.x&&nu(s<c?n:a,s,l,c,s<c?a:n,s,t.x,t.y)){let d=Math.abs(s-t.y)/(n-t.x);ds(t,o)&&(d<u||d===u&&(t.x>i.x||t.x===i.x&&Pd(i,t)))&&(i=t,u=d)}t=t.next}while(t!==r);return i}function Pd(o,e){return Le(o.prev,o,e.prev)<0&&Le(e.next,o,o.next)<0}function Cd(o,e,t,n){let s=o;do s.z===0&&(s.z=so(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==o);s.prevZ.nextZ=null,s.prevZ=null,Id(s)}function Id(o){let e,t=1;do{let n=o,s;o=null;let a=null;for(e=0;n;){e++;let i=n,r=0;for(let c=0;c<t&&(r++,i=i.nextZ,!!i);c++);let l=t;for(;r>0||l>0&&i;)r!==0&&(l===0||!i||n.z<=i.z)?(s=n,n=n.nextZ,r--):(s=i,i=i.nextZ,l--),a?a.nextZ=s:o=s,s.prevZ=a,a=s;n=i}a.nextZ=null,t*=2}while(e>1);return o}function so(o,e,t,n,s){return o=(o-t)*s|0,e=(e-n)*s|0,o=(o|o<<8)&16711935,o=(o|o<<4)&252645135,o=(o|o<<2)&858993459,o=(o|o<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,o|e<<1}function Nd(o){let e=o,t=o;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==o);return t}function nu(o,e,t,n,s,a,i,r){return(s-i)*(e-r)>=(o-i)*(a-r)&&(o-i)*(n-r)>=(t-i)*(e-r)&&(t-i)*(a-r)>=(s-i)*(n-r)}function Xn(o,e,t,n,s,a,i,r){return!(o===i&&e===r)&&nu(o,e,t,n,s,a,i,r)}function Ld(o,e){return o.next.i!==e.i&&o.prev.i!==e.i&&!kd(o,e)&&(ds(o,e)&&ds(e,o)&&Dd(o,e)&&(Le(o.prev,o,e.prev)||Le(o,e.prev,e))||_n(o,e)&&Le(o.prev,o,o.next)>0&&Le(e.prev,e,e.next)>0)}function Le(o,e,t){return(e.y-o.y)*(t.x-e.x)-(e.x-o.x)*(t.y-e.y)}function _n(o,e){return o.x===e.x&&o.y===e.y}function su(o,e,t,n){let s=dr(Le(o,e,t)),a=dr(Le(o,e,n)),i=dr(Le(t,n,o)),r=dr(Le(t,n,e));return!!(s!==a&&i!==r||s===0&&hr(o,t,e)||a===0&&hr(o,n,e)||i===0&&hr(t,o,n)||r===0&&hr(t,e,n))}function hr(o,e,t){return e.x<=Math.max(o.x,t.x)&&e.x>=Math.min(o.x,t.x)&&e.y<=Math.max(o.y,t.y)&&e.y>=Math.min(o.y,t.y)}function dr(o){return o>0?1:o<0?-1:0}function kd(o,e){let t=o;do{if(t.i!==o.i&&t.next.i!==o.i&&t.i!==e.i&&t.next.i!==e.i&&su(t,t.next,o,e))return!0;t=t.next}while(t!==o);return!1}function ds(o,e){return Le(o.prev,o,o.next)<0?Le(o,e,o.next)>=0&&Le(o,o.prev,e)>=0:Le(o,e,o.prev)<0||Le(o,o.next,e)<0}function Dd(o,e){let t=o,n=!1,s=(o.x+e.x)/2,a=(o.y+e.y)/2;do t.y>a!=t.next.y>a&&t.next.y!==t.y&&s<(t.next.x-t.x)*(a-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==o);return n}function ru(o,e){let t=ro(o.i,o.x,o.y),n=ro(e.i,e.x,e.y),s=o.next,a=e.prev;return o.next=e,e.prev=o,t.next=s,s.prev=t,n.next=t,t.prev=n,a.next=n,n.prev=a,n}function Ec(o,e,t,n){let s=ro(o,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ps(o){o.next.prev=o.prev,o.prev.next=o.next,o.prevZ&&(o.prevZ.nextZ=o.nextZ),o.nextZ&&(o.nextZ.prevZ=o.prevZ)}function ro(o,e,t){return{i:o,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Fd(o,e,t,n){let s=0;for(let a=e,i=t-n;a<t;a+=n)s+=(o[i]-o[a])*(o[a+1]+o[i+1]),i=a;return s}var ao=class{static triangulate(e,t,n=2){return bd(e,t,n)}},Ni=class o{static area(e){let t=e.length,n=0;for(let s=t-1,a=0;a<t;s=a++)n+=e[s].x*e[a].y-e[a].x*e[s].y;return n*.5}static isClockWise(e){return o.area(e)<0}static triangulateShape(e,t){let n=[],s=[],a=[];Rc(e),Pc(n,e);let i=e.length;t.forEach(Rc);for(let l=0;l<t.length;l++)s.push(i),i+=t[l].length,Pc(n,t[l]);let r=ao.triangulate(n,s);for(let l=0;l<r.length;l+=3)a.push(r.slice(l,l+3));return a}};function Rc(o){let e=o.length;e>2&&o[e-1].equals(o[0])&&o.pop()}function Pc(o,e){for(let t=0;t<e.length;t++)o.push(e[t].x),o.push(e[t].y)}var fs=class o extends ke{constructor(e=new xn([new ie(.5,.5),new ie(-.5,.5),new ie(-.5,-.5),new ie(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],a=[];for(let r=0,l=e.length;r<l;r++){let c=e[r];i(c)}this.setAttribute("position",new we(s,3)),this.setAttribute("uv",new we(a,2)),this.computeVertexNormals();function i(r){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,m=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,x=t.bevelSize!==void 0?t.bevelSize:f-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,A=t.bevelSegments!==void 0?t.bevelSegments:3,P=t.extrudePath,C=t.UVGenerator!==void 0?t.UVGenerator:Od,R,E=!1,k,D,T,y;if(P){R=P.getSpacedPoints(u),E=!0,m=!1;let V=P.isCatmullRomCurve3?P.closed:!1;k=P.computeFrenetFrames(u,V),D=new U,T=new U,y=new U}m||(A=0,f=0,x=0,v=0);let g=r.extractPoints(c),h=g.shape,p=g.holes;if(!Ni.isClockWise(h)){h=h.reverse();for(let V=0,q=p.length;V<q;V++){let Z=p[V];Ni.isClockWise(Z)&&(p[V]=Z.reverse())}}function _(V){let Z=10000000000000001e-36,K=V[0];for(let X=1;X<=V.length;X++){let ee=X%V.length,J=V[ee],le=J.x-K.x,re=J.y-K.y,fe=le*le+re*re,Ae=Math.max(Math.abs(J.x),Math.abs(J.y),Math.abs(K.x),Math.abs(K.y)),ae=Z*Ae*Ae;if(fe<=ae){V.splice(ee,1),X--;continue}K=J}}_(h),p.forEach(_);let M=p.length,I=h;for(let V=0;V<M;V++){let q=p[V];h=h.concat(q)}function B(V,q,Z){return q||Ie("ExtrudeGeometry: vec does not exist"),V.clone().addScaledVector(q,Z)}let W=h.length;function z(V,q,Z){let K,X,ee,J=V.x-q.x,le=V.y-q.y,re=Z.x-V.x,fe=Z.y-V.y,Ae=J*J+le*le,ae=J*fe-le*re;if(Math.abs(ae)>Number.EPSILON){let me=Math.sqrt(Ae),he=Math.sqrt(re*re+fe*fe),be=q.x-le/me,Me=q.y+J/me,Pe=Z.x-fe/he,ze=Z.y+re/he,Ye=((Pe-be)*fe-(ze-Me)*re)/(J*fe-le*re);K=be+J*Ye-V.x,X=Me+le*Ye-V.y;let Be=K*K+X*X;if(Be<=2)return new ie(K,X);ee=Math.sqrt(Be/2)}else{let me=!1;J>Number.EPSILON?re>Number.EPSILON&&(me=!0):J<-Number.EPSILON?re<-Number.EPSILON&&(me=!0):Math.sign(le)===Math.sign(fe)&&(me=!0),me?(K=-le,X=J,ee=Math.sqrt(Ae)):(K=J,X=le,ee=Math.sqrt(Ae/2))}return new ie(K/ee,X/ee)}let L=[];for(let V=0,q=I.length,Z=q-1,K=V+1;V<q;V++,Z++,K++)Z===q&&(Z=0),K===q&&(K=0),L[V]=z(I[V],I[Z],I[K]);let O=[],Y,te=L.concat();for(let V=0,q=M;V<q;V++){let Z=p[V];Y=[];for(let K=0,X=Z.length,ee=X-1,J=K+1;K<X;K++,ee++,J++)ee===X&&(ee=0),J===X&&(J=0),Y[K]=z(Z[K],Z[ee],Z[J]);O.push(Y),te=te.concat(Y)}let se;if(A===0)se=Ni.triangulateShape(I,p);else{let V=[],q=[];for(let Z=0;Z<A;Z++){let K=Z/A,X=f*Math.cos(K*Math.PI/2),ee=x*Math.sin(K*Math.PI/2)+v;for(let J=0,le=I.length;J<le;J++){let re=B(I[J],L[J],ee);F(re.x,re.y,-X),K===0&&V.push(re)}for(let J=0,le=M;J<le;J++){let re=p[J];Y=O[J];let fe=[];for(let Ae=0,ae=re.length;Ae<ae;Ae++){let me=B(re[Ae],Y[Ae],ee);F(me.x,me.y,-X),K===0&&fe.push(me)}K===0&&q.push(fe)}}se=Ni.triangulateShape(V,q)}let ce=se.length,Q=x+v;for(let V=0;V<W;V++){let q=m?B(h[V],te[V],Q):h[V];E?(T.copy(k.normals[0]).multiplyScalar(q.x),D.copy(k.binormals[0]).multiplyScalar(q.y),y.copy(R[0]).add(T).add(D),F(y.x,y.y,y.z)):F(q.x,q.y,0)}for(let V=1;V<=u;V++)for(let q=0;q<W;q++){let Z=m?B(h[q],te[q],Q):h[q];E?(T.copy(k.normals[V]).multiplyScalar(Z.x),D.copy(k.binormals[V]).multiplyScalar(Z.y),y.copy(R[V]).add(T).add(D),F(y.x,y.y,y.z)):F(Z.x,Z.y,d/u*V)}for(let V=A-1;V>=0;V--){let q=V/A,Z=f*Math.cos(q*Math.PI/2),K=x*Math.sin(q*Math.PI/2)+v;for(let X=0,ee=I.length;X<ee;X++){let J=B(I[X],L[X],K);F(J.x,J.y,d+Z)}for(let X=0,ee=p.length;X<ee;X++){let J=p[X];Y=O[X];for(let le=0,re=J.length;le<re;le++){let fe=B(J[le],Y[le],K);E?F(fe.x,fe.y+R[u-1].y,R[u-1].x+Z):F(fe.x,fe.y,d+Z)}}}oe(),S();function oe(){let V=s.length/3;if(m){let q=0,Z=W*q;for(let K=0;K<ce;K++){let X=se[K];G(X[2]+Z,X[1]+Z,X[0]+Z)}q=u+A*2,Z=W*q;for(let K=0;K<ce;K++){let X=se[K];G(X[0]+Z,X[1]+Z,X[2]+Z)}}else{for(let q=0;q<ce;q++){let Z=se[q];G(Z[2],Z[1],Z[0])}for(let q=0;q<ce;q++){let Z=se[q];G(Z[0]+W*u,Z[1]+W*u,Z[2]+W*u)}}n.addGroup(V,s.length/3-V,0)}function S(){let V=s.length/3,q=0;w(I,q),q+=I.length;for(let Z=0,K=p.length;Z<K;Z++){let X=p[Z];w(X,q),q+=X.length}n.addGroup(V,s.length/3-V,1)}function w(V,q){let Z=V.length;for(;--Z>=0;){let K=Z,X=Z-1;X<0&&(X=V.length-1);for(let ee=0,J=u+A*2;ee<J;ee++){let le=W*ee,re=W*(ee+1),fe=q+K+le,Ae=q+X+le,ae=q+X+re,me=q+K+re;j(fe,Ae,ae,me)}}}function F(V,q,Z){l.push(V),l.push(q),l.push(Z)}function G(V,q,Z){$(V),$(q),$(Z);let K=s.length/3,X=C.generateTopUV(n,s,K-3,K-2,K-1);H(X[0]),H(X[1]),H(X[2])}function j(V,q,Z,K){$(V),$(q),$(K),$(q),$(Z),$(K);let X=s.length/3,ee=C.generateSideWallUV(n,s,X-6,X-3,X-2,X-1);H(ee[0]),H(ee[1]),H(ee[3]),H(ee[1]),H(ee[2]),H(ee[3])}function $(V){s.push(l[V*3+0]),s.push(l[V*3+1]),s.push(l[V*3+2])}function H(V){a.push(V.x),a.push(V.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Ud(t,n,e)}static fromJSON(e,t){let n=[];for(let a=0,i=e.shapes.length;a<i;a++){let r=t[e.shapes[a]];n.push(r)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new no[s.type]().fromJSON(s)),new o(n,e.options)}},Od={generateTopUV:function(o,e,t,n,s){let a=e[t*3],i=e[t*3+1],r=e[n*3],l=e[n*3+1],c=e[s*3],u=e[s*3+1];return[new ie(a,i),new ie(r,l),new ie(c,u)]},generateSideWallUV:function(o,e,t,n,s,a){let i=e[t*3],r=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],d=e[n*3+2],m=e[s*3],f=e[s*3+1],x=e[s*3+2],v=e[a*3],A=e[a*3+1],P=e[a*3+2];return Math.abs(r-u)<Math.abs(i-c)?[new ie(i,1-l),new ie(c,1-d),new ie(m,1-x),new ie(v,1-P)]:[new ie(r,1-l),new ie(u,1-d),new ie(f,1-x),new ie(A,1-P)]}};function Ud(o,e,t){if(t.shapes=[],Array.isArray(o))for(let n=0,s=o.length;n<s;n++){let a=o[n];t.shapes.push(a.uuid)}else t.shapes.push(o.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ms=class o extends Rr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,a,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new o(e.radius,e.detail)}};var gs=class o extends ke{constructor(e=1,t=32,n=16,s=0,a=Math.PI*2,i=0,r=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:a,thetaStart:i,thetaLength:r},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(i+r,Math.PI),c=0,u=[],d=new U,m=new U,f=[],x=[],v=[],A=[];for(let P=0;P<=n;P++){let C=[],R=P/n,E=i+R*r,k=e*Math.cos(E),D=Math.sqrt(e*e-k*k),T=0;P===0&&i===0?T=.5/t:P===n&&l===Math.PI&&(T=-.5/t);for(let y=0;y<=t;y++){let g=y/t,h=s+g*a;d.x=-D*Math.cos(h),d.y=k,d.z=D*Math.sin(h),x.push(d.x,d.y,d.z),m.copy(d).normalize(),v.push(m.x,m.y,m.z),A.push(g+T,1-R),C.push(c++)}u.push(C)}for(let P=0;P<n;P++)for(let C=0;C<t;C++){let R=u[P][C+1],E=u[P][C],k=u[P+1][C],D=u[P+1][C+1];(P!==0||i>0)&&f.push(R,E,D),(P!==n-1||l<Math.PI)&&f.push(E,k,D)}this.setIndex(f),this.setAttribute("position",new we(x,3)),this.setAttribute("normal",new we(v,3)),this.setAttribute("uv",new we(A,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new o(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function au(o){let e={};for(let t in o){e[t]={};for(let n in o[t]){let s=o[t][n];if(Cc(s))s.isRenderTargetTexture?(Se("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Cc(s[0])){let a=[];for(let i=0,r=s.length;i<r;i++)a[i]=s[i].clone();e[t][n]=a}else e[t][n]=s.slice();else e[t][n]=s}}return e}function rt(o){let e={};for(let t=0;t<o.length;t++){let n=au(o[t]);for(let s in n)e[s]=n[s]}return e}function Cc(o){return o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)}var Bi=class extends nt{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new de(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new de(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Po,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new St,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},st=class extends Bi{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ie(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ge(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new de(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new de(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new de(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ln('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ln('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},ys=class extends nt{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new de(16777215),this.specular=new de(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new de(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Po,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new St,this.combine=Vr,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function mi(o,e){return!o||o.constructor===e?o:typeof e.BYTES_PER_ELEMENT=="number"?new e(o):Array.prototype.slice.call(o)}function jn(o){return o!==void 0&&o.inTangents!==void 0&&o.outTangents!==void 0}function zd(o){function e(s,a){return o[s]-o[a]}let t=o.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Ic(o,e,t){let n=o.length,s=new o.constructor(n);for(let a=0,i=0;i!==n;++a){let r=t[a]*e;for(let l=0;l!==e;++l)s[i++]=o[r+l]}return s}function Bd(o,e,t,n){let s=1,a=o[0];for(;a!==void 0&&a[n]===void 0;)a=o[s++];if(a===void 0)return;let i=a[n];if(i!==void 0)if(Array.isArray(i))do i=a[n],i!==void 0&&(e.push(a.time),t.push(...i)),a=o[s++];while(a!==void 0);else if(i.toArray!==void 0)do i=a[n],i!==void 0&&(e.push(a.time),i.toArray(t,t.length)),a=o[s++];while(a!==void 0);else do i=a[n],i!==void 0&&(e.push(a.time),t.push(i)),a=o[s++];while(a!==void 0)}var Vt=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],a=t[n-1];i:{e:{let i;t:{n:if(!(e<s)){for(let r=n+2;;){if(s===void 0){if(e<a)break n;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===r)break;if(a=s,s=t[++n],e<s)break e}i=t.length;break t}if(!(e>=a)){let r=t[1];e<r&&(n=2,a=r);for(let l=n-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=a,a=t[--n-1],e>=a)break e}i=n,n=0;break t}break i}for(;n<i;){let r=n+i>>>1;e<t[r]?i=r:n=r+1}if(s=t[n],a=t[n-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,a,s)}return this.interpolate_(n,a,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,a=e*s;for(let i=0;i!==s;++i)t[i]=n[a+i];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Dr=class extends Vt{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ka,endingEnd:Ka}}intervalChanged_(e,t,n){let s=this.parameterPositions,a=e-2,i=e+1,r=s[a],l=s[i];if(r===void 0)switch(this.getSettings_().endingStart){case Ja:a=e,r=2*t-n;break;case Qa:a=s.length-2,r=t+s[a]-s[a+1];break;default:a=e,r=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ja:i=e,l=2*n-t;break;case Qa:i=1,l=n+s[1]-s[0];break;default:i=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-r),this._weightNext=c/(l-n),this._offsetPrev=a*u,this._offsetNext=i*u}interpolate_(e,t,n,s){let a=this.resultBuffer,i=this.sampleValues,r=this.valueSize,l=e*r,c=l-r,u=this._offsetPrev,d=this._offsetNext,m=this._weightPrev,f=this._weightNext,x=(n-t)/(s-t),v=x*x,A=v*x,P=-m*A+2*m*v-m*x,C=(1+m)*A+(-1.5-2*m)*v+(-.5+m)*x+1,R=(-1-f)*A+(1.5+f)*v+.5*x,E=f*A-f*v;for(let k=0;k!==r;++k)a[k]=P*i[u+k]+C*i[c+k]+R*i[l+k]+E*i[d+k];return a}},Fr=class extends Vt{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let a=this.resultBuffer,i=this.sampleValues,r=this.valueSize,l=e*r,c=l-r,u=(n-t)/(s-t),d=1-u;for(let m=0;m!==r;++m)a[m]=i[c+m]*d+i[l+m]*u;return a}},Or=class extends Vt{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ur=class extends Vt{interpolate_(e,t,n,s){let a=this.resultBuffer,i=this.sampleValues,r=this.valueSize,l=e*r,c=l-r,u=this.inTangents,d=this.outTangents;if(!u||!d){let x=(n-t)/(s-t),v=1-x;for(let A=0;A!==r;++A)a[A]=i[c+A]*v+i[l+A]*x;return a}let m=r*2,f=e-1;for(let x=0;x!==r;++x){let v=i[c+x],A=i[l+x],P=f*m+x*2,C=d[P],R=d[P+1],E=e*m+x*2,k=u[E],D=u[E+1],T=Hd(n,t,C,k,s);a[x]=ou(T,v,R,D,A)}return a}};function ou(o,e,t,n,s){let a=1-o;return a*a*a*e+3*a*a*o*t+3*a*o*o*n+o*o*o*s}function Vd(o,e,t,n,s){let a=1-o;return 3*a*a*(t-e)+6*a*o*(n-t)+3*o*o*(s-n)}function Hd(o,e,t,n,s){let a=(o-e)/(s-e);for(let i=0;i<8;i++){let r=ou(a,e,t,n,s)-o;if(Math.abs(r)<1e-10)break;let l=Vd(a,e,t,n,s);if(Math.abs(l)<1e-10)break;a=Math.max(0,Math.min(1,a-r/l))}return a}var pt=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=mi(t,this.TimeBufferType),this.values=mi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:mi(e.times,Array),values:mi(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),jn(e.settings)&&(n.settings={inTangents:mi(e.settings.inTangents,Array),outTangents:mi(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Or(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Fr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Dr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ur(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ki:t=this.InterpolantFactoryMethodDiscrete;break;case Di:t=this.InterpolantFactoryMethodLinear;break;case mr:t=this.InterpolantFactoryMethodSmooth;break;case Za:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Se("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ki;case this.InterpolantFactoryMethodLinear:return Di;case this.InterpolantFactoryMethodSmooth:return mr;case this.InterpolantFactoryMethodBezier:return Za}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;jn(this.settings)&&(Nc(this.settings.inTangents,e),Nc(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;jn(this.settings)&&(Lc(this.settings.inTangents,e),Lc(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,a=0,i=s-1;for(;a!==s&&n[a]<e;)++a;for(;i!==-1&&n[i]>t;)--i;if(++i,a!==0||i!==s){a>=i&&(i=Math.max(i,1),a=i-1);let r=this.getValueSize();this.times=n.slice(a,i),this.values=this.values.slice(a*r,i*r)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ie("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,a=n.length;a===0&&(Ie("KeyframeTrack: Track is empty.",this),e=!1);let i=null;for(let r=0;r!==a;r++){let l=n[r];if(typeof l=="number"&&isNaN(l)){Ie("KeyframeTrack: Time is not a valid number.",this,r,l),e=!1;break}if(i!==null&&i>l){Ie("KeyframeTrack: Out of order keys.",this,r,l,i),e=!1;break}i=l}if(s!==void 0&&Ch(s))for(let r=0,l=s.length;r!==l;++r){let c=s[r];if(isNaN(c)){Ie("KeyframeTrack: Value is not a valid number.",this,r,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===mr,a=e.length-1,i=1;for(let r=1;r<a;++r){let l=!1,c=e[r],u=e[r+1];if(c!==u&&(r!==1||c!==e[0]))if(s)l=!0;else{let d=r*n,m=d-n,f=d+n;for(let x=0;x!==n;++x){let v=t[d+x];if(v!==t[m+x]||v!==t[f+x]){l=!0;break}}}if(l){if(r!==i){e[i]=e[r];let d=r*n,m=i*n;for(let f=0;f!==n;++f)t[m+f]=t[d+f]}++i}}if(a>0){e[i]=e[a];for(let r=a*n,l=i*n,c=0;c!==n;++c)t[l+c]=t[r+c];++i}return i!==e.length?(this.times=e.slice(0,i),this.values=t.slice(0,i*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,jn(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Nc(o,e){for(let t=0,n=o.length;t!==n;t+=2)o[t]+=e}function Lc(o,e){for(let t=0,n=o.length;t!==n;t+=2)o[t]*=e}pt.prototype.ValueTypeName="";pt.prototype.TimeBufferType=Float32Array;pt.prototype.ValueBufferType=Float32Array;pt.prototype.DefaultInterpolation=Di;var si=class extends pt{constructor(e,t,n){super(e,t,n)}};si.prototype.ValueTypeName="bool";si.prototype.ValueBufferType=Array;si.prototype.DefaultInterpolation=ki;si.prototype.InterpolantFactoryMethodLinear=void 0;si.prototype.InterpolantFactoryMethodSmooth=void 0;var xs=class extends pt{constructor(e,t,n,s){super(e,t,n,s)}};xs.prototype.ValueTypeName="color";var ri=class extends pt{constructor(e,t,n,s){super(e,t,n,s)}};ri.prototype.ValueTypeName="number";var zr=class extends Vt{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let a=this.resultBuffer,i=this.sampleValues,r=this.valueSize,l=(n-t)/(s-t),c=e*r;for(let u=c+r;c!==u;c+=4)Je.slerpFlat(a,0,i,c-r,i,c,l);return a}},ai=class extends pt{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new zr(this.times,this.values,this.getValueSize(),e)}};ai.prototype.ValueTypeName="quaternion";ai.prototype.InterpolantFactoryMethodSmooth=void 0;var oi=class extends pt{constructor(e,t,n){super(e,t,n)}};oi.prototype.ValueTypeName="string";oi.prototype.ValueBufferType=Array;oi.prototype.DefaultInterpolation=ki;oi.prototype.InterpolantFactoryMethodLinear=void 0;oi.prototype.InterpolantFactoryMethodSmooth=void 0;var bi=class extends pt{constructor(e,t,n,s){super(e,t,n,s)}};bi.prototype.ValueTypeName="vector";var _s=class{constructor(e="",t=-1,n=[],s=Kc){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=kt(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let i=0,r=n.length;i!==r;++i)t.push(Wd(n[i]).scale(s));let a=new this(e.name,e.duration,t,e.blendMode);return a.uuid=e.uuid,a.userData=JSON.parse(e.userData||"{}"),a}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let a=0,i=n.length;a!==i;++a)t.push(pt.toJSON(n[a]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let a=t.length,i=[];for(let r=0;r<a;r++){let l=[],c=[];l.push((r+a-1)%a,r,(r+1)%a),c.push(0,1,0);let u=zd(l);l=Ic(l,1,u),c=Ic(c,1,u),!s&&l[0]===0&&(l.push(a),c.push(c[0])),i.push(new ri(".morphTargetInfluences["+t[r].name+"]",l,c).scale(1/n))}return new this(e,-1,i)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},a=/^([\w-]*?)([\d]+)$/;for(let r=0,l=e.length;r<l;r++){let c=e[r],u=c.name.match(a);if(u&&u.length>1){let d=u[1],m=s[d];m||(s[d]=m=[]),m.push(c)}}let i=[];for(let r in s)i.push(this.CreateFromMorphTargetSequence(r,s[r],t,n));return i}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let a=this.tracks[n];t=Math.max(t,a.times[a.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Gd(o){switch(o.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ri;case"vector":case"vector2":case"vector3":case"vector4":return bi;case"color":return xs;case"quaternion":return ai;case"bool":case"boolean":return si;case"string":return oi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+o)}function Wd(o){if(o.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Gd(o.type);if(o.times===void 0){let n=[],s=[];Bd(o.keys,n,s,"value"),o.times=n,o.values=s}let t;return e.parse!==void 0?t=e.parse(o):t=new e(o.name,o.times,o.values,o.interpolation),jn(o.settings)&&(t.settings={inTangents:mi(o.settings.inTangents,Float32Array),outTangents:mi(o.settings.outTangents,Float32Array)}),t}var Ut={enabled:!1,files:{},add:function(o,e){this.enabled!==!1&&(kc(o)||(this.files[o]=e))},get:function(o){if(this.enabled!==!1&&!kc(o))return this.files[o]},remove:function(o){delete this.files[o]},clear:function(){this.files={}}};function kc(o){try{let e=o.slice(o.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var bn=class{constructor(e,t,n){let s=this,a=!1,i=0,r=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){r++,a===!1&&s.onStart!==void 0&&s.onStart(u,i,r),a=!0},this.itemEnd=function(u){i++,s.onProgress!==void 0&&s.onProgress(u,i,r),i===r&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,m=c.length;d<m;d+=2){let f=c[d],x=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},lu=new bn,ft=class{constructor(e){this.manager=e!==void 0?e:lu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,a){n.load(e,s,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ft.DEFAULT_MATERIAL_NAME="__DEFAULT";var Qt={},oo=class extends Error{constructor(e,t){super(e),this.response=t}},Ht=class extends ft{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=Ut.get(`file:${e}`);if(a!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(a),this.manager.itemEnd(e)},0);return}if(Qt[e]!==void 0){Qt[e].push({onLoad:t,onProgress:n,onError:s});return}Qt[e]=[],Qt[e].push({onLoad:t,onProgress:n,onError:s});let i=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),r=this.mimeType,l=this.responseType;fetch(i).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Se("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=Qt[e],d=c.body.getReader(),m=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=m?parseInt(m):0,x=f!==0,v=0,A=new ReadableStream({start(P){C();function C(){d.read().then(({done:R,value:E})=>{if(R)P.close();else{v+=E.byteLength;let k=new ProgressEvent("progress",{lengthComputable:x,loaded:v,total:f});for(let D=0,T=u.length;D<T;D++){let y=u[D];y.onProgress&&y.onProgress(k)}P.enqueue(E),C()}},R=>{P.error(R)})}}});return new Response(A)}else throw new oo(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,r));case"json":return c.json();default:if(r==="")return c.text();{let d=/charset="?([^;"\s]*)"?/i.exec(r),m=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(m);return c.arrayBuffer().then(x=>f.decode(x))}}}).then(c=>{Ut.add(`file:${e}`,c);let u=Qt[e];delete Qt[e];for(let d=0,m=u.length;d<m;d++){let f=u[d];f.onLoad&&f.onLoad(c)}}).catch(c=>{let u=Qt[e];if(u===void 0)throw this.manager.itemError(e),c;delete Qt[e];for(let d=0,m=u.length;d<m;d++){let f=u[d];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var on=new WeakMap,Br=class extends ft{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,i=Ut.get(`image:${e}`);if(i!==void 0){if(i.complete===!0)a.manager.itemStart(e),setTimeout(function(){t&&t(i),a.manager.itemEnd(e)},0);else{let d=on.get(i);d===void 0&&(d=[],on.set(i,d)),d.push({onLoad:t,onError:s})}return i}let r=_r("img");function l(){u(),t&&t(this);let d=on.get(this)||[];for(let m=0;m<d.length;m++){let f=d[m];f.onLoad&&f.onLoad(this)}on.delete(this),a.manager.itemEnd(e)}function c(d){u(),s&&s(d),Ut.remove(`image:${e}`);let m=on.get(this)||[];for(let f=0;f<m.length;f++){let x=m[f];x.onError&&x.onError(d)}on.delete(this),a.manager.itemError(e),a.manager.itemEnd(e)}function u(){r.removeEventListener("load",l,!1),r.removeEventListener("error",c,!1)}return r.addEventListener("load",l,!1),r.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(r.crossOrigin=this.crossOrigin),Ut.add(`image:${e}`,r),a.manager.itemStart(e),r.fetchPriority=this.priority,r.src=e,r}};var bs=class extends ft{constructor(e){super(e)}load(e,t,n,s){let a=new Nt,i=new Br(this.manager);return i.setPriority(this.priority),i.setCache(this.cache),i.setCrossOrigin(this.crossOrigin),i.setPath(this.path),i.load(e,function(r){a.image=r,a.needsUpdate=!0,t!==void 0&&t(a)},n,s),a}},vn=class extends He{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new de(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var Ba=new xe,Dc=new U,Fc=new U,wn=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ie(512,512),this.mapType=To,this.map=null,this.mapPass=null,this.matrix=new xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ar,this._frameExtents=new ie(1,1),this._viewportCount=1,this._viewports=[new Mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Dc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Dc),Fc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Fc),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Ba.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Ba,e.coordinateSystem,e.reversedDepth);let a=this._frameExtents,i=s?s.z/a.x:1,r=s?s.w/a.y:1,l=s?s.x/a.x:0,c=s?s.y/a.y:0;e.coordinateSystem===Qn||e.reversedDepth?t.set(.5*i,0,0,.5*i+l,0,.5*r,0,.5*r+c,0,0,1,0,0,0,0,1):t.set(.5*i,0,0,.5*i+l,0,.5*r,0,.5*r+c,0,0,.5,.5,0,0,0,1),t.multiply(Ba)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},pr=new U,fr=new Je,Ft=new U,vs=class extends He{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xe,this.projectionMatrix=new xe,this.projectionMatrixInverse=new xe,this.coordinateSystem=yi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(pr,fr,Ft),Ft.x===1&&Ft.y===1&&Ft.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pr,fr,Ft.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(pr,fr,Ft),Ft.x===1&&Ft.y===1&&Ft.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pr,fr,Ft.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},fi=new U,Oc=new ie,Uc=new ie,Vi=class extends vs{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=dn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan($n*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return dn*2*Math.atan(Math.tan($n*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){fi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(fi.x,fi.y).multiplyScalar(-e/fi.z),fi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(fi.x,fi.y).multiplyScalar(-e/fi.z)}getViewSize(e,t){return this.getViewBounds(e,Oc,Uc),t.subVectors(Uc,Oc)}setViewOffset(e,t,n,s,a,i){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=i,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan($n*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,a=-.5*s,i=this.view;if(this.view!==null&&this.view.enabled){let l=i.fullWidth,c=i.fullHeight;a+=i.offsetX*s/l,t-=i.offsetY*n/c,s*=i.width/l,n*=i.height/c}let r=this.filmOffset;r!==0&&(a+=e*r/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},lo=class extends wn{constructor(){super(new Vi(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=dn*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,a=e.distance||t.far;(n!==t.fov||s!==t.aspect||a!==t.far)&&(t.fov=n,t.aspect=s,t.far=a,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},ws=class extends vn{constructor(e,t,n=0,s=Math.PI/3,a=0,i=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(He.DEFAULT_UP),this.updateMatrix(),this.target=new He,this.distance=n,this.angle=s,this.penumbra=a,this.decay=i,this.map=null,this.shadow=new lo}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},co=class extends wn{constructor(){super(new Vi(90,1,.5,500)),this.isPointLightShadow=!0}},Ms=class extends vn{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new co}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Mn=class extends vs{constructor(e=-1,t=1,n=1,s=-1,a=.1,i=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=a,this.far=i,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,a,i){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=i,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,a=n-e,i=n+e,r=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,i=a+c*this.view.width,r-=u*this.view.offsetY,l=r-u*this.view.height}this.projectionMatrix.makeOrthographic(a,i,r,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},uo=class extends wn{constructor(){super(new Mn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ss=class extends vn{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(He.DEFAULT_UP),this.updateMatrix(),this.target=new He,this.shadow=new uo}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var li=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Va=new WeakMap,As=class extends ft{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Se("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Se("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,i=Ut.get(`image-bitmap:${e}`);if(i!==void 0){if(a.manager.itemStart(e),i.then){i.then(c=>{Va.has(i)===!0?(s&&s(Va.get(i)),a.manager.itemError(e),a.manager.itemEnd(e)):(t&&t(c),a.manager.itemEnd(e))});return}setTimeout(function(){t&&t(i),a.manager.itemEnd(e)},0);return}let r={};r.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",r.headers=this.requestHeader,r.priority=this.priority,r.cache=this.cache,r.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,r).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},a.options,{colorSpaceConversion:"none"}))}).then(function(c){return Ut.add(`image-bitmap:${e}`,c),t&&t(c),a.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Va.set(l,c),Ut.remove(`image-bitmap:${e}`),a.manager.itemError(e),a.manager.itemEnd(e)});Ut.add(`image-bitmap:${e}`,l),a.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Fo="\\[\\]\\.:\\/",qd=new RegExp("["+Fo+"]","g"),Oo="[^"+Fo+"]",Xd="[^"+Fo.replace("\\.","")+"]",jd=/((?:WC+[\/:])*)/.source.replace("WC",Oo),$d=/(WCOD+)?/.source.replace("WCOD",Xd),Yd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Oo),Zd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Oo),Kd=new RegExp("^"+jd+$d+Yd+Zd+"$"),Jd=["material","materials","bones","map"],ho=class{constructor(e,t,n){let s=n||Ee.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,a=n.length;s!==a;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ee=class o{constructor(e,t,n){this.path=t,this.parsedPath=n||o.parseTrackName(t),this.node=o.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new o.Composite(e,t,n):new o(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(qd,"")}static parseTrackName(e){let t=Kd.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let a=n.nodeName.substring(s+1);Jd.indexOf(a)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=a)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(a){for(let i=0;i<a.length;i++){let r=a[i];if(r.name===t||r.uuid===t)return r;let l=n(r.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,a=t.propertyIndex;if(e||(e=o.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Se("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ie("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ie("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ie("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ie("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ie("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ie("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ie("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let i=e[s];if(i===void 0){let c=t.nodeName;Ie("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let r=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?r=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(r=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ie("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ie("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=i,this.propertyIndex=a}else i.fromArray!==void 0&&i.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=i):Array.isArray(i)?(l=this.BindingType.EntireArray,this.resolvedProperty=i):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][r]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ee.Composite=ho;Ee.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ee.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ee.prototype.GetterByBindingType=[Ee.prototype._getValue_direct,Ee.prototype._getValue_array,Ee.prototype._getValue_arrayElement,Ee.prototype._getValue_toArray];Ee.prototype.SetterByBindingTypeAndVersioning=[[Ee.prototype._setValue_direct,Ee.prototype._setValue_direct_setNeedsUpdate,Ee.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_array,Ee.prototype._setValue_array_setNeedsUpdate,Ee.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_arrayElement,Ee.prototype._setValue_arrayElement_setNeedsUpdate,Ee.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_fromArray,Ee.prototype._setValue_fromArray_setNeedsUpdate,Ee.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Fg=new Float32Array(1);var po=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let a=this.elements;return a[0]=e,a[2]=t,a[1]=n,a[3]=s,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Se("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");var Qd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ep=`#ifdef USE_ALPHAHASH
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
#endif`,tp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ip=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,np=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,sp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,rp=`#ifdef USE_AOMAP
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
#endif`,ap=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,op=`#ifdef USE_BATCHING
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
#endif`,lp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,up=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,hp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,dp=`#ifdef USE_IRIDESCENCE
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
#endif`,pp=`#ifdef USE_BUMPMAP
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
#endif`,fp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,mp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,yp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,_p=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,bp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,vp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,wp=`#define PI 3.141592653589793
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
} // validated`,Mp=`vec3 transformedNormal = objectNormal;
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
#endif`,Sp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ap=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Tp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ep=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Rp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Pp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Cp=`#ifdef USE_ENVMAP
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
#endif`,Ip=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Np=`#ifdef USE_ENVMAP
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
#endif`,Lp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,kp=`#ifdef USE_ENVMAP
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
#endif`,Dp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Fp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Op=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Up=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zp=`#ifdef USE_GRADIENTMAP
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
}`,Bp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Hp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Gp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Wp=`#ifdef USE_ENVMAP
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
#endif`,qp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Xp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,jp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$p=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Yp=`PhysicalMaterial material;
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
#endif`,Zp=`uniform sampler2D dfgLUT;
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
}`,Kp=`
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
#endif`,Jp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Qp=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ef=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,tf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,nf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,af=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,of=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,lf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,cf=`#if defined( USE_POINTS_UV )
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
#endif`,uf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,df=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,pf=`#if defined( USE_MORPHCOLORS )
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
#endif`,ff=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mf=`#ifdef USE_MORPHTARGETS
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
#endif`,gf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,xf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,_f=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,wf=`#ifdef USE_NORMALMAP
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
#endif`,Mf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Sf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Af=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Tf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ef=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Rf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Pf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Cf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,If=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Nf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Lf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,kf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Df=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ff=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Of=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Uf=`float getShadowMask() {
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
}`,zf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Bf=`#ifdef USE_SKINNING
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
#endif`,Vf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Hf=`#ifdef USE_SKINNING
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
#endif`,Gf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Wf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Xf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,jf=`#ifdef USE_TRANSMISSION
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
#endif`,$f=`#ifdef USE_TRANSMISSION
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
#endif`,Yf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Qf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,em=`uniform sampler2D t2D;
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
}`,tm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,im=`uniform float backgroundBlurriness;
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
}`,nm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rm=`#include <common>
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
}`,am=`#if DEPTH_PACKING == 3200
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
}`,om=`#define DISTANCE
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
}`,lm=`#define DISTANCE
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
}`,cm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,um=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hm=`uniform float scale;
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
}`,dm=`uniform vec3 diffuse;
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
}`,pm=`#include <common>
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
}`,fm=`uniform vec3 diffuse;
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
}`,mm=`#define LAMBERT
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
}`,gm=`#define LAMBERT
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
}`,ym=`#define MATCAP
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
}`,xm=`#define MATCAP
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
}`,_m=`#define NORMAL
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
}`,bm=`#define NORMAL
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
}`,vm=`#define PHONG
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
}`,wm=`#define PHONG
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
}`,Mm=`#define STANDARD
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
}`,Sm=`#define STANDARD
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
}`,Am=`#define TOON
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
}`,Tm=`#define TOON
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
}`,Em=`uniform float size;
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
}`,Rm=`uniform vec3 diffuse;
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
}`,Pm=`#include <common>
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
}`,Cm=`uniform vec3 color;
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
}`,Im=`uniform float rotation;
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
}`,Nm=`uniform vec3 diffuse;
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
}`,_e={alphahash_fragment:Qd,alphahash_pars_fragment:ep,alphamap_fragment:tp,alphamap_pars_fragment:ip,alphatest_fragment:np,alphatest_pars_fragment:sp,aomap_fragment:rp,aomap_pars_fragment:ap,batching_pars_vertex:op,batching_vertex:lp,begin_vertex:cp,beginnormal_vertex:up,bsdfs:hp,iridescence_fragment:dp,bumpmap_pars_fragment:pp,clipping_planes_fragment:fp,clipping_planes_pars_fragment:mp,clipping_planes_pars_vertex:gp,clipping_planes_vertex:yp,color_fragment:xp,color_pars_fragment:_p,color_pars_vertex:bp,color_vertex:vp,common:wp,defaultnormal_vertex:Mp,displacementmap_pars_vertex:Sp,displacementmap_vertex:Ap,emissivemap_fragment:Tp,emissivemap_pars_fragment:Ep,colorspace_fragment:Rp,colorspace_pars_fragment:Pp,envmap_fragment:Cp,envmap_common_pars_fragment:Ip,envmap_pars_fragment:Np,envmap_pars_vertex:Lp,envmap_physical_pars_fragment:Wp,envmap_vertex:kp,fog_vertex:Dp,fog_pars_vertex:Fp,fog_fragment:Op,fog_pars_fragment:Up,gradientmap_pars_fragment:zp,lightmap_pars_fragment:Bp,lights_lambert_fragment:Vp,lights_lambert_pars_fragment:Hp,lights_pars_begin:Gp,lights_toon_fragment:qp,lights_toon_pars_fragment:Xp,lights_phong_fragment:jp,lights_phong_pars_fragment:$p,lights_physical_fragment:Yp,lights_physical_pars_fragment:Zp,lights_fragment_begin:Kp,lights_fragment_maps:Jp,lights_fragment_end:Qp,lightprobes_pars_fragment:ef,logdepthbuf_fragment:tf,logdepthbuf_pars_fragment:nf,logdepthbuf_pars_vertex:sf,logdepthbuf_vertex:rf,map_fragment:af,map_pars_fragment:of,map_particle_fragment:lf,map_particle_pars_fragment:cf,metalnessmap_fragment:uf,metalnessmap_pars_fragment:hf,morphinstance_vertex:df,morphcolor_vertex:pf,morphnormal_vertex:ff,morphtarget_pars_vertex:mf,morphtarget_vertex:gf,normal_fragment_begin:yf,normal_fragment_maps:xf,normal_pars_fragment:_f,normal_pars_vertex:bf,normal_vertex:vf,normalmap_pars_fragment:wf,clearcoat_normal_fragment_begin:Mf,clearcoat_normal_fragment_maps:Sf,clearcoat_pars_fragment:Af,iridescence_pars_fragment:Tf,opaque_fragment:Ef,packing:Rf,premultiplied_alpha_fragment:Pf,project_vertex:Cf,dithering_fragment:If,dithering_pars_fragment:Nf,roughnessmap_fragment:Lf,roughnessmap_pars_fragment:kf,shadowmap_pars_fragment:Df,shadowmap_pars_vertex:Ff,shadowmap_vertex:Of,shadowmask_pars_fragment:Uf,skinbase_vertex:zf,skinning_pars_vertex:Bf,skinning_vertex:Vf,skinnormal_vertex:Hf,specularmap_fragment:Gf,specularmap_pars_fragment:Wf,tonemapping_fragment:qf,tonemapping_pars_fragment:Xf,transmission_fragment:jf,transmission_pars_fragment:$f,uv_pars_fragment:Yf,uv_pars_vertex:Zf,uv_vertex:Kf,worldpos_vertex:Jf,background_vert:Qf,background_frag:em,backgroundCube_vert:tm,backgroundCube_frag:im,cube_vert:nm,cube_frag:sm,depth_vert:rm,depth_frag:am,distance_vert:om,distance_frag:lm,equirect_vert:cm,equirect_frag:um,linedashed_vert:hm,linedashed_frag:dm,meshbasic_vert:pm,meshbasic_frag:fm,meshlambert_vert:mm,meshlambert_frag:gm,meshmatcap_vert:ym,meshmatcap_frag:xm,meshnormal_vert:_m,meshnormal_frag:bm,meshphong_vert:vm,meshphong_frag:wm,meshphysical_vert:Mm,meshphysical_frag:Sm,meshtoon_vert:Am,meshtoon_frag:Tm,points_vert:Em,points_frag:Rm,shadow_vert:Pm,shadow_frag:Cm,sprite_vert:Im,sprite_frag:Nm},ne={common:{diffuse:{value:new de(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pe}},envmap:{envMap:{value:null},envMapRotation:{value:new pe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pe},normalScale:{value:new ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new de(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new de(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0},uvTransform:{value:new pe}},sprite:{diffuse:{value:new de(16777215)},opacity:{value:1},center:{value:new ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}}},cu={basic:{uniforms:rt([ne.common,ne.specularmap,ne.envmap,ne.aomap,ne.lightmap,ne.fog]),vertexShader:_e.meshbasic_vert,fragmentShader:_e.meshbasic_frag},lambert:{uniforms:rt([ne.common,ne.specularmap,ne.envmap,ne.aomap,ne.lightmap,ne.emissivemap,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.fog,ne.lights,{emissive:{value:new de(0)},envMapIntensity:{value:1}}]),vertexShader:_e.meshlambert_vert,fragmentShader:_e.meshlambert_frag},phong:{uniforms:rt([ne.common,ne.specularmap,ne.envmap,ne.aomap,ne.lightmap,ne.emissivemap,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.fog,ne.lights,{emissive:{value:new de(0)},specular:{value:new de(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:_e.meshphong_vert,fragmentShader:_e.meshphong_frag},standard:{uniforms:rt([ne.common,ne.envmap,ne.aomap,ne.lightmap,ne.emissivemap,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.roughnessmap,ne.metalnessmap,ne.fog,ne.lights,{emissive:{value:new de(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag},toon:{uniforms:rt([ne.common,ne.aomap,ne.lightmap,ne.emissivemap,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.gradientmap,ne.fog,ne.lights,{emissive:{value:new de(0)}}]),vertexShader:_e.meshtoon_vert,fragmentShader:_e.meshtoon_frag},matcap:{uniforms:rt([ne.common,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.fog,{matcap:{value:null}}]),vertexShader:_e.meshmatcap_vert,fragmentShader:_e.meshmatcap_frag},points:{uniforms:rt([ne.points,ne.fog]),vertexShader:_e.points_vert,fragmentShader:_e.points_frag},dashed:{uniforms:rt([ne.common,ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_e.linedashed_vert,fragmentShader:_e.linedashed_frag},depth:{uniforms:rt([ne.common,ne.displacementmap]),vertexShader:_e.depth_vert,fragmentShader:_e.depth_frag},normal:{uniforms:rt([ne.common,ne.bumpmap,ne.normalmap,ne.displacementmap,{opacity:{value:1}}]),vertexShader:_e.meshnormal_vert,fragmentShader:_e.meshnormal_frag},sprite:{uniforms:rt([ne.sprite,ne.fog]),vertexShader:_e.sprite_vert,fragmentShader:_e.sprite_frag},background:{uniforms:{uvTransform:{value:new pe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_e.background_vert,fragmentShader:_e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new pe}},vertexShader:_e.backgroundCube_vert,fragmentShader:_e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_e.cube_vert,fragmentShader:_e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_e.equirect_vert,fragmentShader:_e.equirect_frag},distance:{uniforms:rt([ne.common,ne.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_e.distance_vert,fragmentShader:_e.distance_frag},shadow:{uniforms:rt([ne.lights,ne.fog,{color:{value:new de(0)},opacity:{value:1}}]),vertexShader:_e.shadow_vert,fragmentShader:_e.shadow_frag}};cu.physical={uniforms:rt([cu.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pe},clearcoatNormalScale:{value:new ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new pe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pe},sheen:{value:0},sheenColor:{value:new de(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pe},transmissionSamplerSize:{value:new ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pe},attenuationDistance:{value:0},attenuationColor:{value:new de(0)},specularColor:{value:new de(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pe},anisotropyVector:{value:new ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pe}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag};var Lm=new pe;Lm.set(-1,0,0,0,1,0,0,0,1);var Db={[mo]:"LINEAR_TONE_MAPPING",[go]:"REINHARD_TONE_MAPPING",[yo]:"CINEON_TONE_MAPPING",[xo]:"ACES_FILMIC_TONE_MAPPING",[bo]:"AGX_TONE_MAPPING",[vo]:"NEUTRAL_TONE_MAPPING",[_o]:"CUSTOM_TONE_MAPPING"};var Fb=new Float32Array(16),Ob=new Float32Array(9),Ub=new Float32Array(4);var zb={[mo]:"Linear",[go]:"Reinhard",[yo]:"Cineon",[xo]:"ACESFilmic",[bo]:"AgX",[vo]:"Neutral",[_o]:"Custom"};var Bb={[zc]:"SHADOWMAP_TYPE_PCF",[Bc]:"SHADOWMAP_TYPE_VSM"};var Vb={[Yc]:"ENVMAP_MODE_REFRACTION"};var Hb={[Vr]:"ENVMAP_BLENDING_MULTIPLY",[Xc]:"ENVMAP_BLENDING_MIX",[jc]:"ENVMAP_BLENDING_ADD"};var km=new pe;km.set(-1,0,0,0,1,0,0,0,1);var Gb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);function Dm(o,e){if(o==="duckbill")return{kind:o,width:e?.width??2.394,height:e?.height??.4,spread:25};if(o==="diffuser")return{kind:o,spread:36};if(o==="swirl")return{kind:o,angle:30}}var Fm=o=>o.nozzle?.kind==="duckbill"?[o.nozzle.width,o.nozzle.height]:[o.diameter,o.diameter];function du(o){let e=o.nozzle;if(!["pump","inlet"].includes(o.type)||o.spray)throw Error("\u55B7\u53E3\u4EC5\u7528\u4E8E\u5355\u4E2A\u8FDB\u6C34\u53E3\u6216\u9020\u6D41\u6CF5");if(!e||!Dm(e.kind))throw Error("\u672A\u77E5\u51FA\u6C34\u5F62\u6001");let t=(n,s,a)=>Number.isFinite(n)&&n>=s&&n<=a;if(e.kind==="duckbill"&&![e.width,e.height].every(n=>t(n,.01,1e3)))throw Error("\u9E2D\u5634\u51C0\u5BBD\u3001\u51C0\u9AD8\u5E94\u4E3A 0.01\uFF5E1000 cm");if(e.kind==="swirl"){if(!t(e.angle,-70,70))throw Error("\u65CB\u6D41\u89D2\u5E94\u5728 \xB170\xB0 \u4EE5\u5185")}else if(!t(e.spread,0,140))throw Error("\u5168\u6269\u6563\u89D2\u5E94\u4E3A 0\uFF5E140\xB0")}function Om(o){let e=new St(...o.rotation.map(t=>t*Math.PI/180),"YXZ");return[new U(0,1,0).applyEuler(e).toArray(),new U(0,0,1).applyEuler(e).toArray()]}function Um(o,e,t){let n=o.kind==="swirl",s=Math.tan((n?o.angle:o.spread/2)*Math.PI/180);if(o.kind==="duckbill")return[0,Math.max(-1,Math.min(1,t))*s];let a=s/Math.max(1,Math.hypot(e,t));return n?[-t*a,e*a]:[e*a,t*a]}var hu=(o,e,t,n)=>o[0]*e+o[1]*t+o[2]*n;function pu(o,e,t){let n=o.nozzle,s=n.kind==="duckbill",[a,i]=Om(o),[r,l]=Fm(o),c=Math.max(r/2,t*1.06),u=Math.max(l/2,t*1.06),d=Math.max(Math.min(c,u)*.82,t*1.25),m=f=>Math.min(1,Math.max(0,.5+f/t));return{depth:d,area:s?4*c*u:Math.PI*c*u,extent:e.map((f,x)=>s?(Math.abs(i[x])*r+Math.abs(a[x])*l)/2:Math.hypot(i[x],a[x])*r/2),sample(f,x,v,A,P,C){let R=1-C*C/(1.45*d*d);if(R<=0)return;let E=hu(a,v,A,P),k=hu(i,v,A,P),D=R*(s?m(u-Math.abs(E))*m(c-Math.abs(k)):m(c-Math.hypot(E,k)));if(D<=0)return;let[T,y]=Um(n,E/u,k/c);f.push([x,D,e.map((g,h)=>g+T*a[h]+y*i[h])])}}}function qr(o,e,t,n){let{o:s,active:a,dir:i,wid:r,r:l,depth:c}=o,u=o.sum??a.reduce((x,v)=>x+v[1],0),d=e/3.6/(o.jetArea??Math.PI*r*(s.spray?Math.max(.05,Math.min(r,l)):r)),m=s.type==="outlet",f=Math.abs(d);for(let[x,v,A=i]of a){s.type!=="pump"&&n(x,(m?-1:1)*e/3.6*v/u),A!==i&&(f=Math.max(f,Math.abs(d)*Math.hypot(...A)));let P=v*Math.abs(d)/c*(s.skimmer!=null?0:m?1.2:3);t[4*x]+=P;for(let C=0;C<3;C++)t[4*x+1+C]+=P*A[C]*d}return f}var Tn=(o,e,t=1,n=0)=>({id:o,field:e,scale:t,offset:n}),vi=(o,e,t,n,s,a)=>({id:o,label:e,unit:t,targets:n,min:s,max:a}),fu=(o,e,t)=>vi("flow",t,"L/h",[Tn(o,"flow"),Tn(e,"flow")],0,2e4);function mu(o){let e=t=>o.objects.find(n=>n.id===t);if(o.rear){let t=e("wallMain"),n=t?t.position[2]-t.size[2]/2:15,[s,a]=o.domain.size;o.settings.coarse=!0,o.ui??={title:"\u80CC\u6EE4\u8BBE\u8BA1",seconds:8,hint:"\u84DD\u677F\u4E0B\u901A\uFF0C\u7EFF\u677F\u4E0A\u7FFB\u3002\u56FA\u5B9A\u6DB2\u4F4D\uFF0C\u4E0D\u8BA1\u6EE4\u6750\u963B\u529B\u3002",camera:[.5,.72,1],storage:"flowlab-rear",referenceFlow:"return",streamlineSeed:"sill",portSeeds:12,profile:{name:"\u80CC\u6EE4\u5256\u9762",z:[0,n],note:"\u84DD\u8272\u677F\u4E0B\u901A    \xB7    \u7EFF\u8272\u677F\u4E0A\u7FFB",labels:[{x:8,text:"01  \u8FDB\u6C34\u4ED3"},{x:19,text:"\u4E0A\u5347"},{x:30.5,text:"02  \u4E2D\u4ED3"},{x:42,text:"\u4E0A\u5347"},{x:52.5,text:"03  \u6CF5\u4ED3"},{x:8,y:o.domain.level-2,text:"\u4E3B\u7F38\u8FDB\u6C34"},{x:52,y:5,text:"\u56DE\u6C34\u6CF5",color:"#df722a"}]}};for(let r of o.objects)r.style==="divider"&&(r.opacity=.23),["under","over"].includes(r.style)&&(r.opacity=.75,r.profile=!0);e("return")&&(e("return").connectTo="pickup");let i=(r,...l)=>[0,1].flatMap(c=>l.map(u=>Tn(r+c,...u)));if(o.controls??=[fu("return","pickup","\u56DE\u6C34\u6D41\u91CF"),vi("gap","\u4E24\u7EC4\u5E95\u7F1D","cm",i("under",["size.1",-1,a],["position.1",.5,a/2]),1,a-1),vi("crest","\u4E0A\u7FFB\u677F\u9AD8","cm",i("over",["size.1"],["position.1",.5]),1,a-1),vi("angle","\u56DE\u6C34\u4EF0\u89D2","\xB0",[Tn("return","rotation.2")],-90,90)],!o.measurements){let r=(l,c,u,d,m,f,x)=>({id:l,type:"flowSection",name:c,center:u,normal:d,width:m,height:f,...x?{track:x}:{}});o.measurements=[r("entry","\u4E3B\u7F38\u5165\u6EE4",[s/2,a/2,n],[0,0,-1],s,a)];for(let l of[0,1]){let c=e("under"+l),u=e("over"+l);if(!c||!u)continue;let d=c.position[0]+c.size[0]/2,m=u.position[0]-u.size[0]/2,f=(x,v)=>r("meter-"+x.id,v+" "+(l+1),[x.position[0],a/2,n/2],[1,0,0],n,a,x.id);o.measurements.push(f(c,"\u5E95\u7F1D"),r("rise"+l,"\u4E0A\u5347\u9053 "+(l+1),[(d+m)/2,o.domain.level/2,n/2],[0,1,0],m-d,n),f(u,"\u677F\u9876"))}}delete o.rear}o.photo&&(o.ui??={title:"\u5C3C\u7279\u5229 2 \u53F7\u58C1\u6302",hint:"\u9ED8\u8BA4\u6D41\u91CF\u3001\u4EF0\u89D2\u548C\u8868\u5438\u5360\u6BD4\u5747\u4E3A\u4F30\u503C\u3002\u8868\u5438\u5173\u95ED\u65F6\u586B 0\u3002",seconds:20,scaleLayout:!0,trim:!0,portSeeds:36,camera:[.24,.32,1],storage:"flowlab-studio"},o.controls??=[fu("bar","suction","\u8FC7\u6EE4\u6D41\u91CF"),vi("angle","\u56DE\u6C34\u4EF0\u89D2","\xB0",[Tn("bar","rotation.2")],-90,90),vi("share","\u8868\u9762\u5438\u6C34\u5360\u6BD4","%",[Tn("suction","skimmer")],0,100)],delete o.photo),o.machine&&(o.ui??={title:"\u504F\u5FC3\u8F6C\u76D8",hint:"\u6574\u673A\u4EC5\u4F5C\u53C2\u7167\u3002\u5F53\u524D\u6C42\u89E3\u5355\u7BA1\u6C34\u6D41\uFF0C\u4E0D\u542B\u5316\u5B66\u53CD\u5E94\u6216\u7403\u6DB2\u8026\u5408\u3002",seconds:5},o.controls??=[vi("swing","\u5355\u4FA7\u6446\u5E45","\xB0",[{scope:"settings",field:"angle"}],0,90),vi("freq","\u9891\u7387","Hz",[{scope:"settings",field:"frequency"}],0,20)]),o.controls&&Array.isArray(o.controls)&&(o.controls=o.controls.filter(t=>!Array.isArray(t.targets)||t.targets.every(n=>n.scope&&n.scope!=="object"||e(n.id))))}var at=Number.isFinite,Xr=o=>Array.isArray(o)&&o.length===3&&o.every(at),gu=/^[a-zA-Z0-9_.-]{1,64}$/,Re=(o,e)=>{if(!o)throw Error(e)},zm=[[2,1],[0,2],[0,1]];function yu(o,e){let t=String(e.field).split("."),n=e.scope==="link"?o.water?.links?.find(a=>a.id===e.id):e.scope==="settings"?o.settings:e.scope==="domain"?o.domain:e.scope==="measurement"?o.measurements.find(a=>a.id===e.id):o.objects.find(a=>a.id===e.id);Re(n&&/^(area|length|friction|lossK|limitArea|crest|cutoff|cd|sill|flow|diameter|drag|resistance|clogging|capturePct|skimmer|inner|width|height|resolution|level|frequency|angle|amplitude|radius|duration|nozzle\.(width|height|spread|angle)|spray\.(holes|length|bodyRadius)|(center|position|rotation|size)\.[012]|keyframes\.\d+\.(time|ax|az|omega|alpha))$/.test(e.field),"\u65E0\u6548\u7ED1\u5B9A "+e.id+" / "+e.field);for(let a of t.slice(0,-1))Re(n&&Object.hasOwn(n,a),"\u7ED1\u5B9A\u8DEF\u5F84\u4E0D\u5B58\u5728"),n=n[a];let s=t.at(-1);return Re(n&&Object.hasOwn(n,s)&&at(n[s]),"\u5B57\u6BB5\u987B\u4E3A\u5DF2\u6709\u6570\u5B57 "+e.field),{o:n,key:s}}function xu(o,e){for(let[t,n]of Object.entries(e)){let s=o.controls.find(a=>a.id===t);Re(s&&at(n)&&n>=(s.min??-1/0)&&n<=(s.max??1/0),"\u63A7\u4EF6\u4E0D\u5B58\u5728\u6216\u8D85\u51FA\u8303\u56F4 "+t);for(let a of s.targets){let{o:i,key:r}=yu(o,a);i[r]=n*(a.scale??1)+(a.offset??0)}}}function Bm(o,e){Re(o&&typeof o=="object"&&!Array.isArray(o),"\u5207\u9762\u53C2\u6570\u5E94\u4E3A\u5BF9\u8C61"),o.axis!==void 0&&Re(["z","x","y","average","free"].includes(o.axis)&&!(o.axis==="average"&&e==="slice"),"\u5207\u9762\u65B9\u5411\u65E0\u6548"),o.heat!==void 0&&Re(["speed","slow","none"].includes(o.heat),"\u77E2\u91CF\u5E95\u8272\u65E0\u6548");for(let[t,n,s]of[["at",0,100],["yaw",-180,180],["tilt",-90,90],["density",6,45],["length",.5,1.6]]){let a=o[t];a!==void 0&&Re(at(a)&&a>=n&&a<=s&&(t!=="density"||Number.isInteger(a)),"\u5207\u9762\u53C2\u6570\u65E0\u6548 "+t)}}function jr(o){o.measurements??=[],o.controls??=[],o.ui??={};let{ui:e,measurements:t,controls:n,settings:s}=o;Re(Array.isArray(t)&&t.length<=100&&Array.isArray(n)&&n.length<=80,"\u6700\u591A 100 \u4E2A\u6D4B\u91CF\u548C 80 \u4E2A\u63A7\u4EF6"),Re(typeof e=="object"&&!Array.isArray(e),"ui \u5E94\u4E3A\u5BF9\u8C61");let a=new Set(o.objects.map(r=>r.id));for(let[r,l]of t.entries())l.id??="meter-"+(r+1),Re(gu.test(l.id)&&typeof l.id=="string"&&!a.has(l.id),"\u6D4B\u91CF ID \u65E0\u6548\u6216\u91CD\u590D "+l.id),a.add(l.id),l.name=String(l.name||l.id).slice(0,50),Re(["flowSection","speedRegion"].includes(l.type)&&Xr(l.center),"\u6D4B\u91CF\u9700\u8981\u7C7B\u578B\u548C center"),l.type==="flowSection"?(Re(Xr(l.normal)&&l.normal.filter(c=>c!==0).length===1&&Math.hypot(...l.normal)===1,"\u65AD\u9762\u6CD5\u5411\u987B\u4E3A \xB1X\u3001\xB1Y \u6216 \xB1Z \u7684\u5355\u4F4D\u5411\u91CF"),Re([l.width,l.height].every(c=>at(c)&&c>0),"\u65AD\u9762\u5BBD\u9AD8\u5FC5\u987B\u4E3A\u6B63\u6570")):Re(Xr(l.size)&&l.size.every(c=>c>0),"\u533A\u57DF\u9700\u8981\u6B63\u7684\u4E09\u7EF4\u5C3A\u5BF8"),l.track&&Re(o.objects.some(c=>c.id===l.track),"\u65AD\u9762\u8DDF\u968F\u5BF9\u8C61\u4E0D\u5B58\u5728 "+l.track);let i=new Set;for(let r of n){Re(typeof r.id=="string"&&gu.test(r.id)&&!i.has(r.id)&&Array.isArray(r.targets)&&r.targets.length>0&&r.targets.length<=350,"\u63A7\u4EF6 ID \u91CD\u590D\u6216\u7F3A\u5C11\u7ED1\u5B9A"),i.add(r.id),r.label=String(r.label||r.id).slice(0,48),r.unit=String(r.unit||"").slice(0,18),Re((r.min==null||at(r.min))&&(r.max==null||at(r.max))&&!(r.min>r.max),"\u63A7\u4EF6\u8303\u56F4\u4E0D\u5408\u6CD5");for(let l of r.targets)Re(at(l.scale??1)&&(l.scale??1)!==0&&at(l.offset??0),"\u7ED1\u5B9A\u7CFB\u6570\u4E0D\u5408\u6CD5"),yu(o,l)}if(e.locate!=null&&Re(["min","max"].includes(e.locate),"ui.locate \u5E94\u53D6 min \u6216 max"),e.display!=null&&Re(["lines","slice","vectors","particles","off"].includes(e.display),"\u663E\u793A\u6A21\u5F0F\u65E0\u6548"),e.plane!=null&&Bm(e.plane,e.display),e.seconds!=null&&Re(at(e.seconds)&&e.seconds>0&&e.seconds<=180,"\u5B9A\u65F6\u65F6\u95F4\u8D85\u51FA\u8303\u56F4"),e.camera&&Re(Xr(e.camera)&&Math.hypot(...e.camera)>0,"\u76F8\u673A\u65B9\u5411\u65E0\u6548"),e.profile){let r=e.profile;Re(Array.isArray(r.z)&&r.z.length===2&&r.z.every(at)&&r.z[0]<r.z[1]&&r.z[1]>0&&r.z[0]<o.domain.size[2],"\u5256\u9762 z \u8303\u56F4\u65E0\u6548"),Re(Array.isArray(r.labels??[])&&(r.labels??[]).every(l=>at(l.x)&&(l.y==null||at(l.y))&&typeof l.text=="string"),"\u6807\u6CE8\u9700\u5305\u542B x\u3001text \u548C\u53EF\u9009 y")}if(s.motion==="timeline"||s.keyframes!=null){let r=s.keyframes;Re(Array.isArray(r)&&r.length>=2&&r.length<=5e3,"\u8FD0\u52A8\u65F6\u95F4\u8868\u9700 2 \u81F3 5000 \u4E2A\u5173\u952E\u5E27");for(let[l,c]of r.entries())Re(at(c.time)&&(l?c.time>r[l-1].time:c.time===0)&&["ax","az","omega","alpha"].every(u=>at(c[u]??0)),"\u8FD0\u52A8\u65F6\u95F4\u987B\u4ECE 0 \u5F00\u59CB\u4E14\u4E25\u683C\u9012\u589E\uFF0C\u7F3A\u7701\u5206\u91CF\u4E3A 0")}return o}function _u(o,e){let t=o.keyframes,n=t.at(-1).time;if(o.loop&&(e%=n),e>n)return[0,0,0,0];let s=1;for(;s<t.length-1&&e>t[s].time;)s++;let a=t[s-1],i=t[s],r=(e-a.time)/(i.time-a.time);return["ax","az","alpha","omega"].map(l=>(a[l]??0)*(1-r)+(i[l]??0)*r)}function Uo(o,e,t,n,s){let a=[e.nx,e.ny,e.nz],i=[1,e.sy,e.sx],{step:r}=e,l=[],c=[];for(let u of o.measurements){if(u.disabled)continue;let{id:d,name:m}=u,f=u.center.slice();if(u.type==="speedRegion"){let g=n.filter(h=>s(e,h).every((p,b)=>p>=f[b]-u.size[b]/2&&p<f[b]+u.size[b]/2));c.push({id:d,name:m,ids:g});continue}let x=u.normal.findIndex(g=>g!==0),[v,A]=zm[x],P=u.normal[x];u.track&&(f[x]=o.objects.find(g=>g.id===u.track).position[x]);let C=Math.round(f[x]/r[x]),R=[],E=(g,h)=>[Math.max(1,Math.ceil((f[g]-h/2)/r[g]+.5)),Math.min(a[g]+1,Math.ceil((f[g]+h/2)/r[g]+.5))],[k,D]=E(v,u.width),[T,y]=E(A,u.height);if(C>0&&C<a[x])for(let g=k;g<D;g++)for(let h=T;h<y;h++){let p=(C+1)*i[x]+g*i[v]+h*i[A];t[p]&&t[p-i[x]]&&R.push(p+x*e.M)}f[x]=C*r[x],l.push({id:d,name:m,center:f,faces:R,area:r[v]*r[A],sign:P})}return{planes:l,zones:c}}var bu={controls:[{id:"flow",label:"\u6D41\u91CF",unit:"L/h",min:0,max:3e3,targets:[{id:"in",field:"flow"},{id:"out",field:"flow"}]}],values:{flow:600},measurements:[{type:"flowSection",id:"gate",center:[10,5,5],normal:[1,0,0],width:10,height:10},{type:"speedRegion",id:"zone",center:[5,5,5],size:[5,5,5]}],axes:"Section width/height axes for normals X,Y,Z are Z/Y, X/Z, X/Y. Optional track object id follows normal coordinate. Point probe is an object.",ui:{display:"vectors",plane:{axis:"average",heat:"slow",density:18,length:1},locate:"max",title:"\u53C2\u6570",hint:"",seconds:8,profile:{name:"\u6B63\u5256\u9762",z:[0,10]}},binding:"targets = {id,field,scale=1,offset=0,scope=object|domain|settings|measurement|link}. field = value * scale + offset",timeline:"settings.motion = timeline, keyframes [{time:0,ax:0,az:0,omega:0,alpha:0},...], time s, cm/s\xB2, rad/s, rad/s\xB2. loop optional."};var vu={name:"\u6EE4\u6750\u4E0E\u9C7C\u4FBF \xB7 \u4E09\u4ED3\u80CC\u6EE4",domain:{shape:"box",size:[60,40,40],level:36},settings:{resolution:60,motion:"none",frequency:1,angle:7,radius:5.5,amplitude:1,duration:5,coarse:!0},objects:[{type:"box",position:[1,20,15.5],size:[2,40,1],rotation:[0,0,0],role:"solid",id:"wallLeft",name:"\u8FDB\u6C34\u7A97\u5DE6\u6846",color:"#416679",style:"divider",opacity:.23},{type:"box",position:[8,16,15.5],size:[12,32,1],rotation:[0,0,0],role:"solid",id:"sill",name:"\u8FDB\u6C34\u7A97\u4E0B\u6CBF",color:"#416679",style:"divider",opacity:.23},{type:"box",position:[37,20,15.5],size:[46,40,1],rotation:[0,0,0],role:"solid",id:"wallMain",name:"\u4E3B\u7F38\u9694\u677F",color:"#416679",style:"divider",opacity:.23},{type:"box",position:[16.5,22,7.5],size:[1,36,15],rotation:[0,0,0],role:"solid",id:"under0",name:"\u4E0B\u901A\u677F 1",color:"#15567d",style:"under",opacity:.75,profile:!0},{type:"box",position:[21.5,16,7.5],size:[1,32,15],rotation:[0,0,0],role:"solid",id:"over0",name:"\u4E0A\u7FFB\u677F 1",color:"#009585",style:"over",opacity:.75,profile:!0},{type:"box",position:[39.5,22,7.5],size:[1,36,15],rotation:[0,0,0],role:"solid",id:"under1",name:"\u4E0B\u901A\u677F 2",color:"#15567d",style:"under",opacity:.75,profile:!0},{type:"box",position:[44.5,16,7.5],size:[1,32,15],rotation:[0,0,0],role:"solid",id:"over1",name:"\u4E0A\u7FFB\u677F 2",color:"#009585",style:"over",opacity:.75,profile:!0},{type:"inlet",position:[53,32,19],size:[9,9,9],rotation:[0,-138,-12],role:"reference",diameter:3.6,flow:600,id:"return",name:"\u4E3B\u7F38\u56DE\u6C34",style:"return",connectTo:"pickup"},{type:"outlet",position:[52,5,7.5],size:[9,9,9],rotation:[0,0,90],role:"reference",diameter:5,flow:600,id:"pickup",name:"\u6CF5\u4ED3\u5438\u6C34",style:"pickup"},{type:"media",material:"floss",id:"pad",name:"\u8FDB\u6C34\u4ED3 \xB7 \u7269\u7406\u68C9",position:[8,24,7.5],size:[16,4,15],clogging:0},{type:"media",material:"rings",id:"bio",name:"\u4E2D\u4ED3 \xB7 \u9676\u74F7\u73AF",position:[30.5,15,7.5],size:[17,16,15]}],version:1,ui:{title:"\u80CC\u6EE4\u8BBE\u8BA1",seconds:8,hint:"\u5207\u5230\u300C\u8FC7\u6EE4\u300D\u53EF\u8FFD\u8E2A\u9C7C\u4FBF\u3001\u542F\u7528\u6CF5\u66F2\u7EBF\u3002\u6EE4\u6750\u53C2\u6570\u4E3A\u8BD5\u7B97\u503C\u3002",camera:[.5,.72,1],storage:"flowlab.filtered",referenceFlow:"return",streamlineSeed:"sill",portSeeds:12,profile:{name:"\u80CC\u6EE4\u5256\u9762",z:[0,15],note:"\u84DD\u8272\u677F\u4E0B\u901A    \xB7    \u7EFF\u8272\u677F\u4E0A\u7FFB",labels:[{x:8,text:"01  \u8FDB\u6C34\u4ED3"},{x:19,text:"\u4E0A\u5347"},{x:30.5,text:"02  \u4E2D\u4ED3"},{x:42,text:"\u4E0A\u5347"},{x:52.5,text:"03  \u6CF5\u4ED3"},{x:8,y:34,text:"\u4E3B\u7F38\u8FDB\u6C34"},{x:52,y:5,text:"\u56DE\u6C34\u6CF5",color:"#df722a"}]}},controls:[{id:"flow",label:"\u56DE\u6C34\u6D41\u91CF",unit:"L/h",targets:[{id:"return",field:"flow",scale:1,offset:0},{id:"pickup",field:"flow",scale:1,offset:0}],min:0,max:2e4},{id:"gap",label:"\u4E24\u7EC4\u5E95\u7F1D",unit:"cm",targets:[{id:"under0",field:"size.1",scale:-1,offset:40},{id:"under0",field:"position.1",scale:.5,offset:20},{id:"under1",field:"size.1",scale:-1,offset:40},{id:"under1",field:"position.1",scale:.5,offset:20}],min:1,max:39},{id:"crest",label:"\u4E0A\u7FFB\u677F\u9AD8",unit:"cm",targets:[{id:"over0",field:"size.1",scale:1,offset:0},{id:"over0",field:"position.1",scale:.5,offset:0},{id:"over1",field:"size.1",scale:1,offset:0},{id:"over1",field:"position.1",scale:.5,offset:0}],min:1,max:39},{id:"angle",label:"\u56DE\u6C34\u4EF0\u89D2",unit:"\xB0",targets:[{id:"return",field:"rotation.2",scale:1,offset:0}],min:-90,max:90},{id:"clog",label:"\u7269\u7406\u68C9\u5835\u585E",unit:"%",min:0,max:100,targets:[{id:"pad",field:"clogging"}]}],measurements:[{id:"entry",type:"flowSection",name:"\u4E3B\u7F38\u5165\u6EE4",center:[30,20,15],normal:[0,0,-1],width:60,height:40},{id:"meter-under0",type:"flowSection",name:"\u5E95\u7F1D 1",center:[16.5,20,7.5],normal:[1,0,0],width:15,height:40,track:"under0"},{id:"rise0",type:"flowSection",name:"\u4E0A\u5347\u9053 1",center:[19,18,7.5],normal:[0,1,0],width:4,height:15},{id:"meter-over0",type:"flowSection",name:"\u677F\u9876 1",center:[21.5,20,7.5],normal:[1,0,0],width:15,height:40,track:"over0"},{id:"meter-under1",type:"flowSection",name:"\u5E95\u7F1D 2",center:[39.5,20,7.5],normal:[1,0,0],width:15,height:40,track:"under1"},{id:"rise1",type:"flowSection",name:"\u4E0A\u5347\u9053 2",center:[42,18,7.5],normal:[0,1,0],width:4,height:15},{id:"meter-over1",type:"flowSection",name:"\u677F\u9876 2",center:[44.5,20,7.5],normal:[1,0,0],width:15,height:40,track:"over1"}],tracking:{count:400,seconds:90,seed:42,settling:.35,lift:1.5,entry:"entry",returnId:"return",center:[30,18,28],size:[60,36,24],release:"volume"}};var wu={name:"\u4E09\u4ED3\u80CC\u6EE4\u7F38 \xB7 60 \xD7 40 \xD7 40",domain:{shape:"box",size:[60,40,40],level:36},settings:{resolution:60,motion:"none",frequency:1,angle:7,radius:5.5,amplitude:1,duration:5,coarse:!0},objects:[{type:"box",position:[1,20,15.5],size:[2,40,1],rotation:[0,0,0],role:"solid",id:"wallLeft",name:"\u8FDB\u6C34\u7A97\u5DE6\u6846",color:"#416679",style:"divider",opacity:.23},{type:"box",position:[8,16,15.5],size:[12,32,1],rotation:[0,0,0],role:"solid",id:"sill",name:"\u8FDB\u6C34\u7A97\u4E0B\u6CBF",color:"#416679",style:"divider",opacity:.23},{type:"box",position:[37,20,15.5],size:[46,40,1],rotation:[0,0,0],role:"solid",id:"wallMain",name:"\u4E3B\u7F38\u9694\u677F",color:"#416679",style:"divider",opacity:.23},{type:"box",position:[16.5,22,7.5],size:[1,36,15],rotation:[0,0,0],role:"solid",id:"under0",name:"\u4E0B\u901A\u677F 1",color:"#15567d",style:"under",opacity:.75,profile:!0},{type:"box",position:[21.5,16,7.5],size:[1,32,15],rotation:[0,0,0],role:"solid",id:"over0",name:"\u4E0A\u7FFB\u677F 1",color:"#009585",style:"over",opacity:.75,profile:!0},{type:"box",position:[39.5,22,7.5],size:[1,36,15],rotation:[0,0,0],role:"solid",id:"under1",name:"\u4E0B\u901A\u677F 2",color:"#15567d",style:"under",opacity:.75,profile:!0},{type:"box",position:[44.5,16,7.5],size:[1,32,15],rotation:[0,0,0],role:"solid",id:"over1",name:"\u4E0A\u7FFB\u677F 2",color:"#009585",style:"over",opacity:.75,profile:!0},{type:"inlet",position:[53,32,19],size:[9,9,9],rotation:[0,-138,-12],role:"reference",diameter:3.6,flow:600,id:"return",name:"\u4E3B\u7F38\u56DE\u6C34",style:"return",connectTo:"pickup"},{type:"outlet",position:[52,5,7.5],size:[9,9,9],rotation:[0,0,90],role:"reference",diameter:5,flow:600,id:"pickup",name:"\u6CF5\u4ED3\u5438\u6C34",style:"pickup"}],version:1,ui:{title:"\u80CC\u6EE4\u8BBE\u8BA1",seconds:8,hint:"\u80CC\u6EE4\u51C0\u6DF1 15 cm\u3002\u84DD\u677F\u4E0B\u901A\uFF0C\u7EFF\u677F\u4E0A\u7FFB\u3002\u56FA\u5B9A\u6DB2\u4F4D\uFF0C\u4E0D\u8BA1\u6EE4\u6750\u963B\u529B\u3002",camera:[.5,.72,1],storage:"flowlab-rear",referenceFlow:"return",streamlineSeed:"sill",portSeeds:12,profile:{name:"\u80CC\u6EE4\u5256\u9762",z:[0,15],note:"\u84DD\u8272\u677F\u4E0B\u901A    \xB7    \u7EFF\u8272\u677F\u4E0A\u7FFB",labels:[{x:8,text:"01  \u8FDB\u6C34\u4ED3"},{x:19,text:"\u4E0A\u5347"},{x:30.5,text:"02  \u4E2D\u4ED3"},{x:42,text:"\u4E0A\u5347"},{x:52.5,text:"03  \u6CF5\u4ED3"},{x:8,y:34,text:"\u4E3B\u7F38\u8FDB\u6C34"},{x:52,y:5,text:"\u56DE\u6C34\u6CF5",color:"#df722a"}]}},controls:[{id:"flow",label:"\u56DE\u6C34\u6D41\u91CF",unit:"L/h",targets:[{id:"return",field:"flow",scale:1,offset:0},{id:"pickup",field:"flow",scale:1,offset:0}],min:0,max:2e4},{id:"gap",label:"\u4E24\u7EC4\u5E95\u7F1D",unit:"cm",targets:[{id:"under0",field:"size.1",scale:-1,offset:40},{id:"under0",field:"position.1",scale:.5,offset:20},{id:"under1",field:"size.1",scale:-1,offset:40},{id:"under1",field:"position.1",scale:.5,offset:20}],min:1,max:39},{id:"crest",label:"\u4E0A\u7FFB\u677F\u9AD8",unit:"cm",targets:[{id:"over0",field:"size.1",scale:1,offset:0},{id:"over0",field:"position.1",scale:.5,offset:0},{id:"over1",field:"size.1",scale:1,offset:0},{id:"over1",field:"position.1",scale:.5,offset:0}],min:1,max:39},{id:"angle",label:"\u56DE\u6C34\u4EF0\u89D2",unit:"\xB0",targets:[{id:"return",field:"rotation.2",scale:1,offset:0}],min:-90,max:90}],measurements:[{id:"entry",type:"flowSection",name:"\u4E3B\u7F38\u5165\u6EE4",center:[30,20,15],normal:[0,0,-1],width:60,height:40},{id:"meter-under0",type:"flowSection",name:"\u5E95\u7F1D 1",center:[16.5,20,7.5],normal:[1,0,0],width:15,height:40,track:"under0"},{id:"rise0",type:"flowSection",name:"\u4E0A\u5347\u9053 1",center:[19,18,7.5],normal:[0,1,0],width:4,height:15},{id:"meter-over0",type:"flowSection",name:"\u677F\u9876 1",center:[21.5,20,7.5],normal:[1,0,0],width:15,height:40,track:"over0"},{id:"meter-under1",type:"flowSection",name:"\u5E95\u7F1D 2",center:[39.5,20,7.5],normal:[1,0,0],width:15,height:40,track:"under1"},{id:"rise1",type:"flowSection",name:"\u4E0A\u5347\u9053 2",center:[42,18,7.5],normal:[0,1,0],width:4,height:15},{id:"meter-over1",type:"flowSection",name:"\u677F\u9876 2",center:[44.5,20,7.5],normal:[1,0,0],width:15,height:40,track:"over1"}]};var Mu={name:"\u5C3C\u7279\u5229 2 \u53F7 \xB7 \u6211\u7684\u8349\u7F38",confirmedTankCm:{length:60,width:30,height:35},domain:{size:[60,35,30],shape:"box",level:32},settings:{resolution:48,motion:"none",frequency:1,angle:7,radius:5.5,amplitude:1,duration:5},objects:[{type:"inlet",position:[34.2,21.6,4.3],size:[7.5,7.5,7.5],rotation:[0,-90,22],role:"reference",diameter:.3,flow:450,id:"bar",name:"\u96E8\u6DCB\u7BA1 \xB7 \u56DE\u6C34",spray:{length:12.4,holes:12,bodyRadius:.73}},{type:"outlet",position:[17.4,14.4,4.8],size:[7.5,7.5,7.5],rotation:[0,0,90],role:"reference",diameter:2.4,flow:450,id:"suction",name:"\u8FC7\u6EE4\u5438\u6C34",skimmer:15},{type:"box",position:[56.3,16.6,3.6],size:[3.45,27.2,3.1],rotation:[0,0,0],role:"solid",id:"heater",name:"\u53F3\u540E\u4FA7\u52A0\u70ED\u68D2",style:"heater",color:"#202326"},{type:"box",position:[30,1.4,15],size:[60,2.8,30],rotation:[0,0,0],role:"solid",id:"sand",name:"\u6DF1\u8272\u5E95\u5E8A",color:"#453029"},{type:"polygon",position:[27.8,2.82,14.8],size:[50,.34,26],rotation:[0,0,0],role:"reference",points:[[3,0],[15,1],[29,0],[40,4],[51,14],[50,20],[52,24],[43,23],[39,25],[23,26],[8,25],[2,24],[3,21],[0,19],[1,10]],id:"pink",name:"\u7C89\u7802\u94FA\u9762",color:"#fb9b79"},{type:"rock",position:[42,5,12],size:[16,5.2,11],rotation:[2,-7,-5],role:"solid",id:"slate0",name:"\u53F3\u4FA7\u5C42\u5CA9 1",color:"#76664a"},{type:"rock",position:[48,5,14],size:[10,5.6,10],rotation:[2,-10,13],role:"solid",id:"slate1",name:"\u53F3\u4FA7\u5C42\u5CA9 2",color:"#948257"},{type:"rock",position:[43,7,13],size:[17,3.3,12],rotation:[2,5,8],role:"solid",id:"slate2",name:"\u53F3\u4FA7\u5C42\u5CA9 3",color:"#726448"},{type:"rock",position:[45,8.8,12],size:[16,2.7,11],rotation:[2,7,4],role:"solid",id:"slate3",name:"\u53F3\u4FA7\u5C42\u5CA9 4",color:"#a59a65"},{type:"rock",position:[46,10,12],size:[13,2,9],rotation:[2,-8,4],role:"solid",id:"slate4",name:"\u53F3\u4FA7\u5C42\u5CA9 5",color:"#bfb673"},{type:"rock",position:[39,9.4,13],size:[9,2.5,8],rotation:[2,17,-9],role:"solid",id:"slate5",name:"\u53F3\u4FA7\u5C42\u5CA9 6",color:"#ada267"},{type:"rock",position:[32,4.1,8],size:[12,3.8,8],rotation:[2,-10,4],role:"solid",id:"slate6",name:"\u540E\u666F\u5C0F\u77F3",color:"#86654e"},{type:"plant",position:[8,2.9,11],size:[6,8,6],rotation:[0,0,0],role:"reference",id:"plant0",name:"\u5DE6\u4FA7\u8349\u4E1B 1",style:"feather",drag:1.5},{type:"plant",position:[11.6,2.9,7],size:[7.7,15,7.7],rotation:[0,0,0],role:"reference",id:"plant1",name:"\u5DE6\u4FA7\u8349\u4E1B 2",style:"feather",drag:1.5},{type:"plant",position:[14.3,2.9,12],size:[7,11,7],rotation:[0,0,0],role:"reference",id:"plant2",name:"\u5DE6\u4FA7\u8349\u4E1B 3",style:"feather",drag:1.5},{type:"plant",position:[18.4,2.9,10],size:[7.8,12.5,7.8],rotation:[0,0,0],role:"reference",id:"plant3",name:"\u5DE6\u4FA7\u8349\u4E1B 4",style:"feather",drag:1.5},{type:"plant",position:[13,2.9,16.3],size:[6.6,5.3,6.6],rotation:[0,0,0],role:"reference",id:"plant4",name:"\u5DE6\u4FA7\u8349\u4E1B 5",style:"feather",drag:1.5},{type:"plant",position:[19,2.9,16],size:[7,6,7],rotation:[0,0,0],role:"reference",id:"plant5",name:"\u5DE6\u4FA7\u8349\u4E1B 6",style:"feather",drag:1.5},{type:"plant",position:[23.5,2.9,12.8],size:[8,7.7,8],rotation:[0,0,0],role:"reference",id:"plant6",name:"\u5DE6\u4FA7\u8349\u4E1B 7",style:"feather",drag:1.5},{type:"plant",position:[25.8,2.9,17],size:[7.6,5,7.6],rotation:[0,0,0],role:"reference",id:"plant7",name:"\u5DE6\u4FA7\u8349\u4E1B 8",style:"feather",drag:1.5},{type:"plant",position:[28.6,2.9,8.7],size:[5.7,6,5.7],rotation:[0,0,0],role:"reference",id:"plant8",name:"\u5DE6\u4FA7\u8349\u4E1B 9",style:"feather",drag:1.5},{type:"plant",position:[33.7,2.9,6.4],size:[6.5,10,6.5],rotation:[0,0,0],role:"reference",id:"plant9",name:"\u540E\u6392\u6C34\u8349 10",style:"feather",drag:1.5},{type:"plant",position:[37.8,2.9,5],size:[6.4,11,6.4],rotation:[0,0,0],role:"reference",id:"plant10",name:"\u540E\u6392\u6C34\u8349 11",style:"feather",drag:1.5},{type:"plant",position:[44,2.9,4],size:[6.2,8.5,6.2],rotation:[0,0,0],role:"reference",id:"plant11",name:"\u540E\u6392\u6C34\u8349 12",style:"feather",drag:1.5},{type:"plant",position:[48,2.9,5],size:[6,8.2,6],rotation:[0,0,0],role:"reference",id:"plant12",name:"\u540E\u6392\u6C34\u8349 13",style:"feather",drag:1.5},{type:"plant",position:[50,2.9,26.8],size:[4.3,3.2,4.3],rotation:[0,0,0],role:"reference",id:"plant13",name:"\u524D\u666F\u5C0F\u8349",style:"leaf",drag:1.5},{type:"probe",position:[30,29,23],size:[7.5,7.5,7.5],rotation:[0,0,0],role:"reference",id:"p0",name:"\u524D\u4E0A\u65B9",hidden:!0},{type:"probe",position:[30,6,23],size:[7.5,7.5,7.5],rotation:[0,0,0],role:"reference",id:"p1",name:"\u524D\u6392\u8FD1\u5E95",hidden:!0},{type:"probe",position:[14,8,10],size:[7.5,7.5,7.5],rotation:[0,0,0],role:"reference",id:"p2",name:"\u5DE6\u4FA7\u8349\u5185",hidden:!0},{type:"probe",position:[44,6,3],size:[7.5,7.5,7.5],rotation:[0,0,0],role:"reference",id:"p3",name:"\u77F3\u666F\u80CC\u540E",hidden:!0},{type:"probe",position:[55,6,22],size:[7.5,7.5,7.5],rotation:[0,0,0],role:"reference",id:"p4",name:"\u53F3\u524D\u89D2",hidden:!0}],version:1,ui:{title:"\u5C3C\u7279\u5229 2 \u53F7\u58C1\u6302",hint:"\u9ED8\u8BA4\u6D41\u91CF\u3001\u4EF0\u89D2\u548C\u8868\u5438\u5360\u6BD4\u5747\u4E3A\u4F30\u503C\u3002\u8868\u5438\u5173\u95ED\u65F6\u586B 0\u3002",seconds:20,scaleLayout:!0,trim:!0,portSeeds:36,camera:[.24,.32,1],storage:"flowlab-studio"},controls:[{id:"flow",label:"\u8FC7\u6EE4\u6D41\u91CF",unit:"L/h",targets:[{id:"bar",field:"flow",scale:1,offset:0},{id:"suction",field:"flow",scale:1,offset:0}],min:0,max:2e4},{id:"angle",label:"\u56DE\u6C34\u4EF0\u89D2",unit:"\xB0",targets:[{id:"bar",field:"rotation.2",scale:1,offset:0}],min:-90,max:90},{id:"share",label:"\u8868\u9762\u5438\u6C34\u5360\u6BD4",unit:"%",targets:[{id:"suction",field:"skimmer",scale:1,offset:0}],min:0,max:100}],measurements:[]};var Su={version:1,name:"\u6321\u677F\u6DF7\u5408\u901A\u9053",domain:{shape:"box",size:[60,20,20],level:17},settings:{resolution:42,motion:"none",frequency:1,angle:7,radius:5.5,amplitude:1,duration:5},objects:[{type:"inlet",position:[3,10,6],size:[4.25,4.25,4.25],rotation:[0,0,0],role:"reference",diameter:3,flow:600,id:"in",name:"\u8FDB\u6C34\u53E3 1"},{type:"outlet",position:[57,9,13],size:[4.25,4.25,4.25],rotation:[0,0,0],role:"reference",diameter:3,flow:600,id:"out",name:"\u51FA\u6C34\u53E3 2"},{type:"box",position:[15,8.5,7],size:[2,17,14],rotation:[0,0,0],role:"solid",id:"wall0",name:"\u6321\u677F 1"},{type:"box",position:[30,8.5,13],size:[2,17,14],rotation:[0,0,0],role:"solid",id:"wall1",name:"\u6321\u677F 2"},{type:"box",position:[45,8.5,7],size:[2,17,14],rotation:[0,0,0],role:"solid",id:"wall2",name:"\u6321\u677F 3"}],measurements:[],controls:[],ui:{}};var Au={version:1,name:"\u81EA\u7136\u9020\u666F\u7F38",domain:{shape:"box",size:[90,45,45],level:39},settings:{resolution:42,motion:"none",frequency:1,angle:7,radius:5.5,amplitude:1,duration:5},objects:[{type:"inlet",position:[8,32,17],size:[9.75,9.75,9.75],rotation:[0,-6,-5],role:"reference",diameter:4.6,flow:1800,id:"in",name:"\u8FDB\u6C34\u53E3 01"},{type:"outlet",position:[82,13,25],size:[9.75,9.75,9.75],rotation:[0,0,0],role:"reference",diameter:4.6,flow:1800,id:"out",name:"\u51FA\u6C34\u53E3 01"},{type:"box",position:[45,1.2,22.5],size:[89.8,2.4,44.8],rotation:[0,0,0],role:"solid",id:"sand",name:"\u5E95\u7802",color:"#ccb795"},{type:"rock",position:[25,10,22],size:[19,18,16],rotation:[0,24,-12],role:"solid",id:"stone0",name:"\u9020\u666F\u77F3 01"},{type:"rock",position:[39,13,17],size:[21,24,18],rotation:[0,-15,10],role:"solid",id:"stone1",name:"\u9020\u666F\u77F3 02"},{type:"rock",position:[52,8,23],size:[18,14,14],rotation:[0,-22,-12],role:"solid",id:"stone2",name:"\u9020\u666F\u77F3 03"},{type:"rock",position:[33,6,31],size:[13,9,10],rotation:[0,32,10],role:"solid",id:"stone3",name:"\u9020\u666F\u77F3 04"},{type:"rock",position:[66,7,13],size:[15,11,13],rotation:[0,-10,-12],role:"solid",id:"stone4",name:"\u9020\u666F\u77F3 05"},{type:"rock",position:[59,5,30],size:[11,6,8],rotation:[0,12,10],role:"solid",id:"stone5",name:"\u9020\u666F\u77F3 06"},{type:"plant",position:[11,2.3,11],size:[8.96,14,8.96],rotation:[0,0,0],role:"reference",id:"grass0",name:"\u6C34\u8349 1"},{type:"plant",position:[16,2.3,26],size:[7.68,12,7.68],rotation:[0,0,0],role:"reference",id:"grass1",name:"\u6C34\u8349 2"},{type:"plant",position:[20,2.3,30],size:[5.76,9,5.76],rotation:[0,0,0],role:"reference",id:"grass2",name:"\u6C34\u8349 3"},{type:"plant",position:[30,2.3,10],size:[12.16,19,12.16],rotation:[0,0,0],role:"reference",id:"grass3",name:"\u6C34\u8349 4"},{type:"plant",position:[45,2.3,10],size:[8.32,13,8.32],rotation:[0,0,0],role:"reference",id:"grass4",name:"\u6C34\u8349 5"},{type:"plant",position:[50,2.3,29],size:[4.48,7,4.48],rotation:[0,0,0],role:"reference",id:"grass5",name:"\u6C34\u8349 6"},{type:"plant",position:[56,2.3,14],size:[7.68,12,7.68],rotation:[0,0,0],role:"reference",id:"grass6",name:"\u6C34\u8349 7"},{type:"plant",position:[69,2.3,19],size:[4.48,7,4.48],rotation:[0,0,0],role:"reference",id:"grass7",name:"\u6C34\u8349 8"},{type:"plant",position:[74,2.3,10],size:[10.88,17,10.88],rotation:[0,0,0],role:"reference",id:"grass8",name:"\u6C34\u8349 9"},{type:"plant",position:[73,2.3,32],size:[5.12,8,5.12],rotation:[0,0,0],role:"reference",id:"grass9",name:"\u6C34\u8349 10"},{type:"plant",position:[25,2.3,35],size:[3.2,5,3.2],rotation:[0,0,0],role:"reference",id:"grass10",name:"\u6C34\u8349 11"},{type:"plant",position:[44,2.3,32],size:[3.84,6,3.84],rotation:[0,0,0],role:"reference",id:"grass11",name:"\u6C34\u8349 12"}],measurements:[],controls:[],ui:{}};var Tu={version:1,name:"NO\u2083 \u68C0\u6D4B\u673A \xB7 \u53CD\u5E94\u7BA1 01",domain:{shape:"cylinder",size:[1.6,5.25,1.6],level:2.984},settings:{resolution:26,motion:"rotary",frequency:1,angle:7,radius:5.5,amplitude:1,duration:5},objects:[{type:"probe",position:[.8,.95,.8],size:[.4,.4,.4],rotation:[0,0,0],role:"reference",name:"\u6BD4\u8272\u5149\u8F74",id:"optical"}],machine:!0,ui:{title:"\u504F\u5FC3\u8F6C\u76D8",hint:"\u6574\u673A\u4EC5\u4F5C\u53C2\u7167\u3002\u5F53\u524D\u6C42\u89E3\u5355\u7BA1\u6C34\u6D41\uFF0C\u4E0D\u542B\u5316\u5B66\u53CD\u5E94\u6216\u7403\u6DB2\u8026\u5408\u3002",seconds:5},controls:[{id:"swing",label:"\u5355\u4FA7\u6446\u5E45",unit:"\xB0",targets:[{scope:"settings",field:"angle"}],min:0,max:90},{id:"freq",label:"\u9891\u7387",unit:"Hz",targets:[{scope:"settings",field:"frequency"}],min:0,max:20}],measurements:[]};var Eu={version:1,name:"\u53CC\u652F\u8DEF \xB7 \u5206\u6D41\u5B9E\u9A8C",domain:{shape:"box",size:[48,22,26],level:20},settings:{resolution:48,motion:"none",coarse:!0},objects:[{id:"supply",type:"inlet",name:"\u4F9B\u6C34\u53E3",position:[4,10,13],diameter:4,flow:720},{id:"fin",type:"box",name:"\u5BFC\u6D41\u677F",position:[29.5,11,13],size:[37,22,2],color:"#1c7086",opacity:.62},{id:"a",type:"outlet",name:"A \u652F\u8DEF",position:[42,10,6],diameter:4,flow:240},{id:"b",type:"outlet",name:"B \u652F\u8DEF",position:[42,10,20],diameter:4,flow:480},{id:"sensor",type:"probe",name:"\u5206\u6D41\u524D",position:[9,10,13],hidden:!0}],measurements:[{id:"up",type:"flowSection",name:"\u5206\u6D41\u524D",center:[9,10,13],normal:[1,0,0],width:26,height:20},{id:"a1",type:"flowSection",name:"A \u652F\u8DEF",center:[27,10,6],normal:[1,0,0],width:12,height:20},{id:"b1",type:"flowSection",name:"B \u652F\u8DEF",center:[27,10,20],normal:[1,0,0],width:12,height:20},{id:"zone",type:"speedRegion",name:"A \u652F\u8DEF\u4E2D\u6BB5",center:[26,10,6],size:[12,20,12]}],controls:[{id:"split",label:"A \u652F\u8DEF\u8BBE\u5B9A",unit:"L/h",min:0,max:720,targets:[{id:"a",field:"flow"},{id:"b",field:"flow",scale:-1,offset:720}]},{id:"pitch",label:"\u4F9B\u6C34\u4EF0\u89D2",unit:"\xB0",min:-60,max:60,targets:[{id:"supply",field:"rotation.2"}]}],ui:{title:"\u53CC\u652F\u8DEF\u5206\u914D",seconds:5,hint:"\u603B\u4F9B\u6C34 720 L/h\uFF0CB \u81EA\u52A8\u53D6\u5269\u4F59\u6D41\u91CF\u3002\u4E24\u652F\u8DEF\u7684\u5B9E\u9645\u51C0\u6D41\u91CF\u5728\u4E0B\u65B9\u6D4B\u91CF\u3002",camera:[.45,1.2,1]}};var Ru={version:1,name:"\u8109\u51B2\u6447\u6643 \xB7 \u5B9E\u9A8C\u69FD",domain:{shape:"box",size:[24,14,10],level:10},settings:{resolution:28,motion:"timeline",radius:0,loop:!0,keyframes:[{time:0},{time:.15,ax:45},{time:.4,ax:-45},{time:.55},{time:1.2}]},objects:[{type:"box",id:"step",name:"\u5E95\u90E8\u6321\u677F",position:[12,2.5,5],size:[1.5,5,10],color:"#3c8491"},{type:"probe",id:"sensor",position:[4,8,5],name:"\u5DE6\u4FA7\u6D4B\u70B9"}],controls:[{id:"acc",label:"\u5CF0\u503C\u52A0\u901F\u5EA6",unit:"cm/s\xB2",min:0,max:80,targets:[{scope:"settings",field:"keyframes.1.ax"},{scope:"settings",field:"keyframes.2.ax",scale:-1}]}],measurements:[{id:"over",name:"\u8D8A\u677F\u65AD\u9762",type:"flowSection",normal:[1,0,0],center:[12,5,5],width:10,height:10}],ui:{title:"\u6C34\u5E73\u8109\u51B2",hint:"\u6BCF 1.2 \u79D2\u91CD\u590D\u4E00\u6B21\uFF0C\u524D 0.55 \u79D2\u65BD\u52A0\u6B63\u53CD\u5411\u52A0\u901F\u5EA6\u3002",seconds:1.2}};var Pu={version:1,name:"\u4FA7\u6EE4 \xB7 \u4E0B\u901A\u9694\u677F",domain:{shape:"box",size:[60,40,40],level:36},settings:{resolution:60,coarse:!0},objects:[{id:"side",type:"box",name:"\u4FA7\u6EE4\u8FDB\u6C34\u5830",position:[49.5,16,20],size:[1,32,40],opacity:.28},{id:"wall",type:"box",name:"\u6CF5\u4ED3\u6321\u677F",position:[55,22,20.5],size:[10,36,1],opacity:.28},{id:"seal",type:"box",name:"\u6CF5\u4ED3\u5C01\u677F",position:[49.5,36,30],size:[1,8,20],opacity:.28},{id:"pad",type:"media",material:"floss",name:"\u4FA7\u6EE4\u68C9",position:[55,24,10],size:[10,4,20]},{id:"in",type:"inlet",name:"\u56DE\u6C34",position:[46,28,30],rotation:[0,180,-10],flow:900,diameter:3},{id:"out",type:"outlet",name:"\u6CF5\u5438\u53E3",position:[55,6,31],flow:900,diameter:3}],water:{preset:"custom",coupled:!0,seconds:90,tanks:[{id:"main",name:"\u4E3B\u7F38",rect:[0,0,49,40],area:1960,height:40,level:36},{id:"filter",name:"\u8FDB\u6C34\u4ED3",rect:[50,0,10,20],area:200,height:40,level:36},{id:"end",name:"\u6CF5\u4ED3",rect:[50,21,10,19],area:190,height:40,level:36}],links:[{id:"weir",type:"weir",from:"main",to:"filter",width:20,crest:32},{id:"gap",type:"opening",from:"filter",to:"end",height:4,area:40,media:["pad"]},{id:"pump",type:"pump",from:"end",to:"main",cutoff:6,flow:900,intake:"out",returnId:"in"}]},controls:[{id:"flow",label:"\u56DE\u6C34\u6D41\u91CF",unit:"L/h",min:0,max:1e4,targets:[{id:"in",field:"flow"},{id:"out",field:"flow"},{scope:"link",id:"pump",field:"flow"}]},{id:"clog",label:"\u6EE4\u68C9\u5835\u585E",unit:"%",min:0,max:100,targets:[{id:"pad",field:"clogging"}]}],ui:{hint:"\u70B9\u300C\u6C34\u4F4D\u300D\u6BD4\u8F83\u4E0D\u540C\u6D41\u91CF\u548C\u6EE4\u68C9\u5835\u585E\u7A0B\u5EA6\u3002\u4FEE\u6539\u51E0\u4F55\u540E\u8FD8\u9700\u540C\u6B65\u81EA\u5B9A\u4E49\u6C34\u8DEF\u7684\u622A\u9762\u3002"}};var Cu={version:1,name:"\u5468\u8F6C\u7BB1 \xB7 \u4E0A\u6EE4\u505C\u6CF5",domain:{shape:"box",size:[80,45,40],level:40},objects:[{id:"in",type:"inlet",name:"\u4E0A\u6EE4\u56DE\u6C34",position:[5,38,10],rotation:[0,0,-35],flow:1600,diameter:4},{id:"out",type:"outlet",name:"\u4E0A\u6C34\u6CF5",position:[75,6,32],flow:1600,diameter:4}],water:{preset:"custom",coupled:!0,seconds:150,stopAt:45,restartAt:95,tanks:[{id:"main",name:"\u4E3B\u7F38",rect:[0,0,80,40],area:3200,height:45,level:40},{id:"box",name:"\u4E0A\u6EE4\u7BB1",rect:[25,5,30,30],area:900,height:25,base:50,level:12}],links:[{id:"lift",type:"pump",from:"main",to:"box",intake:"out",flow:1600,cutoff:6},{id:"overflow",returnId:"in",type:"weir",from:"box",to:"main",width:10,crest:10,limitArea:7.07},{id:"reverse",reverseId:"out",type:"backflow",from:"box",to:"main",area:2,cutoff:6}]},controls:[{id:"flow",label:"\u4E0A\u6C34\u6D41\u91CF",unit:"L/h",min:0,max:1e4,targets:[{id:"in",field:"flow"},{id:"out",field:"flow"},{scope:"link",id:"lift",field:"flow"}]},{id:"drain",label:"\u4E0B\u6C34\u622A\u9762",unit:"cm\xB2",min:.5,max:100,targets:[{id:"overflow",scope:"link",field:"limitArea"}]}],ui:{hint:"\u5468\u8F6C\u7BB1\u4E0E\u4E3B\u7F38\u8054\u52A8\u3002\u4E0A\u6C34\u6CF5\u63A5\u5438\u53E3\uFF0C\u4E0B\u6C34\u5830\u63A5\u56DE\u6C34\u53E3\uFF0C\u505C\u7535\u65F6\u4E0A\u6C34\u7BA1\u53CD\u5411\u6392\u6C34\u3002"}};var Iu={version:1,name:"\u4F20\u7EDF\u6EA2\u6D41\u5E95\u6EE4 \xB7 \u53F3\u4FA7\u53CC\u8FDB\u6C34",domain:{shape:"box",size:[90,50,40],level:45.6},settings:{resolution:45,surface:"fixed"},objects:[{id:"return",type:"inlet",name:"\u9E2D\u5634\u56DE\u6C34",position:[72,42,20],rotation:[0,180,-6],flow:1800,diameter:4.5},{id:"drain",type:"outlet",name:"\u6EA2\u6D41\u7ACB\u7BA1",position:[85,44,30],rotation:[0,0,-90],flow:1800,diameter:4.5},{id:"screen",type:"box",name:"\u53F3\u4FA7\u6EA2\u6D41\u9694\u677F",position:[79,23,20],size:[2,38,40],color:"#274258",opacity:.52},{id:"guard",type:"box",name:"\u6ED1\u52A8\u6321\u6C99\u677F",position:[79,1,20],size:[2,2,40],color:"#344c5c",opacity:.82},{id:"rearPost",type:"box",name:"\u540E\u5C01\u8FB9",position:[79,26,5],size:[2,48,10],color:"#26435a",opacity:.42},{id:"frontPost",type:"box",name:"\u524D\u5C01\u8FB9",position:[79,26,35],size:[2,48,10],color:"#26435a",opacity:.42},{id:"lipTop",type:"box",role:"reference",name:"\u9E2D\u5634\u4E0A\u6CBF",position:[72.5,43.35,20],size:[4,.35,9],rotation:[0,0,6],color:"#294254"},{id:"lipBottom",type:"box",role:"reference",name:"\u9E2D\u5634\u4E0B\u6CBF",position:[72.5,40.65,20],size:[4,.35,9],rotation:[0,0,6],color:"#294254"},{id:"valve",type:"cylinder",role:"reference",name:"\u4E0B\u6C34\u8C03\u8282\u9600",position:[46,-14,30],size:[5,7,5],rotation:[0,0,90],color:"#bb5234"},{id:"handle",type:"box",role:"reference",name:"\u9600\u67C4",position:[46,-10.8,30],size:[10,1.3,2.5],color:"#d86031"},{id:"tray",type:"box",role:"reference",name:"\u5E72\u6E7F\u5206\u79BB\u6EF4\u6D41\u76D2",position:[19,-30,20],size:[23,7,33],color:"#557b91",opacity:.24},{id:"pad",type:"media",networkOnly:!0,name:"\u6EF4\u6D41\u76D2\u6EE4\u68C9",material:"floss",position:[19,-30,20],size:[22,4,32],opacity:.65},{id:"foam",type:"media",networkOnly:!0,name:"\u9996\u4ED3\u751F\u5316\u68C9",material:"sponge",position:[19,-56,20],size:[21,15,32],opacity:.45},{id:"rings",type:"media",networkOnly:!0,name:"\u57F9\u83CC\u4ED3\u9676\u74F7\u73AF",material:"rings",position:[51,-57,20],size:[24,14,32],opacity:.44},{id:"heater",type:"box",name:"\u52A0\u70ED\u68D2 \xB7 \u793A\u610F",role:"reference",style:"heater",position:[19,-48,35],size:[2.5,18,2],rotation:[0,0,90],color:"#2c3945"},{id:"under1",type:"box",role:"reference",name:"\u9996\u4ED3\u4E0B\u901A\u677F",position:[31,-50.5,20],size:[1,31,34],color:"#456072",opacity:.54},{id:"over",type:"box",role:"reference",name:"\u4E0A\u7FFB\u677F",position:[37,-57.5,20],size:[1,25,34],color:"#456072",opacity:.54},{id:"under2",type:"box",role:"reference",name:"\u6CF5\u4ED3\u4E0B\u901A\u677F",position:[65,-50.5,20],size:[1,31,34],color:"#456072",opacity:.54}],water:{preset:"custom",coupled:!0,seconds:120,stopAt:30,restartAt:70,warnCm:1,tanks:[{id:"main",name:"\u4E3B\u7F38",rect:[0,0,78,40],base:70,height:50,level:45.6,area:3120},{id:"tower",name:"\u6EA2\u6D41\u4E95",rect:[80,0,10,40],base:70,height:50,level:45.55,area:400},{id:"first",name:"\u7269\u7406\u4ED3",rect:[7.5,3,23,34],height:35,level:26.4,area:782,schematic:!0},{id:"rise",name:"\u4E0A\u5347\u9053",rect:[31.5,3,5,34],height:35,level:26,area:170,schematic:!0},{id:"bio",name:"\u57F9\u83CC\u4ED3",rect:[37.5,3,27,34],height:35,level:21.5,area:918,schematic:!0},{id:"end",name:"\u6CF5\u4ED3",rect:[65.5,3,17,34],height:35,level:21.4,area:578,schematic:!0}],links:[{id:"upper",type:"opening",from:"main",to:"tower",area:160,sill:42,height:8,path:[[74,114,24],[83,114,24]]},{id:"lower",type:"opening",from:"main",to:"tower",area:40,sill:2,height:2,path:[[74,73,20],[85,73,20],[85,111,20]]},{id:"down",type:"weir",from:"tower",to:"first",intake:"drain",width:14,crest:44,limitArea:5,path:[[85,56,30],[19,56,30],[19,46,30]]},{id:"under",type:"opening",from:"first",to:"rise",area:136,height:4,media:["pad","foam"],path:[[19,40,30],[19,2,30],[34,2,30],[34,25,30]]},{id:"spillway",type:"weir",from:"rise",to:"bio",width:34,crest:25,path:[[34,25.5,30],[50,25.5,30],[50,21,30]]},{id:"underBio",type:"opening",from:"bio",to:"end",area:136,height:4,media:["rings"],path:[[50,21,30],[50,2,30],[74,2,30],[74,6,30]]},{id:"pump",type:"pump",from:"end",to:"main",returnId:"return",flow:1800,cutoff:6,path:[[74,6,12],[74,49,12],[85,49,12],[85,112,12],[85,112,20]]},{id:"back",type:"backflow",from:"main",to:"end",reverseId:"return",area:3.14,cutoff:42,length:115,friction:.03,lossK:3}]},controls:[{id:"flow",label:"\u56DE\u6C34\u6CF5\u6D41\u91CF",unit:"L/h",min:0,max:6e3,targets:[{scope:"link",id:"pump",field:"flow"},{id:"return",field:"flow"},{id:"drain",field:"flow"}]},{id:"angle",label:"\u9E2D\u5634\u4EF0\u89D2",unit:"\xB0",min:-45,max:5,targets:[{id:"return",field:"rotation.2"},{id:"lipTop",field:"rotation.2",scale:-1},{id:"lipBottom",field:"rotation.2",scale:-1}]},{id:"gap",label:"\u5E95\u90E8\u8FDB\u6C34\u7F1D",unit:"cm",min:2,max:6,targets:[{scope:"link",id:"lower",field:"height"},{scope:"link",id:"lower",field:"area",scale:20},{id:"screen",field:"size.1",scale:-1,offset:40},{id:"screen",field:"position.1",scale:.5,offset:22}]},{id:"valve",label:"\u4E0B\u6C34\u9600\u51C0\u9762\u79EF",unit:"cm\xB2",min:.5,max:10,targets:[{scope:"link",id:"down",field:"limitArea"}]},{id:"clog",label:"\u6EE4\u68C9\u5835\u585E",unit:"%",min:0,max:100,targets:[{id:"pad",field:"clogging"}]},{id:"break",label:"\u56DE\u6C34\u7834\u8679\u5438\u9AD8\u5EA6",unit:"cm",min:42,max:45.5,targets:[{scope:"link",id:"back",field:"cutoff"}]}],measurements:[{id:"top",type:"flowSection",name:"\u4E0A\u8FDB\u6C34\u7A97",normal:[1,0,0],center:[79,46,20],width:20,height:8},{id:"bottom",type:"flowSection",name:"\u4E0B\u8FDB\u6C34\u7A97",normal:[1,0,0],center:[79,5,20],width:20,height:6},{id:"floor",type:"speedRegion",name:"\u4E3B\u7F38\u5E95\u90E8 4 cm",center:[39,2,20],size:[78,4,40]}],ui:{camera:[.19,.18,1],title:"\u4F20\u7EDF\u6EA2\u6D41\u5E95\u6EE4",hint:"\u53F3\u4FA7\u4E0A\u4E0B\u7A97\u901A\u5165\u6EA2\u6D41\u4E95\uFF0C\u8D8A\u5830\u540E\u91CD\u529B\u4E0B\u6C34\u3002\u70B9\u300C\u6D4B\u8BD5\u300D\u770B 30 \u79D2\u505C\u6CF5\u300170 \u79D2\u590D\u7535\u3002\u5E95\u7F38\u6309\u5206\u4ED3\u6C34\u91CF\u8BA1\u7B97\uFF0C\u6EF4\u6D41\u76D2\u6EE4\u68C9\u6309\u7B49\u6548\u4E32\u8054\u963B\u529B\u4F30\u7B97\u3002"}};var Nu={version:1,name:"\u8679\u5438\u80CC\u5305 \xB7 \u5E95\u6EE4\u65AD\u7535",domain:{shape:"box",size:[60,35,30],level:32},objects:[{id:"in",type:"inlet",name:"\u5E95\u6EE4\u56DE\u6C34",position:[5,29,5],rotation:[0,-10,-10],flow:950,diameter:2.5},{id:"out",type:"outlet",name:"\u80CC\u5305\u5438\u6C34",position:[54,31,5],flow:950,diameter:4}],water:{preset:"backpack",coupled:!0,seconds:180,base:75,stopAt:20,restartAt:55,sumpArea:800,sumpHeight:35,sumpLevel:20,diameter:2,returnDiameter:1.6,cutoff:5,crest:31,width:12,breakLevel:29,uDiameter:2.5,boxArea:120,mouth:3,retention:9,primed:!0},controls:[{id:"flow",label:"\u56DE\u6C34\u6D41\u91CF",unit:"L/h",min:0,max:6e3,targets:[{id:"in",field:"flow"},{id:"out",field:"flow"}]}],ui:{hint:"\u70B9\u300C\u6D4B\u8BD5\u300D\uFF0C\u628A U \u7BA1\u53E3\u9AD8\u4ECE 3 \u8C03\u81F3 9.5 cm \u518D\u8BD5\u4E00\u6B21\u3002\u4E3B\u7F38\u6EA2\u6D41\u8FDB\u5165\u5185\u76D2\uFF0C\u7ECF U \u7BA1\u548C\u5916\u76D2\u6D41\u81F3\u5E95\u6EE4\uFF0C\u6CF5\u56DE\u4E3B\u7F38\u3002"}};var Lu={version:1,name:"\u2460 \u5BF9\u89D2\u659C\u55B7 \xB7 \u88F8\u7F38",domain:{shape:"box",size:[60,25,22],level:20},settings:{resolution:60,motion:"none",surface:"fixed",coarse:!0},objects:[{id:"jet",name:"\u56DE\u6C34\u55B7\u53E3 \xB7 \u8FDB\u7F38",type:"inlet",position:[56,10,17],rotation:[0,168.05582281155367,0],flow:600,diameter:3.2},{id:"suction",name:"\u6C34\u6CF5\u5438\u53E3 \xB7 \u51FA\u7F38",type:"outlet",position:[4,10,6],rotation:[0,180,0],flow:600,diameter:3.2}],controls:[{id:"flow",label:"\u5FAA\u73AF\u6D41\u91CF",unit:"L/h",min:0,max:2500,targets:[{id:"jet",field:"flow"},{id:"suction",field:"flow"}]},{id:"angle",label:"\u55B7\u53E3\u6C34\u5E73\u89D2",unit:"\xB0",min:-360,max:360,targets:[{id:"jet",field:"rotation.1"}]},{id:"pitch",label:"\u55B7\u53E3\u4EF0\u89D2",unit:"\xB0",min:-90,max:90,targets:[{id:"jet",field:"rotation.2"}]},{id:"jetX",label:"\u55B7\u53E3 X",unit:"cm",min:0,max:60,targets:[{id:"jet",field:"position.0"}]},{id:"jetZ",label:"\u55B7\u53E3 Z",unit:"cm",min:0,max:22,targets:[{id:"jet",field:"position.2"}]},{id:"jetY",label:"\u55B7\u53E3 Y",unit:"cm",min:0,max:20,targets:[{id:"jet",field:"position.1"}]},{id:"suctionX",label:"\u5438\u53E3 X",unit:"cm",min:0,max:60,targets:[{id:"suction",field:"position.0"}]},{id:"suctionZ",label:"\u5438\u53E3 Z",unit:"cm",min:0,max:22,targets:[{id:"suction",field:"position.2"}]},{id:"suctionY",label:"\u5438\u53E3 Y",unit:"cm",min:0,max:20,targets:[{id:"suction",field:"position.1"}]},{id:"suctionAngle",label:"\u5438\u5165\u6C34\u5E73\u89D2",unit:"\xB0",min:-360,max:360,targets:[{id:"suction",field:"rotation.1"}]},{id:"diam",label:"\u55B7\u53E3\u76F4\u5F84",unit:"cm",min:.5,max:8,targets:[{id:"jet",field:"diameter"}]}],measurements:[{id:"mid0",name:"\u540E\u534A\u5E45 \xB7 \u5411\u53F3\u4E3A\u6B63",type:"flowSection",center:[30,10,5.5],normal:[1,0,0],width:11,height:20},{id:"mid1",name:"\u524D\u534A\u5E45 \xB7 \u5411\u53F3\u4E3A\u6B63",type:"flowSection",center:[30,10,16.5],normal:[1,0,0],width:11,height:20},{id:"left",name:"\u5DE6\u7AEF 10 cm",type:"speedRegion",center:[5,10,11],size:[10,20,22]},{id:"floor",name:"\u8DDD\u5E95 3 cm \u5185",type:"speedRegion",center:[30,1.5,11],size:[60,3,22]}],ui:{title:"\u88F8\u7F38\u6D41\u8DEF \xB7 \u5E03\u5C40 1",seconds:60,camera:[0,1,.008],display:"lines",hint:"\u4FEF\u89C6\u3002X \u5411\u53F3\uFF0CZ \u5411\u524D\uFF0CY \u79BB\u5E95\u3002\u55B7\u53E3 180\xB0 \u5411\u5DE6\uFF0C90\xB0 \u5411\u540E\u3002\u6539\u4F4D\u7F6E\u540E\u53EF\u62D6\u52A8\u89C6\u89D2\uFF0C\u70B9\u6C34\u53E3\u4E5F\u80FD\u76F4\u63A5\u79FB\u52A8\u3002"}};var ku={version:1,name:"\u2461 \u4E2D\u7EBF\u5BF9\u7F6E \xB7 \u88F8\u7F38",domain:{shape:"box",size:[60,25,22],level:20},settings:{resolution:60,motion:"none",surface:"fixed",coarse:!0},objects:[{id:"jet",name:"\u56DE\u6C34\u55B7\u53E3 \xB7 \u8FDB\u7F38",type:"inlet",position:[56,10,11],rotation:[0,180,0],flow:600,diameter:3.2},{id:"suction",name:"\u6C34\u6CF5\u5438\u53E3 \xB7 \u51FA\u7F38",type:"outlet",position:[4,10,11],rotation:[0,180,0],flow:600,diameter:3.2}],controls:[{id:"flow",label:"\u5FAA\u73AF\u6D41\u91CF",unit:"L/h",min:0,max:2500,targets:[{id:"jet",field:"flow"},{id:"suction",field:"flow"}]},{id:"angle",label:"\u55B7\u53E3\u6C34\u5E73\u89D2",unit:"\xB0",min:-360,max:360,targets:[{id:"jet",field:"rotation.1"}]},{id:"pitch",label:"\u55B7\u53E3\u4EF0\u89D2",unit:"\xB0",min:-90,max:90,targets:[{id:"jet",field:"rotation.2"}]},{id:"jetX",label:"\u55B7\u53E3 X",unit:"cm",min:0,max:60,targets:[{id:"jet",field:"position.0"}]},{id:"jetZ",label:"\u55B7\u53E3 Z",unit:"cm",min:0,max:22,targets:[{id:"jet",field:"position.2"}]},{id:"jetY",label:"\u55B7\u53E3 Y",unit:"cm",min:0,max:20,targets:[{id:"jet",field:"position.1"}]},{id:"suctionX",label:"\u5438\u53E3 X",unit:"cm",min:0,max:60,targets:[{id:"suction",field:"position.0"}]},{id:"suctionZ",label:"\u5438\u53E3 Z",unit:"cm",min:0,max:22,targets:[{id:"suction",field:"position.2"}]},{id:"suctionY",label:"\u5438\u53E3 Y",unit:"cm",min:0,max:20,targets:[{id:"suction",field:"position.1"}]},{id:"suctionAngle",label:"\u5438\u5165\u6C34\u5E73\u89D2",unit:"\xB0",min:-360,max:360,targets:[{id:"suction",field:"rotation.1"}]},{id:"diam",label:"\u55B7\u53E3\u76F4\u5F84",unit:"cm",min:.5,max:8,targets:[{id:"jet",field:"diameter"}]}],measurements:[{id:"mid0",name:"\u540E\u534A\u5E45 \xB7 \u5411\u53F3\u4E3A\u6B63",type:"flowSection",center:[30,10,5.5],normal:[1,0,0],width:11,height:20},{id:"mid1",name:"\u524D\u534A\u5E45 \xB7 \u5411\u53F3\u4E3A\u6B63",type:"flowSection",center:[30,10,16.5],normal:[1,0,0],width:11,height:20},{id:"left",name:"\u5DE6\u7AEF 10 cm",type:"speedRegion",center:[5,10,11],size:[10,20,22]},{id:"floor",name:"\u8DDD\u5E95 3 cm \u5185",type:"speedRegion",center:[30,1.5,11],size:[60,3,22]}],ui:{title:"\u88F8\u7F38\u6D41\u8DEF \xB7 \u5E03\u5C40 2",seconds:60,camera:[0,1,.008],display:"lines",hint:"\u4FEF\u89C6\u3002X \u5411\u53F3\uFF0CZ \u5411\u524D\uFF0CY \u79BB\u5E95\u3002\u55B7\u53E3 180\xB0 \u5411\u5DE6\uFF0C90\xB0 \u5411\u540E\u3002\u6539\u4F4D\u7F6E\u540E\u53EF\u62D6\u52A8\u89C6\u89D2\uFF0C\u70B9\u6C34\u53E3\u4E5F\u80FD\u76F4\u63A5\u79FB\u52A8\u3002"}};var Du={version:1,name:"\u2462 \u8D34\u8FB9\u5BF9\u7F6E \xB7 \u88F8\u7F38",domain:{shape:"box",size:[60,25,22],level:20},settings:{resolution:60,motion:"none",surface:"fixed",coarse:!0},objects:[{id:"jet",name:"\u56DE\u6C34\u55B7\u53E3 \xB7 \u8FDB\u7F38",type:"inlet",position:[56,10,17],rotation:[0,180,0],flow:600,diameter:3.2},{id:"suction",name:"\u6C34\u6CF5\u5438\u53E3 \xB7 \u51FA\u7F38",type:"outlet",position:[4,10,17],rotation:[0,180,0],flow:600,diameter:3.2}],controls:[{id:"flow",label:"\u5FAA\u73AF\u6D41\u91CF",unit:"L/h",min:0,max:2500,targets:[{id:"jet",field:"flow"},{id:"suction",field:"flow"}]},{id:"angle",label:"\u55B7\u53E3\u6C34\u5E73\u89D2",unit:"\xB0",min:-360,max:360,targets:[{id:"jet",field:"rotation.1"}]},{id:"pitch",label:"\u55B7\u53E3\u4EF0\u89D2",unit:"\xB0",min:-90,max:90,targets:[{id:"jet",field:"rotation.2"}]},{id:"jetX",label:"\u55B7\u53E3 X",unit:"cm",min:0,max:60,targets:[{id:"jet",field:"position.0"}]},{id:"jetZ",label:"\u55B7\u53E3 Z",unit:"cm",min:0,max:22,targets:[{id:"jet",field:"position.2"}]},{id:"jetY",label:"\u55B7\u53E3 Y",unit:"cm",min:0,max:20,targets:[{id:"jet",field:"position.1"}]},{id:"suctionX",label:"\u5438\u53E3 X",unit:"cm",min:0,max:60,targets:[{id:"suction",field:"position.0"}]},{id:"suctionZ",label:"\u5438\u53E3 Z",unit:"cm",min:0,max:22,targets:[{id:"suction",field:"position.2"}]},{id:"suctionY",label:"\u5438\u53E3 Y",unit:"cm",min:0,max:20,targets:[{id:"suction",field:"position.1"}]},{id:"suctionAngle",label:"\u5438\u5165\u6C34\u5E73\u89D2",unit:"\xB0",min:-360,max:360,targets:[{id:"suction",field:"rotation.1"}]},{id:"diam",label:"\u55B7\u53E3\u76F4\u5F84",unit:"cm",min:.5,max:8,targets:[{id:"jet",field:"diameter"}]}],measurements:[{id:"mid0",name:"\u540E\u534A\u5E45 \xB7 \u5411\u53F3\u4E3A\u6B63",type:"flowSection",center:[30,10,5.5],normal:[1,0,0],width:11,height:20},{id:"mid1",name:"\u524D\u534A\u5E45 \xB7 \u5411\u53F3\u4E3A\u6B63",type:"flowSection",center:[30,10,16.5],normal:[1,0,0],width:11,height:20},{id:"left",name:"\u5DE6\u7AEF 10 cm",type:"speedRegion",center:[5,10,11],size:[10,20,22]},{id:"floor",name:"\u8DDD\u5E95 3 cm \u5185",type:"speedRegion",center:[30,1.5,11],size:[60,3,22]}],ui:{title:"\u88F8\u7F38\u6D41\u8DEF \xB7 \u5E03\u5C40 3",seconds:60,camera:[0,1,.008],display:"lines",hint:"\u4FEF\u89C6\u3002X \u5411\u53F3\uFF0CZ \u5411\u524D\uFF0CY \u79BB\u5E95\u3002\u55B7\u53E3 180\xB0 \u5411\u5DE6\uFF0C90\xB0 \u5411\u540E\u3002\u6539\u4F4D\u7F6E\u540E\u53EF\u62D6\u52A8\u89C6\u89D2\uFF0C\u70B9\u6C34\u53E3\u4E5F\u80FD\u76F4\u63A5\u79FB\u52A8\u3002"}};var Fu={version:1,name:"\u2463 \u540C\u7AEF\u5206\u4FA7 \xB7 \u88F8\u7F38",domain:{shape:"box",size:[60,25,22],level:20},settings:{resolution:60,motion:"none",surface:"fixed",coarse:!0},objects:[{id:"jet",name:"\u56DE\u6C34\u55B7\u53E3 \xB7 \u8FDB\u7F38",type:"inlet",position:[56,10,17],rotation:[0,180,0],flow:600,diameter:3.2},{id:"suction",name:"\u6C34\u6CF5\u5438\u53E3 \xB7 \u51FA\u7F38",type:"outlet",position:[56,10,6],rotation:[0,0,0],flow:600,diameter:3.2}],controls:[{id:"flow",label:"\u5FAA\u73AF\u6D41\u91CF",unit:"L/h",min:0,max:2500,targets:[{id:"jet",field:"flow"},{id:"suction",field:"flow"}]},{id:"angle",label:"\u55B7\u53E3\u6C34\u5E73\u89D2",unit:"\xB0",min:-360,max:360,targets:[{id:"jet",field:"rotation.1"}]},{id:"pitch",label:"\u55B7\u53E3\u4EF0\u89D2",unit:"\xB0",min:-90,max:90,targets:[{id:"jet",field:"rotation.2"}]},{id:"jetX",label:"\u55B7\u53E3 X",unit:"cm",min:0,max:60,targets:[{id:"jet",field:"position.0"}]},{id:"jetZ",label:"\u55B7\u53E3 Z",unit:"cm",min:0,max:22,targets:[{id:"jet",field:"position.2"}]},{id:"jetY",label:"\u55B7\u53E3 Y",unit:"cm",min:0,max:20,targets:[{id:"jet",field:"position.1"}]},{id:"suctionX",label:"\u5438\u53E3 X",unit:"cm",min:0,max:60,targets:[{id:"suction",field:"position.0"}]},{id:"suctionZ",label:"\u5438\u53E3 Z",unit:"cm",min:0,max:22,targets:[{id:"suction",field:"position.2"}]},{id:"suctionY",label:"\u5438\u53E3 Y",unit:"cm",min:0,max:20,targets:[{id:"suction",field:"position.1"}]},{id:"suctionAngle",label:"\u5438\u5165\u6C34\u5E73\u89D2",unit:"\xB0",min:-360,max:360,targets:[{id:"suction",field:"rotation.1"}]},{id:"diam",label:"\u55B7\u53E3\u76F4\u5F84",unit:"cm",min:.5,max:8,targets:[{id:"jet",field:"diameter"}]}],measurements:[{id:"mid0",name:"\u540E\u534A\u5E45 \xB7 \u5411\u53F3\u4E3A\u6B63",type:"flowSection",center:[30,10,5.5],normal:[1,0,0],width:11,height:20},{id:"mid1",name:"\u524D\u534A\u5E45 \xB7 \u5411\u53F3\u4E3A\u6B63",type:"flowSection",center:[30,10,16.5],normal:[1,0,0],width:11,height:20},{id:"left",name:"\u5DE6\u7AEF 10 cm",type:"speedRegion",center:[5,10,11],size:[10,20,22]},{id:"floor",name:"\u8DDD\u5E95 3 cm \u5185",type:"speedRegion",center:[30,1.5,11],size:[60,3,22]}],ui:{title:"\u88F8\u7F38\u6D41\u8DEF \xB7 \u5E03\u5C40 4",seconds:60,camera:[0,1,.008],display:"lines",hint:"\u4FEF\u89C6\u3002X \u5411\u53F3\uFF0CZ \u5411\u524D\uFF0CY \u79BB\u5E95\u3002\u55B7\u53E3 180\xB0 \u5411\u5DE6\uFF0C90\xB0 \u5411\u540E\u3002\u6539\u4F4D\u7F6E\u540E\u53EF\u62D6\u52A8\u89C6\u89D2\uFF0C\u70B9\u6C34\u53E3\u4E5F\u80FD\u76F4\u63A5\u79FB\u52A8\u3002"}};var zo={rear:wu,pond1:Lu,pond2:ku,pond3:Du,pond4:Fu,mytank:Mu,filtered:vu,side:Pu,tote:Cu,overflow:Iu,backpack:Nu,split:Eu,waves:Ru,tank:Au,no3:Tu,channel:Su},Bo={media:"\u6EE4\u6750",inlet:"\u8FDB\u6C34\u53E3",outlet:"\u51FA\u6C34\u53E3",pump:"\u9020\u6D41\u6CF5",rock:"\u9020\u666F\u77F3",plant:"\u6C34\u8349",box:"\u957F\u65B9\u4F53",cylinder:"\u5706\u67F1",sphere:"\u7403\u4F53",cone:"\u5706\u9525",polygon:"\u62C9\u4F38\u591A\u8FB9\u5F62",pipe:"\u7BA1\u9053",mesh:"\u5BFC\u5165\u7F51\u683C",probe:"\u6D4B\u70B9"},Uu={solid:"\u5B9E\u4F53\u969C\u788D",void:"\u5207\u9664\u5B9E\u4F53",water:"\u6D41\u4F53\u533A",reference:"\u53C2\u8003\u6A21\u578B"};var En=o=>["inlet","outlet","pump"].includes(o.type),Hi=o=>structuredClone(o),Gt=o=>new U(...o),Rn=o=>new St(...o.rotation.map(e=>e*Math.PI/180),"YXZ"),Vo=o=>new U(1,0,0).applyEuler(Rn(o)).toArray(),Cs=(o=258)=>()=>(o=Math.imul(1664525,o)+1013904223>>>0)/4294967296,Ho=o=>["rock","box","cylinder","sphere","cone","mesh","polygon","pipe"].includes(o.type);function Ou(o,e){let{size:[t,n,s],level:a}=e.domain,i=Math.min(t,s,a),r=i*.25,l={type:o,position:[t*.5,r*.5,s*.5],size:[r,r,r],rotation:[0,0,0],role:Ho({type:o})?"solid":"reference"};if(o==="media"&&Object.assign(l,Us()),o==="plant"&&(l.position[1]=0),o==="polygon"&&(l.points=[[0,0],[1,0],[1,.4],[.5,1],[0,.6]]),o==="pipe"&&Object.assign(l,{inner:.73,size:[r,2*r,r],position:[t/2,r,s/2]}),En(l)){let c=o==="outlet";Object.assign(l,{position:[c?t-i*.15:i*.15,a*(c?.38:.77),s*.5],diameter:+(i*.11).toFixed(3),flow:Math.max(1,Math.round(1200*(i/32)**2)),rotation:[0,0,0]})}return o==="probe"&&(l.position=[t/2,a/2,s/2]),l}function wi(o="tank"){if(o==="blank")return Dt({name:"\u672A\u547D\u540D\u5B9E\u9A8C",domain:{shape:"box",size:[90,45,45],level:39},objects:[]});if(!Object.hasOwn(zo,o))throw Error("\u672A\u77E5\u6A21\u677F "+o);return Dt(zo[o])}function Ne(o,e){if(!o)throw Error(e)}function ot(o,e,t,n){return Ne(typeof o=="number"&&Number.isFinite(o)&&o>=e&&o<=t,n+" \u5E94\u5728 "+e+" \u548C "+t+" \u4E4B\u95F4"),o}function Ps(o,e,t=-1e5){return Ne(Array.isArray(o)&&o.length===3,"\u9700\u63D0\u4F9B "+e+" [x,y,z]"),o.map(n=>ot(n,t,1e5,e))}function Dt(o){Ne(o&&typeof o=="object"&&o.domain,"\u7F3A\u5C11 domain \u6D41\u4F53\u5BB9\u5668"),Ne(!o.version||o.version===1,"\u9879\u76EE\u7248\u672C\u4E0D\u517C\u5BB9");let e=Hi(o),t=e.domain;e.version=1,e.name=String(e.name||"\u65B0\u5EFA\u5B9E\u9A8C").slice(0,70),Ne(["box","cylinder","custom"].includes(t.shape),"\u5BB9\u5668\u5E94\u4E3A box\u3001cylinder \u6216 custom"),t.size=Ps(t.size,"\u5BB9\u5668\u5C3A\u5BF8",.01),ot(t.level,.001,t.size[1],"\u6C34\u4F4D"),e.settings={resolution:42,motion:"none",frequency:1,angle:7,radius:5.5,amplitude:1,duration:5,...e.settings};let n=e.settings;for(let[r,l,c]of[["resolution",16,90],["frequency",0,20],["angle",0,90],["radius",0,200],["amplitude",0,200],["duration",0,600]])ot(n[r],l,c,r);Ne(["none","rotary","x","z","orbit","timeline"].includes(n.motion),"\u4E0D\u652F\u6301\u7684\u8FD0\u52A8"),e.objects??=[],Ne(Array.isArray(e.objects)&&e.objects.length<=350,"\u5355\u9879\u76EE\u6700\u591A 350 \u4E2A\u5BF9\u8C61");let s=e.objects.filter(r=>r.type==="flowSection"||r.type==="speedRegion");if(s.length&&(e.objects=e.objects.filter(r=>!s.includes(r)),e.measurements=[...e.measurements||[],...s]),(Ti.includes(e.water?.preset)||Xt(e)&&[...zs,"loop"].includes(e.water.preset))&&t.shape==="box"){for(let r of["inlet","outlet"])if(!e.objects.some(l=>l.type===r&&!l.disabled)){let l=Ou(r,e),c=r==="outlet",u="filter-"+r,d=u,m=1;for(;e.objects.some(f=>f.id===d);)d=u+"-"+m++;l.position[2]=t.size[2]*.16,c&&!["loop","hob","tray"].includes(e.water.preset)&&(l.position[1]=Math.min(t.level,e.water.crest??t.level*.95)),l.flow=e.water.flow??e.objects.find(f=>f.type===(c?"inlet":"outlet")&&!f.disabled)?.flow??l.flow,e.objects.push({...l,id:d,name:c?"\u8FC7\u6EE4\u5438\u53E3":"\u8FC7\u6EE4\u56DE\u6C34"})}}let a=new Set,i=0;return e.objects=e.objects.map((r,l)=>{Ne(Object.hasOwn(Bo,r.type),"\u672A\u77E5\u7C7B\u578B "+r.type);let c={...Ou(r.type,e),...r.type==="media"&&r.material&&["floss","sponge","rings","custom"].includes(r.material)?Us(r.material):{},...r};if(c.id||(c.id=c.type+"-"+(l+1)),Ne(typeof c.id=="string"&&/^[\w.-]{1,64}$/.test(c.id)&&!a.has(c.id)&&c.id!=="domain","ID \u91CD\u590D\u6216\u65E0\u6548 "+c.id),a.add(c.id),c.name=String(c.name||Bo[c.type]+" "+(l+1)).slice(0,64),c.size=Ps(c.size,"\u5C3A\u5BF8",1e-4),c.position=Ps(c.position,"\u4F4D\u7F6E"),c.rotation=Ps(c.rotation,"\u89D2\u5EA6"),Ne(Object.hasOwn(Uu,c.role),"\u672A\u77E5\u51E0\u4F55\u7528\u9014"),c.type==="pipe"&&ot(c.inner,.01,.99,"\u7BA1\u5F84\u6BD4"),En(c)&&(ot(c.diameter,1e-4,1e4,"\u76F4\u5F84"),ot(c.flow,0,1e8,"\u6D41\u91CF")),c.nozzle!==void 0&&du(c),c.spray&&(Ne(c.type==="inlet","\u96E8\u6DCB\u7BA1\u5FC5\u987B\u662F\u8FDB\u6C34\u53E3"),c.spray.bodyRadius!=null&&ot(c.spray.bodyRadius,.01,1e3,"\u7BA1\u4F53\u534A\u5F84"),ot(c.spray.length,.1,1e4,"\u96E8\u6DCB\u7BA1\u957F\u5EA6"),ot(c.spray.holes,2,60,"\u5B54\u6570"),Ne(Number.isInteger(c.spray.holes),"\u5B54\u6570\u5E94\u4E3A\u6574\u6570")),c.skimmer!=null&&(Ne(c.type==="outlet","\u8868\u9762\u5438\u53E3\u5FC5\u987B\u662F\u51FA\u6C34\u53E3"),ot(c.skimmer,0,100,"\u8868\u5438\u6BD4\u4F8B")),c.drag!=null&&ot(c.drag,0,100,"\u690D\u88AB\u963B\u529B"),c.opacity!=null&&ot(c.opacity,0,1,"\u4E0D\u900F\u660E\u5EA6"),c.color&&Ne(/^#[0-9a-f]{6}$/i.test(c.color),"\u989C\u8272\u683C\u5F0F #rrggbb"),c.type==="polygon"&&Ne(Array.isArray(c.points)&&c.points.length>=3&&c.points.length<1e3&&c.points.every(u=>Array.isArray(u)&&u.length===2&&u.every(Number.isFinite)),"\u591A\u8FB9\u5F62\u81F3\u5C11\u9700\u8981 3 \u4E2A\u4E8C\u7EF4\u70B9"),c.nozzleMesh!==void 0&&(Ne(En(c)&&c.nozzleMesh,"\u55B7\u53E3\u5916\u89C2\u9700\u8981\u6C34\u53E3\u5BF9\u8C61"),ot(c.nozzleMesh.width,.01,1e3,"\u6A21\u578B\u5F00\u53E3\u51C0\u5BBD"),ot(c.nozzleMesh.height,.01,1e3,"\u6A21\u578B\u5F00\u53E3\u51C0\u9AD8")),c.type==="mesh"||c.nozzleMesh){let u=c.type==="mesh"?c.vertices:c.nozzleMesh.vertices;Ne(Array.isArray(u)&&u.length>=9&&u.length%9===0&&u.every(d=>Number.isFinite(d)&&Math.abs(d)<1e7),"\u7F51\u683C\u9700\u8981\u4E09\u89D2\u5F62\u5750\u6807"),i+=u.length,Ne(i<=27e5,"\u8BF7\u5C06\u603B\u9762\u6570\u7B80\u5316\u5230 30 \u4E07\u4EE5\u5185")}return c}),(e.rear||e.photo||e.machine&&!e.ui)&&mu(e),Nl(e),Ne(Object.hasOwn(Fl,n.surface??"auto"),"\u6C34\u9762\u6A21\u5F0F\u5E94\u4E3A auto\u3001fixed \u6216 wave"),e.water!=null&&Dn(e),jr(e)}function Go(o,e){return Dt(Wo(o,e))}function Wo(o,e){let t=e.template?wi(e.template):e.scene?Dt(e.scene):Hi(o);Ne(t,"\u8BF7\u63D0\u4F9B scene \u6216 template"),e.name&&(t.name=e.name);for(let n of["controls","measurements","ui"])e[n]!=null&&(t[n]=Hi(e[n]));for(let n of["tracking","hydraulics"])if(Object.hasOwn(e,n)){let s=e[n];s===null?delete t[n]:(Ne(typeof s=="object"&&!Array.isArray(s),n+" \u5E94\u4E3A\u5BF9\u8C61"),t[n]={...t[n],...Hi(s)})}Object.hasOwn(e,"water")&&(e.water===null?delete t.water:t.water=Hi(e.water),e.controls||(t.controls=t.controls.filter(n=>n.targets.every(s=>s.scope!=="link"||t.water?.links?.some(a=>a.id===s.id&&Object.hasOwn(a,s.field)))))),e.domain&&Object.assign(t.domain,e.domain),e.settings&&Object.assign(t.settings,e.settings);for(let n of e.ops||[]){let s=t.objects.findIndex(a=>a.id===n.id);if(n.op==="add")t.objects.push(n.object);else if(n.op==="clear")t.objects=[];else if(n.op==="set"){Ne(s>=0,"\u627E\u4E0D\u5230\u5BF9\u8C61 "+n.id);let a=t.objects[s];a.type==="media"&&n.patch?.material&&a.material!==n.patch.material&&Object.assign(a,Us(n.patch.material)),Object.assign(a,n.patch),n.patch?.nozzle===null&&delete a.nozzle}else if(n.op==="delete")Ne(s>=0,"\u627E\u4E0D\u5230\u5BF9\u8C61 "+n.id),t.objects.splice(s,1);else if(n.op==="array"){Ne(s>=0,"\u627E\u4E0D\u5230\u9635\u5217\u5BF9\u8C61");let a=t.objects[s];ot(n.count,2,100,"\u6570\u91CF"),Ps(n.step,"\u9635\u5217\u6B65\u957F");for(let i=1;i<n.count;i++)t.objects.push({...a,id:a.id+"-"+i,name:(a.name||a.id)+" "+(i+1),position:a.position.map((r,l)=>r+i*n.step[l])})}else throw Error("\u672A\u77E5\u64CD\u4F5C "+n.op)}if(e.ops?.some(n=>["clear","delete"].includes(n.op))){let n=new Set(t.objects.map(s=>s.id));t.controls=t.controls.filter(s=>s.targets.every(a=>a.scope&&a.scope!=="object"||n.has(a.id))),t.tracking?.returnId&&!n.has(t.tracking.returnId)&&(t.tracking.returnId="");for(let s of t.measurements)s.track&&!n.has(s.track)&&delete s.track}return e.values&&xu(t,e.values),t}function zu(o){let e;switch(o.type){case"media":case"box":e=new rs;break;case"sphere":e=new gs(.5,32,20);break;case"cylinder":e=new gn(.5,.5,48);break;case"cone":e=new as(.5,40);break;case"polygon":case"pipe":{let n=new xn;if(o.type==="pipe"){n.absarc(0,0,.5,0,Math.PI*2);let s=new Ui;s.absarc(0,0,o.inner*.5,0,Math.PI*2,!0),n.holes.push(s)}else o.points.forEach(([s,a],i)=>i?n.lineTo(s,-a):n.moveTo(s,-a));e=new fs(n,{depth:1,bevelEnabled:!1,curveSegments:28}),e.rotateX(-Math.PI/2);break}case"mesh":e=new ke,e.setAttribute("position",new we(o.vertices,3)),e.computeVertexNormals();break;case"rock":{e=new ms(.5,2);let n=e.attributes.position,s=o.id.split("").reduce((a,i)=>a+i.charCodeAt(0),0);for(let a=0;a<n.count;a++){let i=n.getX(a),r=n.getY(a),l=n.getZ(a),c=1+.14*Math.sin(8*i+5*l+s)*Math.sin(r*8+3*l)+.06*Math.cos(17*l-9*r+s);n.setXYZ(a,i*c*(1-.42*r)+.24*r,Math.max(-.33,r*c),l*c)}e.computeVertexNormals();break}default:throw Error("\u4E0D\u652F\u6301\u7684\u7F51\u683C")}e.center(),e.computeBoundingBox();let t=e.boundingBox.getSize(new U);return e.scale(...t.toArray().map(n=>n>1e-9?1/n:1)),e}function Bu(o,e){let t=o.domain.size,s=e.size.map((a,i)=>a/t[i]);for(let a of o.objects)a.position=a.position.map((i,r)=>i*s[r]),a.size=a.size.map((i,r)=>i*s[r]),En(a)&&!o.ui?.scaleLayout&&(a.diameter*=Math.min(...s)),a.nozzle?.kind==="duckbill"&&!o.ui?.scaleLayout&&(a.nozzle.width*=Math.min(...s),a.nozzle.height*=Math.min(...s)),a.spray&&(a.spray.length*=s[0]);o.domain=e}var qo={version:1,...bu,water:"Optional {preset:loop|hob|tray|rearbox|sidebox|ports|rear|sump|siphon|backpack|custom,seconds,stopAt,restartAt,coupled:true,particles:false}. Run outage for pump restart and overflow by phase, levels for storage, or simulate for dynamic 3D boundaries. For custom links bind intake, returnId and reverseId. Use fixed surface with coupled, wave separately.",units:"cm, L/h, degrees, seconds. X right, Y up, Z front. Positions are centers from back-left floor. +X port normal, YXZ Euler rotation [x,y,z]. Outlet points downstream into drain.",filtration:"media = porous box, resistance /s, clogging %, capturePct per cm, local axis for series head. tracking = frozen field transport. hydraulics.curve = [L/h,cm] pairs",ports:{nozzle:"inlet / pump only. Optional {kind:duckbill,width:2.394,height:0.4,spread:25} cm, full angle in degrees across local Z, local Y height. Or {kind:diffuser,spread:36} / {kind:swirl,angle:30} signed edge angle, diameter is exit diameter. Separate from spray. Prescribed profiles only.",spray:"inlet only {holes:2..60,length:cm between end holes,bodyRadius:cm}, diameter is per hole. [0,-90,22] faces front/up",skimmer:"outlet surface share 0..100 (%)",drag:"plant resistance 0..100 /s"},photoDesign:{preset:"mytank",params:"flow L/h, elevation degrees, skimmer %, holes, holeDiameter cm, span cm, drag per second"},rearDesign:{preset:"rear",params:"depth 15 cm, flow 600 L/h, level 36 cm, gap 4 cm, crest 32 cm, angle -12 deg"},templates:["blank",...Object.keys(zo)],types:Bo,roles:Uu,operations:["add object","set id patch","delete id","array id count step","clear"],domain:{shape:"box | cylinder | custom",size:"[length,height,width]",level:"water depth"},settings:{resolution:"16-90",motion:"none|x|z|orbit|rotary|timeline",angle:"deg",radius:"cm",frequency:"Hz",duration:"s",amplitude:"cm"}};function Vu(o,e){if(o.type==="inlet"&&o.spray){let{length:t,holes:n}=o.spray,s=Gt([0,0,-1]).applyEuler(Rn(o)),a=Gt(Vo(o));return Array.from({length:n},(i,r)=>({...o,flow:o.flow/n,position:Gt(o.position).addScaledVector(s,t*(r/(n-1)-.5)).addScaledVector(a,o.spray.bodyRadius||.75).toArray()}))}if(o.type==="outlet"&&o.skimmer!=null){let[t,,n]=o.position;return[{...o,flow:o.flow*(1-o.skimmer/100)},{...o,flow:o.flow*o.skimmer/100,position:[t,e-.4,n+1.55],diameter:2.2}].filter(s=>s.flow>0)}return[o]}function Hu(o,e){let{nx:t,ny:n,nz:s,sx:a,sy:i,step:r}=e,l=zu(o);l.applyMatrix4(new xe().compose(Gt(o.position),new Je().setFromEuler(Rn(o)),Gt(o.size)));let c=l.attributes.position,u=l.index?.array,d=new Map,m=[];for(let f=0;f<(u?.length||c.count);f+=3){let x=u?u[f]:f,v=u?u[f+1]:f+1,A=u?u[f+2]:f+2,P=c.getX(x),C=c.getZ(x),R=c.getX(v)-P,E=c.getZ(v)-C,k=c.getX(A)-P,D=c.getZ(A)-C,T=R*D-E*k;if(Math.abs(T)<1e-13)continue;let y=Math.max(1,Math.ceil((P+Math.min(0,R,k))/r[0]+.4999)),g=Math.min(t,Math.floor((P+Math.max(0,R,k))/r[0]+.5001)),h=Math.max(1,Math.ceil((C+Math.min(0,E,D))/r[2]+.4999)),p=Math.min(s,Math.floor((C+Math.max(0,E,D))/r[2]+.5001));for(let b=h;b<=p;b++)for(let _=y;_<=g;_++){let M=(_-.4999983)*r[0]-P,I=(b-.4999991)*r[2]-C,B=(M*D-I*k)/T,W=(R*I-E*M)/T;if(B<0||W<0||B+W>1)continue;let z=_+b*a;d.has(z)||d.set(z,[]),d.get(z).push(c.getY(x)*(1-B-W)+c.getY(v)*B+c.getY(A)*W)}}for(let[f,x]of d){x.sort((v,A)=>v-A);for(let v=0;v+1<x.length;v+=2){let A=Math.max(1,Math.ceil(x[v]/r[1]+.5)),P=Math.min(n,Math.floor(x[v+1]/r[1]+.5));for(let C=A;C<=P;C++)m.push(f+C*i)}}return l.dispose(),m}function Is(o,e){let t=new Error(o);throw e&&(t.portId=e.id),t}var Ns="\u55B7\u5B54\u5C0F\u4E8E\u4E24\u683C\uFF0C\u8FD1\u573A\u6D41\u901F\u4EC5\u4F9B\u53C2\u8003";function $r(o,e=!1){let{shape:t,size:[n,s,a]}=o.domain,i=e?s:o.domain.level,r=Math.max(n,i,a)/o.settings.resolution,[l,c,u]=[n,i,a].map(L=>Math.max(4,Math.round(L/r))),d=l+2,m=d*(u+2),f=m*(c+2),x=[n/l,i/c,a/u],v=new Uint8Array(f),A=[],P={nx:l,ny:c,nz:u,sx:d,sy:m,M:f,step:x,l:n,h:s,w:a,level:i};for(let L=1;L<=c;L++)for(let O=1;O<=u;O++)for(let Y=1;Y<=l;Y++)(t==="box"||t==="cylinder"&&((Y-.5)/l-.5)**2+((O-.5)/u-.5)**2<=.25)&&(v[Y+O*d+L*m]=1);let C=new Uint8Array(f);for(let L of o.objects)if(Ho(L)&&L.role!=="reference"&&!L.disabled){let O=Hu(L,P);O.length||A.push(L.name+" \u672A\u8986\u76D6\u7F51\u683C\u4E2D\u5FC3\uFF0C\u8BF7\u52A0\u5BC6\u6216\u68C0\u67E5\u5750\u6807\u548C\u5C01\u95ED\u6027");for(let Y of O)L.role==="water"?v[Y]=1:C[Y]=L.role==="solid"?1:0}let R=[];for(let L=0;L<f;L++)C[L]&&(v[L]=0),v[L]&&R.push(L);if(!R.length)throw Error("\u6D41\u4F53\u533A\u4E3A\u7A7A\u3002\u81EA\u5B9A\u4E49\u5BB9\u5668\u9700\u6DFB\u52A0\u7528\u9014\u4E3A\u300C\u6D41\u4F53\u533A\u300D\u7684\u5C01\u95ED\u6A21\u578B\u3002");let E=new Int32Array(f),k=[];for(let L of R)if(!E[L]){let O=[L],Y=k.length+1;E[L]=Y;for(let te=0;te<O.length;te++)for(let se of[1,-1,d,-d,m,-m]){let ce=O[te]+se;v[ce]&&!E[ce]&&(E[ce]=Y,O.push(ce))}k.push({count:O.length,in:0,out:0})}let D=x[0]*x[1]*x[2],T=[],y=o.objects.some(L=>L.type==="media"&&!L.disabled&&!L.networkOnly)?new Uint16Array(f):null;for(let L of o.objects.filter(O=>O.type==="media"&&!O.disabled&&!O.networkOnly)){let O=[...new Set(Hu(L,P).filter(te=>v[te]))];O.length||Is(L.name+" \u672A\u8986\u76D6\u6C34\u57DF\u7F51\u683C\uFF0C\u8BF7\u68C0\u67E5\u4F4D\u7F6E\u6216\u52A0\u5BC6\u7F51\u683C",L);let Y=Gt([0,0,0]);Y[L.axis]=1,Y.applyEuler(Rn(L)),T.push({o:L,ids:O,axis:Y.toArray(),rate:Nn(L)});for(let te of O)y[te]&&Is(L.name+" \u4E0E\u5176\u4ED6\u6EE4\u6750\u91CD\u53E0\uFF0C\u8BF7\u5206\u5F00\u653E\u7F6E",L),y[te]=T.length;O.length*D<.85*L.size.reduce((te,se)=>te*se)&&A.push(L.name+" \u90E8\u5206\u672A\u6D78\u6CA1\u6216\u88AB\u906E\u6321\uFF0C\u4E32\u8054\u538B\u964D\u4F30\u7B97\u53EF\u80FD\u504F\u4F4E")}if(o.tracking?.entry&&!o.measurements.some(L=>!L.disabled&&L.type==="flowSection"&&L.id===o.tracking.entry))throw Error("tracking.entry \u5E94\u5F15\u7528\u542F\u7528\u7684\u5165\u6EE4\u65AD\u9762");if(o.tracking?.returnId&&!o.objects.some(L=>L.type==="inlet"&&!L.disabled&&L.id===o.tracking.returnId))throw Error("tracking.returnId \u5E94\u5F15\u7528\u542F\u7528\u7684\u56DE\u6C34\u53E3");if(o.tracking?.release==="point"&&!v[lt(P,o.tracking.center)])throw Error("tracking.center \u6295\u653E\u70B9\u4E0D\u5728\u6C34\u57DF\u5185");let g=zl(o),h=g?o.objects.map(L=>g.rates.has(L.id)?{...L,flow:e?1:g.rates.get(L.id)}:L):o.objects,p=Ll(e?{objects:o.objects}:g?{objects:h}:o,T);if(g&&(p.mode="reference",e||A.push("\u4E09\u7EF4\u6D41\u573A\u53D6\u521D\u59CB\u6C34\u4F4D\u548C\u6D41\u91CF\u3002\u5206\u4ED3\u53D8\u5316\u4E0E\u65AD\u7535\u8BF7\u770B\u300C\u6D4B\u8BD5\u300D\u3002")),!g&&o.hydraulics&&k.filter(L=>L.count>1).length>1)throw Error("\u6CF5\u66F2\u7EBF\u53EA\u652F\u6301\u5355\u4E00\u8FDE\u901A\u5FAA\u73AF\u6C34\u57DF");!g&&o.hydraulics&&!p.flowLh&&A.push("\u6CF5\u626C\u7A0B\u4E0D\u8DB3\uFF0C\u5FAA\u73AF\u505C\u6B62");let b=[],_=new Float64Array(f),M=new Float64Array(f*4),I=Math.max(...x);for(let L of o.objects.filter(O=>O.type==="plant"&&O.drag&&!O.disabled)){let O=new Je().setFromEuler(Rn(L)).invert(),Y=Gt(L.size).multiplyScalar(.5),te=Gt(L.position),se=Gt([0,0,0]);for(let ce of R){se.fromArray(Xe(P,ce)).sub(te).applyQuaternion(O).divide(Y);let Q=se.x**2+(se.y-1)**2+se.z**2;Q<1&&(M[4*ce]=Math.max(M[4*ce],L.drag*(1-Q*Q)))}}for(let L of h.filter(O=>En(O)&&!O.disabled&&O.flow).flatMap(O=>Vu(O,i))){let O=Vo(L),Y=L.diameter/2,te=Math.max(Y,I*1.06),se=L.nozzle&&pu(L,O,I),ce=se?.depth??Math.max(Y*.82,I*1.25),Q=1e20,oe=-1,S=[],[w,F,G]=L.position;(w<0||F<0||G<0||w>n||F>i||G>a)&&Is(L.name+" \u4E2D\u5FC3\u5FC5\u987B\u5728\u6C34\u5185\u6216\u8FB9\u754C\u4E0A",L);for(let H of R){let V=(H%d-.5)*x[0]-w,q=((H/m|0)-.5)*x[1]-F,Z=((H%m/d|0)-.5)*x[2]-G,K=V*V+q*q+Z*Z,X=V*O[0]+q*O[1]+Z*O[2];if(K<Q&&(Q=K,oe=E[H]-1),se){se.sample(S,H,V,q,Z,X);continue}let ee=Math.max(0,1-(K-X*X)/(1.6*te*te))*Math.max(0,1-X*X/(1.45*ce*ce));ee>0&&S.push([H,ee])}let j=S.filter(([H])=>E[H]===oe+1);if((!j.length||Math.sqrt(Q)>Math.max(I*1.3,Y))&&Is(L.name+" \u88AB\u963B\u6321\u6216\u4E0D\u5728\u6D41\u4F53\u533A",L),se)(L.nozzle.kind==="duckbill"?Math.min(L.nozzle.width,L.nozzle.height):L.diameter)<I*2.12&&A.push(L.name+" \u5F00\u53E3\u5C0F\u4E8E\u7EA6\u4E24\u683C\uFF0C\u8BA1\u7B97\u4E2D\u5DF2\u5C55\u5BBD\uFF0C\u8FD1\u573A\u901F\u5EA6\u4EC5\u4F9B\u53C2\u8003"),se.extent.some((V,q)=>V>Math.min(L.position[q],[n,i,a][q]-L.position[q])+1e-6)&&A.push(L.name+" \u51FA\u6C34\u622A\u9762\u8D85\u51FA\u6C34\u57DF\uFF0C\u6D41\u91CF\u5206\u914D\u81F3\u6709\u6548\u7F51\u683C");else if(L.spray&&L.diameter<I*1.9){let H=Ns;A.includes(H)||A.push(H)}else L.diameter<I*1.9&&A.push(L.name+" \u7BA1\u5F84\u5C0F\u4E8E\u4E24\u683C\uFF0C\u5C40\u90E8\u5C04\u6D41\u5C06\u88AB\u5C55\u5BBD");let $=k[oe];L.type==="inlet"&&($.in+=L.flow),L.type==="outlet"&&($.out+=L.flow),b.push({o:L,active:j,dir:O,r:Y,wid:te,depth:ce,reg:$,jetArea:se?.area})}if(e)return{g:P,wet:v,cells:R,src:_,jets:M,filters:T,layer:y,hydraulic:p,loops:g.loops,ports:b,actual:[],warnings:A,volume:0,maxSpeed:0};let B=!!g;for(let[L,O]of k.entries()){if(B){if(Math.abs(O.in-O.out)>1e-8){let Y=R.filter(te=>E[te]===L+1&&te>=c*m);if(!Y.length)throw Error("\u72EC\u7ACB\u6C34\u53E3\u6240\u5728\u6C34\u57DF\u672A\u63A5\u89E6\u9876\u90E8\u6C34\u9762");for(let te of Y)_[te]+=(O.out-O.in)/(3.6*D*Y.length);A.push("\u521D\u59CB\u4E09\u7EF4\u53C2\u8003\u573A\u5728\u9876\u90E8\u5747\u644A\u50A8\u6C34\u901A\u91CF\uFF0C\u8FDB\u51FA\u6C34\u53E3\u4FDD\u7559\u8BBE\u5B9A\u6D41\u91CF")}continue}!O.in!=!O.out&&Is("\u6BCF\u4E2A\u8FDE\u901A\u6C34\u57DF\u90FD\u987B\u540C\u65F6\u6709\u8FDB\u6C34\u548C\u51FA\u6C34\u3002\u8BF7\u68C0\u67E5\u9694\u677F\u3001\u5F00\u53E3\u4E0E\u6C34\u4F4D\u3002\u4EC5\u63A8\u52A8\u7F38\u5185\u6C34\u6D41\u8BF7\u4F7F\u7528\u9020\u6D41\u6CF5\u3002",b.find(Y=>Y.reg===O&&Y.o.type!=="pump")?.o),Math.abs(O.in-O.out)>1e-4&&A.push("\u56FA\u5B9A\u6C34\u91CF\u6A21\u5F0F\u5DF2\u6309\u6BD4\u4F8B\u5C06\u51FA\u6C34\u8C03\u6574\u5230 "+O.in+" L/h")}let W=0,z=[];for(let L of b){let{o:O,dir:Y,r:te,wid:se,reg:ce}=L,Q=O.type==="outlet",oe=O.flow*(Q&&!B?ce.in/ce.out:1)*(g||O.type==="pump"||!o.hydraulics?1:p.flowLh/p.ratedLh);W=Math.max(W,qr(L,oe,M,(w,F)=>{_[w]+=F/D}));let S=z.find(w=>w.id===O.id);S?S.flow+=oe:z.push({id:O.id,type:O.type,flow:oe,direction:Y,...O.spray?{holes:O.spray.holes,subgrid:te<se}:{},...O.skimmer!=null?{surfacePct:O.skimmer}:{}})}return k.length>1&&A.push("\u68C0\u6D4B\u5230 "+k.length+" \u4E2A\u4E92\u4E0D\u8FDE\u901A\u7684\u6C34\u57DF"),o.settings.motion!=="none"&&o.settings.motion==="rotary"&&o.settings.radius===0&&A.push("\u504F\u5FC3\u534A\u5F84\u4E3A\u96F6\uFF0C\u4EC5\u81EA\u8F6C"),{g:P,wet:v,cells:R,src:_,jets:M,maxSpeed:W,filters:T,layer:y,hydraulic:p,loops:g?.loops||[],ports:b,actual:z,warnings:A,volume:D*R.length/1e3}}function lt(o,e){let[t,n,s]=e.map((a,i)=>Math.floor(a/o.step[i])+1);return t<1||n<1||s<1||t>o.nx||n>o.ny||s>o.nz?0:t+s*o.sx+n*o.sy}function Xe(o,e){return[(e%o.sx-.5)*o.step[0],((e/o.sy|0)-.5)*o.step[1],((e%o.sy/o.sx|0)-.5)*o.step[2]]}var Gi=(o,e,t)=>Math.max(e,Math.min(t,o));function Yr(o,e){let t=jt(o,o.water,!1,Math.max(.1,(o.water.seconds||180)/12e3)),{tanks:n,links:s}=t,a=n.find(S=>S.id==="main")||n[0],i=S=>S===a||!S.schematic&&S.rect&&S.base===a.base&&S.rect[0]>=0&&S.rect[1]>=0&&S.rect[0]+S.rect[2]<=r.l+1e-4&&S.rect[1]+S.rect[3]<=r.w+1e-4,{g:r,wet:l,cells:c,src:u,jets:d,actual:m,hydraulic:f}=e,{step:[x,v,A],sx:P,sy:C,M:R,ny:E,nx:k,nz:D}=r,T=x*v*A,y=d.slice(),g=c.slice(),h=l.slice(),p=n.map((S,w)=>i(S)?{i:w,t:S,cells:[],top:[]}:null),b=new Map(p.filter(Boolean).map(S=>[S.t.id,S])),_=new Int16Array(C),M=new Map(o.objects.map(S=>[S.id,S]));for(let S=1;S<=D;S++)for(let w=1;w<=k;w++){let F=1/0;for(let G of p)if(G){let[j,$,H,V]=G.t.rect||[0,0,r.l,r.w],q=(w-.5)*x,Z=(S-.5)*A,K=(q-Gi(q,j,j+H))**2+(Z-Gi(Z,$,$+V))**2;K<F&&(_[w+S*P]=G.i,F=K)}}let I=s.flatMap((S,w)=>(S.media||[]).filter(F=>M.get(F).networkOnly).map(F=>{let G=M.get(F),j=G.size["xyz".indexOf(G.axis)];return{id:F,j:w,link:S.id,slope:ha(G),area:G.size.reduce(($,H)=>$*H)/j}})),B=f.mediaHeadCm/(f.ratedLh||1),W=e.ports.map(S=>({...S,original:S.active})),z=Bs(s,t.frames[0].flow);for(let S of W){if(S.o.type!=="pump"&&!z.has(S.o.id))throw Error("\u8054\u7B97\u9700\u5C06\u6C34\u53E3\u7ED1\u5B9A\u5230\u6C34\u8DEF\uFF1A"+S.o.name);S.chamber=p[_[Gi(Math.floor(S.o.position[0]/x)+1,1,k)+Gi(Math.floor(S.o.position[2]/A)+1,1,D)*P]],m.some(w=>w.id===S.o.id)||m.push({id:S.o.id,type:S.o.type,flow:0,direction:S.dir,...S.o.spray?{holes:S.o.spray.holes,subgrid:S.r<S.wid}:{},...S.o.skimmer!=null?{surfacePct:S.o.skimmer}:{}})}let L="",O=0,Y=[],te=-1,se=new Int32Array(R);function ce(S){O++,c.length=0,l.fill(0),se.fill(0),Y=[];for(let w of p)w&&(w.cells=[],w.top=[]);for(let w of g){let F=p[_[w%C]],G=Math.floor(w/C);G>S[F.i]||(l[w]=h[w],c.push(w),F.cells.push(w),G===S[F.i]&&F.top.push(w))}for(let w of c)if(!se[w]){let F=[w],G=Y.length+1,j=[];se[w]=G;for(let $=0;$<F.length;$++){let H=F[$];l[H+C]||j.push(H);for(let V of[1,-1,P,-P,C,-C])l[H+V]&&!se[H+V]&&(F.push(H+V),se[H+V]=G)}Y.push({top:j,balance:0})}for(let w of p)w&&!w.top.length&&w.cells.length&&(w.top=w.cells.filter(F=>!l[F+C]));for(let w of W){if(w.active=w.original.filter(([F])=>l[F]&&_[F%C]===w.chamber.i),!w.active.length&&w.chamber.top.length){let[F,,G]=w.o.position,j=$=>(($%P-.5)*x-F)**2+((Math.floor($%C/P)-.5)*A-G)**2;w.active=[[w.chamber.top.reduce(($,H)=>j($)<=j(H)?$:H),1]]}w.sum=w.active.reduce((F,G)=>F+G[1],0)}e.volume=T*c.length/1e3}function Q(S){return Bl(t,Math.min(S,t.seconds))}function oe(S){let w=Q(S),F=w.depth.map(X=>X<=1e-7?0:Gi(Math.round(X/v),1,E)),G=F.join(","),j=G!==L;j&&(L=G,ce(F));let $=Bs(s,w.flow),H=0,V=new Float64Array(n.length);for(let X of Y)X.balance=0;u.fill(0),d.set(y);let q=(X,ee)=>{u[X]+=ee/T,Y[se[X]-1].balance+=ee};for(let X=0;X<s.length;X++){let ee=s[X],J=b.get(ee.from),le=b.get(ee.to),re=w.flow[X]/3.6;if(J&&(V[J.i]-=re),le&&(V[le.i]+=re),re&&J&&le&&J!==le&&!ee.intake&&!ee.returnId&&J.top.length&&le.top.length&&se[J.top[0]]!==se[le.top[0]])for(let[fe,Ae,ae]of[[J,le,-re],[le,J,re]]){let[me,he,be,Me]=Ae.t.rect,Pe=Be=>{let[Ve,,ct]=Xe(r,Be);return(Ve-Gi(Ve,me,me+be))**2+(ct-Gi(ct,he,he+Me))**2},ze=fe.top.reduce((Be,Ve)=>Math.min(Be,Pe(Ve)),1/0),Ye=fe.top.filter(Be=>Pe(Be)<=ze+.001);for(let Be of Ye)q(Be,ae/Ye.length)}}for(let X of p)if(X?.top.length&&V[X.i])for(let ee of X.top)q(ee,-V[X.i]/X.top.length);for(let X of m)X.flow=$.get(X.id)??M.get(X.id).flow;e.ports=[];for(let X of W){let{o:ee,active:J}=X,le=($.get(ee.id)??1)*ee.flow;if(!le||!J.length)continue;let re=ee.type==="outlet";H=Math.max(H,qr(X,le,d,q)),e.ports.push(le<0?{...X,o:{...ee,type:re?"inlet":"outlet"}}:X)}let Z=0;for(let{top:X,balance:ee}of Y)if(X.length&&Math.abs(ee)>1e-8){Z+=Math.abs(ee);for(let J of X)u[J]-=ee/(T*X.length)}let K=s.findIndex(X=>X.type==="pump"||X.type==="loop");return f.flowLh=K<0?m.reduce((X,ee)=>X+(ee.type==="inlet"?ee.flow:0),0):w.flow[K],e.externalMedia=I.map(({id:X,j:ee,link:J,slope:le,area:re})=>{let fe=w.flow[ee];return{id:X,link:J,networkOnly:!0,flowLh:fe,normalCms:fe/(3.6*re),headCm:le*Math.abs(fe)/3.6}}),f.mediaHeadCm=e.externalMedia.reduce((X,ee)=>X+ee.headCm,B*f.flowLh),f.mode="coupled",e.maxSpeed=H,te=S,{version:O,changed:j,next:w.next,correctionLh:Z*3.6}}return{model:t,at:Q,update:oe,get lastTime(){return te}}}function Gu(o={}){let{flow:e=600,level:t=36,gap:n=4,crest:s=32,depth:a=15,angle:i=-12}=o,r=a,l=[];if(!(r>=10&&r<=22&&n>=1&&n<=12&&s>n&&s<t&&t<=40&&t>=15))throw Error("\u8BF7\u68C0\u67E5\u80CC\u6EE4\u6DF1\u5EA6\u3001\u5E95\u7F1D\u3001\u7FFB\u6C34\u677F\u9AD8\u5EA6\u4E0E\u6C34\u4F4D");let c=(d,m,f,x,v,A,P,C,R,E)=>l.push({id:d,type:"box",name:m,position:[f+A/2,x+P/2,v+C/2],size:[A,P,C],color:R,style:E}),u=(d,m,f,x,v,A)=>c(d,m,f,x,r,v,A,1,"#416679","divider");u("wallLeft","\u8FDB\u6C34\u7A97\u5DE6\u6846",0,0,2,40),u("sill","\u8FDB\u6C34\u7A97\u4E0B\u6CBF",2,0,12,t-4),u("wallMain","\u4E3B\u7F38\u9694\u677F",14,0,46,40);for(let[d,m]of[16,39].entries())c("under"+d,"\u4E0B\u901A\u677F "+(d+1),m,n,0,1,40-n,r,"#15567d","under"),c("over"+d,"\u4E0A\u7FFB\u677F "+(d+1),m+5,0,0,1,s,r,"#009585","over");return l.push({id:"return",name:"\u4E3B\u7F38\u56DE\u6C34",type:"inlet",position:[53,t-4,r+4],rotation:[0,-138,i],diameter:3.6,flow:e,style:"return"},{id:"pickup",name:"\u6CF5\u4ED3\u5438\u6C34",type:"outlet",position:[52,5,r/2],rotation:[0,0,90],diameter:5,flow:e,style:"pickup"}),{name:"\u4E09\u4ED3\u80CC\u6EE4\u7F38 \xB7 60 \xD7 40 \xD7 40",rear:!0,domain:{shape:"box",size:[60,40,40],level:t},settings:{resolution:60},objects:l}}function Zr(o){if(o.preset==="rear")return Dt(Gu(o));let e=wi(o.preset||"tank");if(o.preset==="filtered"){if(o.clogging!=null&&(e.objects.find(t=>t.id==="pad").clogging=o.clogging),o.settling!=null&&(e.tracking.settling=o.settling),o.flow!=null)for(let t of e.objects)(t.type==="inlet"||t.type==="outlet")&&(t.flow=o.flow)}else if(e.machine){o.volumeMl&&(e.domain.level=o.volumeMl/(Math.PI*.8*.8));for(let t of["radius","angle","frequency","duration"])o[t]!=null&&(e.settings[t]=o[t])}else{let[t,n,s]=e.domain.size,a=[o.length??t,o.height??n,o.width??s],i=o.level??a[1]*e.domain.level/n;Bu(e,{...e.domain,size:a,level:i}),o.bare&&(e.objects=e.objects.filter(c=>["inlet","outlet"].includes(c.type)));let r=e.objects.find(c=>c.type==="inlet"),l=e.objects.find(c=>c.type==="outlet");for(let c of[r,l])if(c){if(o.flow!=null&&(c.flow=o.flow),e.ui?.scaleLayout){c.spray?(c.spray.length=o.span??c.spray.length,c.spray.holes=o.holes??c.spray.holes,c.rotation[2]=o.elevation??c.rotation[2],c.diameter=o.holeDiameter??c.diameter):c.skimmer=o.skimmer??c.skimmer;continue}o.diameter!=null&&(c.diameter=o.diameter);let u=c===r?o.inlet:o.outlet;if(u&&!["left-high","left-low","right-high","right-low"].includes(u))throw Error("\u6C34\u53E3\u4F4D\u7F6E\u5E94\u4E3A left-high, left-low, right-high, right-low");let d=u?u.startsWith("right"):c===l,m=u?u.endsWith("high"):c===r;(u||o.level!=null||o.bare)&&(c.position=[a[0]*(d?.92:.08),i*(m?.82:.34),a[2]*(m?.36:.62)],c.rotation=[0,d===(c===r)?180:0,c===r?m?-6:6:0])}if(o.drag!=null)for(let c of e.objects)c.type==="plant"&&(c.drag=o.drag);if(o.probes){if(!Number.isInteger(o.probes)||o.probes<1||o.probes>30)throw Error("\u6D4B\u70B9\u6570\u91CF\u8303\u56F4 1\u201330");for(let c=0;c<o.probes;c++)e.objects.push({id:"probe-"+(c+1),type:"probe",name:"\u6D4B\u70B9 "+(c+1),position:[a[0]*(c+1)/(o.probes+1),i*.62,a[2]*.75]})}}return o.name&&(e.name=o.name),Dt(e)}function Kr(o){let e=o.trim().toLowerCase(),t=i=>{let r=e.match(i);return r?Number(r[1]):void 0};if(/no[3₃]|试管|反应管/.test(e))return{preset:"no3",volumeMl:t(/([\d.]+)\s*(?:ml|毫升)/),frequency:t(/([\d.]+)\s*(?:hz|赫兹)/),angle:t(/([\d.]+)\s*[度°]/),duration:t(/([\d.]+)\s*(?:s|秒)/)};let n=e.match(/([\d.]+)\s*[x×*]\s*([\d.]+)\s*[x×*]\s*([\d.]+)/);if(/背滤/.test(e)){if(n&&(+n[1]!=60||+n[2]!=40||+n[3]!=40))throw Error("\u80CC\u6EE4\u5FEB\u6377\u6A21\u677F\u9002\u7528 60 \xD7 40 \xD7 40 cm\uFF0C\u5176\u4ED6\u5C3A\u5BF8\u8BF7\u7528\u9879\u76EE JSON");return{preset:"rear",depth:t(/背滤(?:净深|深|宽)\s*([\d.]+)/),gap:t(/底缝\s*([\d.]+)/),crest:t(/板高\s*([\d.]+)/),level:t(/水(?:位|深)\s*([\d.]+)/),flow:t(/流量\s*([\d.]+)/)}}let s=/尼特利|我的(?:鱼|草)?缸|雨淋管/.test(e);if(!s&&!n&&!/缸|水槽|水位|流量|水口/.test(e))throw Error("\u8BF7\u53C2\u8003\u4E0A\u65B9\u683C\u5F0F\uFF0C\u590D\u6742\u9879\u76EE\u8BF7\u4F7F\u7528 Agent JSON");let a=i=>{let r=e.match(new RegExp("([\u5DE6\u53F3][\u4E0A\u4E0B])(?:\u65B9|\u4FA7)?(?:"+i+"\u6C34|"+i+"\u53E3)|"+i+"\u6C34(?:\u53E3)?(?:\u5728|\u653E\u5728)?([\u5DE6\u53F3][\u4E0A\u4E0B])")),l=r?.[1]||r?.[2];return l?(l[0]==="\u53F3"?"right":"left")+"-"+(l[1]==="\u4E0A"?"high":"low"):void 0};return{preset:s?"mytank":"tank",name:s?void 0:"\u81EA\u5B9A\u4E49\u9C7C\u7F38",elevation:/水平/.test(e)?0:t(/(?:仰角|上仰|仰|向上)\s*(-?[\d.]+)/)??(/(?:下倾|向下)\s*([\d.]+)/.test(e)?-t(/(?:下倾|向下)\s*([\d.]+)/):void 0),skimmer:/(?:表吸|除油膜)关闭|关闭(?:表吸|除油膜)/.test(e)?0:t(/(?:表吸|除油膜)\s*([\d.]+)/),holes:t(/(\d+)\s*孔(?!径)/),holeDiameter:t(/孔径\s*([\d.]+)\s*(?:mm|毫米)/)?t(/孔径\s*([\d.]+)/)/10:t(/孔径\s*([\d.]+)/),length:n?+n[1]:t(/长\s*([\d.]+)/),width:n?+n[2]:t(/宽\s*([\d.]+)/),height:n?+n[3]:t(/高\s*([\d.]+)/),level:t(/水(?:位|深)\s*([\d.]+)/),flow:t(/流量\s*([\d.]+)/)??t(/([\d.]+)\s*(?:l\/h|升每小时)/),diameter:t(/(?:管径|口径)\s*([\d.]+)/),bare:/裸缸|空缸|无造景/.test(e),probes:t(/(\d+)\s*个?测点/),inlet:a("\u8FDB"),outlet:a("\u51FA")}}var Pn=o=>o!==null&&typeof o=="object"&&!Array.isArray(o),Xo=Number.isFinite,jo=o=>Array.isArray(o)&&o.length>12?"["+o.length+" \u9879]":Pn(o)?o.id?"ID "+String(o.id).slice(0,64):"\u5BF9\u8C61":typeof o=="string"?o.slice(0,150):Array.isArray(o)?o.map(e=>Pn(e)||Array.isArray(e)?"\u2026":jo(e)):o;function Wu({keyword:o,params:e,message:t}){switch(o){case"required":return"\u7F3A\u5C11\u5FC5\u586B\u5B57\u6BB5 "+e.missingProperty;case"type":return"\u671F\u671B\u7C7B\u578B "+e.type;case"minimum":case"maximum":case"exclusiveMinimum":return"\u6570\u503C\u5E94\u6EE1\u8DB3 "+e.comparison+" "+e.limit;case"minItems":return"\u81F3\u5C11\u9700\u8981 "+e.limit+" \u9879";case"maxItems":return"\u6700\u591A\u5141\u8BB8 "+e.limit+" \u9879";case"enum":return"\u5141\u8BB8\u503C "+JSON.stringify(e.allowedValues);case"const":return"\u8981\u6C42\u503C "+JSON.stringify(e.allowedValue);case"pattern":return"\u683C\u5F0F\u4E0D\u5339\u914D "+e.pattern;default:return t}}var qu="\u6CBF\u524D\u540E\u65B9\u5411\u53D6\u5E73\u5747\u3002\u8BF7\u8F93\u5165\u4E24\u4E2A\u6570\u503C [\u8D77\u70B9,\u7EC8\u70B9]\uFF0C\u5355\u4F4D cm\uFF0C\u8D77\u70B9\u5C0F\u4E8E\u7EC8\u70B9\u4E14\u533A\u95F4\u4E0E\u6C34\u57DF\u76F8\u4EA4\u3002";function $o(o){return JSON.parse(o.trim().replace(/^```(?:json)?\s*|\s*```$/gi,""))}function Ls(o,e){let t=[],n={format:"FlowLab/diagnostics/1",projectVersion:1,status:"ok",issues:t},s,a,i,r,l=(T,y,g,h,p,b={})=>{t.push({severity:T,code:y,path:g,message:h,actual:jo(p),...b})};function c(){return n.status=t.some(T=>T.severity==="error")?"blocked":t.some(T=>T.severity==="repair")?"review":"ok",{report:n,candidate:n.status==="blocked"?void 0:s,preview:a,alternative:r,seconds:i}}let u;try{u=typeof o=="string"?$o(o):Hi(o)}catch(T){let y=T.message.match(/line (\d+) column (\d+)/);return l("error","json.syntax","/",T.message,void 0,y?{line:+y[1],column:+y[2]}:{}),c()}let d;try{if(!Pn(u))throw Error("\u8BF7\u63D0\u4F9B\u5B8C\u6574\u9879\u76EE\u6216\u4FEE\u6539\u6307\u4EE4\u5BF9\u8C61");if(i=u.seconds,i!=null&&(!Xo(i)||i<0||i>180))throw Error("seconds \u5E94\u4E3A 0 \u5230 180 \u4E4B\u95F4\u7684\u6570\u5B57");if("version"in u||"objects"in u)d=u;else if(Pn(u.scene)&&Object.keys(u).length===1)d=u.scene;else{if(!["scene","template","domain","settings","design","description","ops","values","measurements","controls","ui","name","tracking","hydraulics","water"].some(T=>Object.hasOwn(u,T)))throw Error("\u6CA1\u6709\u627E\u5230\u9879\u76EE\u5B57\u6BB5\u6216\u4FEE\u6539\u6307\u4EE4");(u.design||u.description)&&(u.scene=Zr(u.design||Kr(u.description)),delete u.template),d=Wo(e,u)}}catch(T){return l("error","request.invalid","/",T.message),c()}n.name=typeof d.name=="string"?d.name.slice(0,70):"\u65B0\u5EFA\u5B9E\u9A8C";let m={objects:new Set,controls:new Set,measurements:new Set},f=new Set,x=(T,y,g,h,p)=>{m[T].has(y)||(m[T].add(y),l("repair",T+".omit",h||"/"+T+"/"+y,g,p??d[T]?.[y],{action:"\u672C\u6B21\u5BFC\u5165\u8DF3\u8FC7\u8BE5\u9879",id:jo(d[T]?.[y]?.id??p?.id)}))};function v(T,y,g,h,p="\u672C\u6B21\u5BFC\u5165\u5FFD\u7565\u8BE5\u5B57\u6BB5"){Object.hasOwn(T,y)&&(l("repair","optional.omit",g,h,T[y],{action:p}),delete T[y])}let A=d.ui?.profile?.z,P=d.domain?.size?.[2];if(Pn(d.ui?.profile)&&!(Array.isArray(A)&&A.length===2&&A.every(Xo)&&A[0]<A[1]&&A[1]>0&&A[0]<P)){let T=Array.isArray(A)&&A.length>=2&&A.length<=1e3&&A.every(Xo)?[Math.min(...A),Math.max(...A)]:null;T&&T[0]<T[1]&&T[0]>=0&&T[1]<=P?(l("repair","profile.range","/ui/profile/z",qu,A,{action:"\u6309\u6700\u5C0F\u503C\u548C\u6700\u5927\u503C\u53D6\u8303\u56F4",suggested:T}),d.ui.profile.z=T,r="omitProfile"):(l("repair","profile.invalid","/ui/profile/z",qu,A,{action:"\u672C\u6B21\u4E0D\u52A0\u8F7D\u5256\u9762"}),delete d.ui.profile)}if(!On(d))for(let T of On.errors){if(T.keyword==="if")continue;let y=T.keyword==="required"?T.instancePath+"/"+T.params.missingProperty:T.instancePath||"/",g=y.split("/").slice(1),[h,p,b]=g,_=g.reduce((I,B)=>I?.[B],d),M=Wu(T);if(h==="ui"){if(!p){v(d,"ui","/ui",M);continue}p==="profile"&&b==="labels"&&Pn(d.ui.profile)?v(d.ui.profile,"labels","/ui/profile/labels",M):v(d.ui,p,"/ui/"+p,M)}else["measurements","controls"].includes(h)?p?d[h]&&x(h,+p,M,y,_):v(d,h,y,M):h==="objects"&&p!=null&&["color","opacity","hidden"].includes(b)?v(d.objects[p],b,y,M,"\u4F7F\u7528\u9ED8\u8BA4\u663E\u793A\u6837\u5F0F"):h==="objects"&&d.objects?.[p]?.type==="probe"?x(h,+p,M,y,_):f.has(y)||(f.add(y),l("error","schema."+T.keyword,y,M,_))}if(t.some(T=>T.severity==="error"))return c();d.ui?.camera&&Math.hypot(...d.ui.camera)===0&&v(d.ui,"camera","/ui/camera","\u76F8\u673A\u65B9\u5411\u4E0D\u80FD\u662F\u96F6\u5411\u91CF");let C=new Set(["domain"]);for(let[T,y]of d.objects.entries())y.id&&C.has(y.id)&&l("error","object.duplicate","/objects/"+T+"/id","\u5BF9\u8C61 ID \u91CD\u590D\u6216\u4FDD\u7559\uFF0C\u8BF7\u540C\u65F6\u68C0\u67E5\u7ED1\u5B9A\u5F15\u7528",y.id),y.id&&C.add(y.id);if(d.domain.level>d.domain.size[1]&&l("error","domain.level","/domain/level","\u6C34\u4F4D\u8D85\u8FC7\u5BB9\u5668\u9AD8\u5EA6 "+d.domain.size[1]+" cm",d.domain.level),t.some(T=>T.severity==="error"))return c();let{controls:R,measurements:E,...k}=d,D=d.objects.map((T,y)=>y).filter(T=>!m.objects.has(T));m.objects.size&&(k.objects=D.map(T=>d.objects[T]));try{s=Dt(k);for(let[T,y]of[["measurements",E],["controls",R]]){if(!y)continue;let g=s[T]=[];for(let[h,p]of y.entries())if(!m[T].has(h)){T==="measurements"&&(p.id??="meter-"+(h+1)),g.push(p);try{jr(s)}catch(b){g.pop(),x(T,h,b.message,void 0,p)}}}if(!On(s))throw Error(Wu(On.errors[0]))}catch(T){return l("error","project.invalid","/",T.message),c()}try{let T=$r(s,Xt(s));Xt(s)&&Yr(s,T).update(0);let{g:y,wet:g,cells:h,actual:p,volume:b,warnings:_}=T;n.summary={objects:s.objects.length,measurements:s.measurements.length,controls:s.controls.length,grid:[y.nx,y.ny,y.nz],fluidCells:h.length,volumeL:b,ports:p};for(let M of _)M!==Ns&&l("warning","grid.warning","/objects",M);if(_.includes(Ns))for(let M of p.filter(I=>I.subgrid)){let I=s.objects.findIndex(W=>W.id===M.id),B=s.objects[I];B.diameter>=Math.max(...y.step)*1.9||l("warning","spray.subgrid","/objects/"+D[I]+"/diameter","\u5355\u5B54\u76F4\u5F84 "+B.diameter+" cm\uFF0C\u6700\u5927\u7F51\u683C\u8FB9\u957F "+Number(Math.max(...y.step).toFixed(4))+" cm\u3002"+Ns,B.diameter,{id:B.id})}for(let[M,I]of s.objects.entries())I.type==="probe"&&!I.disabled&&!g[lt(y,I.position)]&&l("warning","probe.dry","/objects/"+D[M]+"/position","\u6D4B\u70B9\u843D\u5728\u6C34\u57DF\u5916\u6216\u5B9E\u4F53\u5185\uFF0C\u8BFB\u6570\u5C06\u4E3A\u7A7A",I.position,{id:I.id})}catch(T){let y=s.objects.findIndex(g=>g.id===T.portId);l("error","grid.blocked",y<0?"/domain":"/objects/"+D[y]+"/position",T.message,s.objects[y]?.position,{id:T.portId}),a=s}return c()}var ve={type:"number"},vt={type:"string"},At={type:"boolean"},ue=(o,e,t="number")=>({type:t,minimum:o,maximum:e}),$e={type:"number",exclusiveMinimum:0},Ge=(o,e,t=e)=>({type:"array",items:o,minItems:e,maxItems:t}),Ue=(o,e=[])=>({type:"object",properties:o,required:e}),ks=o=>({$ref:"#/$defs/"+o}),bt={type:"string",pattern:"^[a-zA-Z0-9_.-]{1,64}$"},Cn=Ge(ve,3),Xu=Ge($e,3),Jr=(o,...e)=>({if:{properties:{type:{const:o}},required:["type"]},then:{required:e}}),ng=Ue({scope:{enum:["object","domain","settings","measurement","link"]},id:bt,field:{type:"string",pattern:"^(area|limitArea|crest|cutoff|cd|sill|flow|diameter|drag|resistance|clogging|capturePct|skimmer|inner|width|height|resolution|level|frequency|angle|amplitude|radius|duration|nozzle\\.(width|height|spread|angle)|spray\\.(holes|length|bodyRadius)|(center|position|rotation|size)\\.[012]|keyframes\\.[0-9]+\\.(time|ax|az|omega|alpha))$"},scale:{type:"number",not:{const:0}},offset:ve},["field"]),ju={name:vt,disabled:At,hidden:At,id:bt},$u=Ue({...ju,type:{enum:["media","inlet","outlet","pump","box","cylinder","cone","sphere","rock","plant","polygon","pipe","mesh","probe"]},role:{enum:["solid","void","water","reference"]},position:Cn,size:Ge(ue(1e-4,1e5),3),rotation:Cn,networkOnly:At,material:{enum:["floss","sponge","rings","custom"]},axis:{enum:["x","y","z"]},resistance:ue(0,500),clogging:ue(0,100),capturePct:ue(0,100),flow:ue(0,1e8),diameter:ue(1e-4,1e4),inner:ue(.01,.99),color:{type:"string",pattern:"^#[0-9a-fA-F]{6}$"},opacity:ue(0,1),drag:ue(0,100),skimmer:ue(0,100),nozzleMesh:Ue({width:ue(.01,1e3),height:ue(.01,1e3),vertices:Ge(ve,9,27e5)},["width","height","vertices"]),nozzle:{oneOf:[Ue({kind:{const:"duckbill"},width:ue(.01,1e3),height:ue(.01,1e3),spread:ue(0,140)},["kind","width","height","spread"]),Ue({kind:{const:"diffuser"},spread:ue(0,140)},["kind","spread"]),Ue({kind:{const:"swirl"},angle:ue(-70,70)},["kind","angle"])]},spray:Ue({holes:ue(2,60,"integer"),length:ue(.1,1e4),bodyRadius:ue(.01,1e3)},["holes","length"]),points:Ge(Ge(ve,2),3,999),vertices:Ge(ve,9,27e5)},["type"]);$u.allOf=[Jr("mesh","vertices"),Jr("polygon","points"),{if:{required:["nozzle"]},then:{properties:{type:{enum:["inlet","pump"]}},not:{required:["spray"]}}},{if:{required:["spray"]},then:{properties:{type:{const:"inlet"}}}},{if:{required:["skimmer"]},then:{properties:{type:{const:"outlet"}}}}];var Yu=Ue({...ju,type:{enum:["flowSection","speedRegion"]},center:Cn,normal:{enum:[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]]},width:$e,height:$e,size:Xu,track:bt},["type","center"]);Yu.allOf=[Jr("flowSection","normal","width","height"),Jr("speedRegion","size")];var Zu=Ue({surface:{enum:["auto","fixed","wave"]},resolution:ue(16,90),motion:{enum:["none","rotary","x","z","orbit","timeline"]},frequency:ue(0,20),angle:ue(0,90),radius:ue(0,200),amplitude:ue(0,200),duration:ue(0,600),coarse:At,loop:At,keyframes:Ge(Ue({time:{type:"number",minimum:0},ax:ve,az:ve,omega:ve,alpha:ve},["time"]),2,5e3)});Zu.allOf=[{if:{required:["motion"],properties:{motion:{const:"timeline"}}},then:{required:["keyframes"]}}];var sg=Ue({name:vt,note:vt,z:{...Ge(ve,2),description:"\u4EC5\u4E24\u4E2A\u7AEF\u70B9 [\u8D77\u70B9,\u7EC8\u70B9]\uFF0C\u6CBF Z \u8F74\u4ECE\u540E\u5411\u524D\u53D6\u5E73\u5747\uFF0C\u5355\u4F4D cm\u3002\u8D77\u70B9\u5C0F\u4E8E\u7EC8\u70B9\uFF0C\u533A\u95F4\u987B\u4E0E\u6C34\u57DF\u76F8\u4EA4\u3002"},labels:{type:"array",items:Ue({x:ve,y:ve,text:vt},["x","text"])}},["z"]),Qr={$schema:"https://json-schema.org/draft/2020-12/schema",$id:"urn:flowlab:project:1",title:"FlowLab \u9879\u76EE v1",description:"\u5B8C\u6574\u9879\u76EE\uFF0C\u5398\u7C73\u3001\u79D2\u3001\u5EA6\u3001L/h\u3002\u539F\u70B9\u5728\u5DE6\u540E\u4E0B\uFF0CX \u5411\u53F3\u3001Y \u5411\u4E0A\u3001Z \u5411\u524D\u3002\u4F4D\u7F6E\u662F\u4E2D\u5FC3\uFF0C\u5C3A\u5BF8\u4E3A\u957F\u3001\u9AD8\u3001\u5BBD\u3002\u5F15\u7528\u3001\u8FDE\u901A\u6027\u548C\u51E0\u4F55\u7EA6\u675F\u53E6\u7528 diagnose \u68C0\u67E5\u3002",...Ue({version:{const:1},name:vt,domain:Ue({shape:{enum:["box","cylinder","custom"]},size:Ge(ue(.01,1e5),3),level:ue(.001,1e5)},["shape","size","level"]),water:Ue({coupled:At,particles:At,preset:{enum:["hob","tray","sidebox","rearbox","loop","ports","rear","sump","siphon","backpack","custom"]},seconds:ue(.1,3600),warnCm:ue(0,1e3),stopAt:ue(0,3600),restartAt:ue(0,3600),area:$e,flow:ue(0,1e7),capturePct:ue(0,100),cutoff:ve,base:ve,sumpArea:$e,sumpHeight:$e,sumpLevel:ve,uDiameter:$e,boxArea:$e,retention:ve,mouth:ve,diameter:$e,width:$e,crest:ve,primed:At,breakLevel:ve,returnDiameter:ue(0,500),tanks:Ge(Ue({id:bt,name:vt,rect:Ge(ve,4),round:At,schematic:At,area:$e,height:$e,base:ve,level:ve},["id","area","height","level"]),1,32),links:Ge(Ue({id:bt,type:{enum:["fill","drain","loop","pump","opening","weir","siphon","backflow"]},from:bt,to:bt,intake:bt,returnId:bt,reverseId:bt,path:Ge(Cn,2,64),diameter:$e,length:ve,lossK:ve,friction:ve,flow:ve,cutoff:ve,cd:ve,area:$e,sill:ve,height:$e,width:$e,crest:ve,limitArea:$e,wetBoth:At,capturePct:ve,primed:At,media:Ge(bt,0,32)},["id","type"]),0,80)},["preset"]),hydraulics:Ue({curve:Ge(Ge(ue(0,1e6),2),2,32),staticHead:ue(0,1e5),pipeHead:ue(0,1e5)},["curve"]),tracking:Ue({count:ue(1,3e3,"integer"),seconds:ue(.1,300),seed:ue(0,2147483647,"integer"),release:{enum:["volume","point","bottom"]},center:Cn,size:Xu,settling:ue(0,50),lift:ue(0,100),entry:vt,returnId:vt}),objects:Ge(ks("geometry"),0,350),settings:ks("settings"),measurements:Ge(ks("measure"),0,100),controls:Ge(ks("control"),0,80),values:{type:"object",additionalProperties:ve},ui:Ue({title:vt,hint:vt,display:{enum:["lines","particles","slice","vectors","off"]},plane:Ue({axis:{enum:["x","y","z","free","average"]},at:ue(0,100),yaw:ue(-180,180),tilt:ue(-90,90),heat:{enum:["speed","slow","none"]},density:ue(6,45,"integer"),length:ue(.5,1.6)}),locate:{enum:["min","max"]},seconds:{...$e,maximum:180},camera:Cn,profile:ks("profile"),storage:vt,referenceFlow:bt})},["domain","objects"]),$defs:{geometry:$u,settings:Zu,measure:Yu,profile:sg,control:Ue({id:bt,label:vt,unit:vt,min:ve,max:ve,targets:Ge(ng,1,350)},["id","targets"])}};import{existsSync as vg,readFileSync as Fs,writeFileSync as qi,renameSync as wg}from"node:fs";import{resolve as Tl,dirname as Mg,join as Rl}from"node:path";import{fileURLToPath as Sg}from"node:url";import{createInterface as Ag}from"node:readline";var ea=class extends ft{constructor(e){super(e)}load(e,t,n,s){let a=this,i=new Ht(this.manager);i.setPriority(this.priority),i.setCache(this.cache),i.setPath(this.path),i.setResponseType("arraybuffer"),i.setRequestHeader(this.requestHeader),i.setWithCredentials(this.withCredentials),i.load(e,function(r){try{t(a.parse(r))}catch(l){s?s(l):console.error(l),a.manager.itemError(e)}},n,s)}parse(e){function t(c){let u=new DataView(c),d=32/8*3+32/8*3*3+16/8,m=u.getUint32(80,!0);if(80+32/8+m*d===u.byteLength)return!0;let x=[115,111,108,105,100];for(let v=0;v<5;v++)if(n(x,u,v))return!1;return!0}function n(c,u,d){for(let m=0,f=c.length;m<f;m++)if(c[m]!==u.getUint8(d+m))return!1;return!0}function s(c){let u=new DataView(c),d=u.getUint32(80,!0),m,f,x,v=!1,A,P,C,R,E;for(let p=0;p<=70;p++)u.getUint32(p,!1)==1129270351&&u.getUint8(p+4)==82&&u.getUint8(p+5)==61&&(v=!0,A=new Float32Array(d*3*3),P=u.getUint8(p+6)/255,C=u.getUint8(p+7)/255,R=u.getUint8(p+8)/255,E=u.getUint8(p+9)/255);let k=84,D=50,T=new ke,y=new Float32Array(d*3*3),g=new Float32Array(d*3*3),h=new de;for(let p=0;p<d;p++){let b=k+p*D,_=u.getFloat32(b,!0),M=u.getFloat32(b+4,!0),I=u.getFloat32(b+8,!0);if(v){let B=u.getUint16(b+48,!0);(B&32768)===0?(m=(B&31)/31,f=(B>>5&31)/31,x=(B>>10&31)/31):(m=P,f=C,x=R)}for(let B=1;B<=3;B++){let W=b+B*12,z=p*3*3+(B-1)*3;y[z]=u.getFloat32(W,!0),y[z+1]=u.getFloat32(W+4,!0),y[z+2]=u.getFloat32(W+8,!0),g[z]=_,g[z+1]=M,g[z+2]=I,v&&(h.setRGB(m,f,x,Oe),A[z]=h.r,A[z+1]=h.g,A[z+2]=h.b)}}return T.setAttribute("position",new qe(y,3)),T.setAttribute("normal",new qe(g,3)),v&&(T.setAttribute("color",new qe(A,3)),T.hasColors=!0,T.alpha=E),T}function a(c){let u=new ke,d=/solid([\s\S]*?)endsolid/g,m=/facet([\s\S]*?)endfacet/g,f=/solid\s(.+)/,x=0,v=/[\s]+([+-]?(?:\d*)(?:\.\d*)?(?:[eE][+-]?\d+)?)/.source,A=new RegExp("vertex"+v+v+v,"g"),P=new RegExp("normal"+v+v+v,"g"),C=[],R=[],E=[],k=new U,D,T=0,y=0,g=0;for(;(D=d.exec(c))!==null;){y=g;let h=D[0],p=(D=f.exec(h))!==null?D[1]:"";for(E.push(p);(D=m.exec(h))!==null;){let M=0,I=0,B=D[0];for(;(D=P.exec(B))!==null;)k.x=parseFloat(D[1]),k.y=parseFloat(D[2]),k.z=parseFloat(D[3]),I++;for(;(D=A.exec(B))!==null;)C.push(parseFloat(D[1]),parseFloat(D[2]),parseFloat(D[3])),R.push(k.x,k.y,k.z),M++,g++;I!==1&&console.error("THREE.STLLoader: Something isn't right with the normal of face number "+x),M!==3&&console.error("THREE.STLLoader: Something isn't right with the vertices of face number "+x),x++}let b=y,_=g-y;u.userData.groupNames=E,u.addGroup(b,_,T),T++}return u.setAttribute("position",new we(C,3)),u.setAttribute("normal",new we(R,3)),u}function i(c){return typeof c!="string"?new TextDecoder().decode(c):c}function r(c){if(typeof c=="string"){let u=new Uint8Array(c.length);for(let d=0;d<c.length;d++)u[d]=c.charCodeAt(d)&255;return u.buffer||u}else return c}let l=r(e);return t(l)?s(l):a(i(e))}};var rg=/^[og]\s*(.+)?/,ag=/^mtllib /,og=/^usemtl /,lg=/^usemap /,ta=/\s+/,Ku=new U,Yo=new U,Ju=new U,Qu=new U,Tt=new U,ia=new de;function cg(){let o={objects:[],object:{},vertices:[],normals:[],colors:[],uvs:[],materials:{},materialLibraries:[],startObject:function(e,t){if(this.object&&this.object.fromDeclaration===!1){this.object.name=e,this.object.fromDeclaration=t!==!1;return}let n=this.object&&typeof this.object.currentMaterial=="function"?this.object.currentMaterial():void 0;if(this.object&&typeof this.object._finalize=="function"&&this.object._finalize(!0),this.object={name:e||"",fromDeclaration:t!==!1,geometry:{vertices:[],normals:[],colors:[],uvs:[],hasUVIndices:!1},materials:[],smooth:!0,startMaterial:function(s,a){let i=this._finalize(!1);i&&(i.inherited||i.groupCount<=0)&&this.materials.splice(i.index,1);let r={index:this.materials.length,name:s||"",mtllib:Array.isArray(a)&&a.length>0?a[a.length-1]:"",smooth:i!==void 0?i.smooth:this.smooth,groupStart:i!==void 0?i.groupEnd:0,groupEnd:-1,groupCount:-1,inherited:!1,clone:function(l){let c={index:typeof l=="number"?l:this.index,name:this.name,mtllib:this.mtllib,smooth:this.smooth,groupStart:0,groupEnd:-1,groupCount:-1,inherited:!1};return c.clone=this.clone.bind(c),c}};return this.materials.push(r),r},currentMaterial:function(){if(this.materials.length>0)return this.materials[this.materials.length-1]},_finalize:function(s){let a=this.currentMaterial();if(a&&a.groupEnd===-1&&(a.groupEnd=this.geometry.vertices.length/3,a.groupCount=a.groupEnd-a.groupStart,a.inherited=!1),s&&this.materials.length>1)for(let i=this.materials.length-1;i>=0;i--)this.materials[i].groupCount<=0&&this.materials.splice(i,1);return s&&this.materials.length===0&&this.materials.push({name:"",smooth:this.smooth}),a}},n&&n.name&&typeof n.clone=="function"){let s=n.clone(0);s.inherited=!0,this.object.materials.push(s)}this.objects.push(this.object)},finalize:function(){this.object&&typeof this.object._finalize=="function"&&this.object._finalize(!0)},parseVertexIndex:function(e,t){let n=parseInt(e,10);return(n>=0?n-1:n+t/3)*3},parseNormalIndex:function(e,t){let n=parseInt(e,10);return(n>=0?n-1:n+t/3)*3},parseUVIndex:function(e,t){let n=parseInt(e,10);return(n>=0?n-1:n+t/2)*2},addVertex:function(e,t,n){let s=this.vertices,a=this.object.geometry.vertices;a.push(s[e+0],s[e+1],s[e+2]),a.push(s[t+0],s[t+1],s[t+2]),a.push(s[n+0],s[n+1],s[n+2])},addVertexPoint:function(e){let t=this.vertices;this.object.geometry.vertices.push(t[e+0],t[e+1],t[e+2])},addVertexLine:function(e){let t=this.vertices;this.object.geometry.vertices.push(t[e+0],t[e+1],t[e+2])},addNormal:function(e,t,n){let s=this.normals,a=this.object.geometry.normals;a.push(s[e+0],s[e+1],s[e+2]),a.push(s[t+0],s[t+1],s[t+2]),a.push(s[n+0],s[n+1],s[n+2])},addFaceNormal:function(e,t,n){let s=this.vertices,a=this.object.geometry.normals;Ku.fromArray(s,e),Yo.fromArray(s,t),Ju.fromArray(s,n),Tt.subVectors(Ju,Yo),Qu.subVectors(Ku,Yo),Tt.cross(Qu),Tt.normalize(),a.push(Tt.x,Tt.y,Tt.z),a.push(Tt.x,Tt.y,Tt.z),a.push(Tt.x,Tt.y,Tt.z)},addColor:function(e,t,n){let s=this.colors,a=this.object.geometry.colors;s[e]!==void 0&&a.push(s[e+0],s[e+1],s[e+2]),s[t]!==void 0&&a.push(s[t+0],s[t+1],s[t+2]),s[n]!==void 0&&a.push(s[n+0],s[n+1],s[n+2])},addUV:function(e,t,n){let s=this.uvs,a=this.object.geometry.uvs;a.push(s[e+0],s[e+1]),a.push(s[t+0],s[t+1]),a.push(s[n+0],s[n+1])},addDefaultUV:function(){let e=this.object.geometry.uvs;e.push(0,0),e.push(0,0),e.push(0,0)},addUVLine:function(e){let t=this.uvs;this.object.geometry.uvs.push(t[e+0],t[e+1])},addFace:function(e,t,n,s,a,i,r,l,c){let u=this.vertices.length,d=this.parseVertexIndex(e,u),m=this.parseVertexIndex(t,u),f=this.parseVertexIndex(n,u);if(this.addVertex(d,m,f),this.addColor(d,m,f),r!==void 0&&r!==""){let x=this.normals.length;d=this.parseNormalIndex(r,x),m=this.parseNormalIndex(l,x),f=this.parseNormalIndex(c,x),this.addNormal(d,m,f)}else this.addFaceNormal(d,m,f);if(s!==void 0&&s!==""){let x=this.uvs.length;d=this.parseUVIndex(s,x),m=this.parseUVIndex(a,x),f=this.parseUVIndex(i,x),this.addUV(d,m,f),this.object.geometry.hasUVIndices=!0}else this.addDefaultUV()},addPointGeometry:function(e){this.object.geometry.type="Points";let t=this.vertices.length;for(let n=0,s=e.length;n<s;n++){let a=this.parseVertexIndex(e[n],t);this.addVertexPoint(a),this.addColor(a)}},addLineGeometry:function(e,t){this.object.geometry.type="Line";let n=this.vertices.length,s=this.uvs.length;for(let a=0,i=e.length-1;a<i;a++)this.addVertexLine(this.parseVertexIndex(e[a],n)),this.addVertexLine(this.parseVertexIndex(e[a+1],n));for(let a=0,i=t.length-1;a<i;a++)this.addUVLine(this.parseUVIndex(t[a],s)),this.addUVLine(this.parseUVIndex(t[a+1],s))}};return o.startObject("",!1),o}var na=class extends ft{constructor(e){super(e),this.materials=null}load(e,t,n,s){let a=this,i=new Ht(this.manager);i.setPriority(this.priority),i.setCache(this.cache),i.setPath(this.path),i.setRequestHeader(this.requestHeader),i.setWithCredentials(this.withCredentials),i.load(e,function(r){try{t(a.parse(r))}catch(l){s?s(l):console.error(l),a.manager.itemError(e)}},n,s)}setMaterials(e){return this.materials=e,this}parse(e){let t=new cg;e.indexOf(`\r
`)!==-1&&(e=e.replace(/\r\n/g,`
`)),e.indexOf(`\\
`)!==-1&&(e=e.replace(/\\\n/g,""));let n=e.split(`
`),s=[];for(let r=0,l=n.length;r<l;r++){let c=n[r].trimStart();if(c.length===0)continue;let u=c.charAt(0);if(u!=="#")if(u==="v"){let d=c.split(ta);switch(d[0]){case"v":t.vertices.push(parseFloat(d[1]),parseFloat(d[2]),parseFloat(d[3])),d.length>=7?(ia.setRGB(parseFloat(d[4]),parseFloat(d[5]),parseFloat(d[6]),Oe),t.colors.push(ia.r,ia.g,ia.b)):t.colors.push(void 0,void 0,void 0);break;case"vn":t.normals.push(parseFloat(d[1]),parseFloat(d[2]),parseFloat(d[3]));break;case"vt":t.uvs.push(parseFloat(d[1]),parseFloat(d[2]));break}}else if(u==="f"){let m=c.slice(1).trim().split(ta),f=[];for(let v=0,A=m.length;v<A;v++){let P=m[v];if(P.length>0){let C=P.split("/");f.push(C)}}let x=f[0];for(let v=1,A=f.length-1;v<A;v++){let P=f[v],C=f[v+1];t.addFace(x[0],P[0],C[0],x[1],P[1],C[1],x[2],P[2],C[2])}}else if(u==="l"){let d=c.substring(1).trim().split(ta),m=[],f=[];if(c.indexOf("/")===-1)m=d;else for(let x=0,v=d.length;x<v;x++){let A=d[x].split("/");A[0]!==""&&m.push(A[0]),A[1]!==""&&f.push(A[1])}t.addLineGeometry(m,f)}else if(u==="p"){let m=c.slice(1).trim().split(ta);t.addPointGeometry(m)}else if((s=rg.exec(c))!==null){let d=(" "+s[0].slice(1).trim()).slice(1);t.startObject(d)}else if(og.test(c))t.object.startMaterial(c.substring(7).trim(),t.materialLibraries);else if(ag.test(c))t.materialLibraries.push(c.substring(7).trim());else if(lg.test(c))console.warn('THREE.OBJLoader: Rendering identifier "usemap" not supported. Textures must be defined in MTL files.');else if(u==="s"){if(s=c.split(" "),s.length>1){let m=s[1].trim().toLowerCase();t.object.smooth=m!=="0"&&m!=="off"}else t.object.smooth=!0;let d=t.object.currentMaterial();d&&(d.smooth=t.object.smooth)}else{if(c==="\0")continue;console.warn('THREE.OBJLoader: Unexpected line: "'+c+'"')}}t.finalize();let a=new ti;if(a.materialLibraries=[].concat(t.materialLibraries),!(t.objects.length===1&&t.objects[0].geometry.vertices.length===0)===!0)for(let r=0,l=t.objects.length;r<l;r++){let c=t.objects[r],u=c.geometry,d=c.materials,m=u.type==="Line",f=u.type==="Points",x=!1;if(u.vertices.length===0)continue;let v=new ke;v.setAttribute("position",new we(u.vertices,3)),u.normals.length>0&&v.setAttribute("normal",new we(u.normals,3)),u.colors.length>0&&(x=!0,v.setAttribute("color",new we(u.colors,3))),u.hasUVIndices===!0&&v.setAttribute("uv",new we(u.uvs,2));let A=[];for(let C=0,R=d.length;C<R;C++){let E=d[C],k=E.name+"_"+E.smooth+"_"+x,D=t.materials[k];if(this.materials!==null){if(D=this.materials.create(E.name),m&&D&&!(D instanceof Bt)){let T=new Bt;nt.prototype.copy.call(T,D),T.color.copy(D.color),D=T}else if(f&&D&&!(D instanceof Lt)){let T=new Lt({size:10,sizeAttenuation:!1});nt.prototype.copy.call(T,D),T.color.copy(D.color),T.map=D.map,D=T}}D===void 0&&(m?D=new Bt:f?D=new Lt({size:1,sizeAttenuation:!1}):D=new ys,D.name=E.name,D.flatShading=!E.smooth,D.vertexColors=x,t.materials[k]=D),A.push(D)}let P;if(A.length>1){for(let C=0,R=d.length;C<R;C++){let E=d[C];v.addGroup(E.groupStart,E.groupCount,C)}m?P=new _i(v,A):f?P=new ni(v,A):P=new xt(v,A)}else m?P=new _i(v,A[0]):f?P=new ni(v,A[0]):P=new xt(v,A[0]);P.name=c.name,a.add(P)}else if(t.vertices.length>0){let r=new Lt({size:1,sizeAttenuation:!1}),l=new ke;l.setAttribute("position",new we(t.vertices,3)),t.colors.length>0&&t.colors[0]!==void 0&&(l.setAttribute("color",new we(t.colors,3)),r.vertexColors=!0);let c=new ni(l,r);a.add(c)}return a}};function Zo(o,e){if(e===Ro)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),o;if(e===An||e===Rs){let t=o.getIndex();if(t===null){let a=[],i=o.getAttribute("position");if(i!==void 0){for(let r=0;r<i.count;r++)a.push(r);o.setIndex(a),t=o.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),o}let n=t.count-2,s=[];if(e===An)for(let a=1;a<=n;a++)s.push(t.getX(0)),s.push(t.getX(a)),s.push(t.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(s.push(t.getX(a)),s.push(t.getX(a+1)),s.push(t.getX(a+2))):(s.push(t.getX(a+2)),s.push(t.getX(a+1)),s.push(t.getX(a)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),o.setIndex(s),o.clearGroups(),o}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),o}function eh(o){let e=new Map,t=new Map,n=o.clone();return th(o,n,function(s,a){e.set(a,s),t.set(s,a)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let a=s,i=e.get(s),r=i.skeleton.bones;a.skeleton=i.skeleton.clone(),a.bindMatrix.copy(i.bindMatrix),a.skeleton.bones=r.map(function(l){return t.get(l)}),a.bind(a.skeleton,a.bindMatrix)}),n}function th(o,e,t){t(o,e);for(let n=0;n<o.children.length;n++)th(o.children[n],e.children[n],t)}var sa=class extends ft{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new nl(t)}),this.register(function(t){return new sl(t)}),this.register(function(t){return new rl(t)}),this.register(function(t){return new fl(t)}),this.register(function(t){return new ml(t)}),this.register(function(t){return new gl(t)}),this.register(function(t){return new ol(t)}),this.register(function(t){return new ll(t)}),this.register(function(t){return new cl(t)}),this.register(function(t){return new ul(t)}),this.register(function(t){return new il(t)}),this.register(function(t){return new hl(t)}),this.register(function(t){return new al(t)}),this.register(function(t){return new pl(t)}),this.register(function(t){return new dl(t)}),this.register(function(t){return new el(t)}),this.register(function(t){return new ra(t,ye.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new ra(t,ye.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new yl(t)})}load(e,t,n,s){let a=this,i;if(this.resourcePath!=="")i=this.resourcePath;else if(this.path!==""){let c=li.extractUrlBase(e);i=li.resolveURL(c,this.path)}else i=li.extractUrlBase(e);this.manager.itemStart(e);let r=function(c){s?s(c):console.error(c),a.manager.itemError(e),a.manager.itemEnd(e)},l=new Ht(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{a.parse(c,i,function(u){t(u),a.manager.itemEnd(e)},r)}catch(u){r(u)}},n,r)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let a,i={},r={},l=new TextDecoder;if(typeof e=="string")a=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===ah){try{i[ye.KHR_BINARY_GLTF]=new xl(e)}catch(d){s&&s(d);return}a=JSON.parse(i[ye.KHR_BINARY_GLTF].content)}else a=JSON.parse(l.decode(e));else a=e;if(a.asset===void 0||a.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Al(a,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let d=this.pluginCallbacks[u](c);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),r[d.name]=d,i[d.name]=!0}if(a.extensionsUsed)for(let u=0;u<a.extensionsUsed.length;++u){let d=a.extensionsUsed[u],m=a.extensionsRequired||[];switch(d){case ye.KHR_MATERIALS_UNLIT:i[d]=new tl;break;case ye.KHR_DRACO_MESH_COMPRESSION:i[d]=new _l(a,this.dracoLoader);break;case ye.KHR_TEXTURE_TRANSFORM:i[d]=new bl;break;case ye.KHR_MESH_QUANTIZATION:i[d]=new vl;break;default:m.indexOf(d)>=0&&r[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}c.setExtensions(i),c.setPlugins(r),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,a){n.parse(e,t,s,a)})}};function ug(){let o={};return{get:function(e){return o[e]},add:function(e,t){o[e]=t},remove:function(e){delete o[e]},removeAll:function(){o={}}}}function De(o,e,t){let n=o.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var ye={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},el=class{constructor(e){this.parser=e,this.name=ye.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let a=t[n];a.extensions&&a.extensions[this.name]&&a.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,a.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let a=t.json,l=((a.extensions&&a.extensions[this.name]||{}).lights||[])[e],c,u=new de(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],yt);let d=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Ss(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Ms(u),c.distance=d;break;case"spot":c=new ws(u),c.distance=d,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Wt(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,a=n.json.nodes[e],r=(a.extensions&&a.extensions[this.name]||{}).light;return r===void 0?null:this._loadLight(r).then(function(l){return n._getNodeRef(t.cache,r,l)})}},tl=class{constructor(){this.name=ye.KHR_MATERIALS_UNLIT}getMaterialType(){return zt}extendParams(e,t,n){let s=[];e.color=new de(1,1,1),e.opacity=1;let a=t.pbrMetallicRoughness;if(a){if(Array.isArray(a.baseColorFactor)){let i=a.baseColorFactor;e.color.setRGB(i[0],i[1],i[2],yt),e.opacity=i[3]}a.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",a.baseColorTexture,Oe))}return Promise.all(s)}},il=class{constructor(e){this.parser=e,this.name=ye.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=De(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},nl=class{constructor(e){this.parser=e,this.name=ye.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return De(this.parser,e,this.name)!==null?st:null}extendMaterialParams(e,t){let n=De(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let a=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ie(a,a)}return Promise.all(s)}},sl=class{constructor(e){this.parser=e,this.name=ye.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return De(this.parser,e,this.name)!==null?st:null}extendMaterialParams(e,t){let n=De(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},rl=class{constructor(e){this.parser=e,this.name=ye.KHR_MATERIALS_DISPERSION}getMaterialType(e){return De(this.parser,e,this.name)!==null?st:null}extendMaterialParams(e,t){let n=De(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},al=class{constructor(e){this.parser=e,this.name=ye.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return De(this.parser,e,this.name)!==null?st:null}extendMaterialParams(e,t){let n=De(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},ol=class{constructor(e){this.parser=e,this.name=ye.KHR_MATERIALS_SHEEN}getMaterialType(e){return De(this.parser,e,this.name)!==null?st:null}extendMaterialParams(e,t){let n=De(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new de(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let a=n.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],yt)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Oe)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},ll=class{constructor(e){this.parser=e,this.name=ye.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return De(this.parser,e,this.name)!==null?st:null}extendMaterialParams(e,t){let n=De(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},cl=class{constructor(e){this.parser=e,this.name=ye.KHR_MATERIALS_VOLUME}getMaterialType(e){return De(this.parser,e,this.name)!==null?st:null}extendMaterialParams(e,t){let n=De(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let a=n.attenuationColor||[1,1,1];return t.attenuationColor=new de().setRGB(a[0],a[1],a[2],yt),Promise.all(s)}},ul=class{constructor(e){this.parser=e,this.name=ye.KHR_MATERIALS_IOR}getMaterialType(e){return De(this.parser,e,this.name)!==null?st:null}extendMaterialParams(e,t){let n=De(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},hl=class{constructor(e){this.parser=e,this.name=ye.KHR_MATERIALS_SPECULAR}getMaterialType(e){return De(this.parser,e,this.name)!==null?st:null}extendMaterialParams(e,t){let n=De(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let a=n.specularColorFactor||[1,1,1];return t.specularColor=new de().setRGB(a[0],a[1],a[2],yt),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Oe)),Promise.all(s)}},dl=class{constructor(e){this.parser=e,this.name=ye.EXT_MATERIALS_BUMP}getMaterialType(e){return De(this.parser,e,this.name)!==null?st:null}extendMaterialParams(e,t){let n=De(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},pl=class{constructor(e){this.parser=e,this.name=ye.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return De(this.parser,e,this.name)!==null?st:null}extendMaterialParams(e,t){let n=De(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},fl=class{constructor(e){this.parser=e,this.name=ye.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let a=s.extensions[this.name],i=t.options.ktx2Loader;if(!i){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,a.source,i)}},ml=class{constructor(e){this.parser=e,this.name=ye.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,a=s.textures[e];if(!a.extensions||!a.extensions[t])return null;let i=a.extensions[t],r=s.images[i.source],l=n.textureLoader;if(r.uri){let c=n.options.manager.getHandler(r.uri);c!==null&&(l=c)}return n.loadTextureImage(e,i.source,l)}},gl=class{constructor(e){this.parser=e,this.name=ye.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,a=s.textures[e];if(!a.extensions||!a.extensions[t])return null;let i=a.extensions[t],r=s.images[i.source],l=n.textureLoader;if(r.uri){let c=n.options.manager.getHandler(r.uri);c!==null&&(l=c)}return n.loadTextureImage(e,i.source,l)}},ra=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],a=this.parser.getDependency("buffer",s.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return a.then(function(r){let l=s.byteOffset||0,c=s.byteLength||0,u=s.count,d=s.byteStride,m=new Uint8Array(r,l,c);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(u,d,m,s.mode,s.filter).then(function(f){return f.buffer}):i.ready.then(function(){let f=new ArrayBuffer(u*d);return i.decodeGltfBuffer(new Uint8Array(f),u,d,m,s.mode,s.filter),f})})}else return null}},yl=class{constructor(e){this.name=ye.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==Et.TRIANGLES&&c.mode!==Et.TRIANGLE_STRIP&&c.mode!==Et.TRIANGLE_FAN&&c.mode!==void 0)return null;let i=n.extensions[this.name].attributes,r=[],l={};for(let c in i)r.push(this.parser.getDependency("accessor",i[c]).then(u=>(l[c]=u,l[c])));return r.length<1?null:(r.push(this.parser.createNodeMesh(e)),Promise.all(r).then(c=>{let u=c.pop(),d=u.isGroup?u.children:[u],m=c[0].count,f=[];for(let x of d){let v=new xe,A=new U,P=new Je,C=new U(1,1,1),R=new ns(x.geometry,x.material,m);for(let k=0;k<m;k++)l.TRANSLATION&&A.fromBufferAttribute(l.TRANSLATION,k),l.ROTATION&&P.fromBufferAttribute(l.ROTATION,k),l.SCALE&&C.fromBufferAttribute(l.SCALE,k),R.setMatrixAt(k,v.compose(A,P,C));let E=null;for(let k in l)if(k==="_COLOR_0"){let D=l[k];R.instanceColor=new ii(D.array,D.itemSize,D.normalized)}else if(k!=="TRANSLATION"&&k!=="ROTATION"&&k!=="SCALE"){if(E===null){let T=R.geometry;E=new ke,E.name=T.name;for(let y in T.attributes)E.setAttribute(y,T.attributes[y]);for(let y in T.morphAttributes)E.morphAttributes[y]=T.morphAttributes[y];T.index!==null&&E.setIndex(T.index),E.morphTargetsRelative=T.morphTargetsRelative;for(let y of T.groups)E.addGroup(y.start,y.count,y.materialIndex);T.boundingBox!==null&&(E.boundingBox=T.boundingBox.clone()),T.boundingSphere!==null&&(E.boundingSphere=T.boundingSphere.clone()),E.drawRange.start=T.drawRange.start,E.drawRange.count=T.drawRange.count,E.userData=Object.assign({},T.userData),R.geometry=E}let D=l[k];E.setAttribute(k,new ii(D.array,D.itemSize,D.normalized))}He.prototype.copy.call(R,x),this.parser.assignFinalMaterial(R),f.push(R)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},ah="glTF",Ds=12,ih={JSON:1313821514,BIN:5130562},xl=class{constructor(e){this.name=ye.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ds),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==ah)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Ds,a=new DataView(e,Ds),i=0;for(;i<s;){let r=a.getUint32(i,!0);i+=4;let l=a.getUint32(i,!0);if(i+=4,l===ih.JSON){let c=new Uint8Array(e,Ds+i,r);this.content=n.decode(c)}else if(l===ih.BIN){let c=Ds+i;this.body=e.slice(c,c+r)}i+=r}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},_l=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ye.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,a=e.extensions[this.name].bufferView,i=e.extensions[this.name].attributes,r={},l={},c={};for(let u in i){let d=Ml[u]||u.toLowerCase();r[d]=i[u]}for(let u in e.attributes){let d=Ml[u]||u.toLowerCase();if(i[u]!==void 0){let m=n.accessors[e.attributes[u]],f=In[m.componentType];c[d]=f.name,l[d]=m.normalized===!0}}return t.getDependency("bufferView",a).then(function(u){return new Promise(function(d,m){s.decodeDracoFile(u,function(f){for(let x in f.attributes){let v=f.attributes[x],A=l[x];A!==void 0&&(v.normalized=A)}d(f)},r,c,yt,m)})})}},bl=class{constructor(){this.name=ye.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},vl=class{constructor(){this.name=ye.KHR_MESH_QUANTIZATION}},aa=class extends Vt{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,a=e*s*3+s;for(let i=0;i!==s;i++)t[i]=n[a+i];return t}interpolate_(e,t,n,s){let a=this.resultBuffer,i=this.sampleValues,r=this.valueSize,l=r*2,c=r*3,u=s-t,d=(n-t)/u,m=d*d,f=m*d,x=e*c,v=x-c,A=-2*f+3*m,P=f-m,C=1-A,R=P-m+d;for(let E=0;E!==r;E++){let k=i[v+E+r],D=i[v+E+l]*u,T=i[x+E+r],y=i[x+E]*u;a[E]=C*k+R*D+A*T+P*y}return a}},hg=new Je,wl=class extends aa{interpolate_(e,t,n,s){let a=super.interpolate_(e,t,n,s);return hg.fromArray(a).normalize().toArray(a),a}},Et={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},In={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},nh={9728:un,9729:Sn,9984:Mo,9985:Ao,9986:So,9987:Es},sh={33071:Ii,33648:Jn,10497:Li},Ko={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Ml={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Mi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},dg={CUBICSPLINE:void 0,LINEAR:Di,STEP:ki},Jo={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function pg(o){return o.DefaultMaterial===void 0&&(o.DefaultMaterial=new Bi({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ts})),o.DefaultMaterial}function Wi(o,e,t){for(let n in t.extensions)o[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Wt(o,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(o.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function fg(o,e,t){let n=!1,s=!1,a=!1;for(let c=0,u=e.length;c<u;c++){let d=e[c];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(s=!0),d.COLOR_0!==void 0&&(a=!0),n&&s&&a)break}if(!n&&!s&&!a)return Promise.resolve(o);let i=[],r=[],l=[];for(let c=0,u=e.length;c<u;c++){let d=e[c];if(n){let m=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):o.attributes.position;i.push(m)}if(s){let m=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):o.attributes.normal;r.push(m)}if(a){let m=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):o.attributes.color;l.push(m)}}return Promise.all([Promise.all(i),Promise.all(r),Promise.all(l)]).then(function(c){let u=c[0],d=c[1],m=c[2];return n&&(o.morphAttributes.position=u),s&&(o.morphAttributes.normal=d),a&&(o.morphAttributes.color=m),o.morphTargetsRelative=!0,o})}function mg(o,e){if(o.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)o.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(o.morphTargetInfluences.length===t.length){o.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)o.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function gg(o){let e,t=o.extensions&&o.extensions[ye.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Qo(t.attributes):e=o.indices+":"+Qo(o.attributes)+":"+o.mode,o.targets!==void 0)for(let n=0,s=o.targets.length;n<s;n++)e+=":"+Qo(o.targets[n]);return e}function Qo(o){let e="",t=Object.keys(o).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+o[t[n]]+";";return e}function Sl(o){switch(o){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function yg(o){return o.search(/\.jpe?g($|\?)/i)>0||o.search(/^data\:image\/jpeg/)===0?"image/jpeg":o.search(/\.webp($|\?)/i)>0||o.search(/^data\:image\/webp/)===0?"image/webp":o.search(/\.ktx2($|\?)/i)>0||o.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var xg=new xe,Al=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new ug,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,a=!1,i=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let r=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(r)===!0;let l=r.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,a=r.indexOf("Firefox")>-1,i=a?r.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||a&&i<98?(this.textureLoader=new bs(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new As(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ht(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,a=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(i){return i._markDefs&&i._markDefs()}),Promise.all(this._invokeAll(function(i){return i.beforeRoot&&i.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(i){let r={scene:i[0][s.scene||0],scenes:i[0],animations:i[1],cameras:i[2],asset:s.asset,parser:n,userData:{}};return Wi(a,r,s),Wt(r,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(r)})).then(function(){for(let l of r.scenes)l.updateMatrixWorld();e(r)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,a=t.length;s<a;s++){let i=t[s].joints;for(let r=0,l=i.length;r<l;r++)e[i[r]].isBone=!0}for(let s=0,a=e.length;s<a;s++){let i=e[s];i.mesh!==void 0&&(this._addNodeRef(this.meshCache,i.mesh),i.skin!==void 0&&(n[i.mesh].isSkinnedMesh=!0)),i.camera!==void 0&&this._addNodeRef(this.cameraCache,i.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),a=(i,r)=>{let l=this.associations.get(i);l!=null&&this.associations.set(r,l);for(let[c,u]of i.children.entries())a(u,r.children[c])};return a(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let a=e(t[s]);a&&n.push(a)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(a){return a.loadNode&&a.loadNode(t)});break;case"mesh":s=this._invokeOne(function(a){return a.loadMesh&&a.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(a){return a.loadBufferView&&a.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(a){return a.loadMaterial&&a.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(a){return a.loadTexture&&a.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(a){return a.loadAnimation&&a.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(a){return a!=this&&a.getDependency&&a.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(a,i){return n.getDependency(e,i)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ye.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(a,i){n.load(li.resolveURL(t.uri,s.path),a,void 0,function(){i(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,a=t.byteOffset||0;return n.slice(a,a+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let i=Ko[s.type],r=In[s.componentType],l=s.normalized===!0,c=new r(s.count*i);return Promise.resolve(new qe(c,i,l))}let a=[];return s.bufferView!==void 0?a.push(this.getDependency("bufferView",s.bufferView)):a.push(null),s.sparse!==void 0&&(a.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),a.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(a).then(function(i){let r=i[0],l=Ko[s.type],c=In[s.componentType],u=c.BYTES_PER_ELEMENT,d=u*l,m=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,x=s.normalized===!0,v,A;if(f&&f!==d){let P=Math.floor(m/f),C="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+P+":"+s.count,R=t.cache.get(C);R||(v=new c(r,P*f,s.count*f/u),R=new pn(v,f/u),t.cache.add(C,R)),A=new fn(R,l,m%f/u,x)}else r===null?v=new c(s.count*l):v=new c(r,m,s.count*l),A=new qe(v,l,x);if(s.sparse!==void 0){let P=Ko.SCALAR,C=In[s.sparse.indices.componentType],R=s.sparse.indices.byteOffset||0,E=s.sparse.values.byteOffset||0,k=new C(i[1],R,s.sparse.count*P),D=new c(i[2],E,s.sparse.count*l);r!==null&&(A=new qe(A.array.slice(),A.itemSize,A.normalized)),A.normalized=!1;for(let T=0,y=k.length;T<y;T++){let g=k[T];if(A.setX(g,D[T*l]),l>=2&&A.setY(g,D[T*l+1]),l>=3&&A.setZ(g,D[T*l+2]),l>=4&&A.setW(g,D[T*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}A.normalized=x}return A})}loadTexture(e){let t=this.json,n=this.options,a=t.textures[e].source,i=t.images[a],r=this.textureLoader;if(i.uri){let l=n.manager.getHandler(i.uri);l!==null&&(r=l)}return this.loadTextureImage(e,a,r)}loadTextureImage(e,t,n){let s=this,a=this.json,i=a.textures[e],r=a.images[t],l=(r.uri||r.bufferView)+":"+i.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=i.name||r.name||"",u.name===""&&typeof r.uri=="string"&&r.uri.startsWith("data:image/")===!1&&(u.name=r.uri);let m=(a.samplers||{})[i.sampler]||{};return u.magFilter=nh[m.magFilter]||Sn,u.minFilter=nh[m.minFilter]||Es,u.wrapS=sh[m.wrapS]||Li,u.wrapT=sh[m.wrapT]||Li,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==un&&u.minFilter!==Sn,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,a=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(m=>m.clone());let i=s.images[e],r=self.URL||self.webkitURL,l=i.uri||"",c=!1,u;if(t.isKTX2Loader===!0&&i.bufferView!==void 0)u=n.getDependency("bufferView",i.bufferView).then(function(m){return new Promise(function(f,x){t.parse(m,f,x)})});else{if(i.bufferView!==void 0)l=n.getDependency("bufferView",i.bufferView).then(function(m){c=!0;let f=new Blob([m],{type:i.mimeType});return l=r.createObjectURL(f),l});else if(i.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(l).then(function(m){return new Promise(function(f,x){let v=f;t.isImageBitmapLoader===!0&&(v=function(A){let P=new Nt(A);P.needsUpdate=!0,f(P)}),t.load(li.resolveURL(m,a.path),v,void 0,x)})})}let d=u.then(function(m){return c===!0&&r.revokeObjectURL(l),Wt(m,i),m.userData.mimeType=i.mimeType||yg(i.uri),m}).catch(function(m){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),m});return this.sourceCache[e]=d,d}assignTexture(e,t,n,s){let a=this;return this.getDependency("texture",n.index).then(function(i){if(!i)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(i=i.clone(),i.channel=n.texCoord),a.extensions[ye.KHR_TEXTURE_TRANSFORM]){let r=n.extensions!==void 0?n.extensions[ye.KHR_TEXTURE_TRANSFORM]:void 0;if(r){let l=a.associations.get(i);i=a.extensions[ye.KHR_TEXTURE_TRANSFORM].extendTexture(i,r),a.associations.set(i,l)}}return s!==void 0&&(i.colorSpace=s),e[t]=i,i})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,a=t.attributes.color!==void 0,i=t.attributes.normal===void 0;if(e.isPoints){let r="PointsMaterial:"+n.uuid,l=this.cache.get(r);l||(l=new Lt,nt.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(r,l)),n=l}else if(e.isLine){let r="LineBasicMaterial:"+n.uuid,l=this.cache.get(r);l||(l=new Bt,nt.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(r,l)),n=l}if(s||a||i){let r="ClonedMaterial:"+n.uuid+":";s&&(r+="derivative-tangents:"),a&&(r+="vertex-colors:"),i&&(r+="flat-shading:");let l=this.cache.get(r);l||(l=n.clone(),a&&(l.vertexColors=!0),i&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(r,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Bi}loadMaterial(e){let t=this,n=this.json,s=this.extensions,a=n.materials[e],i,r={},l=a.extensions||{},c=[];if(l[ye.KHR_MATERIALS_UNLIT]){let d=s[ye.KHR_MATERIALS_UNLIT];i=d.getMaterialType(),c.push(d.extendParams(r,a,t))}else{let d=a.pbrMetallicRoughness||{};if(r.color=new de(1,1,1),r.opacity=1,Array.isArray(d.baseColorFactor)){let m=d.baseColorFactor;r.color.setRGB(m[0],m[1],m[2],yt),r.opacity=m[3]}d.baseColorTexture!==void 0&&c.push(t.assignTexture(r,"map",d.baseColorTexture,Oe)),r.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,r.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(r,"metalnessMap",d.metallicRoughnessTexture)),c.push(t.assignTexture(r,"roughnessMap",d.metallicRoughnessTexture))),i=this._invokeOne(function(m){return m.getMaterialType&&m.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(m){return m.extendMaterialParams&&m.extendMaterialParams(e,r)})))}a.doubleSided===!0&&(r.side=fo);let u=a.alphaMode||Jo.OPAQUE;if(u===Jo.BLEND?(r.transparent=!0,r.depthWrite=!1):(r.transparent=!1,u===Jo.MASK&&(r.alphaTest=a.alphaCutoff!==void 0?a.alphaCutoff:.5)),a.normalTexture!==void 0&&i!==zt&&(c.push(t.assignTexture(r,"normalMap",a.normalTexture)),r.normalScale=new ie(1,1),a.normalTexture.scale!==void 0)){let d=a.normalTexture.scale;r.normalScale.set(d,d)}if(a.occlusionTexture!==void 0&&i!==zt&&(c.push(t.assignTexture(r,"aoMap",a.occlusionTexture)),a.occlusionTexture.strength!==void 0&&(r.aoMapIntensity=a.occlusionTexture.strength)),a.emissiveFactor!==void 0&&i!==zt){let d=a.emissiveFactor;r.emissive=new de().setRGB(d[0],d[1],d[2],yt)}return a.emissiveTexture!==void 0&&i!==zt&&c.push(t.assignTexture(r,"emissiveMap",a.emissiveTexture,Oe)),Promise.all(c).then(function(){let d=new i(r);return a.name&&(d.name=a.name),Wt(d,a),t.associations.set(d,{materials:e}),a.extensions&&Wi(s,d,a),d})}createUniqueName(e){let t=Ee.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function a(r){return n[ye.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(r,t).then(function(l){return rh(l,r,t)})}let i=[];for(let r=0,l=e.length;r<l;r++){let c=e[r],u=gg(c),d=s[u];if(d)i.push(d.promise);else{let m;c.extensions&&c.extensions[ye.KHR_DRACO_MESH_COMPRESSION]?m=a(c):m=rh(new ke,c,t),c.mode===Et.TRIANGLE_STRIP?m=m.then(f=>Zo(f,Rs)):c.mode===Et.TRIANGLE_FAN&&(m=m.then(f=>Zo(f,An))),s[u]={primitive:c,promise:m},i.push(m)}}return Promise.all(i)}loadMesh(e){let t=this,n=this.json,s=this.extensions,a=n.meshes[e],i=a.primitives,r=[];for(let l=0,c=i.length;l<c;l++){let u=i[l].material===void 0?pg(this.cache):this.getDependency("material",i[l].material);r.push(u)}return r.push(t.loadGeometries(i)),Promise.all(r).then(async function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],d=[];for(let f=0,x=u.length;f<x;f++){let v=u[f],A=i[f],P,C=c[f];if(A.mode===Et.TRIANGLES||A.mode===Et.TRIANGLE_STRIP||A.mode===Et.TRIANGLE_FAN||A.mode===void 0){let R=a.isSkinnedMesh===!0,E=v.hasAttribute("skinIndex")&&v.hasAttribute("skinWeight");R&&E===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),P=R&&E?new es(v,C):new xt(v,C),P.isSkinnedMesh===!0&&P.normalizeSkinWeights()}else if(A.mode===Et.LINES)P=new _i(v,C);else if(A.mode===Et.LINE_STRIP)P=new Oi(v,C);else if(A.mode===Et.LINE_LOOP)P=new ss(v,C);else if(A.mode===Et.POINTS)P=new ni(v,C);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+A.mode);Object.keys(P.geometry.morphAttributes).length>0&&mg(P,a),P.name=t.createUniqueName(a.name||"mesh_"+e),Wt(P,a),A.extensions&&Wi(s,P,A),t.assignFinalMaterial(P),d.push(P)}for(let f=0,x=d.length;f<x;f++)t.associations.set(d[f],{meshes:e,primitives:f});if(d.length===1)return a.extensions&&Wi(s,d[0],a),d[0];let m=new ti;a.extensions&&Wi(s,m,a),t.associations.set(m,{meshes:e});for(let f=0,x=d.length;f<x;f++)m.add(d[f]);return m})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Vi(Wr.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Mn(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Wt(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,a=t.joints.length;s<a;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let a=s.pop(),i=s,r=[],l=[];for(let c=0,u=i.length;c<u;c++){let d=i[c];if(d){r.push(d);let m=new xe;a!==null&&m.fromArray(a.array,c*16),l.push(m)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new is(r,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],a=s.name?s.name:"animation_"+e,i=[],r=[],l=[],c=[],u=[];for(let d=0,m=s.channels.length;d<m;d++){let f=s.channels[d],x=s.samplers[f.sampler],v=f.target,A=v.node,P=s.parameters!==void 0?s.parameters[x.input]:x.input,C=s.parameters!==void 0?s.parameters[x.output]:x.output;v.node!==void 0&&(i.push(this.getDependency("node",A)),r.push(this.getDependency("accessor",P)),l.push(this.getDependency("accessor",C)),c.push(x),u.push(v))}return Promise.all([Promise.all(i),Promise.all(r),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(d){let m=d[0],f=d[1],x=d[2],v=d[3],A=d[4],P=[];for(let R=0,E=m.length;R<E;R++){let k=m[R],D=f[R],T=x[R],y=v[R],g=A[R];if(k===void 0)continue;k.updateMatrix&&k.updateMatrix();let h=n._createAnimationTracks(k,D,T,y,g);if(h)for(let p=0;p<h.length;p++)P.push(h[p])}let C=new _s(a,void 0,P);return Wt(C,s),C})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(a){let i=n._getNodeRef(n.meshCache,s.mesh,a);return s.weights!==void 0&&i.traverse(function(r){if(r.isMesh)for(let l=0,c=s.weights.length;l<c;l++)r.morphTargetInfluences[l]=s.weights[l]}),i})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],a=n._loadNodeShallow(e),i=[],r=s.children||[];for(let c=0,u=r.length;c<u;c++)i.push(n.getDependency("node",r[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([a,Promise.all(i),l]).then(function(c){let u=c[0],d=c[1],m=c[2];m!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(m,xg)});for(let f=0,x=d.length;f<x;f++)u.add(d[f]);if(u.userData.pivot!==void 0&&d.length>0){let f=u.userData.pivot,x=d[0];u.pivot=new U().fromArray(f),u.position.x-=f[0],u.position.y-=f[1],u.position.z-=f[2],x.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let a=t.nodes[e],i=a.name?s.createUniqueName(a.name):"",r=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&r.push(l),a.camera!==void 0&&r.push(s.getDependency("camera",a.camera).then(function(c){return s._getNodeRef(s.cameraCache,a.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){r.push(c)}),this.nodeCache[e]=Promise.all(r).then(function(c){let u;if(a.isBone===!0?u=new mn:c.length>1?u=new ti:c.length===1?u=c[0]:u=new He,u!==c[0])for(let d=0,m=c.length;d<m;d++)u.add(c[d]);if(a.name&&(u.userData.name=a.name,u.name=i),Wt(u,a),a.extensions&&Wi(n,u,a),a.matrix!==void 0){let d=new xe;d.fromArray(a.matrix),u.applyMatrix4(d)}else a.translation!==void 0&&u.position.fromArray(a.translation),a.rotation!==void 0&&u.quaternion.fromArray(a.rotation),a.scale!==void 0&&u.scale.fromArray(a.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(a.mesh!==void 0&&s.meshCache.refs[a.mesh]>1){let d=s.associations.get(u);s.associations.set(u,{...d})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,a=new ti;n.name&&(a.name=s.createUniqueName(n.name)),Wt(a,n),n.extensions&&Wi(t,a,n);let i=n.nodes||[],r=[];for(let l=0,c=i.length;l<c;l++)r.push(s.getDependency("node",i[l]));return Promise.all(r).then(function(l){for(let u=0,d=l.length;u<d;u++){let m=l[u];m.parent!==null?a.add(eh(m)):a.add(m)}let c=u=>{let d=new Map;for(let[m,f]of s.associations)(m instanceof nt||m instanceof Nt)&&d.set(m,f);return u.traverse(m=>{let f=s.associations.get(m);f!=null&&d.set(m,f)}),d};return s.associations=c(a),a})}_createAnimationTracks(e,t,n,s,a){let i=[],r=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}Mi[a.path]===Mi.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(r);let u;switch(Mi[a.path]){case Mi.weights:u=ri;break;case Mi.rotation:u=ai;break;case Mi.translation:case Mi.scale:u=bi;break;default:n.itemSize===1?u=ri:u=bi;break}let d=s.interpolation!==void 0?dg[s.interpolation]:Di,m=this._getArrayFromAccessor(n);for(let f=0,x=l.length;f<x;f++){let v=new u(l[f]+"."+Mi[a.path],t.array,m,d);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(v),i.push(v)}return i}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Sl(t.constructor),s=new Float32Array(t.length);for(let a=0,i=t.length;a<i;a++)s[a]=t[a]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof ai?wl:aa;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function _g(o,e,t){let n=e.attributes,s=new it;if(n.POSITION!==void 0){let r=t.json.accessors[n.POSITION],l=r.min,c=r.max;if(l!==void 0&&c!==void 0){if(s.set(new U(l[0],l[1],l[2]),new U(c[0],c[1],c[2])),r.normalized){let u=Sl(In[r.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let a=e.targets;if(a!==void 0){let r=new U,l=new U;for(let c=0,u=a.length;c<u;c++){let d=a[c];if(d.POSITION!==void 0){let m=t.json.accessors[d.POSITION],f=m.min,x=m.max;if(f!==void 0&&x!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(x[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(x[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(x[2]))),m.normalized){let v=Sl(In[m.componentType]);l.multiplyScalar(v)}r.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(r)}o.boundingBox=s;let i=new dt;s.getCenter(i.center),i.radius=s.min.distanceTo(s.max)/2,o.boundingSphere=i}function rh(o,e,t){let n=e.attributes,s=[];function a(i,r){return t.getDependency("accessor",i).then(function(l){o.setAttribute(r,l)})}for(let i in n){let r=Ml[i]||i.toLowerCase();r in o.attributes||s.push(a(n[i],r))}if(e.indices!==void 0&&!o.index){let i=t.getDependency("accessor",e.indices).then(function(r){o.setIndex(r)});s.push(i)}return tt.workingColorSpace!==yt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${tt.workingColorSpace}" not supported.`),Wt(o,e),_g(o,e,t),Promise.all(s).then(function(){return e.targets!==void 0?fg(o,e.targets,t):o})}async function oh(o,e){let t;if(e==="stl")t=new xt(new ea().parse(o));else if(e==="obj")t=new na().parse(new TextDecoder().decode(o));else if(e==="glb"){let i=new bn;i.setURLModifier(r=>{if(!/^(blob:|data:)/.test(r))throw Error("\u53EA\u652F\u6301\u5185\u5D4C\u8D44\u6E90\u7684 GLB");return r}),t=(await new sa(i).parseAsync(o,"")).scene}else throw Error("\u652F\u6301\u9879\u76EE JSON\u3001STL\u3001OBJ\u3001GLB");t.updateMatrixWorld(!0);let n=[],s=new it,a=new U;if(t.traverse(i=>{if(!i.isMesh)return;let r=i.geometry.attributes.position,l=i.geometry.index;if((l?.count||r.count)*3+n.length>27e5)throw Error("\u8BF7\u5148\u5C06\u603B\u9762\u6570\u7B80\u5316\u5230 30 \u4E07\u4EE5\u5185");for(let c=0;c<(l?.count||r.count);c++)a.fromBufferAttribute(r,l?l.getX(c):c).applyMatrix4(i.matrixWorld),n.push(a.x,a.y,a.z),s.expandByPoint(a)}),!n.length)throw Error("\u6A21\u578B\u4E2D\u6CA1\u6709\u4E09\u89D2\u9762");return{vertices:n,size:s.getSize(a).toArray().map(i=>Math.max(1e-4,i))}}function lh(o,e,t,n,s,a=!1){let{g:i,wet:r,filters:l,layer:c,cells:u,ports:d,hydraulic:m}=e,{step:f,M:x,sx:v,sy:A}=i,P=[1,A,v],C=Math.min(...f),{count:R,seconds:E,seed:k,settling:D,lift:T,release:y,entry:g,returnId:h}=o,p=g&&t.find(G=>G.id===g);if(g&&!p)throw Error("\u8BF7\u9009\u62E9\u6709\u6548\u7684\u5165\u6EE4\u65AD\u9762");let b=new Set(p?.faces),_=new Uint16Array(x),M=[],I=[null],B=new Map;for(let G of e.loops)B.set(G.intake,I.length+1),I.push({...G,targets:[]});if(m.flowLh>0||m.mode==="reference")for(let{o:G,active:j}of d){if(G.type==="outlet")for(let[$]of j)_[$]=B.get(G.id)||1;if(G.type==="inlet"){let $=j.reduce((H,V)=>H[1]>V[1]?H:V)[0];G.id===h&&M.push($);for(let H of I)H?.returnId===G.id&&H.targets.push($)}}if(h&&m.flowLh>0&&!M.length)throw Error("\u56DE\u6C34\u53E3\u672A\u542F\u7528");let W=Cs(k),z=[];if(y==="point"){if(!r[lt(i,o.center)])throw Error("\u6295\u653E\u70B9\u4E0D\u5728\u6C34\u57DF\u5185")}else{for(let G of u){if(y==="bottom"&&r[G-A])continue;Xe(i,G).every(($,H)=>Math.abs($-o.center[H])<=o.size[H]/2)&&z.push(G)}if(!z.length)throw Error("\u6295\u653E\u8303\u56F4\u5185\u6CA1\u6709\u7B26\u5408\u6761\u4EF6\u7684\u6E7F\u7F51\u683C\u4E2D\u5FC3")}let L=a?121:0,O=new Float32Array(L*R*3),Y=new Uint8Array(L*R),te=new Uint8Array(L*R),se=new Map,ce=Object.fromEntries(l.map(({o:G})=>[G.id,0])),Q={fieldSeconds:s,seconds:E,count:R,seed:k,entered:0,captured:0,exited:0,returned:0,settled:0,moving:0,byMedia:ce,heatmap:[],...B.size?{virtualCaptured:0}:{}},oe=[0,0,0],S=[0,0,0],w=0,F=0;for(let G=0;G<R;G++){let J=function(){for(;X<L&&X*E/(L-1)<=V+1e-8;){let re=X++*R+G;O.set($,3*re),Y[re]=K}},le=function(re=V){q||(q=!0,Q.entered++,w+=re)},j=Cs(k+Math.imul(G+1,2654435761)>>>0),$=y==="point"?[...o.center]:Xe(i,z[Math.floor(W()*z.length)]);if(y!=="point")for(let re=0;re<3;re++)$[re]+=f[re]*(y==="bottom"&&re===1?-.499:W()-.5);let H=lt(i,$),V=0,q=!1,Z=!1,K=0,X=0,ee=-Math.log(1-j());for(;;){if(++F>18e6)throw Error("\u8FFD\u8E2A\u8D85\u8FC7\u5DE5\u4F5C\u91CF\u4E0A\u9650\uFF0C\u8BF7\u51CF\u5C11\u9897\u7C92\u6570\u91CF\u6216\u7F29\u77ED\u65F6\u957F");if(_[H]){p||le();let ae=I[_[H]-1],me=ae?.targets??M;if(ae?.capturePct&&j()*100<ae.capturePct){Q.captured++,Q.virtualCaptured++,K=2;break}if(!me.length){K=3,Q.exited++;break}if(X<L&&(te[X*R+G]=1),H=me[Math.floor(j()*me.length)],_[H])throw Error("\u56DE\u6C34\u53E3\u4E0E\u5438\u6C34\u533A\u57DF\u91CD\u53E0");let he=Xe(i,H);for(let be=0;be<3;be++)$[be]=he[be];Z||(Q.returned++,Z=!0)}for(let ae=0;ae<3;ae++){let me=H+ae*x,he=$[ae]/f[ae]%1;oe[ae]=n[me]+he*(n[me+P[ae]]-n[me])}oe[1]-=D;let re=!r[H-A]&&$[1]%f[1]<f[1]*.002;if(K=0,re&&oe[1]<=0){let ae=Math.hypot(oe[0],oe[2]);if(ae<=T){K=1;break}oe[0]*=.55,oe[2]*=.55,oe[1]=ae>2*T?.25*ae:0}if(V>=E-1e-9)break;J();let fe=Math.min(E-V,.18,.35*C/Math.max(.001,Math.abs(oe[0]),Math.abs(oe[1]),Math.abs(oe[2]))),Ae=H;for(let ae=0;ae<3;ae++){let me=$[ae],he=oe[ae]*fe,be=me+he,Me=Math.floor(me/f[ae]),Pe=Math.floor(be/f[ae])-Me;if(Pe){let ze=H+Pe*P[ae];if(r[ze]){if(p&&p.sign===Pe&&b.has(Math.max(H,ze)+x*ae)){let Ye=(Math.max(Me,Me+Pe)*f[ae]-me)/he;le(V+fe*Ye)}H=ze,$[ae]=be}else $[ae]=(Me+(Pe>0?.999999:1e-6))*f[ae]}else $[ae]=be;S[ae]=$[ae]-me}if(V+=fe,c){let ae=.5*Math.hypot(...S);if(ae>0)for(let me of[Ae,H]){if(!c[me])continue;let{o:he}=l[c[me]-1];if(ee+=ae*Math.log1p(-he.capturePct/100),he.capturePct>0&&ee<=0){K=2,Q.captured++,ce[he.id]++;break}}if(K===2)break}}K===1?(Q.settled++,se.set(H,(se.get(H)||0)+1)):K===0&&Q.moving++,V=E,J()}return Q.enteredPct=100*Q.entered/R,Q.capturePct=100*Q.captured/R,Q.firstEntryMeanS=Q.entered?w/Q.entered:null,Q.heatmap=[...se].map(([G,j])=>({center:Xe(i,G),count:j})).sort((G,j)=>j.count-G.count),{results:Q,paths:O,states:Y,frames:L,jumps:te}}function ch(o,{results:e,paths:t,states:n,frames:s,jumps:a}){return{scene:o,results:e,frames:s,order:"frame, particle, xyz (cm)",stateCodes:["moving","settled","captured","exited"],paths:Array.from(t),states:Array.from(n),jumps:Array.from(a)}}function uh({g:o,wet:e,cells:t,src:n},s){let{M:a,sx:i,sy:r,step:l}=o,c=[1,r,i],u=l.map(R=>1/R),d=new Map,m=null;function f(){d.clear(),m=null}function x(R,E="green",k=2*Math.max(...l)){if(!["green","red"].includes(E))throw Error("\u793A\u8E2A\u989C\u8272\u5E94\u4E3A green \u6216 red");if(!Array.isArray(R)||R.length!==3||!R.every(Number.isFinite))throw Error("\u8BF7\u6307\u5B9A\u6295\u653E\u4F4D\u7F6E [x,y,z]\uFF0C\u5355\u4F4D cm");if(!Number.isFinite(k)||k<=0||k>Math.max(o.l,o.level,o.w))throw Error("\u6295\u653E\u534A\u5F84\u8D85\u51FA\u8303\u56F4");let D=lt(o,R);if(!e[D])throw Error("\u8BF7\u5728\u6C34\u4E2D\u6295\u653E\uFF0C\u907F\u5F00\u5B9E\u4F53\u548C\u7A7A\u6C14");d.has(E)||d.set(E,{c:new Float64Array(a),added:0,removed:0,dry:0,drops:0});let T=d.get(E);m??=new Float64Array(a);let y=[D],g=new Uint8Array(a);g[D]=1,T.drops++;for(let h=0;h<y.length;h++){let p=y[h],b=Xe(o,p),_=Math.hypot(b[0]-R[0],b[1]-R[1],b[2]-R[2])/k;if(p!==D&&_>1)continue;let M=p===D?1:Math.exp(-3*_*_);T.c[p]+=M,T.added+=M;for(let I of[1,-1,i,-i,r,-r])e[p+I]&&!g[p+I]&&(g[p+I]=1,y.push(p+I))}}function v(){for(let R of d.values())for(let E=0;E<a;E++)e[E]||(R.dry+=R.c[E],R.c[E]=0)}function A(R){if(!d.size)return;let E=0;for(let T=0;T<t.length;T++){let y=t[T],g=Math.max(0,-n[y]);for(let h=0;h<3;h++){let p=y+a*h,b=c[h];g+=u[h]*(Math.max(0,s[p+b])-Math.min(0,s[p]))}E=Math.max(E,g)}let k=Math.max(1,Math.ceil(E*R/.56)),D=R/k;for(let T of d.values())for(let y=0;y<k;y++){let g=T.c,h=m;h.set(g);for(let p=0;p<t.length;p++){let b=t[p];if(n[b]<0){let _=-D*n[b]*g[b];T.removed+=_,h[b]-=_}for(let _=0;_<3;_++){let M=s[b+_*a],I=c[_],B=b-I;if(!M||!e[B])continue;let W=M>0?B:b,z=M>0?I:-I;if(!g[W])continue;let L=e[W-z]?g[W]-g[W-z]:0,O=g[W+z]-g[W],Y=L*O>0?Math.abs(L)<Math.abs(O)?L:O:0,te=D*u[_]*M,se=te*(g[W]+.5*(1-Math.abs(te))*Y);h[B]-=se,h[b]+=se}}T.c=h,m=g}}function P(){if(!d.size)return null;let R=new Uint8Array(a*2),E={};for(let[k,D]of d){let{added:T,removed:y,dry:g,drops:h,c:p}=D,b=k==="green"?0:1,_=0;for(let M=0;M<t.length;M++){let I=t[M];_+=p[I],R[2*I+b]=Math.min(255,Math.round(255*Math.sqrt(p[I])))}E[k]={drops:h,remaining:_/T,removed:y/T,dry:g/T}}return{pixels:R,stats:E}}function C(R){let E=lt(o,R);return e[E]?{green:d.get("green")?.c[E]??0,red:d.get("red")?.c[E]??0}:null}return{inject:x,advance:A,clear:f,remask:v,snapshot:P,sample:C}}function hh(o,e,t){let{g:n,cells:s,wet:a,filters:i,layer:r}=e,{M:l,sx:c,sy:u,step:d}=n,m=[1,u,c],f=o.tracking||ua(o.domain),{count:x,release:v,settling:A,lift:P}=f,C=new Float64Array(3*x),R=new Uint8Array(x),E=Cs(f.seed),k=s.filter(_=>(v!=="bottom"||!a[_-u])&&Xe(n,_).every((M,I)=>Math.abs(M-f.center[I])<=f.size[I]/2));if(v==="point"?!a[lt(n,f.center)]:!k.length)throw Error("\u521D\u59CB\u6C34\u57DF\u5185\u6CA1\u6709\u6709\u6548\u7684\u9897\u7C92\u6295\u653E\u70B9");for(let _=0;_<x;_++){let M=v==="point"?f.center:Xe(n,k[Math.floor(E()*k.length)]);if(v!=="point")for(let I=0;I<3;I++)M[I]+=d[I]*(v==="bottom"&&I===1?-.499:E()-.5);C.set(M,_*3)}let D=new Map,T=[0,0,0],y,g=0;function h(){for(let _=0;_<x;_++)if(R[_]<2){let M=C.subarray(3*_,3*_+3);for(;M[1]>0&&!a[lt(n,M)];)M[1]-=d[1];M[1]<=0&&(R[_]=3)}}function p(_){if(y!==e.ports){y=e.ports,D.clear();for(let{o:M,active:I}of y)if(M.type==="outlet"){let B=e.loops.find(z=>z.intake===M.id),W=B?y.filter(z=>z.o.id===B.returnId&&z.o.type==="inlet"):[];for(let[z]of I)D.set(z,{targets:W,capture:B?.capturePct??(M.id===o.objects.find(L=>L.type==="outlet"&&!L.disabled)?.id?o.water.capturePct:0)})}}for(let M=0;M<x;M++){if(R[M]>=2)continue;let I=C.subarray(3*M,3*M+3),B=lt(n,I),W=D.get(B);if(W){W.capture&&E()*100<W.capture?R[M]=2:W.targets.length?(I.set(Xe(n,W.targets[Math.floor(E()*W.targets.length)].active[0][0])),g++):R[M]=3;continue}for(let z=0;z<3;z++){let L=B+z*l;T[z]=t[L]+I[z]/d[z]%1*(t[L+m[z]]-t[L])}if(T[1]-=A,R[M]=0,!a[B-u]&&I[1]%d[1]<d[1]*.002&&T[1]<=0){let z=Math.hypot(T[0],T[2]);if(z<=P){R[M]=1;continue}T[0]*=.55,T[2]*=.55,T[1]=z>2*P?.25*z:0}for(let z=0;z<3;z++){let L=Math.sign(T[z]),O=Math.min(.96*d[z],Math.abs(T[z]*_))*L,Y=I[z]+O,te=Math.floor(I[z]/d[z]);if(Math.floor(Y/d[z])!==te){if(!a[B+L*m[z]]){I[z]=(te+(L>0?.999999:1e-6))*d[z];continue}B+=L*m[z]}I[z]=Y;let se=r?.[B];if(se&&O&&E()<1-(1-i[se-1].o.capturePct/100)**Math.abs(O)){R[M]=2;break}}}}function b(){let _=[0,0,0,0];for(let z of R)_[z]++;let[M,I,B,W]=_;return{paths:C,states:R,results:{count:x,moving:M,settled:I,captured:B,exited:W,returned:g}}}return{clip:h,move:p,snapshot:b}}var dh;function bg(o){let e=Dt(o),t=e.settings,n=Ln(e),s=$r(e,Xt(e)),a=Xt(e)?Yr(e,s):null,i=a?.update(0),r=!0,{g:l,wet:c,src:u,jets:d,cells:m,warnings:f,maxSpeed:x,volume:v,actual:A,filters:P,hydraulic:C}=s,{step:R,nx:E,ny:k,nz:D,M:T,sy:y}=l,g=Math.min(...R);dh??=new WebAssembly.Module(Uint8Array.from(atob("AGFzbQEAAAABRQtgAAF/YAF/AX9gAABgBH9/f38AYAJ/fwF/YAd8fHx8fHx/AXxgAAF8YAR8fHx8AGAHf39/fHx8fwF/YAF/AGADfHx8AAINAQNlbnYFYWJvcnQAAwMTEgEBBAEBAAIFAAIGBwAACAAJCgUDAQABBqcBHX8BQQALfwFBAAt/AUEAC38BQQALfwFBAAt8AUQAAAAAAAAAAAt8AUQAAAAAAAAAAAt8AUQAAAAAAAAAAAt/AUEAC38BQQALfwFBAAt/AUEAC38BQQALfwFBAAt/AUEAC38BQQALfwFBAAt/AUEAC38BQQALfwFBAAt/AUEAC38BQQALfwFBAAt/AUEAC38BQQALfwFBAAt/AUEAC38BQQALfwFBAAsHaAsEaW5pdAAPCXNvdXJjZVB0cgAJBmpldFB0cgAOBnJlbWFzawAKBXNldHVwAAYIbWVkaWFQdHIADQRzdGVwAAgEcmVhZAALB2ZhY2VQdHIAEAtjb2Fyc2VTZXR1cAARBm1lbW9yeQIACAEHDAEICtYuEjIBAX8gAEH///8/SwRAQaAIQdAIQTNBPBAAAAsgAEEDdCIAQQYQAyIBQQAgAPwLACABCzMBAX8gAEH/////AEsEQEGgCEHQCEEzQTwQAAALIABBAnQiAEEFEAMiAUEAIAD8CwAgAQvGAQEFfyAAQez///8DSwRAQZAJQdAJQdYAQR4QAAALIABBEGoiA0H8////A0sEQEGQCUHQCUEhQR0QAAALIwlBBGoiAiADQRNqQXBxQQRrIgNqIgQ/ACIFQRB0QQ9qQXBxIgZLBEAgBSAEIAZrQf//A2pBgIB8cUEQdiIGIAUgBkobQABBAEgEQCAGQABBAEgEQAALCwsjCSAEJAkgAzYCACACQQRrIgNBADYCBCADQQA2AgggAyABNgIMIAMgADYCECACQRBqCy4BAX8gAEH8////A0sEQEGgCEHQCEEzQTwQAAALIABBBBADIgFBACAA/AsAIAELMwEBfyAAQf////8ASwRAQaAIQdAIQTNBPBAAAAsgAEECdCIAQQcQAyIBQQAgAPwLACABC4cCAgF8An9BACQEA0AgASMCSARAIwogAWotAAAEQCMEIgJBAWokBCMLIAJBAnRqIAE2AgAjCiABQQFqai0AACMKIAFBAWtqLQAAakH/AXG4IwUiACAAoqMjCiMBIAFqai0AACMKIAEjAWtqLQAAakH/AXG4IwYiACAAoqOgIwojACABamotAAAjCiABIwBrai0AAGpB/wFxuCMHIgAgAKKjoCEAIwgEfyMDIAEjAW1GBUEACwRAIABEAAAAAAAAAEAjBiIAIACio6AhAAsjDyABQQN0akQAAAAAAADwPyAAo0QAAAAAAAAAACAARAAAAAAAAAAAZBs5AwALIAFBAWohAQwBCwsjFQttAEH8CSQJQQAQBCQKQQAQAiQLQQAQASQMQQAQASQNQQAQASQOQQAQASQPQQAQASQQQQAQASQRQQAQASQSQQAQASQTQQAQASQUQQAQBSQVQQAQASQWQQAQASQXQQAQAiQZQQAQASQaQQAQASQbC+gVAg58Dn9EAAAAAAAA8D8jBaMiDiAOoiELRAAAAAAAAPA/IwajIgwgDKIhCkQAAAAAAADwPyMHoyIPIA+iIQ0jGARAIAAgCyAKIA0QDAtEAAAAAAAA8D8gAER7FK5H4Xq0P6KhIREjCARAA0AgFiMBSARAIwMjAWwgFmoiFyMKai0AAARAIBZBA3QiFSMUaiMTIBVqKwMAIghEAAAAAACojkCiIxMgFkEBakEDdGorAwAgCKEjCiAXQQFqai0AALiiIxMgFkEBa0EDdGorAwAgCKEjCiAXQQFrai0AALiioCALoiMTIBYjAGpBA3RqKwMAIAihIwojACAXamotAAC4oiMTIBYjAGtBA3RqKwMAIAihIwogFyMAa2otAAC4oqAgDaKgRClcj8L1CFJAoqEgASADIAWioSAWIwBvtyMAQQFrt0QAAAAAAADgP6KhIwWiIgmiIAIgFiMAbbcjASMAbUEBa7dEAAAAAAAA4D+ioSMHoiIIoqAgBCAEokQAAAAAAADgP6IgCSAJoiAIIAiioCAFIAWgIAiioKKgoTkDACMCIBcjAWpqQQN0IhUjEmojESAVaisDACARojkDAAsgFkEBaiEWDAELCwsDQCAbIwRIBEAjCyAbQQJ0aigCACIiIwBvISAgIiMBbyMAbSEhQQAhGgNAIBpBA0gEQCAiIBoEfyMBIwAgGkEBRhsFQQELIhlrIhcjCmotAAAEQCAiIBojAmxqIRUgGgR8IxEgIkEDdGorAwAjESAiQQFqIhZBA3RqKwMAoCMRIBdBA3RqKwMAoCMRIBYgGWtBA3RqKwMAoEQAAAAAAADQP6IFIxEgFUEDdGorAwALIRMgFSEWIBpBAUYEfCMRIBZBA3RqKwMABSMRICIjAmoiGEEDdGorAwAjESAYIwFqIhdBA3RqKwMAoCMRIBggGWtBA3RqKwMAoCMRIBcgGWtBA3RqKwMAoEQAAAAAAADQP6ILmiAAoiAMokSuR+F6FK7vP6RErkfhehSu77+lIQIgGkECRgR8IxEgFUEDdGorAwAFIxEgIiMCQQF0aiIYQQN0aisDACMRIBgjAGoiF0EDdGorAwCgIxEgGCAZa0EDdGorAwCgIxEgFyAZa0EDdGorAwCgRAAAAAAAANA/ogsiFJogAKIgD6JErkfhehSu7z+kRK5H4XoUru+/pSEBIBOaIACiIA6iRK5H4XoUru8/pESuR+F6FK7vv6UiBUQAAAAAAAAAAGMEQCAWQQFrIRYgBUQAAAAAAADwP6AhBQsgAkQAAAAAAAAAAGMEQCAWIwFrIRYgAkQAAAAAAADwP6AhAgsgAUQAAAAAAAAAAGMEQCAWIwBrIRYgAUQAAAAAAADwP6AhAQsgESMRIBZBA3RqKwMAIgggBSMRIBZBAWpBA3RqKwMAIAihoqAiCSABIxEgFiMAaiIXQQN0aisDACIIIAUjESAXQQFqQQN0aisDACAIoaKgIAmhoqAiCCACIxEgFiMBaiIWQQN0aisDACICIAUjESAWQQFqQQN0aisDACACoaKgIgIgASMRIBYjAGoiFkEDdGorAwAiASAFIxEgFkEBakEDdGorAwAgAaGioCACoaKgIAihoqCiIQEgGkUEQCABIAAgA5ogIbcjASMAbUEBa7dEAAAAAAAA4D+ioaIjB6IgBCAEoCAUoqGioCEBCyAaQQJGBEAgASAAIAMgILcjAEEBa7dEAAAAAAAA4D+ioaIjBaIgBCAEoCAToqCioCEBCyMNICJBAnQiF0EDdGorAwAjDSAiIBlrQQJ0IhZBA3RqKwMAoEQAAAAAAADgP6IiAkQAAAAAAAAAAGQEQCABIw0gFyAaakEBakEDdGorAwAjDSAWIBpqQQFqQQN0aisDAKBEAAAAAAAA4D+iIAKjIAGhIAAgAqJEzczMzMzM7D+koqAhAQsgFUEDdCIVIxJqIxgEfCABIxcgFWorAwCiBSABCzkDAAsgGkEBaiEaDAELCyAbQQFqIRsMAQsLA0AgHiMESARAIwsgHkECdGooAgAiFkEDdCIVIxBqIwwgFWorAwAjEiAWQQFqQQN0aisDACMSIBVqKwMAoSAOoiMSIBYjAmoiFSMBakEDdGorAwAjEiAVQQN0aisDAKEgDKKgIxIgFiMCQQF0aiIVIwBqQQN0aisDACMSIBVBA3RqKwMAoSAPoqChIACjOQMAIwgEfyMDIBYjAW1GBUEACwRAIxAgFkEDdGoiFSAVKwMAIAogCqAjFCAWIwFvQQN0aisDAKKgOQMACyAeQQFqIR4MAQsLA0AgBiAcSgRAIxxBAUoEfyAcQQZvBUEBC0UEQCALIAogDRASC0EAIRkDQCAZIwRIBEAjCyMEIBlrQQFrIBkgHEEBcRtBAnRqKAIAIhhBA3QiFiMOaiIVIBUrAwAjDyAWaisDACMQIBZqKwMAAnwjGEUEQCALIw4gGEEBakEDdGorAwAjDiAYQQFrQQN0aisDAKCiIAojDiAYIwFqQQN0aisDACMOIBgjAWtBA3RqKwMAoKKgIA0jDiAYIwBqQQN0aisDACMOIBgjAGtBA3RqKwMAoKKgDAELIBgjAmoiFyMCaiEWIAsgGEEBakEDdCIVIw5qKwMAIxcgFWorAwCiIw4gGEEBa0EDdGorAwAjFyAYQQN0aisDAKKgoiAKIw4gGCMBakEDdGorAwAjFyAXIwFqQQN0aisDAKIjDiAYIwFrQQN0aisDACMXIBdBA3RqKwMAoqCioCANIw4gGCMAakEDdGorAwAjFyAWIwBqQQN0aisDAKIjDiAYIwBrQQN0aisDACMXIBZBA3RqKwMAoqCioAugoiMOIBhBA3RqKwMAoUSF61G4HoX7P6KgOQMAIBlBAWohGQwBCwsgHEEBaiEcDAELCwNAIB8jBEgEQCMLIB9BAnRqKAIAIhlBAWsiFyMKai0AAARAIw4hFiMOIRUgGUEDdCIGIxFqIxIgBmorAwAgACMYBHwjFyAGaisDAAVEAAAAAAAA8D8LoiAOoiAWIBlBA3RqKwMAIBUgF0EDdGorAwChoqE5AwALIBkjAWsiGCMKai0AAARAIw4hFyMOIRYgGSMCaiIVQQN0IgYjEWojEiAGaisDACAAIxgEfCMXIBVBA3RqKwMABUQAAAAAAADwPwuiIAyiIBcgGUEDdGorAwAgFiAYQQN0aisDAKGioTkDAAsgGSMAayIYIwpqLQAABEAjDiEXIw4hFiAZIwJBAXRqIhVBA3QiBiMRaiMSIAZqKwMAIAAjGAR8IxcgFUEDdGorAwAFRAAAAAAAAPA/C6IgD6IgFyAZQQN0aisDACAWIBhBA3RqKwMAoaKhOQMACyMIBH8jAyAZIwFtRgVBAAsEQCMBIBkjAmpqQQN0IgYjEWoiFiMSIAZqKwMAIAAgAKAgDKIgGSMBbyIGQQN0IhUjFGorAwAjDiAZQQN0aisDAKGioTkDACMTIAZBA3RqIgYgBisDACAAIBYrAwCioDkDACAQRAAAAAAAAPA/oCEQIAcjEyAVaisDAKAhBwsgEiMRIBlBA3RqKwMAmSMRIBkjAmpBA3RqKwMAmSMRIBkjAkEBdGpBA3RqKwMAmaWlpSESIB9BAWohHwwBCwsgEEQAAAAAAAAAAGRBACMIGwRAA0AgHSMBSARAIwogHSMDIwFsamotAAAEQCMTIB1BA3RqIgYgBisDACAHIBCjoTkDAAsgHUEBaiEdDAELCwsgEgsEACMMC9wBAQR/QQAkHANAIAAjAkgEQCMOIABBA3RqRAAAAAAAAAAAOQMAQQAhAQNAIAFBA0gEQCAAIAEjAmxqIQIgAQR/IwEjACABQQFGGwVBAQshAyMKIABqLQAABH8jCiAAIANrai0AAAVBAAtFBEAgAkEDdCIDIxFqRAAAAAAAAAAAOQMAIxIgA2pEAAAAAAAAAAA5AwAjFSAAQQNsIAFqQQJ0akMAAAAAOAIACyMYBEAjFyACQQN0akQAAAAAAAAAADkDAAsgAUEBaiEBDAELCyAAQQFqIQAMAQsLEAYaC/8CAgZ/AXwDQCACIwRIBEAjFSMLIAJBAnRqKAIAIgBBA2wiBUECdGogAEEDdCIEIxFqKwMAIxEgAEEBakEDdGorAwCgRAAAAAAAAOA/orY4AgAjFSAFQQFqQQJ0aiMRIAAjAmoiA0EDdGorAwAjESADIwFqQQN0aisDAKBEAAAAAAAA4D+itjgCACMVIAVBAmpBAnRqIxEgACMCQQF0aiIFQQN0aisDACMRIAUjAGpBA3RqKwMAoEQAAAAAAADgP6K2OAIAIAYjESAAQQFqQQN0aisDACAEIxFqKwMAoSMFoyMRIAMjAWpBA3RqKwMAIxEgA0EDdGorAwChIwajoCMRIAUjAGpBA3RqKwMAIxEgBUEDdGorAwChIwejoCMMIARqKwMAoSIGIAaioCEGIAJBAWohAgwBCwsDQCABIwFIBEAjFSMCQQNsIAFqQQJ0aiMTIAFBA3RqKwMAtjgCACABQQFqIQEMAQsLIwQEfCAGIwS3o58FRAAAAAAAAAAACwubBAIHfwF8A0AgBCMcTCMcQQFKcQRAIxogBEEDdGpEAAAAAAAAAAA5AwAgBEEBaiEEDAELCwNAIAUjBEgEQCMLIAVBAnRqKAIAIQlBACEEA0AgBEEDSARAIAkgBAR/IwEjACAEQQFGGwVBAQtrIggjCmotAAAEQCMXIAkgBCMCbGpBA3RqRAAAAAAAAPA/IABEAAAAAAAA4D+iIxYgCUEDdGorAwAjFiAIQQN0aisDAKCiRAAAAAAAAPA/oKMiCzkDACMcQQFKBH8jGSAJQQJ0aigCACMZIAhBAnRqKAIARwVBAAsEQCMaIxkgCUECdGooAgAiByMZIAhBAnRqKAIAIgogByAKSCIIG0EDdGojGiAHIAogCBtBA3RqKwMAIAsgAiADIARBAUYbIAEgBBuioDkDAAsLIARBAWohBAwBCwsgBUEBaiEFDAELCwNAIAYjBEgEQCMLIAZBAnRqKAIAIgQjAmoiBSMCaiEHIARBA3QiCCMPakQAAAAAAADwPyABIxcgCGorAwAjFyAEQQFqQQN0aisDAKCiIAIjFyAFQQN0aisDACMXIAUjAWpBA3RqKwMAoKKgIAMjFyAHQQN0aisDACMXIAcjAGpBA3RqKwMAoKKgIAIgAqBEAAAAAAAAAAAjCAR/IwMgBCMBbUYFQQALG6AiAKNEAAAAAAAAAAAgAEQAAAAAAAAAAGQbOQMAIAZBAWohBgwBCwsLFwBBASQYIwIQASQWIwJBA2wQASQXIxYLBAAjDQuNAQAgAEECaiQAIwAgAkECamwkASMBIAFBAmpsJAIgASQDIAMkBSAEJAYgBSQHIAZBAEckCCMCEAQkCiMCEAIkCyMCEAEkDCMCQQJ0EAEkDSMCEAEkDiMCEAEkDyMCEAEkECMCQQNsEAEkESMCQQNsEAEkEiMBEAEkEyMBEAEkFCMBIwJBA2xqEAUkFSMKCwQAIxEL2wMCBn8BfEEAJBwjCEEBIABBAEwgACMCTnIEf0EABSMKIABqLQAACxsEQA8LIwQQAiEFIwIQAiQZIAUgADYCACMZIABBAnRqQQE2AgBBASEAA0AgACACSgRAIAUgAkECdGooAgAhBEEAIQEDQCABQQZIBEAgBEEAIAFBAkgEf0EBBSMAIwEgAUEESBsLIgZrIAYgAUEBcRtqIgYjCmotAAAEfyMZIAZBAnRqKAIABUEBC0UEQCMZIAZBAnRqIxkgBEECdGooAgBBAWo2AgAgBSAAQQJ0aiAGNgIAIABBAWohAAsgAUEBaiEBDAELCyACQQFqIQIMAQsLIAAjBEcEQA8LIxkgBSAAQQFrQQJ0aigCAEECdGooAgAkHCMcQQFqEAEkGiMcQQFqEAEkGwNAIAMjBEgEQCMZIwsgA0ECdGooAgAiAUECdGooAgAhAkEAIQADQCAAQQNIBEAgAiMZIAAEfyMBIwAgAEEBRhsFQQELIAFqQQJ0aigCACIER0EAIAQbBEAjGiACIAQgAiAESBtBA3RqIgQrAwAhByAEIAdEAAAAAAAA8D8gAAR8IwYjByAAQQFGGwUjBQsiByAHoqOgOQMACyAAQQFqIQAMAQsLIANBAWohAwwBCwsL0QQCAnwIf0EBIQUDQCAFIxxMBEAjGyAFQQN0akQAAAAAAAAAADkDACAFQQFqIQUMAQsLA0AgBiMESARAIw4hCyMPIQUjGyMZIwsgBkECdGooAgAiCUECdGooAgBBA3RqIgggCCsDACMQIAlBA3RqKwMAAnwjGEUEQCAAIw4gCUEBakEDdGorAwAjDiAJQQFrQQN0aisDAKCiIAEjDiAJIwFqQQN0aisDACMOIAkjAWtBA3RqKwMAoKKgIAIjDiAJIwBqQQN0aisDACMOIAkjAGtBA3RqKwMAoKKgDAELIAkjAmoiCiMCaiEMIAAgCUEBakEDdCIIIw5qKwMAIxcgCGorAwCiIw4gCUEBa0EDdGorAwAjFyAJQQN0aisDAKKgoiABIw4gCSMBakEDdGorAwAjFyAKIwFqQQN0aisDAKIjDiAJIwFrQQN0aisDACMXIApBA3RqKwMAoqCioCACIw4gCSMAakEDdGorAwAjFyAMIwBqQQN0aisDAKIjDiAJIwBrQQN0aisDACMXIAxBA3RqKwMAoqCioAugIAsgCUEDdCIIaisDACAFIAhqKwMAo6GgOQMAIAZBAWohBgwBCwtBASEFA0AgBSMcTARAIAQgBUEDdCIGIxtqIggrAwCgIQQgCCADOQMAIAUjHEgEQCADIAQjGiAGaisDAKOhIQMLIAVBAWohBQwBCwsDQCAHIwRIBEAjDiMLIAdBAnRqKAIAIgVBA3RqIgYgBisDACMbIxkgBUECdGooAgBBA3RqKwMAoDkDACAHQQFqIQcMAQsLCwvZAQgAQYwICwEsAEGYCAsjAgAAABwAAABJAG4AdgBhAGwAaQBkACAAbABlAG4AZwB0AGgAQbwICwE8AEHICAstAgAAACYAAAB+AGwAaQBiAC8AcwB0AGEAdABpAGMAYQByAHIAYQB5AC4AdABzAEH8CAsBPABBiAkLLwIAAAAoAAAAQQBsAGwAbwBjAGEAdABpAG8AbgAgAHQAbwBvACAAbABhAHIAZwBlAEG8CQsBPABByAkLJQIAAAAeAAAAfgBsAGkAYgAvAHIAdAAvAHMAdAB1AGIALgB0AHM="),j=>j.charCodeAt(0)));let h=new WebAssembly.Instance(dh,{env:{abort(){throw Error("\u8BA1\u7B97\u4E2D\u65AD")}}}).exports,p=h.init(E,k,D,...R,n),b=h.memory.buffer;if(new Uint8Array(b,p,T).set(c),new Float64Array(b,h.sourcePtr(),T).set(u),new Float64Array(b,h.jetPtr(),4*T).set(d),P.length){let j=h.mediaPtr(),$=new Float64Array(h.memory.buffer,j,T);for(let{ids:H,rate:V}of P)for(let q of H)$[q]=V}let _=h.setup();if(t.coarse&&!a&&!n&&m.length>1){let j=m.reduce(($,H)=>u[$]<u[H]?$:H);h.coarseSetup(j)}let M=new Float32Array(h.memory.buffer,_,T*3+y),I=new Float64Array(h.memory.buffer,h.facePtr(),3*T),B=uh(s,I),W=a&&e.water.particles?hh(e,s,I):null,{planes:z,zones:L}=Uo(e,l,c,m,Xe),O=0,Y=0,te=0,se=e.objects.filter(j=>j.type==="probe"&&!j.disabled),ce=t.frequency*2*Math.PI,Q=.62/Math.sqrt(981/g+8*72.14/g**3),oe={g:l,wet:c,actual:A,volume:v,warnings:f,version:i?.version};function S(){i=a.update(O),new Float64Array(h.memory.buffer,h.sourcePtr(),T).set(u),new Float64Array(h.memory.buffer,h.jetPtr(),4*T).set(d),i.changed&&(new Uint8Array(h.memory.buffer,p,T).set(c),h.remask(),r=!0,oe.volume=s.volume,oe.version=i.version,{planes:z,zones:L}=Uo(e,l,c,m,Xe),B.remask(),W?.clip())}n&&e.domain.shape==="custom"&&f.push("\u8FD0\u52A8\u8FB9\u754C\u53EA\u4F5C\u7528\u4E8E\u8BA1\u7B97\u57DF\u9876\u90E8\u7684\u6DB2\u9762"),x>600&&f.push("\u5C04\u6D41\u901F\u5EA6\u8FC7\u9AD8\uFF0C\u5EFA\u8BAE\u589E\u5927\u53E3\u5F84\u6216\u51CF\u5C0F\u6D41\u91CF");function w(j=1/0){let $=Math.min(n?Q:.04,.56*g/Math.max(.001,te,s.maxSpeed)),H=i?Math.min(j,i.next-O):1/0,V=Number.isFinite(H)?H/Math.max(1,Math.ceil(H/$-1e-9)):Math.min($,j),q=O+.5*V,Z=q*ce,K=0,X=0,ee=0,J=0;if(t.motion==="timeline")[K,X,ee,J]=_u(t,q);else if(n&&t.motion!=="none"&&(q<t.duration||!t.duration)){let le=t.amplitude*ce**2;if(t.motion==="rotary"){let re=t.angle*Math.PI/180,fe=t.duration?Math.min(.5,t.duration/2):.5,Ae=t.duration?Math.min(q,t.duration-q):q,ae=Math.PI/fe,me=Ae<fe?.5-.5*Math.cos(ae*Ae):1,he=Ae<fe?.5*ae*Math.sin(ae*Ae)*(t.duration&&q>t.duration*.5?-1:1):0,be=Ae<fe?.5*ae*ae*Math.cos(ae*Ae):0;J=re*(he*Math.sin(Z)+me*ce*Math.cos(Z)),ee=re*((be-me*ce**2)*Math.sin(Z)+2*he*ce*Math.cos(Z))}else K=t.motion==="z"?0:le*Math.sin(Z),X=t.motion==="x"?0:le*(t.motion==="z"?Math.sin(Z):Math.cos(Z))}if(te=h.step(V,K,X,ee,J,t.radius,r?Math.min(500,Math.max(100,4*E)):n?18:12),!Number.isFinite(te)||te>5e3||V<1e-10)throw Error("\u8D85\u51FA\u7A33\u5B9A\u8BA1\u7B97\u8303\u56F4\uFF0C\u8BF7\u51CF\u5C0F\u6D41\u91CF\u6216\u8FD0\u52A8\u5F3A\u5EA6");return B.advance(V),W?.move(V),Y++,O+=V,r=!1,i&&O>=i.next-1e-8&&S(),V}function F(){let j=h.read(),$=0,H=0,V=-1,q=1/0,Z,K,X=0,ee=0;for(let he of m){let be=he*3,Me=Math.sqrt(M[be]**2+M[be+1]**2+M[be+2]**2);Me>V&&(V=Me,K=he),Me<q&&(q=Me,Z=he),$+=Me,Me<1&&H++}for(let he=0;he<y;he++)X=Math.min(X,M[T*3+he]),ee=Math.max(ee,M[T*3+he]);if(!Number.isFinite($)||ee>l.level*.45||X<-l.level*.45)throw Error("\u8D85\u8FC7\u5C0F\u5E45\u6DB2\u9762\u6A21\u578B\u7684\u9002\u7528\u8303\u56F4");let J=se.map(he=>{let be=lt(l,he.position);return{id:he.id,velocity:c[be]?Array.from(M.subarray(3*be,3*be+3)):null}}),le=he=>({position:Xe(l,he),velocity:Array.from(M.subarray(3*he,3*he+3)),speedCms:Math.hypot(...M.subarray(3*he,3*he+3))});m.length||(V=q=0,Z=K=0);let re={min:le(Z),max:le(K)},fe=L.map(({id:he,name:be,ids:Me})=>{let Pe=1/0,ze=0,Ye=0;for(let Be of Me){let Ve=Be*3,ct=Math.hypot(M[Ve],M[Ve+1],M[Ve+2]);Pe=Math.min(Pe,ct),ze=Math.max(ze,ct),Ye+=ct}return{id:he,name:be,count:Me.length,minCms:Me.length?Pe:null,maxCms:Me.length?ze:null,meanCms:Me.length?Ye/Me.length:null}}),Ae=z.map(({id:he,name:be,center:Me,faces:Pe,area:ze,sign:Ye})=>{let Be=0,Ve=0;for(let ct of Pe){let Cl=I[ct]*Ye;Be+=Cl,Ve+=Math.max(0,-Cl)}return{id:he,name:be,center:Me,meanNormalCms:Pe.length?Be/Pe.length:null,areaCm2:ze*Pe.length,netLh:Be*ze*3.6,reverseLh:Ve*ze*3.6}}),ae=P.map(({o:he,ids:be,axis:Me,rate:Pe})=>{a&&(be=be.filter(ct=>c[ct]));let ze=0;for(let ct of be)ze+=Me[0]*M[3*ct]+Me[1]*M[3*ct+1]+Me[2]*M[3*ct+2];let Ye=he.size["xyz".indexOf(he.axis)],Be=ze/(be.length||1),Ve=ze*R[0]*R[1]*R[2]/Ye*3.6;return{id:he.id,rate:Pe,normalCms:Be,flowLh:Ve,headCm:Pe*Math.abs(Be)*Ye/981}});s.externalMedia&&ae.push(...s.externalMedia);let me;if(a){let{depth:he,flow:be,spillL:Me}=a.at(O),{events:Pe,alerts:ze,tanks:Ye,links:Be}=a.model;me={time:O,depth:he,flow:be,spillL:Me,tanks:Ye.map(Ve=>Ve.id),links:Be.map(Ve=>Ve.id),events:Pe.filter(Ve=>Ve.time<=O+1e-8),alerts:ze.filter(Ve=>Ve.time<=O+1e-8),correctionLh:i.correctionLh,version:i.version,particles:W?.snapshot().results}}return{time:O,steps:Y,...me?{coupling:me}:{},extrema:re,hydraulic:C,media:ae,minCms:q,sections:Ae,regions:fe,volumeL:s.volume,grid:[E,k,D],fluidCells:m.length,maxCms:V,meanCms:$/(m.length||1),slowPct:100*H/(m.length||1),divRms:j,levelSpanMm:10*(ee-X),ports:A,probes:J,warnings:[...f,...ee+l.level>l.h?["\u9884\u6D4B\u6DB2\u9762\u8D85\u8FC7\u5BB9\u5668\u9876\u90E8\uFF0C\u672A\u6A21\u62DF\u6EA2\u6D41"]:[]]}}function G(j=e.tracking,$=!1){return lh(j,s,z,I,O,$)}return{link:a,particles:W,dye:B,get time(){return O},next:w,meta:oe,data:M,result:F,track:G}}function ph(o,e,t){let n=["x_cm,y_cm,z_cm,vx_cm_s,vy_cm_s,vz_cm_s,speed_cm_s"];for(let s=0;s<e.length;s++)if(e[s]){let a=t.subarray(3*s,3*s+3);n.push([...Xe(o,s),...a,Math.hypot(...a)].map(i=>i.toFixed(6)).join(","))}return n.join(`
`)}function fh(o,e,t=!1){if(!(Number.isFinite(e)&&e>=0&&e<=180))throw Error("\u4EFF\u771F\u65F6\u957F\u5E94\u4E3A 0 \u5230 180 \u79D2");let n=bg(o),s=0;for(;n.time<e-1e-9;)if(n.next(e-n.time),++s>8e4)throw Error("\u8D85\u51FA 80000 \u6B65\uFF0C\u8BF7\u964D\u4F4E\u7CBE\u5EA6\u6216\u7F29\u77ED\u65F6\u957F");let a=n.result();o.water&&e>0&&(a.water=n.link?.model??jt(o));let i=e>0&&o.tracking&&!n.particles?n.track(o.tracking,t):null;return i&&(a.tracking=i.results),{report:a,...n.meta,data:n.data,replay:t?i:null}}var Pl=Mg(Sg(import.meta.url)),la=Rl(Pl,"agent-scene.json"),Tg=o=>JSON.parse(Fs(o,"utf8")),Os=()=>vg(la)?Tg(la).scene||wi():wi();function El(o){if(o.action==="diagnose"){let{action:n,...s}=o;return Ls(s,Os()).report}if((o.design||o.description)&&(o.scene=Zr(o.design||Kr(o.description)),delete o.template),o.action==="schema")return{...qo,projectSchema:Qr,example:wi("channel")};let e=Go(o.scene||(o.template?null:Os()),o);if(o.outage!==void 0&&o.action!=="outage")throw Error("outage \u53C2\u6570\u4EC5\u7528\u4E8E outage \u547D\u4EE4\u6216 flow_outage");if(o.action==="outage"){if(o.seconds!=null)throw Error("\u505C\u7535\u8BD5\u7B97\u65F6\u957F\u8BF7\u586B\u5199 outage.seconds");return Hl(e,o.outage)}if(o.action==="levels")return jt(e);if(o.action==="get")return e;let t=fh(e,o.seconds??(o.action==="simulate"?3:0),o.action==="run"&&!!oa);if(o.action==="publish"){let n=la+"."+process.pid;qi(n,JSON.stringify({rev:Date.now(),scene:e})),wg(n,la)}return{scene:e,report:t.report,field:t}}var[Fe,Si,Qe,mh,oa]=process.argv.slice(2),qt=o=>console.log(JSON.stringify(o));if(Fe==="mcp"){let o={type:"object",additionalProperties:{type:"object"}},e={type:"object",additionalProperties:!1,description:'Read-only overrides. Use links and tanks keyed by ID, e.g. {"links":{"down":{"crest":37}}}. Units cm, cm\xB2, L/h and seconds.',properties:{seconds:{type:"number",minimum:.1,maximum:3600},stopAt:{type:"number",minimum:0},restartAt:{type:"number",minimum:0},holdSeconds:{type:"number",exclusiveMinimum:0},minFraction:{type:"number",exclusiveMinimum:0,maximum:1},tanks:o,links:o}},t=["schema","get","levels","outage","simulate","publish","diagnose"].map(n=>({name:"flow_"+n,description:{outage:"Check power failure, spills by phase, pump restart and sustained circulation. Use a project or template and optional outage overrides. No publishing.",levels:"Simulate water storage, power loss and siphon break without running CFD; time in water.seconds",diagnose:"Inspect a full project passed as scene. Returns issues and suggested changes without modifying or publishing.",schema:"Get modeling conventions and example",get:"Get current or build new project JSON",simulate:"Build and simulate a scene without changing the browser project",publish:"Explicitly publish a validated scene to this local workspace for preview"}[n],inputSchema:{type:"object",properties:{...n==="outage"?{outage:e}:{},design:{type:"object",description:"Aquarium design in cm: length, width, height, level, flow, diameter, inlet and outlet (left-high, left-low, right-high, right-low), probes, bare. Or preset rear (60x40x40) with depth, flow, level, gap, crest and angle. Or preset mytank (photo aquarium) with flow, elevation deg, skimmer %, holes, holeDiameter cm, span cm and drag /s. Or preset no3 with frequency, angle, duration, volumeMl."},template:{type:"string",enum:qo.templates},scene:{type:"object"},name:{type:"string"},domain:{type:"object"},settings:{type:"object"},water:Qr.properties.water,tracking:{type:"object",description:"Frozen-field particle experiment. Use template filtered or supply count, seconds, settling, lift, center, size, entry and returnId."},hydraulics:{type:"object",description:"Series pump curve [L/h,cm] pairs, staticHead and pipeHead in cm"},controls:{type:"array",items:{type:"object"}},values:{type:"object"},measurements:{type:"array",items:{type:"object"}},ui:{type:"object"},ops:{type:"array",items:{type:"object"}},...n==="outage"?{}:{seconds:{type:"number",minimum:0,maximum:180}}}}}));for await(let n of Ag({input:process.stdin})){let s;try{if(s=JSON.parse(n),s.id===void 0)continue;let a={};if(s.method==="initialize")a={protocolVersion:s.params.protocolVersion,capabilities:{tools:{}},serverInfo:{name:"flowlab",version:"1.0.0"}};else if(s.method==="tools/list")a={tools:t};else if(s.method==="tools/call"){if(!t.some(r=>r.name===s.params.name))throw Error("Unknown tool");let i=El({...s.params.arguments,action:s.params.name.slice(5)});a={content:[{type:"text",text:JSON.stringify(i.report||i)}]}}else if(s.method!=="ping"){qt({jsonrpc:"2.0",id:s.id,error:{code:-32601,message:"Method not found"}});continue}qt({jsonrpc:"2.0",id:s.id,result:a})}catch(a){qt({jsonrpc:"2.0",id:s?.id??null,result:{isError:!0,content:[{type:"text",text:a.message}]}})}}}else try{if(Fe==="schema"||!Fe)qt(Si==="--json"?Qr:El({action:"schema"}));else if(Fe==="diagnose"||Fe==="repair"){let o=Fs(Si==="-"?0:Si,"utf8"),{report:e,candidate:t,alternative:n}=Ls(o,Os());if(Fe==="repair"&&t){if(!Qe||Qe.startsWith("--"))throw Error("\u8BF7\u6307\u5B9A\u65B0\u7684\u9879\u76EE JSON \u8F93\u51FA\u8DEF\u5F84");if(process.argv[5]&&process.argv[5]!=="--omit-profile")throw Error("\u65E0\u6CD5\u8BC6\u522B\u7684\u4FEE\u590D\u9009\u9879");process.argv[5]==="--omit-profile"&&n&&(delete t.ui.profile,e.profileOmitted=!0);let s=Ls(t);if(s.report.status!=="ok")throw Error("\u4FEE\u590D\u540E\u672A\u901A\u8FC7\u590D\u67E5\uFF0C\u5DF2\u505C\u6B62\u5199\u5165");qi(Qe,JSON.stringify(t,null,2)+`
`,{flag:"wx"}),e.saved=Qe,e.rechecked=s.report.status}else e.status!=="ok"&&(process.exitCode=e.status==="review"?2:1);qt(e)}else if(Fe==="template")qt(wi(Si));else if(Fe==="get")qt(Os());else if(Fe==="mesh"){let o=Fs(Si),e=Si.toLowerCase().split(".").pop(),{vertices:t,size:n}=await oh(o.buffer.slice(o.byteOffset,o.byteOffset+o.byteLength),e),s=Number(mh??1);if(!(s>0))throw Error("Positive unit scale required");let a=n.map(l=>l*s),i={id:"body",type:"mesh",vertices:t,size:a,position:a.map(l=>l/2),role:"water"},r=Go(null,{template:"blank",domain:{shape:"custom",size:a,level:a[1]},ops:[{op:"add",object:i}]});qi(Qe,JSON.stringify(r)),qt({size:a,faces:t.length/9})}else{if(!["build","validate","levels","outage","run","publish","page"].includes(Fe))throw Error("Commands: template, mesh, schema, diagnose, repair, page, build, levels, outage, run, validate, publish, get, mcp");let o=Fs(Si==="-"?0:Si,"utf8");if(Fe==="validate"){let{report:s}=Ls(o,Os());if(s.status!=="ok")throw process.exitCode=s.status==="review"?2:1,Error(JSON.stringify(s))}let e=$o(o),t=e.version||e.domain&&e.objects?{scene:e,outage:e.outage}:e,n=El({...t,action:Fe,seconds:Fe==="run"?Number(mh??e.seconds??3):Fe==="outage"?t.seconds:0});if(Fe==="levels"||Fe==="outage")qt(n);else if(Fe==="page"){if(!Qe||Tl(Qe)===Rl(Pl,"index.html"))throw Error("\u8BF7\u9009\u62E9\u65B0\u7684 HTML \u6587\u4EF6\u540D");let s=Fs(Rl(Pl,"index.html"),"utf8"),a=JSON.stringify(n.scene).replaceAll("<","\\u003c");qi(Qe,s.replace("<body>",()=>'<body><script type="application/json" id="embedded">'+a+"</script>"))}if(Fe==="build"&&Qe&&qi(Qe,JSON.stringify(n.scene,null,2)),Fe==="run"&&oa){if(!n.field.replay)throw Error("\u5BFC\u51FA\u9897\u7C92\u8F68\u8FF9\u9700\u8981 tracking \u8BBE\u7F6E\u4E0E\u6B63\u7684\u6C34\u6D41\u4EFF\u771F\u65F6\u957F");if(Qe&&Tl(oa)===Tl(Qe))throw Error("\u8BF7\u5206\u5F00\u4FDD\u5B58\u6D41\u573A CSV \u4E0E\u8F68\u8FF9 JSON");qi(oa,JSON.stringify(ch(n.scene,n.field.replay)),{flag:"wx"})}Fe==="run"&&Qe&&Qe!=="-"&&qi(Qe,ph(n.field.g,n.field.wet,n.field.data)),Fe!=="levels"&&Fe!=="outage"&&qt(Fe==="build"&&!Qe?n.scene:n.report)}}catch(o){console.error(o.message),process.exitCode??=1}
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