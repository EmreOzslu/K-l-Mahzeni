from pathlib import Path
import json,re,threading,os
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from functools import partial
from playwright.sync_api import sync_playwright
root=Path(os.environ.get('ASH_ROOT',Path(__file__).resolve().parents[2])); p=root/'assets/heavy589'
js=(root/'src/js/x/580_ashbelow_ses.js').read_text()
rows={m[1]:json.loads(m[2]) for m in re.finditer(r'^\s*([de]\d\d):\["[a-z_]+","[^"]+",(\[[0-9,]+\])\]',js,re.M)}
files=[]
for f in sorted(p.glob('*')):
 if f.suffix in ('.ogg','.mp3'):files.append((str(f.relative_to(root)),rows[f.name[:3]]))
assert len(files)==26
class Q(SimpleHTTPRequestHandler):
 def log_message(self,*_):pass
with ThreadingHTTPServer(('127.0.0.1',0),partial(Q,directory=root)) as s,sync_playwright() as w:
 threading.Thread(target=s.serve_forever,daemon=True).start();u=f'http://127.0.0.1:{s.server_port}/'
 with w.chromium.launch(executable_path=os.getenv('KM_CHROMIUM'),args=['--no-sandbox','--no-zygote','--disable-gpu','--disable-dev-shm-usage']) as b:
  p=b.new_page();p.route(u,lambda r:r.fulfill(body='<!doctype html><title>Foley codec</title>',content_type='text/html'));p.goto(u)
  res=p.evaluate('''async files => {
   const c=new AudioContext();let top=0,segmentCount=0;
   for(const [file,cuts] of files){
    const r=await fetch(file,{credentials:'same-origin'});if(!r.ok)throw Error(file);
    const b=await c.decodeAudioData(await r.arrayBuffer());if(b.numberOfChannels!==1)throw Error(file);
    const len=cuts.reduce((a,v)=>a+v+4800,0)/48000;
    if(Math.abs(b.duration-len)>.045)throw Error([file,b.duration,len]);
    const y=b.getChannelData(0),rate=b.sampleRate;let at=2400;
    for(const dur of cuts){
     const i=Math.round(at/48000*rate), end=Math.round((at+dur)/48000*rate);
     let sum=0;for(let k=i;k<end;k++){const z=y[k];sum+=z*z;if(!Number.isFinite(z))throw Error(file);top=Math.max(top,Math.abs(z));}
     if(Math.sqrt(sum/(end-i))<.020)throw Error([file,at,sum]);
     at+=dur+4800;segmentCount++;
    }
   }
   await c.close();return {segmentCount,top,files:files.length};
  }''',files)
  assert res['segmentCount']==106 and res['files']==26 and res['top']<.85,res
  print(json.dumps(res),flush=True)
