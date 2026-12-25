#!/usr/bin/env python3
"""Local actual-3D A/B of automatic mobile buffer. Chromium/SwiftShader only.
Real readPixels forces scene completion; these are render times, not physical FPS.
Both variants use same source, ?fpsdeep=0 switches only the new FPS lane off.
Usage: KM_CHROMIUM=/path/chrome python3 tools/tests/fps_deep_mobile_web.py ipad|android [outdir]
"""
import base64,functools,http.server,json,os,statistics,sys,threading
from pathlib import Path
from playwright.sync_api import sync_playwright
import p45_reconcile_paired96_web as m
ROOT=Path(__file__).resolve().parents[2]
profile=sys.argv[1] if len(sys.argv)>1 else 'ipad';out=Path(sys.argv[2] if len(sys.argv)>2 else '/tmp/ash-fps-verify');out.mkdir(parents=True,exist_ok=True)
PROFILES={'ipad':(1180,820,2,'Mozilla/5.0 (iPad; CPU OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Mobile/15E148 Safari/604.1'),'android':(851,393,2,'Mozilla/5.0 (Linux; Android 14; SM-S911B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Mobile Safari/537.36')}
w,h,d,ua=PROFILES[profile]
with http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(m.Quiet,directory=ROOT)) as srv:
 srv.handle_error=lambda *a:None;threading.Thread(target=srv.serve_forever,daemon=True).start();origin=f'http://127.0.0.1:{srv.server_port}/'
 with sync_playwright() as p,p.chromium.launch(executable_path=os.environ['KM_CHROMIUM'],args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']) as b:
  result={};fixture=None
  for tag,suffix in [('old','&fpsdeep=0'),('new','')]:
   c=b.new_context(viewport={'width':w,'height':h},screen={'width':w,'height':h},device_scale_factor=d,has_touch=True,is_mobile=True,user_agent=ua,service_workers='block');c.route('**/*',lambda r:r.continue_() if r.request.url.startswith(origin) and not r.request.url.endswith(('.mp3','.ogg','.wav')) else r.abort());c.route_web_socket('**/*',lambda _:None)
   pg=c.new_page();pg.set_default_timeout(180000);errors=[];pg.on('pageerror',lambda e:(errors.append(str(e.stack or e)),print(tag,'pageerror',str(e)[:200],flush=True)));pg.add_init_script(m.START.replace("q:'low'","q:'auto'"))
   pg.goto(origin+'index.html?lang=tr'+suffix,wait_until='domcontentloaded',timeout=180000);pg.wait_for_function("()=>typeof __ev==='function'");ev=lambda s:pg.evaluate('s=>__ev(s)',s)
   ev(m.SETUP);print(tag,'start',flush=True);pg.wait_for_function("()=>__ev(`MODE==='play'&&Z===TOWN&&!!P?.rig?.kg170&&(MODELS_READY||!Object.keys(GLB64).length)`)",timeout=120000);print(tag,'hero ready',flush=True);ev(m.FLOOR);pg.wait_for_function("()=>__ev(`Z?.kind==='dungeon'&&Z.floor===1`)",timeout=120000);print(tag,'dungeon ready',flush=True);pg.wait_for_function("()=>{const e=document.querySelector('#kmWellLoad297');return !e||e.hidden}",timeout=120000)
   ev("(()=>{for(const e of Z.enemies){if(e.rig?.root)Z.group.remove(e.rig.root);if(e.bar?.parent)e.bar.parent.remove(e.bar);try{disposeRig(e.rig)}catch(_){} }Z.enemies.length=0;return 1})()");init=ev(m.FIGHT);print(tag,'scene',init['layout'],len(init['en']),flush=True)
   if fixture is None:fixture=init
   else:
    for k in ('floor','layout','camera','en','spawned'):assert init[k]==fixture[k],(k,'fixture mismatch',str(fixture[k])[:300],str(init[k])[:300])
   ev('Object.assign(P,JSON.parse('+json.dumps(fixture['gear'])+'));calcStats();ST=JSON.parse('+json.dumps(fixture['stats'])+');P.hp=80;P.mp=ST.maxMp;P.es=ST.maxEs;1');pg.wait_for_timeout(1000)
   # Material/rig state is identical; actual buffer and AA differences intentional.
   r=ev(r"""(()=>{renderer.compile=window.qa49Compile;render=window.qa49Render;FGOV.grace=Infinity;reset49(49026);T=100;P.ifr=999;updatePlayerVisual(1/60);updateEnemies(1/60);updateZoneAnim(1/60);updateLights(1/60,T);updateCamera(1/60);KALITE1112.S.i=location.search.includes('fpsdeep=0')?0:8;fgApply();
    const snapshot=()=>({p:[P.x,P.z,P.hp,P.mp,P.gold,P.lvl],en:Z.enemies.map(e=>[e.t,e.x,e.z,e.hp,e.dead]),rng:qaRand49});const pre=snapshot();const gl=renderer.getContext(),pix=new Uint8Array(4),samples=[];const one=()=>{const t=performance.now();render();const a=performance.now();gl.readPixels(Math.floor(gl.drawingBufferWidth/2),Math.floor(gl.drawingBufferHeight/2),1,1,gl.RGBA,gl.UNSIGNED_BYTE,pix);const z=performance.now();return {sub:a-t,completed:z-t,draw:renderer.info.render.calls,tri:renderer.info.render.triangles,err:gl.getError()};};
    const warm=[one(),one()];for(let i=0;i<4;i++)samples.push(one());
    const v=document.createElement('canvas');v.width=innerWidth;v.height=innerHeight;const ctx=v.getContext('2d');ctx.drawImage(renderer.domElement,0,0,v.width,v.height);const px=ctx.getImageData(0,0,v.width,v.height).data;let lit=0,colors=new Set();for(let i=0;i<px.length;i+=4){if(px[i]+px[i+1]+px[i+2]>30)lit++;if(colors.size<256)colors.add((px[i]<<16)|(px[i+1]<<8)|px[i+2]);}
    return {warm,samples,w:gl.drawingBufferWidth,h:gl.drawingBufferHeight,aa:gl.getContextAttributes().antialias,on138:on138(),deep:deepAuto706(),scale:AKICI706.S.s,tier:FPSDEEP706.step,body:!!P.rig.kg170.yb686,weapon:!!P.rig.weapon?.parent,lit,colors:colors.size,screen:v.toDataURL('image/jpeg',.88),pre,state:snapshot()};})()""")
   print(tag,{k:v for k,v in r.items() if k not in ('screen','state','pre','samples','warm')},'p50 ms',statistics.median(x['completed'] for x in r['samples']),flush=True);print('samples',r['samples'],'errors',errors[:3],flush=True)
   assert not errors and all(x['err']==0 for x in r['warm']+r['samples']);assert r['lit']>w*h/4 and r['colors']>=128 and r['body'] and r['weapon']
   (out/f'{profile}-{tag}.jpg').write_bytes(base64.b64decode(r.pop('screen').split(',',1)[1]));result[tag]=r;c.close()
  a,b=result['old'],result['new'];(out/f'{profile}-detail.json').write_text(json.dumps(result));assert a['pre']==b['pre'],('simulation/RNG before draw diverged',a['pre'],b['pre']);assert all(a['state'][k]==b['state'][k] for k in ('p','en')),('gameplay after draw diverged',a['state'],b['state']);print('post-draw cosmetic RNG',a['state']['rng'],b['state']['rng'],flush=True);# 1112: eski sabit piksel tavanı yok; en üst basamakla düşük basamak kıyaslanır.
  assert not a['on138'] and not b['on138'] and a['scale']==b['scale']==1 and b['w']*b['h']<a['w']*a['h']*.6
  med=lambda r:statistics.median(x['completed'] for x in r['samples']);summary={'profile':profile,'beforePixels':a['w']*a['h'],'afterPixels':b['w']*b['h'],'beforeMs':med(a),'afterMs':med(b),'stateExact':True,'preDrawRngExact':True,'postDrawRngEqual':a['state']['rng']==b['state']['rng'],'hostOnly':True};print('RESULT',summary,flush=True);(out/f'{profile}.json').write_text(json.dumps({'summary':summary,'results':result}));assert med(b)<med(a),'no measured renderer improvement'
