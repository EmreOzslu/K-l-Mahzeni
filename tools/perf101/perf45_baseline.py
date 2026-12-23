#!/usr/bin/env python3
"""Protected local fixture, no external network or real account. Playwright Chromium
software-renderer test; Android/tablet profiles are only viewport/touch/UA emulations.
Requires assembled beta (KM_BETA_DIR), optional KM_HTML overrides game HTML with
isolated candidate, KM_CHROMIUM points to Chrome, KM_OUT to result folder,
and optional KM_COMBAT_ONLY=1 for explicit ?kare=mahzen capture.
Use one profile per invocation: desktop/android/tablet.
"""
from pathlib import Path
from playwright.sync_api import sync_playwright
import json,hashlib,mimetypes,sys,os,time
from urllib.parse import urlsplit
repo=Path(os.environ.get('KM_ROOT',Path(__file__).resolve().parents[2])); root=Path(os.environ.get('KM_BETA_DIR',repo/'ops/cloudflare/out-beta')); out=Path(os.environ.get('KM_OUT','/tmp/km-perf45')); out.mkdir(parents=True,exist_ok=True)
chrome=os.environ.get('KM_CHROMIUM')
profile=sys.argv[1] if len(sys.argv)>1 else 'desktop'
profiles={'desktop':(1280,720,False,1,None),'android':(851,393,True,2,'Mozilla/5.0 (Linux; Android 14; Pixel 7) AppleWebKit/537.36 Chrome/130.0.0.0 Mobile Safari/537.36'),'tablet':(1180,820,True,2,'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Safari/605.1.15')}
w,h,mob,dpr,ua=profiles[profile]
account='dot-perf45-fixture';origin='http://127.0.0.1:39846';scope=hashlib.sha256(account.encode()).hexdigest()
cls='cadi' if profile=='android' else 'sovalye'
slots={0:{'rev':5,'data':json.dumps({'cls':cls,'name':'QA','lvl':17,'createdAt':1798000000000,'createdSeason':'s1','maxFloor':2,'gold':550,'inv':[],'stash':[],'eq':{},'_t':1798000000000},separators=(',',':'))}}
combat_only=os.environ.get('KM_COMBAT_ONLY')=='1'
html=Path(os.environ.get('KM_HTML',root/'index.html')).read_text().replace('<!--KM_PRIVATE_SAVE_BOOTSTRAP-->',f'<meta name="km-beta-save-scope" content="{scope}"><meta name="km-beta-save-mode" content="cloud"><script src="/save-scope.js"></script>')
j=html.rfind('})();');assert j>0;html=html[:j]+'window.qaPerf45=s=>eval(s);'+html[j:]
errors=[];downloads=[];console=[];results={'fixture':'local synthetic account, Chromium SwiftShader software renderer','profile':profile}
with sync_playwright() as pw, pw.chromium.launch(executable_path=chrome,args=['--no-sandbox','--no-zygote','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--enable-precise-memory-info']) as b:
 ctx=b.new_context(viewport={'width':w,'height':h},is_mobile=mob,has_touch=mob,device_scale_factor=dpr,service_workers='block',accept_downloads=True,**({'user_agent':ua} if ua else {}));pg=ctx.new_page(); pg.on('pageerror',lambda e:errors.append(str(e)));pg.on('console',lambda m:console.append(m.text[:300]) if m.type=='error' or 'KO632' in m.text else None);pg.on('download',lambda d:downloads.append(d))
 pg.add_init_script("""Element.prototype.requestFullscreen=()=>Promise.reject('local fixture');localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');""")
 def route(r):
  req=r.request;p=urlsplit(req.url).path
  if not req.url.startswith(origin+'/'):return r.abort()
  if p=='/':return r.fulfill(body=html,content_type='text/html; charset=utf-8')
  if p=='/api/account':return r.fulfill(json={'accountId':account,'email':'qa@example.invalid','isAdmin':False})
  if p.startswith('/api/saves/'):
   i=int(p.rsplit('/',1)[-1]);row=slots.get(i,{'rev':0,'data':None});hdr={'X-KM-Save-Account':account}
   if req.method=='GET':return r.fulfill(json=row,headers=hdr)
   if req.headers.get('x-km-save-account')!=account:return r.fulfill(status=403)
   body=req.post_data_json
   if body['rev']!=row['rev']:return r.fulfill(status=409,json={'error':'conflict'},headers=hdr)
   slots[i]={'rev':row['rev']+1,'data':body['data']};return r.fulfill(json={'rev':row['rev']+1},headers=hdr)
  f=(root/p.lstrip('/')).resolve();assert f.is_relative_to(root.resolve())
  if f.is_file():return r.fulfill(path=str(f),content_type='text/javascript' if p.endswith('.mjs') else mimetypes.guess_type(str(f))[0] or 'application/octet-stream')
  return r.fulfill(status=404,body='not found')
 ctx.route('**/*',route);ctx.route_web_socket('**/*',lambda _:None)
 pg.goto(origin+('/?kare=mahzen&lang=tr' if combat_only else '/?kare&lang=tr'),wait_until='domcontentloaded',timeout=120000)
 pg.wait_for_function("window.__kmCloudSaveGame && document.querySelector('#ashCloud145Status')?.textContent.includes('Brorest') && !document.querySelector('#bSlots').disabled",timeout=60000)
 ev=lambda s:pg.evaluate('s=>qaPerf45(s)',s)
 print(profile,'catalog',flush=True)
 pg.locator('#bSlots').click(force=True);pg.locator('[data-sl="s0"]').click(force=True)
 # click canonical game via existing explicit continue button
 print('buttons',pg.locator('#slotO button[data-sl]').evaluate_all("a=>a.filter(x=>x.getClientRects().length).map(x=>[x.dataset.sl,x.textContent.trim().slice(0,30)])"),flush=True)
 pg.locator('#slotO [data-sl="p0"]').click(force=True)
 pg.wait_for_function("window.__kmCloudSaveGame.inPlay()",timeout=120000)
 print(profile,'play',flush=True)
 if not combat_only:
  pg.wait_for_function("window.KO632.on",timeout=60000)
  pg.wait_for_function("!window.KO632.on",timeout=90000)
  auto=pg.evaluate('KO632.last || KO632.report()');results['auto_kare']=auto
  print(profile,'auto',[(s['asama'],s['kare']) for s in auto['asamalar']],flush=True)
 else:
  assert not pg.evaluate('KO632.on')
 def snapshot():
  return ev("""JSON.stringify({mode:MODE,zone:Z?.kind,enemy:Z?.enemies?.length,level:P?.lvl,render:renderer.info.render,mem:renderer.info.memory,scale:window.__km706?.(),profile:typeof MOBPROF580!=='undefined'?MOBPROF580.device():null,gpu:renderer.getContext().getParameter(renderer.getContext().RENDERER),timer:!!renderer.getContext().getExtension('EXT_disjoint_timer_query_webgl2')})""")
 results['town_info']=json.loads(snapshot())
 if not combat_only:
  ev("(()=>{window.KO632.start({stage:'panel',tag:'perf45'});openPanel('inv');return 1})()")
  pg.wait_for_timeout(8000);results['panel']=pg.evaluate('KO632.stop()');ev("closePanel();1")
  print(profile,'panel',[(s['kare'],s['aralik'].get('p95'),s['dom'].get('p95')) for s in results['panel']['asamalar']],flush=True)
 ev("(()=>{enterFloor(1,10541);return 1})()")
 pg.wait_for_function("qaPerf45('Z?.kind===\\'dungeon\\'&&!document.querySelector(\\'#kmWellLoad297\\')?.getClientRects().length')",timeout=120000)
 if combat_only:
  pg.wait_for_function("window.KO632.on",timeout=120000)
  pg.wait_for_function("!window.KO632.on && document.querySelector('#ko632Export')",timeout=120000)
  results['dungeon']=pg.evaluate('KO632.last')
  with pg.expect_download(timeout=15000) as d:
   pg.locator('#ko632Export button').filter(has_text='JSON').click(force=True)
  d.value.save_as(out/(profile+'-capture.json'))
  with pg.expect_download(timeout=15000) as d:
   pg.locator('#ko632Export button').filter(has_text='CSV').click(force=True)
  d.value.save_as(out/(profile+'-capture.csv'))
 else:
  pg.wait_for_timeout(2000)
  ev("(()=>{P.hp=ST.maxHp;P.dead=0;window.KO632.start({stage:'mahzen1',tag:'perf45'});return 1})()")
  pg.wait_for_timeout(10000);results['dungeon']=pg.evaluate('KO632.stop()')
 results['dungeon_info']=json.loads(snapshot())
 print(profile,'dungeon',[(s['kare'],s['aralik'].get('p95'),s['mantik'].get('p95'),s['cizim'].get('p95')) for s in results['dungeon']['asamalar']],flush=True)
 results['errors']=errors[:10];results['console_errors']=console[-10:]
 stage=results['dungeon']['asamalar'][0];gap=stage['aralik'];q=stage.get('kalite',{})
 results['targetGate']={'hardwareValidated':False,'enough15secSamples':gap.get('n',0)>=800,'p95Ms':gap.get('p95'),'p99Ms':gap.get('p99'),'over50ms':stage['ust50'],'missed':stage.get('hedef60Kacan',stage['kacan'])['missed'],'qualityKnown':q.get('sahneTaban',{}).get('n',0)>0,'belowFloor':q.get('tabanAltiKare'),'interrupted':results['dungeon'].get('mahzenKesintisi'),'notes':'Software-renderer fixture is never mobile/PC hardware approval. 15s ≥800 gaps, p95≤17.5ms, p99≤25ms, zero missed, no frame>50ms, known visual floor. Compare rendered frames visually on target hardware.'}
 (out/(profile+'.json')).write_text(json.dumps(results,ensure_ascii=False,indent=1));print('RESULT',out/(profile+'.json'),flush=True)
 ctx.close()
