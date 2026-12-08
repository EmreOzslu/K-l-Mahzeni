#!/usr/bin/env python3
"""Okunurluk denetimi (N15 · V3-14): görünür metinlerin ETKİN yazı boyu (font-size × zoom zinciri),
yazı tipi ve arka plana karşı kontrastı.
  python3 tools/okunur.py              küçük metin (≤9 px) hangi yazı tipinde? Cinzel ile ≤9 px kalan sayısı = kapı
  python3 tools/okunur.py --kontrast   kontrast < 4.5:1 olan metinler (saydam zemin = sahne koyusu #0c0a0b varsayılır)
  python3 tools/okunur.py --palet deu  renk körü paleti açıkken (deu|pro|tri) aynı denetim
  python3 tools/okunur.py -v           ayrıntı (her öğe)
Görünümler: dikey-mobil, android-yatay, masaustu · durumlar: kasaba, zindan, inv/set panelleri.
Çıkış kodu: Cinzel'de ≤9 px metin varsa ya da (--kontrast ile) 3:1 altı metin varsa 1."""
import asyncio, functools, http.server, os, socketserver, sys, threading, glob
from playwright.async_api import async_playwright
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
s=socketserver.TCPServer(('127.0.0.1',0),functools.partial(Q,directory=ROOT)); threading.Thread(target=s.serve_forever,daemon=True).start()
UA='Mozilla/5.0 (Linux; Android 14; SM-S721B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Mobile Safari/537.36'
VIEWS=[('dikey-mobil',393,851,True,UA),('android-yatay',851,393,True,UA),('masaustu',1366,768,False,None)]
A=sys.argv[1:]; KON='--kontrast' in A; V='-v' in A
PAL=A[A.index('--palet')+1] if '--palet' in A else ''
PROBE=r"""()=>{
const W=innerWidth,H=innerHeight,out=[];
const vis=e=>{for(let p=e;p&&p!==document.documentElement;p=p.parentElement){const q=getComputedStyle(p);if(q.display==='none'||q.visibility==='hidden'||+q.opacity<0.15)return false}return true};
const zoom=e=>{let z=1;for(let p=e;p&&p.nodeType===1;p=p.parentElement){const v=parseFloat(getComputedStyle(p).zoom);if(v>0)z*=v}return z};
const rgb=s=>{const m=s.match(/[\d.]+/g);return m?m.map(Number):[0,0,0,0]};
const lum=c=>{const f=v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)};return .2126*f(c[0])+.7152*f(c[1])+.0722*f(c[2])};
const bg=e=>{let acc=null;for(let p=e;p&&p.nodeType===1;p=p.parentElement){const c=rgb(getComputedStyle(p).backgroundColor);const a=c.length>3?c[3]:1;if(a>.5)return c.slice(0,3)}return [12,10,11]};
const sig=e=>{const s=[];for(let p=e,i=0;p&&p!==document.body&&i<3;p=p.parentElement,i++){s.unshift(p.tagName.toLowerCase()+(p.id?'#'+p.id:'')+(p.className&&typeof p.className==='string'&&p.className.trim()?'.'+p.className.trim().split(/\s+/)[0]:''));if(p.id)break}return s.join(' > ')};
const tw=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);const seen=new Set();
while(tw.nextNode()){const t=tw.currentNode;if(!t.nodeValue.trim())continue;const e=t.parentElement;if(!e||seen.has(e))continue;seen.add(e);
 if(e.closest('script,style,svg,canvas,textarea'))continue;const r=e.getBoundingClientRect();if(r.width<2||r.height<2||r.right<0||r.bottom<0||r.left>W||r.top>H)continue;if(!vis(e))continue;
 const q=getComputedStyle(e);const px=parseFloat(q.fontSize)*zoom(e);const fc=rgb(q.color);const b=bg(e);
 const l1=lum(fc),l2=lum(b);const cr=(Math.max(l1,l2)+.05)/(Math.min(l1,l2)+.05);
 out.push({s:sig(e),px:Math.round(px*10)/10,f:q.fontFamily.split(',')[0].replace(/['"]/g,''),cr:Math.round(cr*10)/10,t:t.nodeValue.trim().slice(0,24)});}
return out}"""
async def main():
    fail=0
    async with async_playwright() as p:
        exe=os.environ.get('KM_CHROME') or sorted(glob.glob('/opt/pw-browsers/chromium-*/chrome-linux64/chrome'))[0]
        b=await p.chromium.launch(executable_path=exe,args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
        for nm,W,H,mob,ua in VIEWS:
            ctx=await b.new_context(viewport={'width':W,'height':H},is_mobile=mob,has_touch=mob,user_agent=ua)
            pg=await ctx.new_page()
            await pg.add_init_script("localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');")
            await pg.goto(f'http://127.0.0.1:{s.server_address[1]}/index.html'); await pg.wait_for_timeout(3500)
            ev=lambda c: pg.evaluate('c=>window.__ev(c)',c)
            clean="(()=>{document.querySelectorAll('#kmnew,#s1intro,#dly5,.modal,#w4intro,#atl7,.xdoor,#soft64,#hi64').forEach(x=>x.remove());try{modalClose()}catch(e){};return 1})()"
            await ev(clean); await pg.evaluate("()=>document.querySelector('#bNew').click()"); await pg.wait_for_timeout(1200)
            await pg.wait_for_selector('#cName',state='visible',timeout=120000); await pg.fill('#cName','QA')
            await pg.evaluate("()=>document.querySelector('#cGo').click()"); await pg.wait_for_timeout(4500); await ev(clean)
            await ev("(()=>{try{if(typeof IN27!=='undefined'&&IN27.on)end27();}catch(e){}return 1})()"); await pg.wait_for_timeout(1800); await ev(clean)
            if os.environ.get('KM_OK0'): await ev("(()=>{try{SET.ok109=false;okApply109()}catch(e){}return 1})()")
            if PAL: await ev(f"(()=>{{try{{SET.cb109='{PAL}';okApply109()}}catch(e){{}}return 1}})()")
            rows=[]
            async def probe(tag):
                await pg.wait_for_timeout(700)
                for r in await pg.evaluate(PROBE): r['d']=tag; rows.append(r)
            await probe('kasaba')
            for k in ('inv','set'):
                await ev(f"(()=>{{try{{openPanel('{k}')}}catch(e){{}}return 1}})()"); await probe(k); await ev("(()=>{try{closePanel()}catch(e){}return 1})()")
            await ev("(()=>{enterFloor(1,11);return 1})()"); await pg.wait_for_timeout(5000); await ev(clean); await probe('zindan')
            if KON:
                bad=[r for r in rows if r['cr']<4.5]; hard=[r for r in bad if r['cr']<3]
                fail+=len(hard)
                print(f"{'✔' if not hard else '✘'} {nm:14s} metin {len(rows)} · <4.5:1 {len(bad)} · <3:1 {len(hard)}")
                show=bad if V else hard[:12]
            else:
                sm=[r for r in rows if r['px']<=9]; cz=[r for r in sm if 'inzel' in r['f']]
                fail+=len(cz)
                print(f"{'✔' if not cz else '✘'} {nm:14s} metin {len(rows)} · ≤9 px {len(sm)} · bunlardan Cinzel {len(cz)}")
                show=sm if V else cz[:12]
            agg={}
            for r in show: agg.setdefault((r['d'],r['s']),r)
            for (d,sg),r in agg.items(): print(f"   {d:7s} {r['px']:5}px {r['cr']:4}:1 {r['f'][:14]:14s} {sg[:70]}  «{r['t']}»")
            await ctx.close()
        await b.close()
    sys.exit(1 if fail else 0)
asyncio.run(main())
