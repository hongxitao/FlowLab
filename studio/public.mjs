import {readFileSync} from 'node:fs'
import {zipSync,strToU8} from 'fflate'
import {geometryGuide,plantGuide,slotNote} from './guide.js'

const read=file=>readFileSync(new URL(file,import.meta.url),'utf8')
const escape=text=>text.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const blocks=[
 `给 AI 的建模规则
根据用户描述或照片生成可导入 FlowLab 的完整项目 JSON。询问缺失的缸长、前后宽、缸高、水深、吸口位置、回水位置和方向、实流量。照片缺比例尺先确认尺寸，保留已有信息。示例仅供参考，先说明假设再交付模型。`,
 geometryGuide,
 `坐标与单位
长度 cm，时间 s，流量 L/h，角度用度。左后下角为原点，X 向右、Y 向上、Z 向前。domain.size 按 [长,高,前后宽] 排列，60×30×35 的缸写 [60,35,30]。level 是离缸底的水深，不能超过缸高。实体 position 为中心，size 为全尺寸。`,
 `水口与方向
从缸内看，过滤器向缸内喷水用 inlet，从缸内吸水用 outlet。单回路循环两边 flow 总量相同。diameter 是直径，水口中心应浸在水里且避开实体。铭牌流量和带负载实流量要区分。
喷口 rotation=[0,水平角,仰角]。向右 0，向左 180，向前 -90，向后 90。向下时仰角为负。沿 X 排列向前喷的雨淋管可在 inlet 加 "spray":{"holes":12,"length":12.4}，diameter 填单孔直径，flow 填整管总流量。喷孔阵列只适用于 inlet。`,
 `造景和交付
rock 表示石头，box 表示长方体，probe 表示测点。每个 id 唯一，使用英文字母、数字、短横线或下划线。测点放在水里、实体外。
${plantGuide}
无特殊需求时省略 ui、water 和 controls。复杂水路先核对完整规范。最终提供单个标准 JSON 对象或 .json 文件，使用英文双引号，无注释、尾逗号、Markdown 围栏或省略号。收到诊断后按字段路径修复，保留其余参数。没有试算时，不声称验证过流速、清污率或安全性。`
]
const examples=[
 ['slot-intake.json','slot-intake.json','长条吸水口 · 80 缸',slotNote],
 ['guide-tank.json','example.json','单回水 · 60 缸','按实际尺寸和方向调整水口与石头位置。']
]

export function publicZip(index,schema,license,notice){
 const files={'index.html':index,'project.schema.json':schema,'license.txt':license,'notice.txt':notice,
   'robots.txt':'User-agent: *\nAllow: /\n'}
 const text=['# FlowLab · 水族水流模拟器',...blocks]
 let html=blocks.map(block=>{
   const [title,...lines]=block.split('\n')
   return '<h2>'+escape(title)+'</h2>'+lines.map(line=>'<p>'+escape(line)+'</p>').join('\n')
 }).join('\n')
 for(const [src,name,title,note] of examples){
   const sample=read('examples/'+src).trim()
   files[name]=sample+'\n'
   text.push(title+' · /'+name,note,sample)
   const id=name.split('.')[0]
   html+=`<h2>${title}</h2><p>${note}</p>
<div class="row"><a href="/${name}" download>下载示例 JSON</a><button data-id="${id}">复制 JSON</button></div>
<pre id="${id}">${escape(sample)}</pre>\n`
 }
 files['llms.txt']=text.join('\n\n')+'\n\n完整规范 /project.schema.json\n工作台 /\n'
 files['ai/index.html']=read('guide.html').replace('<!--guide-->',()=>html)
 // Only these static files go to the public Worker. Never include local agent state.
 return zipSync(Object.fromEntries(Object.entries(files).map(([name,data])=>[name,strToU8(data)])),
   {level:6,mtime:new Date(2020,0,1)})
}
