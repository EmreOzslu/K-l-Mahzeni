"""Chromium proof: both real PSys contact accents actually draw, with bounded coverage."""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright
root=Path(os.getenv('KM_REPO_ROOT',str(Path(__file__).resolve().parents[2])))
src=Path(os.getenv('KM_FX517',str(root/'src/js/x/517_ezici_atestopu_temasi.js'))).read_text()
engine=(root/'src/js/cekirdek/03_engine.js').read_text().split('class PSys',1)[1].split('const PA=new PSys',1)[0]
opts={'args':['--no-sandbox','--no-zygote','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}
if os.getenv('KM_CHROMIUM'):opts['executable_path']=os.environ['KM_CHROMIUM']
with sync_playwright() as pw, pw.chromium.launch(**opts) as b:
 page=b.new_page(viewport={'width':654,'height':340})
 errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 page.set_content('<style>body{margin:12px;background:#101013;color:white;font:14px sans-serif}section{display:flex;gap:8px}article{border:1px solid #5e5551;padding:4px}</style><section><article>Kül Şövalyesi</article><article>Fırtına Cadısı</article></section>')
 page.add_script_tag(content=(root/'vendor/three-r147/build/three.min.js').read_text())
 rows=page.evaluate("""([ps,fx])=>{
  const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(40,300/300,.1,80);
  camera.position.set(1.8,7.4,8.2);camera.lookAt(0,.5,0);scene.background=new THREE.Color('#201c21');
  const PS=eval('('+ps+')'),PA=new PS(1200,true),PN=new PS(450,false);for(const q of [PA,PN])q.mat.uniforms.scale.value=300/(2*Math.tan(40*Math.PI/360));
  const MODE='play',Z={kind:'dungeon'},P={face:0},NET={},SET={},LOW=false,FX13={on:true},KOR182={reduce:{matches:false}};
  let hit;const ON={add(name,fn){hit=fn}};eval(fx);
  const foe={x:0,z:0,r:.45,d:{sc:1.2}};
  const silhouette=new THREE.Mesh(new THREE.CylinderGeometry(.19,.28,1.05,9),new THREE.MeshBasicMaterial({color:'#433b45'}));silhouette.position.y=.525;scene.add(silhouette);
  return ['sovalye','cadi'].map((cls,i)=>{
   P.cls=cls;PA.clear();PN.clear();const s={key:i?'c_atestopu':'s_ezici',p:{vis:'ice'}};
   P.dashS=i?null:{s,dx:0,dz:1};
   hit(foe,s,12,false,i?{kb:3,arrow281:'fireball',noLuck:false,cue262:true,fx:0,fz:-1}:{kb:5,local272:true,noLuck:false,cue262:true,fx:0,fz:-1});
   PA.update(.045);PN.update(.045);
   const r=new THREE.WebGLRenderer({preserveDrawingBuffer:true});r.setSize(300,300);document.querySelectorAll('article')[i].append(r.domElement);r.render(scene,camera);
   const gl=r.getContext(),pix=new Uint8Array(300*300*4);gl.readPixels(0,0,300,300,gl.RGBA,gl.UNSIGNED_BYTE,pix);
   let n=0;
   for(let j=0;j<pix.length;j+=4)if(i?(pix[j]>75&&pix[j]>pix[j+2]*1.3):(pix[j]>67&&pix[j]>pix[j+2]*1.12))n++;
   return {lit:n,points:PA.alive+PN.alive};
  });
 }""",['class PSys'+engine,src])
 assert not errors,errors
 assert [r['points'] for r in rows]==[5,5] and all(4<=r['lit']<=140 for r in rows),rows
 print(rows)
 if os.getenv('KM_FX517_PROOF'):page.screenshot(path=os.environ['KM_FX517_PROOF'],type='jpeg',quality=90)
