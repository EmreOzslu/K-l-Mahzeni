#!/usr/bin/env python3
"""1106 · Öbür taraf: on bölüm açılır, planlar bağlantılıdır, ısır/çağır/yat ve eşyalar çalışır, Demir vurur/düşer/geri gelir, ölünce beden değişir, sonuç yazılır; ?c1106=0 kapatır.
Kullanım: python3 tools/tests/obur1106_web.py [ÇIKTI_KLASÖRÜ]"""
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
    pg=c.new_page();js=[];pg.on('pageerror',lambda e:js.append(str(e)[:200]));pg.on('console',lambda m:js.append(m.text[:200]) if 'WebGLProgram' in m.text or '1106' in m.text else None)
    pg.add_init_script("localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km2set',JSON.stringify({q:'high',sound:false,k21cin:false,lang:'tr'}));")
    pg.goto(f'http://127.0.0.1:{srv.server_port}/index.html?lang=tr'+q+'&c1078=1&c1100=1&c1105=1',wait_until='domcontentloaded',timeout=120000);ev=lambda s:pg.evaluate('s=>window.__ev(s)',s)
    pg.wait_for_function("()=>typeof document.querySelector('#bNew')?.onclick==='function'",timeout=120000)
    ev("SHIP176.pass=1;intro27Start=d=>{d&&d();return true};startGame(newPlayer('sovalye','QA',0),true);1")
    pg.wait_for_function("()=>__ev(\"!!P?.rig&&MODE==='play'\")&&"+YUK,timeout=240000)
    ev("FGOV.grace=Infinity;document.querySelectorAll('#kmnew,#s1intro,#dly5,.modal,#w4intro,#atl7,.xdoor').forEach(x=>x.remove());1");return c,pg,js,ev
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'],executable_path=os.getenv('KM_CHROME') or None)
    def jj(ev):return lambda s:json.loads(ev('JSON.stringify((()=>{'+s+'})())'))
    # zaman: kare beklemeden ilerlet; gecikmeli işler (after) aynı saatle koşar
    HAZ="""P.lvl=30;P.maxFloor=30;calcStats();P.hp=ST.maxHp;YER1097.S.bek=9999;DIVAN1099.S.bek=9999;window.A=()=>Z.an;
    window.OYNA=(s,fn)=>{const z=Z,a0=after,Q=[];after=(t,f)=>Q.push([z.an.t+t,f]);try{for(let i=0;i<s*20&&Z===z&&!z.an.bitti;i++){if(fn&&fn(z.an,i))break;TARAF1106.tik(z,.05);for(let k=Q.length-1;k>=0;k--)if(Q[k]&&Q[k][0]<=z.an.t)Q.splice(k,1)[0][1]();}}finally{after=a0;for(const q of Q)a0(.05,q[1]);}return z.an.t;};
    window.KOY=(q,dx,dy)=>{const p=freeSpot(Z,q.x+(dx||0),q.z+(dy||0));P.x=p.x;P.z=p.z;};window.INDIR=a=>{a.hrk=1;a.D.bek=0;};1"""
    c,pg,js,ev=ac(b,dok=True);J=jj(ev);pg.wait_for_timeout(1200);ev(HAZ)
    def B(i):
        pg.wait_for_function("()=>!__ev('TARAF1106.S.wip')&&"+YUK,timeout=60000);ev(f"document.querySelectorAll('#atl7,.xdoor').forEach(x=>x.remove());if(PANEL)closePanel();window.Z9=Z;TARAF1106.gir({i});1");pg.wait_for_function(f"()=>__ev('Z!==Z9&&Z.an&&Z.an.b==={i}')",timeout=60000)
    pg.wait_for_function("()=>__ev('!!SON1106.S.p')",timeout=30000);r=J("OBUR1106.yeni();const q=TOWN.inter.find(i=>i.kind==='maske1106');q.act();return[PANEL,document.querySelectorAll('#panel [data-ob6]').length,OBUR1106.rec().h.length,PERSIST.includes('k1106')]");ok('kaledeki maske pencereyi açar',r[0]=='x' and r[1]>=1 and r[2]==40 and r[3],r)
    r=J("""const O=OBUR1106,o=[];for(const b of O.B){const m=O.oku(b),z={W:m.W,H:m.H,grid:m.g},s=m.n.S[0],d=O.alan(z,s.x,s.z);for(const k in m.n)for(const q of m.n[k])if(d[(q.z|0)*m.W+(q.x|0)]<0)o.push([b.ad[0],k]);}return[O.B.length,o]""");ok('on plan, hepsi bağlantılı',r==[10,[]],r)
    ev("closePanel();1");L=[]
    for i in range(10):
        B(i);L.append(J("const a=A();OYNA(2);return[a.K.length,a.E.length,a.G.length,a.V.length,a.C.length,TARAF1106.S.err,P.rig.root.visible,Z.enemies.length]"))
        if OUT:pg.wait_for_timeout(1300);pg.screenshot(path=f'{OUT}/b{i}.png')
    ok('on bölüm hatasız kurulur',all(q[0]>=5 and q[5] is None and q[7]==0 for q in L) and L[3][2]>=3 and L[6][3]==4 and L[8][4]>8,L)
    # 1: çağır, izle, geçit
    B(0);r=J("""const a=A();const k=a.K.find(k=>k!==a.ben);KOY(k,1.2,0);OYNA(.2);TARAF1106.fiil(1);const m=k.m;KOY(a.cx,0,2.6);k.x=P.x+1;k.z=P.z;OYNA(3);const n=a.kur.length;return[m,n,TARAF1106.sag(a)]""");ok('çağrılan peşine takılır ve geçitten iner',r[0]=='gel' and r[1]>=1,r)
    # Demir: vurur, beden değişir
    r=J("""const a=A(),D=a.D;INDIR(a);OYNA(.3);const q=a.ben;KOY(D,1.2,.6);a.K.forEach(k=>{if(k!==q&&!k.indi){k.x=P.x+7;k.z=P.z;const p=freeSpot(Z,k.x,k.z);k.x=p.x;k.z=p.z;}});let c0=q.can;OYNA(9,a=>{KOY(D,1.2,.4);return a.ben!==q});return[c0,q.ol>0,a.ben!==q,a.ben.can,OBUR1106.rec().o.length]""");ok('üç vuruşta ölür, göz yanındakine geçer',r[0]==3 and r[1] and r[2] and r[3]==3 and r[4]>=1,r)
    r=J("""const a=A(),D=a.D;D.m='gez';D.is=null;KOY(D,1.5,0);a.cd=[0,0,0];TARAF1106.fiil(0);const m=D.m,k=D.kiz;OYNA(.1);return[m,k>4]""");ok('ısırınca sendeler ve sana döner',r==['sers',True],r)
    # 2: yem
    B(1);r=J("""const a=A(),D=a.D;INDIR(a);OYNA(.1);const e=a.E.find(e=>e.t==='parlak');TARAF1106.al(a,e);const y=!!a.ben.yuk;KOY(D,6,0);for(const k of a.K)if(k!==a.ben){k.x=a.X[0].x;k.z=a.X[0].z;}OYNA(.1);TARAF1106.fiil(2);const d0=a.ben.yuk;KOY({x:4,z:Z.H-6});D.kiz=0;D.h=null;let g=0;OYNA(12,()=>{if(D.m==='parlak')g=1;return g});return[y,!d0,g]""");ok('parlak şey alınır, bırakılır, Demir ona gider',r==[True,True,1],r)
    # 3: yumurta
    B(2);r=J("""const a=A(),e=a.E.find(e=>e.t==='yumurta');TARAF1106.al(a,e);KOY(a.cx,1,0);OYNA(.1);const h=ST.move;a.cd=[0,0,0];TARAF1106.fiil(2);return[h,a.nb,e.kur]""");ok('yumurta taşırken yavaşlar, geçitte iner',r==[3.1,1,1],r)
    # 4: parmaklık
    B(3);r=J("""const a=A(),g=a.G[0],D=a.D;KOY(g,3,0);g.it.act();const k=Z.grid[g.z*Z.W+g.x];INDIR(a);OYNA(.1);D.x=g.x;D.z=g.z;const y=a.G[0].f.rotation.y?[0,-1.4]:[-1.4,0];D.x+=y[0];D.z+=y[1];D.m='kapi';D.is={t:'kapi',g};D.t=1;OYNA(1.4);return[k,Z.grid[g.z*Z.W+g.x],g.d]""");ok('parmaklık iner, Demir kırar',r==[3,0,2],r)
    # 5: meşale
    B(4);r=J("""const a=A(),m=a.M[0];OYNA(.2);const v=m.l.i;m.it.act();OYNA(.2);return[v>0,m.l.i,m.on]""");ok('meşale söner',r==[True,0,0],r)
    # 6: ölülerin arası
    B(5);r=J("""const a=A(),e=a.E.find(e=>e.t==='olu'),D=a.D;KOY(e,.8,.3);OYNA(.1);a.cd=[0,0,0];TARAF1106.fiil(2);const y=!!a.ben.yat;INDIR(a);OYNA(.2);const p=freeSpot(Z,P.x+3,P.z);D.x=p.x;D.z=p.z;D.h=null;OYNA(.6);const g=D.h&&D.h.q===a.ben;P.moving=0;return[y,!g]""");ok('ölünün yanında yatınca görünmez',r==[True,True],r)
    # 7: davul
    B(6);r=J("""const a=A(),D=a.D;a.hrk=1;D.bek=0;OYNA(1);const v=a.V[0];KOY(v,1.4,0);v.it.act();D.h=null;D.sr=0;OYNA(.4);const h=D.h&&D.h.t;a.t=79.9;for(const k of a.K)if(!k.ol)k.m=k===a.ben?'ben':'ayin';OYNA(.5);return[h,!!a.acik,!!a.cx]""");ok('davul Demir’i çeker, seksen nefeste geçit açılır',r==['ses',True,True],r)
    # 8: söz
    B(7);r=J("""const a=A(),D=a.D;KOY(D,.6,3);P.moving=0;OYNA(.2);const k=a.ka;OYNA(5,(a,i)=>{if(i%8===0&&i<24){a.cd=[0,0,0];TARAF1106.fiil(i/8);}});return[k,a.sz.length,a.iz>0,!!a.kp,a.K.some(k=>k.m==='cik')]""");ok('üç kelimeden sonra yol verir',r==[1,3,True,False,True],r)
    # 9: çatlak
    B(8);r=J("""const a=A(),D=a.D,c=a.C[0];INDIR(a);OYNA(.1);D.x=c.x;D.z=c.z;D.h=null;const o=[];OYNA(1.4,()=>{o.push(D.m)});const g=Z.grid[c.z*Z.W+c.x],h=D.hz;KOY({x:4,z:Z.H-6});OYNA(21,()=>D.m!=='yok'&&D.dus&&D.t===0);return[o.includes('dus'),g,D.dus,D.m!=='yok',D.hz>h]""");ok('çatlak taşta düşer, daha hızlı geri gelir',r==[True,2,1,True,True],r)
    # 10: dip
    B(9);r=J("""const a=A(),D=a.D;a.hrk=1;OYNA(3.4);const c=a.ben.can,h=[];for(let i=0;i<3;i++){OYNA(12,()=>D.m!=='yok'&&D.m!=='olu');D.can=1;D.m='gel';D.ro=0;SON1106.yarala(Z,a,1);h.push(D.oldu);}OYNA(6);return[c,h,a.bitti]""");ok('dip: üç kere yıkılınca o gece gelmez',r[0]>=17 and r[1:]==[[1,2,3],'yen'],r)
    pg.wait_for_function("()=>__ev(\"PANEL==='x'\")",timeout=30000);r=J("const r=OBUR1106.rec();return[r.b,r.s&&r.s.k,r.s.h.length>0,document.querySelectorAll('#panel [data-ob6]').length]");ok('son yazılır',r[0]==99 and r[1]=='yen' and r[2] and r[3]==1,r)
    pg.wait_for_timeout(900);ev("document.querySelector('#panel [data-ob6=cik]').click();1")
    pg.wait_for_function("()=>__ev('Z===TOWN')",timeout=30000);pg.wait_for_timeout(500);r=J("return[document.body.classList.contains('obur1106'),!!document.querySelector('#ob6b,#ob6x'),P.rig.root.visible,ST.move>0]");ok('kaleye temiz dönüş',r==[False,False,True,True],r)
    # telefon yerleşimi ve dokunma
    ev("OBUR1106.yeni();1");B(0);KUT="const L=[...document.querySelectorAll('#ob6b button,#ob6x')].map(e=>{const r=e.getBoundingClientRect(),h=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return[r.left|0,r.top|0,r.right|0,r.bottom|0,e.contains(h)?1:0]});return[innerWidth,innerHeight,L]"
    for ad,w,h in (('yatay',844,390),('dik',390,844)):
        pg.set_viewport_size({'width':w,'height':h});pg.wait_for_timeout(1500);r=J(KUT);ok(f'tuşlar sığar ve üstleri açık: {ad} telefon',len(r[2])==4 and all(q[0]>=0 and q[1]>=0 and q[2]<=r[0] and q[3]<=r[1] and q[2]-q[0]>=44 and q[3]-q[1]>=44 and q[4] for q in r[2]),r)
        if OUT:pg.screenshot(path=f'{OUT}/{ad}.png')
    pg.wait_for_timeout(300);e0=J("A().cd=[0,0,0];A().D.bek=99;return 1");q=J(KUT)[2][1];pg.touchscreen.tap((q[0]+q[2])/2,(q[1]+q[3])/2);r=J("return A().cd[1]>0");ok('çağır tuşu dokunmayla çalışır',r)
    ev("A().cd=[0,0,0];1");pg.keyboard.press('Space',delay=150);pg.wait_for_timeout(250);r=J("return A().cd[0]>0");ok('boşluk ısırır',r)
    ev("document.querySelector('#ob6x').click();1");pg.wait_for_function("()=>__ev('Z===TOWN')",timeout=30000);r=J("return[OBUR1106.rec().b,OBUR1106.rec().h.length]");ok('ortada çıkınca bölüm durur',r==[0,40],r)
    # asıl katta tanıdık yüz
    r=J("""P.k1106.s={g:1,h:[3,4,5],k:'yen',b:9};return 1""");ev("window.RN=Math.random;1")
    ev("window.Z9=Z;enterFloor(6);1");pg.wait_for_function("()=>__ev('Z!==Z9&&Z.floor===6')",timeout=90000);pg.wait_for_function("()=>"+YUK,timeout=90000);r=J("""P.hp=9e9;for(let i=0;i<40&&!SON1106.S.ad;i++)SON1106.kat();const A=SON1106.S.ad;if(!A)return null;const n=A.e.name;A.e.hp=0;killEnemy(A.e);return[n.length>1,P.k1106.s.h.length]""");ok('sağ kalan asıl katta adıyla görünür, ölünce düşer',r==[True,2],r)
    ok('konsol temiz',not js,js[:4]);c.close()
    c,pg,js,ev=ac(b,'&c1106=0');J=jj(ev);ev(HAZ);pg.wait_for_timeout(3500);r=J("return[OBUR1106.on(),TARAF1106.gir(0),!!(SON1106.S.me&&SON1106.S.me.parent)]");ok('?c1106=0: maske yok, girilmez',r==[False,False,False],r);ok('kapalıyken konsol temiz',not js,js[:4]);c.close();b.close()
print('TEMİZ' if not hata else 'HATA: '+', '.join(hata));sys.exit(1 if hata else 0)
