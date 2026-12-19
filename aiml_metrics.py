"""DailyEz measurements. Python standard library only. Run from a configured checkout."""
import argparse, json, time, math, statistics, urllib.request, pathlib, collections, wave, io, base64
p=argparse.ArgumentParser(description=__doc__)
p.add_argument('mode',choices=['score','size','tts'])
p.add_argument('path',nargs='?')
p.add_argument('--port',type=int,default=3001)
p.add_argument('--runs',type=int,default=10)
a=p.parse_args()
NA='NOT FOUND'
def ratio(x,y):return x/y if y else NA
def metrics(t,f,m):
 return dict(support=t+m,precision=ratio(t,t+f),recall=ratio(t,t+m),f1=ratio(2*t,2*t+f+m))
if a.mode=='score':
 rows=json.loads(pathlib.Path(a.path or 'eval-labels.json').read_text(encoding='utf-8-sig'))
 c=collections.Counter()
 conf=collections.defaultdict(list)
 for row in rows:
  tag=(row.get('ground_truth_label') or '').strip().upper()
  if not tag: continue
  if tag not in ('TP','TN','FP','FN'):raise ValueError('Unexpected label')
  expected='relevant' if tag in ('TP','FP') else 'not-relevant'
  if row['system_verdict']!=expected:raise ValueError('Label conflicts with saved verdict')
  c[tag]+=1
  conf[row.get('system_confidence') or 'unknown'].append(int(tag.startswith('T')))
 n=sum(c.values())
 pos=metrics(c['TP'],c['FP'],c['FN'])
 neg=metrics(c['TN'],c['FN'],c['FP'])
 f=[pos['f1'],neg['f1']]
 out=dict(labeled=n,skipped=len(rows)-n,counts={k:c[k] for k in ('TP','FP','TN','FN')},
          accuracy=ratio(c['TP']+c['TN'],n),relevant=pos,not_relevant=neg,
          macro_f1=statistics.mean(f) if NA not in f else NA,
          confidence={k:dict(n=len(v),accuracy=statistics.mean(v)) for k,v in conf.items()})
elif a.mode=='size':
 if not a.path:p.error('Specify the exact downloaded Kokoro q8 ONNX file')
 f=pathlib.Path(a.path)
 if not f.is_file() or f.suffix.lower()!='.onnx':p.error('Expected an ONNX file')
 out=dict(file=f.name,bytes=f.stat().st_size,MiB=f.stat().st_size/2**20)
else:
 if a.runs<1:p.error('Need positive run count')
 def call():
  request=urllib.request.Request('http://127.0.0.1:%s/api/voice/synthesize'%a.port,
    data=json.dumps({'text':'Hello from DailyEz.'}).encode(),headers={'Content-Type':'application/json'})
  start=time.perf_counter()
  with urllib.request.urlopen(request,timeout=180) as response: data=json.load(response)
  elapsed=time.perf_counter()-start
  if not data.get('ok'):raise RuntimeError('Synthesis failed')
  with wave.open(io.BytesIO(base64.b64decode(data['audioBase64'])),'rb') as wav:
   seconds=wav.getnframes()/wav.getframerate()
  if not seconds:raise ValueError('Empty audio')
  return elapsed,seconds
 first,_=call()
 start=time.perf_counter()
 samples=[call() for _ in range(a.runs)]
 wall=time.perf_counter()-start
 times=sorted(t*1000 for t,_ in samples)
 out=dict(first_request_ms=first*1000,warm_requests=len(times),warm_median_ms=statistics.median(times),
          warm_p95_ms=times[math.ceil(.95*len(times))-1],serial_requests_per_second=len(times)/wall,
          real_time_factor=sum(t for t,_ in samples)/sum(s for _,s in samples))
print(json.dumps(out,indent=2))
