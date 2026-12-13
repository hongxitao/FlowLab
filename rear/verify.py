import json, subprocess, pathlib, csv
root=pathlib.Path(__file__).resolve().parent
def run(n,**design):
  args={'design':{'preset':'rear',**design},'settings':{'resolution':n}}
  return json.loads(subprocess.check_output(['node',root.parent/'dist/agent.mjs','run','-','-','8'],input=json.dumps(args).encode()))
with open(root/'flux.csv','w',encoding='utf-8-sig') as f:
 w=csv.writer(f)
 w.writerow(['工况','网格','时间s','设定L/h','断面','过水面积cm²','净流量L/h','反向分量L/h','截面平均法向速度cm/s'])
 for name,res,overrides in [('baseline',60,{}),('fine',90,{}),('narrow',60,dict(gap=2)),('stopped',60,dict(flow=0))]:
  r=run(res,**overrides)
  (root/(name+'.json')).write_text(json.dumps(r,ensure_ascii=False,indent=2))
  q=overrides.get('flow',600)
  print(name,[(s['name'],s['areaCm2'],round(s['netLh'],2)) for s in r['sections']],r['warnings'],flush=True)
  for s in r['sections']:
   w.writerow([name,res,r['time'],q,s['name'],round(s['areaCm2'],3),round(s['netLh'],4),round(s['reverseLh'],4),round(s['netLh']/3.6/s['areaCm2'],4)])
  assert len(r['sections'])==7 and all(abs(s['netLh']-q)<max(1,q*.01) for s in r['sections'])
  f.flush()
