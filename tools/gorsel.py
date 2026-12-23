#!/usr/bin/env python3
"""Görsel regresyon: arayüzün (3B sahne gizlenir) sabit durumlarda ekran görüntüsünü alır, referansla piksel piksel karşılaştırır.
Durumlar: kasaba HUD'u, açık paneller (inv, set, skills, pas), zindan HUD'u. Görünümler: android-yatay, masaustu.
  python3 tools/gorsel.py --ref     → referansı (yeniden) çek  (bir değişiklikten ÖNCE çalıştır)
  python3 tools/gorsel.py           → karşılaştır: değişen piksel oranı + fark görüntüsü (kırmızı = değişen)
Referans ve farklar depoya girmez: ~/.cache/km-gorsel/ (KM_GORSEL ile değişir). Eşik: durum başına %2,5 (zindan, aynı tohumla bile ~%1,4 oynar) (KM_ESIK).
Canlı sayılar (altın, süre, FPS) küçük farklar üretir; asıl aranan, kayan/kaybolan/üst üste binen panellerdir.
V6 beden sahneleri (V6-16): her arketip (kahraman, demirci, yeni halk dizisi, muhafız, işçi, köpek, at, ağır/çevik/dengeli düşman,
patron) sabit kamerada 3/4 ve yandan KARA SİLUET (açık zemin, disk yok, doku yok), sabit tohumla (kahraman donanımı aynı).
Hedef dinlenme duruşunda donar; yine de kumaş/iş canlandırması/dönen aktör pikseli oynatır: ölçü siluetin BİÇİMİ — boy, en, alan,
örtüşme (IoU), bant profili; tolerans --ref'teki üç çekimden varlık başına (taban: boy %3, en %10, alan %8, bant profili 9 puan, IoU .80). Kaybolan/uçan parça, ölçek
hatası, gömülen ayak bunlardan birini bozar. --ui yalnız arayüz, --beden yalnız siluetler."""
import asyncio, functools, http.server, os, socketserver, sys, threading, glob
import numpy as np
from PIL import Image
from playwright.async_api import async_playwright
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT=os.environ.get('KM_GORSEL') or os.path.expanduser('~/.cache/km-gorsel')
ESIK=float(os.environ.get('KM_ESIK','2.5'))
REF='--ref' in sys.argv
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
s=socketserver.TCPServer(('127.0.0.1',0),functools.partial(Q,directory=ROOT)); threading.Thread(target=s.serve_forever,daemon=True).start()
UA='Mozilla/5.0 (Linux; Android 14; SM-S721B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Mobile Safari/537.36'
VIEWS=[('android-yatay',851,393,True,UA),('masaustu',1366,768,False,None)]
HIDE="""(()=>{let st=document.getElementById('gv');if(!st){st=document.createElement('style');st.id='gv';document.head.appendChild(st);}
st.textContent='canvas{visibility:hidden!important}*{animation:none!important;transition:none!important;caret-color:transparent!important}#fps,#kmver,.dmg,.msg,.ll,#lootlog,#bark10,#minimap,#mm{visibility:hidden!important}';return 1})()"""
def cmp(a,b,dst):
    A=np.asarray(Image.open(a).convert('RGB'),dtype=np.int16);B=np.asarray(Image.open(b).convert('RGB'),dtype=np.int16)
    if A.shape!=B.shape: return 100.0
    m=(np.abs(A-B).max(axis=2)>28);p=float(m.mean()*100)
    if p>0:
        v=(B*.35).astype(np.uint8);v[m]=[255,40,40];Image.fromarray(v).save(dst)
    return p
async def main():
    bad=0
    if '--beden' in sys.argv: return 0
    async with async_playwright() as p:
        exe=os.environ.get('KM_CHROME') or sorted(glob.glob('/opt/pw-browsers/chromium-*/chrome-linux64/chrome'))[0]
        b=await p.chromium.launch(executable_path=exe,args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
        for nm,W,H,mob,ua in VIEWS:
            d=os.path.join(OUT,nm);os.makedirs(d,exist_ok=True)
            ctx=await b.new_context(viewport={'width':W,'height':H},is_mobile=mob,has_touch=mob,user_agent=ua)
            pg=await ctx.new_page()
            await pg.add_init_script("localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');Math.random=(()=>{let x=12345;return()=>((x=(x*16807)%2147483647)/2147483647)})();")
            await pg.goto(f'http://127.0.0.1:{s.server_address[1]}/index.html',timeout=180000); await pg.wait_for_timeout(3500)
            ev=lambda c: pg.evaluate('c=>window.__ev(c)',c)
            clean="(()=>{document.querySelectorAll('#kmnew,#s1intro,#dly5,.modal,#w4intro,#atl7,.xdoor,#soft64,#hi64').forEach(x=>x.remove());try{modalClose()}catch(e){};return 1})()"
            await ev(clean); await pg.evaluate("()=>document.querySelector('#bNew').click()"); await pg.wait_for_timeout(1200)
            await pg.wait_for_selector('#cName',state='visible',timeout=120000); await pg.fill('#cName','QA')
            await pg.evaluate("()=>document.querySelector('#cGo').click()"); await pg.wait_for_timeout(4500); await ev(clean)
            # açılış (gemi 176, giriş 27) bitmeden çekilen kare paneli değil perdeyi ölçer: ikisi de iki yoklama üst üste kapalı olana dek bekle
            kapali=0
            for _ in range(60):
                on=await ev("(()=>{let a=0;try{if(SHIP176.active){a=1;shipFinish176()}}catch(e){}try{if(IN27.on){a=1;end27()}}catch(e){}return a||[...document.querySelectorAll('button')].some(b=>/^(Skip opening|Açılışı geç)/.test(b.textContent)&&b.offsetParent)?1:0})()")
                kapali=0 if on else kapali+1
                if kapali>=2: break
                await pg.wait_for_timeout(700)
            # yükleme kartı (297/754) kapanmadan çekilen kare kasabayı değil kartı ölçer
            await pg.wait_for_function("()=>{const k=document.querySelector('#kmWellLoad297');return !k||k.hidden}",timeout=120000)
            await pg.wait_for_timeout(1800); await ev(clean)
            rows=[]
            async def shot(tag):
                await ev(HIDE); await pg.wait_for_timeout(500)
                f=os.path.join(d,tag+('.png' if REF else '.yeni.png')); await pg.screenshot(path=f)
                if REF: rows.append((tag,None)); return
                r=os.path.join(d,tag+'.png')
                if not os.path.exists(r): rows.append((tag,'referans yok')); return
                rows.append((tag,cmp(r,f,os.path.join(d,tag+'.fark.png'))))
            await shot('kasaba')
            for k in ('inv','set','skills','pas'):
                await ev(f"(()=>{{try{{PTAB=null;openPanel('{k}')}}catch(e){{}}return 1}})()"); await shot('panel-'+k); await ev("(()=>{try{closePanel()}catch(e){}return 1})()")
            await ev("(()=>{enterFloor(1,11);return 1})()"); await pg.wait_for_timeout(1500)
            await pg.wait_for_function("()=>{const k=document.querySelector('#kmWellLoad297');return !k||k.hidden}",timeout=90000); await pg.wait_for_timeout(3000); await ev(clean)  # yükleme kartı (754) işi bitince kalkar
            await shot('zindan')
            for tag,v in rows:
                if v is None: print(f"  {nm:14s} {tag:14s} referans kaydedildi"); continue
                if isinstance(v,str): print(f"  {nm:14s} {tag:14s} {v} (önce --ref)"); continue
                ok=v<=ESIK; bad+=0 if ok else 1
                print(f"{'✔' if ok else '✘'} {nm:14s} {tag:14s} değişen %{v:.2f}"+('' if ok else f"  → {os.path.join(d,tag+'.fark.png')}"))
            await ctx.close()
        await b.close()
    return bad
SIL=['kahraman','demirci','dizi','guard','dog','horse','brute','fiend','caster','king']  # işçi bedeni 'dizi'de (tek işçi aktörü atölyede, kökünden ayrı)
SINIR={'boy':3.0,'en':10.0,'alan':8.0,'profil':9.0};IOU=.8;BANT=12
def olcu(f):
    A=np.asarray(Image.open(f).convert('L'))<120;ys,xs=np.nonzero(A)
    if not len(ys): return None
    return {'boy':ys.max()-ys.min()+1,'en':xs.max()-xs.min()+1,'alan':int(A.sum())},A
def fark(r,f,dst=None):
    """boy/en/alan değişimi (%) ve örtüşme; hizalama: yer/kamera kayması biçim farkı sayılmasın (taban ve ağırlık merkezi üst üste)"""
    a,b=olcu(r),olcu(f)
    if not a or not b: return None
    (ma,A),(mb,B)=a,b;d={k:abs(mb[k]-ma[k])/ma[k]*100 for k in ('boy','en','alan')}
    # bant profili: siluet kendi boyunca 12 yatay banda bölünür, her bandın doluluğu (bant alanı / bant yüksekliği × ref eni);
    # küçük bir parçanın (baş, miğfer, ayak) değişimi tüm gövdede seyrelmez, kendi bandında görünür. Ölçü: en büyük bant farkı (puan)
    def prof(M,W):
        ys,_=np.nonzero(M);y0,y1=ys.min(),ys.max()+1;e=np.linspace(y0,y1,BANT+1).astype(int)
        return np.array([M[e[i]:max(e[i]+1,e[i+1])].sum()/max(1,(max(e[i]+1,e[i+1])-e[i])*W) for i in range(BANT)])
    d['profil']=float(np.abs(prof(A,ma['en'])-prof(B,ma['en'])).max()*100)
    def ao(M):ys,xs=np.nonzero(M);return ys.max(),int(round(xs.mean()))
    (ya,xa),(yb,xb)=ao(A),ao(B);B=np.roll(np.roll(B,ya-yb,axis=0),xa-xb,axis=1)
    d['iou']=float((A&B).sum()/max(1,(A|B).sum()))
    if dst:
        v=np.full(A.shape+(3,),235,np.uint8);v[A&B]=[60,60,60];v[A&~B]=[40,90,255];v[B&~A]=[255,40,40];Image.fromarray(v).save(dst)
    return d
def foto(dst,ad=None):
    import subprocess
    os.makedirs(dst,exist_ok=True)
    for f in glob.glob(os.path.join(dst,'*.png')):os.remove(f)
    env=dict(os.environ,KM_FOTO_OUT=dst,KM_FOTO_ACI='34,yan',KM_TOHUM='12345',KM_SIL_SADE='1',KM_DONDUR='1')
    subprocess.run([sys.executable,os.path.join(ROOT,'tools','beden.py'),'--foto','--siluet',*(ad or SIL)],env=env,cwd=ROOT,stdout=subprocess.DEVNULL,timeout=1500)
    return {os.path.basename(f)[:-8]:f for f in sorted(glob.glob(os.path.join(dst,'*_sil.png')))}
def beden_sil():
    """V6-16: arketip siluetleri (beden.py --foto --siluet: sabit tohum, hedef dinlenme duruşunda donuk, disk yok).
    --ref üç çekim yapar: ilki referans, diğer ikisi her varlığın kendi oynaklığını ölçer (canlı kumaş, iş canlandırması, dönen aktör);
    tolerans = taban sınır ile 2,5 × gözlenen oynaklık + pay'ın büyüğü. Böylece oynak varlık yanlış alarm vermez, durağan olan taban sınırda yakalanır."""
    import json
    d=os.path.join(OUT,'beden');os.makedirs(d,exist_ok=True);tf=os.path.join(d,'tolerans.json')
    if REF:
        R=[foto(os.path.join(d,'_r%d'%i)) for i in range(3)]
        if not R[0]: print('✘ beden siluetleri çekilemedi');return 1
        T={}
        for tag,f in R[0].items():
            os.replace(f,os.path.join(d,tag+'.png'));D=[fark(os.path.join(d,tag+'.png'),x[tag]) for x in R[1:] if tag in x];D=[x for x in D if x]
            t={k:round(max(SINIR[k],2.5*max([x[k] for x in D]+[0])+2),1) for k in SINIR};t['iou']=round(max(.05,min(IOU,min([x['iou'] for x in D]+[1])-.15)),2)
            T[tag]=t;print(f"  beden          {tag:18s} referans · tolerans boy {t['boy']}% en {t['en']}% alan {t['alan']}% profil {t['profil']} örtüşme ≥{t['iou']}")
        json.dump(T,open(tf,'w'),indent=1);return 0
    T=json.load(open(tf)) if os.path.exists(tf) else {}
    def sina(tag,f):
        r=os.path.join(d,tag+'.png');t=dict(SINIR,iou=IOU);t.update(T.get(tag,{}));v=fark(r,f,os.path.join(d,tag+'.fark.png'))
        if v is None: return False,'siluet yok'
        ok=all(v[k]<=t[k] for k in SINIR) and v['iou']>=t['iou']
        return ok,f"boy {v['boy']:.1f}/{t['boy']}% en {v['en']:.1f}/{t['en']}% alan {v['alan']:.1f}/{t['alan']}% profil {v['profil']:.1f}/{t['profil']} örtüşme {v['iou']:.2f}≥{t['iou']}"
    fs=foto(os.path.join(d,'_yeni'))
    if not fs: print('✘ beden siluetleri çekilemedi');return 1
    S={tag:sina(tag,f) for tag,f in fs.items() if os.path.exists(os.path.join(d,tag+'.png'))}
    # yeniden çekim: yalnız düşen varlıklar, en çok iki kez; biri geçerse oynaklıktır (gerçek gerileme her çekimde düşer)
    for k in range(2):
        ad=sorted({t.rsplit('_',1)[0] for t,(ok,_) in S.items() if not ok})
        if not ad: break
        f2=foto(os.path.join(d,'_tekrar%d'%k),ad)
        for t,f in f2.items():
            if t in S and not S[t][0]:
                r2=sina(t,f)
                if r2[0]: S[t]=(True,r2[1]+f' (tekrar {k+1})')
    bad=0
    for tag in sorted(fs):
        if tag not in S: print(f"  beden          {tag:18s} referans yok (önce --ref)");continue
        ok,msg=S[tag];bad+=0 if ok else 1
        print(f"{'✔' if ok else '✘'} beden          {tag:18s} {msg}"+('' if ok else f"  → {os.path.join(d,tag+'.fark.png')} (mavi: kayıp, kırmızı: yeni)"))
    eksik=[t for t in T if t not in fs]
    if eksik: print('✘ çekilemeyen:',' '.join(eksik));bad+=len(eksik)
    return bad
bad=asyncio.run(main())
if '--ui' not in sys.argv: bad+=beden_sil()
print(f"klasör: {OUT}")
sys.exit(1 if bad else 0)
