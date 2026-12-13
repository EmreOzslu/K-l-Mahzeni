"""Ephemeral, local-only mobile Chromium test, including real GLB skins."""
import os,threading,json,base64
from pathlib import Path
from functools import partial
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from playwright.sync_api import sync_playwright

root=Path(__file__).resolve().parents[2]
class Handler(SimpleHTTPRequestHandler):
    def log_message(self,*_): pass
    def copyfile(self,*args):
        try: super().copyfile(*args)
        except (BrokenPipeError, ConnectionError): pass

probe=r"""(()=>{
 const orig=JSON.stringify(P.tempo418),original=P.eq.weapon;
 const rows=[],isKnight=P.cls==='sovalye',key=isKnight?'atkBase':'spBase';
 const eq={weapon:original,armor:makeGear(1,0,'armor'),helm:makeGear(1,0,'helm')};
 const plate=document.createElement('canvas');plate.width=840;plate.height=400;
 const ctx=plate.getContext('2d');
 function check(v,s){if(!v)throw Error(P.cls+' '+s);}
 check(original,'starter weapon');
 for(const level of [10,25,40,60,80,100]){
  const item=slot=>({...eq[slot],slot,kind:'gear',il:level,unid:false});
  const w=item('weapon'),prev=JSON.stringify(P.eq);
  const preview=previewStats09(w,'weapon',()=>ST[key]);
  check(prev===JSON.stringify(P.eq),'preview modified equipment');
  for(const slot of ['weapon','armor','helm'])P.eq[slot]=item(slot);
  calcStats();
  check(Math.abs(preview-ST[key])<.001,'preview mismatched stat '+preview+' '+ST[key]);
  const expect=bonus424(w);
  check(tipHTML(w).includes('+'+expect+' '),'missing tooltip');
  updateCamera(.1,true);updatePlayerVisual(1/60);const r=P.rig,K=r.kg170;
  eq170(r,K);
  const parts=K.finish424;
  check(parts,'no model '+JSON.stringify([r.kgc,MODE,P.rig===r,K===P.rig.kg170,Object.keys(K.parts),!!r.weapon,rank424(P.eq.weapon),eq170.toString().slice(0,90)]));
  let tris=0;
  for(const slot of ['weapon','armor','helm']){
   const m=parts[slot],g=m?.geometry;
   check(m?.visible&&m.parent,slot+' missing '+JSON.stringify([level,!!m,m?.visible,K.parts.kg_armor.visible,K.parts.kg_armor.skeleton?.bones.map(b=>b.name).slice(0,20),P.eq.armor?.slot,K.forged223?.armor?.visible]));
   check(g.attributes.position.array.every(Number.isFinite),slot+' NaN');
   if(m.isSkinnedMesh)check(g.attributes.skinIndex.array.every(i=>i<m.skeleton.bones.length),'binding');
   check(m.userData.rank424===rank424(w),'rank');
   tris+=g.index.count/3;
  }
  check(tris<=240,'triangle budget');
  const size=FINISH424.cache.size;
  for(let i=0;i<20;i++)eq170(r,K);
  check(size===FINISH424.cache.size,'repeated allocation');
  rows.push([level,expect,ST[key],tris]);
  if(level===10||level===100){
   const v=new THREE.Vector3();r.root.getWorldPosition(v);
   camera.position.set(v.x+1,v.y+1.96,v.z+4.05);camera.lookAt(v.x,v.y+1.36,v.z);
   camera.updateMatrixWorld();renderer.render(scene,camera);
   const canvas=renderer.domElement;
   const h=canvas.height;
   ctx.drawImage(canvas,(canvas.width-h)/2,0,h,h,level===10?0:420,0,420,400);
  }
 }
 check(rows[0][1]===1&&rows.at(-1)[1]===100,'curve');
 check(Math.abs(rows.at(-1)[2]-rows[0][2]-99)<.01,'live power '+JSON.stringify(rows));
 check(orig===JSON.stringify(P.tempo418),'drop clock');
 for(const slot in eq)P.eq[slot]=undefined;
 eq170(P.rig,P.rig.kg170);
 check(!Object.values(P.rig.kg170.finish424).some(o=>o.visible),'unequip');
 return {rows,plate:plate.toDataURL()};
})()"""
def run(browser,origin,cls):
    ctx=browser.new_context(viewport={'width':851,'height':393},has_touch=True,is_mobile=True,service_workers='block')
    ctx.route_web_socket('**/*',lambda ws:None)
    ctx.route('**/*',lambda r:r.continue_() if r.request.url.startswith(origin) else r.abort())
    page=ctx.new_page()
    errors=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.add_init_script("""const raf=window.requestAnimationFrame.bind(window);
    window.requestAnimationFrame=cb=>cb.name==='loop'?0:raf(cb);
    localStorage.setItem('km2set',JSON.stringify({q:'mid',sound:false}));
    localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km_exp77','3');
    Element.prototype.requestFullscreen=()=>Promise.reject('test');""")
    page.goto(origin+'?lang=tr',wait_until='domcontentloaded',timeout=80000)
    ev=lambda s:page.evaluate('s=>window.__ev(s)',s)
    ev("SET.k21cin=false;true")
    page.locator('#bNew').click()
    page.locator('#cName').fill('QA')
    card='#clsCards [data-cls="'+cls+'"]'
    page.wait_for_function("s=>typeof document.querySelector(s)?.onclick==='function'",arg=card,timeout=45000)
    page.locator(card).click()
    assert ev('SELCLS')==cls
    page.locator('#cGo').click()
    page.wait_for_function("""()=>!!document.querySelector('#shipIntro176 .shipSkip176')||
        __ev("MODE==='play'&&!SHIP176.active")""",polling=120,timeout=90000)
    if page.locator('#shipIntro176 .shipSkip176').count():
        page.locator('#shipIntro176 .shipSkip176').evaluate('el=>el.click()')
    page.wait_for_function("""()=>__ev("!!P?.rig?.kg170&&MODE==='play'")""",polling=150,timeout=90000)
    assert ev('P.cls')==cls
    result=ev(probe)
    print(cls,result['rows'],flush=True)
    if 'KM_SHOTS' in os.environ:
        (Path(os.environ['KM_SHOTS'])/(cls+'424.png')).write_bytes(base64.b64decode(result['plate'].split(',')[1]))
    assert not errors,errors[:4]
    ctx.close()

with ThreadingHTTPServer(('127.0.0.1',0),partial(Handler,directory=root)) as server,sync_playwright() as pw:
    threading.Thread(target=server.serve_forever,daemon=True).start()
    browser=pw.chromium.launch(executable_path=os.getenv('KM_CHROME'),args=['--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    for hero in ['cadi','sovalye']:
        run(browser,f'http://127.0.0.1:{server.server_port}/',hero)
    browser.close()
