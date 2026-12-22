#!/usr/bin/env python3
"""V9-A 3. dalga: ganimet yayı, duvar arkası çerçeve, çevrilen kahraman, kemik zar, tek kopya gölgelendirici. Kullanım: dalga3.py [resim ön eki]"""
import functools,http.server,json,pathlib,sys,threading
from playwright.sync_api import sync_playwright
KOK=pathlib.Path(__file__).resolve().parents[2]
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=str(KOK)));srv.handle_error=lambda *a:None;threading.Thread(target=srv.serve_forever,daemon=True).start()
bad=[]
def ok(ad,k,ek=''): print('✔' if k else '✘',ad,ek,flush=True); k or bad.append(ad)
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader']);c=b.new_context(viewport={'width':915,'height':422},is_mobile=True,has_touch=True,service_workers='block')
    c.route('**/*',lambda r:r.continue_() if '127.0.0.1' in r.request.url else r.abort());pg=c.new_page();js=[];pg.on('pageerror',lambda e:js.append(str(e)[:200]));pg.on('console',lambda m:js.append(m.text[:200]) if m.type=='error' and 'net::' not in m.text else None)
    pg.add_init_script("try{localStorage.setItem('km2set',JSON.stringify({q:'high',sound:false,k21cin:false,lang:'tr'}));localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa')}catch(e){}")
    pg.goto(f'http://127.0.0.1:{srv.server_port}/index.html?lang=tr');ev=lambda s:pg.evaluate('s=>window.__ev(s)',s);J=lambda s:json.loads(ev('JSON.stringify(%s)'%s));W="!(document.querySelector('#kmWellLoad297')?.getClientRects().length)"
    resim=lambda n:pg.screenshot(path=sys.argv[1]+n+'.png') if len(sys.argv)>1 else None
    pg.wait_for_function("()=>typeof document.querySelector('#bNew')?.onclick==='function'",timeout=60000)
    ev("SHIP176.pass=1;intro27Start=d=>{d&&d();return true};startGame(newPlayer('sovalye','QA',0),true);1");pg.wait_for_function("()=>__ev(\"!!P?.rig&&MODE==='play'\")&&"+W,timeout=60000);pg.wait_for_timeout(800)
    ev("openPanel('inv');1");pg.wait_for_function("()=>__ev('Y673.cizim>0')",timeout=20000);n=ev("Y673.cizim");r=pg.evaluate("()=>{const r=document.querySelector('.hero673').getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2,r.x,r.width]}")
    resim('kahraman1');ust=pg.evaluate("r=>document.elementFromPoint(r[0],r[1]).className",r);pg.mouse.move(r[0],r[1]);pg.mouse.down();pg.mouse.move(r[0]+90,r[1],steps=5);pg.mouse.up();pg.wait_for_timeout(200);d=J("[Y673.cizim,Y673.aci,Y673.err,Y673.ms]")
    ok('çantada kahraman döner',d[0]>n and abs(d[1]+1.62)<.3 and not d[2],[ust,n]+d);resim('kahraman2')
    ev("closePanel();P.lvl=20;calcStats();P.hp=ST.maxHp;enterFloor(1,5);1");pg.wait_for_function("()=>__ev(\"Z?.kind==='dungeon'\")&&"+W,timeout=60000);pg.wait_for_timeout(1500)
    d=J("(()=>{const s=new Map();for(const p of renderer.info.programs){const k=p.cacheKey.replace(/,300[01],/,',E,');s.set(k,(s.get(k)||0)+1)}return [renderer.info.programs.length,[...s.values()].filter(x=>x>1).length]})()");ok('kopya gölgelendirici yok',d[0]<=175 and d[1]<=3,d)
    ev("FGOV.lv=2;fgApply();1");pg.wait_for_timeout(1500);e=J("(()=>{const s=new Map();for(const p of renderer.info.programs){const k=p.cacheKey.replace(/,300[01],/,',E,');s.set(k,(s.get(k)||0)+1)}return [renderer.info.programs.length,[...s.values()].filter(x=>x>1).length,!!composer,composer&&composer.passes.map(p=>p.enabled),composer&&composer.renderTarget1.samples,P674.fgHata||0]})()");ok('kademe düşünce yeniden derleme yok',e[1]<=3 and e[2] and e[3][1] is False and not e[5],e)
    e=J("(()=>{FGOV.lv=0;fgApply();return composer.passes.map(p=>p.enabled).concat(composer.renderTarget1.samples)})()");ok('kademe dönünce parlama ve 4x örnekleme açılır',e[1] is True and e[-1]==4,e)
    ev("for(const e of Z.enemies){e.x=1;e.z=1;e.aggro=0}SET.pick=0;window.__n=Z.ground.length;1")
    d=J("(()=>{const it=makeGear(20,3);it.unid=0;const ax=P.x+1.5,az=P.z;const o={it,x:ax,z:az,y:.6,t:0,g:new THREE.Group()};yayla08(o);let mx=0,bh=[o.g.position.x,0],k=0;while(o.vy!=null&&k++<400){const dt=1/60;o.t+=dt;o.vy-=18*dt;o.y+=o.vy*dt;if(o.sx!=null){const q=Math.min(1,o.t/o.uc);o.g.position.x=o.sx+(o.x-o.sx)*q;if(k===2)bh[1]=q}if(o.y<=0){o.y=0;o.vy=null;if(o.sek>0){bh.push(o.t/o.uc);carp08(o)}}mx=Math.max(mx,o.y)}return [mx,k,o.sek,Math.hypot(o.x-ax,o.z-az),bh]})()")
    ok('yay, sekme ve iniş',d[0]>1.5 and d[2]==-1 and d[3]<1.6 and abs(d[4][2]-1)<.08,d)
    d=J("(()=>{const n=Z.ground.length;const it=makeGear(20,4);it.unid=0;dropMilestone469(it,P.x+1,P.z);const o=Z.ground[Z.ground.length-1];window.__o=o;return [Z.ground.length-n,o.it.rar,SLOW>0]})()");pg.wait_for_timeout(500);resim('ganimet')
    pg.wait_for_function("()=>__ev('__o.vy==null')",timeout=30000);e=J("[__o.sx??null,Math.abs(__o.g.position.x-__o.x)<.01,!blocked(__o.x,__o.z,.2),__o.sek]");ok('gerçek düşüş yere oturur',d[0]==1 and e[1] and e[2] and e[3]==-1,d+e)
    ok('duvar arkası çerçeve',ev("(()=>{const W0=Z.W,ux0=camera.position.x-P.x,uz0=camera.position.z-P.z,q=Math.hypot(ux0,uz0),ux=ux0/q,uz=uz0/q;for(let a=0;a<400;a++){const x=P.x+R(-9,9),z=P.z+R(-9,9);if(blocked(x,z,.4)||!blocked(x+ux*.9,z+uz*.9,.05))continue;const e=spawnEnemy(Z,ACTS[Z.act].boss,x,z,3,{boss:true,aggro:0});e.x=x;e.z=z;e.spd=0;window.__e=e;return true}return false})()"))
    pg.wait_for_function("()=>__ev('AU684.L.some(s=>s.visible)')",timeout=15000);d=J("[AU684.L.filter(s=>s.visible).length,AU684.L.length]");ok('çerçeve açıldı',d[0]>=1 and d[1]<=3,d);resim('duvar')
    ok('sayfa hatası yok',not js,js[:3]);b.close()
print('SONUÇ:','temiz' if not bad else 'HATA '+', '.join(bad));sys.exit(bool(bad))
