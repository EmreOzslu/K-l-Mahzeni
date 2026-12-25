#!/usr/bin/env python3
"""1098 · Taş Dili: dil üretimi, yerleşim, yapıcı, üç mühür, söz taşı, levha, defter, kayıt; ?c1098=0 kapatır.
Kullanım: python3 tools/tests/dil1098_web.py [ÇIKTI_KLASÖRÜ]"""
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
    pg=c.new_page();js=[];pg.on('pageerror',lambda e:js.append(str(e)[:200]));pg.on('console',lambda m:js.append(m.text[:200]) if 'WebGLProgram' in m.text or '1098' in m.text else None)
    pg.add_init_script("localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km2set',JSON.stringify({q:'high',sound:false,k21cin:false,lang:'tr'}));")
    pg.goto(f'http://127.0.0.1:{srv.server_port}/index.html?lang=tr'+q,wait_until='domcontentloaded',timeout=120000);ev=lambda s:pg.evaluate('s=>window.__ev(s)',s)
    pg.wait_for_function("()=>typeof document.querySelector('#bNew')?.onclick==='function'",timeout=120000)
    ev("SHIP176.pass=1;intro27Start=d=>{d&&d();return true};startGame(newPlayer('sovalye','QA',0),true);1")
    pg.wait_for_function("()=>__ev(\"!!P?.rig&&MODE==='play'\")&&"+YUK,timeout=240000)
    ev("FGOV.grace=Infinity;document.querySelectorAll('#kmnew,#s1intro,#dly5,.modal,#w4intro,#atl7,.xdoor').forEach(x=>x.remove());1");return c,pg,js,ev
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'],executable_path=os.getenv('KM_CHROME') or None)
    c,pg,js,ev=ac(b);J=lambda s:json.loads(ev('JSON.stringify((()=>{'+s+'})())'));pg.wait_for_timeout(1500);ev("P.lvl=30;P.maxFloor=8;calcStats();P.hp=ST.maxHp;1")
    ILER=lambda s:ev(f"(()=>{{for(let i=0;i<{int(s*20)};i++){{updateTimers(.05);TAS1098.tik(.05);}}return 1}})()")  # oyun saatini elle ilerlet
    # --- dil
    r=J("""const L=DIL1098;let cak=0,es=0,tur=new Set();for(let s=0;s<300;s++){const g=L.dil(s),M={};for(const k in L.SOYLE)for(const c of L.SOYLE[k]){const y=L.yaz(g,c).join();if(M[y]&&M[y]!==k)cak++;M[y]=k;const z=L.coz(g,L.yaz(g,c),L.SOYLE);if(!z||z.k!==k||!z.tam)es++;}if(new Set(Object.values(g.bi)).size!==30)es++;tur.add(g.sira+g.olz+g.nit);}const a=L.dil(1),b=L.dil(2);return[cak,es,tur.size,L.HEP.filter(w=>a.bi[a.no[w]]===b.bi[b.no[w]]).length,L.HEP.length];""")
    ok('300 dilde buyruklar çakışmaz, hepsi çözülür; 12 dil bilgisi; iki kayıtta aynı biçim nadiren aynı anlam',r[0]==0 and r[1]==0 and r[2]==12 and r[3]<=4 and r[4]==30,r)
    r=J("""const L=DIL1098,x=L.rast(9);let k=0,son=0;for(let i=0;i<400;i++){const d=L.dil(i),y=L.yapici(d,i%6,x);if(!y.ad.length||y.ad.some(a=>a.t==='tas'&&!a.al.length))k++;const K=L.kapilar(d,i%4,x);if(K.length!==3||!K.some(q=>/odul/.test(q.t))||!K.some(q=>!/odul/.test(q.t)))k++;if(new Set(K.map(q=>L.yaz(d,q.c).join())).size!==3)son++;}return[k,son];""");ok('her mühürde bir ödül bir bedel var, üç yazı birbirinden farklı',r[0]==0 and r[1]==0,r)
    # --- kat
    ev("P.k1098={s:42};enterFloor(4,4242);1");pg.wait_for_function("()=>window.__ev(\"Z.floor===4&&!!Z.t98\")",timeout=60000);pg.wait_for_timeout(14000)
    r=J("const S=TAS1098.S,I=Z.inter.filter(i=>i.kind==='tas98');return[!!S.yp,I.length,I.every(i=>cellAt(Z,i.x|0,i.z|0)===0),I.filter(i=>!i.hidden&&!i.used).length,P.k1098.ks]");ok('ilk katta yapıcı ve yazılı taşlar yürünür yerde',r[0] and r[1]>=6 and r[2] and r[4]==1,r)
    ev("for(const e of Z.enemies)if(!e.dead){e.x=e.z=2;e.dead=1;e.rig&&(e.rig.root.visible=false);}1")
    r=J("const y=TAS1098.S.yp;P.x=y.p.x;P.z=y.p.z+2.4;P.hp=ST.maxHp;const g=P.gold,n=Z.loot?Z.loot.length:0;y.sv=0;TAS1098.basla(y);return[y.on,y.ad.length,y.c.length,!!y.yz]");ok('yapıcı bir söz söyler',r==[1,1,1,True],r)
    r=J("const y=TAS1098.S.yp,al=y.ad[0].al[0],ya=DIL1098.TAS.find(t=>t!==al);TAS1098.aldi(ya);const e=!!TAS1098.S.elm;TAS1098.ver();return[e,y.h,P.k1098.m.map(m=>m[1])]");ok('yanlış taş reddedilir, söz deftere düşer',r==[True,2,['yret']],r)
    ILER(2)
    for i in range(3):
        ev("(()=>{const y=TAS1098.S.yp;if(!y.ad.length)return 0;for(const a of y.ad.slice()){TAS1098.aldi(a.al[0]);TAS1098.ver();}return 1})()")
        ILER(2)
    r=J("return[TAS1098.S.yp.bit,P.k1098.yb,TAS1098.S.elm]");ok('üç doğru turdan sonra ödül verir, seviye artar',r==[1,1,None],r)
    r=J("const S=TAS1098.S;return[DIL1098.yapici(TAS1098.D(),4,()=>.6).ad[0].t]");ok('bekleyiş de bir cevaptır',r==['dur'],r)
    # --- mühür
    r=J("""const T=TAS1098,x=DIL1098.rast(5),R=Z.rooms.slice().sort((a,b)=>b.w*b.h-a.w*a.h);P.k1098.kp=0;for(const q of R){for(const[a,b]of[[0,0],[-3,0],[3,0],[0,3],[0,-3]]){const p=CK1078.yer(Z,q.x+q.w/2+a,q.y+q.h/2+b,3);if(p&&T.muhur(Z,p,x))break;}if(T.S.mh)break;}const m=T.S.mh;if(!m)return 0;P.x=m.p.x;P.z=m.p.z+3;const i=m.K.findIndex(k=>k.t==='zehir'),h=P.hp;T.kir(m,i);return[m.K.map(k=>k.t).sort(),h,P.k1098.m.filter(k=>/^m/.test(k[1])).map(k=>k[1]).sort()]""");ok('üç mühür kurulur; kırılan ve bırakılanlar deftere geçer',bool(r) and r[0]==['odul','suru','zehir'] and r[2]==['mbak','mbak','mzehir'],r);h=r[1]
    ILER(2);r=J("return[P.hp/ST.maxHp,TAS1098.S.mh.t,TAS1098.S.mh.kap[TAS1098.S.mh.acik].position.y]");ok('yanlış mühür can yakar ama öldürmez, kapak iner',.4<r[0]<.9 and r[1]==1 and r[2]<-1.9,r)
    if OUT:os.makedirs(OUT,exist_ok=True);pg.screenshot(path=f'{OUT}/muhur.png')
    # --- söz taşı
    r=J("""const T=TAS1098,L=DIL1098,D=T.D(),p={x:P.x,z:P.z-1.5};T.sozTasi(Z,p);const Y=c=>L.yaz(D,c);P.hp=ST.maxHp*.3;const a=T.soyle([D.no.kul,D.no.levha]),n0=T.S.st.n,su=Y({v:'ver',o:'su'}),b=T.soyle(su.slice().reverse()),n1=T.S.st.n,c=T.soyle(su),h=P.hp/ST.maxHp,d=T.soyle(Y({v:'vur',o:'ben'})),h2=P.hp/ST.maxHp,e=T.soyle(Y({v:'ver',o:'ad'}));return[!!a.k,n0,!!b.k,n1,c.k,h,d.k,h2,e.k,e.y,T.S.st.n,T.soyle(su),P.k1098.m.filter(m=>m[1]==='soz').length]""");ok('söz taşı buyruğu yapar: su iyileştirir, "bana vur" vurur; ters diziliş işlemez',r[0] is False and r[1]==3 and r[2] is False and r[3]==3 and r[4]=='su' and r[5]==1 and r[6]=='vurb' and .55<r[7]<.65 and r[8]=='ad' and len(r[9])==2 and r[10]==0 and r[11] is None and r[12]==3,r)
    # --- levha
    r=J("""const T=TAS1098,r=P.k1098;r.lv=2;const p={x:P.x,z:P.z-2};T.levha(Z,p);const it=Z.inter[Z.inter.length-1];it.act();const a=[r.lv,r.m[r.m.length-1][1],XK];closePanel();r.lv=9;T.levha(Z,p);Z.inter[Z.inter.length-1].act();closePanel();return[a,T.S.lv.i,T.S.lv.o,T.S.lv.b]""");ok('levha okununca sıradaki açılır, onuncu okunmakla bitmez',r==[[3,'levha','tas1098'],9,1,0],r)
    ILER(1);r=J("ON.emit('skill',0);const v=TAS1098.S.lv;return[v.t,v.o]");ok('vurursan taş kararır',r==[0,0],r)
    ev("Z.inter[Z.inter.length-1].act();closePanel();1");ILER(10);ok('vurmadan bekleyene verir',ev("P.k1098.son")==1)
    # --- defter
    ev("(()=>{const r=P.k1098,L=DIL1098,D=TAS1098.D();for(const k in TAS1098.TAN)TAS1098.TAN[k].forEach((c,i)=>{if(i<2)TAS1098.ekle(L.yaz(D,c),k,4)});L.LEVHA.forEach((c,i)=>TAS1098.ekle(L.yaz(D,c),'levha',5+i));r.t[D.no.su]='su';r.t[D.no.insan]='insan?';r.t[D.no.degil]='yok';r.t[D.no.sonra]='sonra';PEN1098.ac();})();1");pg.wait_for_timeout(700)
    TAS="const p=document.querySelector('.td98').getBoundingClientRect();return[Math.round(p.left),Math.round(p.right),innerWidth,[...document.querySelectorAll('.td98 button[data-tg],.td98 .btn')].filter(b=>{const q=b.getBoundingClientRect();return q.left<0||q.right>innerWidth+1}).length,document.querySelectorAll('.d8tg button').length,Math.round((document.querySelector('.d8bu')||document.body).getBoundingClientRect().height)]"
    pg.wait_for_function("()=>!document.querySelector('#panel').getAnimations({subtree:true}).some(a=>a.playState==='running'&&a.effect.getTiming().iterations!==Infinity)",timeout=60000)  # kitap673: pencere soldan açılırken geniş ölçülür
    r=J(TAS);ok('yatay telefonda taşma yok, bütün kelimeler dizili',r[0]>=0 and r[1]<=r[2] and r[3]==0 and r[4]>=24 and r[5]<230,r)
    if OUT:pg.wait_for_timeout(9000);pg.screenshot(path=f'{OUT}/yatay.png')
    pg.locator('.d8tg [data-tg]').nth(2).click();pg.wait_for_timeout(300);r=J("const g=PEN1098.S.g;return[document.querySelectorAll('.d8tk li').length,P.k1098.m.filter(m=>m[0].includes(g)).length]");ok('kelimeye dokununca geçtiği bütün yerler gelir',r[0]==r[1]>0,r)
    pg.locator('[data-ta]').fill('kapı mı');pg.wait_for_timeout(200);r=J("const g=PEN1098.S.g;return[P.k1098.t[g],[...document.querySelectorAll(`.td98 [data-tg=\"${g}\"] i`)].every(i=>i.textContent==='kapı mı')]");ok('tahmin yazılır, her yerde altına düşer',r==['kapı mı',True],r)
    if OUT:pg.screenshot(path=f'{OUT}/kelime.png')
    r=J("const t=document.querySelector('.td98').textContent.toLowerCase();return['blok','sutun','levha dedi','degil','kiris'].filter(w=>t.includes(w))");ok('defter hiçbir iç kelimeyi sızdırmaz',r==[],r)
    ev("closePanel();{const p={x:P.x,z:P.z-1.5};TAS1098.sozTasi(Z,p);PEN1098.ac(2);}1");pg.wait_for_timeout(500);pg.locator('[data-tp]').nth(1).click();pg.locator('[data-tp]').nth(3).click();r=J("return[PEN1098.S.L.length,document.querySelectorAll('.d8kur [data-tx]').length]");ok('söz taşında cümle kurulur',r==[2,2],r)
    if OUT:pg.screenshot(path=f'{OUT}/konus.png')
    pg.locator('[data-ts]').click();pg.wait_for_timeout(300);ok('söylenince karşılık gelir',ev("!!document.querySelector('.d8ya p')") is True)
    ev("save();1");n=ev("P.k1098.m.length");pg.wait_for_timeout(500);ok('konsol temiz',not js,js[:3])
    pg.reload(wait_until='domcontentloaded',timeout=120000);pg.wait_for_function("()=>typeof document.querySelector('#bNew')?.onclick==='function'",timeout=120000)
    r=J("SHIP176.pass=1;const d=loadSave()||P,k=d&&d.k1098;return k?[k.m.length,k.s]:null");ok('yenileyince defter durur',r==[n,42],[r,n]);c.close()
    c,pg,js,ev=ac(b,'',390,844);J=lambda s:json.loads(ev('JSON.stringify((()=>{'+s+'})())'));pg.wait_for_timeout(1500);ev("(()=>{P.lvl=30;P.k1098={s:7};const L=DIL1098,D=TAS1098.D();for(const k in TAS1098.TAN)TAS1098.TAN[k].forEach(c=>TAS1098.ekle(L.yaz(D,c),k,4));L.LEVHA.forEach((c,i)=>TAS1098.ekle(L.yaz(D,c),'levha',5+i));PEN1098.ac();})();1");pg.wait_for_timeout(1200)
    r=J(TAS);ok('dik telefonda taşma yok',r[0]>=0 and r[1]<=r[2] and r[3]==0,r)
    if OUT:pg.screenshot(path=f'{OUT}/dik.png')
    c.close();c,pg,js,ev=ac(b,'&c1098=0');ev("P.lvl=30;P.maxFloor=8;enterFloor(4,4242);1");pg.wait_for_timeout(9000);ok('kapalıyken taş yok',ev("!P.k1098&&!XP.tas1098&&!Z.inter.some(i=>i.kind==='tas98')") is True);b.close()
srv.shutdown();print('dil1098:','HATA '+', '.join(hata) if hata else 'TEMİZ');sys.exit(1 if hata else 0)
