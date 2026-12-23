#!/usr/bin/env python3
"""Actual protected game archive + local synthetic transport. Never uses live accounts."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import json,hashlib,mimetypes,sys,os
root=Path(os.environ.get('KM_BETA_DIR',str(Path(__file__).resolve().parents[2]/'ops/cloudflare/out-beta'))).resolve(); assert (root/'index.html').is_file(),'Run the protected assembler first'; account='dot-polish-fixture'; origin='http://127.0.0.1:39617'; scope=hashlib.sha256(account.encode()).hexdigest(); base=sys.argv[1]=='base' if len(sys.argv)>1 else False
raw=lambda n,cls,lvl,at: json.dumps({'cls':cls,'name':n,'lvl':lvl,'createdAt':at,'createdSeason':'s1','maxFloor':2,'gold':550,'inv':[],'stash':[],'eq':{},'_t':at},separators=(',',':'))
for mobile,w,h in [(False,1280,720),(True,851,393)]:
 slots={0:{'rev':5,'data':raw('QA Alpha','sovalye',17,1798000000000)},1:{'rev':7,'data':raw('QA Beta','cadi',19,1798000001000)}}; other=slots[1].copy(); puts=[]; errors=[]
 with sync_playwright() as pw,pw.chromium.launch(**({'executable_path':os.environ['KM_CHROMIUM']} if os.environ.get('KM_CHROMIUM') else {}),args=['--no-sandbox','--no-zygote','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']) as browser:
  ctx=browser.new_context(viewport={'width':w,'height':h},is_mobile=mobile,has_touch=mobile,device_scale_factor=1,service_workers='block',**({'user_agent':'Mozilla/5.0 (Linux; Android 14; Pixel 7) AppleWebKit/537.36 Chrome/130.0.0.0 Mobile Safari/537.36'} if mobile else {})); page=ctx.new_page(); page.set_default_timeout(25000);page.on('pageerror',lambda e:errors.append(str(e)))
  page.add_init_script("""const raf=requestAnimationFrame.bind(window);requestAnimationFrame=cb=>cb.name==='loop'?0:raf(cb);Element.prototype.requestFullscreen=()=>Promise.reject('local fixture');""")
  html=(root/'index.html').read_text().replace('<!--KM_PRIVATE_SAVE_BOOTSTRAP-->',f'<meta name="km-beta-save-scope" content="{scope}"><meta name="km-beta-save-mode" content="cloud"><script src="/save-scope.js"></script>')
  # Test seam in the local fixture only, never the shipped HTML.
  j=html.rfind('})();');assert j>0;html=html[:j]+'window.qaPolish=s=>eval(s);'+html[j:]
  def route(r):
   from urllib.parse import urlparse
   u=urlparse(r.request.url); p=u.path; req=r.request
   if not r.request.url.startswith(origin): return r.abort()
   if p=='/': return r.fulfill(body=html,content_type='text/html; charset=utf-8')
   if p=='/api/account': return r.fulfill(json={'accountId':account,'email':'qa@example.invalid','isAdmin':False})
   if p.startswith('/api/saves/'):
    i=int(p.rsplit('/',1)[-1]); row=slots.get(i,{'rev':0,'data':None}); hdr={'X-KM-Save-Account':account}
    if req.method=='GET': return r.fulfill(json=row,headers=hdr)
    body=req.post_data_json;puts.append((i,body)); assert req.headers['x-km-save-account']==account
    if body['rev']!=row['rev']:return r.fulfill(status=409,json={'error':'conflict'},headers=hdr)
    slots[i]={'rev':row['rev']+1,'data':body['data']};return r.fulfill(json={'rev':row['rev']+1},headers=hdr)
   f=root/p.lstrip('/')
   if f.is_file():return r.fulfill(path=str(f),content_type=('text/javascript' if p.endswith('.mjs') else (mimetypes.guess_type(str(f))[0] or 'application/octet-stream')))
   return r.fulfill(status=404,body='not found')
  ctx.route('**/*',route);ctx.route_web_socket('**/*',lambda _:None)
  page.goto(origin+'/',wait_until='domcontentloaded',timeout=90000)
  try:
   page.wait_for_function("window.__kmCloudSaveGame && document.querySelector('#ashCloud145Status')?.textContent.includes('Brorest') && !document.querySelector('#bSlots').disabled",timeout=35000)
   page.locator('#bSlots').click(force=True); page.locator('.slotArchiveCard').first.wait_for(); print('catalog',mobile,page.locator('.slotArchiveCard.on').count(),page.locator('#ashCloud145Status').inner_text(),flush=True)
   d=page.locator('[data-sl=d0]'); assert page.locator('.slotArchiveCard.on').count()==2
   if base:
    assert not d.is_visible();assert puts==[];print('baseline delete unavailable',mobile,flush=True);continue
   assert d.is_visible()
   def cancel(dialog):
    assert 'QA Alpha' in dialog.message and '17' in dialog.message;dialog.dismiss()
   page.once('dialog',cancel);d.click();page.wait_for_timeout(450);assert not puts and slots[0]['rev']==5
   def stale(dialog):
    assert 'QA Alpha' in dialog.message;slots[0]={'rev':6,'data':raw('QA Alpha','sovalye',18,1798000000000)};dialog.accept()
   page.once('dialog',stale);d.click();page.wait_for_function("(/değişti|changed on another device/i).test(document.querySelector('#ashCloud145Status').textContent)",timeout=20000)
   assert not puts and slots[0]['rev']==6 and slots[1]==other
   def accept(dialog):
    assert 'QA Alpha' in dialog.message and '18' in dialog.message;dialog.accept()
   page.once('dialog',accept);page.locator('[data-sl=d0]').click();page.wait_for_function("document.querySelector('[data-sl=n0]')!=null",timeout=20000)
   assert slots[0]=={'rev':7,'data':None} and slots[1]==other and len(puts)==1 and puts[0][1].get('intent')=='delete'
   empty=page.locator('button.slp[data-sl=n0]');
   if not empty.is_visible():page.locator('.slotArchiveEmptyGroup > summary').click()
   empty.click(); page.locator('#cName').wait_for();
   if mobile:page.locator('#clsCards [data-cls="cadi"]').click()
   page.locator('#cName').fill('QA Yeni'); page.locator('#cGo').click()
   page.locator('#shipIntro176 .shipSkip176').click(timeout=30000)
   page.wait_for_function("window.__kmCloudSaveGame.inPlay()",timeout=60000)
   assert len(puts)==2 and puts[1][0]==0 and puts[1][1].get('intent')=='create' and puts[1][1]['rev']==7
   assert slots[0]['rev']==8 and json.loads(slots[0]['data'])['name']=='QA Yeni' and json.loads(slots[0]['data'])['cls']==('cadi' if mobile else 'sovalye') and slots[1]==other
   assert page.evaluate('window.__kmCloudSaveGame.startState()')=='play'
   assert json.loads(page.evaluate('window.__kmCloudSaveGame.baseline()'))['name']=='QA Yeni'
   assert page.evaluate('window.__kmCloudCheckpoint145()')==False, 'startup/intro must not mark checkpoint touched'
   # Invoke existing native XP and save functions on this synthetic new hero.
   old_xp=page.evaluate("qaPolish('P.xp')")
   actual_xp=page.evaluate("qaPolish('gainXp(5);window.__saveNow();P.xp')")
   assert actual_xp>old_xp
   for _ in range(35):
    if len(puts)>=3:break
    page.wait_for_timeout(1000)
   assert len(puts)==3 and puts[2][0]==0 and puts[2][1]['rev']==8 and slots[0]['rev']==9 and json.loads(slots[0]['data'])['xp']==actual_xp and slots[1]==other,([(i,b['rev'],b.get('intent')) for i,b in puts],slots[0]['rev'],actual_xp)
   assert not errors,errors
   print('native progression xp',old_xp,'→',actual_xp,flush=True)
   print('candidate selected delete: cancel=no writes, stale confirmation=no writes, selected tombstone rev7, fresh reuse rev8, native progression rev9, neighbor untouched',mobile,flush=True)
  except Exception as e:
   print('ERROR',mobile,str(e), 'errors',errors[:10], 'body',page.locator('body').inner_text()[:600],flush=True);raise
  finally:ctx.close()
