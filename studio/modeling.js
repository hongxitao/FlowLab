// Explicit local presets. Only numeric fields and predefined choices reach layout().
const positions={'left-high':'左上','left-low':'左下','right-high':'右上','right-low':'右下'}
const flow=['flow','循环流量','L/h',600,0,20000]
const presets={
 tank:{label:'造景缸',fields:[
   ['length','长','cm',90],['width','宽','cm',45],['height','高','cm',45],
   ['level','水位','cm',39],['flow','循环流量','L/h',1200,0],['diameter','水口直径','cm',3],
   ['inlet','进水位置',positions,'left-high'],['outlet','出水位置',positions,'right-low'],['probes','新增测点','个',3,0,30,1]
 ]},
 bare:{label:'裸缸'},
 rear:{label:'三仓背滤缸 · 60 × 40 × 40 cm',fields:[
   ['depth','背滤净深','cm',15,10,22],['level','水位','cm',36,15,40],flow,
   ['gap','底缝','cm',4,1,12],['crest','上翻板高','cm',32],['angle','回水仰角','°',-12,-90,90]
 ]},
 filtered:{label:'三仓背滤 · 滤材与鱼便',fields:[
   flow,['clogging','物理棉堵塞','%',0,0,100],['settling','静水沉速','cm/s',.35,0,50]
 ]},
 mytank:{label:'雨淋管草缸 · 60 × 30 × 35 cm',fields:[
   ['flow','过滤流量','L/h',450,0,20000],['elevation','回水仰角','°',22,-90,90],['skimmer','表吸占比','%',15,0,100],
   ['holes','喷孔数量','孔',12,2,60,1],['holeDiameter','单孔直径','cm',0.3],['span','首末孔距','cm',12.4,0.1,48]
 ]},
 no3:{label:'NO₃ 反应管 · 偏心往复',fields:[
   ['volumeMl','液体体积','mL',6],['angle','单侧摆幅','°',7,0,90],['frequency','频率','Hz',2,0,20],
   ['duration','摇匀时间','s',5,0,600],['radius','旋转半径','cm',5.5,0,200]
 ]}
}
presets.bare.fields=presets.tank.fields

function options(entries,selected){
 return Object.entries(entries).map(([key,label])=>'<option value="'+key+'"'+(key===selected?' selected':'')+'>'+label+'</option>').join('')
}
function field([key,label,unit,value,min=.01,max,step='any']){
 const select=typeof unit==='object'
 const control=select?'<select name="'+key+'">'+options(unit,value)+'</select>':
  '<input type="number" required name="'+key+'" value="'+value+'" min="'+min+'" step="'+step+'"'+(max==null?'':' max="'+max+'"')+'>'
 return '<label>'+label+(select?'':' <small>'+unit+'</small>')+control+'</label>'
}
export function modelingPanel(online,hasMesh,hosted=false){
 return `<div id="modeling">
 <div class="modelModes" role="group" aria-label="建模方式">
 <button type="button" id="localMode">本地模板</button>
 <button type="button" id="externalMode">外部 Agent</button>
 <button type="button" id="jsonMode">项目 JSON</button>
 </div>
 <fieldset id="localPanel">
 <p>选择模板，填写参数即可新建项目。网页没有内置 AI。</p>
 <label>选择模板<select id="preset">${options(Object.fromEntries(Object.entries(presets).map(([id,p])=>[id,p.label])))}</select></label>
 <div id="presetFields"></div>
 <div class="modelNote">新项目将替换当前视图。需要保留手动修改时，请先保存或导出。</div>
 </fieldset>
 <fieldset id="externalPanel">
 <p>在你自己的 AI 对话里描述需求。FlowLab 不会自动发送项目或调用模型。</p>
 <h4>用聊天工具建模</h4>
 ${hosted?'<p>新建鱼缸可分享 <a href="/ai/" target="_blank" rel="noopener">AI 建模指南和长条吸口示例</a>。若需修改当前项目或 AI 无法联网，请复制下方说明。</p>':''}
 <ol><li>复制说明，粘贴到 ChatGPT 等工具，补充你的设计要求。</li>
 <li>把返回的内容粘到「项目 JSON」或用顶部「导入」打开项目文件。</li></ol>
 <div class="modelNote">说明包含当前项目、字段规范和示例，分享前请检查内容。${hasMesh?'导入的网格已省略顶点，请另附完整项目文件。':''}</div>
 <div class="row"><button type="button" id="copyPrompt">复制建模说明</button><button type="button" id="brief">下载说明 .txt</button><button type="button" id="sceneFile">导出项目</button></div>
 <h4>让 Agent 自行验证</h4>
 <p>把工具包交给能运行 Node.js 22+ 的 Agent。包内含当前项目及完整网格、校验器、求解器、规范和示例。请先检查内容再分享。</p>
 <div class="row"><button type="button" id="agentKit">下载 AI 建模包</button><button type="button" id="schemaFile">下载 JSON Schema</button></div>
 <h4>用本机 Codex 联动</h4>
 <p>在 VS Code 打开完整工程，用 Node.js 22+ 运行 <code>npm start</code>。在 Codex 里发送建模任务，发布后本机网页会自动接收模型。</p>
 <div class="row"><button type="button" id="codexTask">复制 Codex 任务</button>${online?'<button type="button" id="sync">读取已发布项目</button>':''}</div>
 <p>${online?'仅接收同目录发布的模型，浏览器里的手动修改请先导出。':hosted?'公开站不接收本机发布。请在运行服务的电脑上打开本机地址。':'当前为离线文件。联动请打开本机服务地址 http://127.0.0.1:3000/ 。'}</p>
 <details><summary>命令行与 MCP</summary><p>发布项目用 <code>node dist/agent.mjs publish 文件名.json</code>。MCP 客户端通过标准输入输出启动 <code>node dist/agent.mjs mcp</code>，调用 <code>flow_publish</code>。</p></details>
 </fieldset>
 <fieldset id="jsonPanel">
 <p>接受完整项目或局部修改指令。自然语言需求请发给外部 Agent。</p>
 <div class="row"><button type="button" id="sourceEdit">编辑当前项目</button><button type="button" id="copyScene">复制当前项目</button><button type="button" id="example">JSON 示例</button></div>
 <div class="row"><button type="button" id="diagnoseScene">检查当前项目</button><button type="button" id="lastDiagnostics">上次导入报告</button></div>
 <textarea spellcheck="false" id="payload" aria-label="项目 JSON" placeholder="粘贴项目 JSON 或修改指令"></textarea>
 </fieldset>
 <div id="modelStatus" role="status"></div>
 <textarea id="manualCopy" aria-label="待复制内容" readonly hidden></textarea>
 </div>`
}
const $=id=>document.getElementById(id)
export function setupModeling(){
 const modes={local:'从模板新建',external:'',json:'应用 JSON'}
 let mode
 function switchTo(id){
   mode=id
   for(const key in modes){
     $(key+'Mode').setAttribute('aria-pressed',String(key===id))
     $(key+'Panel').hidden=$(key+'Panel').disabled=key!==id
   }
   $('confirm').hidden=!modes[id]
   $('confirm').textContent=modes[id]
   $('cancel').textContent=modes[id]?'取消':'关闭'
   $('modelStatus').textContent=$('err').textContent=''
   $('manualCopy').hidden=true
   $('dialogBody').scrollTop=0
 }
 for(const id in modes)$(id+'Mode').onclick=()=>switchTo(id)
 $('preset').onchange=()=>{
   $('err').textContent=''
   $('presetFields').innerHTML=presets[$('preset').value].fields.map(field).join('')
 }
 $('preset').onchange()
 switchTo('local')
 return ()=>mode
}

export function readPreset(){
 const id=$('preset').value
 const d=id==='bare'?{preset:'tank',bare:true,name:'裸缸'}:{preset:id}
 for(const el of $('presetFields').querySelectorAll('input,select')){
   d[el.name]=el.type==='number'?el.valueAsNumber:el.value
 }
 if(d.inlet&&d.inlet===d.outlet)throw Error('请为进水和出水选择不同的位置')
 return d
}
