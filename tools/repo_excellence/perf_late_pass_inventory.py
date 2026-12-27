"""Read-only composer pass/material identity inventory on local title screen."""
import argparse,functools,http.server,json,pathlib,threading
from playwright.sync_api import sync_playwright
from perf_late_program import Server
a=argparse.ArgumentParser();a.add_argument('root',type=pathlib.Path);a.add_argument('--html',type=pathlib.Path,required=True);a.add_argument('--chrome',required=True);a.add_argument('--out',type=pathlib.Path,required=True);args=a.parse_args()
Server.html=args.html.read_bytes()
EXPR=r"""(()=>{const c=typeof composer!=='undefined'?composer:null;if(!c)return null;const all=[];
const scan=(p,label)=>{if(!p)return;const m=(v,k)=>{if(v?.isMaterial)all.push({id:v.id,type:v.type,field:k,version:v.version,transparent:v.transparent,name:v.name||''});};
for(const k of Object.keys(p)){const v=p[k];m(v,label+'.'+k);if(Array.isArray(v))for(let i=0;i<v.length;i++)m(v[i],label+'.'+k+'['+i+']');else if(v?.material)m(v.material,label+'.'+k+'.material');}};
for(let i=0;i<c.passes.length;i++)scan(c.passes[i],'composer.passes['+i+']:'+c.passes[i].constructor.name);scan(c.copyPass,'composer.copyPass');
return {passes:c.passes.map(p=>({type:p.constructor.name,enabled:p.enabled})),materials:all,shaderDebug:renderer.debug.checkShaderErrors};})()"""
with http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Server,directory=str(args.root.resolve()))) as srv,sync_playwright() as pw:
 threading.Thread(target=srv.serve_forever,daemon=True).start();url=f'http://127.0.0.1:{srv.server_port}/'
 b=pw.chromium.launch(executable_path=args.chrome,args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-background-networking','--proxy-server=http://127.0.0.1:9','--proxy-bypass-list=localhost;127.0.0.1'])
 c=b.new_context(viewport={'width':1000,'height':600},locale='tr-TR',device_scale_factor=1,service_workers='block');blocked=[];errs=[]
 c.route('**/*',lambda r:r.continue_() if r.request.url.startswith(url) and r.request.method in {'GET','HEAD'} else (blocked.append(1),r.abort()))
 c.route_web_socket('**/*',lambda _:blocked.append(1));p=c.new_page();p.add_init_script("Object.defineProperty(Navigator.prototype,'webdriver',{get:()=>false,configurable:true});")
 p.on('pageerror',lambda _:errs.append(1));p.goto(url,wait_until='domcontentloaded',timeout=60000);p.locator('#bNew').wait_for(state='visible',timeout=45000)
 q=p.evaluate('s=>window.__ev(s)',EXPR);q['blocked']=len(blocked);q['errors']=len(errs);q['webdriver']=p.evaluate('()=>navigator.webdriver');args.out.write_text(json.dumps(q,indent=2));print(json.dumps(q));b.close()
