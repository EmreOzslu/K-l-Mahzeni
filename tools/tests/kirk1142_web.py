#!/usr/bin/env python3
"""1142 · Sigvald'ın kırk günü: Njal'ın kartından giriş, ışık kuralı, baştan sona iki oynanış, üçer akıbet, kapı, kayıt ve geri dönüş, kahramanın sayaçları; ?c1142=0 kapatır."""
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
# basit oyuncu: ışıktaki en yakın düşmana yürür ve vurur; "kotu" sıyrılmaz
BOT=r"""window.BOT42=(function(){const I=INIS1142,K=KIRK1142;const L=[];
 /* basit oyuncu: en yakın ışıktaki düşmana yürür, vurur; darbe gelirken sıyrılmaz (kötü oyuncu) ya da çekilir (iyi) */
 function yur(a,h,v,dt){const o={x:P.x,z:P.z,sp:0,f:0};I.yuru(Z,o,h,v,dt);P.moving=Math.hypot(o.x-P.x,o.z-P.z)/dt;P.x=o.x;P.z=o.z;P.face=o.f;}
 function adim(mod,dt){const z=Z,a=z.an;let v=5;const E=a.E.filter(e=>!e.ol);P.moving=0;
  if(a.sahne){if(!a.dur){const it=a.nk[2];if(I.uz(P,it)>1.2)yur(a,it,v,dt);else it.act();}else if(a.dur===1){if(a.o_>(mod.kotu?.6:.3))I.fiil(0);if(mod.ac&&a.acT>0)I.fiil(1);}else if(a.dur===4&&a.sc){const i=a.sc[mod.anlat?1:0];i.act();}return;}
  if(a.sc){const i=a.sc.length===2?(mod.yarim?1:0):(mod.konus===undefined?a.b%3:mod.konus);a.sc[Math.min(i,a.sc.length-1)].act();return;}
  if(E.length&&!(a.yat>0)){let en=null,m=1e9;for(const e of E){const d=I.uz(P,e)+(I.isikta(a,e)?0:4);if(d<m){m=d;en=e;}}const d=I.uz(P,en),is=I.isikta(a,en);
    const teh=E.find(e=>e.m==='vur'&&!e.vv&&e.vt<.28&&I.uz(P,e)<e.d.m+.5);if(teh&&!mod.kotu){if(a.cd[2]<=0)I.fiil(2);else{const w=Math.atan2(P.x-teh.x,P.z-teh.z);const o={x:P.x,z:P.z};moveEnt(o,Math.sin(w)*v*dt,Math.cos(w)*v*dt,.28);P.x=o.x;P.z=o.z;}return;}
    if(a.F.kim==='yer'&&!a.Kb&&!is){/* feneri al */if(I.uz(P,a.F)>1.5)yur(a,a.F,v,dt);else I.fiil(1);return;}
    if(d<2.1&&is){if(a.cd[0]<=0)I.fiil(0);}else if(is)yur(a,en,v,dt);else if(I.uz(P,a.F)>1.2)yur(a,a.F,v,dt);return;}
  if(a.yat>0||a.ka>0&&a.ka<3||a.kmp===9)return;
  if(!a.girdi[0]){yur(a,a.oda[0],v,dt);return;}if(!a.girdi[1]){yur(a,a.oda[1],v,dt);return;}
  const it=z.inter.find(q=>q.act&&!q.used&&q.x!=null&&/Kolbein|Karşı|Çanta|Bıçağı al|Taş|Köprü|durdur/.test(q.label||''));
  if(it){if(I.uz(P,it)>1.1)yur(a,it,v,dt);else it.act();return;}
  if(a.bek&&a.Kb&&a.Kb.dur&&K.rec().nK==='fener'){yur(a,{x:a.xt+.5,z:13.5},v,dt);return;}}
 return{L,kos(mod,sn){/* sn oyun saniyesi ileri sar */const z=Z;let t=0;while(t<sn&&Z===z&&!Z.an.bitti){adim(mod,.05);I.tik(Z,.05);t+=.05;}return t;},
  durum(){const a=Z.an,r=K.rec();return a&&{b:a.b,f:a.o.f,t:Math.round(a.t),can:a.can,E:a.E.filter(e=>!e.ol).length,g:a.girdi,ka:a.ka,kmp:a.kmp,bek:a.bek,dur:a.dur,gn:a.gn&&Math.floor(a.gn),p:[+P.x.toFixed(1),+P.z.toFixed(1)],yk:r.yk,yb:r.yb,y:+r.y.toFixed(1),dus:r.dus,nK:r.nK,nB:r.nB,ac:r.ac,al:r.al,err:I.S.err,L:a.L.length,bit:a.bitti};}};})();1"""
YUK="!(document.querySelector('#kmWellLoad297')?.getClientRects().length)"
def ac(b,q='',w=844,h=390,dok=False):
    c=b.new_context(viewport={'width':w,'height':h},service_workers='block',has_touch=dok);c.route('**/*',lambda r:r.continue_() if '127.0.0.1' in r.request.url else r.abort())
    pg=c.new_page();js=[];pg.on('pageerror',lambda e:js.append(str(e)[:200]));pg.on('console',lambda m:js.append(m.text[:200]) if 'WebGLProgram' in m.text or '1142' in m.text else None)
    pg.add_init_script(("localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km2set',JSON.stringify({q:'high',sound:false,k21cin:false,lang:'__L__'}));").replace('__L__','en' if 'lang=en' in q else 'tr'))
    pg.emulate_media(reduced_motion='reduce');pg.goto(f'http://127.0.0.1:{srv.server_port}/index.html?lang='+('en' if 'lang=en' in q else 'tr')+q.replace('&lang=en',''),wait_until='domcontentloaded',timeout=120000);ev=lambda s:pg.evaluate('s=>window.__ev(s)',s)
    pg.wait_for_function("()=>typeof document.querySelector('#bNew')?.onclick==='function'",timeout=120000)
    ev("SHIP176.pass=1;intro27Start=d=>{d&&d();return true};(()=>{const p=newPlayer('sovalye','QA',0);p.intro27=1;p.prolog10=1;startGame(p,true);KAM1087.S.bek=false;})();1")
    pg.wait_for_function("()=>__ev(\"!!P?.rig&&MODE==='play'\")&&"+YUK,timeout=240000)
    ev("KAM1087.S.bek=false;FGOV.grace=Infinity;document.querySelectorAll('#kmnew,#s1intro,#dly5,.modal,#w4intro,#atl7,.xdoor').forEach(x=>x.remove());1");return c,pg,js,ev
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'],executable_path=os.getenv('KM_CHROME') or None)
    def jj(ev):return lambda s:json.loads(ev('JSON.stringify((()=>{'+s+'})())'))
    c,pg,js,ev=ac(b,w=900,h=560);J=jj(ev)
    ev("window.R0=window.R0||render;render=()=>{};SET.ara940=false;P.lvl=20;P.petUnl=1;P.pet=1;P.maxFloor=30;calcStats();P.hp=Math.round(ST.maxHp*.6);1");ev(BOT)
    def cek(ad):
        if OUT:ev("render=R0;1");pg.wait_for_timeout(2500);pg.screenshot(path=f'{OUT}/{ad}.png');ev("render=()=>{};1")
    def kat(b,on=''):
        ev("KIRK1142.bas();P.k1142.g=%d;%s;INIS1142.gir();1"%(b,on));pg.wait_for_function("()=>__ev('Z.ara940===\"kirk1142\"&&!INIS1142.S.wip')",timeout=60000)
    def kale():pg.wait_for_function("()=>__ev('Z===TOWN&&!INIS1142.S.z')",timeout=60000)
    # giriş: Njal'ın kartı
    r=J("const o=HK29.by.Njal;show29(o);const N=()=>[...HK29.el.querySelectorAll('nav button')].map(b=>b.textContent);const a=N()[0];HK29.el.querySelector('[data-kg]').click();const b=N()[0];P.maxFloor=3;show29(o);const c=!HK29.el.querySelector('[data-kg]');P.maxFloor=30;close29();return [a,b,c]");ok('Njal bıçağı uzatır, 5. kattan önce söylemez',r==['Kardeşinin bıçağı','Bıçağı eline al',True],r)
    g0=J("return P.gold");pg.wait_for_timeout(5000);g1=J("return P.gold");print('  kalede beklerken altın',g0,g1)
    s0=J("return [P.hp,P.xp,P.gold,P.lvl,P.kills|0,JSON.stringify(P.bk||{}),P.x,P.z]")
    kat(0)
    r=J("const a=Z.an;return [!!a.Kb,!!a.Br,a.F.kim,P.k1142.y,Z.enemies.length,INIS1142.S.err]");ok('üç kişi iner, fener Kolbein’de, çantada kırk',r==[True,True,'K',40,0,None],r)
    r=J("const a=Z.an,I=INIS1142;a.girdi=[1,1];a.Br.dur=1;a.Kb.dur=1;const q=a.F;P.x=a.x0+.5;P.z=70;I.tik(Z,.02);const e=I.dogur(Z,a,'zombie',a.F);const d=(uz,c)=>{e.x=a.Kb.x;e.z=a.Kb.z-uz;P.x=e.x;P.z=e.z+1.4;P.roll=0;e.srs=9;e.can=3;a.cd[0]=0;I.tik(Z,.01);I.fiil(0);for(let i=0;i<8;i++){P.x=e.x;P.z=e.z+1.4;I.tik(Z,.03);}return e.can;};const y=d(2);a.yag=0;const u=d(4.2);a.yag=1;e.can=0;a.E.length=0;Z.group.remove(e.e.rig.root);a.Br.dur=0;a.Kb.dur=0;return [y,u]");ok('ışıktaki yaralanır, dışındaki yaralanmaz',r[0]<3 and r[1]==3,r)
    r=J("const a=Z.an;INIS1142.fiil(1);const x=a.Kb.x,k=a.kal;P.x=a.oda[0].x;P.z=57;for(let i=0;i<40;i++)INIS1142.tik(Z,.05);const d=Math.hypot(a.Kb.x-x,0);a.cd[1]=0;INIS1142.fiil(1);for(let i=0;i<240;i++)INIS1142.tik(Z,.05);return [k,+d.toFixed(2),+INIS1142.uz(a.Kb,P).toFixed(1)]");ok('Kal ve Gel: Kolbein durur, sonra yanına gelir',r[0]==1 and r[1]<.3 and r[2]<2.2,r)
    r=J("let n=0;for(let i=0;i<300;i++){P.x=[17.5,Z.an.oda[0].x,Z.an.oda[1].x][i%3];P.z=[66,60,38][i%3];Z.an.F.x=P.x;Z.an.F.z=P.z;const e=INIS1142.dogur(Z,Z.an,'zombie',Z.an.F,i&1);if(cellAt(Z,e.x|0,e.z|0)!==0)n++;Z.group.remove(e.e.rig.root);disposeRig(e.e.rig);}Z.an.E.length=0;P.x=Z.an.oda[0].x;P.z=55;return n");ok('üç yüz doğuşun hiçbiri duvar içine düşmez',r==0,r)
    r=J("const a=Z.an,y=P.k1142.y;a.E.length=0;a.can=1;a.dk=0;P.roll=0;const e=INIS1142.dogur(Z,a,'zombie',a.F);e.hd='ben';e.can=99;a.Br.dur=1;for(let i=0;i<400&&!(a.yat>0);i++){a.dk=0;P.ifr=0;INIS1142.tik(Z,.05);}const d=a.yat>0;for(let i=0;i<70;i++)INIS1142.tik(Z,.05);return [d,y-P.k1142.y,a.can>0,P.dead||false]");ok('düşen ölmez, iki günlük yemek gider',r[0] and r[1]==2 and r[2] and not r[3],r)
    ev("INIS1142.cik(Z);1");kale();pg.wait_for_timeout(600)
    s1=J("return [P.hp,P.xp,P.gold,P.lvl,P.kills|0,JSON.stringify(P.bk||{}),P.x,P.z,P.rig.root.visible,document.body.classList.contains('kirk1142')]");ok('dönüşte can, deneyim, altın, öldürme sayaçları ve yer aynı',s1[1:6]==s0[1:6] and abs(s1[0]-s0[0])<=max(12,s0[0]*.05) and abs(s1[6]-s0[6])<1 and abs(s1[7]-s0[7])<1 and s1[8] and not s1[9],[s0,s1])
    # her akıbet
    for g,(on,bek) in enumerate([("P.k1142.yk=3","yukari"),("P.k1142.tk=0","ses"),("P.k1142.tk=1","fener")]):
        kat(4,on);r=J("Z.an.girdi=[1,1];P.x=Z.an.oda[1].x;P.z=33;for(const q of[Z.an.Kb,Z.an.Br]){q.x=P.x+(q===Z.an.Kb?-1.2:1.4);q.z=34;}let t=0;while(t<90&&!(Z.an.kpr&&!Z.an.bek))t+=BOT42.kos({},1);return [P.k1142.nK,!!Z.an.Kb,Z.an.F.kim,Math.round(t),INIS1142.S.err]");ok('Kolbein: '+bek,r[0]==bek and not r[1] and r[2]=='ben' and r[3]<80 and not r[4],r)
        if g==2:r=J("let t=0;while(t<60&&Z.an.kmp!==9)t+=BOT42.kos({},1);const a=Z.an;return [a.kmp,a.kopru.every(m=>Z.grid[m.h[1]*Z.W+m.h[0]]===2)]");ok('köprü düşer, taşa yine varılır',r==[9,True],r)
        ev("INIS1142.cik(Z);1");kale()
    for on,bek in [("P.k1142.nK='fener';P.k1142.yb=3","bacak"),("P.k1142.nK='ses'","ara"),("P.k1142.nK='fener'","tut")]:
        kat(5,on);r=J("Z.an.girdi=[1,1];P.x=Z.an.oda[1].x;P.z=33;Z.an.Br.x=P.x+1;Z.an.Br.z=34;let t=0;while(t<60&&!(Z.an.kpr&&!Z.an.bek))t+=BOT42.kos({},1);return [P.k1142.nB,Math.round(t),INIS1142.S.err]");ok('Brenna: '+bek,r[0]==bek and r[1]<50 and not r[2],r)
        ev("INIS1142.cik(Z);1");kale()
    # baştan sona
    for mod,soz in [('{}','ver'),('{kotu:1,konus:2,yarim:1,anlat:1,ac:1}','anlat')]:
        ev("KIRK1142.bas();INIS1142.gir();1");pg.wait_for_function("()=>__ev('Z.ara940===\"kirk1142\"&&!INIS1142.S.wip')",timeout=60000);iz=[]
        for i in range(90):
            r=J("if(Z.ara940!=='kirk1142'||!Z.an)return 0;const b=Z.an.b,t=Z.an.t;if(!Z.an.bitti)BOT42.kos(%s,25);const a=Z.an;return [b,Math.round(a.t),a.bitti|0,INIS1142.S.err]"%mod)
            if not r or r[3]:break
            if r[2]:
                if not iz or iz[-1][0]!=r[0]:iz.append(r[:2])
                pg.wait_for_timeout(700)
        if len(iz)<8:print('  kaldığı yer',iz,J('return Z.an?[BOT42.durum(),Z.an.E.map(e=>[e.t,e.x,e.z,e.can,e.m,e.ol,e.tk])]:0'),flush=True)
        kale();r=J("const r=P.k1142;return [r.g,r.son,r.y,r.n,INIS1142.S.err]");ok('baştan sona '+mod,len(iz)==8 and r[0]==8 and r[1] and r[1]['soz']==soz and not r[4],[iz,r]);print('  oyun saniyesi',sum(q[1] for q in iz))
    r=J("const o=HK29.by.Njal;show29(o);const b=HK29.el.querySelector('[data-kg=\"2\"]');if(!b)return 0;b.click();const t=HK29.el.textContent;close29();return t");ok('Njal oynanışa göre konuşur',r and any(k in r for k in ['zil çalmadı','Uyurken konuşurum','kol yorulur']),str(r)[:200])
    r=J("P.k1142.g=5;P.k1142.y=11;const d=JSON.parse(JSON.stringify(P.k1142));return [PERSIST.includes('k1142'),d.g,d.y]");ok('yarım iniş kayda yazılır',r==[True,5,11],r)
    kat(7,"P.k1142.nK='fener';P.k1142.nB='tut';P.k1142.y=9");r=J("let t=0;while(t<40&&Z.an.dur!==1)t+=BOT42.kos({},.5);const a=Z.an;for(let i=0;i<260;i++)INIS1142.tik(Z,.05);return [a.dur,P.k1142.ac>0,P.dead||false]");ok('kapıya dayanılmazsa açılır, iki gün geri sayar, kimse ölmez',r==[1,True,False],r)
    cek('kapi');ev("INIS1142.cik(Z);1");kale();ok('sayfa hatası yok',not js,js[:3]);c.close()
    # telefon dikey, İngilizce
    c,pg,js,ev=ac(b,'&lang=en',w=390,h=844,dok=True);J=jj(ev);ev("window.R0=render;render=()=>{};SET.ara940=false;P.maxFloor=30;KIRK1142.bas();INIS1142.gir();1");pg.wait_for_function("()=>__ev('Z.ara940===\"kirk1142\"&&!INIS1142.S.wip')",timeout=60000);pg.wait_for_timeout(1500)
    r=J("const k=[...document.querySelectorAll('.kgt button:not([hidden]),#kgx1142')].map(b=>{const r=b.getBoundingClientRect();return [b.textContent.trim(),Math.round(r.left),Math.round(r.top),Math.round(r.right),Math.round(r.bottom)]}),s=document.querySelector('#kg1142').getBoundingClientRect();return [k,innerWidth,innerHeight,[s.left,s.top,s.right,s.bottom].map(Math.round),document.querySelector('#kg1142 p').textContent]")
    ok('dikey telefonda tuşlar ekranda ve en az 44 px',len(r[0])==4 and all(q[1]>=0 and q[2]>=0 and q[3]<=r[1] and q[4]<=r[2] and q[3]-q[1]>=44 and q[4]-q[2]>=43 for q in r[0]),r[0]);ok('söz tuşların üstüne binmez',all(r[3][3]<=q[2] or r[3][1]>=q[4] or r[3][2]<=q[1] for q in r[0]),r[3]);ok('İngilizcesi var',r[4].isascii() or 'Kolbein' in r[4] or 'three' in r[4],r[4]);cek('dikey');ok('dikeyde hata yok',not js,js[:3]);c.close()
    c,pg,js,ev=ac(b,'&c1142=0');J=jj(ev);r=J("P.maxFloor=30;const o=HK29.by&&HK29.by.Njal;if(o)show29(o);const a=!!(HK29.el&&HK29.el.querySelector('[data-kg]'));return [a,INIS1142.gir(),PERSIST.includes('k1142')]");ok('?c1142=0 kapatır, kaydı silmez',r==[False,False,True],r);c.close();b.close()
print('TEMİZ' if not hata else 'HATA: '+', '.join(hata));sys.exit(1 if hata else 0)
