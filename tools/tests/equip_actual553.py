"""Real GLB bind fit and preview/restore × two launch classes."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import os,threading
from playwright.sync_api import sync_playwright
root=Path(os.environ.get('KM_EQUIP_ROOT',Path(__file__).resolve().parents[2]))
assets=Path(os.environ.get('KM_BOSS_ASSET_ROOT',str(root)))
fixed=(root/'index.html').read_text();end=fixed.rfind('})();')
extra=Path(os.environ['KM_EQUIP_SOURCE']).read_text() if os.getenv('KM_EQUIP_SOURCE') else ''
if extra in fixed:extra=''
fixed=fixed[:end]+extra+"\nwindow.equipQA553=s=>eval(s);"+fixed[end:]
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
  for cls in os.getenv('KM_EQUIP_CLASSES','sovalye,cadi').split(','):
   with browser.new_context(viewport={'width':851,'height':393},has_touch=True,is_mobile=True,service_workers='block',user_agent='Mozilla/5.0 (Linux; Android 14; Pixel) AppleWebKit/537.36 Chrome/130.0.0.0 Mobile Safari/537.36 KulMahzeniAndroid/1') as c:
    c.route('**/*',lambda r:r.continue_() if r.request.url.startswith(url) and ('/assets/' not in r.request.url or any('/assets/'+folder+'/' in r.request.url for folder in ['hero','anim','artbook','ui','season'])) else r.abort())
    c.route_web_socket('**/*',lambda _:None)
    c.add_init_script('window.KMAndroid={vibrate(){},setOrientation(){}}')
    c.add_init_script("""localStorage.setItem('km2set',JSON.stringify({q:'low',sound:false,startLoad473:false,blender170:true}));
     localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km_exp77','3');
     Element.prototype.requestFullscreen=()=>Promise.reject('test');""")
    page=c.new_page();errs=[];page.on('pageerror',lambda e:errs.append(str(e)));page.on('console',lambda m:print('BROWSER',m.text,flush=True) if '170' in m.text or '553' in m.text or 'Shader Error' in m.text else None)
    page.route(lambda u:u.split('?',1)[0]==url,lambda r:r.fulfill(body=fixed,content_type='text/html; charset=utf-8'))
    page.goto(url+'?lang=tr',wait_until='domcontentloaded',timeout=45000)
    ready=lambda s:page.wait_for_function('s=>equipQA553(s)',arg=s,timeout=30000)
    page.wait_for_function("typeof equipQA553==='function'");ready("!$('#bNew').disabled")
    ev=lambda s:page.evaluate('s=>equipQA553(s)',s)
    ev("render=()=>{};renderer.compile=()=>{};SHIP176.pass=1;true")

    # Exercise the same startGame wrapper without unrelated creator/prologue gate.
    ev(f"startGame(newPlayer('{cls}','Donanım Provası',0),true);true")
    ready(f"MODE==='play'&&P?.cls==='{cls}'&&!!P.rig?.kg170")
    out=ev("""(()=>{if(IN27.on)end27();const K=P.rig.kg170;
     const [a,b]=seeded(0x553a55,()=>{let a,b;for(let n=0;n<160&&(!a||!b);n++){
      const it=makeGear(n%2?7:5,1,'armor');if(it.km222||it.uid||it.set||it.cadi452||it.cls&&it.cls!==P.cls||it.unid)continue;
      const def=baseOf(it.base)?.d;if(!a){a=it;continue;}if(a.base!==it.base&&baseOf(a.base)?.d!==def)b=it;
     }return [a,b]});if(!a||!b)throw Error('Fixture requires untagged contrasting drops');
     P.inv.push(a,b);
     const z=K.parts.kg_start_armor||K.parts.kg_armor;
     const first={visible:!!z.visible,id:z.material.id};
     openPanel('inv');
     return {a:a.id,b:b.id,first,ia:P.inv.indexOf(a),ib:P.inv.indexOf(b),stats:ST.armor};})()""")
    def equip(i,uid):
     if not ev("PANEL==='inv'"):ev("openPanel('inv');true")
     page.wait_for_function("!document.querySelector('#panel').classList.contains('gwait')")
     # This is the user's actual inventory data-i tile and Kuşan control.
     page.locator(f'#pBody [data-i="{i}"]').tap(timeout=15000)
     page.locator('#pBody [data-act="eq:armor"]').tap(timeout=15000)
     assert ev(f"P.eq.armor.id==={uid}&&SEL?.it?.id==={uid}"),ev("({want:P.eq.armor?.id,sel:SEL?.it?.id,mode:MODE,panel:PANEL})")
     ev("closePanel();true")
     try:ready("!!P.rig?.kg170?.parts.kg_armor.visible")
     except Exception:
      print('state',ev("({mode:MODE,panel:PANEL,cls:P.cls,it:P.eq.armor?.base,rig:!!P.rig?.kg170,armor:P.rig?.kg170?.parts?.kg_armor?.visible,fit:P.rig?.kg170?.parts?.kg_armor?.material?.userData?.defaultEquip553,stock:P.rig?.kg170?.parts?.kg_start_armor?.visible})"),flush=True)
      print('native exception',ev("(()=>{try{const r=P.rig;if(r.kg170)eq170(r,r.kg170);else att170(r,P.cls);return 'okay';}catch(e){return e.stack}})()"),flush=True)
      raise
     row=ev(r"""(()=>{const K=P.rig.kg170,r=K.parts.kg_armor;
       let color=null,compiled=false;
       if(r.material.userData.defaultEquip553){
        const sh={uniforms:{},vertexShader:'#include <common>\n#include <begin_vertex>',fragmentShader:'#include <common>\n#include <map_fragment>'};
        r.material.onBeforeCompile(sh);
        color=sh.uniforms.equipPigment553.value.getHexString();compiled=sh.fragmentShader.includes('diffuseColor.rgb=mix');
       }
       return {id:r.material.id,fit:!!r.material.userData.defaultEquip553,color,compiled,stats:ST.armor,tag:P.eq.armor.base,selected:SEL?.it?.id};})()""")
     return row
    # Guard against the first 550ms modal-tap protection.
    page.wait_for_function("!document.querySelector('#panel').classList.contains('gwait')")
    first=equip(out['ia'],out['a'])
    second=equip(ev(f"P.inv.findIndex(it=>it.id==={out['b']})"),out['b'])
    assert first['tag']!=second['tag']
    candidate='EQUIP553' in fixed
    assert first['fit']==second['fit']==candidate,(out,first,second)
    if candidate:assert first['id']!=second['id'] and first['color']!=second['color'] and first['compiled'] and second['compiled'],(first,second)
    ev("openPanel('inv');SEL={src:'eq',slot:'armor',it:P.eq.armor};renderPanel();true")
    page.wait_for_function("!document.querySelector('#panel').classList.contains('gwait')")
    page.locator('#pBody [data-act=\"uneq\"]').tap(timeout=15000)
    ev("closePanel();true")
    ready("!P.eq.armor")
    ready("!!P.rig?.kg170")
    r=ev("P.rig.kg170.parts.kg_armor.material.userData.defaultEquip553===true")
    assert not r, r
    assert not errs,errs
    print(cls, 'candidate' if candidate else 'baseline', out,first,second,flush=True)
