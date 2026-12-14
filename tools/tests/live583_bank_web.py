"""Local WebAudio asset smoke; play through the game separately."""
from functools import partial
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from pathlib import Path
import os,threading,json
from playwright.sync_api import sync_playwright
root=Path(os.getenv('ASB_BANK_ROOT',Path(__file__).resolve().parents[2]))
banks=sorted((root/'assets'/'live583').glob('*/manifest.json'))
assert len(banks)==10
paths=[f'/{b.relative_to(root).as_posix()}' for b in banks]
class Q(SimpleHTTPRequestHandler):
 def log_message(self,*_):pass
with ThreadingHTTPServer(('127.0.0.1',0),partial(Q,directory=root)) as srv,sync_playwright() as w:
 threading.Thread(target=srv.serve_forever,daemon=True).start()
 url=f'http://127.0.0.1:{srv.server_port}/'
 opts={'args':['--headless','--disable-gpu','--no-sandbox','--no-zygote','--disable-dev-shm-usage']}
 if os.getenv('KM_CHROMIUM'):opts['executable_path']=os.environ['KM_CHROMIUM']
 with w.chromium.launch(**opts) as b:
  p=b.new_page()
  p.route(url,lambda r:r.fulfill(body='<!doctype html><title>Local test</title>',content_type='text/html'))
  p.goto(url)
  output=p.evaluate('''async paths => {
   const ac=new AudioContext({sampleRate:48000}); const result=[]; const unique=new Set();
   for(const m of paths){
    const data=await fetch(m).then(x=>{if(!x.ok)throw Error(m);return x.json()});
    const entries=Object.entries(data.families);
    for(const [f,takes] of entries){if(unique.has(f)||takes.length!==7)throw Error(f);unique.add(f);}
    const entry=entries.flatMap(x=>x[1]);
    for(const [format,file] of Object.entries(data.sprites)){
     const link=new URL(file,new URL(m,location.href));
     if(link.origin!==location.origin||link.pathname.split('/').slice(0,-1).join('/')!== m.split('/').slice(0,-1).join('/'))throw Error('asset path');
     const response=await fetch(link);if(!response.ok)throw Error(link);
     const buf=await ac.decodeAudioData(await response.arrayBuffer());
     if(buf.numberOfChannels!==1||buf.length*4>16*1024**2)throw Error([link,buf.numberOfChannels,buf.length]);
     const array=buf.getChannelData(0);let peak=0,min=Infinity,max=0;
     for(const {start,duration,rms} of entry){
       const a=Math.round(start*buf.sampleRate),b=a+Math.round(duration*buf.sampleRate);
       if(a<0||b>array.length)throw Error([link,a,b,array.length]);
       let sq=0; for(let i=a;i<b;i++){const sample=array[i];sq+=sample*sample;peak=Math.max(peak,Math.abs(sample));}
       const ratio=Math.sqrt(sq/(b-a))/rms;if(!Number.isFinite(ratio)||ratio<.65||ratio>1.35)throw Error([link,ratio,start]);
       min=Math.min(min,ratio);max=Math.max(max,ratio);
     }
     if(peak>.73)throw Error([link,peak]);
     result.push({bank:m.split('/').at(-2),format,samples:entry.length,decodedBytes:buf.length*4,min,max,peak});
    }
   }
   await ac.close();return {unique:unique.size,result};
  }''',paths)
 assert output['unique']==72 and sum(x['samples'] for x in output['result'])==1008
 print(json.dumps(output,indent=2))
