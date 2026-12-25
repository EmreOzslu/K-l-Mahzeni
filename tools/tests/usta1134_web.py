#!/usr/bin/env python3
"""1134 · Ustalar: yerleşim ve süre kuralı, 24 usulün her biri, ders sayacı, ölüm, kaleye dönüş, talim yeri, pencere."""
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
    pg=c.new_page();js=[];pg.on('pageerror',lambda e:js.append(str(e)[:200]));pg.on('console',lambda m:js.append(m.text[:200]) if 'WebGLProgram' in m.text or '1134' in m.text else None)
    pg.add_init_script(("localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km2set',JSON.stringify({q:'high',sound:false,k21cin:false,lang:'__L__'}));").replace('__L__','en' if 'lang=en' in q else 'tr'))
    pg.emulate_media(reduced_motion='reduce');pg.goto(f'http://127.0.0.1:{srv.server_port}/index.html?lang='+('en' if 'lang=en' in q else 'tr')+q.replace('&lang=en',''),wait_until='domcontentloaded',timeout=120000);ev=lambda s:pg.evaluate('s=>window.__ev(s)',s)
    pg.wait_for_function("()=>typeof document.querySelector('#bNew')?.onclick==='function'",timeout=120000)
    ev("SHIP176.pass=1;intro27Start=d=>{d&&d();return true};(()=>{const p=newPlayer('sovalye','QA',0);p.intro27=1;p.prolog10=1;startGame(p,true);KAM1087.S.bek=false;})();1")
    pg.wait_for_function("()=>__ev(\"!!P?.rig&&MODE==='play'\")&&"+YUK,timeout=240000)
    ev("KAM1087.S.bek=false;FGOV.grace=Infinity;document.querySelectorAll('#kmnew,#s1intro,#dly5,.modal,#w4intro,#atl7,.xdoor').forEach(x=>x.remove());1");return c,pg,js,ev
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'],executable_path=os.getenv('KM_CHROME') or None)
    def jj(ev):return lambda s:json.loads(ev('JSON.stringify((()=>{'+s+'})())'))
    c,pg,js,ev=ac(b,w=900,h=560);J=jj(ev);ev("P.gold=5000;P.lvl=12;P.maxFloor=60;calcStats();P.hp=ST.maxHp;P.atl7={};for(let i=0;i<60;i++)P.atl7[i]='katedral';1")
    def kata(f):
        ev(f"window.KF=Z;P.ifr=9e9;enterFloor({f})");pg.wait_for_function("()=>__ev('Z!==KF')&&"+YUK,timeout=240000);pg.wait_for_timeout(900);ev("document.querySelectorAll('#atl7,.modal,#dly5').forEach(x=>x.remove());P.ifr=9e9;1")
    r=J("""const A=USTA1134,r=A.rec();const Y=A.yerler(r),f=Object.values(Y);const G=A.GR.map(g=>A.UK.filter(u=>A.U[u].g===g).length);return [f.length,new Set(f).size,f.some(x=>x%5===0),Math.min(...f)>=2&&Math.max(...f)<=99,G,new Set(A.UK.map(u=>A.U[u].ad)).size]""");ok('24 usta, 24 ayrı kat, patron katı yok, yer başına sekiz',r==[24,24,False,True,[8,8,8],24],r)
    r=J("""const A=USTA1134,mf=P.maxFloor;P.maxFloor=10;P.us1134=null;const r=A.rec(),Y=A.yerler(r),L=A.UK.filter(u=>Y[u]<=10).sort((a,b)=>r.s[a]-r.s[b]),u=L[0];const v0=A.vakit(r,u);let o=null,n=0;while(!o&&n<60){n++;o=A.indi(1);}const say=Object.keys(r.o).length;P.maxFloor=mf;return [v0,o===u,n,say,A.tak(r,u),A.ogren(r,L[1]),r.w[A.U[L[1]].g]===L[1],A.vakit(r,L[1])]""");ok('kırk iniş aranmayan usta ölür, öğrenilenin süresi durur',r==[40,True,40,1,False,True,True,None],r)
    ev("P.us1134=null;USTA1134.rec().t=77;1");kata(6)
    r=J("const k=TALIM1134.S.kt;if(!k)return [TALIM1134.S.err];P.x=k.x+1;P.z=k.y+1;TALIM1134.konus(k.u);const l=k.it.label;TALIM1134.konus(k.u);const a=Z.allies.find(a=>a.us34);return [k.u,l!==undefined&&/Göster/.test(l),!!a,a&&a.max>50,!!a.rig.h1090,!!USUL1134.S.ak.kul,BEDEN1134.S.err]");ok('6. kattaki usta dersi başlatır, yanında yürür',r==['kul',True,True,True,True,True,None],r)
    if OUT:pg.wait_for_timeout(1500);ev("window.R0&&(render=R0);1");pg.screenshot(path=f'{OUT}/0_ders.png')
    ev("window.R0=window.R0||render;render=()=>{};window.H=(ak)=>{const S=USUL1134.S;S.ak={};for(const k of ak)S.ak[k]=1;S.rg=1;S.sv=-99;S.ag=-9;S.te=S.de=null;S.tn=0;S.yo=S.so=S.yu=-9;S.tu=S.kt=-99;S.vx=S.vz=0;S.du=0;S.ro=-9;};window.YER=(()=>{for(let i=0;i<400;i++){const o=Z.rooms[i%Z.rooms.length],x=o.cx+(i%7-3)*.7,y=o.cy+(i%5-2)*.7;let ok=1;for(let a=-3;a<=3&&ok;a++)for(let b=-3;b<=3;b++)if(blocked(x+a,y+b,.3)){ok=0;break;}if(ok)return {x,z:y};}return null;})();1")
    # hedef: açık alanda tek düşman; C.m ölçülür
    M=lambda ak,hz='':J("H(%s);P.x=YER.x;P.z=YER.z;const e=window.E0||(window.E0=Z.enemies.find(e=>!e.boss&&!e.dead&&e.rar<2)),S=USUL1134.S;e.dead=0;e.hp=e.max=1e6;e.x=P.x+1.5;e.z=P.z;e.act=null;e.boss=0;e.face=Math.atan2(P.x-e.x,P.z-e.z);e.dv34=0;e.tk34=0;P.hp=ST.maxHp;%s;const C={m:1,add:0};USUL1134.onVur(e,{},C);return +C.m.toFixed(3)"%(json.dumps(ak),hz))
    q={}
    q['ters']=[M(['ters']),M(['ters'],'e.face+=Math.PI')];q['gec']=[M(['gec']),M(['gec'],"e.act='swing'"),M(['gec'],"e.act='swing';e.boss=1")];q['agir']=[M(['agir']),M(['agir'],'S.sv=S.t-.5')]
    q['son']=[M(['son']),M(['son'],'e.hp=1e5'),M(['son'],'e.hp=1e5;e.boss=1')];q['tek']=[M(['tek']),M(['tek'],'S.te=e;S.tn=4'),M(['tek'],'S.te=e;S.tn=10')];q['dagit']=[M(['dagit']),M(['dagit'],'S.de=e'),M(['dagit'],'S.de={}')]
    q['cek']=[M(['cek']),M(['cek'],'S.vx=-4'),M(['cek'],'S.vx=4')];q['yokus']=[M(['yokus']),M(['yokus'],'S.yo=S.t+1')];q['sog']=[M(['sog']),M(['sog'],'S.so=S.t+1')];q['yud']=[M(['yud']),M(['yud'],'S.yu=S.t+1')];q['ipten']=[M(['ipten']),M(['ipten'],'P.hp=ST.maxHp*.2')]
    ok('on bir vuruş usulü yazdığı kadar vurur',q=={'ters':[1,1.6],'gec':[1,1.5,1.25],'agir':[2,1],'son':[1,3,1],'tek':[1,1.3,1.6],'dagit':[1,1,1.25],'cek':[1,1.3,1],'yokus':[1,1.3],'sog':[1,1.5],'yud':[1,1.25],'ipten':[1,1.35]},q)
    r=J("""H(['duvar']);let W=null;for(let i=0;i<Z.W*Z.H&&!W;i++){const x=i%Z.W,y=(i/Z.W)|0;if(cellAt(Z,x,y)===0&&!blocked(x+.5,y+.5,.3)&&!blocked(x-1.5,y+.5,.3)&&!blocked(x-.5,y+.5,.3)&&blocked(x+1.5,y+.5,.12)&&blocked(x+1.1,y+.5,.12))W=[x+.5,y+.5];}const e=E0;e.boss=0;e.x=W[0];e.z=W[1];P.x=W[0]-1.4;P.z=W[1];e.ail.stunned=0;e.dv34=0;const C={m:1};USUL1134.onVur(e,{},C);const m=+C.m.toFixed(2),st=e.ail.stunned;H(['sirt']);P.x=W[0];P.z=W[1];const d=USUL1134.yara(10,{x:W[0]-2,z:W[1]},'phys','attack');return [m,st,+d.toFixed(2),USUL1134.yara(10,{x:W[0]+2,z:W[1]},'phys','attack')]""");ok('duvar: düşman sıkışınca %45, sırtın duvardayken %30',r==[1.45,.5,7,10],r)
    r=J("""const Y=USUL1134.yara,S=USUL1134.S,o=[];P.x=YER.x;P.z=YER.z;P.hp=ST.maxHp;H(['kok']);o.push(Y(10,null,'phys','a'));S.du=2;o.push(Y(10,null,'phys','a'));H(['tut']);P.hp=ST.maxHp*.5;o.push(Y(ST.maxHp*.1,null,'phys','a')>0,Y(ST.maxHp*.3,null,'phys','a'),Y(ST.maxHp*.3,null,'phys','a')>0);H(['ipten']);P.hp=ST.maxHp*.2;o.push(Y(10,null,'phys','a'));H(['pay']);P.hp=ST.maxHp;const a=Z.allies.find(a=>a.us34);a.x=P.x+1;a.z=P.z;const h=a.hp;o.push(Y(20,null,'phys','a'),+(h-a.hp).toFixed(1));H(['kok','tut']);S.du=2;o.push(Y(10,null,'phys','dot'));return o""");ok('korunma usulleri: kımıldama, nefes, son söz, yük',r==[10,6.5,True,0,True,8.5,15,5,None],r)
    r=J("""const S=USUL1134.S,o=[];P.x=YER.x;P.z=YER.z;const e=E0;e.boss=0;H(['kul']);e.x=P.x+1;e.z=P.z;e.ail.stunned=0;USUL1134.takla();o.push(e.ail.stunned);H(['ip']);S.px=P.x-2;S.pz=P.z;e.x=P.x+3;e.z=P.z;S.t+=5;USUL1134.takla();S.t+=.6;USUL1134.takla();o.push(dist(e.x,e.z,P.x-2,P.z)<1.2);H(['yokus']);USUL1134.takla();S.hb=0;const m0=ST.move;USUL1134.akis(.016);o.push(S.hz,ST.move>m0*1.1);S.t+=5;S.hb=0;USUL1134.akis(.016);o.push(S.hz);
      /* düşman o an sıradan vuruştan da hasar almıyor olabilir: vurulabilen ilk düşmanla ölçülür */
      const V=[e,...Z.enemies.filter(q=>q!==e&&!q.boss&&!q.dead&&q.rar<2)].find(q=>{q.hp=q.max=1e6;q.x=P.x+.5;q.z=P.z;return dealHit(q,Object.assign({},uS(),{call:1}),1,{fx:P.x,fz:P.z,kb:0})>0;});
      H(['ic']);V.hp=V.max=1e6;USUL1134.takla();P.roll=.3;V.x=P.x+.5;V.z=P.z;USUL1134.akis(.016);const h=V.hp;USUL1134.akis(.016);o.push(h<1e6,V.hp===h);P.roll=0;
      H(['kala']);const L=Z.enemies.filter(e=>!e.dead).slice(0,6),k=L.map(q=>[q.x,q.z]);L.forEach((q,i)=>{q.x=P.x+Math.sin(i)*2.5;q.z=P.z+Math.cos(i)*2.5;});S.hb=0;USUL1134.akis(.016);o.push(S.hz>=30);L.forEach((q,i)=>{q.x=k[i][0];q.z=k[i][1];});
      H(['bos']);P.mp=0;S.t+=10;USUL1134.akis(1);o.push(+(P.mp/ST.maxMp).toFixed(2));H(['kan']);P.hp=ST.maxHp;P.mp=0;o.push(payCost(5),P.mp,+((ST.maxHp-P.hp)/ST.maxHp).toFixed(2));H(['agit']);P.hp=ST.maxHp*.5;USUL1134.olduren(e);o.push(+(P.hp/ST.maxHp).toFixed(3));
      H(['tas']);const q=Z.enemies.find(q=>q!==e&&!q.dead&&!q.boss);q.hp=q.max=1e6;q.x=P.x+1;q.z=P.z;e.x=P.x+2;e.z=P.z;USUL1134.olduren(e);o.push(q.hp<1e6);H(['yud']);S.fl=3;P.fl[0]=2;P.hp=ST.maxHp;USUL1134.akis(.016);o.push(S.yu>S.t+5);P.fl[0]=3;S.hz=0;calcStats();return o""");ok('ayak ve nefes usulleri işler',r[0]==1 and r[1:]==[True,30,True,0,True,True,True,.12,True,0,.02,.515,True,True],r)
    r=J("""const r=USTA1134.rec(),u='kul',a=Z.allies.find(a=>a.us34);USUL1134.guncel();P.x=a.x;P.z=a.z;r.p[u]=0;for(let i=0;i<7;i++)USUL1134.olur(u);const n=r.p[u],b=r.l[u];USUL1134.olur(u);return [n,b===undefined,r.l[u],r.w.ayak,USUL1134.S.der,!!USUL1134.S.al,Object.keys(USUL1134.S.ak)]""");ok('sekizinci tekrarda öğrenilir ve takılır',r==[7,True,1,'kul',None,True,['kul']],r)
    ev("window.KF=Z;switchZone(TOWN,{x:21,z:40});1");pg.wait_for_timeout(2500);r=J("TALIM1134.talim();const r=USTA1134.rec();return [r.k.kul,USUL1134.S.ak.kul,TALIM1134.S.K.map(k=>k.u),!!TALIM1134.S.me,TALIM1134.S.err,USUL1134.S.err]");ok('sağ dönen usta kaleye yerleşir, usul güçlenir',r==[1,1.25,['kul'],True,None,None],r)
    if OUT:
        ev("render=R0;for(const u of['ters','agit','gec']){USTA1134.ogren(USTA1134.rec(),u);USTA1134.rec().k[u]=1;}USTA1134.rec().o.tut=3;P.x=TALIM1134.S.p.x+.5;P.z=TALIM1134.S.p.z+3;1");pg.wait_for_timeout(7000);pg.screenshot(path=f'{OUT}/1_talim.png');ev("openX('usta1134')");pg.wait_for_timeout(1600);pg.screenshot(path=f'{OUT}/2_pencere.png');ev("closePanel();render=()=>{};1")
    r=J("openX('usta1134');const b=document.querySelector('#panel [data-us=kul]');const a=b.getAttribute('aria-pressed');b.click();const r=USTA1134.rec();return [a,r.w.ayak,!!USUL1134.S.ak.kul,(closePanel(),1)]");ok('pencereden bırakılır',r==['true',None,False,1],r)
    # ders bitmeden ölüm: usul kaybolur
    kata(2);r=J("const k=TALIM1134.S.kt;if(!k)return 0;const u=k.u;TALIM1134.konus(u);TALIM1134.konus(u);USUL1134.olur(u);const a=Z.allies.find(a=>a.us34);a.hp=0;updateAllies(.016);USUL1134.bak();const r=USTA1134.rec();return [u,r.o[u],!r.l[u],USUL1134.S.der,Object.keys(USUL1134.S.ak).includes(u)]");ok('ders bitmeden ölen ustanın usulü kaybolur',r==['yud',2,True,None,False],r)
    kata(1);kata(2);r=J("return [!!TALIM1134.S.kt,Z.inter.filter(i=>i.kind==='iz1134').length,USTA1134.ogren(USTA1134.rec(),'yud')&&0]");ok('katında yalnız izi kalır',r[:2]==[False,1],r)
    ok('hata yok',not js and ev("!TALIM1134.S.err&&!USUL1134.S.err&&!BEDEN1134.S.err"),[js[:3],ev("[TALIM1134.S.err,USUL1134.S.err,BEDEN1134.S.err].join('|')")]);c.close()
    if OUT:
        for n,w,h in(('yatay',844,390),('dikey',390,844)):
            c,pg,js,ev=ac(b,'&lang=en',w=w,h=h);ev("P.maxFloor=60;for(const u of['ters','agit','gec','kok'])USTA1134.ogren(USTA1134.rec(),u);openX('usta1134')");pg.wait_for_timeout(2500);pg.screenshot(path=f'{OUT}/3_{n}.png');r=pg.evaluate("()=>{const p=document.querySelector('#panel .us');return [p.scrollWidth-p.clientWidth,Math.round(document.querySelector('#panel').getBoundingClientRect().top)]}");ok(f'{n} taşma yok',r[0]<=1 and r[1]>=0,r);c.close()
    c,pg,js,ev=ac(b,'&c1134=0');ok('?c1134=0 kapatır',ev("!USTA1134.AK&&!XP.usta1134"));c.close();b.close()
print('TEMİZ' if not hata else 'KIRMIZI: '+', '.join(hata));sys.exit(1 if hata else 0)
