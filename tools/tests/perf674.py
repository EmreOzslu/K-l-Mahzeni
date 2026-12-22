"""674: birleşik düşman gövdesi parçalı halle aynı görünür (piksel), çizim sayısı düşer, uzuv oynayınca gövde izler, kapatma çalışır."""
import base64,functools,http.server,json,sys,threading
from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[2]
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
TUR=(sys.argv[1] if len(sys.argv)>1 else 'gravedog,crawler,caster,archer,bomber,golem').split(',')
RAR=int(sys.argv[2]) if len(sys.argv)>2 else 0
TEST="""(async()=>{const W=480,H2=360,rt=new THREE.WebGLRenderTarget(W,H2),out=[],cv=document.createElement('canvas');cv.width=W*2;cv.height=H2*TUR.length;const cx=cv.getContext('2d');
 const cam=new THREE.PerspectiveCamera(32,W/H2,.1,100),S=new THREE.Scene();S.background=new THREE.Color(0x30343c);S.add(new THREE.HemisphereLight(0xffffff,0x404050,1.1));const dl=new THREE.DirectionalLight(0xffffff,.9);dl.position.set(2,5,3);S.add(dl);
 const cek=()=>{const n0=renderer.info.autoReset;renderer.info.autoReset=false;renderer.info.reset();const sm=renderer.shadowMap.enabled;renderer.shadowMap.enabled=false;renderer.setRenderTarget(rt);renderer.clear();renderer.render(S,cam);const c=renderer.info.render.calls,b=new Uint8Array(W*H2*4);renderer.readRenderTargetPixels(rt,0,0,W,H2,b);renderer.setRenderTarget(null);renderer.shadowMap.enabled=sm;renderer.info.autoReset=n0;return[c,b]};
 const fark=(a,b)=>{let n=0,dolu=0;for(let i=0;i<a.length;i+=4){const d=Math.max(Math.abs(a[i]-b[i]),Math.abs(a[i+1]-b[i+1]),Math.abs(a[i+2]-b[i+2]));if(d>12)n++;if(Math.abs(a[i]-a[0])+Math.abs(a[i+1]-a[1])+Math.abs(a[i+2]-a[2])>18)dolu++;}return[n,dolu]};
 const yaz=(b,x,y)=>{const d=cx.createImageData(W,H2);for(let r=0;r<H2;r++)for(let i=0;i<W*4;i++)d.data[r*W*4+i]=i%4===3?255:b[(H2-1-r)*W*4+i];cx.putImageData(d,x,y)};
 let k=0;for(const t of TUR){const e=spawnEnemy(Z,t,P.x+3,P.z,RAR);const r=e&&e.rig;if(!r){out.push([t,'yok']);continue}
  Z.enemies.splice(Z.enemies.indexOf(e),1);if(RAR>=2)outline(r,0x4a3a00,.06);const R=r.root;S.add(R);R.position.set(0,0,0);R.rotation.set(0,0,0);R.visible=true;R.updateMatrixWorld(true);
  const bx=new THREE.Box3();R.traverseVisible(o=>{if(o.isMesh&&o.geometry&&o.layers.test(camera.layers)&&!(o.material&&o.material.transparent)){const q=new THREE.Box3().setFromBufferAttribute(o.geometry.attributes.position).applyMatrix4(o.matrixWorld);if([q.min.x,q.min.y,q.min.z,q.max.x,q.max.y,q.max.z].every(v=>Number.isFinite(v)&&Math.abs(v)<8))bx.union(q)}});const m=bx.getCenter(new THREE.Vector3()),s=bx.getSize(new THREE.Vector3()).length();cam.position.set(m.x+s*.9,m.y+s*.8,m.z+s*1.3);cam.lookAt(m);
  const vardi=!!r.sk17,[c0,a]=cek();r.p674=0;if(!r.sk17)birles674(r);const [c1,b]=cek(),f=fark(a,b);
  const kol=r.armR||r.legL||r.head,q0=kol&&kol.rotation.x;let oy=null;if(kol){kol.rotation.x+=.7;const [,d]=cek();const m0=r.sk17;if(m0)unsk17(r);const ol=r.ol17c;const [,g]=cek();oy=[fark(b,d)[0],fark(d,g)[0]];kol.rotation.x=q0;}
  yaz(a,0,k*H2);yaz(b,W,k*H2);k++;out.push({t,vardi,c0,c1,fark:f[0],dolu:f[1],oynat:oy,kutu:[...m.toArray(),s].map(v=>+v.toFixed(2)),konum:R.matrixWorld.elements.some(v=>!Number.isFinite(v))});S.remove(R);}
 return JSON.stringify({out,img:cv.toDataURL('image/jpeg',.85),err:P674.err||null})})()"""
def main():
    srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=str(ROOT)));threading.Thread(target=srv.serve_forever,daemon=True).start()
    with sync_playwright() as p:
        b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader']);c=b.new_context(viewport={'width':640,'height':360},service_workers='block');c.route_web_socket('**/*',lambda w:None);pg=c.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:200]))
        pg.add_init_script("localStorage.setItem('km2set',JSON.stringify({q:'high',sound:false,k21cin:false}));localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km_exp77','3')")
        pg.goto(f'http://127.0.0.1:{srv.server_port}/index.html?lang=tr&p674=0');ev=lambda s:pg.evaluate('s=>window.__ev(s)',s);yuk="!(document.querySelector('#kmWellLoad297')?.getClientRects().length)"
        pg.wait_for_function("()=>typeof document.querySelector('#bNew')?.onclick==='function'",timeout=60000)
        ev("SHIP176.pass=1;intro27Start=d=>{d&&d();return true};1");ev("startGame(newPlayer('sovalye','QA',0),false);1");pg.wait_for_function("()=>__ev(\"!!P?.rig&&MODE==='play'\")&&"+yuk,timeout=60000)
        ev("(()=>{FGOV.grace=Infinity;ON.add('die',()=>0,9999,'qa');P.lvl=25;calcStats();P.atl7={};for(let i=0;i<20;i++)P.atl7[i]='katedral';enterFloor(6,55);return 1})()")
        pg.wait_for_function("()=>__ev(\"Z?.kind==='dungeon'&&Z.enemies.length>5\")&&"+yuk,timeout=60000);pg.wait_for_timeout(1500)
        r=json.loads(ev(TEST.replace('TUR',json.dumps(TUR)).replace('RAR',str(RAR))));o=ROOT/'qa_out';o.mkdir(exist_ok=True);(o/f'perf674-{TUR[0]}-{RAR}.jpg').write_bytes(base64.b64decode(r['img'].split(',')[1]));b.close()
    kotu=[]
    for x in r['out']:
        print(x)
        if isinstance(x,list): continue
        if x['dolu']<2000 or x['c1']>x['c0'] or x['fark']>max(40,x['dolu']*(.22 if RAR>=2 else .02)) or (x['oynat'] and RAR<2 and x['oynat'][1]>max(40,x['dolu']*.02)): kotu.append(x['t'])
    assert not errs and not r['err'],(errs,r['err']);assert not kotu,kotu;print('PASS perf674',','.join(TUR),RAR)
main()
