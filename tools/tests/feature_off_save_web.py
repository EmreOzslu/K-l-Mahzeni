#!/usr/bin/env python3
"""Native emitted save/load of nine feature states with kill switches enabled/disabled. Synthetic local record only."""
import os,sys,functools,threading,http.server,json
from pathlib import Path
from playwright.sync_api import sync_playwright
R=Path(__file__).resolve().parents[2];sys.path.insert(0,str(R/'tools/tests'))
from p45_reconcile_paired96_web import Quiet,START
fields={'k1141':{'v':1,'k':'ad','g':2,'ol':['Sten']},'k1133':{'v':1,'on':1,'kat':20,'a':['les'],'g':{'les':5},'bo':[],'av':{},'t':{'tuz':1}},'k1104':{'n':3,'g':12,'d':[[12,'Tor',1,0,'kale','Tor']]},'tempo995':{'n':6,'s':{'dice':2},'g':{'4:11':['dice']},'b':{'rit910':1}},'kills721':4,'sut813':{'k':'5:2','b':[1,2]},'guc970':{'k':2,'g':3,'b':1},'bag971':{'k':'king','borc':1},'nef804':{'v':1,'n':4}}
with http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=R)) as srv:
 threading.Thread(target=srv.serve_forever,daemon=True).start();origin=f'http://127.0.0.1:{srv.server_port}/'
 with sync_playwright() as pw,pw.chromium.launch(executable_path=os.environ.get('KM_CHROMIUM'),args=['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']) as b:
  for query in ['?c1141=0&c1133=0&c1104=0&c995tempo=0&c721=0&c813=0&c970=0&c971=0&c804=0','']:
   ctx=b.new_context(viewport={'width':640,'height':360},service_workers='block');ctx.route('**/*',lambda r:r.continue_() if r.request.url.startswith(origin) else r.abort());ctx.route_web_socket('**/*',lambda _:None)
   pg=ctx.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)));pg.add_init_script(START);pg.goto(origin+'index.html'+query,wait_until='domcontentloaded',timeout=180000);pg.wait_for_function("()=>typeof __ev==='function'",timeout=120000)
   ev=lambda s:pg.evaluate('s=>__ev(s)',s)
   r=ev('(()=>{const fields='+json.dumps(fields)+';const p=newPlayer("sovalye","Synthetic preserves",0),packed={};for(const k of PERSIST)packed[k]=p[k];Object.assign(packed,fields);localStorage.setItem(SAVEK,JSON.stringify(packed));const a=loadSave();if(!a)throw Error("load");const pre=Object.keys(fields).filter(k=>JSON.stringify(a[k])===JSON.stringify(fields[k]));P=a;MODE="play";window.__saveNow();const raw=JSON.parse(localStorage.getItem(SAVEK));const post=Object.keys(fields).filter(k=>JSON.stringify(raw[k])===JSON.stringify(fields[k]));const gates=[ASAGI1141.on(),AHIT1133.on(),HAN1104.on(),SUTUN813.on(),GUC970.on(),BAG971.on(),NEFES804.on(),HALK721.pickLost(0)!==null];return {gates,persist:Object.keys(fields).filter(k=>PERSIST.includes(k)),pre,post,unrelated:a.name==="Synthetic preserves"&&raw.name===a.name,duplicates:Object.keys(fields).filter(k=>PERSIST.filter(x=>x===k).length!==1)};})()')
   print(json.dumps({'query':query,'result':r,'js':errs},ensure_ascii=False),flush=True);assert not errs and r['unrelated'] and r['pre']==list(fields) and r['post']==list(fields) and r['persist']==list(fields) and not r['duplicates'],r
   if query:assert not any(r['gates']),r
   ctx.close()
