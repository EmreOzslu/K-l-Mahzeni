#!/usr/bin/env python3
"""Trusted-input local r147 late shader program/cache-key attribution, fresh A/A contexts."""
import argparse, collections, functools, hashlib, http.server, json, pathlib, statistics, threading, time
from playwright.sync_api import sync_playwright, TimeoutError as PWTimeout

INIT="""(() => {const m={tasks:[],events:[],raf:[],trusted:0};window.__phase=m;
let prev=performance.now();function r(t){if(!document.hidden&&m.raf.length<10000)m.raf.push([t,t-prev]);prev=t;requestAnimationFrame(r)}requestAnimationFrame(r);
addEventListener('click',e=>{if(e.isTrusted)m.trusted++},true);
for(const [type,key] of [['longtask','tasks'],['event','events']])try{new PerformanceObserver(l=>{for(const e of l.getEntries()){if(type==='event'&&!e.interactionId)continue;if(m[key].length<10000)m[key].push({name:e.name,t:e.startTime,d:e.duration,processing:e.processingEnd-e.processingStart,delay:e.processingStart-e.startTime})}}).observe({type,buffered:true,durationThreshold:40})}catch(_){}
})()"""
STATE="""(()=>{let E=x=>document.querySelector(x),v=e=>!!(e&&e.getClientRects().length&&getComputedStyle(e).visibility!=='hidden');
return {webdriver:navigator.webdriver,t:performance.now(),title:v(E('#startO')),create:v(E('#createO')),ship:v(E('#shipIntro176')),loading:v(E('#kmWellLoad297')),hud:v(E('#hud')),fps:E('#fps')?.textContent?.trim()||'',state:typeof window.__ev==='function'?window.__ev(`(()=>({mode:MODE,zone:Z?.kind||null,x:P?.x||null,z:P?.z||null,calls:typeof renderer!=='undefined'?renderer.info.render.calls:null,tri:typeof renderer!=='undefined'?renderer.info.render.triangles:null,programs:typeof renderer!=='undefined'?renderer.info.programs?.length:null,shaderDebug:typeof renderer!=='undefined'?renderer.debug.checkShaderErrors:null,prep:typeof AKICI754!=='undefined'?{on:AKICI754.S.on,asama:AKICI754.S.asama,derle:AKICI754.S.derle||null,toplam:AKICI754.S.toplam||null,pending:AKICI754.bekleyen(),pct:AKICI754.S.pct}:null,calibration:typeof __km1112==='function'?__km1112():null}))()`):null}})()"""
class Server(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a):pass
    def do_POST(self):self.send_error(405)
    def do_GET(self):
        from urllib.parse import urlsplit,unquote
        p=unquote(urlsplit(self.path).path).lstrip('/') or 'index.html'
        if '..' in pathlib.PurePosixPath(p).parts or not (p in {'index.html','sw.js','manifest.webmanifest','icon-192.png','icon-512.png'} or p.startswith(('assets/','vendor/','s1/'))):
            self.send_error(404);return
        if p=='index.html':
            self.send_response(200);self.send_header('Content-type','text/html');self.send_header('Content-Length',str(len(self.html)));self.end_headers();self.wfile.write(self.html)
        else:super().do_GET()
    def copyfile(self,*a):
        try:super().copyfile(*a)
        except (BrokenPipeError,ConnectionResetError):pass

def main():
    a=argparse.ArgumentParser();a.add_argument('root',type=pathlib.Path);a.add_argument('--html',type=pathlib.Path,required=True);a.add_argument('--chrome',required=True);a.add_argument('--out',type=pathlib.Path,required=True);a.add_argument('--runs',type=int,default=2);a.add_argument('--production-like',action='store_true',help='Local-only simulate navigator.webdriver=false; enables actual shipped production paths');a.add_argument('--keep-window',type=int,default=12);a.add_argument('--budget',type=int,default=140);args=a.parse_args()
    args.out.mkdir(parents=True,exist_ok=True);Server.html=args.html.read_bytes();html_hash=hashlib.sha256(Server.html).hexdigest()
    with http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Server,directory=str(args.root.resolve()))) as srv,sync_playwright() as pw:
        threading.Thread(target=srv.serve_forever,daemon=True).start();url=f'http://127.0.0.1:{srv.server_port}/'
        for n in range(args.runs):
            # New process each time to minimize in-process warm cache; same exact HTML.
            b=pw.chromium.launch(executable_path=args.chrome,args=['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-background-networking','--disable-component-update','--proxy-server=http://127.0.0.1:9','--proxy-bypass-list=localhost;127.0.0.1'])
            c=b.new_context(viewport={'width':1000,'height':600},locale='tr-TR',device_scale_factor=1,service_workers='block');blocked=[];errs=[]
            def route(r):
                if r.request.url.startswith(url) and r.request.method in {'GET','HEAD'}:r.continue_()
                else:blocked.append(1);r.abort()
            c.route('**/*',route);c.route_web_socket('**/*',lambda _:blocked.append(1));p=c.new_page();p.add_init_script(("Object.defineProperty(Navigator.prototype,'webdriver',{get:()=>false,configurable:true});" if args.production_like else '')+INIT+';'+pathlib.Path(__file__).with_name('perf_native_gl.js').read_text()+';'+pathlib.Path(__file__).with_suffix('.js').read_text());p.on('pageerror',lambda _:errs.append('pageerror'));p.set_default_timeout(5000)

            start=time.monotonic();report={'run':n+1,'html_sha256':html_hash,'browser':b.version,'renderer_policy':'ANGLE SwiftShader software; 1000x600 DPR1','production_like':args.production_like,'phases':[],'actions':[]};phase='navigation'
            def mark(next_phase,st):
                nonlocal phase
                r={'name':phase,'end':st,'host_s':round(time.monotonic()-start,3)};report['phases'].append(r)
                print(n+1,phase,r['host_s'],flush=True)
                phase=next_phase
                p.evaluate("(phase)=>{window.__nativeGL.phase=phase||'post'}",phase)
            def click(sel):
                try:p.locator(sel).first.click(timeout=5000);report['actions'].append([round(time.monotonic()-start,3),sel,'success'])
                except PWTimeout:report['actions'].append([round(time.monotonic()-start,3),sel,'timeout'])
            ship_at=None;keep_at=None;st={}
            try:
                p.goto(url,wait_until='domcontentloaded',timeout=60000)
                while time.monotonic()-start<args.budget:
                    st=p.evaluate(STATE)
                    if phase=='navigation' and st['title']:
                        assert p.evaluate('()=>window.__lateProgram.install()');mark('title_to_create',st);click('#bNew')
                    elif phase=='title_to_create' and st['create']:
                        mark('create_to_intro',st);p.locator('#cName').fill('Local QA');click('#cGo')
                    elif phase=='create_to_intro' and st['ship']:
                        mark('intro_to_keep',st);ship_at=time.monotonic()
                    elif phase=='intro_to_keep':
                        if st['ship'] and ship_at is not None and time.monotonic()-ship_at>=5:click('#shipIntro176 .shipSkip176');ship_at=None
                        if st.get('state') and st['state']['mode']=='play' and st['state']['zone']=='town' and not st['loading'] and not st['ship']:
                            mark('steady_keep',st);keep_at=time.monotonic()
                    elif phase=='steady_keep' and time.monotonic()-keep_at>=args.keep_window:break
                    p.wait_for_timeout(500)
            except Exception as e:report['exception']=type(e).__name__+':'+str(e)[:150]
            finally:
                try:
                    if phase:mark(None,st)
                    report['observer']=p.evaluate('()=>window.__phase');report['graphics']=p.evaluate("()=>typeof __ev==='function'?__ev(\"(()=>{const g=renderer.getContext(),d=g.getExtension('WEBGL_debug_renderer_info');return {renderer:d?g.getParameter(d.UNMASKED_RENDERER_WEBGL):null,parallelShader:!!g.getExtension('KHR_parallel_shader_compile')}})()\"):null");report['gl_final_error']=p.evaluate("()=>__ev('renderer.getContext().getError()')");report['native']=p.evaluate('()=>window.__nativeGL');report['late']=p.evaluate('()=>({programs:window.__lateProgram.programs,queries:window.__lateProgram.queries,installed:window.__lateProgram.installed})')
                except Exception as e:report['final_exception']=type(e).__name__
                report.update(blocked=len(blocked),errors=len(errs),host_s=round(time.monotonic()-start,3));(args.out/f'run{n+1}-summary.json').write_text(json.dumps(report,indent=2));b.close()
if __name__=='__main__':main()
