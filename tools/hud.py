#!/usr/bin/env python3
"""HUD çakışma testi (Playwright, öneri C7).

9 ekran boyutunda (Android yatay/küçük, iPhone yatay, dikey mobil, iPad yatay, masaüstü, Full HD,
küçük dikey Android, iPhone dikey) yeni karakter → kasaba → zindan açar; 'donus' görünümü zindanda telefonu
döndürür (yatay → dikey → yatay) ve her duruşu ayrı sahne olarak ölçer (V3-19: geçişte HUD bozulmaz); ekrandaki her üst düzey HUD öğesinin dikdörtgenini 1,5 sn arayla
3 kez ölçer. Üç ölçümde de kesişen çiftler "kalıcı" çakışmadır (hata), yalnız bazılarında görülenler
"geçici"dir (ganimet günlüğü, bölge afişi gibi anlık geçişler).
Süs çerçeveleri (hL hR hC) ve soluk filigran (alfa) bilerek taşar; sayılmaz.

Kullanım: python3 tools/hud.py [görünüm-adı] [--resim: görüntülerde 3B sahne de çizilsin, yavaş]       (ör. python3 tools/hud.py dikey-mobil)
Gerekenler: pip install playwright (tarayıcı: /opt/pw-browsers/chromium-*). Çıktı: qa_out/hud/ ve res.json
Çıkış kodu: kalıcı çakışma ya da ekran dışı öğe varsa 1.
"""
import asyncio, functools, http.server, os, socketserver, sys, threading, json
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); OUT = os.path.join(ROOT, 'qa_out', 'hud'); ONLY = next((x for x in sys.argv[1:] if not x.startswith('--')), '')
UA = 'Mozilla/5.0 (Linux; Android 14; SM-S721B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Mobile Safari/537.36'
UAI = 'Mozilla/5.0 (iPad; CPU OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1'
VIEWS = [('android-yatay', 851, 393, True, UA), ('kucuk-android', 740, 360, True, UA), ('iphone-yatay', 844, 390, True, UAI),
         ('dikey-mobil', 393, 851, True, UA), ('ipad-yatay', 1180, 820, True, UAI), ('masaustu', 1366, 768, False, None), ('fullhd', 1920, 1080, False, None),
         ('dikey-kucuk', 360, 740, True, UA), ('iphone-dikey', 390, 844, True, UAI), ('donus', 851, 393, True, UA)]
PROBE = r"""()=>{
const W=innerWidth,H=innerHeight,out=[];
const vis=e=>{const s=getComputedStyle(e);if(s.display==='none'||s.visibility==='hidden'||+s.opacity<0.05)return false;
 for(let p=e.parentElement;p&&p!==document.body;p=p.parentElement){const q=getComputedStyle(p);if(q.display==='none'||q.visibility==='hidden'||+q.opacity<0.05)return false}return true};
const all=[...document.querySelectorAll('body *')].filter(e=>{if(['CANVAS','SCRIPT','STYLE'].includes(e.tagName))return false;
 const s=getComputedStyle(e);if(s.position!=='fixed'&&!(s.position==='absolute'&&e.parentElement&&(e.parentElement.id==='hud'||e.parentElement===document.body)))return false;
 if(s.pointerEvents==='none'&&!e.textContent.trim())return false;
 const r=e.getBoundingClientRect();if(r.width<6||r.height<6)return false;if(r.width*r.height>W*H*.45)return false;return vis(e)});
const DEC=new Set(['hL','hR','hC','alfa']);const top=all.filter(e=>!all.some(o=>o!==e&&o.contains(e))&&!DEC.has(e.id));
for(const e of top){const r=e.getBoundingClientRect();out.push({n:e.id||('.'+[...e.classList].join('.'))||e.tagName,l:Math.round(r.left),t:Math.round(r.top),r:Math.round(r.right),b:Math.round(r.bottom),pe:getComputedStyle(e).pointerEvents,z:getComputedStyle(e).zIndex,tx:(e.textContent||'').trim().slice(0,24),cl:(e.id==='xqt'&&e.classList.contains('closed'))?1:0})}
return {W,H,out}}"""
# Bilerek üst üste duran çiftler: ml17 bölge satırı minimap çerçevesinin üst kenarına yerleşir (99zzz_rk17).
OK = {frozenset(('mmw', 'ml17')), frozenset(('social609', 'ml17')), frozenset(('mmw', 'mnb135'))}  # social609: rozet üst şeridin içinde kendine ayrılan boşlukta (609); mnb135: simge sütunu hep mini harita çerçevesine oturdu; 44 px menü düğmesi aynı yerde
from lib import oyun
RESIM='--resim' in sys.argv   # görüntülerde 3B sahne de olsun (yazılım çizicide çok yavaş; yerleşim ölçümü için gerekmez)
def serve():
    class Q(http.server.SimpleHTTPRequestHandler):
        def log_message(self,*a): pass
    s=socketserver.ThreadingTCPServer(('127.0.0.1',0),functools.partial(Q,directory=ROOT)); threading.Thread(target=s.serve_forever,daemon=True).start(); return s,s.server_address[1]
def inter(a,c):
    ix=min(a['r'],c['r'])-max(a['l'],c['l']); iy=min(a['b'],c['b'])-max(a['t'],c['t']); return ix>3 and iy>3, ix, iy
async def run(p,port,name,w,h,mob,ua):
    b=await p.chromium.launch(executable_path=next(iter(sorted(__import__('glob').glob('/opt/pw-browsers/chromium-*/chrome-linux64/chrome'))),None),args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
    ctx=await b.new_context(viewport={'width':w,'height':h},is_mobile=mob,has_touch=mob,user_agent=ua)
    pg=await ctx.new_page(); errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e)[:200]))
    await pg.add_init_script("localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa')")
    url=f'http://127.0.0.1:{port}/index.html'; clean=oyun.TEMIZ
    if mob and h>w:  # telefon dikeyi bilerek kapalı (87_portrait.js): ölçülecek HUD yok, "yatay çevir" kartı tam ekran ve taşmadan durmalı
        await oyun.menu(pg,url); await pg.evaluate("()=>document.querySelector('#bNew').click()")   # kart menüden çıkınca gelir
        await pg.wait_for_function("()=>document.querySelector('#kmRotate87')?.hidden===false",timeout=20000); await oyun.kare(pg,6)
        k=await pg.evaluate("()=>{const p=document.querySelector('#kmRotate87');if(!p||p.hidden||!document.body.classList.contains('km-landscape-blocked'))return null;const q=p.getBoundingClientRect();return [q.width>=innerWidth-1&&q.height>=innerHeight-1,[...p.querySelectorAll('h1,p,svg,small')].filter(e=>{const r=e.getBoundingClientRect();return r.left<0||r.top<0||r.right>innerWidth||r.bottom>innerHeight}).map(e=>e.tagName)]}")
        await pg.screenshot(path=os.path.join(OUT,f'{name}-cevir.png'),timeout=90000); await b.close()
        if not k or not k[0]: raise RuntimeError('dikeyde çevirme kartı yok ya da ekranı kaplamıyor')
        return {'cevir':{'ov':[],'off':k[1],'boxes':[],'gec':[]}},errs
    ev=await oyun.gir(pg,url,ciz=RESIM)
    res={}
    SC=[('kasaba',None,None),('zindan',"(()=>{enterFloor(2,55);return 1})()",None),('konusma',"(()=>{say('Test',['a','b','c','d','e','f','g','h','i','j']);return 1})()",None)]
    if name=='donus': SC=[('zindan',"(()=>{enterFloor(2,55);return 1})()",None),('dikey',None,(h,w)),('geri-yatay',None,(w,h))]
    for sc,code,vp in SC:
        if sc=='zindan': await oyun.kat(pg,2,55); await pg.wait_for_timeout(1500)   # bölge adı ve ipucu yazıları otursun
        elif code: await ev(code); await pg.wait_for_timeout(1500)
        if vp: await pg.set_viewport_size({'width':vp[0],'height':vp[1]}); await pg.wait_for_timeout(2500); await ev(clean)
        cw,ch=vp or (w,h)
        sets=[]
        for rep in range(3):
            if rep: await pg.wait_for_timeout(1500)
            d=await pg.evaluate(PROBE); boxes=d['out']; cur={}
            for i in range(len(boxes)):
                for j in range(i+1,len(boxes)):
                    k,ix,iy=inter(boxes[i],boxes[j])
                    if k and frozenset((boxes[i]['n'],boxes[j]['n'])) not in OK and not (sc=='konusma' and 'none' in (boxes[i]['pe'],boxes[j]['pe'])): cur[f"{boxes[i]['n']}×{boxes[j]['n']}"]=f"({ix}x{iy})"
            sets.append(cur)
        keep=set(sets[0])&set(sets[1])&set(sets[2]); ov=[f"{k} {sets[2][k]}" for k in sorted(keep)]
        gec=sorted((set(sets[0])|set(sets[1])|set(sets[2]))-keep)
        off=[f"{x['n']} dışarıda" for x in boxes if not x.get('cl') and (x['l']<-2 or x['t']<-2 or x['r']>cw+2 or x['b']>ch+2)]
        res[sc]={'ov':ov,'off':off,'boxes':boxes,'gec':gec}
        try: await pg.screenshot(path=os.path.join(OUT,f'{name}-{sc}.png'),timeout=90000)
        except Exception as ex: errs.append('ss '+str(ex)[:60])
    await b.close(); return res,errs
async def main():
    from playwright.async_api import async_playwright
    os.makedirs(OUT,exist_ok=True); s,port=serve(); allr={}; olmadi=[]
    async with async_playwright() as p:
        L=[v for v in VIEWS if not ONLY or v[0]==ONLY]; kapi=asyncio.Semaphore(1 if RESIM else 3)   # sahne çizilmediği için üç ekran birbirini yavaşlatmaz
        async def tek(v):
            async with kapi: return await run(p,port,*v)
        for v,x in zip(L,await asyncio.gather(*map(tek,L),return_exceptions=True)):
            if isinstance(x,Exception): print(v[0],'HATA',str(x)[:120],flush=True); olmadi.append(v[0]); continue
            r,e=x
            allr[v[0]]={'r':r,'e':e}
            for sc,x in r.items(): print(flush=True,*[]) or print(f"{v[0]:14} {sc:7} kalıcı {len(x['ov']):2} dışarıda {len(x['off'])} geçici {len(x['gec'])}  {x['ov'][:12]} {x['off'][:4]} {x['gec'][:4]}")
            if e: print('   hata:',e[:2])
    json.dump(allr,open(os.path.join(OUT,'res.json'),'w'),ensure_ascii=False,indent=0); s.shutdown()
    bad=sum(len(x['ov'])+len(x['off']) for v in allr.values() for x in v['r'].values())+len(olmadi)  # ölçülemeyen ekran geçmiş sayılmaz
    print('✔ HUD temiz' if not bad else f'✘ {bad} kalıcı sorun', '· görüntüler:', OUT); sys.exit(1 if bad else 0)
if __name__=='__main__': asyncio.run(main())
