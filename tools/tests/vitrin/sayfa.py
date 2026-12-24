#!/usr/bin/env python3
"""README önizlemesi: GitHub'ın kendi markdown API'siyle HTML'e çevirir, github-markdown-css ile masaüstü/telefon, açık/koyu çeker; harita SVG'sini de resme çevirir.
Kullanım: sayfa.py sayfa REPO_KOKU cikti | sayfa.py harita REPO_KOKU cikti"""
import base64,functools,http.server,io,json,os,re,sys,threading,urllib.request
from playwright.sync_api import sync_playwright
from PIL import Image
IS,KOK,OUT=sys.argv[1:4];KOK=os.path.abspath(KOK);os.makedirs(OUT,exist_ok=True)
def log(f):
    v=base64.b64encode(open(f,'rb').read()).decode();n=os.path.basename(f)
    for k in range(0,len(v),6000): print(f'@@{n}@@{v[k:k+6000]}',flush=True)
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=KOK));threading.Thread(target=srv.serve_forever,daemon=True).start();U=f'http://127.0.0.1:{srv.server_port}/'
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=os.getenv('KM_CHROME') or None)
    if IS=='harita':
        s=open(KOK+'/docs/wiki/index.html').read();i=s.find('id="harita"');k=s.find('<svg',i);j=s.find('</svg>',i)
        fonts=''.join(re.findall(r'@font-face\{[^}]+\}',s))
        pg=b.new_page(viewport={'width':2400,'height':2000});pg.set_content(f'<style>{fonts}body{{margin:0}}.hl{{fill:none!important;stroke:none!important}}.kk circle{{fill:none;stroke:#E8551C;stroke-width:7;filter:drop-shadow(0 0 8px #ff7a1e)}}.kk .kk2{{stroke-width:3;stroke-opacity:.6;transform-origin:521px 975px;transform:scale(1.45)}}</style>'+s[k:j+6],wait_until='load');pg.wait_for_timeout(2500);pg.screenshot(path=OUT+'/harita.png')
        Image.open(OUT+'/harita.png').convert('RGB').save(OUT+'/harita.jpg',quality=90);log(OUT+'/harita.jpg')
    else:
        css=urllib.request.urlopen('https://cdn.jsdelivr.net/npm/github-markdown-css@5/github-markdown.css').read().decode()
        for dosya,dil in (('README.md','en'),('README.tr.md','tr')):
            t=open(f'{KOK}/{dosya}').read()
            q=urllib.request.Request('https://api.github.com/markdown',data=json.dumps({'text':t,'mode':'gfm','context':'EmreOzslu/K-l-Mahzeni'}).encode(),headers={'Authorization':'Bearer '+os.environ['GH_TOKEN'],'Accept':'application/vnd.github+json'})
            h=urllib.request.urlopen(q).read().decode()
            open(f'{KOK}/_on_{dil}.html','w').write(f'<!doctype html><meta charset=utf-8><meta name=viewport content="width=device-width"><meta name="color-scheme" content="light dark"><style>{css} body{{margin:0;background:var(--bgColor-default,var(--color-canvas-default))}} .markdown-body{{box-sizing:border-box;max-width:894px;margin:0 auto;padding:32px}} @media(max-width:767px){{.markdown-body{{padding:16px}}}}</style><article class="markdown-body">{h}</article>')
            for ad,w,dsf,mob,tema in (('masa',1000,1,0,'dark'),('masaacik',1000,1,0,'light'),('tel',390,2,1,'dark')):
                if dil=='en' and ad=='masaacik': pass
                c=b.new_context(viewport={'width':w,'height':900},device_scale_factor=dsf,is_mobile=bool(mob),color_scheme=tema);pg=c.new_page();kot=[]
                pg.on('response',lambda r:kot.append(r.url) if r.status>=400 else None)
                pg.goto(f'{U}_on_{dil}.html');pg.wait_for_timeout(2500)
                bk=pg.evaluate("[...document.images].filter(i=>!i.complete||!i.naturalWidth).map(i=>i.getAttribute('src'))");print(dil,ad,'yükseklik',pg.evaluate('document.documentElement.scrollHeight'),'taşma',pg.evaluate('document.documentElement.scrollWidth-innerWidth'),'kırık resim',bk,'404',kot[:9],flush=True)
                f=f'{OUT}/{dil}_{ad}.png';pg.screenshot(path=f,full_page=True);Image.open(f).convert('RGB').save(f[:-3]+'jpg',quality=82);log(f[:-3]+'jpg');c.close()
    b.close()
