const {chromium}=require('playwright'),assert=require('assert/strict'),fs=require('fs')
;(async()=>{
 const b=await chromium.launch({executablePath:'/usr/bin/chromium',args:['--no-sandbox']})
 try{
 const p=await b.newPage({viewport:{width:1440,height:900}})
 const errors=[]
 p.on('pageerror',e=>{console.log(e.stack);errors.push(e.message)})
 p.setDefaultTimeout(50000)
 const url='http://localhost:3000/index.html'
 await p.goto(url)
 await p.evaluate(()=>FlowLab.pause())
 await p.setInputFiles('#file','projects/five.json')
 await p.waitForFunction(()=>FlowLab.getScene().name.includes('五仓'))
 await p.locator('#profileView').click()
 const r=await p.evaluate(()=>FlowLab.run(5))
 const data=JSON.parse(fs.readFileSync('projects/five-report.json'))
 console.log(r.sections.map(q=>q.netLh))
 assert.equal(r.sections.length,4);assert.ok(r.sections.every((q,i)=>q.id===data.sections[i].id&&q.areaCm2===data.sections[i].areaCm2&&Math.abs(q.netLh-data.sections[i].netLh)<1e-8))
 await p.screenshot({path:'projects/five.png'})
 const el=p.getByLabel('悬空高度',{exact:true})
 await el.fill('5');await el.press('Enter')
 await p.waitForFunction(()=>FlowLab.report()?.sections[0].areaCm2===80)
 assert.equal(await p.evaluate(()=>FlowLab.report().sections[1].areaCm2),48)
 assert.equal(p.url(),url)
 assert.deepEqual(errors,[])
 console.log('unbundled file ok')
 }finally{await b.close()}
})()
