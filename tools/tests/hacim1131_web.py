#!/usr/bin/env python3
"""1131 · Hacimli kül: alan kurulur, yürüyen açar, kendiliğinden kapanır, kaydırmada iz yerinde kalır, duvarda kül yoktur, kademe ve ?c1131=0 kapatır.
Kullanım: python3 tools/tests/hacim1131_web.py [ÇIKTI_KLASÖRÜ]"""
import sys,os,io,re,json,functools,http.server,threading
from playwright.sync_api import sync_playwright
from PIL import Image
KOK=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../..');OUT=sys.argv[1] if len(sys.argv)>1 else None;hata=[]
def ok(ad,v,ek=''):
    print('✔' if v else '✘',ad,ek,flush=True)
    if not v:hata.append(ad)
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=KOK));srv.handle_error=lambda *a:None;threading.Thread(target=srv.serve_forever,daemon=True).start()
YUK="!(document.querySelector('#kmWellLoad297')?.getClientRects().length)"
def ac(b,q='',w=844,h=390,dok=False):
    c=b.new_context(viewport={'width':w,'height':h},service_workers='block',has_touch=dok);c.route('**/*',lambda r:r.continue_() if '127.0.0.1' in r.request.url else r.abort())
    pg=c.new_page();js=[];pg.on('pageerror',lambda e:js.append(str(e)[:200]));pg.on('console',lambda m:js.append(m.text[:200]) if 'WebGLProgram' in m.text or '1131' in m.text else None)
    pg.add_init_script(("localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km2set',JSON.stringify({q:'high',sound:false,k21cin:false,lang:'__L__'}));").replace('__L__','en' if 'lang=en' in q else 'tr'))
    pg.goto(f'http://127.0.0.1:{srv.server_port}/index.html?lang='+('en' if 'lang=en' in q else 'tr')+q.replace('&lang=en',''),wait_until='domcontentloaded',timeout=120000);ev=lambda s:pg.evaluate('s=>window.__ev(s)',s)
    pg.wait_for_function("()=>typeof document.querySelector('#bNew')?.onclick==='function'",timeout=120000)
    ev("SHIP176.pass=1;intro27Start=d=>{d&&d();return true};startGame(newPlayer('sovalye','QA',0),true);1")
    pg.wait_for_function("()=>__ev(\"!!P?.rig&&MODE==='play'\")&&"+YUK,timeout=240000)
    ev("FGOV.grace=Infinity;document.querySelectorAll('#kmnew,#s1intro,#dly5,.modal,#w4intro,#atl7,.xdoor').forEach(x=>x.remove());1");return c,pg,js,ev
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'],executable_path=os.getenv('KM_CHROME') or None)
    def jj(ev):return lambda s:json.loads(ev('JSON.stringify((()=>{'+s+'})())'))
    YUR="""window.YUR=(dx,dz,n)=>{const H=HACIM1131;let k=0;for(let i=0;i<n;i++){const x=P.x+dx,z=P.z+dz;if(cellAt(Z,Math.floor(x+Math.sign(dx)*.5),Math.floor(z+Math.sign(dz)*.5))!==0)break;P.x=x;P.z=z;k++;H.S.acc=1;H.tik(.033);}return k;};window.BEK=n=>{for(let i=0;i<n;i++){HACIM1131.S.acc=1;HACIM1131.tik(.033);}};window.ORT=(x,z,r)=>{const H=HACIM1131;let d=0,b=0;for(let j=-9;j<=9;j++)for(let i=-9;i<=9;i++){const X=Math.round(x/H.Q-.5)+i,Y=Math.round(z/H.Q-.5)+j;if(Math.hypot((X+.5)*H.Q-x,(Y+.5)*H.Q-z)>r)continue;const k=H.ix(X,Y);d+=H.D[k];b+=H.B[k];}return b?d/b:-1;};1"""
    def kat(pg,ev,f):
        ev("P.atl7={};for(let i=0;i<60;i++)P.atl7[i]='katedral';P.lvl=30;P.maxFloor=250;calcStats();P.hp=ST.maxHp;P.ifr=9e9;window.KF=Z;enterFloor(%d)"%f)
        pg.wait_for_function("()=>__ev('Z!==KF&&HACIM1131.S.z===Z')&&"+YUK,timeout=240000);pg.wait_for_timeout(800)
        ev("for(const e of Z.enemies)if(e.rig)e.rig.root.visible=false;Z.enemies.length=0;document.querySelectorAll('#atl7,.modal,#dly5').forEach(x=>x.remove());"+YUR)
        ev("""(()=>{const r=Z.rooms||[];let b=null,m=-1;for(const q of r){const p=freeSpot(Z,q.cx,q.cy);let o=0;while(o<14&&cellAt(Z,Math.floor(p.x+o+1),Math.floor(p.z))===0)o++;let l=0;while(l<14&&cellAt(Z,Math.floor(p.x-l-1),Math.floor(p.z))===0)l++;if(o+l>m){m=o+l;b=[p.x-l+1.5,p.z];}}P.x=b[0];P.z=b[1];HACIM1131.S.acc=1;HACIM1131.tik(.033);BEK(120)})()""")
    c,pg,js,ev=ac(b,w=1000,h=560);J=jj(ev);kat(pg,ev,9)
    r=J("const H=HACIM1131;let duv=0,zem=0,t=0;for(let y=H.S.oz;y<H.S.oz+H.N;y++)for(let x=H.S.ox;x<H.S.ox+H.N;x++){const w=cellAt(Z,Math.floor((x+.5)*H.Q),Math.floor((y+.5)*H.Q))===0,d=H.D[H.ix(x,y)];if(w){zem++;t+=d;}else if(d>0)duv++;}return [H.S.err,H.S.m.visible,duv,zem,t/zem]")
    ok('alan kurulu, duvarda kül yok',r[0] is None and r[1] and r[2]==0 and r[3]>300 and .15<r[4]<1.1,r)
    r=J("const x=P.x,z=P.z,n=YUR(.17,0,60),m=[P.x-1.6,P.z],a=ORT(m[0],m[1],.5);BEK(8);const b=ORT(m[0],m[1],.5),k=ORT(m[0],m[1]+1.3,.4);window.IZ=m;return [n,a,b,k]")
    ok('yürüyen açar, kül iki yana yığılır',r[0]>14 and r[1]<.55 and r[3]>r[1]+.3,r)
    pg.wait_for_timeout(900)
    if OUT:pg.screenshot(path=f'{OUT}/0_iz.png')
    r=J("const a=ORT(IZ[0],IZ[1],.5);P.z+=.01;P.x-=1.7;HACIM1131.S.yv.clear();BEK(1);const b=ORT(IZ[0],IZ[1],.5);BEK(420);return [a,b,ORT(IZ[0],IZ[1]+.0,.5)]")
    ok('alan kayınca iz yerinde, sonra kapanır',abs(r[0]-r[1])<.12 and r[2]>.8,r)
    r=J("const H=HACIM1131,g=freeSpot(Z,P.x+2,P.z),a=ORT(g.x,g.z,.6);ON.emit('kill',{x:g.x,z:g.z,d:{},t:'iskelet',rar:0});BEK(6);const b=ORT(g.x,g.z,.6);let e=0;for(const v of H.D)if(!(v>=0&&v<=1.36))e++;return [a,b,e,H.S.ms]")
    ok('ölüm külü savurur, değerler sınırda',r[1]<r[0]-.3 and r[2]==0,r);print('  işlemci',r[3],'ms/adım')
    r=J("const g=renderer.getContext(),px=new Uint8Array(4),f=()=>{const t=performance.now();render();g.readPixels(0,0,1,1,g.RGBA,g.UNSIGNED_BYTE,px);return performance.now()-t;},A=[],B=[],m=HACIM1131.S.m;for(let i=0;i<9;i++){m.visible=true;A.push(f());m.visible=false;B.push(f());}m.visible=true;const o=L=>L.sort((a,b)=>a-b)[4];return [o(A),o(B)]")
    ok('kare maliyeti yazılım çiziminde %12 altında',r[0]<r[1]*1.12,r)
    r=J("const l=FGOV.lv;FGOV.lv=2;HACIM1131.tik(.033);const a=HACIM1131.S.m.visible;FGOV.lv=1;HACIM1131.tik(.033);const b=[HACIM1131.S.m.visible,HACIM1131.S.U.s.value];FGOV.lv=l;return [a,b]");ok('kademe inince kapanır',r==[False,[True,3]],r)
    ok('hata yok',J("return HACIM1131.S.err") is None and not [x for x in js if '1131' in x or 'WebGL' in x],js[:3])
    ev("switchZone(TOWN,{x:30,z:33});HACIM1131.tik(.033);1");ok('kasabada yok',ev("!HACIM1131.S.m.visible"));c.close()
    for f in ((57,93) if OUT else ()):
        c,pg,js,ev=ac(b,w=1000,h=560);kat(pg,ev,f);ev("YUR(.17,0,60);BEK(3)");pg.wait_for_timeout(1200);pg.screenshot(path=f'{OUT}/k{f}.png');print('  kat',f,ev("JSON.stringify([Z.act,HACIM1131.S.err,HACIM1131.S.lvl])"));c.close()
    c,pg,js,ev=ac(b,'&c1131=0');ev("P.atl7={1:'katedral'};P.maxFloor=30;window.KF=Z;enterFloor(9)");pg.wait_for_function("()=>__ev('Z!==KF')",timeout=120000);pg.wait_for_timeout(2500);ok('?c1131=0 kapatır',ev("!HACIM1131.S.m"));c.close();b.close()
print('TEMİZ' if not hata else 'KIRMIZI: '+', '.join(hata));sys.exit(1 if hata else 0)
