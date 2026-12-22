#!/usr/bin/env python3
"""V9-A30 kendini onaran döngü: bozuk mermi, bozuk düşman ve bozuk patronla kare sürer. V9-A27: ayrılan resimler yüklenir."""
import functools,http.server,json,pathlib,sys,threading
from playwright.sync_api import sync_playwright
KOK=pathlib.Path(__file__).resolve().parents[2]
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=str(KOK)));srv.handle_error=lambda *a:None;threading.Thread(target=srv.serve_forever,daemon=True).start()
bad=[]
def ok(ad,k,ek=''): print('✔' if k else '✘',ad,ek,flush=True); k or bad.append(ad)
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader']);c=b.new_context(viewport={'width':915,'height':422},is_mobile=True,has_touch=True,service_workers='block')
    c.route('**/*',lambda r:r.continue_() if '127.0.0.1' in r.request.url else r.abort());pg=c.new_page();js=[];pg.on('pageerror',lambda e:js.append(str(e)[:200]));pg.on('console',lambda m:js.append(m.text[:200]) if m.type=='error' and 'net::' not in m.text and 'onarım' not in m.text and 'BOZUK' not in m.text else None)
    pg.add_init_script("try{localStorage.setItem('km2set',JSON.stringify({q:'high',sound:false,k21cin:false,lang:'tr'}));localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa')}catch(e){}")
    pg.goto(f'http://127.0.0.1:{srv.server_port}/index.html?lang=tr');ev=lambda s:pg.evaluate('s=>window.__ev(s)',s);J=lambda s:json.loads(ev('JSON.stringify(%s)'%s));W="!(document.querySelector('#kmWellLoad297')?.getClientRects().length)"
    resim=lambda n:pg.screenshot(path=sys.argv[1]+n+'.png') if len(sys.argv)>1 else None
    pg.wait_for_function("()=>typeof document.querySelector('#bNew')?.onclick==='function'",timeout=60000)
    ev("SHIP176.pass=1;intro27Start=d=>{d&&d();return true};startGame(newPlayer('sovalye','QA',0),true);1");pg.wait_for_function("()=>__ev(\"!!P?.rig&&MODE==='play'\")&&"+W,timeout=60000);pg.wait_for_timeout(800)
    d=J("[ONAR685.kur,Object.keys(VT).length,Object.values(VT).filter(t=>t.image&&t.image.width>1).length,[...document.querySelectorAll('[data-img]')].filter(i=>!i.naturalWidth).length]");ok('döngü kuruldu, resimler indi',d[0]==1 and d[1]>5 and d[1]==d[2] and d[3]==0,d)
    ev("P.lvl=20;calcStats();P.hp=ST.maxHp;enterFloor(1,5);1");pg.wait_for_function("()=>__ev(\"Z?.kind==='dungeon'\")&&"+W,timeout=60000)
    ev("for(const e of Z.enemies){e.aggro=0;e.x=1;e.z=1}window.__boz=o=>Object.defineProperty(o,'x',{get(){throw Error('BOZUK')},set(){}});window.__t0=T;window.__sag=Z.enemies.length;1")
    n=ev("Z.enemies.length");ok('kat düşmanlı',n>2,n)
    ev("__boz(Z.enemies.find(e=>!e.boss&&!e.lord&&!e.champ));window.__hz=0;const u0=updateTimers;updateTimers=function(){__hz++;return u0.apply(this,arguments)};1")
    pg.wait_for_function("()=>__ev('ONAR685.ayik>0')",timeout=60000);k=ev("__hz");pg.wait_for_timeout(2500);d=J("[ONAR685.ayik,Z.enemies.length,__sag,ONAR685.n,__hz,T-__t0,P.dead]")
    ok('bozuk düşman ayıklandı, sağlamlar kaldı',d[0]==1 and 0<=d[2]-d[1]<=1,d);ok('arkadaki adımlar sürdü',k>0 and d[4]>k and d[5]>0,[k,d[4]])
    ev("window.__pt={get dead(){throw Error('BOZUK')},get boss(){return true},get x(){throw Error('BOZUK')}};Z.enemies.push(__pt);window.__h=__hz;window.__n=ONAR685.n['düşman'];1");pg.wait_for_function("()=>__ev(\"ONAR685.n['düşman']>__n+14\")",timeout=60000)
    d=J("[Z.enemies.includes(__pt),__hz-__h,Z.enemies.length]");ok('patron kaldırılmaz, kare sürer',d[0] and d[1]>10,d);ev("Z.enemies.splice(Z.enemies.indexOf(__pt),1);1")
    pg.wait_for_timeout(1500);a=ev("ONAR685.n['düşman']");pg.wait_for_timeout(1500);ok('bozuk gidince hata durur',ev("ONAR685.n['düşman']")==a and ev("ONAR685.ust['düşman']")==0,a)
    ev("Z.sw=0;P.ifr=0;P.es=0;P.hp=1;P.ail.ign=30;P.ail.ignD=ST.maxHp;window.__t1=T;1");pg.wait_for_function("()=>__ev('!!GHZ5')",timeout=30000);g=ev("GHZ5.t");ev("P.ail.ign=30;P.ail.ignD=ST.maxHp;1")
    pg.wait_for_function("g=>__ev('GHZ5?GHZ5.t:0')<g-.3",arg=g,timeout=30000);d=J("[GHZ5&&GHZ5.t,P.ail.ign,HS,P.dead,P.hp]");ok('yanarak ölünce hayalet işler, oyun donmaz',d[0]<g-.3 and d[1]<=0 and not d[3] and d[4]==1,[g]+d)
    ok('sayfa hatası yok',not js,js[:3]);b.close()
print('SONUÇ:','temiz' if not bad else 'HATA '+', '.join(bad));sys.exit(bool(bad))
