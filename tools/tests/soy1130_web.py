#!/usr/bin/env python3
"""1130 · Üç kuşak: pervaz, yaş, çırak, gerçek işten ders, devirde eşya kaybı yok, yanında inen çırak, atanın işareti; ?c1130=0 kapatır.
Kullanım: python3 tools/tests/soy1130_web.py [ÇIKTI_KLASÖRÜ]"""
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
    pg=c.new_page();js=[];pg.on('pageerror',lambda e:js.append(str(e)[:200]));pg.on('console',lambda m:js.append(m.text[:200]) if 'WebGLProgram' in m.text or '1130' in m.text else None)
    pg.add_init_script(("localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km2set',JSON.stringify({q:'high',sound:false,k21cin:false,lang:'__L__'}));").replace('__L__','en' if 'lang=en' in q else 'tr'))
    pg.goto(f'http://127.0.0.1:{srv.server_port}/index.html?lang='+('en' if 'lang=en' in q else 'tr')+q.replace('&lang=en',''),wait_until='domcontentloaded',timeout=120000);ev=lambda s:pg.evaluate('s=>window.__ev(s)',s)
    pg.wait_for_function("()=>typeof document.querySelector('#bNew')?.onclick==='function'",timeout=120000)
    ev("SHIP176.pass=1;intro27Start=d=>{d&&d();return true};startGame(newPlayer('sovalye','QA',0),true);1")
    pg.wait_for_function("()=>__ev(\"!!P?.rig&&MODE==='play'\")&&"+YUK,timeout=240000)
    ev("FGOV.grace=Infinity;document.querySelectorAll('#kmnew,#s1intro,#dly5,.modal,#w4intro,#atl7,.xdoor').forEach(x=>x.remove());1");return c,pg,js,ev
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'],executable_path=os.getenv('KM_CHROME') or None)
    def jj(ev):return lambda s:json.loads(ev('JSON.stringify((()=>{'+s+'})())'))
    c,pg,js,ev=ac(b,w=1200,h=760);J=jj(ev);J0=0
    def bek(s,t=60000):
        try:pg.wait_for_function("()=>__ev("+json.dumps('!!('+s+')')+")",timeout=t)
        except Exception:
            print('BEKLEME',s,ev("JSON.stringify([MODE,PANEL,P.dead,Z&&Z.floor,T,SOY1130.F.z===Z,SOY1130.F.ik,SOY1130.F.fl,P.fl,KALE1130.S.err,[...document.body.children].filter(e=>e.id&&e.getClientRects().length).map(e=>e.id).join()])"),flush=True)
            if OUT:pg.screenshot(path=f'{OUT}/x_takili.png')
            raise
    def sahne():
        for _ in range(25):
            q=pg.query_selector('text=Geç »')
            if q and q.is_visible():q.click(force=True)
            elif ev("Z===TOWN&&MODE==='play'&&!!KALE1130.S.me"):return
            pg.wait_for_timeout(700)
    sahne();ok('pervaz kalede, soy başlamadan',ev('!!KALE1130.S.me&&!P.k1130&&KALE1130.S.me.parent===TOWN.group'))
    r=J("const L=[];for(const n of TOWN.npcs||[])L.push(Math.hypot(n.x-KALE1130.S.p.x,n.z-KALE1130.S.p.z));return [Math.min(...L),TOWN.inter.filter(i=>i.kind==='pervaz1130').length]")
    ok('sakinle çakışmaz, tek düğme',(r[0] is None or r[0]>.8) and r[1]==1,r)
    ev("P.atl7={};for(let i=0;i<20;i++)P.atl7[i]='katedral';P.lvl=30;P.maxFloor=30;calcStats();P.hp=ST.maxHp;const q=KALE1130.S.p;P.x=q.x+1;P.z=q.z+3;1")
    m0=J("return ST.move||0");ev("openX('soy1130')");pg.wait_for_timeout(1000)
    if OUT:pg.screenshot(path=f'{OUT}/0_bos.png')
    pg.click('[data-s4=bas]');pg.wait_for_timeout(500);r=J("return [P.k1130.k,SOY1130.yas(P.k1130),document.querySelectorAll('[data-s4=al]').length,PANEL]")
    ok('ilk çentik ve üç aday',r[0]==1 and r[1]==27 and r[2]==3 and r[3]=='x',r)
    r=J("const L=P.k1130.aday||[];return [new Set(L.map(a=>a.ad)).size,new Set(L.map(a=>a.huy)).size,new Set(L.map(a=>a.kok)).size]");ok('adaylar birbirinden farklı',r==[3,3,3],r)
    pg.wait_for_timeout(500);pg.click('[data-s4=al][data-n="1"]');pg.wait_for_timeout(500);ok('çırak alındı',J("return !!P.k1130.c&&P.k1130.c.n.length===1&&!P.k1130.c.ders.length"))
    ok('yapmadığını öğretemezsin',J("return Object.keys(SOY1130.DERS).every(k=>!SOY1130.ogret(k))"))
    ev('closePanel()');bek("KALE1130.S.K.length===1");r=J("const k=KALE1130.S.K[0];return [k.rig.root.scale.y,P.rig.root.scale.y,k.rig.root.position.y]");ok('çırak ayakta, senden kısa',r[0]<r[1]*.9 and abs(r[2])<.1,r)
    # gerçek kat: işler oyunun kendi olaylarından
    ev("SOY1130.F.fl=-1;enterFloor(9)");bek("Z&&Z.floor===9&&!Z.boss&&SOY1130.F.z===Z",90000);pg.wait_for_function('()=>'+YUK,timeout=90000)
    r=J("""P.ifr=9e9;P.hp=ST.maxHp;const F=SOY1130.F;F.t0=-9;F.h=0;P.k1130.h.y={};P.k1130.h.kil=0;F.ik=0;F.k=0;const p=()=>freeSpot(Z,P.x+3,P.z+3);let n=0;for(let i=0;i<44;i++){let e=Z.enemies.find(e=>!e.dead&&!e.boss&&!e.friend);if(!e){const s=p();spawnEnemy(Z,'iskelet',s.x,s.z,0);e=Z.enemies.find(e=>!e.dead&&!e.boss);}if(!e)break;e.x=P.x+1;e.z=P.z;e.hp=0;killEnemy(e,null,{dx:0,dz:1,over:0,force:1,el:'phys'});n++;}
     const y0=Object.assign({},P.k1130.h.y);SOY1130.katBitti();return [n,F.k,y0,P.k1130.h.y,P.k1130.h.kil]""");y=r[3]
    ok('öldürme, yarasız, susuz, uzun, kalabalık sayıldı',r[0]>=40 and y.get('yarasiz')==1 and y.get('susuz')==1 and y.get('uzun')==1 and y.get('kalabalik',0)>=2 and r[4]>=40,r)
    ev("P.ifr=0;const f=P.fl[0];P.hp=ST.maxHp*.4;SOY1130.F.z=Z;SOY1130.F.ik=0;P.inv.push(Object.assign(makeGear(30,4),{rar:4}));1");pg.wait_for_timeout(1500);ev("P.fl[0]=2;1");bek("SOY1130.F.fl>=0");ev("flask(0)");bek("SOY1130.F.ik>=1")
    ok('şişe ve kıymetli eşya görüldü',J("return (P.k1130.h.y.goz||0)>=1"))
    r=J("const y=P.k1130.h.y;const b=y.patron||0,s=freeSpot(Z,P.x+3,P.z+3);ON.emit('kill',{boss:true,name:'Sınama Beyi',t:'iskelet',d:{},x:s.x,z:s.z,rar:0,r:.5});return [b,y.patron||0,P.k1130.h.pat]")
    ok('patron ata kaydına yazıldı',r[1]==r[0]+1 and r[2][-1]==[9,'Sınama Beyi'],r)
    r=J("P.k1130.h.y.patron=2;const T=[SOY1130.ogret('yarasiz'),SOY1130.ogret('uzun')];for(let i=0;i<3;i++)CK1078.tik();T.push(P.k1130.c.ders.slice(),P.k1130.c.q);return T");ok('ders bir seferde tek, üç katta biter',r[0] and not r[1] and r[2]==['yarasiz'] and r[3] is None,r)
    # yanında iner
    r=J("const Y=SOY1130,q=P.k1130;while(Y.cyas(q.c)<16)CK1078.tik();const a=Y.yansin();KALE1130.indir();const m=Z.allies.find(a=>a.cr1130);return [a,!!m,m&&m.max>0,Z.allies.filter(a=>a.cr1130).length,m&&m.rig.root.scale.y]");ok('on beşinden sonra yanında iner',r[0] and r[1] and r[2] and r[3]==1,r)
    pg.wait_for_timeout(1500)
    if OUT:pg.screenshot(path=f'{OUT}/1_yaninda.png')
    ev("Z.allies.find(a=>a.cr1130).hp=0;1");bek("P.k1130.c&&P.k1130.c.yarali");r=J("return [P.k1130.c.yan,SOY1130.yarali(P.k1130),SOY1130.devri(P.k1130).length>0]");ok('ilk düşüş yaralar, ölmez',r[0]==0 and r[1] and r[2],r)
    # devir
    ev("switchZone(TOWN,{x:30,z:33})");bek("Z===TOWN");sahne()
    r=J("""const Y=SOY1130,q=P.k1130;while(Y.yas(q)<43||Y.yarali(q))CK1078.tik();const mk=s=>{const i=makeGear(30,2,s);return i};for(const s of ['helm','gloves','boots','belt'])if(!P.eq[s])P.eq[s]=mk(s);const say=()=>{let n=0;for(const k in P.eq)if(P.eq[k])n++;n+=P.inv.filter(Boolean).length+P.stash.length;for(const a of q.a)n+=Object.keys(a.eq||{}).length;return n;};window.SAY=say;
     const n0=say(),l0=P.lvl,g0=P.gold,ad=P.name,yeni=q.c.ad;const v=Y.devret();return [v,n0,say(),l0===P.lvl,g0===P.gold,ad,P.name,yeni,q.a[0]&&Object.keys(q.a[0].eq||{}).length,q.k,q.ders,!!P.eq.weapon,!!P.eq.helm]""")
    ok('devir: ad değişir, eşya sayısı aynı, seviye ve altın durur',r[0] and r[1]==r[2] and r[3] and r[4] and r[6]==r[7]!=r[5] and r[8]>=4 and r[9]==2 and r[10].get('yarasiz')==1 and r[11] and not r[12],r)
    r=J("SOY1130.F.iz=null;P.k1130.og=0;calcStats();const a=SOY1130.hasar();const w=P.eq.weapon;P.eq.weapon=null;calcStats();const b=SOY1130.hasar();P.eq.weapon=w;calcStats();return [a,b,w.yad1130]");ok('yadigâr eski sahibini bilir',abs(r[0]/r[1]-1.02)<1e-6 and r[2]==['QA'],r)
    ev("KALE1130.S.im=null;KALE1130.ben();KALE1130.kisiler();P.x=KALE1130.S.p.x+.5;P.z=KALE1130.S.p.z+3.2;1");bek("KALE1130.S.K.some(k=>k.t==='a')");pg.wait_for_timeout(2500)
    if OUT:pg.screenshot(path=f'{OUT}/2_ata.png')
    r=J("const k=KALE1130.S.K.find(k=>k.t==='a');k.im.act();const h=k.rig.hairM&&k.rig.hairM.material.color.getHex(),p=P.rig.hairM&&P.rig.hairM.material;return [P.k1130.og>0,h!=null,Math.abs(k.rig.root.position.y)<.1,!!(p&&p.sac1130)]");ok('eski kahraman ayakta, saçı kırlaşmış, öğüt verir',all(r),r)
    pg.wait_for_timeout(600);ev("DLG&&(DLG.q.length=0);document.querySelectorAll('#dlg').forEach(x=>x.click());openX('soy1130')");pg.wait_for_timeout(1000)
    if OUT:pg.screenshot(path=f'{OUT}/3_devir.png')
    r=J("const s=P.stash;const y=[];while(P.stash.length<STASH_MAX)P.stash.push({kind:'gear',name:'dolgu',dol:1});while(invCnt()<INV_MAX)P.inv.push({kind:'gear',name:'dolgu',dol:1});for(let i=0;i<12;i++)CK1078.tik();const d=Object.keys(P.k1130.a[0].eq||{}).length;P.stash=P.stash.filter(i=>!i.dol);P.inv=P.inv.filter(i=>!i||!i.dol);CK1078.tik();return [d,P.k1130.a[0].eq,SAY()]");ok('yer yoksa zırh bekler, yer açılınca eksiksiz döner',r[0]>=4 and r[1] is None,r)
    r=J("const Y=SOY1130;Y.al(0);P.k1130.c.yarali=1;const n=P.k1130.c.ad;KALE1130.dustu();return [P.k1130.c,P.k1130.olen,n]");ok('ikinci düşüş öldürür, çentiği kararır',r[0] is None and r[1][0][2]==r[2],r)
    # atanın işareti
    ev("P.k1130.a[0].h.pat=[[13,'Sarnıç Anası']];P.k1130.a[0].h.kat=40;enterFloor(12)");bek("Z&&Z.floor===12&&KALE1130.S.iz",90000)
    r=J("calcStats();const i=KALE1130.S.iz,s=freeSpot(Z,P.x+3,P.z+3),e=spawnEnemy(Z,'iskelet',s.x,s.z,0),o=()=>{const C={m:1};for(const h of ON._.preHit)if(h.ad==='soy1130'||h.id==='soy1130'||String(h.fn).includes('HS!==1'))h.fn(e,uS()||{},C);return C.m;};const a=o();i.it.act();return [o()/a,i.it.used,Z.inter.includes(i.it)]");ok('atanın durduğu katta işaret ve güç',abs(r[0]-1.08)<1e-6 and r[1],r)
    r=J("const Y=SOY1130,q=P.k1130;for(let i=0;i<90&&!q.a[0].ol;i++)CK1078.tik();const o=q.a[0].ol;save();return [o>0,P.k1130.a.length,KALE1130.S.err]");ok('eski kahraman yaşlılıktan ölür, hata yok',r[0] and r[2] is None,r)
    ev("switchZone(TOWN,{x:30,z:33})");bek("Z===TOWN");sahne();ev("P.x=KALE1130.S.p.x+.5;P.z=KALE1130.S.p.z+3.2;1");bek("!KALE1130.S.K.some(k=>k.t==='a')");pg.wait_for_timeout(1500)
    pg.wait_for_function('()=>'+YUK,timeout=90000);pg.wait_for_timeout(1500)
    if OUT:pg.screenshot(path=f'{OUT}/4_tas.png')
    ok('1130 sayfa hatası yok',not [x for x in js if '1130' in x or 'WebGL' in x],js[:3]);c.close()
    # küçük ekranlar ve İngilizce
    for ad,w,h in (('yatay',844,390),('dikey',390,844)):
        c,pg,js,ev=ac(b,'&lang=en' if ad=='dikey' else '',w,h,True);J=jj(ev)
        ev("P.lvl=30;P.maxFloor=30;SOY1130.baslat();SOY1130.al(0);for(let i=0;i<34;i++)CK1078.tik();for(const k in SOY1130.DERS)SOY1130.is(k,5);P.k1130.c.ders=['patron','susuz'];openX('soy1130')");pg.wait_for_timeout(1300)
        r=J("const b=document.querySelector('#panel .s4'),R=b.getBoundingClientRect();let t=0,k=0;b.querySelectorAll('*').forEach(e=>{const q=e.getBoundingClientRect();if(q.width&&q.right>innerWidth+1)t++;});b.querySelectorAll('button').forEach(e=>{if(e.getBoundingClientRect().height<43)k++;});return [t,k,Math.round(R.width)]");ok(ad+': taşma ve küçük tuş yok',r[0]==0 and r[1]==0,r)
        if OUT:pg.screenshot(path=f'{OUT}/5_{ad}.png')
        c.close()
    c,pg,js,ev=ac(b,'&c1130=0');pg.wait_for_timeout(3000);r=json.loads(ev("JSON.stringify([!!KALE1130.S.me,!!(XP.soy1130),!!P.k1130])"));ok('?c1130=0 kapatır',r==[False,False,False],r);c.close();b.close()
print('TEMİZ' if not hata else 'KIRMIZI: '+', '.join(hata));sys.exit(1 if hata else 0)
