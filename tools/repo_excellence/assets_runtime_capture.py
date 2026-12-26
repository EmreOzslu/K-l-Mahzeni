#!/usr/bin/env python3
"""Capture actual local asset HTTP requests for the two playable classes; no account or live writes."""
import argparse, asyncio, collections, functools, hashlib, http.server, json, mimetypes
from pathlib import Path
import os, subprocess, sys, threading
from urllib.parse import unquote, urlsplit

def asset_path(url,origin):
    u=urlsplit(url)
    if f'{u.scheme}://{u.netloc}'!=origin:return None
    p=unquote(u.path).lstrip('/')
    if not p.startswith('assets/') or any(x in ('','..','.') for x in p.split('/')):return None
    return p
class Handler(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*args):pass
    def do_POST(self):self.send_error(405)
    def do_PUT(self):self.send_error(405)
    def do_DELETE(self):self.send_error(405)
    def send_head(self):
        # Only the actual game entry point and its runtime assets; no server source or credential paths.
        p=unquote(urlsplit(self.path).path)
        if p in ('/','/index.html','/manifest.webmanifest','/sw.js','/icon-192.png','/icon-512.png'):
            pass
        elif not p.startswith('/assets/') or any(x in ('','..','.') for x in p.split('/')[1:]):
            self.send_error(404);return None
        base=Path(self.directory).resolve();target=Path(self.translate_path(self.path)).resolve()
        if not target.is_relative_to(base) or not target.is_file():
            self.send_error(404);return None
        return super().send_head()

async def run(root,classes,chrome):
    # Browser dependency needed only for a real run; URL/path fixture tests stay stdlib-only.
    from playwright.async_api import async_playwright
    root=root.resolve()
    sys.path.insert(0,str(root/'tools'));from lib import oyun
    server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Handler,directory=root))
    thread=threading.Thread(target=server.serve_forever,daemon=True);thread.start()
    origin=f'http://127.0.0.1:{server.server_address[1]}'
    rows=[];errors=[];failed=[];external=0
    try:
        async with async_playwright() as p:
            async with await p.chromium.launch(executable_path=chrome,args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']) as b:
                for cls in classes:
                    phase={'name':'menu-setup'}; seen=[];page_errors=[];blocked=[0]
                    async with await b.new_context(viewport={'width':1024,'height':768},service_workers='block') as c:
                        async def route(r):
                            if urlsplit(r.request.url).netloc!=urlsplit(origin).netloc or not r.request.url.startswith(origin+'/'):
                                blocked[0]+=1;await r.abort()
                            else:await r.continue_()
                        await c.route('**/*',route)
                        await c.route_web_socket('**/*',lambda ws:ws.close())
                        page=await c.new_page()
                        pending={}
                        def request(req):
                            name=asset_path(req.url,origin)
                            if name is not None:pending[id(req)]=(name,phase['name'])
                        def response(resp):
                            name=asset_path(resp.url,origin)
                            if name is not None:
                                _,at=pending.pop(id(resp.request),(name,phase['name']))
                                seen.append({'path':name,'phase':at,'status':resp.status})
                        page.on('request',request);page.on('response',response)
                        page.on('pageerror',lambda e:page_errors.append(str(e)[:180]))
                        page.on('requestfailed',lambda r:failed.append({'class':cls,'path':asset_path(r.url,origin)}) if asset_path(r.url,origin) else None)
                        await page.add_init_script("localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa')")
                        try:
                            # Existing QA helper enters class/town without tutorial/ship scenes; graphics suppressed, loading paths live.
                            e=await oyun.gir(page,origin+'/index.html',sinif=cls,ad='Asset Evidence',ciz=False)
                            phase['name']='town';await oyun.durul(page,350,3000)
                            phase['name']='floor1';await oyun.kat(page,1,104);await oyun.durul(page,350,3000)
                            phase['name']='floor2';await oyun.kat(page,2,204);await oyun.durul(page,350,3000)
                            outcome='passed'
                        except Exception as exc:
                            outcome='failed';page_errors.append(type(exc).__name__+': '+str(exc)[:160])
                        # Drain only pending asset requests; cap the wait for offline determinism.
                        for _ in range(30):
                            if not pending:break
                            await page.wait_for_timeout(100)
                        rows.extend({'class':cls,**row} for row in seen)
                        errors.extend({'class':cls,'error':x} for x in page_errors)
                        external+=blocked[0]
                        print(json.dumps({'class':cls,'outcome':outcome,'responses':len(seen),'page_errors':len(page_errors)}),flush=True)
                        if outcome!='passed':errors.append({'class':cls,'error':'scenario not complete'})
    finally:
        server.shutdown();server.server_close();thread.join(timeout=5)
    good={x['path'] for x in rows if 200<=x['status']<300}
    return {'schema':1,'release':subprocess.check_output(['git','-C',str(root),'rev-parse','HEAD'],text=True).strip(),
            'scenarios':{'classes':classes,'floors':[1,2],'seed':[104,204],'render':'disabled','tutorial':'skipped','external_network':'blocked'},
            'observed_paths':sorted(good),'responses':rows,'failed_requests':failed,'page_errors':errors,'external_requests_blocked':external,
            'summary':{'responses':len(rows),'unique_success':len(good),'asset_http_error_responses':sum(x['status']>=400 for x in rows),
                       'failed_requests':len(failed),'page_errors':len(errors),'external_requests_blocked':external}}
def main():
    p=argparse.ArgumentParser(description=__doc__);p.add_argument('--root',type=Path,default=Path(__file__).resolve().parents[2])
    p.add_argument('--chrome',default=os.getenv('KM_CHROME') or '/usr/bin/chromium');p.add_argument('--class',dest='classes',action='append',choices=['sovalye','cadi'])
    p.add_argument('--json',type=Path,required=True);a=p.parse_args()
    d=asyncio.run(run(a.root,a.classes or ['sovalye','cadi'],a.chrome))
    a.json.write_text(json.dumps(d,ensure_ascii=False,sort_keys=True,indent=2)+'\n')
    print(json.dumps(d['summary'],ensure_ascii=False,sort_keys=True))
    return int(bool(d['page_errors'] or d['summary']['asset_http_error_responses']))
if __name__=='__main__':raise SystemExit(main())
