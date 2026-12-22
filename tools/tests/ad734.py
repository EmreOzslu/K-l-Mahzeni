"""V9-B24 · pazar, oyunun kendi koduyla gerçek Firestore öykünücüsüne karşı (KM_FS, bkz. ad734_kural.py)."""
import os, sys, urllib.request
from ad710_ortak import kos
from ad734_kural_ortak import H, tok
G = "const wait=ms=>new Promise(r=>setTimeout(r,ms));const temiz=()=>{BOON_OPEN=false;document.querySelectorAll('.modal,#atl7').forEach(x=>x.remove());};"
async def f(t):
    J = lambda js: t.pg.evaluate("s=>window.__ev(s)", "(async()=>{" + G + js + "})()")
    z = os.urandom(4).hex()
    await J(f"PAZAR734.S.base='http://{H}/v1/';window.__tk={{a:'{tok('sat'+z)}',b:'{tok('al'+z)}'}};window.__kim=k=>{{ACC.uid=k==='a'?'sat{z}':'al{z}';ACC.rt='x';accTok=async()=>window.__tk[k];}};__kim('a');return 1")
    r = await J("""P.lvl=20;P.gold=5000;calcStats();const it=makeGear(18,3,'helm');it.unid=0;P.inv.push(it);const e1=await PAZAR734.ilan(it,400);const kopya=JSON.parse(JSON.stringify(it));P.inv.push(kopya);const e2=await PAZAR734.ilan(kopya,300);window.__it=it;return [e1,P.inv.includes(it),PAZAR734.rec().il.length,e2,P.inv.includes(kopya)||P.inv.some(x=>x.iid===it.iid),PAZAR734.rec().is.length]""")
    t.ok(r[0] == '' and not r[1] and r[2] == 1 and 'Kopya' in r[3] and r[4] and r[5] == 0, f'ilan açıldı, kopyası reddedildi ve çantada kaldı {r}')
    r = await J("""P.inv=P.inv.filter(x=>x.iid!==__it.iid);const L=await PAZAR734.liste(),l=L.find(x=>x.it.iid===__it.iid);const kendi=await PAZAR734.al(l);__kim('b');P.gold=100;const az=await PAZAR734.al(l);P.gold=1000;const eski=Object.assign({},l);const g=await PAZAR734.al(l);const s1=[P.gold,P.inv.filter(x=>x.iid===__it.iid).map(x=>x.gen734)];const ikinci=await PAZAR734.al(eski);return [!!l,kendi,az,g,s1,ikinci,P.gold,PAZAR734.rec().is.length]""")
    t.ok(r[0] and r[1] and r[2] and r[3] == '' and r[4] == [600, [1]] and r[5] and r[6] == 600 and r[7] == 0, f'satın alma: altın bir kez gider, ikinci alıcı altın kaybetmez {r}')
    r = await J("__kim('a');P.gold=0;await PAZAR734.topla();const g=P.gold;await PAZAR734.topla();return [g,P.gold,PAZAR734.rec().il.length]")
    t.ok(r == [360, 360, 0], f'satıcı %10 vergiyle bir kez para alır {r}')
    r = await J("""const it=makeGear(18,3,'helm');it.unid=0;P.inv.push(it);const f0=fetch;/* yanıt yolda kayboldu: sunucu yazdı, istemci bilmiyor */window.fetch=async(u,o)=>{const r=await f0(u,o);if(/:commit/.test(u))throw new TypeError('koptu');return r;};const e=await PAZAR734.ilan(it,50);window.fetch=f0;const a=[e,P.inv.includes(it),PAZAR734.rec().is.length];await PAZAR734.uzlas();const b=[PAZAR734.rec().il.length,PAZAR734.rec().is.length,P.inv.some(x=>x.iid===it.iid)];
      const it2=makeGear(18,3,'helm');it2.unid=0;P.inv.push(it2);window.fetch=async()=>{throw new TypeError('ağ yok')};await PAZAR734.ilan(it2,50);window.fetch=f0;await PAZAR734.uzlas();const c=P.inv.filter(x=>x.iid===it2.iid).length;
      const id=PAZAR734.rec().il[0];const n=P.inv.length;const q=await PAZAR734.cek(id);const d=[q,P.inv.length-n,(await PAZAR734.oku(id)).st];
      __kim('b');P.gold=500;await PAZAR734.liste();return [a,b,c,d]""")
    t.ok(r[0][0] and not r[0][1] and r[0][2] == 1 and r[1] == [1, 0, False] and r[2] == 1 and r[3] == ['', 1, 'back'], f'yarım işlem sunucuya sorularak kapanır, eşya ne kaybolur ne çoğalır {r}')
    r = await J("__kim('a');const it=makeUnique(20);it.unid=0;P.inv.push(it);await PAZAR734.ilan(it,900);__kim('b');temiz();PAZAR734.ac();await wait(2500);return [PANEL,XK,document.querySelectorAll('[data-z734^=al]').length,PAZAR734.S.err]")
    await t.foto('b24_pazar'); t.ok(r[0] == 'x' and r[1] == 'pazar734' and r[2] >= 1 and not r[3], f'pazar paneli {r}')
try: urllib.request.build_opener(urllib.request.ProxyHandler({})).open(f'http://{H}/', timeout=3)
except Exception: print('Öykünücü yok, atlandı:', H); sys.exit(0)
kos(f, q='?lang=tr', raf=120)
