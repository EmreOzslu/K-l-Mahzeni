"""Same camera, hero, frame, warning and static batches. Enable KM_524_PROOF for local WebGL captures."""
import os,threading,base64,json,hashlib
from functools import partial
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from pathlib import Path
from playwright.sync_api import sync_playwright

root=Path(os.getenv('KM_524_ROOT',str(Path(__file__).resolve().parents[2])))
src=Path(os.getenv('KM_524_PART',str(root/'src/js')))
assets=Path(os.getenv('KM_BOSS_ASSET_ROOT',str(root)))
profile=os.getenv('KM_524_Q','mid')
assert profile in ('low','mid','high')
page=(root/'index.html').read_text()
mod=(src/'x/524_ocak_isigi.js').read_text().strip()
shader=(src/'dunya/99zzz_tex12.js').read_text().strip()
print('index',hashlib.sha1(b'blob '+str(len(page.encode())).encode()+b'\0'+page.encode()).hexdigest())
assert page.count(mod)==1 and page.count(shader)==1
i=page.rfind('})();')
page=page[:i]+'''
window.occQA=s=>eval(s);
const realBake524=ocak524;
ocak524=function(z,t){
 if(z?.kind!=='dungeon')return realBake524(z,t);
 const M=ACTMAT[z.act], walls=z.group.children.filter(o=>o.isInstancedMesh&&o.instanceColor&&(o.material===M.wall||o.material===M.cap));
 const d=t.image.data;
 const grab=()=>[d.slice(),...walls.map(o=>o.instanceColor.array.slice())];
 const old=grab(),time=performance.now();realBake524(z,t);const ms=performance.now()-time,now=grab();
 window.snap524={old,now,ms,swap(fresh){const arr=fresh?now:old;d.set(arr[0]);t.needsUpdate=true;
 walls.forEach((o,i)=>{o.instanceColor.array.set(arr[i+1]);o.instanceColor.needsUpdate=true;});}};
};
''' +page[i:]
class H(SimpleHTTPRequestHandler):
 def log_message(self,*_):pass
 def copyfile(self,*a):
  try:super().copyfile(*a)
  except (BrokenPipeError,ConnectionResetError):pass
opts={'args':['--no-sandbox','--no-zygote','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--renderer-process-limit=2']}
if os.getenv('KM_CHROMIUM'):opts['executable_path']=os.environ['KM_CHROMIUM']
with ThreadingHTTPServer(('127.0.0.1',0),partial(H,directory=assets)) as http,sync_playwright() as w:
 threading.Thread(target=http.serve_forever,daemon=True).start()
 url=f'http://127.0.0.1:{http.server_port}/'
 with w.chromium.launch(**opts) as b:
  ua='Mozilla/5.0 (Linux; Android 14; Pixel 7) AppleWebKit/537.36 Chrome/130.0.0.0 Mobile Safari/537.36'
  with b.new_context(viewport={'width':851,'height':393},has_touch=True,is_mobile=True,user_agent=ua,service_workers='block') as c:
   def permit(r):
    s=r.request.url
    return s.startswith("blob:"+url) or s.startswith(url) and ('/assets/' not in s or any(k in s for k in ('/assets/hero/','/assets/anim/','/assets/tex/','/assets/hareket/','/assets/ic12/')))
   c.route('**/*',lambda r:r.continue_() if permit(r) else r.abort())
   c.route_web_socket('**/*',lambda _:None)
   p=c.new_page();errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
   p.on('console',lambda msg:errors.append(msg.text[:440]) if 'Shader Error' in msg.text or 'VALIDATE_STATUS' in msg.text else None)
   p.route(url+'?lang=tr',lambda r:r.fulfill(body=page,content_type='text/html; charset=utf-8'))
   p.add_init_script("""const raf524=requestAnimationFrame.bind(window);requestAnimationFrame=cb=>cb.name==='loop'?0:raf524(cb);
    localStorage.setItem('km2set',JSON.stringify({q:'QUALITY',sound:false,tex12:true}));
    localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km_exp77','3');
    Element.prototype.requestFullscreen=()=>Promise.reject('test');""".replace('QUALITY',profile))
   p.goto(url+'?lang=tr',wait_until='domcontentloaded',timeout=70000)
   p.wait_for_function("()=>typeof occQA==='function'")
   ev=lambda s:p.evaluate('s=>occQA(s)',s)
   ev("SHIP176.pass=1;SET.k21cin=false;window.render524=render;render=()=>{};renderer.compile=()=>{};true")
   p.locator('#bNew').click(timeout=20000);p.locator('#cName').fill('Neris')
   p.locator('#cGo').evaluate('el=>el.onclick()')
   wait=lambda expr:p.wait_for_function('expr=>occQA(expr)',arg=expr,polling=150,timeout=48000)
   wait("MODE==='play'&&Z===TOWN&&P.cls==='sovalye'&&!!P.rig?.kg170")
   print('town',ev("[MOBILE,QL,TX12.on,TOWN.gao13?.image?.data[3],typeof realFloor]"))
   ev("seeded(84301,()=>enterFloor(1,4242));true")
   wait("Z.kind==='dungeon'&&Z.floor===1&&!!Z.gao13")
   print('dungeon',ev("[Z.act,Z.W,Z.H,Z.floor,Z.reg9?.T?.k,Z.lights.length,Z.start,ACTMAT[0].floor[0].map?.image?.src,TX12.gao.value===Z.gao13,typeof snap524,Z.gao13.image.data[3]]"))
   wait("ACTMAT[0].floor[0].map.image?.width>0&&ACTMAT[0].wall.map.image?.width>0&&!!P.rig?.kg170")
   p.wait_for_timeout(350)
   data=ev("""(()=>{
    const {old,now,ms}=snap524;
    let walls=0,changed=0,maxR=0,minR=255,hot=0,cold=0;
    for(let k=0;k<now[0].length;k+=4){
     if(old[0][k]!==now[0][k])throw Error('AO changed');
     const r=now[0][k+1],b=now[0][k+3];
     if(b<255)changed++;
     if(Z.grid[k>>2]===0){if(r>b)hot++;if(r<b)cold++;maxR=Math.max(maxR,r);minR=Math.min(minR,r);}
    }
    for(let j=1;j<now.length;j++)if(now[j].some((v,i)=>v!==old[j][i]))walls++;
    for(let i=0;i<10;i++)lbTick10(.2);
    updatePlayerVisual(1/60);updateCamera(.1,true);updateLights(.1,0);terPass10();
    const e=tele({shape:'circle',own:'e',x:P.x+1.7,z:P.z+.8,r:1.04,delay:2,dmg:1});
    e.fill.scale.setScalar(.65);
    window.draw524=(fresh,warning)=>{
     snap524.swap(fresh);e.g.visible=warning;
     renderer.render(scene,camera);const I=renderer.info;
     const info=[I.render.calls,I.render.triangles,I.memory.textures,I.programs.length,LP.length,Z.lights.length,renderer.getContext().getError()];
     const gl=renderer.getContext(),w=gl.drawingBufferWidth,h=gl.drawingBufferHeight,px=new Uint8Array(w*h*4);
     gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,px);
     let sum=0,hots=0,crush=0;
     for(let i=0;i<px.length;i+=4){
      const L=px[i]*.2126+px[i+1]*.7152+px[i+2]*.0722;
      sum+=L;
      if(L<8)crush++;if(L>=245)hots++;
     }
     return {info,luma:[sum/(w*h),crush,hots],warning:[e.fill.material.opacity,e.fill.material.color.getHex(),e.g.position.toArray()],image:renderer.domElement.toDataURL('image/jpeg',.94)};
    };
    return {ms,changed,hot,cold,minR,maxR,walls,W:Z.W,H:Z.H,actor:[P.x,P.z],camera:camera.position.toArray(),warning:[e.fill.material.opacity,e.fill.material.color.getHex(),e.g.position.toArray()]};
   })()""")
   print('fields',data);warning=data['warning']
   assert data['hot']>0 and data['cold']>0 and data['walls']>0 and data['changed']==data['W']*data['H']
   # Keep both renders in one JS turn. Otherwise an asynchronously decoded
   # texture can change the renderer counters between Playwright round trips.
   shots=ev("(()=>{draw524(false,true);return {old:draw524(false,true),new:draw524(true,true)}})()")
   for name,s in shots.items():
    print(name,s['info'],s['luma']);assert s['warning']==warning
    if os.getenv('KM_524_PROOF'):
     data=base64.b64decode(s['image'].split(',')[1])
     Path(os.environ['KM_524_PROOF'],profile+'_'+name+'.jpg').write_bytes(data)
   assert shots['old']['image']!=shots['new']['image']
   assert .78 < shots['new']['luma'][0]/shots['old']['luma'][0] < 1.10
   assert shots['new']['luma'][2]<=shots['old']['luma'][2]+100
   assert shots['old']['info']==shots['new']['info'] and shots['new']['info'][-1]==0
   assert not errors,errors
   print('WebGL',profile,'OK')
