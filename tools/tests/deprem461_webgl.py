"""Real game shader in neutral artproof: initial burst and annular aftershock."""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[2]
with sync_playwright() as p:
 opts={'args':['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}
 if os.getenv('KM_CHROMIUM'):opts['executable_path']=os.environ['KM_CHROMIUM']
 with p.chromium.launch(**opts) as b:
  q=b.new_page(viewport={'width':905,'height':360});errors=[]
  q.on('pageerror',lambda e:errors.append(str(e)));q.on('console',lambda e:errors.append(e.text) if e.type=='error' else None)
  q.set_content("""<style>body{margin:0;padding:18px;background:#181616;color:#efe2cc;font:17px system-ui}section{display:flex;gap:13px}article{border:1px solid #57504d}b{padding:8px;display:block}h2{margin:0 0 13px;font-size:22px}</style><h2>Kül Şövalyesi · Deprem görsel provası</h2><section><article><b>1 · İlk darbe</b></article><article><b>2 · Kaya dişleri açılıyor</b></article><article><b>3 · Alçak artçı çemberi</b></article></section>""")
  q.add_script_tag(content=(root/'vendor/three-r147/build/three.min.js').read_text())
  print(q.evaluate("""code=>{
   const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(41,272/249,.1,55);
   camera.position.set(5,12,11);camera.lookAt(0,0,0);
   scene.background=new THREE.Color(0x221e21);
   const fxl=[],P={cls:'sovalye'},NET={},LOW=false,SET={},KOR182={reduce:{matches:false}},FX13={on:true};
   const clamp=(x,a,b)=>Math.min(b,Math.max(a,x)),projWall=()=>false;
   function addFx(m,life,upd){scene.add(m);fxl.push({m,life,upd});}
   const api=eval(code+'\\nDEPREM461'),s={key:'s_deprem'};
   function shot(i){
    const r=new THREE.WebGLRenderer({preserveDrawingBuffer:true});r.setSize(272,249);
    document.querySelectorAll('article')[i].append(r.domElement);r.render(scene,camera);
    const gl=r.getContext(),a=new Uint8Array(272*249*4);gl.readPixels(0,0,272,249,gl.RGBA,gl.UNSIGNED_BYTE,a);
    let n=0;for(let j=0;j<a.length;j+=4)if(a[j]>52||a[j+1]>52||a[j+2]>54)n++;return n;
   }
   api.show(s,0,0,3.4,false);const a=fxl[0];a.upd(a.m,.045/a.life);const early=shot(0);
   a.upd(a.m,.148/a.life);const center=shot(1);scene.remove(a.m);
   api.show(s,0,0,3.4,true);const b=fxl[1];b.upd(b.m,.149/b.life);const ring=shot(2);
   if(early<35||center<=early||ring<60)throw Error([early,center,ring].join('/'));return [early,center,ring];
 }""",(root/'src/js/x/461_deprem_artci.js').read_text()))
  assert not errors,errors
  if os.getenv('KM_DEPREM_PROOF'):q.screenshot(path=os.environ['KM_DEPREM_PROOF'],type='jpeg',quality=87)
