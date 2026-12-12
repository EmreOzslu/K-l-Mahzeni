#!/usr/bin/env python3
"""Real-browser smoke test for stale/offline files and save-safe refresh."""
import argparse
import http.server
import json
from pathlib import Path
import threading

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
class Handler(http.server.BaseHTTPRequestHandler):
    payload = b'old art'
    removed = False
    def log_message(self, *_):
        pass

    def send(self, code, content, payload, extra=None):
        self.send_response(code)
        self.send_header('Content-Type', content)
        self.send_header('Cache-Control', 'max-age=600')
        self.send_header('Content-Length', str(len(payload)))
        for k, v in (extra or {}).items():
            self.send_header(k, v)
        self.end_headers()
        self.wfile.write(payload)

    def do_GET(self):
        path = self.path.split('?', 1)[0]
        if path in ('/km/', '/km/index.html'):
            self.send(200, 'text/html', b'<!doctype html><title>test shell</title>release shell')
        elif path == '/km/sw.js':
            self.send(200, 'application/javascript', (ROOT / 'sw.js').read_bytes())
        elif path == '/km/assets/portrait.webp' and not type(self).removed:
            self.send(200, 'image/webp', type(self).payload)
        elif path == '/km/assets/wrong.glb':
            self.send(200, 'text/html', b'<html>not a model</html>')
        elif path == '/km/assets/sea.mp3' and self.headers.get('Range') == 'bytes=1-3':
            self.send(206, 'audio/mpeg', b'123', {'Content-Range': 'bytes 1-3/6'})
        else:
            self.send(404, 'text/plain', b'not found')

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--chrome-config', type=Path)
    args = ap.parse_args()
    cfg = json.loads(args.chrome_config.read_text()) if args.chrome_config else {}
    launch = {'args': cfg.get('args', [])}
    if cfg.get('path'):
        launch['executable_path'] = cfg['path']
    with http.server.ThreadingHTTPServer(('127.0.0.1', 0), Handler) as server:
        threading.Thread(target=server.serve_forever, daemon=True).start()
        url = f'http://127.0.0.1:{server.server_address[1]}/km/'
        with sync_playwright() as w:
            browser = w.chromium.launch(**launch)
            context = browser.new_context(service_workers='allow')
            page = context.new_page()
            page.goto(url)
            page.evaluate("""async()=>{await caches.open('km-v3');await caches.open('unrelated-app');
                localStorage.setItem('km-test-save','untouched'); localStorage.setItem('km-test-settings','untouched');
                await navigator.serviceWorker.register('sw.js',{updateViaCache:'none'});await navigator.serviceWorker.ready;}""")
            page.wait_for_function('!!navigator.serviceWorker.controller')
            assert page.evaluate("caches.keys()").count('unrelated-app') == 1
            assert 'km-v3' not in page.evaluate("caches.keys()")
            def get(file):
                return page.evaluate("""(f)=>fetch(f).then(async r=>[r.status,await r.text()])""", file)
            assert get('assets/portrait.webp') == [200, 'old art']
            Handler.payload = b'new art at same URL'
            page.reload()
            assert get('assets/portrait.webp') == [200, 'new art at same URL']
            assert get('assets/wrong.glb')[0] == 502
            assert page.evaluate("""()=>fetch('assets/sea.mp3',{headers:{Range:'bytes=1-3'}})
                 .then(async r=>[r.status,r.headers.get('content-range'),await r.text()])""") == [206, 'bytes 1-3/6', '123']
            context.set_offline(True)
            assert get('assets/portrait.webp') == [200, 'new art at same URL']
            assert get('assets/missing.glb')[0] == 503
            page.reload()
            assert page.title() == 'test shell'
            context.set_offline(False)
            Handler.removed = True
            page.reload()
            assert get('assets/portrait.webp')[0] == 404
            context.set_offline(True)
            assert get('assets/portrait.webp')[0] == 503
            context.set_offline(False)
            assert page.evaluate("""()=>new Promise(ok=>{let c=new MessageChannel();
                c.port1.onmessage=e=>ok(e.data);navigator.serviceWorker.controller.postMessage({type:'KM_REFRESH_WEB'},[c.port2]);})""")
            assert page.evaluate("caches.keys()") == ['unrelated-app']
            assert page.evaluate("[localStorage.getItem('km-test-save'),localStorage.getItem('km-test-settings')]") == ['untouched','untouched']
            browser.close()
    print('PASS: revalidation, offline shell/assets, no HTML for failed models, Range/206, safe refresh')

if __name__ == '__main__':
    main()
