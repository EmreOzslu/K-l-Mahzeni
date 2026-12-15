"""626 panel sondası: oyunun bütün panellerini telefon ve PC boyutlarında açar, ekran görüntüsü alır ve
taşma, üst üste binme, ekran dışı düğme, kesilen yazı, küçük dokunma alanı ve düğme kalabalığını ölçer.

Kullanım: python3 tools/tests/panel626.py [index.html] [çıktı-klasörü] [görünüm,…]
Varsayılan: index.html → qa_out/panel626. KM_CHROMIUM/KM_CHROME tarayıcı yolu. Yalnız ölçer, oyunu değiştirmez.
Çıktı: <görünüm>/<NN>_<ekran>.png, rapor.json, rapor.txt. Çıkış kodu: her zaman 0 (bilgi sondası)."""
import os, sys, json, re, base64
from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT = Path(__file__).resolve().parents[2]
SRC = Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT / 'index.html'
OUT = Path(sys.argv[2]) if len(sys.argv) > 2 else ROOT / 'qa_out' / 'panel626'
ONLY = set(sys.argv[3].split(',')) if len(sys.argv) > 3 and sys.argv[3] else set()
html = SRC.read_text()
end = html.rfind('})();'); html = html[:end] + "window.qa626=s=>eval(s);" + html[end:]
URL = 'http://127.0.0.1:37626/?lang=tr'
opt = {'args': ['--no-sandbox', '--no-zygote', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader']}
for k in ('KM_CHROMIUM', 'KM_CHROME'):
    if os.getenv(k): opt['executable_path'] = os.environ[k]
UAA = 'Mozilla/5.0 (Linux; Android 14; Pixel 7) AppleWebKit/537.36 Chrome/130.0.0.0 Mobile Safari/537.36'
UAI = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1'
UAD = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/130.0.0.0 Safari/537.36'
UAP = 'Mozilla/5.0 (iPad; CPU OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1'
# Telefonlar yalnız yatay oynanır (87_portrait dikeyde döndürme bildirimi gösterir).
VIEWS = [('iphone-yatay', 844, 390, UAI), ('iphone-se', 667, 375, UAI), ('kucuk-android', 740, 360, UAA),
         ('ipad', 1180, 820, UAP), ('masaustu', 1366, 768, UAD)]
# Ölçüm: panel kökü içinde görünür etkileşimli öğeler ve yazılar.
PROBE = r"""(sel)=>{const W=innerWidth,H=innerHeight,root=document.querySelector(sel);if(!root)return {yok:1};
const vis=e=>{for(let p=e;p&&p!==document.documentElement;p=p.parentElement){const s=getComputedStyle(p);if(s.display==='none'||s.visibility==='hidden'||+s.opacity<0.05)return false;if(p.hidden)return false}return true};
const nm=e=>((e.id?'#'+e.id:'')+(typeof e.className==='string'&&e.className.trim()?'.'+e.className.trim().split(/\s+/).slice(0,2).join('.'):'')||e.tagName.toLowerCase())+(e.textContent?' "'+e.textContent.trim().replace(/\s+/g,' ').slice(0,22)+'"':'');
const clipBox=e=>{let L=-1e9,T=-1e9,R=1e9,B=1e9;for(let p=e.parentElement;p&&p!==document.body;p=p.parentElement){const s=getComputedStyle(p);
 if(/hidden|clip|auto|scroll/.test(s.overflowX+s.overflowY)){const r=p.getBoundingClientRect();const scr=/auto|scroll/.test(s.overflowY)&&p.scrollHeight>p.clientHeight+2;
  L=Math.max(L,r.left);R=Math.min(R,r.right);if(!scr){T=Math.max(T,r.top);B=Math.min(B,r.bottom)}}}
 return {L:Math.max(L,0),T:Math.max(T,0),R:Math.min(R,W),B:Math.min(B,H)}};
const I=[...root.querySelectorAll('button,[role=button],a[href],input:not([type=hidden]),select,textarea,summary,[data-tab],[data-act]')].filter(e=>vis(e)&&e.getBoundingClientRect().width>2);
const uniq=I.filter(e=>!I.some(o=>o!==e&&o.contains(e)));
const off=[],small=[],over=[],cut=[];
for(const e of uniq){const r=e.getBoundingClientRect(),c=clipBox(e);
 if(r.right>c.R+2||r.left<c.L-2||(r.bottom>c.B+2&&r.top<c.B)||(r.top<c.T-2&&r.bottom>c.T))off.push(nm(e)+` [${r.left|0},${r.top|0},${r.width|0}x${r.height|0}]`);
 if(Math.min(r.width,r.height)<32&&e.tagName!=='INPUT')small.push(nm(e)+` ${r.width|0}x${r.height|0}`)}
for(let i=0;i<uniq.length;i++){const a=uniq[i].getBoundingClientRect();if(a.bottom<0||a.top>H)continue;
 for(let j=i+1;j<uniq.length;j++){const b=uniq[j].getBoundingClientRect();const ix=Math.min(a.right,b.right)-Math.max(a.left,b.left),iy=Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top);
  if(ix>4&&iy>4)over.push(nm(uniq[i])+' ⟂ '+nm(uniq[j]))}}
for(const e of root.querySelectorAll('*')){if(e.children.length>2||!vis(e))continue;const t=(e.textContent||'').trim();if(!t)continue;const s=getComputedStyle(e);
 if(e.scrollWidth>e.clientWidth+2&&e.clientWidth>0&&s.display!=='inline')cut.push(nm(e)+(s.textOverflow==='ellipsis'?' …':'')+` ${e.clientWidth}/${e.scrollWidth}`)}
const pb=document.querySelector('#pBody'),pr=root.getBoundingClientRect();
const words=(root.innerText||'').split(/\s+/).filter(Boolean).length;
return {W,H,btn:uniq.length,words,panel:[pr.left|0,pr.top|0,pr.width|0,pr.height|0],panelOff:pr.right>W+1||pr.bottom>H+1||pr.left<-1||pr.top<-1,
 hscroll:pb?Math.max(0,pb.scrollWidth-pb.clientWidth):0,scrollH:pb?pb.scrollHeight:0,clientH:pb?pb.clientHeight:0,
 off:off.slice(0,25),nOff:off.length,small:small.slice(0,25),nSmall:small.length,over:over.slice(0,25),nOver:over.length,cut:cut.slice(0,25),nCut:cut.length}}"""
DOM = r"""()=>{const root=document.querySelector('#panel');if(!root)return [];const L=[];
const vis=e=>{const s=getComputedStyle(e);return s.display!=='none'&&s.visibility!=='hidden'&&!e.hidden};
const walk=(e,d)=>{if(L.length>160||!vis(e))return;const r=e.getBoundingClientRect();if(r.width*r.height<60&&d>1)return;const s=getComputedStyle(e);
 const c=typeof e.className==='string'&&e.className.trim()?'.'+e.className.trim().split(/\s+/).slice(0,3).join('.'):'';
 const ds=Object.keys(e.dataset||{}).slice(0,2).map(k=>'['+k+']').join('');
 const t=e.children.length?'':(e.textContent||'').trim().replace(/\s+/g,' ').slice(0,30);
 L.push(' '.repeat(d)+e.tagName.toLowerCase()+(e.id?'#'+e.id:'')+c+ds+` [${r.x|0},${r.y|0},${r.width|0}x${r.height|0}] ${s.display}/${s.position} fs${parseFloat(s.fontSize)|0}`+(t?' "'+t+'"':''));
 if(d<6)for(const k of e.children)walk(k,d+1)};walk(root,0);return L}"""
DUMPS = ('pas', 'x-yk42', 'menu-tum', 'npc-smith', 'inv', 'set', 'skills', 'x-codex', 'npc-wp')
HUDPROBE = r"""()=>{const W=innerWidth,H=innerHeight;const vis=e=>{for(let p=e;p&&p!==document.documentElement;p=p.parentElement){const s=getComputedStyle(p);if(s.display==='none'||s.visibility==='hidden'||+s.opacity<0.05)return false}return true};
const els=[...document.querySelectorAll('#hud button,#hud [role=button],body>button,body>div>button')].filter(e=>vis(e)&&e.getBoundingClientRect().width>6);
const over=[],off=[];for(let i=0;i<els.length;i++){const a=els[i].getBoundingClientRect();if(a.right>W+1||a.bottom>H+1||a.left<-1||a.top<-1)off.push(els[i].id||els[i].className);
 for(let j=i+1;j<els.length;j++){if(els[i].contains(els[j])||els[j].contains(els[i]))continue;const b=els[j].getBoundingClientRect();const ix=Math.min(a.right,b.right)-Math.max(a.left,b.left),iy=Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top);if(ix>4&&iy>4)over.push((els[i].id||els[i].className)+' ⟂ '+(els[j].id||els[j].className))}}
return {W,H,btn:els.length,over:over.slice(0,20),nOver:over.length,off:off.slice(0,20),nOff:off.length}}"""
BOOT = """for(const e of document.querySelectorAll(GSEL+',#startO,#slotO,#cmdO,#atl7'))if(e.id!=='panel')e.style.setProperty('display','none','important');
MODE='play';P=newPlayer('sovalye','QA');for(let i=0;i<14;i++){try{P.bag.push(makeGear(5,i%4))}catch(e){}}P.gold=4321;Z=TOWN;
document.querySelector('#hud').classList.remove('hide');try{hudLayout()}catch(e){};true"""

def screens(ev):
    """(ad, açma kodu) listesi; sekmeler ve alt sayfalar ayrı ekran."""
    s = [('hud', 'closePanel();true'), ('menu', 'closePanel();hubToggle26();true'),
         ('menu-tum', "closePanel();hubToggle26();document.querySelector('#pBody [data-home617=all]')?.click();true")]
    for k in ('inv', 'skills', 'pas', 'net', 'set'):
        s.append((k, f"closePanel();openPanel('{k}');true"))
    for n in ('smith', 'alch', 'wp', 'stash', 'tier', 'occ', 'device'):
        s.append(('npc-' + n, f"closePanel();openNpc('{n}');true"))
    try:
        xs = ev("Object.keys(XP).filter(k=>k!=='hub26').join(',')").split(',')
    except Exception:
        xs = []
    for k in xs:
        if k: s.append(('x-' + k, f"closePanel();openX('{k}');true"))
    return s

IMGV = set((os.getenv('IMG626') or 'iphone-yatay,iphone-se,masaustu').split(','))
# Artifact kotası dolduğunda da görüntü alınabilsin: seçili görünümlerde JPEG günlüğe base64 basılır.
def shot(p, view, path):
    p.screenshot(path=str(path))
    if view in IMGV:
        print('IMG626', view, path.stem, base64.b64encode(p.screenshot(type='jpeg', quality=55)).decode(), flush=True)

MIME = {'.woff2': 'font/woff2', '.woff': 'font/woff', '.ttf': 'font/ttf', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.css': 'text/css'}
def serve(r):
    # Yazı tipleri ve görseller depodan gelsin (gerçek görünüş); başka her istek kapalı.
    u = r.request.url
    if u == URL: return r.fulfill(body=html, content_type='text/html; charset=utf-8')
    if u.startswith('http://127.0.0.1:37626/'):
        f = (ROOT / u.split('?')[0][len('http://127.0.0.1:37626/'):]).resolve()
        if str(f).startswith(str(ROOT)) and f.is_file() and f.suffix in MIME:
            return r.fulfill(body=f.read_bytes(), content_type=MIME[f.suffix])
    return r.abort()

def fn(k): return re.sub(r'[^A-Za-z0-9_.-]', '_', k)

def run_view(b, name, wd, ht, ua, rep):
    phone = ua != UAD
    out = OUT / name; out.mkdir(parents=True, exist_ok=True)
    with b.new_context(viewport={'width': wd, 'height': ht}, has_touch=phone, is_mobile=phone, user_agent=ua, service_workers='block') as c:
        c.route('**/*', serve)
        c.route_web_socket('**/*', lambda _: None)
        p = c.new_page(); err = []; nav = []; p.on('pageerror', lambda e: err.append(str(e)[:200]) if 'localStorage' not in str(e) else None)
        p.on('crash', lambda *_: err.append('SAYFA ÇÖKTÜ'))
        p.on('framenavigated', lambda f: nav.append(f.url[:60]) if f == p.main_frame else None)
        p.add_init_script("localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km2set',JSON.stringify({q:'low',sound:false}));const raf=requestAnimationFrame.bind(window);window.requestAnimationFrame=cb=>cb.name==='loop'?0:raf(cb);")
        if 'Android' in ua: p.add_init_script('window.KMAndroid={setOrientation(){},vibrate(){},systemLocales(){return "tr-TR"}}')
        ev = lambda s: p.evaluate('s=>qa626(s)', s)
        p.goto(URL, wait_until='domcontentloaded', timeout=90000); p.wait_for_function("typeof qa626==='function'", timeout=90000)
        p.wait_for_timeout(1500); shot(p, name, out / '00_baslangic.png')
        rep[name] = {'00_baslangic': {'start': p.evaluate(PROBE, 'body')}}
        ev(BOOT); p.wait_for_timeout(500)
        n = 1
        for sname, code in screens(ev):
            for deneme in range(2):
                try:
                    if not p.evaluate("typeof qa626==='function'"):
                        rep[name].setdefault('_yeniden', []).append(sname)
                        p.wait_for_function("typeof qa626==='function'", timeout=90000); ev(BOOT); p.wait_for_timeout(400)
                    ev(code); p.wait_for_timeout(450)
                    if sname == 'hud':
                        m = p.evaluate(HUDPROBE)
                    else:
                        if ev("document.querySelector('#panel')?.classList.contains('hide')"):
                            rep[name][f'{n:02d}_{sname}'] = {'acilmadi': 1}; n += 1; break
                        m = p.evaluate(PROBE, '#panel')
                    key = f'{n:02d}_{sname}'; shot(p, name, out / fn(key + '.png'))
                    tabs = [] if sname in ('hud',) else ev("JSON.stringify([...document.querySelectorAll('#pTabs [data-tab]')].filter(e=>e.offsetParent).map(e=>e.dataset.tab))")
                    tabs = json.loads(tabs) if tabs else []
                    m['tabs'] = tabs; rep[name][key] = m
                    if name in ('iphone-yatay', 'masaustu') and sname in DUMPS: print('DOM626', name, key, json.dumps(p.evaluate(DOM), ensure_ascii=False), flush=True)
                    # Uzun gövde: aşağı kaydırılmış hali
                    if m.get('scrollH', 0) > m.get('clientH', 0) * 1.4 and m.get('clientH', 0) > 0:
                        ev("const b=document.querySelector('#pBody');b.scrollTop=b.scrollHeight;true"); p.wait_for_timeout(150)
                        shot(p, name, out / fn(key + '_alt.png'))
                    # Ayarlar: her kategori
                    if sname == 'set':
                        cats = json.loads(ev("JSON.stringify([...document.querySelectorAll('#pBody [data-st]')].map(e=>e.dataset.st))") or '[]')
                        for ct in cats:
                            ev(f"document.querySelector('#pBody [data-st=\"{ct}\"]')?.click();document.querySelectorAll('#pBody details[data-section616]').forEach(d=>{{if(!d.hidden)d.open=true}});true"); p.wait_for_timeout(300)
                            k2 = f'{key}-{ct}'; rep[name][k2] = p.evaluate(PROBE, '#panel'); shot(p, name, out / fn(k2 + '.png'))
                            if name == 'iphone-yatay': print('DOM626', name, k2, json.dumps(p.evaluate(DOM), ensure_ascii=False), flush=True)
                            ev("document.querySelector('#pBody .ashSettingsNav>button')?.click();true"); p.wait_for_timeout(150)
                    # Sekmeler (ilk sekme zaten çekildi)
                    for t in tabs[1:]:
                        ev(f"document.querySelector('#pTabs [data-tab=\"{t}\"]')?.click();true"); p.wait_for_timeout(350)
                        k2 = f'{key}-{t}'; rep[name][k2] = p.evaluate(PROBE, '#panel'); shot(p, name, out / fn(k2 + '.png'))
                    n += 1; break
                except Exception as e:
                    tekrar = 'qa626' in str(e) or 'Target' in str(e) or 'context was destroyed' in str(e)
                    if not tekrar or deneme:
                        rep[name][f'{n:02d}_{sname}'] = {'hata': str(e)[:200]}; n += 1
                    if tekrar:
                        try:
                            p.wait_for_function("typeof qa626==='function'", timeout=30000)
                        except Exception:
                            p.goto(URL, wait_until='domcontentloaded', timeout=90000); p.wait_for_function("typeof qa626==='function'", timeout=90000)
                        ev(BOOT); p.wait_for_timeout(400)
                        if not deneme: continue
                    break
        rep[name]['_pageerror'] = err[:8]; rep[name]['_gezinme'] = len(nav); rep[name]['_gezinme_ilk'] = nav[:6]

def main():
    OUT.mkdir(parents=True, exist_ok=True); rep = {}
    with sync_playwright() as w, w.chromium.launch(**opt) as b:
        for name, wd, ht, ua in VIEWS:
            if ONLY and name not in ONLY: continue
            try: run_view(b, name, wd, ht, ua, rep)
            except Exception as e: rep[name] = {'_hata': str(e)[:300]}
            (OUT / 'rapor.json').write_text(json.dumps(rep, ensure_ascii=False, indent=1))
    lines = []
    for v, sc in rep.items():
        tot = {'btn': 0, 'nOff': 0, 'nOver': 0, 'nCut': 0, 'nSmall': 0}
        lines.append(f'## {v}')
        for k, m in sc.items():
            if not isinstance(m, dict) or k.startswith('_'): lines.append(f'{k}: {m}'); continue
            for t in tot: tot[t] += m.get(t, 0) or 0
            flag = ' '.join(f'{t}={m.get(t)}' for t in ('btn', 'words', 'nOff', 'nOver', 'nCut', 'nSmall', 'hscroll') if m.get(t))
            lines.append(f'{k}: {flag}' + (' PANEL-DISI' if m.get('panelOff') else '') + (f" {m}" if 'hata' in m or 'acilmadi' in m else ''))
            for t in ('off', 'over', 'cut'):
                for x in (m.get(t) or [])[:8]: lines.append(f'   {t}: {x}')
        lines.append(f'TOPLAM {v}: {tot}')
    (OUT / 'rapor.txt').write_text('\n'.join(lines)); print('\n'.join(lines))

if __name__ == '__main__':
    main()
