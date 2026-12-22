"""V9-B23 · iki gerçek oyun sayfası, sahte MQTT aracısı (BroadcastChannel): kopma, 60 sn yer tutma, geri dönüş, kişisel ganimet, birlikte kaldırma."""
from ad710_ortak import kos, T as TT, CLEAN
ARACI = """(()=>{const ch=new BroadcastChannel('mq');window.__ch=ch;window.__kop=false;const uy=(t,s)=>{for(const x of MQ.subs){if(x===t||(x.endsWith('+')&&t.startsWith(x.slice(0,-1))))return true}return false};
 ch.onmessage=e=>{if(window.__kop)return;const[t,s]=e.data;if(uy(t)&&MQ.onmsg)MQ.onmsg(t,s)};
 mqConnect=async()=>{if(window.__kop)throw new Error('ağ yok');MQ.ok=true;return 0};mqSub=t=>{MQ.subs.add(t)};mqPub=(t,s)=>{if(!window.__kop)ch.postMessage([t,s])};mqClose=()=>{MQ.ok=false;MQ.subs.clear()};hasRTC=()=>false;return 1})()"""
G = "const HR=()=>{let a=0;for(const c of Z.grid)a=(a*31+c)|0;return a};const wait=ms=>new Promise(r=>setTimeout(r,ms));const bek=async(f,n=150)=>{for(let i=0;i<n;i++){if(f())return true;await wait(100)}return false};const temiz=()=>{BOON_OPEN=false;document.querySelectorAll('.modal,#atl7').forEach(x=>x.remove());};"
async def f(t):
    A = lambda js: t.pg.evaluate("s=>window.__ev(s)", "(async()=>{" + G + js + "})()")
    async def yeni(ad, slot):
        p = await t.pg.context.new_page(); p.on('pageerror', lambda e: t.err.append(ad + ': ' + str(e)[:200]))
        await p.add_init_script("window.requestAnimationFrame=cb=>setTimeout(()=>cb(performance.now()),30);window.cancelAnimationFrame=clearTimeout")
        await p.goto(t.pg.url, wait_until='domcontentloaded'); await p.wait_for_function('()=>window.__ev', timeout=120000); await p.wait_for_timeout(2500)
        await p.evaluate("c=>window.__ev(c)", f"SHIP176.pass=1;setSlot({slot});SELCLS='avci';startGame(newPlayer('avci','{ad}',0),true);SHIP176.pass=0;1"); await p.wait_for_timeout(2500)
        await p.evaluate("c=>window.__ev(c)", "render=()=>{},1"); await p.evaluate("c=>window.__ev(c)", CLEAN); await p.evaluate("c=>window.__ev(c)", ARACI)
        return p, (lambda js: p.evaluate("s=>window.__ev(s)", "(async()=>{" + G + js + "})()"))
    b, B = await yeni('Bora', 1)
    c, C = await yeni('Ceren', 2)
    await t.ev(ARACI)
    kod = await A("P.lvl=20;P.maxFloor=20;calcStats();const k=await roomHost();return k")
    for X in (B, C): await X(f"P.lvl=20;P.maxFloor=20;calcStats();await roomJoin('{kod}');await bek(()=>NET.peers[0]&&NET.peers[0].open&&NET.pid>0);return 1")
    r = await A("await wait(800);NET.lock=1;enterFloor(6,1234);NET.lock=0;await bek(()=>Z.floor===6);temiz();return [...NET.peers.map(p=>[p.pid,p.cid]),HR()]")
    pb = await B("await bek(()=>Z.floor===6);temiz();return [NET.pid,Z.floor,Z.seed,MQ.cid,HR()]"); pc = await C("await bek(()=>Z.floor===6);temiz();return [NET.pid,Z.floor,Z.seed,HR()]")
    t.ok(r[-1] == pb[4] == pc[3], f'üçünün haritası hücre hücre aynı {r[-1]} {pb[4]} {pc[3]}'); r = r[:2]
    t.ok(len(r) == 2 and pb[1:3] == pc[1:3] == [6, 1234] and pb[0] != pc[0], f'üç kişi aynı katta {r} {pb} {pc}')
    DUR = 'return [NET.on,NET.host,NET.peers.map(p=>[p.pid,p.open,Math.round(performance.now()-p.last)]),Object.keys(NET.remote).length,MQ.ok,MODE,T.toFixed(1)]'
    print('  durum', await A(DUR), await B(DUR), await C(DUR))
    # ganimet: aynı düşman her ekranda ayrı zar
    r = await A("P.ifr=99;for(let i=0;i<8;i++){const e=spawnEnemy(Z,'zombie',P.x+1,P.z+1,2,{});await wait(60);killEnemy(e);}await wait(900);return Z.ground.filter(o=>o.it).map(o=>o.it.name||o.it.base).join('|')")
    rb = await B("P.ifr=99;await bek(()=>Z.ground.some(o=>o.it),80);await wait(500);return Z.ground.filter(o=>o.it).map(o=>o.it.name||o.it.base).join('|')")
    t.ok(r and rb and r != rb, f'ganimet kişisel: A {r.count("|")+1} parça, B {rb.count("|")+1} parça, içerik ayrı')
    print('  durum', await A(DUR), await B(DUR), await C(DUR))
    # kopma (iki yanda da ağ kesilir)
    await B("window.__kop=true;netLeave();RM9.userLeave=false;NET.on=false;return 1")
    r = await A("const p=NET.peers.find(q=>q.pid===%d);if(p)p.last=performance.now()-13000;await bek(()=>KOLTUK733.H.size===1,60);const h=[...KOLTUK733.H.values()][0];const bos=KOLTUK733.bos();const e=spawnEnemy(Z,'zombie',P.x+1,P.z,2,{});killEnemy(e);const s=NET.peers.length;return [h&&h.pid,h&&Math.round((h.t-Date.now())/1000),bos,s,KOLTUK733.pay.get(h&&h.pid)]" % pb[0])
    t.ok(r[0] == pb[0] and 15 <= r[1] <= 60 and r[2] != pb[0] and r[3] == 1 and r[4] >= 1, f'kopan oyuncunun yeri tutuluyor {r}')
    r = await B(f"window.__kop=false;let pay=0,gel=0;const _rr=rcRecv;rcRecv=function(p,m){{if(m.k!=='pay733')return _rr.apply(this,arguments);gel+=m.n;const n=P.inv.length,r=_rr.apply(this,arguments);pay+=P.inv.length-n;return r}};const z0=Z;rm9Set(false);const o=rm9Get();RM9.timer=0;RM9.busy=0;RM9.userLeave=false;await roomJoin('{kod}');await bek(()=>NET.peers[0]&&NET.peers[0].open&&NET.pid>0);await bek(()=>pay>0,120);rcRecv=_rr;return [NET.pid,Z===z0&&Z.floor===6,MQ.cid,pay,gel,Z.ground.length]")
    t.ok(r[0] == pb[0] and r[1] and r[2] == pb[3] and r[3] >= 1, f'aynı numara, aynı kat, kaçan pay {r}')
    # süre dolunca yer açılır
    r = await A("const h0=KOLTUK733.H.size;KOLTUK733.H.set('x',{pid:3,t:Date.now()-1});const b=KOLTUK733.bos();return [h0,KOLTUK733.H.size,b]")
    t.ok(r[0] == 0 and r[1] == 0 and r[2] == 3, f'süresi dolan yer açılır {r}')
    # birlikte kaldırma
    await C("P.x=20;await wait(100);return 1")
    yer = await A("P.ifr=99;for(const e of Z.enemies){e.dead=true;}return [P.x,P.z]")
    for X in (B, C): await X(f"for(const e of Z.enemies)e.dead=true;P.x={yer[0]}+.6;P.z={yer[1]}+.4;await wait(900);return 1")
    await C("P.ifr=0;P.hp=1;playerDie();await wait(900);return P.dead")
    r2 = await A("await bek(()=>Object.values(NET.remote).some(r=>!r.alive),60);const t0=T;P.moving=0;let y=0;await bek(()=>{y=Math.max(y,REV.y||0);return !Object.values(NET.remote).some(r=>!r.alive)},200);return [Math.round((T-t0)*10)/10,y]")
    r = await C("await bek(()=>!P.dead,120);await wait(400);return [P.dead,Math.round(P.hp/ST.maxHp*100)]")
    t.ok(r[0] is False and r[1] >= 55 and r2[1] == 2 and r2[0] < 3, f'iki kişi birlikte kaldırdı: {r2[0]} sn (tek kişi 3 sn), can %{r[1]}')
    # bilerek ayrılan yer tutmaz
    await C("netLeave();return 1")
    r = await A("await wait(400);for(const p of NET.peers)if(p.bye733)p.last=0;await bek(()=>NET.peers.length<2,150);return [KOLTUK733.H.size,NET.peers.length]")
    t.ok(r == [0, 1], f'bilerek ayrılan yer tutmaz {r}')
kos(f, q='?lang=tr', raf=30)
