#!/usr/bin/env python3
"""1132 · Ağıl: kalıtım kuralı, yem ve açlık, yumurta, anne, yoldaş, heybe, kaçak, pencere.
Kullanım: python3 tools/tests/agil1132_web.py [ÇIKTI_KLASÖRÜ]"""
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
    pg=c.new_page();js=[];pg.on('pageerror',lambda e:js.append(str(e)[:200]));pg.on('console',lambda m:js.append(m.text[:200]) if 'WebGLProgram' in m.text or '1132' in m.text else None)
    pg.add_init_script(("localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km2set',JSON.stringify({q:'high',sound:false,k21cin:false,lang:'__L__'}));").replace('__L__','en' if 'lang=en' in q else 'tr'))
    pg.emulate_media(reduced_motion='reduce');pg.goto(f'http://127.0.0.1:{srv.server_port}/index.html?lang='+('en' if 'lang=en' in q else 'tr')+q.replace('&lang=en',''),wait_until='domcontentloaded',timeout=120000);ev=lambda s:pg.evaluate('s=>window.__ev(s)',s)
    pg.wait_for_function("()=>typeof document.querySelector('#bNew')?.onclick==='function'",timeout=120000)
    ev("SHIP176.pass=1;intro27Start=d=>{d&&d();return true};(()=>{const p=newPlayer('sovalye','QA',0);p.intro27=1;p.prolog10=1;startGame(p,true);KAM1087.S.bek=false;})();1")
    pg.wait_for_function("()=>__ev(\"!!P?.rig&&MODE==='play'\")&&"+YUK,timeout=240000)
    ev("KAM1087.S.bek=false;FGOV.grace=Infinity;document.querySelectorAll('#kmnew,#s1intro,#dly5,.modal,#w4intro,#atl7,.xdoor').forEach(x=>x.remove());1");return c,pg,js,ev
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'],executable_path=os.getenv('KM_CHROME') or None)
    def jj(ev):return lambda s:json.loads(ev('JSON.stringify((()=>{'+s+'})())'))
    c,pg,js,ev=ac(b,w=900,h=560);J=jj(ev);ev("P.gold=5000;1")
    r=J("""const G=GEN1132;let s=17;const x=()=>{s=(s*16807)%2147483647;return s/2147483647};const D={boy:[.5,.5],bacak:[.5,.5],govde:[.5,.5],boyun:[.5,.5],kuyruk:[.5,.5],boynuz:[0,3],sirt:[0,1],post:[0,3],desen:[0,0],huy:[0,1],kus:[7,0]};let dk=0,ks=0,ct=0;const N=6000;for(let i=0;i<N;i++){const f=G.gor(G.melez(D,D,x));if(f.sirt)dk++;if(f.kus)ks++;if(f.boynuz===3)ct++;}const u=G.gor(G.melez(D,Object.assign({},D,{kus:[9,0]}),x));return [G.gor(D).sirt,dk/N,ks/N,ct/N]""")
    ok('çekinik özellik dörtte bir çıkar, akraba kusuru dörtte bir',r[0]==0 and all(.22<v<.285 for v in r[1:]),r)
    r=J("""const G=GEN1132;let s=5;const x=()=>{s=(s*16807)%2147483647;return s/2147483647};const O=[];for(let i=0;i<5;i++){const h={g:G.yabani(i,x,i*3+1)},g=G.guc(h),a=BEDEN1132.yap(h,1),p=a.m.geometry.attributes,w=p.skinWeight.array;let k=0,nn=0;for(let j=0;j<w.length;j+=4)if(Math.abs(w[j]+w[j+1]+w[j+2]+w[j+3]-1)>.02)k++;for(const v of p.position.array)if(!(v===v))nn++;for(let q=0;q<40;q++)BEDEN1132.can(a,.05,{spd:3,vur:q/40});let kb=0;a.k.forEach(b=>{if(!(b.rotation.x===b.rotation.x))kb++;});O.push([k,nn,kb,a.m.geometry.index.count/3|0,+g.can.toFixed(2),+g.vur.toFixed(2),+g.hiz.toFixed(1),g.yuk,g.yer,g.omur]);BEDEN1132.at(a);}return O""")
    ok('beş soyun bedeni sağlam, hepsi 6 bin üçgen altında',all(q[:3]==[0,0,0] and q[3]<6000 for q in r),[q[3] for q in r]);print('  güçler',[q[4:] for q in r])
    r=J("""const G=GEN1132,r=G.baslat();let s=3;const x=()=>{s=(s*16807)%2147483647;return s/2147483647};const yn=(si,c,d)=>{const h=G.dog(r,{i:++r.no,g:G.yabani(si,x,++s),so:si});h.c=c;h.d=G.gun()-d;return h;};window.YN=yn;const a=yn(0,0,12),b=yn(4,1,12),y=yn(2,0,0);r.y=50;const v=[G.cift(a.i,b.i),G.cift(a.i,b.i),G.yolla(y.i),G.yolla(a.i)],g=G.gun(),R=G.C.rec();for(let i=0;i<3;i++)G.C.tik();const yu=r.Y.length,ye=r.y;for(let i=0;i<4;i++)G.C.tik();const h=r.L[r.L.length-1];return [v,yu,ye,r.L.length,h.an===a.i,h.bb===b.i,G.yas(h),a.dg]""")
    ok('çift üç katta yumurta, dört katta yavru; yavru ve eşli hayvan inemez',r[0]==[True,False,False,False] and r[1]==1 and r[3]==4 and r[4] and r[5] and r[6]==0 and r[7]==1 and r[2]<50,r)
    r=J("""const G=GEN1132,r=G.rec();r.y=0;r.L.forEach(h=>h.ac=0);const n=r.L.length,al=P.gold;G.C.tik();const a1=r.L.filter(h=>h.ac===1).length,g1=P.gold;G.C.tik();const g2=P.gold;for(let i=0;i<4;i++)G.C.tik();return [n,a1,al-g1,g1-g2>0,r.L.length,r.kc.length,G.C.rec().ol.slice(-1)[0][1]]""")
    ok('aç kalan önce kaleyi yer, altıncı katta kaçar',r[1]==r[0] and r[2]==0 and r[3] and r[4]==0 and r[5]>=3,r)
    r=J("""const G=GEN1132,r=G.rec();r.kc.length=0;const h=YN(0,0,200);h.g=JSON.parse(JSON.stringify(h.g));r.y=80;G.C.tik();const o=r.L.length;r.ana.push({g:h.g,so:0,b:G.gun()+1,yv:999});G.C.tik();const gel=r.L.length;const c=YN(1,1,3);c.yv=555;r.ana.push({g:h.g,so:0,b:G.gun()+1,yv:555});G.C.tik();const an=r.L.find(q=>q.ken);return [o,gel,!!an,an&&c.an===an.i,r.ana.length]""")
    ok('yaşlı ölür; anne yavrusu varsa kalır, yoksa döner',r==[0,0,True,True,0],r)
    # kale
    ev("(()=>{const r=P.k1132;while(r.L.length<4)YN(r.L.length,r.L.length%2,30);r.Y.push({i:++r.no,g:r.L[0].g,b:GEN1132.gun()+3,cat:0});r.y=60;YER1132.agil();const p=YER1132.S.p;P.x=p.x+.4;P.z=p.z+3.4;for(let i=0;i<8;i++)YER1132.agil();})()")
    r=J("const S=YER1132.S,s0=S.A.map(a=>[a.x,a.z]);for(let i=0;i<900;i++)YER1132.gez(.05);const y=S.A.filter((a,i)=>Math.hypot(a.x-s0[i][0],a.z-s0[i][1])>.3).length,t=S.A.filter(a=>blocked(a.x,a.z,.2)||Math.hypot(a.x-S.p.x,a.z-S.p.z)>6).length;return [S.err,S.A.length,y,t,S.ym.length]")
    ok('ağılda dolaşırlar, duvara ve yalağa girmezler',r[0] is None and r[1]>=4 and r[2]>=2 and r[3]==0 and r[4]==1,r)
    pg.wait_for_timeout(3500)
    if OUT:pg.screenshot(path=f'{OUT}/0_agil.png')
    ev("PEN1132.S.i=P.k1132.L.find(h=>GEN1132.yetiskin(h)).i;openX('agil1132')");pg.wait_for_timeout(1500);r=pg.evaluate("()=>{const p=document.querySelector('#panel .ag');return [p.querySelectorAll('.aglist li').length,p.querySelectorAll('[data-ag=es]').length,p.scrollWidth-p.clientWidth,p.querySelectorAll('.aglist img').length]}")
    ok('pencere açılır, taşma yok',r[0]>=5 and r[2]<=1 and r[3]>=4,r)
    if OUT:pg.screenshot(path=f'{OUT}/1_pencere.png')
    n=pg.evaluate("()=>document.querySelectorAll('#panel [data-ag=yol]').length");pg.click('#panel [data-ag=yol]') if n else None;pg.wait_for_timeout(700);ok('yanımda insin düğmesi',ev("P.k1132.yol>0"));ev("closePanel();1")
    # kat
    ev("P.atl7={};for(let i=0;i<60;i++)P.atl7[i]='katedral';P.lvl=30;P.maxFloor=60;calcStats();P.hp=ST.maxHp;P.ifr=9e9;YER1132.S.zorla=1;P.k1132.Y.length=0;P.k1132.kc.length=0;window.KF=Z;enterFloor(8)")
    pg.wait_for_function("()=>__ev('Z!==KF')&&"+YUK,timeout=240000);pg.wait_for_timeout(1500);TEM="for(const e of Z.enemies)if(e.rig)e.rig.root.visible=false;Z.enemies.length=0;document.querySelectorAll('#atl7,.modal,#dly5').forEach(x=>x.remove());";ev(TEM+"1")
    # Eski bölgenin yoldaş kaydı bir kare kalabilir: yalnız güncel katın canlı nesnesini sına.
    pg.wait_for_function("()=>__ev(\"!!YER1132.S.al&&YER1132.S.al.z===Z&&Z.allies.includes(YER1132.S.al.a)\")",timeout=35000)
    r=J("const S=YER1132.S;return [S.err,!!S.al,!!S.yu,Z.allies.filter(a=>a.y1132).length]");ok('hayvan yanında, katta yuva var',r==[None,True,True,1],r)
    r=J(TEM+"""const a=YER1132.S.al.a,p=freeSpot(Z,P.x+3,P.z),e=spawnEnemy(Z,'zombie',p.x,p.z,0,{aggro:1});e.hp=e.max=1e7;e.dmg=0;const h0=e.hp;for(let i=0;i<260;i++){a.cd-=.03;a.tik(.03);}const v=h0-e.hp;hitTarget(e,a,10,'phys');const c=a.max-a.hp;Z.enemies.length=0;e.rig.root.visible=false;return [v>0,c>5,YER1132.S.err]""")
    ok('hayvan vurur ve yara alır',r==[True,True,None],r)
    r=J("""const it=JSON.parse(JSON.stringify(P.eq.weapon||{kind:'gear',slot:'weapon',rar:1,name:'x',mods:[]}));it.id='t1132';P.inv.push(it);const v=YER1132.yukle(P.inv[P.inv.length-1]),n=P.k1132.hey.length,b=YER1132.bosalt(P.k1132.hey[0]);YER1132.yukle(P.inv[P.inv.length-1]);const a=YER1132.S.al,g0=Z.ground?Z.ground.length:(Z.drops||[]).length;return [v,n,b,P.k1132.hey.length]""")
    ok('heybe yüklenir ve boşalır',r==[True,1,True,1],r)
    ev("openX('heybe1132')");pg.wait_for_timeout(900)
    if OUT:pg.screenshot(path=f'{OUT}/2_heybe.png')
    ev("closePanel();1");L0=ev("P.k1132.L.length")
    r=J("const Y=YER1132.S.yu,v=YER1132.al(Y),A=YER1132.S.an;return [v,!!P.k1132.tas,!!A,A&&Z.enemies.includes(A.e),YER1132.S.err]");ok('yumurta alınınca anne saldırır',r==[True,True,True,True,None],r)
    r=J("const r=P.k1132;YER1132.catla();YER1132.catla();const c=r.tas.cat;dealHit(YER1132.S.an.e,minionInst('skelW'),1e6,{});return [c,r.tas.oks,!!YER1132.S.olu]");ok('kabuk çatlar, anne ölünce yavru öksüz',r==[2,1,True],r)
    pg.wait_for_timeout(2500);r=J("const o=YER1132.S.olu;return [o.t>0,o.a.root.parent===Z.group,YER1132.S.err]");ok('annenin bedeni yerde kalır',r==[True,True,None],r)
    if OUT:pg.screenshot(path=f'{OUT}/3_anne.png')
    ev("window.KF=Z;switchZone(TOWN,{x:30,z:33})");pg.wait_for_timeout(1500);r=J("const r=P.k1132;return [r.tas,r.Y.length,r.hey.length,P.stash.some(i=>i&&i.id==='t1132'),YER1132.S.err]");ok('dönünce yumurta samana, heybe sandığa',r==[None,1,0,True,None],r)
    # ölüm ve kaçış
    ev("window.KF=Z;enterFloor(9)");pg.wait_for_function("()=>__ev('Z!==KF')&&"+YUK,timeout=240000);ev(TEM+"1")
    # Eski bölgenin yoldaş kaydı bir kare kalabilir: yalnız güncel katın canlı nesnesini sına.
    pg.wait_for_function("()=>__ev(\"!!YER1132.S.al&&YER1132.S.al.z===Z&&Z.allies.includes(YER1132.S.al.a)\")",timeout=35000)
    r=J("const n=P.k1132.L.length,a=YER1132.S.al.a;a.h.g.huy=[0,0];a.gu=GEN1132.guc(a.h);a.hp=-1;updateAllies(.016);return [n,Z.allies.length]");pg.wait_for_timeout(3500);q=J("return [P.k1132.L.length,P.k1132.yol,YER1132.S.al,P.k1132.ol.slice(-1)[0].n,YER1132.S.err]");ok('ölen hayvan defterden düşer',q[0]==r[0]-1 and q[1:]==[0,None,'dustu',None],[r,q])
    r=J("const r=P.k1132,h=r.L.find(q=>GEN1132.yetiskin(q));h.g.huy=[1,1];h.yr=0;r.yol=h.i;const a=YER1132.indir();a.hp=a.max*.2;const n=r.L.length;for(let i=0;i<90;i++)if(Z.allies.includes(a))a.tik(.03);return [Z.allies.includes(a),r.L.length===n,h.yr>GEN1132.gun(),r.yol,YER1132.S.err]");ok('ürkek ölmez, eve kaçar',r==[False,True,True,0,None],r)
    ok('hata yok',not js,js[:3]);c.close()
    if OUT:
        for n,w,h in(('yatay',844,390),('dikey',390,844)):
            c,pg,js,ev=ac(b,'&lang=en',w=w,h=h);ev("(()=>{const G=GEN1132,r=G.baslat();let s=9;const x=()=>{s=(s*16807)%2147483647;return s/2147483647};for(let i=0;i<4;i++){const h=G.dog(r,{i:++r.no,g:G.yabani(i,x,i*3+1),so:i});h.c=i%2;h.d=G.gun()-(i===2?1:20);}})();openX('agil1132')");pg.wait_for_timeout(2500);pg.screenshot(path=f'{OUT}/4_{n}.png');r=pg.evaluate("()=>{const p=document.querySelector('#panel .ag');return [p.scrollWidth-p.clientWidth,Math.round(document.querySelector('#panel').getBoundingClientRect().top)]}");ok(f'{n} taşma yok',r[0]<=1 and r[1]>=0,r);c.close()
    c,pg,js,ev=ac(b,'&c1132=0');ok('?c1132=0 kapatır',ev("!GEN1132.on()&&!XP.agil1132&&!ENEMY.ana1132"));c.close();b.close()
print('TEMİZ' if not hata else 'KIRMIZI: '+', '.join(hata));sys.exit(1 if hata else 0)
