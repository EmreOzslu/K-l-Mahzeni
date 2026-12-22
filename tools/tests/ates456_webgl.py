"""Render the exact game shader on stock projectile/contact hooks, not a gameplay screenshot."""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[2]
source=(root/'src/js/x/456_ates_topu.js').read_text()
bundle=(root/'vendor/three-r147/build/three.min.js').read_text()
style="""<style>body{margin:0;background:#121216;color:#eee2cc;font:16px system-ui;padding:22px}section{display:flex;gap:12px}article{background:#18171c;border:1px solid #474044}b{display:block;padding:10px}h2{font-size:21px;margin:0 0 16px}</style>
<h2>Fırtına Cadısı · Ateş Topu görsel provası</h2><section><article><b>Uçuş · akkor çekirdek</b></article><article><b>Temas · alev</b></article><article><b>Sönüş · köz</b></article></section>"""
with sync_playwright() as pw:
 opts={'args':['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}
 if os.environ.get('KM_CHROMIUM'):opts['executable_path']=os.environ['KM_CHROMIUM']
 with pw.chromium.launch(**opts) as browser:
  page=browser.new_page(viewport={'width':906,'height':315})
  errors=[]
  page.on('pageerror',lambda e:errors.append(str(e)))
  page.on('console',lambda e:errors.append(e.text) if e.type=='error' else None)
  page.set_content(style);page.add_script_tag(content=bundle)
  page.evaluate("""source=>{
   const Z={kind:'dungeon'},NET={cosm:false},SET={nf12:false},LOW=false,KOR182={reduce:{matches:false}},FX13={on:true};
   const camera=new THREE.PerspectiveCamera(29,272/205,.1,10);camera.position.set(0,1.25,3.35);camera.lookAt(0,1,0);
   const scene=new THREE.Scene();scene.background=new THREE.Color(0x191619);
   let fxl=[],PROJ=[];
   const SPELL282={track(){}},clamp=(x,min,max)=>Math.max(min,Math.min(max,x));
   let spawnProj=p=>{p.m=new THREE.Group();p.m.position.y=1;scene.add(p.m);PROJ.push(p);return p;};
   let killProj=i=>{PROJ[i].m.removeFromParent();PROJ.splice(i,1);};
   let explode=()=>0;
   function addFx(m,life,upd){scene.add(m);fxl.push({m,life,upd});}
   eval(source);
   const p=spawnProj({x:0,y:1,z:0,own:'p',kind:'fireball',s:{key:'c_atestopu',area:1.4}});
   SPELL282.track(p,.19);
   const draw=(idx)=>{const r=new THREE.WebGLRenderer({preserveDrawingBuffer:true});r.setSize(272,205);
     document.querySelectorAll('article')[idx].append(r.domElement);r.render(scene,camera);
     const gl=r.getContext(),bytes=new Uint8Array(272*205*4);gl.readPixels(0,0,272,205,gl.RGBA,gl.UNSIGNED_BYTE,bytes);
     let warm=0;
     for(let i=0;i<bytes.length;i+=4)if(bytes[i]>85&&bytes[i]>bytes[i+2]*1.32)warm++;
     if(warm<50)throw Error('unreadable phase '+idx+' / '+warm);
     return warm;
   };
   const first=draw(0);explode(p);killProj(0);fxl[0].upd(fxl[0].m,.15);const second=draw(1);
   fxl[0].upd(fxl[0].m,.65);return [first,second,draw(2)];
 }""",source)
  assert not errors,errors
  if os.environ.get('KM_FIRE_PROOF'):page.screenshot(path=os.environ['KM_FIRE_PROOF'],type='jpeg',quality=87)
 print('Three r147/Chromium WebGL rendered all three phases, without shader errors')
