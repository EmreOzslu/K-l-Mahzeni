#!/usr/bin/env python3
"""Tıklama testi: görünür her tuşun ortasında GERÇEKTE hangi eleman var?
Bir tuşun ortasına başka (şeffaf ya da görünmez) bir eleman biniyorsa o tuş tıklanmaz: "tıklama yiyici".
Durumlar: kasaba HUD'u, zindan HUD'u, açık paneller (inv, set, skills, pas). Panel açıkken yalnız panelin içi denetlenir.
Görünümler: android-yatay, dikey-mobil, ipad-yatay, masaustu.  Kullanım: python3 tools/tik.py [görünüm]
Çıktı: engellenen tuş · üstüne binen eleman. Çıkış kodu: engellenen tuş varsa 1."""
import asyncio, functools, http.server, os, socketserver, sys, threading, glob, json
from playwright.async_api import async_playwright
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
s=socketserver.TCPServer(('127.0.0.1',0),functools.partial(Q,directory=ROOT)); threading.Thread(target=s.serve_forever,daemon=True).start()
UA='Mozilla/5.0 (Linux; Android 14; SM-S721B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Mobile Safari/537.36'
UAI='Mozilla/5.0 (iPad; CPU OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1'
VIEWS=[('android-yatay',851,393,True,UA),('dikey-mobil',393,851,True,UA),('ipad-yatay',1180,820,True,UAI),('masaustu',1366,768,False,None)]
ONLY=sys.argv[1] if len(sys.argv)>1 else ''
PROBE=r"""(scope)=>{
const W=innerWidth,H=innerHeight;
const vis=e=>{for(let p=e;p&&p!==document.body;p=p.parentElement){const q=getComputedStyle(p);if(q.display==='none'||q.visibility==='hidden'||+q.opacity<0.05||q.pointerEvents==='none'&&p===e)return false}return true};
const name=e=>{if(!e)return '∅';let s=e.tagName.toLowerCase()+(e.id?'#'+e.id:'')+(e.className&&typeof e.className==='string'?'.'+e.className.trim().split(/\s+/).slice(0,2).join('.'):'');const t=(e.textContent||'').trim().replace(/\s+/g,' ').slice(0,22);return s+(t?' «'+t+'»':'')};
const root=scope?document.querySelector(scope):document.body;if(!root)return [];
const C=[...root.querySelectorAll('button,.btn,[data-act],[data-set],[data-door],[role=button],.hs,a[href]')];
const out=[];const seen=new Set();
for(const e of C){if(seen.has(e))continue;seen.add(e);if(!vis(e))continue;const r=e.getBoundingClientRect();if(r.width<6||r.height<6)continue;
 const x=r.left+r.width/2,y=r.top+r.height/2;if(x<1||y<1||x>W-1||y>H-1)continue;
 /* kaydirmali bir ata tuşun ortasini kırpıyorsa tuş görünmez (kaydırınca gelir): yanlış alarm değil, denetim dışı */
 let clip=false;for(let a=e.parentElement;a&&a!==document.body;a=a.parentElement){const q=getComputedStyle(a);if(q.overflowX!=='visible'||q.overflowY!=='visible'){const ar=a.getBoundingClientRect();if(x<ar.left||x>ar.right||y<ar.top||y>ar.bottom){clip=true;break;}}}
 if(clip)continue;
 const h=document.elementFromPoint(x,y);if(!h||h===e||e.contains(h)||h.contains(e))continue;
 /* tuşun içindeki bir etiket ya da aynı tıklama ailesi sorun değil */
 if(h.closest&&h.closest('button,.btn,[data-act],[data-set]')===e)continue;
 out.push([name(e),name(h),Math.round(x),Math.round(y)]);}
return {bad:out,n:seen.size,small:[...seen].filter(e=>vis(e)&&matchMedia('(pointer:coarse)').matches).map(e=>[name(e),e.getBoundingClientRect()]).filter(([n,r])=>r.width>6&&(r.width<32||r.height<32)).map(([n,r])=>n+' '+Math.round(r.width)+'x'+Math.round(r.height)).slice(0,40)};}"""
async def main():
    bad=0
    async with async_playwright() as p:
        exe=os.environ.get('KM_CHROME') or sorted(glob.glob('/opt/pw-browsers/chromium-*/chrome-linux64/chrome'))[0]
        b=await p.chromium.launch(executable_path=exe,args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
        for nm,W,H,mob,ua in VIEWS:
            if ONLY and ONLY!=nm: continue
            ctx=await b.new_context(viewport={'width':W,'height':H},is_mobile=mob,has_touch=mob,user_agent=ua)
            pg=await ctx.new_page(); errs=[]; pg.on('pageerror',lambda e: errs.append(str(e)[:160]))
            await pg.add_init_script("localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');")
            await pg.goto(f'http://127.0.0.1:{s.server_address[1]}/index.html'); await pg.wait_for_timeout(3500)
            ev=lambda c: pg.evaluate('c=>window.__ev(c)',c)
            clean="(()=>{document.querySelectorAll('#kmnew,#s1intro,#dly5,.modal,#w4intro,#atl7,.xdoor,#soft64,#hi64').forEach(x=>x.remove());try{modalClose()}catch(e){};return 1})()"
            await ev(clean); await pg.evaluate("()=>document.querySelector('#bNew').click()"); await pg.wait_for_timeout(1200)
            await pg.wait_for_selector('#cName',state='visible',timeout=120000); await pg.fill('#cName','QA')
            await pg.evaluate("()=>document.querySelector('#cGo').click()"); await pg.wait_for_timeout(4500); await ev(clean)
            await ev("(()=>{try{if(typeof IN27!=='undefined'&&IN27.on)end27();}catch(e){}return 1})()"); await pg.wait_for_timeout(1800); await ev(clean)
            res={};cnt={};small={}
            async def probe(tag,scope=None):
                await pg.wait_for_timeout(700); r=await pg.evaluate(PROBE,scope); res[tag]=r['bad']; cnt[tag]=r['n']; small[tag]=r['small']
            await probe('kasaba')
            for k in ('inv','set','skills','pas'):
                await ev(f"(()=>{{try{{openPanel('{k}')}}catch(e){{}}return 1}})()"); await probe('panel:'+k,'#panel'); await ev("(()=>{try{closePanel()}catch(e){}return 1})()")
            await ev("(()=>{enterFloor(1,11);return 1})()"); await pg.wait_for_timeout(5000); await ev(clean)
            await probe('zindan')
            n=sum(len(v) for v in res.values()); bad+=n
            print(f"{'✔' if not n else '✘'} {nm:14s} engellenen tuş {n}" + (f" · sayfa hatası {len(errs)}" if errs else ''))
            print('   denetlenen: '+' · '.join(f"{k} {v}" for k,v in cnt.items()))
            if os.environ.get('TIK_SMALL'):
                for k,v in small.items():
                    if v: print(f"   [{k}] küçük (<32px, dokunmatik): "+' | '.join(v[:15]))
            for tag,v in res.items():
                for e,h,x,y in v[:12]: print(f"   [{tag}] {e}  ⟵ üstünde: {h}  ({x},{y})")
            await ctx.close()
        await b.close()
    sys.exit(1 if bad else 0)
asyncio.run(main())
