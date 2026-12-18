"""Chromium integration for the standalone motion studio (no gameplay page opened)."""
import json, os, re
from pathlib import Path
from urllib.parse import urlsplit, unquote
from playwright.sync_api import expect, sync_playwright
root=Path(os.environ.get('KM_STUDIO_ROOT','.')).resolve()
url='http://studio.test/editor/animasyon.html'
worker=(root/'ops/cloudflare/account/firebase-worker.mjs').read_text()
csp=next(line.split(chr(34))[1] for line in worker.splitlines() if "frame-ancestors" in line)
with sync_playwright() as pw,pw.chromium.launch(executable_path=os.environ.get('KM_CHROMIUM','/usr/bin/chromium'),args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']) as browser:
 for label,w,h in [('desktop',1440,960),('mobile',390,844)]:
  context=browser.new_context(viewport={'width':w,'height':h},has_touch=label=='mobile',is_mobile=label=='mobile',accept_downloads=True)
  def route(r):
   target=(root/unquote(urlsplit(r.request.url).path).lstrip('/')).resolve()
   headers={'content-security-policy':csp} if target.name=='animasyon.html' else {}
   return r.fulfill(path=target,headers=headers) if target.is_relative_to(root) and target.is_file() else r.fulfill(status=404,body='')
  context.route('http://studio.test/**',route)
  p=context.new_page(); errs=[];p.on('pageerror',lambda err:errs.append(str(err)))
  p.on('console',lambda m:errs.append(m.text) if m.type=='error' and ('Content Security' in m.text or "Couldn't load texture" in m.text) else None)
  p.goto(url);expect(p.locator('#add')).to_be_enabled(timeout=35_000)
  assert p.locator('#bone option').count()>45
  expect(p.locator('#stageState')).to_be_empty()
  assert p.evaluate('document.documentElement.scrollWidth <= innerWidth')
  assert p.locator('#stage canvas').count()==1
  assert p.evaluate("()=>{const c=document.querySelector('canvas'),g=c.getContext('webgl2')||c.getContext('webgl');const x=new Uint8Array(4);g.readPixels(c.width/2,c.height/2,1,1,g.RGBA,g.UNSIGNED_BYTE,x);return x[3]===255;}")
  p.locator('#after').click();p.locator('#bone').select_option('calf_r');p.locator('#num0').fill('24');p.locator('#add').click()
  expect(p.locator('#status')).to_contain_text('anahtarı yazıldı')
  p.locator('#after').click();p.locator('#num0').fill('40');p.locator('#add').click();p.locator('#undo').click()
  assert json.loads(p.evaluate("localStorage.getItem('ashbelow-motion-studio-v1')"))['a']['keys']['calf_r'][0]['v'][0]==24
  p.locator('#redo').click(); assert len(json.loads(p.evaluate("localStorage.getItem('ashbelow-motion-studio-v1')"))['a']['keys']['calf_r'])==2
  p.locator('[data-tab=hit]').click();p.locator('#events').select_option('0');p.locator('#reach').fill('4');p.locator('#reaction').select_option('heavy');p.locator('#originBone').select_option('hand_l');p.locator('#targetBone').select_option('head');p.locator('#applyHit').click()
  expect(p.locator('#contact')).to_contain_text('TEMAS')
  assert json.loads(p.evaluate("localStorage.getItem('ashbelow-motion-studio-v1')"))['hits'][0]['target']=='head'
  p.locator('#distance').fill('4');p.locator('#distance').press('Tab');p.locator('#reach').fill('.12');p.locator('#applyHit').click()
  expect(p.locator('#contact')).to_contain_text('ISKA')
  p.locator('#example').click();p.locator('[data-tab=project]').click();p.locator('#hero').select_option('cadi');p.locator('#applyProject').click()
  expect(p.locator('#bake')).to_be_enabled(timeout=35_000)
  with p.expect_download(timeout=35_000) as event:p.locator('#bake').click()
  data=json.loads(Path(event.value.path()).read_text());assert data['hero']=='cadi' and len(data['clips']['b']['tracks'])>90
  assert len(data['clips']['a']['tracks'][0]['times'])==73
  with p.expect_download() as event:p.locator('#save').click()
  saved=Path(event.value.path()).read_bytes()
  p.locator('#new').click()
  p.locator('#file').set_input_files({'name':'proje.json','mimeType':'application/json','buffer':saved})
  expect(p.locator('#status')).to_have_text('Proje açıldı.')
  expect(p.locator('#add')).to_be_enabled(timeout=35_000)
  p.locator('#file').set_input_files({'name':'bad.json','mimeType':'application/json','buffer':b'{"v":999}'})
  expect(p.locator('#status')).to_contain_text('Geçersiz')
  p.reload();expect(p.locator('#add')).to_be_enabled(timeout=35_000);assert p.locator('#hero').input_value()=='cadi'
  p.locator('#play').click();expect(p.locator('#play')).to_have_text('Duraklat');expect(p.locator("#seek")).not_to_have_js_property("value","0")
  p.locator('#play').click();p.locator('#stage').screenshot(path='/tmp/km-studio-'+label+'.png')
  assert not errs,errs
  print(label,'3B models, keys, undo/redo, hit/miss, bake, import/export, persistence, playback and viewport passed',flush=True)
  context.close()
