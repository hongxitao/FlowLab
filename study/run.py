import json,subprocess,csv,math,statistics,pathlib
base=pathlib.Path(__file__).resolve().parent
scene=json.loads((base.parent/'studio/examples/mytank.json').read_text())
with open(base/'zones.csv','w',encoding='utf-8-sig') as f:
 w=csv.writer(f)
 w.writerow(['格数','角度','模拟秒数','体积L','全缸平均cm/s','前排上层cm/s','前排近底cm/s','左草丛cm/s','右石后cm/s','右前角cm/s'])
 for n in [48,60]:
  for a in [22,0]:
   scene['settings']['resolution']=n
   scene['objects'][0]['rotation'][2]=a
   p=base/f'{n}_{a}'
   p.with_suffix('.json').write_text(json.dumps(scene,ensure_ascii=False))
   res=subprocess.check_output(['node',base.parent/'dist/agent.mjs','run',p.with_suffix('.json'),p.with_suffix('.csv'),'20'])
   (base/(p.name+'_report.json')).write_bytes(res)
   r=json.loads(res)
   vs=[[] for _ in range(5)]
   for row in list(csv.reader(open(p.with_suffix('.csv'))))[1:]:
    x,y,z,u,v,q,s=map(float,row)
    for i,b in enumerate([20<x<40 and y>25 and z>21,20<x<40 and 4<y<9 and z>21,9<x<19 and 4<y<12 and 8<z<14,38<x<52 and 4<y<9 and z<6,51<x<60 and 4<y<9 and z>20]):
     if b:vs[i].append(s)
   w.writerow([n,a,r['time'],round(r['volumeL'],2),round(r['meanCms'],3),*[round(statistics.mean(v),3) for v in vs]])
   f.flush()
