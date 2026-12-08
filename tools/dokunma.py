#!/usr/bin/env python3
"""Dokunma hedefi denetimi (V7-16): dokunmatik görünümde görünür etkileşimli öğelerin ETKİN dokunma alanı < 44 px sayısı.
Etkin alan = elementFromPoint ile öğenin (ya da torunlarının) yakaladığı noktaların sınır kutusu (::after/padding genişlemesi dahil).
Sahneler: kasaba HUD, envanter, ayarlar, beceriler, NPC paneli (smith).  Kullanım: python3 tools/dokunma.py [görünüm] [-v]
Çıkış 1: 44 px altı hedef > 3."""
import asyncio, functools, glob, http.server, socketserver, sys, threading
ROOT = __import__('os').path.dirname(__import__('os').path.dirname(__import__('os').path.abspath(__file__)))
A = [a for a in sys.argv[1:] if not a.startswith('-')]; V = '-v' in sys.argv
UA = 'Mozilla/5.0 (Linux; Android 14; SM-S721B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Mobile Safari/537.36'
UAI = 'Mozilla/5.0 (iPad; CPU OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1'
VIEWS = [('android-yatay', 851, 393, UA), ('dikey-mobil', 393, 851, UA), ('ipad-yatay', 1180, 820, UAI)]
SC = [('kasaba', None), ('zindan', 'enterFloor(2,55)'), ('envanter', "openPanel('inv')"), ('ayarlar', "openPanel('set')"), ('beceriler', "openPanel('skills')"), ('npc-smith', "openNpc('smith')")]
PROBE = r"""()=>{const W=innerWidth,H=innerHeight,out=[];
const CS='button,.btn,.tab,[data-act],[data-set],[data-i],[data-eq],[data-net132],[onclick],[role=button],a[href],input,select,summary,.hs,.cl,.x';
const hid=e=>{for(let p=e;p&&p!==document.documentElement;p=p.parentElement){const q=getComputedStyle(p);if(q.display==='none'||q.visibility==='hidden'||+q.opacity<0.08)return true}return false};
const SK=new Set(['labels','cine','wrap','touch','grain','vig','errBox']);
for(const e of document.querySelectorAll(CS)){if(['CANVAS','SCRIPT','STYLE'].includes(e.tagName))continue;let sk=0;for(let p=e;p&&p!==document.body;p=p.parentElement)if(p.id&&SK.has(p.id))sk=1;if(sk)continue;
 const q=getComputedStyle(e);if(q.pointerEvents==='none'||hid(e))continue;const r=e.getBoundingClientRect();if(r.width<2||r.height<2||r.right<0||r.bottom<0||r.left>W||r.top>H)continue;
 let cl=false;for(let p=e.parentElement;p&&p!==document.documentElement;p=p.parentElement){const o=getComputedStyle(p);if(o.overflowY!=='visible'||o.overflowX!=='visible'){const pr=p.getBoundingClientRect();if(r.bottom>pr.bottom+1||r.top<pr.top-1||r.right>pr.right+1||r.left<pr.left-1){cl=true;break}}}
 if(cl||r.bottom>H+1||r.right>W+1)continue;
 const cx=r.left+r.width/2,cy=r.top+r.height/2;const t0=document.elementFromPoint(Math.min(W-1,Math.max(0,cx)),Math.min(H-1,Math.max(0,cy)));if(!t0||!(e===t0||e.contains(t0)||t0.contains(e)))continue;
 const hit=(x,y)=>{if(x<0||y<0||x>=W||y>=H)return false;const t=document.elementFromPoint(x,y);return !!t&&(t===e||e.contains(t))};
 let l=cx,rr=cx,t=cy,b=cy;const S=2,M=30;
 for(let x=cx;x>=r.left-M;x-=S){if(hit(x,cy))l=x;else if(x<r.left)break}
 for(let x=cx;x<=r.right+M;x+=S){if(hit(x,cy))rr=x;else if(x>r.right)break}
 for(let y=cy;y>=r.top-M;y-=S){if(hit(cx,y))t=y;else if(y<r.top)break}
 for(let y=cy;y<=r.bottom+M;y+=S){if(hit(cx,y))b=y;else if(y>r.bottom)break}
 const w=rr-l+S,h=b-t+S;
 if(w<43||h<43){let n=e.id?'#'+e.id:e.tagName.toLowerCase()+(typeof e.className==='string'&&e.className.trim()?'.'+e.className.trim().split(/\s+/).join('.'):'');const d=[...e.attributes].find(a=>a.name.startsWith('data-'));if(d)n+='['+d.name+']';
  out.push({n,w:Math.round(w),h:Math.round(h),ew:Math.round(r.width),eh:Math.round(r.height),x:Math.round(r.left),y:Math.round(r.top),txt:(e.textContent||'').trim().slice(0,14)})}}
return out}"""
def serve():
    class Q(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a): pass
    s = socketserver.ThreadingTCPServer(('127.0.0.1', 0), functools.partial(Q, directory=ROOT)); threading.Thread(target=s.serve_forever, daemon=True).start(); return s, s.server_address[1]
async def main():
    from playwright.async_api import async_playwright
    s, port = serve(); tot = 0; CL = "(()=>{document.querySelectorAll('#kmnew,#s1intro,#dly5,.modal,#w4intro,#atl7,.xdoor').forEach(x=>x.remove());try{modalClose()}catch(e){};return 1})()"
    async with async_playwright() as p:
        for name, w, h, ua in VIEWS:
            if A and name != A[0]: continue
            b = await p.chromium.launch(executable_path=next(iter(sorted(glob.glob('/opt/pw-browsers/chromium-*/chrome-linux64/chrome'))), None), args=['--use-gl=swiftshader', '--enable-unsafe-swiftshader'])
            ctx = await b.new_context(viewport={'width': w, 'height': h}, is_mobile=True, has_touch=True, user_agent=ua); pg = await ctx.new_page()
            await pg.add_init_script("localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa')")
            await pg.goto(f'http://127.0.0.1:{port}/index.html', wait_until='domcontentloaded', timeout=90000); await pg.wait_for_timeout(6000)
            ev = lambda c: pg.evaluate('c=>window.__ev(c)', c)
            await ev(CL); await pg.evaluate("()=>document.querySelector('#bNew').click()"); await pg.wait_for_timeout(1500)
            await pg.wait_for_selector('#cName', state='visible', timeout=120000); await pg.fill('#cName', 'QA')
            await pg.evaluate("()=>document.querySelector('#cGo').click()"); await pg.wait_for_timeout(5000); await ev(CL)
            for sc, code in SC:
                if code:
                    await ev("(()=>{try{closePanel()}catch(e){}return 1})()")
                    if sc == "zindan": await pg.wait_for_timeout(3000)
                    if sc == "npc-smith": await ev("(()=>{const i=Z.inter.filter(i=>i.kind==='npc'&&i.npc==='smith')[0];if(i){P.x=i.x+1.3;P.z=i.z+1.3}return 1})()")
                    await ev(f"(()=>{{try{{{code}}}catch(e){{}}return 1}})()"); await pg.wait_for_timeout(1200)
                r = await pg.evaluate(PROBE); tot += len(r)
                if V and sc=='ayarlar': print('  cls:', await ev("(()=>document.body.className+' zoom='+getComputedStyle(document.getElementById('panel')).zoom+' fs='+getComputedStyle(document.body).getPropertyValue('--fs12'))()"))
                if V: print('  panel:', await ev("(()=>{const p=document.getElementById('panel');return String(PANEL)+' '+(p?p.className+' '+p.getBoundingClientRect().width+' btn='+p.querySelectorAll('button').length:'-')})()"))
                print(f"{name:14} {sc:10} 44 px altı: {len(r)}" + (('  ' + '; '.join(f"{o['n']} {o['w']}x{o['h']}(öğe {o['ew']}x{o['eh']} @{o['x']},{o['y']})" for o in r[:(40 if V else 6)])) if r else ''), flush=True)
            await b.close()
    s.shutdown(); print('TOPLAM 44 px altı:', tot); sys.exit(1 if tot > 3 else 0)
if __name__ == '__main__': asyncio.run(main())
