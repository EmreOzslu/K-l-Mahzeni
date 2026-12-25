#!/usr/bin/env python3
"""1105 · Kalıcı mahzen: aynı kat aynı tohum ve planla açılır, gezilen yer haritada kalır, kırık/leş/sandık iz olur, boşalan salona kiracı ve yuva gelir, bırakılan eşya geri gelir, defterde plan çizilir; ?c1105=0 kapatır.
Kullanım: python3 tools/tests/kalici1105_web.py [ÇIKTI_KLASÖRÜ]"""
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
def ac(b,q='',w=844,h=390):
    c=b.new_context(viewport={'width':w,'height':h},service_workers='block');c.route('**/*',lambda r:r.continue_() if '127.0.0.1' in r.request.url else r.abort())
    pg=c.new_page();js=[];pg.on('pageerror',lambda e:js.append(str(e)[:200]));pg.on('console',lambda m:js.append(m.text[:200]) if 'WebGLProgram' in m.text or '1105' in m.text else None)
    pg.add_init_script("localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km2set',JSON.stringify({q:'high',sound:false,k21cin:false,lang:'tr'}));")
    pg.goto(f'http://127.0.0.1:{srv.server_port}/index.html?lang=tr'+q+'&c1078=1&c1100=1&c1105=1',wait_until='domcontentloaded',timeout=120000);ev=lambda s:pg.evaluate('s=>window.__ev(s)',s)
    pg.wait_for_function("()=>typeof document.querySelector('#bNew')?.onclick==='function'",timeout=120000)
    ev("SHIP176.pass=1;intro27Start=d=>{d&&d();return true};startGame(newPlayer('sovalye','QA',0),true);1")
    pg.wait_for_function("()=>__ev(\"!!P?.rig&&MODE==='play'\")&&"+YUK,timeout=240000)
    ev("FGOV.grace=Infinity;document.querySelectorAll('#kmnew,#s1intro,#dly5,.modal,#w4intro,#atl7,.xdoor').forEach(x=>x.remove());1");return c,pg,js,ev
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'],executable_path=os.getenv('KM_CHROME') or None)
    def jj(ev):return lambda s:json.loads(ev('JSON.stringify((()=>{'+s+'})())'))
    HAZ="""P.lvl=30;P.maxFloor=60;calcStats();P.hp=ST.maxHp;YER1097.S.bek=9999;DIVAN1099.S.bek=9999;P.atl7={};for(let i=0;i<50;i++)P.atl7[i]='katedral';
    window.PL=()=>Z.rooms.map(o=>[o.x,o.y,o.w,o.h].join()).join('|');window.GEZ=()=>{const z=Z,K=KALICI1105;for(const o of z.rooms.slice(0,5))for(let y=o.y;y<o.y+o.h;y++)for(let x=o.x;x<o.x+o.w;x++)z.seen[y*z.W+x]=1;let k=0;for(const b of z.brk.slice())if(!b.dead&&b.kind==='urn'&&k<8){breakProp(b);k++;}const e=z.enemies.filter(e=>!e.dead&&!e.guard&&[1,2,3].includes(K.oda(z,e.x,e.z)));for(const q of e){q.hp=0;killEnemy(q);}for(const i of[1,2,3])K.S.kr[i]=Math.max(3,K.S.kr[i]||0);return[k,e.length];};
    window.INI=(f,g,t)=>{if(g)CK1078.rec().g+=g;P.hp=ST.maxHp;P.dead=false;t?enterFloor(f,t):enterFloor(f);document.querySelector('#atl7')?.remove();return Z.floor===f;};1"""
    def inis(pg,ev):
        def I(f,g=0,t=''):  # iniş yükleme perdesinin arkasında, gecikmeli kurulur
            pg.wait_for_function("()=>"+YUK,timeout=240000);ev(f"window.Z9=Z;INI({f},{g}{','+str(t) if t else ''});1");pg.wait_for_function(f"()=>__ev('Z!==Z9&&Z.floor==={f}')",timeout=240000);ev("P.hp=9e9;1")
        return I
    c,pg,js,ev=ac(b);J=jj(ev);I=inis(pg,ev);pg.wait_for_timeout(1200);ev(HAZ);I(2)
    I(18);r=J("""const s=Z.seed,p=PL();window.P0=p;window.T0=s;const q=GEZ();Z.inter.filter(i=>i.kind==='chest').slice(0,1).forEach(i=>i.used=true);const it=makeGear(20,3);it.lock=1;it._k=1;const o=Z.rooms[4];dropItem(it,o.cx+.5,o.cy+.5);window.IT=it;window.S0=Z.seen.reduce((a,b)=>a+b,0);KALICI1105.S.son='Kat Bekçisi';ON.emit('die');return q""");I(19);r=[r]+J("""const v=KALICI1105.rec().d[18];return[v.s===T0,v.k.length,v.o.length,Object.keys(v.r).length,v.e.length,v.u.length,KALICI1105.S.err]""")
    ok('çıkarken kat yazılır: kırık, ölü, boş salon, eşya, ölüm yeri',r[1] and r[2]>=r[0][0] and r[3]>=min(64,r[0][1]) and r[4]==3 and r[5]==1 and r[6]==1 and r[7] is None,r)
    I(18,1);r=J("""const v=KALICI1105.S.v,z=Z,L=[1,2,3].map(i=>z.enemies.filter(e=>!e.dead&&e.kir1105===i));return[z.seed===T0,PL()===P0,z.seen.reduce((a,b)=>a+b,0)>=S0*.95,!!KIRACI1105.S.ag,z.brk.filter(b=>b.kind==='urn').length,L.map(l=>[l.length,new Set(l.map(e=>e.t)).size]),KIRACI1105.S.yuva.length,z.ground.filter(o=>o.it&&o.it.id===IT.id).length,z.inter.some(i=>i.kind==='oldu1105'),KALICI1105.S.err]""")
    ok('iki gün sonra: aynı tohum, aynı plan, açık harita, izler, salonda tek tür leşçil, eşya yerinde',r[0] and r[1] and r[2] and r[3] and all(q[0]>=3 and q[1]==1 for q in r[5]) and r[6]==0 and r[7]==1 and r[8] and r[9] is None,r)
    I(17);I(18,6);r=J("""const v=KALICI1105.S.v,z=Z,y=KIRACI1105.S.yuva;return[y.length,y.map(q=>cellAt(z,q.x|0,q.z|0)),Object.keys(v.r).filter(i=>v.r[i][1]).length,z.ground.filter(o=>o.it&&o.it.id===IT.id).length,KALICI1105.S.tas.map(t=>[t.it.id===IT.id,t.e.rar]),KIRACI1105.S.H.length,KALICI1105.S.err]""")
    ok('bir hafta sonra: kiracı yerleşmiş, yuva yerde, eşya birinin sırtında',r[0]>=1 and all(q==0 for q in r[1]) and r[2]>=2 and r[3]==0 and r[4]==[[True,2]] and r[5]>=2 and r[6] is None,r)
    r=J("""const t=KALICI1105.S.tas[0].e;t.hp=0;killEnemy(t);return[Z.ground.filter(o=>o.it&&o.it.id===IT.id).length,KALICI1105.S.tas.length]""");ok('taşıyan ölünce eşya bir kez geri düşer',r==[1,0],r)
    if OUT:pg.wait_for_function("()=>"+YUK,timeout=240000);ev("for(const e of Z.enemies)e.gone=1;const y=KIRACI1105.S.yuva[0];P.x=y.x+2.8;P.z=y.z+2.6;1");pg.wait_for_timeout(1500);pg.screenshot(path=f'{OUT}/yuva.png')
    r=J("""const y=KIRACI1105.S.yuva[0],z=Z,v=KALICI1105.S.v;for(const e of z.enemies)e.gone=1;const n=z.ground.length;y.it.act();const a=[y.it.used,y.m.visible,v.r[y.i][1],v.r[y.i][2]];window.YI=y.i;return a""");I(16);I(18,1);r+=J("""return[Z.enemies.filter(e=>!e.dead&&EKO1078.sirad(e)&&KALICI1105.oda(Z,e.x,e.z)===YI).length,KIRACI1105.S.yuva.some(q=>q.i===YI)]""")
    ok('yuva dağıtılınca o salon boş kalır',r[0] is True and r[1] is False and r[2]=='' and r[3]==1 and r[4]<=2 and r[5] is False,r)
    I(20);I(22,0,12345);r=J("""const a=KALICI1105.S.v;const f=[...Array(60)].map((_,i)=>i+1).find(f=>floorFF(f)===FLOORS_PER_ACT);const t=KALICI1105.tohum(f);return[a===null,t===undefined,!KALICI1105.rec().d[22]]""");ok('verilmiş tohum ve patron katı karışmaz',r==[True,True,True],r)
    r=J("""const K=KALICI1105,R=K.rec(),v=R.d[18];for(let i=100;i<150;i++)R.d[i]=Object.assign(JSON.parse(JSON.stringify(v)),{g:i-100});return 1""");I(21);r=J("""const R=KALICI1105.rec();const n=Object.keys(R.d).length,b=JSON.stringify(P.k1105).length;for(let i=100;i<150;i++)delete R.d[i];for(const i of[3,4])R.d[i]=R.d[21];return[n,b]""");ok('kayıt 40 katla sınırlı ve küçük',r[0]==40 and r[1]<130000,r)
    ev("goTown();1");pg.wait_for_function("()=>__ev('Z===TOWN')",timeout=60000);pg.wait_for_function("()=>"+YUK,timeout=240000);pg.wait_for_timeout(600)
    KUT="const p=document.querySelector('#panel .kt11'),R=p.getBoundingClientRect(),B=[...p.querySelectorAll('button')].map(b=>b.getBoundingClientRect());return[Math.round(R.left),Math.round(Math.max(R.right,...B.map(q=>q.right))),innerWidth,Math.round(Math.min(...B.map(q=>q.height))),p.querySelectorAll('[data-ktf]').length]"
    for ad,w,h in (('yatay',844,390),('dik',390,844)):
        pg.set_viewport_size({'width':w,'height':h});pg.wait_for_timeout(700);ev("DEF1078.ac('katlar');1");pg.wait_for_timeout(700);r=J(KUT);ok(f'defter sığar: {ad} telefon',r[0]>=0 and r[1]<=r[2]+1 and r[3]>=44 and r[4]>=5,r)
        if OUT:pg.screenshot(path=f'{OUT}/{ad}.png')
    r=J("""const c=document.querySelector('#panel [data-ktf="18"] canvas'),d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let n=0;for(let i=3;i<d.length;i+=4)if(d[i])n++;P.gold=1e9;document.querySelector('#panel [data-ktf="18"]').click();document.querySelector('#panel [data-kt=goc]').click();const s=KALICI1105.rec().s[18];document.querySelector('#panel [data-kt=evet]').click();return[n/(c.width*c.height)>.05,s>0,KALICI1105.rec().s[18]===undefined,P.gold<1e9,!document.querySelector('#panel [data-ktf="18"]')]""");ok('plan çizilir, galeri göçertilir',r==[True]*5,r)
    ok('kayıt alanı',J("return PERSIST.includes('k1105')"));ok('konsol temiz',not js,js[:4]);c.close()
    c,pg,js,ev=ac(b,'&c1105=0');J=jj(ev);I=inis(pg,ev);ev(HAZ);I(18);ev('window.SA=Z.seed;1');I(19);I(18);r=J("DEF1078.ac();return[SA!==Z.seed,KALICI1105.S.v,!!document.querySelector('[data-ck8=katlar]')]");ok('?c1105=0: tohum rastgele, sekme yok',r==[True,None,False],r);ok('kapalıyken konsol temiz',not js,js[:4]);c.close();b.close()
print('TEMİZ' if not hata else 'HATA: '+', '.join(hata));sys.exit(1 if hata else 0)
