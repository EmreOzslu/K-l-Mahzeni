"""Real game shader in a neutral ground-contact preview, with no game save."""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[2]
with sync_playwright() as p:
 opts={'args':['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}
 if os.getenv('KM_CHROMIUM'):opts['executable_path']=os.environ['KM_CHROMIUM']
 with p.chromium.launch(**opts) as b:
  q=b.new_page(viewport={'width':909,'height':325});errs=[]
  q.on('pageerror',lambda e:errs.append(str(e)));q.on('console',lambda e:errs.append(e.text) if e.type=='error' else None)
  q.set_content("""<style>body{margin:0;padding:18px;background:#181516;color:#eee1ce;font:16px system-ui}h2{font-size:22px;margin:0 0 13px}section{display:flex;gap:13px}article{border:1px solid #58504f}b{display:block;padding:7px}</style><h2>Kül Şövalyesi · Ezici Darbe görsel provası</h2><section><article><b>1 · Temas</b></article><article><b>2 · Çatlak ilerliyor</b></article><article><b>3 · Saydam iz</b></article></section>""")
  q.add_script_tag(content=(root/'vendor/three-r147/build/three.min.js').read_text())
  print(q.evaluate("""code=>{
   const scene=new THREE.Scene(),camera=new THREE.OrthographicCamera(-2.65,2.65,2.05,-2.05,.1,20),
    FX13={on:true},SET={},NET={},P={cls:'sovalye'},LOW=false,KOR182={reduce:{matches:false}},fxl=[];
   const clamp=(x,a,b)=>Math.max(a,Math.min(x,b)),projWall=()=>false;
   function addFx(m,life,upd){scene.add(m);fxl.push({m,life,upd});}
   const api=eval(code+'\\nYARIK460');
   camera.position.set(2.55,5.6,3.65);camera.lookAt(1.8,0,0);
   scene.background=new THREE.Color(0x1d1b20);
   const floor=new THREE.Mesh(new THREE.PlaneGeometry(20,20),new THREE.MeshBasicMaterial({color:0x211d23}));floor.rotation.x=-Math.PI/2;scene.add(floor);
   api.draw({key:'s_ezici'},0,0,1,0,4);
   const frames=[.035,.105,.29].map((t,i)=>{
    const x=fxl[0];x.upd(x.m,t/x.life);
    const r=new THREE.WebGLRenderer({preserveDrawingBuffer:true});r.setSize(273,231);
    document.querySelectorAll('article')[i].append(r.domElement);r.render(scene,camera);
    const gl=r.getContext(),a=new Uint8Array(273*231*4);gl.readPixels(0,0,273,231,gl.RGBA,gl.UNSIGNED_BYTE,a);
    let n=0;for(let j=0;j<a.length;j+=4)if(a[j]>52||a[j+1]>53)n++;
    return n;
   });
   if(frames[0]<12||frames[1]<=frames[0]*1.08||frames[2]<30)throw Error(frames.join('/'));return frames;
 }""",(root/'src/js/x/460_ezici_yarik.js').read_text()))
  assert not errs,errs
  if os.getenv('KM_EZICI_PROOF'):q.screenshot(path=os.environ['KM_EZICI_PROOF'],type='jpeg',quality=87)
