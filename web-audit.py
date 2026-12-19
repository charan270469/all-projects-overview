"""Run from a DailyEz checkout. Python standard library only."""
import pathlib as p,re,collections,sys,time,urllib.request,json,math
if len(sys.argv)>1:
 port=int(sys.argv[1])
 for route in ['/api/system/groq-budget','/api/messages/inbox?limit=20']:
  def call():
   t=time.perf_counter()
   with urllib.request.urlopen(f'http://127.0.0.1:{port}'+route,timeout=20) as r:
    data=r.read()
   elapsed=(time.perf_counter()-t)*1000
   json.loads(data)
   return elapsed
  try:
   first=call()
   times=sorted(call() for i in range(30))
   print(route,dict(first_ms=first,p50_ms=times[14],p95_ms=times[28],warm_requests=len(times)))
  except Exception as e: print(route,'NOT FOUND',str(e))
 sys.exit()
routes=collections.defaultdict(list)
for f in [p.Path('server/index.js'),*sorted(p.Path('server').glob('*Routes.js'))]:
 s=f.read_text(encoding='utf-8')
 for m in re.finditer(r"""^\s*app\.(get|post|put|patch|delete)\(\s*['"]([^'"]+)""",s,re.M):
  routes[m[1].upper()+' '+m[2]].append(str(f))
components=[]
for f in sorted(p.Path('src').rglob('*.tsx')):
 for name in re.findall(r'^export (?:default )?function ([A-Z]\w*)\s*\(',f.read_text(encoding='utf-8'),re.M):
  components.append((name,str(f)))
print('Registrations',sum(map(len,routes.values())),'unique',len(routes),'API',sum(' /api/' in r for r in routes),'methods',dict(collections.Counter(r.split()[0] for r in routes)))
print('Components',len(components))
for r,fs in routes.items(): print(r,*fs)
for c,f in components:print(c,f)
if p.Path('dist').exists():print('dist bytes',sum(f.stat().st_size for f in p.Path('dist').rglob('*') if f.is_file()))
