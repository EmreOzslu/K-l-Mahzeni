#!/usr/bin/env python3
"""1090 · Canavar defterindeki resimleri oyundaki modelden çeker, ağaç baskı kalıbından geçirir (sunum_1083, 1. ve 5. madde).
Çıktı: assets/baski1090/dusman.webp (12 sütun, 96 px hücre) + dusman.json (sıra). Boyalı kaynak yok. Patron portreleri agac_baski.py'de.
Kullanım: python3 tools/build.py && python3 tools/dusman_foto.py"""
import asyncio,base64,functools,http.server,json,sys,threading
from pathlib import Path
import numpy as np
from PIL import Image
from playwright.async_api import async_playwright
sys.path.insert(0,str(Path(__file__).parent));import agac_baski as AB
KOK=Path(__file__).resolve().parent.parent;CIK=KOK/'assets/baski1090';SUT=12;H=96
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a):pass
    def copyfile(self,*a):
        try:super().copyfile(*a)
        except OSError:pass
KUR="""(()=>{const S=globalThis.__S=new THREE.Scene(),C=globalThis.__C=new THREE.PerspectiveCamera(24,1,.1,60);S.add(new THREE.HemisphereLight(0xbfc4c8,0x2a2420,.75));
 const a=new THREE.DirectionalLight(0xffe2b8,2.1);a.position.set(-3,4.5,4);S.add(a);const b=new THREE.DirectionalLight(0x9fb0c0,1.1);b.position.set(4,3,-3);S.add(b);
 globalThis.__cek=(k,boss,w,h,yakin)=>{const e=spawnEnemy(TOWN,k,40,60,0,{boss});if(!e)return null;const r=e.rig.root;TOWN.group.remove(r);r.parent&&r.parent.remove(r);const i=TOWN.enemies.indexOf(e);if(i>=0)TOWN.enemies.splice(i,1);
  try{animRig(e.rig,.016,{spd:0,act:null,hurt:0,T:1.3});}catch(x){}r.position.set(0,0,0);r.rotation.set(0,0,0);if(e.rig.yaw)e.rig.yaw.rotation.y=.42;r.traverse(o=>{o.frustumCulled=false;if(o.isSprite||o.isPoints||o.material&&o.material.transparent&&o.material.depthWrite===false)o.visible=false;});
  S.add(r);r.updateMatrixWorld(true);const B=new THREE.Box3(),T=new THREE.Box3();r.traverse(o=>{if(!o.isMesh||!o.visible||!o.geometry)return;let p=o,v=true;while(p){if(!p.visible)v=false;p=p.parent;}if(!v)return;o.geometry.computeBoundingBox();T.copy(o.geometry.boundingBox).applyMatrix4(o.matrixWorld);if(isFinite(T.min.x)&&T.max.y-T.min.y<9)B.union(T);});
  const s=B.getSize(new THREE.Vector3()),c=B.getCenter(new THREE.Vector3()),as=w/h;let sp=Math.max(s.y,Math.max(s.x,s.z)/as)*1.06;if(yakin){sp*=yakin;c.y=B.max.y-sp*.44;}
  C.aspect=as;C.updateProjectionMatrix();const d=sp/2/Math.tan(12*Math.PI/180)+s.z/2;C.position.set(c.x,c.y+d*.12,c.z+d);C.lookAt(c);
  const rt=new THREE.WebGLRenderTarget(w,h);rt.texture.encoding=renderer.outputEncoding;const oc=renderer.getClearColor(new THREE.Color()),oa=renderer.getClearAlpha();renderer.setRenderTarget(rt);renderer.setClearColor(0,0);renderer.clear();renderer.render(S,C);
  const px=new Uint8Array(w*h*4);renderer.readRenderTargetPixels(rt,0,0,w,h,px);renderer.setRenderTarget(null);renderer.setClearColor(oc,oa);rt.dispose();S.remove(r);let t='';for(let i=0;i<px.length;i+=8192)t+=String.fromCharCode.apply(null,px.subarray(i,i+8192));return btoa(t);};return 1})()"""
async def main():
    s=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Q,directory=str(KOK)));threading.Thread(target=s.serve_forever,daemon=True).start()
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader']);g=await (await b.new_context(viewport={'width':320,'height':180},service_workers='block')).new_page()
        await g.route('**/*',lambda r:r.continue_() if '127.0.0.1' in r.request.url else r.abort())
        await g.add_init_script("localStorage.setItem('km2set',JSON.stringify({q:'high',sound:false,lang:'tr'}));localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa')")
        await g.goto(f'http://127.0.0.1:{s.server_address[1]}/index.html?c678=0&c1087=0',wait_until='commit');ev=lambda c:g.evaluate('c=>window.__ev(c)',c)
        await g.wait_for_function("()=>typeof document.querySelector('#bNew')?.onclick==='function'",timeout=60000)
        await ev("(()=>{SHIP176.pass=true;setSlot(0);const p=newPlayer('sovalye','QA',0);p.intro27=1;startGame(p,true);return 1})()")
        await g.wait_for_function("()=>window.__ev(\"MODE==='play'&&!!TOWN&&Z===TOWN\")",timeout=60000)
        await ev("loop=()=>{};1");await ev(KUR)
        ad=json.loads(await ev("JSON.stringify(Object.keys(ENEMY).filter(k=>k!=='pvpd'&&!k.startsWith('dummy')))"))
        def coz(t,w,h):return Image.fromarray(np.frombuffer(base64.b64decode(t),'uint8').reshape(h,w,4)[::-1].copy(),'RGBA')
        CIK.mkdir(exist_ok=True);sat=-(-len(ad)//SUT);A=Image.new('RGBA',(SUT*H,sat*H));ham=Image.new('RGBA',(SUT*H,sat*H));say=[]
        for i,k in enumerate(ad):
            t=await ev(f"__cek({json.dumps(k)},false,192,192,0)")
            if not t:continue
            im=coz(t,192,192);say.append(k);x,y=i%SUT*H,i//SUT*H;ham.paste(im.resize((H,H),Image.LANCZOS),(x,y));A.paste(AB.hucre(im,i+11,False).resize((H,H),Image.LANCZOS),(x,y))
        A.save(CIK/'dusman.webp',quality=82,method=6);(CIK/'dusman.json').write_text(json.dumps(ad));print(len(ad),'düşman',sat,'satır',(CIK/'dusman.webp').stat().st_size//1024,'KB')
        if len(sys.argv)>1:ham.save(sys.argv[1])
        await b.close()
    s.shutdown()
if __name__=='__main__':asyncio.run(main())
