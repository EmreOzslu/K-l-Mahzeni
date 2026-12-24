#!/usr/bin/env python3
"""Real game/r147 native texture lifecycle regression; no live account or writes.
Usage: KM_CHROMIUM=/path/chrome python3 tools/tests/p45_02_portrait_web.py BASE CANDIDATE
"""
import functools
import http.server
import json
import os
from pathlib import Path
import sys
import threading
from playwright.sync_api import sync_playwright

class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *_): pass
    def copyfile(self, *args):
        try: super().copyfile(*args)
        except (BrokenPipeError, ConnectionResetError): pass

START = """localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');
localStorage.setItem('km2set',JSON.stringify({q:'low',sound:false}));
const raf=requestAnimationFrame.bind(window);window.requestAnimationFrame=cb=>cb.name==='loop'?0:raf(cb);"""
PRE = """(()=>{const gl=renderer.getContext();let e;while((e=gl.getError())!==0){};
const a=YONTU760.malzeme(false), b=YONTU760.malzeme(true),tex=a.map;
window.__pt45={tex,a,b,gl};renderer.initTexture(tex);const gpu=renderer.properties.get(tex).__webglTexture;__pt45.gpu=gpu;
return {webgl2:renderer.capabilities.isWebGL2,dim:[tex.image.width,tex.image.height],same:a.map===b.map,live:gl.isTexture(gpu),err:gl.getError()};})()"""
POST = """(()=>{const {tex,a,b,gl,gpu}=__pt45;let e;const pending=[];while((e=gl.getError())!==0)pending.push(e);
renderer.initTexture(tex);const err=gl.getError(),next=renderer.properties.get(tex).__webglTexture;
const reference=new THREE.Texture(tex.image);reference.encoding=tex.encoding;reference.anisotropy=tex.anisotropy;reference.needsUpdate=true;
const s=new THREE.Scene(),cam=new THREE.OrthographicCamera(-1,1,1,-1,.1,4);cam.position.z=1;
const geom=new THREE.PlaneGeometry(2,2),m=new THREE.MeshBasicMaterial({map:tex,toneMapped:false}),mesh=new THREE.Mesh(geom,m);s.add(mesh);
const rt=new THREE.WebGLRenderTarget(64,64,{depthBuffer:false,stencilBuffer:false}),old=renderer.getRenderTarget();
function pixels(t){m.map=t;renderer.setRenderTarget(rt);renderer.render(s,cam);const out=new Uint8Array(64*64*4);renderer.readRenderTargetPixels(rt,0,0,64,64,out);return out;}
const real=pixels(tex),good=pixels(reference),diff=real.reduce((n,x,i)=>n+(x!==good[i]),0),colors=new Set();for(let i=0;i<good.length;i+=4)colors.add(good.slice(i,i+4).join(','));renderer.setRenderTarget(old);rt.dispose();m.dispose();geom.dispose();reference.dispose();
return {img:[tex.image.width,tex.image.height],same:a.map===tex&&b.map===tex,oldLive:gl.isTexture(gpu),newLive:gl.isTexture(next),newAllocation:gpu!==next,glError:err,preExisting:pending,diff,refColors:colors.size,readError:gl.getError()};})()"""

def run(browser,root):
    with http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=root)) as srv:
        threading.Thread(target=srv.serve_forever,daemon=True).start()
        origin=f'http://127.0.0.1:{srv.server_port}/'
        ctx=browser.new_context(viewport={'width':640,'height':360},service_workers='block')
        ctx.route('**/*',lambda r:r.continue_() if r.request.url.startswith(origin) else r.abort())
        ctx.route_web_socket('**/*',lambda _:None)
        held=[]
        ctx.route('**/assets/tex/portre760.webp',lambda r:held.append(r))
        page=ctx.new_page();page.add_init_script(START);page.goto(origin+'index.html',wait_until='domcontentloaded',timeout=120000)
        page.wait_for_function("()=>typeof __ev==='function'&&__ev('typeof YONTU760!==\\\"undefined\\\"')",timeout=60000)
        pre=page.evaluate('s=>__ev(s)',PRE)
        page.wait_for_timeout(300)
        assert held,'actual atlas request missing'
        for r in held: r.fulfill(path=str(Path(root)/'assets/tex/portre760.webp'),content_type='image/webp')
        page.wait_for_function("()=>__pt45.tex.image.width===1024",timeout=20000)
        post=page.evaluate('s=>__ev(s)',POST)
        ctx.close()
        return {'pre':pre,'post':post}

def main():
    with sync_playwright() as pw,pw.chromium.launch(executable_path=os.getenv('KM_CHROMIUM'),args=['--no-sandbox','--no-zygote','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']) as b:
        a,c=(run(b,Path(p).resolve()) for p in sys.argv[1:3]);print(json.dumps({'old':a,'new':c},ensure_ascii=False))
        for v in (a,c): assert v['pre']=={'webgl2':True,'dim':[4,4],'same':True,'live':True,'err':0},v
        assert a['post']['glError']==1281 and a['post']['diff']>0,a
        assert c['post']['img']==[1024,1024] and c['post']['same'] and not c['post']['oldLive'] and c['post']['newLive'] and c['post']['newAllocation'] and c['post']['glError']==0 and c['post']['readError']==0 and c['post']['diff']==0 and c['post']['refColors']>100,c

if __name__=='__main__':main()
