#!/usr/bin/env python3
"""1102 · Gerçek dövme: çelik ve biçim hesabı, dört durak, bedel, çatlak, elle çizim, eldeki model, çanta resmi, söküm, defter, kayıt; ?c1102=0 kapatır.
Kullanım: python3 tools/tests/dovme1102_web.py [ÇIKTI_KLASÖRÜ]"""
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
    pg=c.new_page();js=[];pg.on('pageerror',lambda e:js.append(str(e)[:200]));pg.on('console',lambda m:js.append(m.text[:200]) if 'WebGLProgram' in m.text or '1102' in m.text else None)
    pg.add_init_script("localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km2set',JSON.stringify({q:'high',sound:false,k21cin:false,lang:'tr'}));")
    pg.goto(f'http://127.0.0.1:{srv.server_port}/index.html?lang=tr'+q,wait_until='domcontentloaded',timeout=120000);ev=lambda s:pg.evaluate('s=>window.__ev(s)',s)
    pg.wait_for_function("()=>typeof document.querySelector('#bNew')?.onclick==='function'",timeout=120000)
    ev("SHIP176.pass=1;intro27Start=d=>{d&&d();return true};startGame(newPlayer('sovalye','QA',0),true);1")
    pg.wait_for_function("()=>__ev(\"!!P?.rig&&MODE==='play'\")&&"+YUK,timeout=240000)
    ev("FGOV.grace=Infinity;document.querySelectorAll('#kmnew,#s1intro,#dly5,.modal,#w4intro,#atl7,.xdoor').forEach(x=>x.remove());1");return c,pg,js,ev
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'],executable_path=os.getenv('KM_CHROME') or None)
    def jj(ev):return lambda s:json.loads(ev('JSON.stringify((()=>{'+s+'})())'))
    HAZ="P.lvl=30;P.maxFloor=30;calcStats();P.gold=1e6;P.mats={demir:400,ruh:60,kor:30};YER1097.S.bek=9999;DIVAN1099.S.bek=9999;1"
    c,pg,js,ev=ac(b);J=jj(ev);pg.wait_for_timeout(1500);ev(HAZ)
    # --- çelik
    r=J("""const C=CELIK1102,D=DOVME1102,m=o=>Object.assign(D.ilk(),{k:4,f:5,q:0,m:.3},o),A=d=>C.donus(C.karbon(d)),s=(o,dq)=>{const d=m(o);d.q=A(d)+dq;d.x=d.q;return C.celik(d);};const iyi=s({},45),soguk=s({},-60),sicak=s({},260),beklemis=(()=>{const d=m({});d.q=A(d)+45;d.x=A(d)+260;return C.celik(d);})();
      return{a:[iyi.H>soguk.H*2,sicak.tane>.5,beklemis.tane===sicak.tane,iyi.tane===0],k:[s({k:6},45).H>s({k:1},45).H,A(m({k:1}))>A(m({k:4}))],cat:[s({s:0,k:6,f:2},45).cat,s({s:2,k:6,f:2},45).cat,s({s:1,k:3},45).cat],kat:[s({f:0},45).h<s({f:6},45).h,C.karbon(m({f:10}))<C.karbon(m({f:1}))],men:[s({m:1},45).H<s({m:0},45).H,s({m:1},45).tok>s({m:0},45).tok]}""")
    ok('erken giren sertleşmez, geç kalanın tanesi büyür, geri soğutmak tanesini düzeltmez',all(r['a']),r['a']);ok('kömür sertleştirir ve dönüşümü düşürür',all(r['k']),r['k']);ok('hızlı ortam çok karbonu çatlatır, yağ çatlatmaz',r['cat']==[False,True,False],r['cat']);ok('katlama temizler ama kömürü yakar; meneviş sertliği tokluğa çevirir',all(r['kat']+r['men']),r)
    r=J("""const C=CELIK1102,I=DOVME1102.ilk(),t=(o,c)=>{const d=Object.assign(DOVME1102.ilk(),{k:4,f:5,m:.3,q:820},o),b=C.bicim(d);return[C.tur(d,b,c||'sovalye'),+b.m.toFixed(2),+C.sonuc(d,c||'sovalye').A.toFixed(1),+C.sonuc(d,c||'sovalye').D.toFixed(2)];};
      return[t({}),t({L:1.3,a:I.a.map(v=>v*1.5),b:I.b.map(v=>v*1.5),T:.015}),t({L:.75,T:.011,a:[.014,.013,.013,.013,.014,.03,.045,.04,.01],b:[.014,.013,.013,.013,.016,.06,.072,.07,.02]}),t({L:.7,T:.032,a:Array(9).fill(.016),b:Array(9).fill(.016)}),t({L:.6}),t({L:.42},'cadi')]""")
    ok('tür çizimden çıkar: kılıç, iki elli, balta, gürz; cadıda hançer',[q[0] for q in r]==['sword','great','axe','mace','sword','athame'],r);ok('uzun ağırdır, sert vurur, yavaşlar; kısa hızlanır',r[1][1]>r[0][1] and r[1][3]>r[0][3] and r[1][2]<r[0][2]<r[4][2],r)
    # --- akış
    r=J("""const T=PEN1102,D=DOVME1102,r=D.rec(),d=r.t;Object.assign(d,{k:4,f:5,kor:1,ruh:1,o:1});T.ac();const c=D.bedel(d),m=Object.assign({},P.mats),g=P.gold;const X=[T.hamle('ocak')];X.push(m.demir-P.mats.demir===c.demir&&g-P.gold===c.gold&&m.kor-P.mats.kor===1&&m.ruh-P.mats.ruh===2,r.as,T.hamle('ek',1,'k'),T.hamle('ocak'));T.S.isi=CELIK1102.donus(CELIK1102.karbon(d))+45;X.push(T.hamle('dal',0),r.as);T.S.men=.35;X.push(T.hamle('men'),r.as);T.S.ad='Kuyu <b>Dişi</b>';const e0=P.eq.weapon&&P.eq.weapon.id;X.push(T.hamle('kusan'),P.eq.weapon.name,r.as,P.eq.weapon.id!==e0,r.df.length,P.eq.weapon.imp.physFlat>20,P.eq.weapon.mods.map(q=>q.k).filter(k=>/fireFlat|lightFlat/.test(k)).length,P.inv.some(i=>i.id===e0)||!e0);return X""")
    ok('biçim, ocak, su, meneviş, kuşanma; bedel bir kez alınır, ocaktayken biçim değişmez',r==[1,True,1,0,0,1,2,1,3,1,'Kuyu bDişib',0,True,1,True,2,True],r)
    ev("closePanel();1");pg.wait_for_timeout(9000);r=J("const w=P.rig.weapon,g=w.userData.d1102;let n=0;w.traverse(o=>{if(o.isMesh&&o.layers.mask&1&&!/^hat708/.test(o.name))n++;});let y=0;w.traverse(o=>{if(o.name==='hat708'&&o.layers.mask&1&&o.parent.parent!==g)y++;});return[!!g,n,g?g.children[0].geometry.attributes.position.count/3|0:0,DOVME1102.S.err,y]");ok('elindeki silah çizdiğin namludur, eskisinin konturu kalmaz',r[0] and r[1]==2 and r[2]<900 and r[3]==0 and r[4]==0,r)
    r=J("const it=P.eq.weapon,h=iconSVG(it),t=tipHTML(it);return[/d1102s/.test(h)&&/data:image/.test(h),/Bu namluyu sen dövdün/.test(t),/kg/.test(t)]");ok('çanta resmi çizdiğin biçimdir, kartında künyesi yazar',all(r),r)
    r=J("""const T=PEN1102,D=DOVME1102,r=D.rec();Object.assign(r.t,{k:6,f:1,kor:0,ruh:0});T.hamle('ocak');T.S.isi=CELIK1102.donus(CELIK1102.karbon(r.t))+45;T.hamle('dal',2);const X=[r.as,CELIK1102.celik(r.t).cat];const m=P.mats.demir;X.push(T.hamle('erit'),P.mats.demir>m,r.as,r.df.length);X.push(T.hamle('yine',0),r.t.k,r.t.q);return X""");ok('çatlayan iş menevişe geçmez, eritilir; defterden aynı biçimle başlanır',r==[3,True,1,True,0,2,1,4,0],r)
    r=J("""const D=DOVME1102,d=Object.assign(D.ilk(),{k:4,f:6,q:820,x:820,m:.35,kor:2}),it=D.esya(d,'x');it.rar=3;P.inv.push(it);const m=Object.assign({},P.mats);const v=itemValue(it);salvage(it);const e=makeGear(30,3,'weapon');return[(P.mats.kor||0)-(m.kor||0),(P.mats.ruh||0)-(m.ruh||0),P.mats.demir>m.demir,v<itemValue(e),!P.inv.includes(it)]""");ok('söküm kor özü ve ruh tozu üretmez, satış şişmez',r==[0,0,True,True,True],r)
    r=J("P.mats.demir=0;const a=PEN1102.hamle('ocak');P.mats.demir=400;const n=P.inv.length,L=INV_MAX;PEN1102.hamle('ocak');PEN1102.S.isi=820;PEN1102.hamle('dal',0);PEN1102.S.men=.3;PEN1102.hamle('men');const S0=P.inv;P.inv=S0.concat(Array.from({length:L-invCnt()},()=>makeGear(5,0,'boots')));const k=PEN1102.hamle('canta'),as=DOVME1102.rec().as;P.inv=S0;return[a,k,as,PEN1102.hamle('canta'),DOVME1102.rec().as]");ok('demirsiz başlamaz; çanta doluysa iş tezgâhta bekler',r==[0,0,3,1,0],r)
    # --- ocak gerçek zamanla
    ev("PEN1102.ac();PEN1102.hamle('ocak');renderPanel();1");pg.wait_for_timeout(2500);r=J("return[PEN1102.S.isi,document.querySelector('[data-dvm]').textContent]");ok('ocakta demir ısınır, mıknatıs önce tutar',r[0]>565 and r[1]=='Mıknatıs tutuyor.',r)
    ev("PEN1102.S.isi=930;1");pg.wait_for_timeout(700);r=J("return document.querySelector('[data-dvm]').textContent");ok('dönüşümün üstünde mıknatıs bırakır',r=='Mıknatıs bıraktı.',r)
    KUT="const p=document.querySelector('#panel .dv2'),R=p.getBoundingClientRect(),B=[...p.querySelectorAll('button,input')].map(b=>b.getBoundingClientRect());return[Math.round(R.left),Math.round(Math.max(R.right,...B.map(q=>q.right))),innerWidth,Math.round(Math.min(...B.map(q=>q.height))),B.length,!/undefined|NaN|—/.test(p.innerText)]"
    r=J(KUT);ok('pencere sığar: ocak',r[0]>=0 and r[1]<=r[2] and r[3]>=42 and r[5],r)
    if OUT:pg.screenshot(path=f'{OUT}/ocak.png')
    pg.click('#panel [data-dv=dal][data-n="0"]');pg.wait_for_timeout(1500);r=J("return[DOVME1102.rec().as,PEN1102.S.men>0]");ok('daldırınca meneviş rengi koşar',r==[2,True],r)
    if OUT:pg.screenshot(path=f'{OUT}/menevis.png')
    pg.click('#panel [data-dv=men]');pg.wait_for_timeout(300);r=J(KUT);ok('pencere sığar: iş',r[0]>=0 and r[1]<=r[2] and r[3]>=42 and r[5],r)
    if OUT:pg.screenshot(path=f'{OUT}/is.png')
    pg.click('#panel [data-dv=erit]');pg.wait_for_timeout(400);ev("document.querySelector('#panel [data-dvc]').scrollIntoView({block:'center'});1");pg.wait_for_timeout(200)
    # --- elle çizmek
    r0=J("const d=DOVME1102.rec().t,c=document.querySelector('#panel [data-dvc]').getBoundingClientRect(),S=PEN1102.S,k=c.width/document.querySelector('#panel [data-dvc]').clientWidth;return[c.left+(S.X+4/8*d.L*S.px)*k,c.top+(S.Y+d.b[4]*S.px)*k,c.left+(S.X+d.L*S.px)*k,c.top+S.Y*k,d.b[4],d.L]")
    pg.mouse.move(r0[0],r0[1]);pg.mouse.down();pg.mouse.move(r0[0],r0[1]+14,steps=4);pg.mouse.up();pg.wait_for_timeout(300);r=J("const d=DOVME1102.rec().t;return[d.b[4],d.b[3],d.b[0]]");ok('kenar sürüklenince namlu genişler, komşusu yumuşakça izler',r[0]>r0[4]+.012 and r[1]>.02,r)
    pg.mouse.move(r0[2],r0[3]);pg.mouse.down();pg.mouse.move(r0[2]+40,r0[3],steps=4);pg.mouse.up();pg.wait_for_timeout(300);r=J("return DOVME1102.rec().t.L");ok('uç çekilince uzar',r>r0[5]+.05,[r0[5],r]);r=J(KUT);ok('pencere sığar: biçim',r[0]>=0 and r[1]<=r[2] and r[3]>=42 and r[5],r)
    if OUT:pg.screenshot(path=f'{OUT}/bicim.png')
    pg.click('#pTabs [data-dvs=def]');pg.wait_for_timeout(400);r=J(KUT);ok('defter sığar',r[0]>=0 and r[1]<=r[2] and r[3]>=42 and r[5],r)
    if OUT:pg.screenshot(path=f'{OUT}/defter.png')
    ev("closePanel();openNpc('smith');1");pg.wait_for_timeout(500);r=J("const t=document.querySelector('[data-dvt]');if(t)t.click();return[!!t,XK]");ok('demirciden açılır',r==[True,'dovme1102'],r)
    ev("save();1");pg.wait_for_timeout(600);ok('konsol temiz',not js,js[:3])
    pg.reload(wait_until='domcontentloaded',timeout=120000);pg.wait_for_function("()=>typeof document.querySelector('#bNew')?.onclick==='function'",timeout=120000)
    r=J("SHIP176.pass=1;const d=loadSave()||P;return d&&d.k1102?[d.eq.weapon.name,d.eq.weapon.n1102.a.length,d.k1102.n]:null");ok('yenileyince namlu ve defter durur',r and r[0]=='Kuyu bDişib' and r[1]==9 and r[2]==2,r);c.close()
    c,pg,js,ev=ac(b,'',390,844);J=jj(ev);pg.wait_for_timeout(1500);ev(HAZ+";PEN1102.ac();1");pg.wait_for_timeout(900);r=J(KUT);ok('dik telefonda taşma yok',r[0]>=0 and r[1]<=r[2] and r[3]>=42 and r[5],r)
    if OUT:pg.screenshot(path=f'{OUT}/dik.png')
    ok('konsol temiz (dik)',not js,js[:3]);c.close()
    c,pg,js,ev=ac(b,'&c1102=0');J=jj(ev);pg.wait_for_timeout(1500);ev(HAZ+";openNpc('smith');1");pg.wait_for_timeout(400);r=J("return[!!document.querySelector('[data-dvt]'),!!P.k1102,!!XP.dovme1102]");ok('c1102=0 kapatır',r==[False,False,False],r);c.close();b.close()
srv.shutdown();print('dovme1102:','TEMİZ' if not hata else 'HATA '+', '.join(hata));sys.exit(1 if hata else 0)
