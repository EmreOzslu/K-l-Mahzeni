#!/usr/bin/env python3
"""684 paneller: beceri açılışı, pasif ağaç önerisi, ölüm cümlesi, dokuların menüden sonra inmesi. Kullanım: panel684.py [resim ön eki]"""
import functools,http.server,json,pathlib,sys,threading
from playwright.sync_api import sync_playwright
KOK=pathlib.Path(__file__).resolve().parents[2]
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=str(KOK)));srv.handle_error=lambda *a:None;threading.Thread(target=srv.serve_forever,daemon=True).start()
bad=[]
def ok(ad,k,ek=''): print('✔' if k else '✘',ad,ek); k or bad.append(ad)
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader']);c=b.new_context(viewport={'width':915,'height':422},is_mobile=True,has_touch=True,service_workers='block')
    c.route('**/*',lambda r:r.continue_() if '127.0.0.1' in r.request.url else r.abort());pg=c.new_page();js=[];pg.on('pageerror',lambda e:js.append(str(e)[:200]));pg.on('console',lambda m:js.append(m.text[:200]) if m.text.startswith('684') else None)
    pg.add_init_script("try{localStorage.setItem('km2set',JSON.stringify({q:'high',sound:false,k21cin:false,lang:'tr'}));localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa')}catch(e){}")
    pg.goto(f'http://127.0.0.1:{srv.server_port}/index.html?lang=tr');ev=lambda s:pg.evaluate('s=>window.__ev(s)',s);W="!(document.querySelector('#kmWellLoad297')?.getClientRects().length)"
    resim=lambda n:pg.screenshot(path=sys.argv[1]+n+'.png') if len(sys.argv)>1 else None
    pg.wait_for_function("()=>typeof document.querySelector('#bNew')?.onclick==='function'",timeout=60000)
    pg.wait_for_function("()=>{const L=performance.getEntriesByType('resource'),m=L.find(e=>e.name.includes('ui/esik'));return m&&L.some(e=>e.name.includes('/tex/'))}",timeout=20000)
    ok('dokular menü resminden sonra ister',pg.evaluate("()=>{const L=performance.getEntriesByType('resource'),m=L.find(e=>e.name.includes('ui/esik'));return Math.min(...L.filter(e=>e.name.includes('/tex/')).map(e=>e.startTime))>=m.responseEnd-5}"))
    ev("SHIP176.pass=1;intro27Start=d=>{d&&d();return true};startGame(newPlayer('sovalye','QA',0),true);1");pg.wait_for_function("()=>__ev(\"!!P?.rig&&MODE==='play'\")&&"+W,timeout=60000);pg.wait_for_timeout(1500)
    d=json.loads(ev("JSON.stringify([DOKUQ.L.length,DOKUQ.n,Object.values(PBRT).filter(t=>!t.image).length,Object.keys(PBRT).length])"));ok('oyunda bütün dokular indi',d[0]==0 and d[2]==0,d)
    ev("P.lvl=9;P.treePts=2;calcStats();P.hp=ST.maxHp;openPanel('skills');1");pg.wait_for_timeout(300);ok('beceri ekranı ana saldırıyla açılır',ev("document.querySelectorAll('#pBody .skt').length>5"));resim('beceri')
    ev("closePanel();PTAB='tree';openPanel('pas','tree');1");pg.wait_for_timeout(300);ok('ağaçta öneri ve yol',ev("!!document.querySelector('.yol684')&&!!document.querySelector('.oneri684 button')"));resim('agac')
    n=ev("P.tree.length");ev("document.querySelector('.oneri684 button').click();1");d=json.loads(ev("JSON.stringify([P.tree.length,P.treePts,P.tree.slice(1).every((i,k)=>TREE[i].ln.some(m=>P.tree.slice(0,k+1).includes(m)))])"));ok('yalnız eldeki puan, bağlı sırayla',d==[n+2,0,True],d)
    ev("TSEL=TREE.findIndex(q=>q.t==='k'&&!P.tree.includes(q.id));renderPanel();1");ok('uzak düğüme yol, puansız düğme kapalı',ev("!!document.querySelector('.yol684')&&document.querySelector('.oneri684 button').disabled"))
    ev("closePanel();TSEL=null;enterFloor(2,5);1");pg.wait_for_function("()=>__ev(\"Z?.kind==='dungeon'\")&&"+W,timeout=60000);pg.wait_for_timeout(600)
    ev("(()=>{const e=Z.enemies.find(e=>!e.dead);for(let i=0;i<3;i++){P.ifr=0;P.hp=ST.maxHp*.5;enemyHitPlayer(e,ST.maxHp*.2,'fire','melee')}P.ifr=0;P.hp=1;enemyHitPlayer(e,ST.maxHp*3,'fire','melee');if(!P.dead){P.hp=0;playerDie()}HS=SLOW=0;if(GHZ5)GHZ5.t=.02;/* yazılımsal çizimde 6 sn hayalet dakikayı aşar */return 1})()")
    pg.wait_for_selector('#deadO:not(.hide)',timeout=40000);pg.wait_for_timeout(400);t=pg.evaluate("()=>document.querySelector('#olum684')?.innerText||''");ok('ölüm nedeni ve çaresi','ateş' in t.lower() and '%' in t,t.replace('\n',' / '));resim('olum')
    ok('sayfa hatası yok',not js,js[:3]);b.close()
print('SONUÇ:','temiz' if not bad else 'HATA '+', '.join(bad));sys.exit(bool(bad))
