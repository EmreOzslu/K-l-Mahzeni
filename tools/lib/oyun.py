"""Tarayıcılı araçların ortak girişi: sabit bekleme yok, koşul sağlanınca devam eder.

    from lib import oyun
    ev = await oyun.gir(pg, url)              # menü → yeni karakter → kale (yaratma ekranı ve gemi sahnesi atlanır)
    ev = await oyun.gir(pg, url, ciz=False)   # 3B sahne hiç çizilmez: sayı, kural ve DOM ölçen araçlar (~5 sn)
    ev = await oyun.gir(pg, url, isinma=True) # kare süresi ölçen araç: yükleme kartının gölgelendirici hazırlığı da koşar (~35 sn)
    await oyun.kat(pg, 2, 55)                 # kata iner, yükleme kartı kalkınca döner
    await oyun.hazir(pg, 'ad', 'KOŞUL')       # oyun kapsamında çalışan herhangi bir koşul

Yazılım çizicide kare 1-2 sn sürer, ilk kare ~20 sn; bu yüzden kurulum sürerken çizim kapalıdır (oyun döngüsü işler).
Yaratma akışının kendisini sınayan araç (qa.py, ilk15.py) bunu kullanmaz. Süre dolarsa RuntimeError: ekran doğrulanmadı = kırmızı."""
import json, socketserver, sys, weakref

_hata = socketserver.BaseServer.handle_error
def _sessiz(self, request, addr):   # tarayıcı sayfayı kapatınca yarım kalan indirme hata değildir; günlüğü doldurmasın
    if not isinstance(sys.exc_info()[1], ConnectionError):
        _hata(self, request, addr)
socketserver.BaseServer.handle_error = _sessiz

KIP = weakref.WeakKeyDictionary()   # sayfa → 'yok' | 'ciz' | 'isinma'
TEMIZ = ("(()=>{document.querySelectorAll('#kmnew,#s1intro,#dly5,.modal,#w4intro,#atl7,.xdoor').forEach(x=>x.remove());"
         "try{modalClose()}catch(e){};try{if(typeof IN27!=='undefined'&&IN27.on)end27();}catch(e){}return 1})()")
KART = "(()=>{const y=document.getElementById('kmWellLoad297');return !y||y.hidden})()"
# Kapalıyken matrisler yine güncellenir: dünya etiketleri ve ekran izdüşümü doğru kalır.
KUR = ("(()=>{if(!self.__cizim){const r=render;self.__cizim={kapali:0};render=function(){if(!self.__cizim.kapali)return r.apply(this,arguments);"
       "scene.updateMatrixWorld();camera.updateMatrixWorld();};}self.__cizim.kapali=1;return 1})()")


def ev(pg):
    return lambda c: pg.evaluate('c=>window.__ev(c)', c)


async def hazir(pg, ad, kosul, sn=120):
    """Koşul doğru VE yükleme kartı kalkmış olana dek bekler."""
    from playwright.async_api import Error
    try:
        await pg.wait_for_function('c=>window.__ev&&window.__ev(c)', arg=f"!!({kosul})&&{KART}", timeout=sn * 1000, polling=100)
    except Error as e:
        raise RuntimeError(f'{ad}: {sn} sn içinde hazır olmadı ({str(e)[:120]})') from None


async def durul(pg, sakin=900, en_cok=15000):
    """Gölgelendirici, geometri ve doku sayısı `sakin` ms değişmeyene dek bekler (ısınma ölçüme karışmasın)."""
    await pg.evaluate("""([s,m])=>new Promise(ok=>{const t0=performance.now();let e='',t=t0;(function bak(){
        const y=window.__ev("[renderer.info.programs?renderer.info.programs.length:0,renderer.info.memory.geometries,renderer.info.memory.textures].join()"),n=performance.now();
        if(y!==e){e=y;t=n;}if(n-t>=s||n-t0>=m)ok(1);else setTimeout(bak,100);})()})""", [sakin, en_cok])


async def kare(pg, n=2):
    """n oyun döngüsü geçene dek bekler (çizimsiz kipte de çalışır): HUD yazımı ve yerleşim için yeter."""
    await pg.evaluate("n=>new Promise(ok=>{(function b(){n--<=0?ok(1):requestAnimationFrame(b)})()})", n)


async def _yerles(pg):
    e, k = ev(pg), KIP.get(pg, 'ciz')
    await e(TEMIZ)
    if k != 'yok':
        await e('(()=>{if(self.__cizim)self.__cizim.kapali=0;return 1})()')
    await (durul(pg) if k == 'isinma' else kare(pg, 4))
    await e(TEMIZ)


async def menu(pg, url):
    await pg.goto(url, timeout=90000, wait_until='commit')
    await hazir(pg, 'menü', "typeof startGame==='function'&&MODE==='title'&&document.querySelector('#bNew')")
    return ev(pg)


async def gir(pg, url, sinif='sovalye', ad='QA', once=None, ciz=True, isinma=False):
    """once: karakter kurulmadan önce oyun kapsamında çalışacak kod."""
    e = await menu(pg, url)
    KIP[pg] = 'isinma' if isinma else 'ciz' if ciz else 'yok'
    await e(TEMIZ)
    if not isinma:
        await e(KUR)
        if not ciz:   # ısınma çizimleri render() dışından gelir: çizici de susar (matrisler güncel kalır)
            await e('(()=>{renderer.compile=()=>{};renderer.render=(s,c)=>{s.updateMatrixWorld();if(!c.parent)c.updateMatrixWorld();};return 1})()')
        await e('(()=>{HAZIR297.kur(null);SET.startLoad473=false;return 1})()')   # ilk girişin 12 sn kartı; kat inişinin kartı durur
    if once:
        await e(f'(()=>{{{once};return 1}})()')
    # intro27/prolog10: shipFinish176'nın koyduğu işaretler. Geçiş izni kale açılana dek durmalı (kurulum kartın altında, sonraki karede koşar).
    await e("(()=>{SHIP176.pass=true;const p=newPlayer(%s,%s,0);p.intro27=1;p.prolog10=1;startGame(p,true);return 1})()" % (json.dumps(sinif), json.dumps(ad)))
    await hazir(pg, 'kale', "MODE==='play'&&P&&P.rig&&Z&&Z.kind==='town'")
    await e('(()=>{SHIP176.pass=false;return 1})()')
    await _yerles(pg)
    return e


async def kat(pg, f, tohum):
    e = ev(pg)
    if KIP.get(pg) == 'ciz':
        await e('(()=>{self.__cizim.kapali=1;return 1})()')
    await e(f'(()=>{{enterFloor({int(f)},{int(tohum)});return 1}})()')
    await hazir(pg, f'kat {f}', "MODE==='play'&&Z&&Z.kind!=='town'")
    await _yerles(pg)
    return e
