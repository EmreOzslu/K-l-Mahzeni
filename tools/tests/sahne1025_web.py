#!/usr/bin/env python3
"""1025 · Patron sahnesi: dövüşte yazılar üst üste binmez, laf sırasını bekler, kasa araya girmez, ölünce tek satır sebep yazar.
Kullanım: python3 tools/tests/sahne1025_web.py mob|pc [kat] [kapali]   (kapali: eski davranış, sayılar karşılaştırma için)"""
import functools, http.server, json, os, sys, threading, time
from playwright.sync_api import sync_playwright
KOK = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
mob = (sys.argv[1:] or ['mob'])[0] == 'mob'
kat = int((sys.argv[2:] or ['5'])[0])
KAPALI = '&c1025=0' if 'kapali' in sys.argv else ''
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(H, directory=KOK)); srv.handle_error = lambda *a: None
threading.Thread(target=srv.serve_forever, daemon=True).start()
bad = 0
def ok(ad, v, bilgi=''):
    global bad
    bad += not v; print('✔' if v else '✗', ad, bilgi, flush=True)
with sync_playwright() as p:
    b = p.chromium.launch(args=['--use-gl=swiftshader', '--enable-unsafe-swiftshader'])
    c = b.new_context(viewport={'width': 851, 'height': 393} if mob else {'width': 800, 'height': 450}, has_touch=mob, is_mobile=mob, service_workers='block',
        **({'user_agent': 'Mozilla/5.0 (Linux; Android 14; SM-S721B) AppleWebKit/537.36 Chrome/124.0 Mobile Safari/537.36'} if mob else {}))
    c.route('**/*', lambda r: r.continue_() if '127.0.0.1' in r.request.url else r.abort())
    pg = c.new_page(); js = []; pg.on('pageerror', lambda e: js.append(str(e)[:200]))
    pg.on('console', lambda m: js.append(m.text[:200]) if m.type == 'error' and ('onarım' in m.text or 'THREE' in m.text) else None)
    pg.add_init_script("""{const C=WebGL2RenderingContext.prototype;
     const g=C.getProgramParameter;window.__bekle=0;C.getProgramParameter=function(p,k){if(k===0x91B1&&window.__bekle>0)return false;return g.apply(this,arguments);};}""")
    pg.goto(f'http://127.0.0.1:{srv.server_port}/?lang=tr{KAPALI}', wait_until='commit')
    ev = lambda s: pg.evaluate('s=>window.__ev(s)', s); J = lambda s: json.loads(ev(s))
    kart = lambda: pg.wait_for_function("()=>!(document.querySelector('#kmWellLoad297')?.getClientRects().length)", timeout=90000)
    pg.wait_for_function("()=>typeof document.querySelector('#bNew')?.onclick==='function'", timeout=90000)
    ev("SHIP176.pass=1;intro27Start=d=>{d&&d();return true};startGame(newPlayer('sovalye','QA',0),true);1")
    pg.wait_for_function("()=>__ev(\"!!P?.rig&&MODE==='play'\")", timeout=90000); kart(); pg.wait_for_timeout(1500)
    ev(f"P.lvl=30;P.gold=0;enterFloor({kat});1"); pg.wait_for_function("()=>__ev(\"Z&&Z.kind==='dungeon'\")", timeout=60000); kart(); pg.wait_for_timeout(2500)

    ev("""setInterval(()=>{if(BOON_OPEN){const b=document.querySelector("#boonO .bo-c>*")||document.querySelector("#boonO button");if(b)b.click()}},120);window.OLMEZ=1;setInterval(()=>{if(OLMEZ){P.hp=9e9;P.dead=false}},50);1""")
    ev("Object.defineProperty(FGOV,'lv',{get:()=>0,set(){}});setInterval(()=>{AKICI706.S.s=1},30);1")
    ev("window.DIZ=(L,o)=>{for(const e of Z.enemies)e.rig.root.parent&&e.rig.root.parent.remove(e.rig.root);Z.enemies.length=0;for(let i=0;i<L.length;i++){const e=spawnEnemy(Z,L[i],P.x-2.6+i*5.2/Math.max(1,L.length-1),P.z-2-(i%2)*.8,0,{});if(!e)continue;e.hp=e.max=1e9;e.sp=0;e.cd=1e9;}};1")
    def bekle(kosul, sn):
        t = time.time()
        while time.time() - t < sn:
            if ev(kosul): return True
            pg.wait_for_timeout(120)
        return False
    # ekrandaki geçici yazılar: aynı anda kaç tane, kaçı üst üste
    ev("""window.OLC={kare:0,cok:0,bin:{},kasa:0,laf:0,ntc:0,ust:0};window.__olc=setInterval(()=>{if(!window.OLCUM||!Z||!Z.lord)return;OLC.kare++;{try{const N=OLC.neden=OLC.neden||{};if(NTF10.ct>0)N.kritik=(N.kritik||0)+1;if(Q142.A&&Q142.A.pri>=3)N['142:'+Q142.A.key]=(N['142:'+Q142.A.key]||0)+1;if(HAMLE850.S.shown)N.hamle=(N.hamle||0)+1;if(BK602.S.hideT)N.lafacik=(N.lafacik||0)+1}catch(_){N0=1}}
      const g=(s,k)=>{for(const e of document.querySelectorAll(s)){const c=getComputedStyle(e),r=e.getBoundingClientRect();if(+c.opacity>.35&&c.visibility!=='hidden'&&c.display!=='none'&&r.width>4&&r.height>4&&e.textContent.trim())return[k,r];}return null;};
      const L=[g('#ntc10.on','kritik'),g('#bark602.on','laf'),g('#hamle850 .h850-card:not([hidden])','tehlike'),g('#bbA span','gorev'),g('#w1title.on','baslik'),g('#banner.show','afis'),g('.ph5','faz')].filter(Boolean);
      if(L.some(q=>q[0]==='laf'))OLC.laf++;if(L.some(q=>q[0]==='kritik'))OLC.ntc++;
      const G=L.filter(q=>q[0]!=='gorev'&&q[0]!=='tehlike').length;OLC.cok=Math.max(OLC.cok,G);if(G>1)OLC.ust++;
      if(document.querySelector('#rcO:not(.hide) [data-v80]'))OLC.kasa++;
      for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){const a=L[i][1],b=L[j][1],w=Math.min(a.right,b.right)-Math.max(a.left,b.left),h=Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top);if(w>6&&h>3){const k=L[i][0]+'+'+L[j][0];OLC.bin[k]=(OLC.bin[k]||0)+1;if(OLC.bin[k]===1)OLC['r_'+k]=[L[i][1],L[j][1]].map(q=>[q.left|0,q.top|0,q.right|0,q.bottom|0].join()).concat(document.body.classList.contains('gorev1025'),getComputedStyle(document.querySelector('#banner')).top,(document.querySelector('#banner').textContent||'').slice(0,20));}}},100);1""")
    pg.wait_for_timeout(2600); ev("P.gold=900;1")
    # kat kasayı kendisi sormuşsa bot cevaplar; ölçülen, arenadaki ikinci soru
    if ev("(()=>{const b=document.querySelector('#rcO:not(.hide) [data-v80=l]');if(b)b.click();if(SAHNE1025.kat!=null)SAHNE1025.kat=-1;return !!b})()"): print('  (kasa sorusu odadan önce geldi, kilitlendi)')
    ev("if(!Z.lord)Z.lord={L:LD_LORDS[2],x:P.x,z:P.z,dead:false};bossRoomEnter(Z);1")
    ok('mühürlü mahzen açıldı', bekle("!!Z.lordArena&&MODE==='play'", 25)); kart(); ev("OLCUM=1"); pg.wait_for_timeout(400)
    ev("{const a=Z.arena,d=Math.hypot(P.x-a.x,P.z-a.z)||1;P.x=a.x+(P.x-a.x)/d*(a.r-4);P.z=a.z+(P.z-a.z)/d*(a.r-4)}1")
    ok('patron doğdu', bekle("!!(Z.lord&&Z.lord.e)", 20)); pg.wait_for_timeout(4500)
    for f in (.65, .3):
        ev("{const e=Z.lord.e;for(const k of Z.enemies)if(k.t==='kulsutun'&&!k.dead)k.hp=-1;e.hp=e.max*%s}1" % f); pg.wait_for_timeout(4000)
        if f == .65 and os.environ.get('KM_FOTO'): pg.screenshot(path=os.environ['KM_FOTO'])
    # sakin an: tehlike alanının dışında duran oyuncu; patron sırada bekleyen lafını söyler
    ev("window.__sk=setInterval(()=>{const e=Z.lord.e;for(const q of Z.tele)if(q.own==='e'&&teleHits(q,P.x,P.z)){q.x+=60;}},30);BK602.S.next=0;BK602.show(Z.lord.e,'half',true);1")
    if not KAPALI: ok('tehlike geçince patron konuşur', bekle("!!document.querySelector('#bark602.on')", 9), J("JSON.stringify([SAHNE1025.laf&&SAHNE1025.laf.k,HAMLE850.S.inside,Q142.A&&Q142.A.key,NTF10.ct])"))
    pg.wait_for_timeout(1500); ev("clearInterval(__sk);1")
    o = J("JSON.stringify(OLC)"); print('  ölçüm', o, J("JSON.stringify({ert:SAHNE1025.ert,sus:SAHNE1025.sus,dus:SAHNE1025.dus,kasa:!!SAHNE1025.kasa})"))
    if not KAPALI:
        ok('laf söylendi ama hiçbir yazının üstüne binmedi', o['laf'] > 0 and not any('laf' in k for k in o['bin']), o['bin'])
        ok('"Patron uyandı" görevin üstünde çıkmaz', not any('kritik' in k for k in o['bin']), o['bin'])
        ok('görev satırının üstüne afiş binmez (en çok 1 kare)', o['bin'].get('gorev+afis', 0) + o['bin'].get('gorev+faz', 0) + o['bin'].get('gorev+baslik', 0) <= 1, [o['bin'], o.get('r_gorev+afis')])
        ok('aynı anda tek geçici yazı (en çok %3 örtüşme)', o['ust'] <= o['kare'] * .03, (o['ust'], o['kare']))
        ok('Kül Kasası dövüşte açılmadı', o['kasa'] == 0 and (kat % 5 > 0 or ev("!!SAHNE1025.kasa")), o['kasa'])
        ev("window.PAT=Z.lord.e;for(const k of [...Z.enemies])if(!k.dead)killEnemy(k,skillInst('a_hizli'),{});1")
        if kat % 5 == 0: ok('patron düşünce kasa sorulur', bekle("!!document.querySelector('#rcO:not(.hide) [data-v80]')", 25), ev("[!!SAHNE1025.kasa,!!(Z.lord&&Z.lord.dead),PAT.dead,PAT.hp,PAT.shieldT,PANEL,BOON_OPEN].join()"));
        ev("{const b=document.querySelector('#rcO:not(.hide) [data-v80=l]');if(b)b.click()}1"); pg.wait_for_timeout(300)
        # ölüm satırı: patronun halka saldırısı
        ev("Z.sw=1;OLMEZ=0;P.hp=1;P.es=0;P.ifr=0;{const e=window.PAT;for(let i=0;i<6&&!P.dead;i++){P.ifr=0;P.roll=null;P.hp=1;P.es=0;teleHits({own:'e',shape:'ring',t:1,delay:1,x:P.x+3,z:P.z,r:5,r2:1},P.x,P.z);enemyHitPlayer(e,9e9,'fire','aoe')}}1")
        bekle("!!document.querySelector('#deadO .son1025')?.textContent", 4); y = ev("document.querySelector('#deadO .son1025')?.textContent||''"); ok('ölünce tek satır sebep', ev("P.dead===true||!!P.dead") and 'halka' in y and 'boşluğa' in y and ev("document.querySelector('#olum684').children.length") == 1 and not ev("!!document.querySelector('#bark602.on')"), y or J("JSON.stringify([P.dead,P.hp,P.ifr,P.es,document.querySelector('#deadO').className])"))
        if os.environ.get('KM_FOTO'): pg.wait_for_timeout(5000); pg.screenshot(path=os.environ['KM_FOTO'].replace('.png', '_olum.png'))
    ok('konsolda hata yok', not js, js[:3]); b.close()
print('TAMAM' if not bad else f'{bad} KIRMIZI'); sys.exit(bad > 0)
