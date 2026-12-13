#!/usr/bin/env python3
"""Chromium probe: Haldor locomotion, same-phase ACCAD YXZ offsets,
route, planted leg matrix, reduced motion fallback and real touch conversation.
Run tools/build.py first; use KM_CHROMIUM for a non-default browser binary.
"""
from pathlib import Path
import functools,http.server,threading,base64,os
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[2]
s=(root/'index.html').read_text();i=s.index('/* 362 · Haldor');tail=s.rfind('})();')
s=s[:i]+""";{const stock=pose29;pose29=function(o){const result=stock.apply(this,arguments);
if(o===window.__npcWatch&&typeof window.__npcMatrices==='function'){const r=o.rig;window.__npcRaw=window.__npcMatrices();window.__npcPose=[r.chest.quaternion.toArray(),r.head.quaternion.toArray()];window.__captureRaw=[r.chest.rotation.y,r.chest.rotation.x,r.chest.rotation.z,r.head.rotation.y,r.head.rotation.x,r.head.rotation.z];}return result;};}"""+s[i:tail]+';window.__test=(s)=>eval(s);'+s[tail:]
class Quiet(http.server.SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
 def handle(self):
  try: super().handle()
  except (ConnectionResetError,BrokenPipeError):pass
with http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(root))) as srv:
 threading.Thread(target=srv.serve_forever,daemon=True).start()
 with sync_playwright() as p:
  opts={'executable_path':os.environ['KM_CHROMIUM']} if os.environ.get('KM_CHROMIUM') else {}
  b=p.chromium.launch(**opts,args=['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
  c=b.new_context(viewport={'width':851,'height':393},has_touch=True,is_mobile=True,service_workers='block',user_agent='Mozilla/5.0 (Linux; Android 14; Pixel 7) AppleWebKit/537.36 Chrome/131.0.0.0 Mobile Safari/537.36')
  def route(r):
   u=urlparse(r.request.url)
   if (u.scheme,u.hostname,u.port)!=('http','127.0.0.1',srv.server_port):return r.abort()
   if u.path=='/':return r.fulfill(content_type='text/html; charset=utf-8',body=s,headers={'content-security-policy':"connect-src 'self' blob: data:"})
   if u.path.startswith('/assets/snd/'):return r.abort()
   return r.continue_()
  c.route('**/*',route);c.route_web_socket('**/*',lambda ws:None)
  q=c.new_page();errors=[];q.on('pageerror',lambda e:errors.append(str(e)))
  q.add_init_script("window.requestAnimationFrame=()=>1;localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_exp77','3')")
  q.goto(f'http://127.0.0.1:{srv.server_port}/?lang=tr',wait_until='domcontentloaded')
  q.wait_for_function('typeof window.__test==="function"',polling=200,timeout=35000)
  ev=lambda s:q.evaluate('x=>window.__test(x)',s)
  ev("""(()=>{loop=()=>{};renderer.compile=()=>{};renderer.render=()=>{};SET.sound=false;SET.k21cin=false;SET.nf12=false;SET.bat=false;SET.motion180=true;const h=newPlayer('sovalye','QA',0);h.intro27=1;h.prolog10=1;startGame(h,true);})()""")
  q.wait_for_function("""()=>window.__test('Z===TOWN && MODE==="play" && !!P.rig')""",polling=200,timeout=25000)
  geom=ev("""(()=>{
   const town=XTICK.find(fn=>fn.toString().includes('tlBuild10(TOWN)')),people=XTICK.find(fn=>fn.toString().includes('HK29.c=clk29()'));
   town(1/60);people(1/60);
   const o=HK29.by.Haldor;
   if(!o||!o.h29||o.job!=='nobet')throw Error('named town patrol absent');
   rig29(o);o.vis=true;o.root.visible=true;o.inter.hidden=false;o.hid=false;o.spec={t:'route'};o.seg=curSeg29(o,HK29.c);o.placed=1;
   const r=o.rig;
   const from=tlFree10(30,35);
   let end=null;for(const [dx,dz] of [[0,4],[0,-4],[4,0],[-4,0],[3,2],[-3,2]]){
    const x=from.x+dx,z=from.z+dz;if(walkLine(from.x,from.z,x,z)&&!blocked(x,z,.28)){end=[x,z];break;}
   }
   if(!end)throw Error('no open native patrol test way');
   const reset=()=>{o.x=from.x;o.z=from.z;o.stuck=0;o.mv=0;r.ph=0;r.yaw.rotation.y=0;P.x=from.x+3;P.z=from.z+5;goal29(o,...end);};
   const track=()=>{const p=[];for(let n=0;n<110;n++){step29(o,1/60);p.push([o.x,o.z,o.mv,o.m,o.pi,o.inter.x,o.inter.z]);}return p;};
   const matrices=()=>{r.root.updateWorldMatrix(true,true);return [r.root,r.hips,r.legL,r.legR,r.kneeL,r.kneeR].map(x=>x.matrixWorld.elements.slice());};
   window.__npcWatch=o;window.__npcMatrices=matrices;
   SET.motion180=false;reset();const before=track();
   SET.motion180=true;reset();const after=[];const checkpoints=[];
   // Golden normalized source: CC BY 3.0, ACCAD Male1_B3_Walk, frames 48–81.
   const source=[[3, 6, 14, -17, -15, -6], [-3, 8, -58, 2, -9, 24], [-50, 13, -84, 40, -2, 16], [-56, -5, -79, 44, 19, 17], [-20, -3, -84, 21, 14, 23], [32, 5, -60, -12, 19, 16], [19, 2, 25, -11, 5, -33], [-12, 0, 90, -1, -8, -40], [32, 1, 90, -24, -9, -6], [39, -18, 75, -25, -5, -4], [15, -7, 50, -16, -9, -7], [3, 6, 14, -17, -15, -6]];
   for(let n=0;n<110;n++){
    step29(o,1/60);after.push([o.x,o.z,o.mv,o.m,o.pi,o.inter.x,o.inter.z]);
    if(n<24||!window.__captureRaw)continue;
    const t=((r.ph+Math.PI*.5)%(2*Math.PI))/(2*Math.PI)*11,i=Math.floor(t),f=t-i;
    const expected=source[i].map((v,j)=>v+(source[i+1][j]-v)*f);
    const wrap=x=>Math.atan2(Math.sin(x),Math.cos(x));
    const actual=[r.chest.rotation.y,r.chest.rotation.x,r.chest.rotation.z,r.head.rotation.y,r.head.rotation.x,r.head.rotation.z].map((v,j)=>wrap(v-window.__captureRaw[j]));
    const scale=expected.reduce((a,x,j)=>a+x*actual[j],0)/Math.max(1,expected.reduce((a,x)=>a+x*x,0));
    checkpoints.push([scale,Math.max(...actual.map((v,j)=>Math.abs(v-scale*expected[j])))]);
   }
   const sync={frames:checkpoints.length,maxError:Math.max(...checkpoints.map(x=>x[1])),minScale:Math.min(...checkpoints.map(x=>x[0])),maxScale:Math.max(...checkpoints.map(x=>x[0]))};
   const equivalent=JSON.stringify(before)===JSON.stringify(after);
   const m=matrices(),delta=Math.max(...m.flatMap((a,i)=>a.map((v,j)=>Math.abs(v-window.__npcRaw[i][j]))));
   const layers=Math.max(r.chest.quaternion.angleTo(new THREE.Quaternion().fromArray(window.__npcPose[0])),r.head.quaternion.angleTo(new THREE.Quaternion().fromArray(window.__npcPose[1])));
   const maxSpeed=Math.max(...after.map(x=>x[2]));
   window.__npc={o,r,reset};
   return {sync,start:[from.x,from.z],end,actual:after.at(-1).slice(0,3),equivalent,delta,layers,maxSpeed,alias:o.inter.label,low:LOW};
  })()""")
  print('RIG',geom,flush=True)
  assert geom['equivalent'] and geom['delta']<.0001 and geom['maxSpeed']>.8 and geom['layers']>.025 and not geom['low'],geom
  assert geom['sync']['frames']==86 and geom['sync']['maxError']<1e-8 and geom['sync']['minScale']>0,geom['sync']
  pic=ev("""(()=>{
   const {r,o,reset}=window.__npc;
   reset();for(let n=0;n<74;n++)step29(o,1/60);
   P.x=o.x;P.z=o.z+5.25;updateCamera(.016,true);
   const rr=new THREE.WebGLRenderer({preserveDrawingBuffer:true,antialias:true});
   rr.setSize(851,393);rr.toneMapping=renderer.toneMapping;rr.toneMappingExposure=renderer.toneMappingExposure;rr.outputEncoding=renderer.outputEncoding;
   const shots=[];const draw=()=>{rr.render(scene,camera);shots.push(rr.domElement.toDataURL('image/png'));};
   const variant=[r.chest.quaternion.toArray(),r.head.quaternion.toArray()];
   r.chest.quaternion.fromArray(window.__npcPose[0]);r.head.quaternion.fromArray(window.__npcPose[1]);draw();
   r.chest.quaternion.fromArray(variant[0]);r.head.quaternion.fromArray(variant[1]);draw();
   rr.dispose();rr.forceContextLoss();return shots;
  })()""")
  if os.environ.get('KM_HaldorProof'):
   proof=Path(os.environ['KM_HaldorProof']);proof.mkdir(parents=True,exist_ok=True)
   for j,x in enumerate(pic):(proof/f'haldors-walk-{j}.png').write_bytes(base64.b64decode(x.split(',')[1]))
  q.emulate_media(reduced_motion='reduce')
  q.wait_for_function("matchMedia('(prefers-reduced-motion: reduce)').matches")
  reduced=ev("""(()=>{const {o,r}=window.__npc;pose29(o,1/60);return Math.max(...[r.chest.quaternion.toArray(),r.head.quaternion.toArray()].flatMap((a,i)=>a.map((v,j)=>Math.abs(v-window.__npcPose[i][j]))));})()""")
  q.emulate_media(reduced_motion='no-preference')
  assert reduced<.00001,reduced
  inter=ev("""(()=>{const {o,r}=window.__npc;P.x=o.x;P.z=o.z;
   if(nearestInter()!==o.inter)throw Error('native station unavailable '+nearestInter()?.label);
   document.querySelector('#ctx').dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}));
   const panel=document.querySelector('#halk29'),open=HK29.talk===o&&panel?.textContent.includes('Haldor');
   const before=[o.x,o.z];step29(o,1/60);const paused=before[0]===o.x&&before[1]===o.z;
   panel.querySelector('[data-h29="x"]').click();const closed=HK29.talk!==o;
   const from=tlFree10(30,35);P.x=from.x+3;P.z=from.z+5;o.x=from.x;o.z=from.z;goal29(o,..."""+str(geom['end'])+""");const next=[o.x,o.z];step29(o,1/60);
   return {open,paused,closed,reentered:o.x!==next[0]||o.z!==next[1]};
  })()""")
  print('INTER',inter,'REDUCED',reduced,'ERRORS',errors,flush=True)
  assert all(inter.values()) and not errors,(inter,errors)
  b.close()
