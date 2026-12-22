"""Real GLB bind fit and preview/restore × two launch classes."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import os,threading
from playwright.sync_api import sync_playwright
root=Path(os.environ.get('KM_HELM_ROOT',Path(__file__).resolve().parents[2]))
assets=Path(os.environ.get('KM_BOSS_ASSET_ROOT',str(root)))
fixed=(root/'index.html').read_text();end=fixed.rfind('})();')
extra=Path(os.environ['KM_HELM_SOURCE']).read_text() if os.getenv('KM_HELM_SOURCE') else ''
if extra in fixed:extra=''
fixed=fixed[:end]+extra+"\nwindow.helmQA540=s=>eval(s);"+fixed[end:]
class H(SimpleHTTPRequestHandler):
 def log_message(self,*_):pass
 def copyfile(self,*a):
  try:super().copyfile(*a)
  except (BrokenPipeError,ConnectionResetError):pass
args=['--no-sandbox','--no-zygote','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']
options={'args':args}
if os.getenv('KM_CHROMIUM'):options['executable_path']=os.environ['KM_CHROMIUM']
with ThreadingHTTPServer(('127.0.0.1',0),partial(H,directory=assets)) as server,sync_playwright() as pw:
 threading.Thread(target=server.serve_forever,daemon=True).start();url=f'http://127.0.0.1:{server.server_port}/'
 with pw.chromium.launch(**options) as browser:
  for cls in os.getenv('KM_HELM_CLASSES','sovalye,cadi').split(','):
   with browser.new_context(viewport={'width':851,'height':393},has_touch=True,is_mobile=True,service_workers='block',user_agent='Mozilla/5.0 (Linux; Android 14; Pixel) AppleWebKit/537.36 Chrome/130.0.0.0 Mobile Safari/537.36') as c:
    c.route('**/*',lambda r:r.continue_() if r.request.url.startswith(url) and ('/assets/' not in r.request.url or any('/assets/'+folder+'/' in r.request.url for folder in ['hero','anim','artbook','ui','season'])) else r.abort())
    c.route_web_socket('**/*',lambda _:None)
    c.add_init_script("""localStorage.setItem('km2set',JSON.stringify({q:'low',sound:false,startLoad473:false,blender170:true}));
     localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km_exp77','3');
     Element.prototype.requestFullscreen=()=>Promise.reject('test');""")
    page=c.new_page();errs=[];page.on('pageerror',lambda e:errs.append(str(e)))
    page.route(lambda u:u.split('?',1)[0]==url,lambda r:r.fulfill(body=fixed,content_type='text/html; charset=utf-8'))
    page.goto(url+'?lang=tr',wait_until='domcontentloaded',timeout=45000)
    ready=lambda s:page.wait_for_function('s=>helmQA540(s)',arg=s,timeout=30000)
    page.wait_for_function("typeof helmQA540==='function'");ready("!$('#bNew').disabled")
    ev=lambda s:page.evaluate('s=>helmQA540(s)',s)
    ev("render=()=>{};renderer.compile=()=>{};SHIP176.pass=1;SET.startLoad473=false;intro27Start=done=>{if(done)done();return true;};true")
    ev(f"startGame(newPlayer('{cls}','Miğfer Provası',0),false);true")
    ready(f"MODE==='play'&&P?.cls==='{cls}'&&!!P.rig?.kg170")
    out=ev("""(()=>{if(IN27.on)end27();
     const K=P.rig.kg170,H=KMHELM540.head(K);if(!H)return {head:false};
     const prior=new THREE.Group();prior.name=P.cls==='cadi'?'emanet520_cad-hilal':'emanet520_sov-can';const before=prior.layers.mask;K.parts.kg_helm.parent.add(prior);
     const it=P.eq.helm=makeGear(10,1,'helm');delete it.cls;it.unid=false;
     const opt=KMHELM540.options(P.cls,it),o=[];
     for(const d of opt){
      const g=KMHELM540.fit(d,H),s=new THREE.Box3().setFromObject(g).getSize(new THREE.Vector3()).divide(H.size);
      const yg=[.41,.51,.58];const ray=new THREE.Raycaster(),hits=[];
      for(const f of yg){
       ray.set(new THREE.Vector3(H.mid.x,H.box.min.y+H.size.y*f,H.box.max.z+.3),new THREE.Vector3(0,0,-1));
       hits.push(ray.intersectObject(g,true).some(hit=>hit.point.z>H.box.max.z-.011));
      }
      o.push({id:d.id,s:s.toArray(),hits});KMHELM540.dispose(g);
     }
     eq170(P.rig,K);
     const old=K.parts.kg_helm.layers.mask;
     const choice=opt[opt.length-1];SEL={src:'eq',slot:'helm',it};PANEL='inv';
     const ui=tipFull(SEL).includes('data-helm540');PANEL=null;const raw=JSON.stringify(it);
     KMHELM540.select(P.cls,it,choice.id);eq170(P.rig,K);
     const live=K.s.getObjectByName('km-helm540-'+choice.id),attached=live?.parent?.parent===H.bone;
     const same=raw===JSON.stringify(it),hide=K.parts.kg_helm.layers.mask===0&&prior.layers.mask===0&&prior.visible,skin=H.skin.visible;
     K.s.updateWorldMatrix(true,true);K.s.updateMatrixWorld(true);
     const v=new THREE.Vector3(),g=H.skin.geometry,j=g.getAttribute('skinIndex'),w=g.getAttribute('skinWeight'),a=g.getAttribute('position');
     const idx=H.skin.skeleton.bones.indexOf(H.bone);
     let err=null;
     for(let z=0;z<a.count;z++)if(j.getX(z)===idx&&w.getX(z)>.999){
      const bound=H.skin.boneTransform(z,v.fromBufferAttribute(a,z)).applyMatrix4(H.skin.matrixWorld).clone();
      const made=live.parent.localToWorld(v.fromBufferAttribute(a,z).clone());err=bound.distanceTo(made);break;
     }
     KMHELM540.select(P.cls,it,'');eq170(P.rig,K);
     const restored=!K.s.getObjectByName('km-helm540-'+choice.id)&&K.parts.kg_helm.layers.mask===old&&prior.layers.mask===before&&prior.visible;prior.removeFromParent();
     return {head:H.size.toArray(),o,attached,hide,skin,same,restored,ui,err};})()""")
    assert len(out['o'])==30,out
    assert all(out[k] for k in ['attached','hide','skin','same','restored','ui']),{k:v for k,v in out.items() if k!='o'}
    assert out['err'] is not None and out['err']<1e-5,out['err']
    assert all(max(row['s'][0],row['s'][2])<=1.6 and row['s'][1]<=1.82 for row in out['o']),out['o']
    assert not errs,errs
    print(cls,{k:v for k,v in out.items() if k!='o'},flush=True)
    print([(r['id'],[round(v,2) for v in r['s']],r['hits']) for r in out['o']],flush=True)
