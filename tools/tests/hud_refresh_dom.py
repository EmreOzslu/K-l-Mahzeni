#!/usr/bin/env python3
"""A/B Chromium test for repeated no-op controls refresh. No device FPS claim.
KM_CHROME=/path/to/chromium python3 tools/tests/hud_refresh_dom.py baseline.html index.html
Does not modify saves, game rules, CSS or persistent state outside ephemeral QA contexts."""
from pathlib import Path
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from playwright.sync_api import sync_playwright
import json,os,sys,threading
root=Path(__file__).resolve().parents[2]
class Handler(SimpleHTTPRequestHandler):
    def log_message(self,*_): pass
    def copyfile(self,*a):
        try: super().copyfile(*a)
        except (ConnectionError,BrokenPipeError): pass

probe=r"""(() => {
  const out=Object.create(null), sel='#s0,#s1,#s2,#s3,#s4,#sR .k,#sT .k,#f0 .k,#f1 .k,#f2 .k,#f3 .k,#bInv .k,#bSk .k,#bPas .k,#pIco';
  const all=()=>[...document.querySelectorAll(sel)];
  const summary=()=>all().map(e=>[e.id||e.parentElement.id,(e.getAttribute('class')||'').split(' ').sort().join(' '),e.getAttribute('style'),e.textContent,e.innerHTML]);
  function count(action){
    const observer=new MutationObserver(()=>{});
    const targets=all();targets.forEach(e=>observer.observe(e,{subtree:true,childList:true,attributes:true,characterData:true}));
    action();
    const hits=observer.takeRecords();observer.disconnect();
    const by={},targetsBy={};for(const h of hits){
      by[h.type]=(by[h.type]||0)+1;const e=h.target.nodeType===1?h.target:h.target.parentElement;
      const p=e?.closest?.('[id]');const n=p?.id||'?';targetsBy[n]=(targetsBy[n]||0)+1;
    }
    return {n:hits.length,by,targetsBy};
  }
  const hudFrame=()=>{hud(1/60);hud(1/60);};
  P.lvl=2;refreshSkillBtns();hudFrame();
  const sk=P.load[1];if(!sk)throw Error('no second slot');
  const cd=document.querySelector('#s1 .cd'),text=document.querySelector('#s1 .ct');
  P.cds[sk]=1;P.cdMax[sk]=2;hudFrame();
  if(!text.textContent||!cd.style.background)throw Error('cooled skill not drawn');
  const initial=summary();
  out.spam=count(()=>{for(let i=0;i<120;i++)refreshSkillBtns();});
  out.nodeReuse=cd===document.querySelector('#s1 .cd')&&text===document.querySelector('#s1 .ct');
  out.cdDuringRefresh=document.querySelector('#s1 .ct').textContent;
  hudFrame();
  out.initial=initial;out.final=summary();
  out.game={mode:MODE,zone:Z.kind,skill:sk,cooldown:P.cds[sk]};
  out.reflow=count(()=>{for(let i=0;i<12;i++)hudLayout();});hudFrame();
  out.pad=count(()=>setPadGlyphs(true));hudFrame();
  out.padGlyph=[document.querySelector('#s0 .k').textContent,document.querySelector('#f0 .k').textContent];if(out.padGlyph.join()!=='✕,L1')throw Error('pad labels');
  out.padState=summary();
  out.padRepeated=count(()=>{for(let i=0;i<5;i++)refreshSkillBtns();});
  const before=document.querySelector('#s1 .ic'),op=P.load[2];
  if(!op)throw Error('no third slot');
  P.load[1]=op;P.load[2]=sk;
  out.switch=count(()=>refreshSkillBtns());hudFrame();
  out.swap={htmlChanged:before!==document.querySelector('#s1 .ic'),load:P.load.slice()};
  if(!out.swap.htmlChanged||P.load[1]!==op)throw Error('slot change lost');
  out.swapped=summary();
  P.cds[op]=0;hudFrame();
  const a=$('#s1');a.replaceWith(a.cloneNode(true));refreshSkillBtns();hudFrame();
  out.remounted=summary();
  return out;
})()"""
assert len(sys.argv)==3
with ThreadingHTTPServer(('127.0.0.1',0),partial(Handler,directory=root)) as server,sync_playwright() as pw:
    threading.Thread(target=server.serve_forever,daemon=True).start()
    origin=f'http://127.0.0.1:{server.server_port}/'
    all_results={}
    for label,file in zip(('baseline','candidate'),sys.argv[1:]):
        html=(root/file).read_text()
        i=html.rfind('})();')
        html=html[:i]+'window.__hudQA=s=>eval(s);'+html[i:]
        browser=pw.chromium.launch(executable_path=os.environ.get('KM_CHROME') or None,args=['--no-sandbox','--disable-crashpad','--disable-crash-reporter','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
        ctx=browser.new_context(viewport={'width':851,'height':393},has_touch=True,is_mobile=True,service_workers='block')
        ctx.route_web_socket('**/*',lambda s:None)
        ctx.route('**/*',lambda r:r.continue_() if r.request.url.startswith(origin) and ('/assets/' not in r.request.url or '/assets/hero/' in r.request.url and '.glb' in r.request.url or '/assets/hareket/' in r.request.url) else r.abort())
        page=ctx.new_page(); errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
        page.route(origin+'?lang=tr',lambda r:r.fulfill(body=html,content_type='text/html; charset=utf-8'))
        page.add_init_script("""const raf=requestAnimationFrame.bind(window);requestAnimationFrame=cb=>cb.name==='loop'?0:raf(cb);let n=7;Math.random=()=>((n=Math.imul(1664525,n)+1013904223>>>0)/4294967296);
        localStorage.setItem('km2set',JSON.stringify({q:'mid',sound:false}));localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km_exp77','3');Element.prototype.requestFullscreen=()=>Promise.reject('test');""")
        page.goto(origin+'?lang=tr',wait_until='domcontentloaded',timeout=45000)
        ev=lambda s:page.evaluate('s=>__hudQA(s)',s)
        ev('renderer.compile=()=>{};SET.k21cin=false;true')
        page.locator('#bNew').click();page.locator('#cName').fill('HUD QA')
        card=page.locator('#clsCards [data-cls="sovalye"]')
        page.wait_for_function("""()=>typeof document.querySelector('#clsCards [data-cls="sovalye"]')?.onclick==='function'""")
        if not ev("SELCLS==='sovalye'"):card.evaluate('el=>el.click()')
        page.locator('#cGo').click()
        try:page.locator('#shipIntro176 .shipSkip176').click(timeout=4000)
        except Exception:assert ev("MODE==='play'&&!SHIP176.active")
        page.wait_for_function("""()=>__hudQA("P.cls==='sovalye'&&MODE==='play'")""",timeout=45000)
        data=ev(probe)
        assert not errors,errors
        assert data['initial']==data['final'],label
        all_results[label]=data
        print(label,json.dumps({k:data[k] for k in ('spam','reflow','pad','padRepeated','switch','nodeReuse','cdDuringRefresh','game')},ensure_ascii=False),flush=True)
        browser.close()
    a,b=all_results.values()
    for k in ('initial','final','padGlyph','padState','swap','swapped','remounted','game'):
        assert a[k]==b[k],k
    assert a['spam']['n']>0 and b['spam']['n']==0 and b['padRepeated']['n']==0 and b['nodeReuse']
    assert b['cdDuringRefresh'] and b['pad']['n']>0 and b['switch']['n']>0
    print('A/B final render content and controls identical; cooldown retained; only changed actions modify DOM.')
