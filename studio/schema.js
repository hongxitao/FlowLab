// Full project interchange format. Commands are expanded to projects before validation.
const number={type:'number'},text={type:'string'},bool={type:'boolean'}
const range=(minimum,maximum,type='number')=>({type,minimum,maximum})
const positive={type:'number',exclusiveMinimum:0}
const list=(items,minItems,maxItems=minItems)=>({type:'array',items,minItems,maxItems})
const obj=(properties,required=[])=>({type:'object',properties,required})
const ref=name=>({$ref:'#/$defs/'+name})
const id={type:'string',pattern:'^[a-zA-Z0-9_.-]{1,64}$'}
const vec=list(number,3),size=list(positive,3)
const when=(type,...required)=>({if:{properties:{type:{const:type}},required:['type']},then:{required}})
const target=obj({
 scope:{enum:['object','domain','settings','measurement','link']},id,
 field:{type:'string',pattern:'^(area|limitArea|crest|cutoff|cd|sill|flow|diameter|drag|resistance|clogging|capturePct|skimmer|inner|width|height|resolution|level|frequency|angle|amplitude|radius|duration|nozzle\\.(width|height|spread|angle)|spray\\.(holes|length|bodyRadius)|(center|position|rotation|size)\\.[012]|keyframes\\.[0-9]+\\.(time|ax|az|omega|alpha))$'},
 scale:{type:'number',not:{const:0}},offset:number
},['field'])
const enabled={name:text,disabled:bool,hidden:bool,id}
const geometry=obj({...enabled,
 type:{enum:['media','inlet','outlet','pump','box','cylinder','cone','sphere','rock','plant','polygon','pipe','mesh','probe']},
 role:{enum:['solid','void','water','reference']},position:vec,size:list(range(.0001,1e5),3),rotation:vec,
 networkOnly:bool,material:{enum:['floss','sponge','rings','custom']},axis:{enum:['x','y','z']},resistance:range(0,500),clogging:range(0,100),capturePct:range(0,100),
 flow:range(0,1e8),diameter:range(.0001,1e4),inner:range(.01,.99),
 color:{type:'string',pattern:'^#[0-9a-fA-F]{6}$'},opacity:range(0,1),drag:range(0,100),skimmer:range(0,100),
 nozzleMesh:obj({width:range(.01,1000),height:range(.01,1000),vertices:list(number,9,2700000)},['width','height','vertices']),
 nozzle:{oneOf:[
   obj({refine:{enum:[1,2,4,8]},kind:{const:'duckbill'},width:range(.01,1000),height:range(.01,1000),spread:range(0,140)},['kind','width','height','spread']),
   obj({refine:{enum:[1,2,4,8]},kind:{const:'diffuser'},spread:range(0,140)},['kind','spread']),
   obj({refine:{enum:[1,2,4,8]},kind:{const:'swirl'},angle:range(-70,70)},['kind','angle'])
 ]},
 spray:obj({holes:range(2,60,'integer'),length:range(.1,10000),bodyRadius:range(.01,1000)},['holes','length']),
 points:list(list(number,2),3,999),vertices:list(number,9,2700000)
},['type'])
geometry.allOf=[when('mesh','vertices'),when('polygon','points'),
 {if:{required:['nozzle']},then:{properties:{type:{enum:['inlet','pump']}},not:{required:['spray']}}},
 {if:{required:['spray']},then:{properties:{type:{const:'inlet'}}}},
 {if:{required:['skimmer']},then:{properties:{type:{const:'outlet'}}}}]
const measure=obj({...enabled,type:{enum:['flowSection','speedRegion']},center:vec,
 normal:{enum:[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]]},width:positive,height:positive,size,track:id
},['type','center'])
measure.allOf=[when('flowSection','normal','width','height'),when('speedRegion','size')]
const settings=obj({
 surface:{enum:['auto','fixed','wave']},resolution:range(16,90),motion:{enum:['none','rotary','x','z','orbit','timeline']},
 frequency:range(0,20),angle:range(0,90),radius:range(0,200),amplitude:range(0,200),duration:range(0,600),
 coarse:bool,loop:bool,keyframes:list(obj({time:{type:'number',minimum:0},ax:number,az:number,omega:number,alpha:number},['time']),2,5000)
})
settings.allOf=[{if:{required:['motion'],properties:{motion:{const:'timeline'}}},then:{required:['keyframes']}}]
const profile=obj({name:text,note:text,
 z:{...list(number,2),description:'仅两个端点 [起点,终点]，沿 Z 轴从后向前取平均，单位 cm。起点小于终点，区间须与水域相交。'},
 labels:{type:'array',items:obj({x:number,y:number,text},['x','text'])}
},['z'])
export const projectSchema={
 $schema:'https://json-schema.org/draft/2020-12/schema',
 $id:'urn:flowlab:project:1',title:'FlowLab 项目 v1',
 description:'完整项目，厘米、秒、度、L/h。原点在左后下，X 向右、Y 向上、Z 向前。位置是中心，尺寸为长、高、宽。引用、连通性和几何约束另用 diagnose 检查。',
 ...obj({version:{const:1},name:text,
   domain:obj({shape:{enum:['box','cylinder','custom']},size:list(range(.01,1e5),3),level:range(.001,1e5)},['shape','size','level']),
   water:obj({
     coupled:bool,particles:bool,preset:{enum:['hob','tray','sidebox','rearbox','loop','ports','rear','sump','siphon','backpack','custom']},seconds:range(.1,3600),warnCm:range(0,1000),stopAt:range(0,3600),restartAt:range(0,3600),
     area:positive,flow:range(0,1e7),capturePct:range(0,100),cutoff:number,base:number,sumpArea:positive,sumpHeight:positive,sumpLevel:number,
     uDiameter:positive,boxArea:positive,retention:number,mouth:number,diameter:positive,width:positive,crest:number,primed:bool,breakLevel:number,returnDiameter:range(0,500),
     tanks:list(obj({id,name:text,rect:list(number,4),round:bool,schematic:bool,area:positive,height:positive,base:number,level:number},['id','area','height','level']),1,32),
     links:list(obj({id,type:{enum:['fill','drain','loop','pump','opening','weir','siphon','backflow']},from:id,to:id,intake:id,returnId:id,reverseId:id,path:list(vec,2,64),diameter:positive,length:number,lossK:number,friction:number,
       flow:number,cutoff:number,cd:number,area:positive,sill:number,height:positive,width:positive,crest:number,limitArea:positive,wetBoth:bool,
       capturePct:number,primed:bool,media:list(id,0,32)},['id','type']),0,80)
   },['preset']),
   hydraulics:obj({curve:list(list(range(0,1e6),2),2,32),staticHead:range(0,1e5),pipeHead:range(0,1e5)},['curve']),
   tracking:obj({count:range(1,3000,'integer'),seconds:range(.1,300),seed:range(0,2147483647,'integer'),release:{enum:['volume','point','bottom']},center:vec,size,settling:range(0,50),lift:range(0,100),entry:text,returnId:text}),
   objects:list(ref('geometry'),0,350),settings:ref('settings'),measurements:list(ref('measure'),0,100),
   controls:list(ref('control'),0,80),values:{type:'object',additionalProperties:number},
   ui:obj({title:text,hint:text,display:{enum:['lines','particles','slice','vectors','off']},
     plane:obj({axis:{enum:['x','y','z','free','average']},at:range(0,100),yaw:range(-180,180),tilt:range(-90,90),heat:{enum:['speed','slow','none']},density:range(6,45,'integer'),length:range(.5,1.6)}),locate:{enum:['min','max']},
     seconds:{...positive,maximum:180},camera:vec,profile:ref('profile'),storage:text,referenceFlow:id})
 },['domain','objects']),
 $defs:{geometry,settings,measure,profile,
   control:obj({id,label:text,unit:text,min:number,max:number,targets:list(target,1,350)},['id','targets'])}
}
