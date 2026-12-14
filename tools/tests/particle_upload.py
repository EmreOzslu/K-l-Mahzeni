"""Compare sparse particle uploads with full WebGL uploads, preserving blend order."""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[2]
source = (root/'src/js/cekirdek/03_engine.js').read_text()
particle = source[source.index('class PSys{'):source.index('const PA=new PSys')]
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv('KM_CHROMIUM'),
        args=['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    page = browser.new_page()
    page.add_script_tag(path=str(root/'vendor/three-r147/build/three.min.js'))
    page.add_script_tag(content=particle)
    result = page.evaluate("""()=>{
      const gl=document.createElement('canvas').getContext('webgl2');
      const renderer=new THREE.WebGLRenderer({context:gl,canvas:gl.canvas});
      const camera=new THREE.PerspectiveCamera(65,1,.1,30);
      camera.position.z=3;
      window.scene=new THREE.Scene();
      const target=new THREE.WebGLRenderTarget(48,48);
      const p=new PSys(3200,false),pixels=new Uint8Array(48*48*4);
      const upload=gl.bufferSubData.bind(gl);
      let bytes=0;
      gl.bufferSubData=(...args)=>{
        const a=args[2];
        bytes+=(args[4]||a.length)*a.BYTES_PER_ELEMENT;
        return upload(...args);
      };
      const render=()=>{
        renderer.setRenderTarget(target);bytes=0;renderer.render(scene,camera);
        renderer.readRenderTargetPixels(target,0,0,48,48,pixels);
        return bytes;
      };
      function compare(label){
        const partial=render(),snapshot=pixels.slice();
        for(const a of Object.values(p.geo.attributes)){
          a.updateRange.count=-1;a.needsUpdate=true;
        }
        const full=render();
        if(!pixels.every((v,i)=>v===snapshot[i]))throw Error(label+' changed pixels');
        return [partial,full];
      }
      function burst(n){
        for(let i=0;i<n;i++)p.emit((i%7-3)*.17,(i%5-2)*.14,0,.2,.1,0,.4,.04,[.3,.7,.95],0,0,1,.55);
      }
      burst(35);render();p.update(.02);
      const motion=compare('motion');
      if(!pixels.some(v=>v))throw Error('empty render');
      p.update(.01);burst(4);p.update(.01);burst(3);
      const late=compare('late birth');
      p.clear();burst(6);compare('clear before render');
      p.update(1);render();p.i=3198;burst(5);p.update(.02);compare('wrap');
      p.clear();render();burst(3);const fresh=compare('post-clear');
      return {motion,late,fresh};
    }""")
    browser.close()
assert result['motion'] == [35*5*4,3200*8*4],result
assert result['late'][0] == (42*5+7*3)*4,result
assert result['fresh'][0] == 3*8*4,result
print('WebGL2 bytes [partial, full], identical RGBA', result)
