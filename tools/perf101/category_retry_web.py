"""Local Chromium smoke for the genuine 552 inventory icon wrapper, CSS & PNG.

Usage: python3 tools/perf101/category_retry_web.py <source root> <chromium>
No production URL, player state, generated game HTML, or physical-device measure.
"""
from pathlib import Path
from sys import argv
from playwright.sync_api import sync_playwright
import base64
root,binary=Path(argv[1]),argv[2]
js=(root/'src/js/x/552_kategori_portre.js').read_text()
css=(root/'src/css/552_kategori_portre.css').read_text()
png=root/'assets/equip547/category-01.png'
bad=base64.b64decode('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jM1sAAAAASUVORK5CYII=')
url='http://127.0.0.1:5452/'
html=f'''<!doctype html><meta name="viewport" content="width=device-width,initial-scale=1">
<style>{css}
#panel {{ width:100px;height:100px;background:#19140e }} button {{ width:56px;height:56px;display:grid;place-items:center }}
</style>
<div id="panel"><div id="pBody"><div class="inv5"><button id="icon" class="ic5" aria-label="Tanımsız eşya"></button></div></div></div>
<script>
let clock=0;performance.now=()=>clock;
let PANEL='inv', IP12={{}}, RF12=[], hits=0, num=0;
function itemIc12(){{ ++hits;throw Error('Unidentified item must not call subtype lookup'); }}
let iconSVG=()=>'<svg viewBox="0 0 10 10"><circle cx="5" cy="5" r="4" fill="tan"/></svg>';
const esc=x=>x;
{js}
window.draw=(t=0,batch=1,where='inv')=>{{clock=t;PANEL=where;for(let i=0;i<batch;i++)document.getElementById('icon').innerHTML=iconSVG({{kind:'gear',unid:true,slot:'weapon',m:'fixture data',rar:2}});}};
window.hiddenReads=()=>hits;
</script>'''
with sync_playwright() as p,p.chromium.launch(executable_path=binary,args=['--no-sandbox','--no-zygote']) as b:
 for case,response in [('503→PNG','503'),('wrong dimensions keep fallback','tiny'),('repeated 503','persistent'),('200 only','ready')]:
  c=b.new_context(viewport={'width':390,'height':680},has_touch=True,is_mobile=True,service_workers='block')
  q=c.new_page();requests=[];err=[];q.on('pageerror',lambda e:err.append(str(e)))
  def reply(r):
   x=r.request.url
   if x==url:return r.fulfill(body=html,content_type='text/html')
   if not x.endswith('/assets/equip547/category-01.png'):return r.abort()
   requests.append(x);k=len(requests)
   if response=='persistent' or (response=='503' and k==1):return r.fulfill(status=503,body='',headers={'Cache-Control':'no-store'})
   if response=='tiny' and k==1:return r.fulfill(body=bad,content_type='image/png',headers={'Cache-Control':'no-store'})
   return r.fulfill(path=png,headers={'Cache-Control':'max-age=3600'})
  q.route('**/*',reply);q.goto(url);q.evaluate("draw(0,10,'set')")
  assert not requests
  q.evaluate('draw(0,30)')
  activate=lambda:q.wait_for_function("document.documentElement.classList.contains('km552-ready-2')",timeout=5000)
  fallback=lambda:q.evaluate("getComputedStyle(document.querySelector('#icon svg')).visibility!=='hidden' && getComputedStyle(document.querySelector('.km552-picture')).display==='none'")
  if response=='ready':
   activate()
  else:
   q.wait_for_timeout(150);assert fallback() and len(requests)==1,(case,len(requests))
   q.evaluate('draw(1499,30)');q.wait_for_timeout(90);assert len(requests)==1
   q.evaluate('draw(1500,30)')
   if response not in ('persistent','tiny'):activate()
   else:
    q.wait_for_timeout(150);limit=1 if response=='tiny' else 2;assert len(requests)==limit and fallback();q.evaluate('draw(30000,50)');q.wait_for_timeout(90);assert len(requests)==limit
  if response not in ('persistent','tiny'):
   assert not fallback()
   assert q.locator('.km552-picture').get_attribute('data-km552')=='unknown:gear'
   assert 'background-position:0% 11.11111111111111%' in q.locator('.km552-picture').get_attribute('style')
   assert q.locator('#icon').bounding_box()['width']==56
   # CSS may separately request its now-visible background after preflight;
   # count only actual Image preloads, not the browser's background request.
   n=len(requests);q.evaluate('draw(40000,40)');q.wait_for_timeout(80);assert len(requests)==n,(case,len(requests),n)
  assert q.evaluate('hiddenReads()')==0 and not err
  print('PASS',case,'HTTP requests',len(requests),flush=True);c.close()
