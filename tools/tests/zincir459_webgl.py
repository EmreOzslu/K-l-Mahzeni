"""WebGL proof of shipped chain timing in a neutral test scene."""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[2]
with sync_playwright() as p:
 opts={'args':['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}
 if os.getenv('KM_CHROMIUM'):opts['executable_path']=os.environ['KM_CHROMIUM']
 with p.chromium.launch(**opts) as b:
  page=b.new_page(viewport={'width':909,'height':325});errors=[]
  page.on('pageerror',lambda exc:errors.append(str(exc)))
  page.on('console',lambda m:errors.append(m.text) if m.type=='error' else None)
  page.set_content("""<style>body{background:#141720;color:#e6edfb;font:17px system-ui;margin:0;padding:18px}section{display:flex;gap:13px}article{border:1px solid #525e79}b{display:block;padding:8px}h2{margin:0 0 12px;font-size:23px}</style><h2>Fırtına Cadısı · Zincir Şimşek görsel provası</h2><section><article><b>1 · İlk hedef</b></article><article><b>2 · İkinci sıçrama</b></article><article><b>3 · Son hedef</b></article></section>""")
  page.add_script_tag(content=(root/'vendor/three-r147/build/three.min.js').read_text())
  result=page.evaluate("""code=>{
   const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(38,273/229,.1,80);
   const P={cls:'cadi',x:-3,z:1},NET={},FX13={on:true},SET={},KOR182={reduce:{matches:false}},LOW=false,fxl=[];
   const chain=eval(code+'\\nZINCIR459'),pts=[[-3,1.2,1],[-1.2,1,.4],[.65,1,-.2],[2.45,1,.4]];
   camera.position.set(0,8.6,8);camera.lookAt(0,.6,.5);
   scene.background=new THREE.Color(0x1b202c);
   function addFx(m,life,upd){scene.add(m);fxl.push({m,life,upd});}
   pts.forEach((p,i)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(.16,.22,.84,12),new THREE.MeshBasicMaterial({color:i===0?0x485975:0x3d495d}));m.position.set(p[0],.48,p[2]);scene.add(m);});
   chain.play({key:'c_zincir'},false,pts,[true,true,true]);
   const rows=[.059,.108,.158].map((t,i)=>{
    const fx=fxl[0];fx.upd(fx.m,t/fx.life);
    const r=new THREE.WebGLRenderer({preserveDrawingBuffer:true});r.setSize(273,229);
    document.querySelectorAll('article')[i].append(r.domElement);r.render(scene,camera);
    const gl=r.getContext(),a=new Uint8Array(273*229*4);gl.readPixels(0,0,273,229,gl.RGBA,gl.UNSIGNED_BYTE,a);
    let n=0;for(let j=0;j<a.length;j+=4)if(a[j+2]>139&&a[j+2]>a[j]*1.13)n++;
    return n;
   });
   if(rows.some(n=>n<15))throw Error(rows.toString());return rows;
 }""",(root/'src/js/x/459_zincir_simsek.js').read_text())
  print(result);assert not errors,errors
  if os.getenv('KM_CHAIN_PROOF'):page.screenshot(path=os.environ['KM_CHAIN_PROOF'],type='jpeg',quality=86)
