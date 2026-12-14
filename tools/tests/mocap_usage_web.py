"""Test the real Mocap Workshop on a compact touch viewport. KM_CHROMIUM is optional."""
from functools import partial
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from pathlib import Path
import os,threading
from playwright.sync_api import sync_playwright
class H(SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
root=Path(__file__).resolve().parents[2]
with ThreadingHTTPServer(('127.0.0.1',0),partial(H,directory=root)) as server,sync_playwright() as w:
 threading.Thread(target=server.serve_forever,daemon=True).start()
 root=f'http://127.0.0.1:{server.server_port}'
 b=w.chromium.launch(executable_path=os.environ.get('KM_CHROMIUM'),args=['--no-sandbox','--disable-crash-reporter'])
 p=b.new_page(viewport={'width':568,'height':320},has_touch=True,is_mobile=True)
 errs=[];p.on('pageerror',lambda e:errs.append(str(e)))
 p.goto(root+'/editor/mocap.html?ek=361&klip=accad361_swagger')
 p.wait_for_function("document.querySelector('#moc-summary').textContent.startsWith('903 ')")
 p.wait_for_function("!document.querySelector('#moc-play').disabled")
 assert p.locator('#moc-id').input_value()=='accad361_swagger'
 assert 'Omuzlu' in p.locator('#moc-linked').inner_text()
 p.select_option('#moc-set','')
 counts=[]
 for v,n in [('1',13),('2',15),('3',1),('0',874),('',903)]:
  p.select_option('#moc-usage',v)
  counts.append(p.locator('#moc-id option').count())
  assert counts[-1]==n,(v,counts)
 p.select_option('#moc-usage','1')
 p.locator('#moc-search').fill('Fırtına')
 assert p.locator('#moc-id option').count()==3
 p.locator('#moc-search').fill('Sway')
 assert p.locator('#moc-id option').count()==2
 p.select_option('#moc-usage','2')
 assert p.locator('#moc-id option').count()==1
 p.locator('#moc-search').fill('inexistent-motion-from-regression-test')
 assert p.locator('#moc-id option').count()==0
 assert p.locator('#moc-linked').inner_text()==''
 p.reload()
 p.wait_for_function("document.querySelector('#moc-summary').textContent.startsWith('903 ')")
 assert not errs,errs
 print('mobile 903 source records, exact filter counts:',counts)
 b.close()
