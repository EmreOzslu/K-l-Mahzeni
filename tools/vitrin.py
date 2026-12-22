#!/usr/bin/env python3
"""Kahraman GLB önizleme: karakter yaratma ekranında sınıfın kahramanını verilen GLB ile değiştirip önce/sonra çeker (kod değiştirmez).
  python3 tools/vitrin.py sovalye=assets/hero/sovalye.glb [cadi=...] [--klip Idle] [--boy 1.8] [--cikti qa_out/vitrin]
Çıktı: <cikti>/once_<sinif>.png, sonra_<sinif>.png, yuz_<sinif>.png (yakın), karsilastirma.png (yan yana). 960x540, dpr 2."""
import asyncio, base64, functools, http.server, os, socketserver, sys, threading
from playwright.async_api import async_playwright
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
INJ = r"""{
 const L=new THREE.GLTFLoader();if(window.MeshoptDecoder)L.setMeshoptDecoder(MeshoptDecoder);const cache={};let cur=null,mixer=null,lt=performance.now();
 const b64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)).buffer;
 const isIn=o=>{while(o){if(o===cur)return true;o=o.parent;}return false;};
 function hide(){if(!P||!P.rig||!cur)return;P.rig.root.traverse(o=>{if(isIn(o))return;if(o.isMesh||o.isSkinnedMesh||o.isLine||o.isPoints||o.isSprite)o.visible=false;});}
 function att(){const c=SELCLS,d=window.VTD&&window.VTD[c];cur=null;if(!d||!P||!P.rig)return;
  const go=g=>{const s=g.scene;cur=s;s.traverse(o=>{if(o.isMesh){o.castShadow=true;o.frustumCulled=false;}});
   s.updateMatrixWorld(true);const bb=new THREE.Box3().setFromObject(s),h=bb.max.y-bb.min.y;if(h>0)s.scale.setScalar(window.VTB/h);
   P.rig.yaw.add(s);mixer=new THREE.AnimationMixer(s);const cl=g.animations.find(a=>a.name===window.VTK)||g.animations.find(a=>/idle/i.test(a.name))||g.animations[0];if(cl)mixer.clipAction(cl).play();hide();};
  if(cache[c])go(cache[c]);else L.parse(b64(d),'',g=>{cache[c]=g;if(SELCLS===c)go(g);},e=>console.error('glb',e));}
 const _pc=previewChar;previewChar=function(){const r=_pc.apply(this,arguments);try{att();}catch(e){console.error(e)}return r;};
 const _r=renderer.render;renderer.render=function(sc,cam){try{if(MODE==='create'&&cur){const n=performance.now();mixer&&mixer.update(Math.min(.05,(n-lt)/1000));lt=n;hide();}}catch(e){}return _r.apply(this,arguments);};
 att();}"""
CLOSE = """(()=>{const v=new THREE.Vector3();P.rig.head.getWorldPosition(v);window.__hv=v;if(!camera.__p){camera.__p=1;const u=camera.updateMatrixWorld;camera.updateMatrixWorld=function(){if(MODE==='create'&&window.__hv){const v=window.__hv;this.clearViewOffset();this.position.set(v.x+.5,v.y+.0,v.z+1.5);this.lookAt(v.x,v.y-.15,v.z);}return u.apply(this,arguments)}};return 1})()"""
CLEAN = "(()=>{document.querySelectorAll('#kmnew,#s1intro,#dly5,.modal,#w4intro,#atl7,.xdoor').forEach(x=>x.remove());try{modalClose()}catch(e){};return 1})()"
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
async def tur(p, url, D, a, etiket):
    b = await p.chromium.launch(args=['--use-gl=swiftshader', '--enable-unsafe-swiftshader'])
    pg = await (await b.new_context(viewport={'width': 960, 'height': 540}, device_scale_factor=2)).new_page()
    pg.on('pageerror', lambda e: print('HATA', str(e)[:200]))
    await pg.add_init_script("localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');")
    await pg.goto(url); await pg.wait_for_timeout(4000)
    ev = lambda c: pg.evaluate('c=>window.__ev(c)', c)
    await ev(CLEAN); await pg.evaluate("()=>document.querySelector('#bNew').click()"); await pg.wait_for_timeout(1500)
    if etiket == 'sonra':
        await pg.add_script_tag(path=os.path.join(ROOT, 'vendor/three-r147/examples/js/loaders/GLTFLoader.js'))
        await pg.evaluate('d=>{window.VTD=d.d;window.VTK=d.k;window.VTB=d.b}', {'d': D, 'k': a.klip, 'b': a.boy})
        await ev(INJ)
    for c in D:
        await pg.evaluate(f"()=>document.querySelector('#clsCards [data-cls=\"{c}\"]').click()"); await pg.wait_for_timeout(a.bekle); await ev(CLEAN)
        await pg.screenshot(path=os.path.join(a.cikti, f'{etiket}_{c}.png'))
        if etiket == 'sonra':
            await ev(CLOSE); await pg.wait_for_timeout(1200)
            await pg.screenshot(path=os.path.join(a.cikti, f'yuz_{c}.png'), clip={'x': 280, 'y': 30, 'width': 400, 'height': 460})
            await ev("(()=>{window.__hv=null;return 1})()")
    await b.close()
async def main():
    import argparse
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('glb', nargs='+'); ap.add_argument('--klip', default=''); ap.add_argument('--boy', type=float, default=1.8)
    ap.add_argument('--cikti', default=os.path.join(ROOT, 'qa_out', 'vitrin')); ap.add_argument('--bekle', type=int, default=3500)
    a = ap.parse_args(); os.makedirs(a.cikti, exist_ok=True)
    D = {}
    for s in a.glb:
        k, v = s.split('=', 1); D[k] = base64.b64encode(open(v, 'rb').read()).decode()
    srv = socketserver.TCPServer(('127.0.0.1', 0), functools.partial(Q, directory=ROOT)); threading.Thread(target=srv.serve_forever, daemon=True).start()
    url = f'http://127.0.0.1:{srv.server_address[1]}/index.html'
    async with async_playwright() as p:
        await tur(p, url, D, a, 'once'); await tur(p, url, D, a, 'sonra')
    from PIL import Image
    n = len(D); W = Image.new('RGB', (n * 480 * 3, 840), (14, 14, 16))
    for i, c in enumerate(D):
        x = i * 1440
        W.paste(Image.open(os.path.join(a.cikti, f'once_{c}.png')).crop((700, 120, 1180, 960)), (x, 0))
        W.paste(Image.open(os.path.join(a.cikti, f'sonra_{c}.png')).crop((700, 120, 1180, 960)), (x + 480, 0))
        W.paste(Image.open(os.path.join(a.cikti, f'yuz_{c}.png')).resize((480, 552)).crop((0, 0, 480, 552)), (x + 960, 144))
    W.save(os.path.join(a.cikti, 'karsilastirma.png')); print('karşılaştırma:', os.path.relpath(os.path.join(a.cikti, 'karsilastirma.png'), ROOT))
if __name__ == '__main__': asyncio.run(main())
