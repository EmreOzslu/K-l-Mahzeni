import functools,http.server,threading,glob
from playwright.sync_api import sync_playwright
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory='.'));threading.Thread(target=srv.serve_forever,daemon=True).start()
F=sorted(glob.glob('assets/muzik/*.mp3')+glob.glob('assets/vo/*738*.mp3'))
with sync_playwright() as p:
    b=p.webkit.launch();pg=b.new_page();pg.goto(f'http://127.0.0.1:{srv.server_port}/icon-192.png')
    r=pg.evaluate("""async F=>{const c=new OfflineAudioContext(2,1,44100),o=[];for(const f of F){try{const b=await c.decodeAudioData(await (await fetch('/'+f)).arrayBuffer());o.push([f,+b.duration.toFixed(2)])}catch(e){o.push([f,String(e)])}}return o}""",F)
    for x in r: print('WK',*x)
