#!/usr/bin/env python3
"""Real browser: same native boss attacks with visual aid off/off/on.
Two viewport/class cases; actual class rig, boss model, telegraph and hurt path.
No public data or user save touched. Run with KM_CHROME path and output dir."""
import functools,http.server,json,os,sys,threading,time
from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[2]
OUT=Path(sys.argv[1] if len(sys.argv)>1 else '/tmp/hamle850');OUT.mkdir(parents=True,exist_ok=True)
class H(http.server.SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=ROOT));srv.handle_error=lambda *a:None
threading.Thread(target=srv.serve_forever,daemon=True).start()
base=f'http://127.0.0.1:{srv.server_port}'
INIT="""{let s=77,n=0;window.__seed=v=>{s=v;n=0};window.__rn=()=>[s,n];window.__trace850=null;Math.random=()=>{if(window.__trace850)window.__trace850.push((new Error().stack||'').split('\\n').slice(2,4).join(' | '));n++;s=Math.imul(s,48271)>>>0;s^=s>>>15;return(s>>>0)/4294967296};}
localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km_exp77','3');localStorage.setItem('km2set',JSON.stringify({q:'mid',sound:false,k21cin:false,lang:'tr'}));
Element.prototype.requestFullscreen=()=>Promise.reject('test');
{const f=window.requestAnimationFrame.bind(window);window.__pause=0;window.requestAnimationFrame=c=>window.__pause?0:f(c);}"""
def rr(p,s):
 return p.evaluate('s=>window.__ev(s)',s)
def fx(p,s):
 return rr(p,'(()=>{'+s+'})()')
def ready(p,expr,t=120000):
 p.wait_for_function('s=>!!window.__ev&&__ev(s)',arg=expr,timeout=t)
opts={'args':['--no-sandbox','--no-zygote','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']}
if os.getenv('KM_CHROME'):opts['executable_path']=os.environ['KM_CHROME']
with sync_playwright() as pw,pw.chromium.launch(**opts) as browser:
 for cls,dim in [('sovalye',(900,500)),('cadi',(500,900))]:
  if os.getenv('KM_CLASS') and os.getenv('KM_CLASS')!=cls:continue
  print(cls,'launch context',flush=True)
  with browser.new_context(viewport={'width':dim[0],'height':dim[1]},is_mobile=True,has_touch=True,service_workers='block',reduced_motion='reduce' if cls=='cadi' else 'no-preference') as c:
   c.route('**/*',lambda r:r.continue_() if r.request.url.startswith(base) else r.abort());c.route_web_socket('**/*',lambda _:None)
   page=c.new_page();errors=[];page.on('pageerror',lambda e:errors.append(str(e)[:500]));page.on('console',lambda m:errors.append(m.text[:500]) if m.type=='error' and ('WebGLProgram' in m.text or 'onarım:' in m.text or 'TypeError' in m.text) else None)
   page.add_init_script(INIT);page.goto(base+'/index.html?lang=tr',wait_until='domcontentloaded',timeout=120000);print(cls,'loaded',flush=True)
   ready(page,"typeof document.querySelector('#bNew')?.onclick==='function'");print(cls,'menu ready',flush=True)
   rr(page,'window.draw850=render;render=()=>{};renderer.compile=()=>{};1')
   rr(page,f"SHIP176.pass=1;intro27Start=d=>{{d&&d();return true}};auInit();startGame(newPlayer('{cls}','850 QA',0),true);1")
   ready(page,"!!P?.rig&&MODE==='play'&&!(document.querySelector('#kmWellLoad297')?.getClientRects().length)");print(cls,'town ready',flush=True)
   rr(page,"FGOV.grace=Infinity;P.lvl=29;calcStats();enterFloor(2,77);1")
   ready(page,"Z?.kind==='dungeon'&&Z.floor===2&&!(document.querySelector('#kmWellLoad297')?.getClientRects().length)");print(cls,'floor ready',flush=True)
   page.wait_for_timeout(3000)
   rr(page,"window.__pause=1;1")
   page.wait_for_timeout(300)
   setup=fx(page,"""
   document.querySelectorAll('#kmnew,#s1intro,#dly5,.modal,#w4intro,#atl7,.xdoor').forEach(x=>x.remove());try{modalClose()}catch(e){}PANEL=null;BOON_OPEN=false;MODE='play';
   for(const e of Z.enemies){e.dead=9;e.rig?.root&&(e.rig.root.visible=false);}Z.enemies.length=0;
   let q=null,en=-1;for(let y=5;y<Z.H-5;y++)for(let x=6;x<Z.W-6;x++){let n=0;for(let i=-5;i<=5;i++)for(let j=-4;j<=4;j++)if(cellAt(Z,x+i,y+j)===0&&!blocked(x+i+.5,y+j+.5,.45))n++;if(n>en){en=n;q=[x+.5,y+.5];}}
   P.x=q[0];P.z=q[1];P.dead=false;P.hp=ST.maxHp;P.mp=ST.maxMp;P.face=0;
   const b=spawnEnemy(Z,Object.keys(BOSS)[0],P.x+1.6,P.z,0,{boss:true});b.rise=b.rise35=0;b.rise10=null;b.rig.root.position.y=0;b.spd=0;b.cd=99;b.aggro=true;
   window.q850=q;window.b850=b;
   cam.x=P.x;cam.z=P.z;cam.px=cam.pz=0;updateCamera(0,true);
   let now=performance.now();for(let i=1;i<=8;i++)loop(now+i*33);
   window.reset850=(enabled)=>{for(const o of Z.tele.slice()){if(o.g)Z.group.remove(o.g);}Z.tele.length=0;HAMLE850.S.watch.clear();HAMLE850.S.last=null;HAMLE850.S.resultT=0;HAMLE850.S.t=0;HAMLE850.S.shown=null;
    SET.hamle850=enabled;P.x=q[0];P.z=q[1];P.dead=false;P.hp=ST.maxHp;P.mp=ST.maxMp;P.es=0;P.shield=0;P.ifr=0;P.roll=0;P.rollCd=0;P.buff={};P.buffN={};P.ail={ign:0,ignD:0,chill:0,shock:0,frozen:0};
    P.pdBuff=0;PDC=0;P.busy=0;P.lastHit=9;b.dead=false;b.act=null;b.ph2=false;b.x=q[0]+1.6;b.z=q[1];b.cd=99;b.aggro=true;
    __seed(34389);const ok=doPattern(b,'slam',1.6,P.x-b.x,P.z-b.z);return ok;};
   window.state850=()=>({hp:P.hp,es:P.es,shield:P.shield,roll:P.roll,ifr:P.ifr,mp:P.mp,tele:Z.tele.map(o=>[o.shape,o.t,o.delay,o.x,o.z,o.dmg]),rn:__rn(),gold:P.gold,xp:P.xp,gear:JSON.stringify(P.eq),class:P.cls,floor:Z.floor,persist:JSON.stringify(PERSIST.map(k=>P[k])),save:localStorage.getItem(SAVEK),view:HAMLE850.S.last&&{...HAMLE850.S.last}});
   window.step850=(n,dt=.1)=>{for(let i=0;i<n;i++){updateTele(dt);HAMLE850.tick(dt);}return state850();};
   window.snap850=()=>{cam.x=P.x;cam.z=P.z;cam.px=cam.pz=0;updateCamera(0,true);updatePlayerVisual(.016);hud(.1);draw850();return 1;};
   return {room:q,boss:b.name,health:P.hp,gm:!!P.rig.gm,kg:!!P.rig.kg170,bones:P.rig.kg170?.bones?.length||P.rig.gm?.obj?.children?.length||0,weapon:!!P.rig.weapon,bossRig:!!b.rig.root,assets:Object.keys(P.eq).length};
   """)
   print(cls,'setup',setup,flush=True)
   assert setup['bossRig'] and setup['weapon'] and setup['assets']>0,setup
   # Native model loading is asynchronous; wait until real skinned armor rig attaches.
   ready(page,'!!P.rig.kg170?.bones?.length||!!P.rig.gm',t=120000)
   rig=rr(page,'({kg:!!P.rig.kg170,gm:!!P.rig.gm,bones:P.rig.kg170?.bones?.length||0})');print(cls,'real rig',rig,flush=True)
   # Freeze only the wall-clock in this test and warm native effect caches.
   # Real simulation dt still drives telegraph and hit resolution.
   rr(page,"window.qaDate850=Date.now();Date.now=()=>qaDate850;save();reset850(false);__seed(8123);step850(3);__seed(4141);step850(7);1")
   # All actual simulation trials run in ONE browser call. No timer/asset
   # callback may interleave differently between the two controls and B.
   # Lazy r147 material UUIDs must converge in two adjacent OFF controls.
   proof=fx(page,"""
     const diff=(a,b)=>Object.keys(a).filter(k=>k!=='view'&&JSON.stringify(a[k])!==JSON.stringify(b[k]));
     function trial(enabled){
       if(!reset850(enabled))throw Error('native boss attack failed');
       __seed(8123);const pre=step850(3),d=document.querySelector('#hamle850');
       const visible=!!(d&&!d.hidden&&d.getClientRects().length);
       let layout=null;if(enabled&&d){const r=d.getBoundingClientRect();layout={text:d.innerText,x:r.x,y:r.y,w:r.width,h:r.height,pointer:getComputedStyle(d).pointerEvents};}
       __seed(4141);window.__trace850=[];const end=step850(7),counts={};
       for(const s of window.__trace850)counts[s]=(counts[s]||0)+1;window.__trace850=null;
       return {pre,end,visible,layout,counts};
     }
     const controls=[];let ready=false;
     for(let i=0;i<6;i++){controls.push(trial(false));if(controls.length>1&&diff(controls.at(-2).pre,controls.at(-1).pre).length===0&&diff(controls.at(-2).end,controls.at(-1).end).length===0){ready=true;break;}}
     if(!ready)return {ready,controls};
     const variants=controls.slice(-2);variants.push(trial(true));
     return{ready,controls,variants,mismatch:[diff(variants[0].end,variants[1].end),diff(variants[1].end,variants[2].end)],preDiff:diff(variants[1].pre,variants[2].pre)};
   """)
   assert proof['ready'],('off/off not converged',[x['end']['rn'] for x in proof['controls']])
   controls,variants,mismatch=proof['controls'],proof['variants'],proof['mismatch']
   print(cls,'warm control RNG',[x['end']['rn'] for x in controls],flush=True)
   print(cls,'parity damage',[(x['pre']['hp']-x['end']['hp'],x['end']['rn']) for x in variants],'diff',mismatch,flush=True)
   print(cls,'forecast',variants[2]['layout'],flush=True)
   if mismatch!=[[],[]]:
    a,b=variants[1]['counts'],variants[2]['counts'];print('random callsite differences',[(k,a.get(k,0),b.get(k,0)) for k in set(a)|set(b) if a.get(k)!=b.get(k)],flush=True)
   assert mismatch==[[],[]] and not proof['preDiff'],(mismatch,proof['preDiff'])
   assert [v['visible'] for v in variants]==[False,False,True]
   assert variants[2]['end']['view']['kind']=='hit' and variants[2]['end']['view']['hp']>0
   box=variants[2]['layout'];assert 'Çember' in box['text'] and 'Alanı terk et' in box['text'],box
   assert 0<=box['x'] and box['x']+box['w']<=dim[0]+1 and box['y']>=0 and box['y']+box['h']<=dim[1] and box['pointer']=='none',box
   # Separate same-state off/on rendering: no game time advances, exact
   # camera and actor positions unchanged; compare object/draw budget.
   rr(page,"reset850(true);__seed(8123);step850(3);BK602.show(b850,'intro',true);snap850();1")
   before=fx(page,"SET.hamle850=false;HAMLE850.tick(.1);draw850();let n=0;scene.traverse(()=>n++);return{calls:renderer.info.render.calls,objects:n,x:P.x,z:P.z,tele:Z.tele[0].t,cam:camera.position.toArray()}")
   page.screenshot(path=str(OUT/f'{cls}_same_state_before.png'),timeout=120000)
   after=fx(page,"SET.hamle850=true;HAMLE850.tick(.1);draw850();let n=0;scene.traverse(()=>n++);return{calls:renderer.info.render.calls,objects:n,x:P.x,z:P.z,tele:Z.tele[0].t,cam:camera.position.toArray()}")
   page.screenshot(path=str(OUT/f'{cls}_same_state_after.png'),timeout=120000)
   assert before==after,(before,after)
   taunt=page.locator('#bark602.on').bounding_box();forecast=page.locator('#hamle850').bounding_box();assert taunt and forecast and (forecast['y']>=taunt['y']+taunt['height'] or forecast['y']+forecast['height']<=taunt['y'] or forecast['x']>=taunt['x']+taunt['width'] or forecast['x']+forecast['width']<=taunt['x']), (taunt,forecast)
   rr(page,'__seed(4141);step850(7);snap850();1')
   page.screenshot(path=str(OUT/f'{cls}_result.png'),timeout=120000)
   # Actual native collision movement leaves the dangerous circle before its
   # real scheduled impact. No reward, no damage and a confirmed escape.
   assert rr(page,'reset850(true)')
   rr(page,'step850(2);1')
   esc=fx(page,"moveEnt(P,-4.5,0,.3);const out=!teleHits(Z.tele[0],P.x,P.z);return {out,x:P.x,z:P.z}")
   # Some generated rooms are narrow. Move in another clear direction if
   # the first actual collision path was blocked.
   if not esc['out']:
    esc=fx(page,"P.x=q850[0];P.z=q850[1];for(const [x,z] of [[0,4.8],[0,-4.8],[-4.8,0],[5.8,0]]){P.x=q850[0];P.z=q850[1];moveEnt(P,x,z,.3);if(!teleHits(Z.tele[0],P.x,P.z))break;}return{out:!teleHits(Z.tele[0],P.x,P.z),x:P.x,z:P.z}")
   assert esc['out'],esc
   e=rr(page,'step850(8)');assert e['view']['kind']=='escape' and e['hp']==rr(page,'ST.maxHp'),e
   # Existing shield/ES branch is called natively and new label sees loss.
   rr(page,'reset850(true);P.shield=ST.maxHp*5;step850(10);1')
   ward=rr(page,'state850()');assert ward['view']['kind']=='ward' and ward['view']['ward']>0,ward
   rr(page,"PANEL='inventory';HAMLE850.tick(.1);1");assert not page.locator('#hamle850').is_visible();rr(page,'PANEL=null;1')
   assert not errors,errors
   (OUT/f'{cls}.json').write_text(json.dumps(dict(setup=setup,rig=rig,controls=[{'rn':x['end']['rn'],'damage':x['pre']['hp']-x['end']['hp']} for x in controls],variants=variants,drawBudget=[before,after],taunt=taunt,forecast=forecast,escape=e,ward=ward,errors=errors),ensure_ascii=False,indent=2))
   print(cls,'passed actual native boss slam, hit/escape/ward, HUD bounds and modal',flush=True)
