"""Full game entry, DOM and WebGL, synthetic profile intervals; never device FPS evidence."""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright
import json
base=Path(os.environ['ASH_BASE']);change=Path(os.getenv('ASH_ROOT',Path(__file__).resolve().parents[2]));html=(base/'index.html').read_text();native=html
files=['src/js/cekirdek/99zzzzzzzzzzz_prf25.js','src/js/x/260_rota.js','src/js/x/581_mobil_olcum.js']
for f in files:
 old=(base/f).read_text();assert native.count(old)==1;native=native.replace(old,(change/f).read_text(),1)
def inject(h):
 pos=h.rfind('})();');return h[:pos]+'\nwindow.profQA=s=>eval(s);'+h[pos:]
u='http://127.0.0.1:37581/';out=[]
with sync_playwright() as w,w.chromium.launch(executable_path=os.getenv('KM_CHROMIUM'),args=['--no-sandbox','--no-zygote','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']) as b:
 for candidate,h in [(False,html),(True,native)]:
  ctx=b.new_context(viewport={'width':851,'height':393},screen={'width':851,'height':393},is_mobile=True,has_touch=True,device_scale_factor=2,user_agent='Mozilla/5.0 (Linux; Android 15; Pixel 9) AppleWebKit/537.36 Chrome/133.0 Mobile Safari/537.36',service_workers='block');payload=inject(h);ctx.route('**/*',lambda r:r.fulfill(body=payload,content_type='text/html; charset=utf-8') if r.request.url==u else r.abort());ctx.route_web_socket('**/*',lambda _:None);p=ctx.new_page();errs=[];p.on('pageerror',lambda e:errs.append(str(e)));p.add_init_script("localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');const raf=requestAnimationFrame.bind(window);requestAnimationFrame=cb=>cb.name==='loop'?0:raf(cb);");p.goto(u,wait_until='domcontentloaded',timeout=70000);p.wait_for_function("typeof profQA==='function'");ev=lambda s:p.evaluate('s=>profQA(s)',s)
  r=ev("""(()=>{P=newPlayer('sovalye','QA');MODE='play';fgApply();const ok=prfStart25(10);ROTA260.buf.set([8,16,16,20,22,33,41,50]);ROTA260.n=8;const R=prfStop25();return {ok,legacy:[R.p50,R.p95,R.p99,R.nfr],device:R.device580.cadence,report:document.querySelector('.prf25 pre').innerText.includes('WebGL'),draw:renderer.getContext().drawingBufferWidth};})()""")
  assert r['ok'] and r['report'];assert r['device']['n']==8;assert r['device']['p50']==20;assert len(errs)==0,errs;out.append(r);print(candidate,r,flush=True)
  if candidate:
   r=ev("""(()=>{modalClose();const original=renderer.render;const ok=prfStart25(10);const node=document.createElement('div');node.id='profPendingTest';document.body.appendChild(node);node.textContent='one';node.textContent='two';let R=prfStop25();node.remove();return {ok,restored:renderer.render===original,record:R.domTop.includes('#profPendingTest'),observerGone:PRF25.mo===null}})()""");print('pending native',r,flush=True);assert r=={'ok':True,'restored':True,'record':True,'observerGone':True};assert not errs,errs
   r=ev("""(()=>{modalClose();const Z0=Z;Z=TOWN;const hp=P.hp;const save0=JSON.stringify(P);const ok=rotaStart260();const guard=ON.reduce('hurt',7,{},'phys','attack')===0;NET.on=true;const onlineGuard=ON.reduce('hurt',7,{},'phys','attack')===0;NET.on=false;rotaAbort260();Z=Z0;return {ok,guard,onlineGuard,clean:!ROTA260.on&&!ROTA260.koru&&ROTA260.timer===null,same:save0===JSON.stringify(P),hp:P.hp===hp}})()""");print('native route isolation',r,flush=True);assert r['ok'] and r['guard'] and not r['onlineGuard'] and r['clean'] and r['same'] and r['hp'];assert not errs,errs
  ctx.close()
assert out[0]==out[1],out
print('PASS native legacy report parity and route guards')
