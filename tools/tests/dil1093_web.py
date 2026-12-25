#!/usr/bin/env python3
"""1093 · Kuyunun dili: kelime yaşanarak öğrenilir, cümle doğru çekilir, bozuk cümle elde patlar, zincir üç halkada dolanır, kayıt yenilemede durur; ?c1093=0 hepsini kapatır.
Kullanım: python3 tools/tests/dil1093_web.py [ÇIKTI_KLASÖRÜ]"""
import sys,os,io,json,functools,http.server,threading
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
def ac(b,q=''):
    c=b.new_context(viewport={'width':900,'height':500},service_workers='block');c.route('**/*',lambda r:r.continue_() if '127.0.0.1' in r.request.url else r.abort())
    pg=c.new_page();js=[];pg.on('pageerror',lambda e:js.append(str(e)[:200]));pg.on('console',lambda m:js.append(m.text[:200]) if 'WebGLProgram' in m.text or '1093' in m.text else None)
    pg.add_init_script("localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km2set',JSON.stringify({q:'high',sound:false,k21cin:false,lang:'tr'}));")
    pg.goto(f'http://127.0.0.1:{srv.server_port}/index.html?lang=tr'+q,wait_until='domcontentloaded',timeout=120000);ev=lambda s:pg.evaluate('s=>window.__ev(s)',s)
    pg.wait_for_function("()=>typeof document.querySelector('#bNew')?.onclick==='function'",timeout=120000)
    ev("SHIP176.pass=1;intro27Start=d=>{d&&d();return true};startGame(newPlayer('cadi','QA',0),true);1")
    pg.wait_for_function("()=>__ev(\"!!P?.rig&&MODE==='play'\")&&"+YUK,timeout=240000)
    ev("FGOV.grace=Infinity;document.querySelectorAll('#kmnew,#s1intro,#dly5,.modal,#w4intro,#atl7,.xdoor').forEach(x=>x.remove());1");return c,pg,js,ev
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'],executable_path=os.getenv('KM_CHROME') or None)
    c,pg,js,ev=ac(b);J=lambda s:json.loads(ev('JSON.stringify((()=>{'+s+'})())'))
    # --- dilbilgisi: her birleşim çekilir, hiçbiri boş ya da tireli kalmaz
    r=J("const D=DIL1093,K=D.KEL,O=[];let n=0,b=0;for(const k in K.k)for(const o in K.o)for(const e in K.e)for(const q of [null,...Object.keys(K.b)]){const c=[k,o,e,q],m=D.metin(c);n++;if(D.denet(c))b++;if(/undefined|null|NaN|  |[\u2013\u2014]/.test(m)||!/[.]$/.test(m))O.push(m);}return [n,b,O.slice(0,3),D.metin(['vurulursam','o','donar',null]),D.metin(['oldururse','cevre','yanar','iki']),D.metin(['durursam','ben','donar',null])]")
    ok('bütün cümleler çekilir',r[0]>2000 and 0<r[1]<r[0]*.4 and r[2]==[] and r[3]=='Vurulursam, vuran donar.' and r[4]=='Öldürürsem, ölenin çevresi iki kez yanar.' and r[5]=='Kıpırdamazsam, ben donarım.',r)
    r=J("const D=DIL1093,d=(...c)=>D.denet([...c,null])?1:0;return [d('kacarsam','o','donar'),d('oldururse','o','donar'),d('oldururse','o','catlar'),d('azalirsa','ben','degisir'),d('vurulursam','ben','gelir'),d('kacarsam','ben','gelir'),D.halka([['donarsa','cevre','yanar',null],['yanarsa','cevre','donar',null],['vurulursam','o','donar',null]])]")
    ok('bozukluk ve halka bulunur',r==[1,1,0,1,0,1,[True,True,False]],r)
    r=J("const D=DIL1093;P.dil1093=null;P.lvl=4;const R=D.rec(),a=[R.c.length,D.yer(),D.bilir('e','catlar')];for(let i=0;i<12;i++)D.gor('kir');P.lvl=26;return [...a,D.bilir('e','catlar'),D.yer(),D.bilir('b','sessiz')]");ok('kelime yaşanarak öğrenilir',r==[1,1,False,True,3,True],r)
    # --- pencere: gerçek tıklamayla
    ev("P.lvl=30;calcStats();P.dil1093=null;openPanel('skills');1");pg.wait_for_timeout(900);pg.click('[data-dl93="1"]',timeout=60000);pg.wait_for_timeout(500);pg.click('[data-dlyeni="1"]',timeout=60000);pg.wait_for_timeout(400);pg.click('[data-dl="1,1"]',timeout=60000);pg.wait_for_timeout(300);pg.click('[data-dlk="o"]',timeout=60000);pg.wait_for_timeout(300);pg.click('[data-dl="1,2"]',timeout=60000);pg.wait_for_timeout(300);pg.click('[data-dlk="donar"]',timeout=60000);pg.wait_for_timeout(300)
    ok('pencere cümleyi yazar ve bozukluğu söyler',J("return P.dil1093.c[1]")==['oldururse','o','donar',None] and 'Ölüye emir' in (pg.text_content('.dl93 article.boz') or ''))
    if OUT:os.makedirs(OUT,exist_ok=True);pg.screenshot(path=f'{OUT}/dil.png')
    ev("save();closePanel();1")
    # --- zindan
    ev("enterFloor(4);1");pg.wait_for_function("()=>__ev(\"Z&&Z.kind==='dungeon'&&MODE==='play'\")&&"+YUK,timeout=240000);pg.wait_for_timeout(1500)
    KUR="const D=DIL1093,E=window.E93=(window.E93||Z.enemies.filter(e=>!e.dead&&!e.ally&&!e.boss).slice(0,5));P.dead=false;P.hp=ST.maxHp;P.mp=ST.maxMp;D.S.bek=[0,0,0];D.S.bozuk93=0;D.S.der=0;D.S.n=0;D.S.bozuk=0;const YER_=()=>E.forEach((e,i)=>{e.dead=false;e.max=e.hp=1e6;e.aggro=1;e.cd=9;e.dn93=e.yn93=0;for(const k in e.ail)e.ail[k]=0;for(let q=0;q<12;q++){const a=i*1.25+q*.5;e.x=P.x+Math.sin(a)*2.2;e.z=P.z+Math.cos(a)*2.2;if(!blocked(e.x,e.z,.4))break;}});YER_();const C=(...L)=>{P.dil1093.c=L;},t={e:E[0],x:E[0].x,z:E[0].z};"
    ok('denek var',ev("Z.enemies.filter(e=>!e.dead&&!e.ally&&!e.boss).length")>=5)
    r=J(KUR+"C(['vurulursam','o','donar',null]);const m=P.mp;D.olay('vurulursam',t);const a=[E[0].ail.frozen>1,E.slice(1).filter(e=>e.ail.frozen>0).length,m-P.mp,D.S.n];D.olay('vurulursam',t);return [...a,D.S.n]");ok('vurulursam, vuran donar: yalnız o, mana ister, bekler',r[0] and r[1]==0 and r[2]>0 and r[3:]==[1,1],r)
    r=J(KUR+"C(['vurulursam','o','donar',null]);P.mp=0;D.olay('vurulursam',t);return D.S.n");ok('mana yoksa söylenmez',r==0,r)
    r=J(KUR+"C(['kacarsam','o','donar',null]);const h=P.hp;D.olay('kacarsam',null);return [D.S.bozuk,(h-P.hp)/ST.maxHp,E.filter(e=>e.hp<1e6).length]");ok('zamiri boş cümle elde patlar',r[0]==1 and .08<r[1]<.1 and r[2]>=4,r)
    r=J(KUR+"C(['vurulursam','o','donar',null],['donarsa','cevre','yanar',null]);D.olay('vurulursam',t);return [D.S.n,E.slice(1).filter(e=>e.hp<1e6).length]");ok('cümle cümleyi söyletir',r[0]==2 and r[1]>0,r)
    r=J(KUR+"C(['donarsa','cevre','yanar',null],['yanarsa','cevre','donar',null]);D.olay('donarsa',t);return [D.S.n,D.S.bozuk]");ok('dolanan dil üç halkada patlar, sonsuz sürmez',3<=r[0]<12 and r[1]==1,r)
    r=J(KUR+"const O={};for(const f in D.FIIL){YER_();const e=E[1],a=[e.x,e.z,e.hp];if(f==='iyilesir')e.hp=5e5;if(f==='susar')e.cd=0;const h=e.hp,px=P.x,pz=P.z,ex=e.x,ez=e.z;if(f==='gelir'){let ok=0;for(let q=0;q<13&&!ok;q++){e.x=P.x+Math.sin(q*.5)*6;e.z=P.z+Math.cos(q*.5)*6;ok=!blocked(e.x,e.z,.5);}}const d0=dist(e.x,e.z,P.x,P.z);D.FIIL[f](e,1);O[f]=[e.hp-h,+(dist(e.x,e.z,P.x,P.z)-d0).toFixed(2),e.aggro?1:0,+e.cd.toFixed(1),+(e.ail.frozen||0).toFixed(1),+(e.ail.shock||0).toFixed(1),f==='degisir'&&Math.hypot(P.x-ex,P.z-ez)<.01&&Math.hypot(e.x-px,e.z-pz)<.01?1:0];}for(const f in D.BEN)D.BEN[f](1,t);return [O,D.S.err]")
    O=r[0];ok('her yüklem dediğini yapar',O['donar'][4]>1 and O['yanar'][0]<0 and O['catlar'][0]<0 and O['carpilir'][5]>0 and O['savrulur'][0]<0 and O['gelir'][1]<-1.5 and O['susar'][3]>=2.9 and O['degisir'][6]==1 and O['unutur'][2]==0 and O['iyilesir'][0]>0 and r[1] is None,r)
    r=J(KUR+"const q=E[2];q.ail.frozen=0;const a=q.hp;D.FIIL.catlar(q,1);const b=a-q.hp;q.hp=1e6;q.ail.frozen=2;D.FIIL.catlar(q,1);return [b,1e6-q.hp,q.ail.frozen]");ok('donan çatlarken çok daha ağır vurulur',r[1]>r[0]*1.6 and r[2]==0,r)
    # gerçek olay yolu: düşman vurur, cümle kendiliğinden söylenir
    r=J(KUR+"C(['vurulursam','o','donar',null]);P.ifr=0;P.buff={};P.es=0;P.ail.frozen=0;P.roll=0;const e=E[0];for(let i=0;i<12&&D.S.n<1;i++){P.ifr=0;P.hp=ST.maxHp;enemyHitPlayer(e,ST.maxHp*.12,'phys','melee');}return [D.S.n,e.ail.frozen>0,D.say('yara')>0]");ok('gerçek vuruş cümleyi söyletir',r==[1,True,True],r)
    ok('halka kurulu ve cümleyi yazar',J("HALKA1093.S.L[0].t=1.4;return [HALKA1093.S.L.length,HALKA1093.S.L[0].an.startsWith('vurulursam|o|donar'),HALKA1093.S.err]")==[3,True,None])
    # --- kalıcılık
    ev("P.dil1093.c=[['oldururse','o','catlar',null]];P.dil1093.k.ecatlar=1;save();1");pg.wait_for_timeout(700);ok('sayfa hatası yok',not js,js[:3])
    pg.reload(wait_until='domcontentloaded',timeout=120000);pg.wait_for_function("()=>typeof document.querySelector('#bNew')?.onclick==='function'",timeout=120000)
    r=J("SHIP176.pass=1;const d=loadSave()||P;return d&&d.dil1093||null");ok('yenileyince cümle durur',bool(r) and r['c']==[['oldururse','o','catlar',None]] and r['k'].get('ecatlar')==1,r);c.close()
    c,pg,js,ev=ac(b,'&c1093=0');ev("P.lvl=30;P.dil1093={v:1,k:{},s:{},c:[['vurulursam','o','donar',null]]};openPanel('skills');1");pg.wait_for_timeout(1500)
    ok('kapalıyken iz yok',ev("!DIL1093.cadi()&&!document.querySelector('[data-dl93]')&&!HALKA1093.S.L.length") and not js,js[:3]);b.close()
print('dil1093:','TEMİZ' if not hata else 'KIRMIZI '+', '.join(hata));sys.exit(1 if hata else 0)
