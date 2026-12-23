#!/usr/bin/env python3
"""Real native WebAudio decode of 24 unchanged audio assets, baseline/candidate."""
import json,os,mimetypes
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[2];files=[str(p.relative_to(root)) for p in sorted((root/'assets/snd').glob('*.mp3'))[:24]]
assert len(files)==24
source=(root/'src/js/cekirdek/89_perf10.js').read_text();start=source.index('function sndBytes10(');stop=source.index('const SNDPRI10',start);native=source[start:stop]
queue=(root/'src/js/x/1005_perf45_ses.js').read_text();origin='http://127.0.0.1:39345/'
with sync_playwright() as p,p.chromium.launch(**({'executable_path':os.environ['KM_CHROMIUM']} if os.environ.get('KM_CHROMIUM') else {}),args=['--no-sandbox','--autoplay-policy=no-user-gesture-required']) as b:
 outputs={}
 for mode in ('baseline','mobile','desktop'):
  ctx=b.new_context();page=ctx.new_page();errs=[];page.on('pageerror',lambda e:errs.append(str(e)))
  html='<script>const MOBILE='+str(mode=='mobile').lower()+', AU={ctx:new AudioContext()}, SMP={};let actual=0,peak=0;const dec=AU.ctx.decodeAudioData.bind(AU.ctx);AU.ctx.decodeAudioData=function(buf,ok,no){actual++;peak=Math.max(peak,actual);let done=false;const end=()=>{if(!done){done=true;actual--;}};return dec(buf,x=>{end();ok(x)},e=>{end();no(e)});};'+native+(queue if mode!='baseline' else '')+'''window.decodeTest=async files=>{await Promise.all(files.map((f,i)=>sndDecode10('k'+i,'@'+f)));const out=[];for(let i=0;i<files.length;i++){const a=SMP['k'+i]?.[0];if(!a){out.push(null);continue;}const hashes=[];for(let k=0;k<a.numberOfChannels;k++){const x=a.getChannelData(k);hashes.push([...new Uint8Array(await crypto.subtle.digest('SHA-256',x.buffer.slice(x.byteOffset,x.byteOffset+x.byteLength)))].map(v=>v.toString(16).padStart(2,'0')).join(''));}out.push([a.sampleRate,a.length,a.numberOfChannels,hashes]);}return {out,peak,actual};};</script>'''
  def route(r):
   u=r.request.url
   if u==origin:return r.fulfill(body=html,content_type='text/html')
   if u.startswith(origin):
    f=root/u[len(origin):]
    if f.is_file():return r.fulfill(path=str(f),content_type=mimetypes.guess_type(str(f))[0] or 'application/octet-stream')
   return r.abort()
  ctx.route('**/*',route);page.goto(origin);res=page.evaluate('files=>decodeTest(files)',files);assert not errs,errs;assert res['actual']==0;assert all(res['out']),res;outputs[mode]=res;print(mode,'real decoded peak',res['peak'],flush=True);ctx.close()
 assert outputs['baseline']['out']==outputs['mobile']['out']==outputs['desktop']['out'],'PCM changed'
 assert outputs['mobile']['peak']<=4 and outputs['desktop']['peak']<=6
 assert outputs['baseline']['peak']>outputs['mobile']['peak'],outputs
 print('24 real PCM hashes, channels, sample rates and lengths identical; active queue bounded')
