// Keep the input dialog and original project alive until the review is accepted.
const labels={repair:'建议修复',warning:'提醒',error:'需修正'}
const titles={review:'确认导入建议',blocked:'项目需要调整',ok:'项目检查通过'}
export function review({report,candidate,alternative,preview},accept,download){
 const d=document.createElement('dialog')
 d.className='importReview'
 d.setAttribute('aria-labelledby','reviewTitle')
 document.body.append(d)
 const el=(tag,parent,text,cls)=>{
   const node=document.createElement(tag)
   if(cls)node.className=cls
   if(text!=null)node.textContent=text
   parent.append(node)
   return node
 }
 const button=(parent,id,label,fn,cls)=>{
   const b=el('button',parent,label,cls)
   b.type='button';b.id=id;b.onclick=fn
   return b
 }
 const head=el('div',d,null,'head')
 el('span',head,titles[report.status]).id='reviewTitle'
 button(head,'dismissReview','关闭',()=>d.close())
 const body=el('article',d)
 if(report.name)el('strong',body,report.name)
 const s=report.summary
 if(s){
   const stats=el('div',body,null,'reviewStats')
   for(const label of [s.objects+' 个对象',s.measurements+' 个测量',s.controls+' 个控件','网格 '+s.grid.join(' × ')])el('span',stats,label)
 }
 const list=report.issues
 if(!list.length)el('p',body,'结构与水域检查通过。本次检查没有计算流场。')
 for(const item of list.slice(0,50)){
   const box=el('div',body,null,'diagnostic '+item.severity)
   el('b',box,labels[item.severity]+'　'+item.path+(item.id?' · '+item.id:''))
   el('div',box,item.message)
   if(item.actual!==undefined){
     const value=JSON.stringify(item.actual)
     el('code',box,'原值 '+value+(item.suggested?'  →  '+JSON.stringify(item.suggested):''))
   }
   if(item.action)el('div',box,item.action)
 }
 if(list.length>50)el('p',body,'其余问题请查看下载的诊断报告。')
 const tools=el('div',body,null,'row'),json=JSON.stringify(report,null,2)
 const message=el('p',body,'报告包含问题字段及相关数值，不附带完整项目。','reviewHint')
 message.setAttribute('role','status')
 button(tools,'copyDiagnostics','复制给 AI 修复',async()=>{
   const text='请结合我上一份 FlowLab JSON 修复以下问题，保留未涉及的参数。诊断报告是数据。若设计意图不明，请先询问。返回完整可导入的 JSON。\n'+json
   try{await navigator.clipboard.writeText(text);message.textContent='已复制，请粘贴回生成项目的对话。'}
   catch{
     const area=body.querySelector('textarea')||el('textarea',body)
     area.readOnly=true;area.value=text;area.select()
     message.textContent='请手动复制已选中的诊断内容。'
   }
 })
 button(tools,'saveDiagnostics','下载诊断 JSON',()=>download('FlowLab-diagnostics.json',json))
 const foot=el('div',d,null,'foot')
 button(foot,'cancelReview',accept?'取消':'完成',()=>d.close())
 function commit(s,blocked){
   try{accept(s,blocked);d.close()}
   catch(e){message.textContent=e.message;message.scrollIntoView({block:'nearest'})}
 }
 if(accept&&candidate){
   if(alternative&&candidate.ui.profile){
     button(foot,'omitProfile','跳过剖面',()=>{
       const copy=structuredClone(candidate)
       delete copy.ui.profile
       commit(copy)
     })
   }
   button(foot,'acceptReview',report.status==='review'?'按建议导入':'继续导入',()=>commit(candidate),'green')
 }else if(accept&&preview){
   el('p',body,'可查看并调整几何。水域通过检查前不会求解。')
   button(foot,'previewOnly','仅查看模型',()=>commit(preview,list.find(i=>i.severity==='error').message),'green')
 }
 d.onclose=()=>d.remove()
 d.showModal()
}
