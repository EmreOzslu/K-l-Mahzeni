#!/usr/bin/env python3
"""P101–P150 tezgâhı: oyunu başsız Chromium'da (SwiftShader, ana makine benzetimi) sürer, 632 kare ölçeriyle sonuç yazar.
Bu ölçümler fiziksel telefon DEĞİLDİR: CPU/GPU zamanları sunucu makinesine aittir; yapısal sonuçlar (bellek düzlüğü,
bağlam kurtarma, döngü tekrarı, harita/ganimet tohumu eşitliği, girdi kabulü) cihazdan bağımsızdır.

Kullanım: python3 tools/perf101/tezgah.py OYUN.html ÇIKTI_DİZİNİ [senaryo,...]
Senaryolar: rota (P101/P128), cevrim (P113), baglam (P114), rng (P127), girdi (P119). Varsayılan: hepsi.
Ortam: KM_CHROMIUM (tarayıcı yolu), KM_ISIN=sn (sıcak tur süresi, varsayılan 60), KM_SINIF=sovalye,cadi
Gerçek kayıtlara dokunmaz: her senaryo boş, geçici tarayıcı profilinde yeni karakterle başlar; bulut ve hesap kapalıdır."""
import asyncio, functools, http.server, socketserver, threading, os, sys, glob, json, shutil, time, hashlib
from playwright.async_api import async_playwright
ROOT=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
SRC632=open(os.path.join(ROOT,'src/js/x/632_kare_olcum.js'),encoding='utf8').read()
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
    def end_headers(self):
        self.send_header('Cache-Control','no-store'); super().end_headers()
socketserver.ThreadingTCPServer.daemon_threads=True
SV=socketserver.ThreadingTCPServer(('127.0.0.1',0),functools.partial(Q,directory=ROOT)); threading.Thread(target=SV.serve_forever,daemon=True).start()
W,H=851,393
UA='Mozilla/5.0 (Linux; Android 14; SM-S721B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Mobile Safari/537.36'
CLEAN="(()=>{document.querySelectorAll('#kmnew,#s1intro,#dly5,.modal,#w4intro,#atl7,.xdoor').forEach(x=>x.remove());try{modalClose()}catch(e){};return 1})()"
# yalnız tezgâh: oyuncu ölmesin diye can her 100 ms'de dolar (ölüm ekranı kareyi dondurur, ölçümü bozar)
GOD="(()=>{if(!window.__god101)window.__god101=setInterval(()=>{try{if(P&&ST){P.hp=ST.maxHp;P.dead=0;}}catch(e){}},100);return 1})()"
SPAWN="(n=>{const ks=Object.keys(ENEMY).filter(k=>!ENEMY[k].boss).slice(0,6);for(let i=0;i<n;i++){const a=i*2.4,r=4+(i%6);try{spawnEnemy(Z,ks[i%ks.length],P.x+Math.cos(a)*r,P.z+Math.sin(a)*r,i%9===0?2:0);}catch(e){}}return Z.enemies.length})"
INFO="JSON.stringify({calls:renderer.info.render.calls,tris:renderer.info.render.triangles,geo:renderer.info.memory.geometries,tex:renderer.info.memory.textures,prog:renderer.info.programs?renderer.info.programs.length:0,heap:performance.memory?performance.memory.usedJSHeapSize:0,mode:MODE,zone:Z?Z.kind+':'+(Z.floor||0):'-',en:Z&&Z.enemies?Z.enemies.length:0,lost:(()=>{try{return renderer.getContext().isContextLost()}catch(e){return null}})(),q:typeof QL!=='undefined'?QL:null,pr:renderer.getPixelRatio()})"

SAHNE="""JSON.stringify((()=>{const G=new Set(),X=new Set();scene.traverse(o=>{if(o.geometry)G.add(o.geometry.uuid);const m=o.material;(Array.isArray(m)?m:m?[m]:[]).forEach(q=>{for(const k in q){const v=q[k];if(v&&v.isTexture)X.add(v.uuid);}});});return{sahneGeo:G.size,sahneTex:X.size};})())"""
def chrome():
    p=os.environ.get('KM_CHROMIUM') or os.environ.get('KM_CHROME')
    if p: return p
    c=sorted(glob.glob(os.path.expanduser('~/.cache/ms-playwright/chromium-*/chrome-linux*/chrome')))+sorted(glob.glob('/opt/pw-browsers/chromium-*/chrome-linux*/chrome'))
    return c[0] if c else None

class Oyun:
    def __init__(s,pw,html,cls='sovalye',ayar=None):
        s.pw,s.html,s.cls,s.ayar=pw,html,cls,ayar; s.errs=[]
    async def __aenter__(s):
        s.b=await s.pw.chromium.launch(executable_path=chrome(),args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--enable-precise-memory-info'])
        s.ctx=await s.b.new_context(viewport={'width':W,'height':H},is_mobile=True,has_touch=True,device_scale_factor=1,user_agent=UA)
        s.pg=await s.ctx.new_page(); s.pg.on('pageerror',lambda e: s.errs.append(str(e)[:200]))
        pre="localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');"
        if s.ayar: pre+="localStorage.setItem('km2set',"+json.dumps(json.dumps(s.ayar))+");"
        await s.pg.add_init_script(pre)
        await s.pg.goto(f'http://127.0.0.1:{SV.server_address[1]}/{s.html}',wait_until='domcontentloaded',timeout=180000); await s.pg.wait_for_timeout(6000)
        await s.ev(CLEAN); await s.pg.evaluate("()=>document.querySelector('#bNew').click()"); await s.pg.wait_for_timeout(1500)
        await s.pg.wait_for_selector('#cName',state='visible',timeout=120000); await s.pg.fill('#cName','QA')
        await s.ev(f"(()=>{{SELCLS={json.dumps(s.cls)};return 1}})()")
        await s.pg.evaluate("()=>document.querySelector('#cGo').click()")
        await s.pg.locator('#shipIntro176 .shipSkip176').click(timeout=60000)
        await s.pg.wait_for_timeout(5000); await s.ev(CLEAN)
        await s.ev("(()=>{try{if(typeof IN27!=='undefined'&&IN27.on)end27();}catch(e){}return 1})()"); await s.pg.wait_for_timeout(1500); await s.ev(CLEAN)
        await s.ev(GOD)
        s.kurulu=bool(await s.ev("typeof window.KO632==='object'"))
        if not s.kurulu: await s.pg.evaluate('s=>window.__ev(s)',SRC632)  # eski yapıya ölçer dışarıdan eklenir
        s.sinif=await s.ev("P?P.cls:null")
        return s
    async def __aexit__(s,*a): await s.b.close()
    async def ev(s,c): return await s.pg.evaluate('c=>window.__ev(c)',c)
    async def info(s): return json.loads(await s.ev(INFO))
    async def bekle(s,ms): await s.pg.wait_for_timeout(ms)

def yaz(out,ad,veri):
    with open(os.path.join(out,ad),'w',encoding='utf8') as f:
        f.write(veri if isinstance(veri,str) else json.dumps(veri,ensure_ascii=False,indent=1))

async def rota(pw,html,out):
    """P101/P128: kale → Mahzen 1 → yoğun Mahzen 5 (+40 düşman); soğuk tur, sonra KM_ISIN sn sıcak tur."""
    isin=int(os.environ.get('KM_ISIN','60')); sonuc=[]
    for cls in os.environ.get('KM_SINIF','sovalye,cadi').split(','):
        async with Oyun(pw,html,cls) as g:
            for tur in ('soguk','sicak'):
                if tur=='sicak':
                    await g.ev("(()=>{goTown();return 1})()"); await g.bekle(isin*1000)
                await g.ev(f"(()=>{{window.KO632.start({{stage:'kale',tag:'{cls}-{tur}'}});return 1}})()"); await g.bekle(15000)
                await g.ev("(()=>{window.KO632.stage('mahzen1');enterFloor(1,101);return 1})()"); await g.bekle(15000)
                await g.ev("(()=>{window.KO632.stage('mahzen5_yogun');enterFloor(5,105);return 1})()"); await g.bekle(3000)
                n=await g.ev(SPAWN+"(40)"); await g.bekle(15000)
                inf=await g.info(); R=json.loads(await g.ev("JSON.stringify(window.KO632.stop())")); csv=await g.ev("window.KO632.csv()")
                yaz(out,f'rota-{cls}-{tur}.csv',csv)
                sonuc.append({'sinif':g.sinif,'tur':tur,'dusman':n,'olcer_yapida':g.kurulu,'son':inf,'rapor':R,'hata':g.errs[:5]})
    yaz(out,'rota.json',sonuc); return sonuc

async def cevrim(pw,html,out):
    """P113: 20 kale↔zindan çevrimi; her kaleye dönüşte GPU nesne sayıları ve yığın."""
    async with Oyun(pw,html) as g:
        rows=[]
        for i in range(20):
            await g.ev(f"(()=>{{enterFloor({1+i%5},{700+i});return 1}})()"); await g.bekle(2500)
            d=await g.info()
            await g.ev("(()=>{goTown();return 1})()"); await g.bekle(2500)
            await g.ev("(()=>{try{if(window.gc)gc()}catch(e){}return 1})()")
            k=await g.info(); k.update(json.loads(await g.ev(SAHNE))); rows.append({'cevrim':i+1,'zindan_cizim':d['calls'],'kale':k})
        sg=[r['kale']['sahneGeo'] for r in rows]; st=[r['kale']['sahneTex'] for r in rows]
        geo=[r['kale']['geo'] for r in rows]; tex=[r['kale']['tex'] for r in rows]; prog=[r['kale']['prog'] for r in rows]
        orta=lambda a,b,x: max(x[a:b])
        rapor={'cevrimler':rows,'hata':g.errs[:5],
               'duzluk':{k:{'5-10 tepe':orta(4,10,v),'15-20 tepe':orta(14,20,v),'artis':orta(14,20,v)-orta(4,10,v)} for k,v in (('geo',geo),('tex',tex),('prog',prog),('sahneGeo',sg),('sahneTex',st))},
               'kare_cizildi':all(r['zindan_cizim']>0 and r['kale']['calls']>0 for r in rows)}
    yaz(out,'cevrim.json',rapor); return rapor

SAY="""(()=>{window.__lp101={n:0,f:0};const L0=loop;loop=function(){window.__lp101.n++;return L0.apply(this,arguments)};loop.__say101=L0;
 (function c(){window.__lp101.f++;if(window.__lp101.on!==0)requestAnimationFrame(c)})();return 1})()"""
async def baglam(pw,html,out):
    """P114: oyun sırasında ve zindan yüklenirken WebGL bağlamı kaybı/geri gelişi; sonra döngü kare başına bir kez mi koşuyor?"""
    async with Oyun(pw,html) as g:
        has=await g.ev("!!renderer.getContext().getExtension('WEBGL_lose_context')")
        adim=[]
        async def kayip(etiket,once=None):
            if once: await g.ev(once)
            await g.ev("(()=>{window.__lc101=renderer.getContext().getExtension('WEBGL_lose_context');window.__lc101.loseContext();return 1})()"); await g.bekle(1500)
            a=await g.info()
            await g.ev("(()=>{window.__lc101.restoreContext();return 1})()"); await g.bekle(4000)
            await g.ev("(()=>{if(window.__lp101){__lp101.n=0;__lp101.f=0}return 1})()"); await g.bekle(3000)
            b=await g.info(); c=json.loads(await g.ev("JSON.stringify(window.__lp101||{})"))
            adim.append({'durum':etiket,'kayipta':a,'sonra':b,'dongu_kare_orani':round(c.get('n',0)/max(1,c.get('f',1)),3)})
        await g.ev(SAY)
        if has:
            await kayip('kale')
            await kayip('zindan_yuklenirken',"(()=>{setTimeout(()=>{try{enterFloor(2,202)}catch(e){}},0);return 1})()")
            await kayip('zindan_oyunda')
        rapor={'uzanti':has,'adimlar':adim,'hata':g.errs[:8],
               'gecti':has and all((s['sonra']['lost'] is False) and s['sonra']['calls']>0 and s['dongu_kare_orani']<=1.05 for s in adim)}
    yaz(out,'baglam.json',rapor); return rapor

IMZA="""(()=>{const h=s=>{let x=2166136261>>>0;for(let i=0;i<s.length;i++){x^=s.charCodeAt(i);x=Math.imul(x,16777619)>>>0;}return x.toString(16)};
 const r=v=>Math.round(v*100)/100,o={};
 o.grid=h(Array.from(Z.grid||[]).join(','));o.rooms=h(JSON.stringify((Z.rooms||[]).map(q=>[q.x,q.y,q.w,q.h])));
 o.enemies=h(JSON.stringify((Z.enemies||[]).map(e=>[e.type||e.k||e.id,r(e.x),r(e.z),e.elite||0])));o.enemyN=(Z.enemies||[]).length;
 for(const k of Object.keys(Z)){const v=Z[k];if(!Array.isArray(v)||!v.length||k==='enemies'||k==='rooms'||k==='grid'||v.length>4000)continue;
  const a=v.filter(q=>q&&typeof q==='object'&&typeof q.x==='number'&&typeof q.z==='number');if(!a.length)continue;o['n:'+k]=a.length;o['h:'+k]=h(JSON.stringify(a.map(q=>[r(q.x),r(q.z)])));}
 o.start=Z.start?[r(Z.start.x||Z.start[0]||0),r(Z.start.z||Z.start[1]||0)]:null;return JSON.stringify(o);})()"""
async def rng(pw,html,out):
    """P127: aynı tohumla iki düşük ve iki yüksek kalite oturumu. Kaliteye bağlı sayılan fark: her iki düşük/yüksek
    çiftinde çıkan ve aynı kalitenin iki oturumu arasında çıkmayan alan. Aynı kalitede de değişen alan oturuma bağlıdır."""
    imz={}
    for ad,q in (('low_a','low'),('high_a','high'),('low_b','low'),('high_b','high')):
        async with Oyun(pw,html,ayar={'q':q}) as g:
            imz[ad]={'QL':await g.ev("typeof QL!=='undefined'?QL:null"),'katlar':{}}
            for n in range(1,6):
                await g.ev(f"(()=>{{enterFloor({n},{9100+n});return 1}})()"); await g.bekle(2000)
                imz[ad]['katlar'][n]=json.loads(await g.ev(IMZA))
    def fark(x,y):
        return {n:set(k for k in set(imz[x]['katlar'][n])|set(imz[y]['katlar'][n]) if imz[x]['katlar'][n].get(k)!=imz[y]['katlar'][n].get(k)) for n in range(1,6)}
    dl,dh,k1,k2=fark('low_a','low_b'),fark('high_a','high_b'),fark('low_a','high_a'),fark('low_b','high_b')
    oyun=('grid','rooms','enemies','enemyN','start')
    oturum={n:sorted(dl[n]|dh[n]) for n in range(1,6)}
    kalite={n:sorted((k1[n]&k2[n])-dl[n]-dh[n]) for n in range(1,6)}
    rapor={'imza':imz,'oturum_farki':oturum,'yalniz_kaliteye_bagli':kalite,
           'oturum_oyun_ayni':all(not any(k in oyun for k in v) for v in oturum.values()),
           'kalite_oyun_ayni':all(not any(k in oyun for k in v) for v in kalite.values())}
    yaz(out,'rng.json',rapor); return rapor

async def girdi(pw,html,out):
    """P119: sınıf başına 30 beceri girdisi; tuşa basıştan kabul edilen becerinin ilk çizimine kadar (632 ölçer)."""
    sonuc=[]
    for cls in os.environ.get('KM_SINIF','sovalye,cadi').split(','):
        async with Oyun(pw,html,cls) as g:
            await g.ev("(()=>{enterFloor(1,301);return 1})()"); await g.bekle(3000); await g.ev(SPAWN+"(6)")
            await g.ev(f"(()=>{{window.KO632.start({{stage:'girdi',tag:'{cls}'}});return 1}})()"); await g.bekle(500)
            for i in range(int(os.environ.get('KM_GIRDI','30'))):
                k='Digit1' if i%2==0 else 'Digit2'
                n0=await g.ev("window.KO632.report().girdi.kabul.n||0")
                await g.pg.keyboard.down(k)
                for _ in range(10):
                    await g.bekle(250)
                    if (await g.ev("window.KO632.report().girdi.kabul.n||0"))>n0: break
                await g.pg.keyboard.up(k); await g.bekle(1200)
            R=json.loads(await g.ev("JSON.stringify(window.KO632.stop())"))
            sonuc.append({'sinif':g.sinif,'girdi':R.get('girdi'),'hata':g.errs[:5]})
    yaz(out,'girdi.json',sonuc); return sonuc

IZ="""(()=>{if(window.__iz101)return 1;const Z0={g:new Map(),t:new Map(),dg:new WeakSet(),dt:new WeakSet(),cyc:0};window.__iz101=Z0;
 const _gd=THREE.BufferGeometry.prototype.dispose;THREE.BufferGeometry.prototype.dispose=function(){Z0.dg.add(this);return _gd.apply(this,arguments)};
 const _td=THREE.Texture.prototype.dispose;THREE.Texture.prototype.dispose=function(){Z0.dt.add(this);return _td.apply(this,arguments)};
 const yol=o=>{const a=[];let p=o;for(let i=0;p&&i<4;i++){a.push(p.name||p.type);p=p.parent;}return a.join('<')};
 (function c(){try{scene.traverse(o=>{if(o.geometry&&!Z0.g.has(o.geometry))Z0.g.set(o.geometry,{k:o.type+'|'+o.geometry.type+'|'+yol(o),c:Z0.cyc});
  const m=o.material;(Array.isArray(m)?m:m?[m]:[]).forEach(q=>{for(const k in q){const v=q[k];if(v&&v.isTexture&&!Z0.t.has(v))Z0.t.set(v,{k:k+'|'+(v.isCanvasTexture?'canvas':v.isDataTexture?'data':v.image&&v.image.src?'img':'diger')+'|'+(v.image?v.image.width+'x'+v.image.height:'-')+'|'+yol(o),c:Z0.cyc});}});});}catch(e){}
  requestAnimationFrame(c);})();return 1})()"""
IZRAP="""JSON.stringify((()=>{const Z0=window.__iz101,cur=new Set(),ct=new Set();scene.traverse(o=>{if(o.geometry)cur.add(o.geometry);const m=o.material;(Array.isArray(m)?m:m?[m]:[]).forEach(q=>{for(const k in q){const v=q[k];if(v&&v.isTexture)ct.add(v);}});});
 const grp=(M,D,C)=>{const r={};for(const [x,v] of M){if(D.has(x)||C.has(x)||v.c<2||v.c>=Z0.cyc)continue;r[v.k]=(r[v.k]||0)+1;}return Object.entries(r).sort((a,b)=>b[1]-a[1]).slice(0,25);};
 return{cevrim:Z0.cyc,geo:grp(Z0.g,Z0.dg,cur),tex:grp(Z0.t,Z0.dt,ct)};})())"""
async def sizinti(pw,html,out):
    """P113 kaynağı: kale↔zindan çevrimlerinde sahneden çıkıp dispose edilmeyen geometri/doku gruplarını sayar (yalnız tanı)."""
    async with Oyun(pw,html) as g:
        await g.ev(IZ)
        for i in range(8):
            await g.ev(f"(()=>{{window.__iz101.cyc={i};enterFloor({1+i%5},{700+i});return 1}})()"); await g.bekle(3000)
            await g.ev("(()=>{goTown();return 1})()"); await g.bekle(3000)
        await g.bekle(2000)
        r=json.loads(await g.ev(IZRAP)); r['bilgi']=await g.info(); r['hata']=g.errs[:5]
    yaz(out,'sizinti.json',r); return r

async def main():
    html_src,out=sys.argv[1],sys.argv[2]; os.makedirs(out,exist_ok=True)
    sec=(sys.argv[3] if len(sys.argv)>3 and sys.argv[3] else 'rota,cevrim,baglam,rng,girdi').split(',')
    ad='.tezgah101.html'; shutil.copy(html_src,os.path.join(ROOT,ad))
    ozet={'tarayici':'Chromium başsız, SwiftShader (ana makine benzetimi; fiziksel cihaz değil)','zaman':time.strftime('%Y-%m-%dT%H:%M:%SZ',time.gmtime()),
          'oyun_sha256':hashlib.sha256(open(html_src,'rb').read()).hexdigest()[:16],'senaryolar':{}}
    async with async_playwright() as pw:
        for s in sec:
            t=time.time()
            try: r=await globals()[s](pw,ad,out); ozet['senaryolar'][s]={'sure_sn':round(time.time()-t),'durum':'bitti'}
            except Exception as e: ozet['senaryolar'][s]={'sure_sn':round(time.time()-t),'durum':'hata','hata':str(e)[:300]}
            print(s,ozet['senaryolar'][s],flush=True)
    yaz(out,'ozet.json',ozet)
    try: os.remove(os.path.join(ROOT,ad))
    except OSError: pass
asyncio.run(main())
