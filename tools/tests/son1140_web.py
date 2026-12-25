#!/usr/bin/env python3
"""1140 · Gerçek son: son gün, vedalar, dört akıbet, mühür, eski kaydın korunması, otuz yıl sonraki yeni oyun, etkiler, mührü kırma; ?c1140=0 kapatır."""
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
    pg=c.new_page();js=[];pg.on('pageerror',lambda e:js.append(str(e)[:200]));pg.on('console',lambda m:js.append(m.text[:200]) if 'WebGLProgram' in m.text or '1140' in m.text else None)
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
    def cek(ad):
        if OUT:ev("render=R0;1");pg.wait_for_timeout(2500);pg.screenshot(path=f'{OUT}/{ad}.png');ev("render=()=>{};1")
    ev("window.R0=window.R0||render;render=()=>{};window.IL=n=>{for(let i=0;i<n;i++)GUN1140.tik(.1);};1")
    BAS="const d=document.createElement('button');d.dataset.sn='bas';document.body.appendChild(d);d.click();d.remove();"
    r=J("const a=storyHTML().includes('sn-k');P.heartDone=1;const h=storyHTML().includes('data-sn=\\\"bas');return [a,h]");ok('kalp düşmeden son gün açılmaz',r==[False,True],r)
    r=J(BAS+"GUN1140.tas();const L=SON1140.yasar(),o=[];for(const n of L){show29(HK29.by[n]);const q=HK29.el.querySelector('[data-ve1140]');if(q)q.click();o.push(SON1140.veN());}close29();return [SON1140.rec().g,L.length,o,!!GUN1140.S.m,GUN1140.S.it.label]");ok('yedi kişiyle vedalaşılır, son taş açılır',r[0]==1 and r[1]==7 and r[2]==[1,2,3,4,5,6,7] and r[3] and r[4]=='Son taş',r)
    r=J("P.deaths=30;P.maxFloor=120;P.k1078.atl=3;P.k1078.oluU=['Ulfar','Bera'];P.halk721.olu=[{n:'Unn'}];P.k1094={v:1,no:1,d:null,eski:[{kt:'Koll',as:'Vem'}],son:0,kac:null};const L=SON1140.sayfa('acik'),v=['Asger','Vali','Odd'].map(SON1140.veda);const y=SON1140.yasar().length;P.halk721.olu=[];return [L.length,L.join('|'),v,y]");ok('sözler ve son sayfa kayıttan yazılır; ölen vedalaşmaz','30 ölüm' in r[1] and 'Unn' in r[1] and '1 kişi asıldı' in r[1] and '3 kişi' in r[1] and 'Ulfar ve Bera' in r[1] and r[3]==6 and '120. kat' in r[2][2],r)
    r=J("openX('son1140');const b=[...document.querySelectorAll('#panel [data-sg]')],k=b.map(q=>[q.dataset.sg,q.disabled]);P.notes={};for(let i=0;i<10;i++)P.notes[i]=1;renderPanel();const i=!document.querySelector('#panel [data-sg=ilsa]').disabled;document.querySelector('#panel [data-sg=kapak]').click();const s=!document.querySelector('#panel [data-sg=bitir]').disabled;return [k,i,s]");ok('Ilsa on sayfa ister; seçim yapılınca bitirilir',r[0]==[['kapak',False],['acik',False],['nobet',False],['ilsa',True],['bitir',True]] and r[1] and r[2],r);cek('1_pencere')
    for k in('acik','nobet','ilsa'):
        r=J(f"closePanel();GUN1140.basla('{k}');IL(110);const m=GUN1140.S.mod,n=GUN1140.S.L.length;for(let i=0;i<30;i++)GUN1140.ileri();const i=GUN1140.S.i;document.querySelector('#sn1140 [data-sp=vaz]').click();return [m,n>=3,i===n-1,GUN1140.S.sc,P.rig.root.visible,P.rig.root.position.y,SON1140.bitik(),document.querySelector('#sn1140').className]");ok(f'{k} sahnesi oynar, vazgeçilebilir',r==['sayfa',True,True,None,True,0,False,''],r)
    ev("GUN1140.basla('kapak');IL(62);1");cek('2_kapak');ev("IL(40);for(let i=0;i<30;i++)GUN1140.ileri();1");cek('3_sayfa')
    r=J("document.querySelector('#sn1140 [data-sp=muhur]').click();const o=JSON.parse(localStorage.getItem(SAVEK));return [SON1140.bitik(),o.k1140.muh,o.k1140.son,o.lvl,!!SON1140.bekle(),SLOT]");ok('mühür kayda yazılır',r[:5]==[True,1,'kapak',12,True],r);cek('4_muhur');YUVA=r[5]
    ev("document.querySelector('#sn1140 [data-sp=otuz]').click();1");pg.wait_for_function("()=>typeof document.querySelector('#bNew')?.onclick==='function'&&!document.querySelector('#bNew').disabled&&!!document.querySelector('#bOtuz1140')",timeout=120000)
    ESKI=pg.evaluate("()=>window.__ev('localStorage.getItem(slotKey(%d))')"%YUVA)
    ev("SHIP176.pass=1;intro27Start=d=>{d&&d();return true};1");pg.evaluate("()=>document.querySelector('#bOtuz1140').click()");r=pg.evaluate("()=>[document.querySelector('#sn-c1140')?.textContent,document.querySelector('#createO').className]");ok('başlangıç ekranında otuz yıl sonra',bool(r[0]) and 'Yıl 60' in r[0] and 'hide' not in r[1],r)
    pg.wait_for_function("()=>!document.querySelector('#createO').classList.contains('gwait')",timeout=60000)  # 68_guard: yeni açılan ekran ilk anda tıklama almaz
    pg.evaluate("()=>{const n=document.querySelector('#cName');n.value='Torun';n.dispatchEvent(new Event('input'));document.querySelector('#cGo').click();}")
    pg.wait_for_function("()=>__ev(\"!!P?.rig&&MODE==='play'&&P.name==='Torun'\")",timeout=240000);ev("P.prolog10=1;KAM1087.S.bek=false;FGOV.grace=Infinity;1")
    pg.wait_for_function("()=>__ev('!!(P.k1140&&P.k1140.m)&&!!OTUZ1140.S.L.length')",timeout=120000);ev("window.R0=window.R0||render;render=()=>{};1")
    r=J("const m=P.k1140.m;return [SLOT,m.ad,m.son,m.lvl,P.lvl,P.k1078.kul,OTUZ1140.S.it.length,!!SON1140.bekle(),!!P.k1140.muh]");ok('yeni karakter başka yuvada, mirasla açılır',r[0]!=YUVA and r[1:5]==['QA','kapak',12,1] and r[5]<=2 and r[6]==1 and not r[7] and not r[8],r)
    ok('eski kayıt aynen durur',ESKI==ev("localStorage.getItem(slotKey(%d))"%YUVA) and json.loads(ESKI)['name']=='QA')
    r=J("const n=P.inv.length;OTUZ1140.oku();OTUZ1140.oku();const g=P.inv[P.inv.length-1];show29(HK29.by.Hollis);const q=HK29.el.querySelector('[data-ot1140]');q.click();const s=HK29.el.textContent;close29();return [P.inv.length-n,g.name,g.slot||g.kind,s.includes('dedemin')]");ok('heykelden bir kez yadigâr, halk hatırlar',r[0]==1 and 'QA' in r[1] and r[3],r)
    ev("P.x=OTUZ1140.S.p.x-1.6;P.z=OTUZ1140.S.p.z+2.4;1");cek('5_heykel')
    r=J("calcStats();const o=[];for(const k of['kapak','acik','nobet','ilsa']){P.k1140.m.son=k;OTUZ1140.S.m=0;OTUZ1140.kur();calcStats();const kl=P.k1078.kul=50;CK1078.G.find(g=>g.id==='son1140').fn(P.k1078);o.push([k,OTUZ1140.S.L.length,OTUZ1140.S.it.length,+(P.k1078.kul-kl).toFixed(1)]);}return [o,OTUZ1140.S.err]");ok('dört akıbetin kalede ayrı izi ve külü',r==[[['kapak',2,1,-3],['acik',2,1,1.2],['nobet',2,2,0],['ilsa',1,2,-3]],None],r)
    r=J("P.k1140.m.son='nobet';const z=Z;Z=newZone('dungeon',{act:0,alvl:3,floor:3});Z.kind='dungeon';const g=CK1078.gercek(Z);P.hp=1;const a=ON.first('die');const h=P.hp>1;const b=P.k1140.ng;P.hp=1;const c=ON.first('die');Z=z;P.hp=ST.maxHp;return [g,!!a,h,b>0,!!c]");ok('aşağıda kalan bir kez kaldırır',r==[True,True,True,True,False],r)
    ok('hata yok',not js and ev("!GUN1140.S.err&&!OTUZ1140.S.err"),[js[:3],ev("[GUN1140.S.err,OTUZ1140.S.err].join('|')")])
    # mühürlü kaydı aç, mührü kır
    r=J("P.k1140={v:{},son:'acik',muh:1,sy:['bir','iki'],ms:SON1140.mirasYap('acik')};GUN1140.ac('muhur');const s=q=>document.querySelector('#sn1140 [data-sp='+q+']');s('oku').click();const t=document.querySelector('#sn1140').textContent;s('geri').click();s('kir').click();const e=s('kir').textContent;const k=SON1140.bitik();s('kir').click();return [t.includes('iki'),e,k,SON1140.bitik(),document.querySelector('#sn1140').className]");ok('son sayfa yeniden okunur, mühür iki adımda kırılır',r[0] and 'Emin' in r[1] and r[2] and not r[3] and r[4]=='',r);c.close()
    if OUT:
        for n,w,h in(('yatay',844,390),('dikey',390,844)):
            c,pg,js,ev=ac(b,'&lang=en',w=w,h=h);ev("window.R0=window.R0||render;render=()=>{};P.heartDone=1;P.k1140={g:1,v:{Hollis:1,Odd:1,Vali:1}};GUN1140.S.sec='nobet';openX('son1140');1");cek('6_'+n);ev("closePanel();P.deaths=9;GUN1140.S.son='nobet';GUN1140.S.L=SON1140.sayfa('nobet');GUN1140.S.i=2;GUN1140.ac('sayfa');1");cek('7_'+n);ev("P.k1140.son='nobet';GUN1140.ac('muhur');1");cek('8_'+n);c.close()
    c,pg,js,ev=ac(b,'&c1140=0');ok('?c1140=0 kapatır',ev("!SON1140.AK&&!SON1140.on()&&!XP.son1140&&!SON1140.kart()"));c.close();b.close()
print('TEMİZ' if not hata else 'KIRMIZI: '+', '.join(hata));sys.exit(1 if hata else 0)
