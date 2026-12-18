"""Visual proof of the shipped WebGL material, in a neutral test scene."""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[2]
with sync_playwright() as p:
 opts={'args':['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}
 if os.environ.get('KM_CHROMIUM'):opts['executable_path']=os.environ['KM_CHROMIUM']
 with p.chromium.launch(**opts) as b:
  q=b.new_page(viewport={'width':905,'height':334})
  errors=[];q.on('pageerror',lambda e:errors.append(str(e)));q.on('console',lambda e:errors.append(e.text) if e.type=='error' else None)
  q.set_content("""<style>body{background:#101518;color:#dbeaf3;font:17px system-ui;padding:18px;margin:0}h2{font-size:23px;margin:0 0 13px}section{display:flex;gap:12px}article{border:1px solid #536773}b{padding:7px;display:block}</style><h2>Fırtına Cadısı · Buz Halkası görsel provası</h2><section><article><b>1 · Kırağı halkası</b></article><article><b>2 · Yalnız soğuk birikti</b></article><article><b>3 · Gerçekten dondu</b></article></section>""")
  q.add_script_tag(content=(root/'vendor/three-r147/build/three.min.js').read_text())
  print(q.evaluate("""code=>{
   const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(40,272/240,.1,50);camera.position.set(0,5,6);camera.lookAt(0,.15,0);
   scene.background=new THREE.Color(0x172125);
   const ICE328={draw(){}},fxl=[],FX13={on:true},SET={},KOR182={reduce:{matches:false}},LOW=false,
   Z={},NET={},P={cls:'cadi'},T=1,clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
   const fadeMat=(color,opacity)=>new THREE.MeshBasicMaterial({color,opacity,vertexColors:true,transparent:true,side:THREE.DoubleSide,depthWrite:false});
   function addFx(m,life,upd){scene.add(m);fxl.push({m,life,upd});}
   let dealHit=(e,s)=>{e.ail.frz+=s.frz;return 1;},ailTick=(e)=>{if(e.ail.frz>=1){e.ail.frz=0;e.ail.frozen=1.7;}};
   eval(code);
   const e={x:0,z:0,r:.47,ail:{frz:0,frozen:0}};
   const rig=new THREE.Mesh(new THREE.CylinderGeometry(.34,.44,1.33,10),new THREE.MeshBasicMaterial({color:0x38444e}));rig.position.y=.80;
   function draw(i){
    const r=new THREE.WebGLRenderer({preserveDrawingBuffer:true});r.setSize(272,240);
    document.querySelectorAll('article')[i].append(r.domElement);r.render(scene,camera);
    const gl=r.getContext(),arr=new Uint8Array(272*240*4);gl.readPixels(0,0,272,240,gl.RGBA,gl.UNSIGNED_BYTE,arr);let blue=0;
    for(let k=0;k<arr.length;k+=4)if(arr[k+2]>90&&arr[k+2]>arr[k]*1.43)blue++;
    return blue;
   }
   ICE328.draw(1,0,0,3.5);fxl[0].upd(fxl[0].m,.21);const wave=draw(0);
   fxl[0].m.removeFromParent();scene.add(rig);
   const s={key:'c_buzhalka',sk:{el:'cold'},frz:.57};dealHit(e,s,1,{cue262:true});ailTick(e);const chill=draw(1);
   dealHit(e,s,1,{cue262:true});ailTick(e);fxl.at(-1).upd(fxl.at(-1).m,.15);const freeze=draw(2);
   if(wave<60||freeze<70||chill!==0)throw Error([wave,chill,freeze].join('/'));
   return [wave,chill,freeze];
 }""",(root/'src/js/x/458_buz_halkasi.js').read_text()))
  assert not errors,errors
  if os.environ.get('KM_FROST_PROOF'):q.screenshot(path=os.environ['KM_FROST_PROOF'],type='jpeg',quality=87)
