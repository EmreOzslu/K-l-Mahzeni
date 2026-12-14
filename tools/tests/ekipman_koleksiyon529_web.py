"""All 560 catalogue records map to finite real meshes; preview uses the game renderer."""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright
page=(Path(__file__).resolve().parents[2]/'index.html').read_text()
i=page.rfind('})();');page=page[:i]+'window.modelQA529=s=>eval(s);'+page[i:]
url='http://127.0.0.1:37305/?lang=tr'
opt={'args':['--no-sandbox','--no-zygote','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}
if os.getenv('KM_CHROMIUM'):opt['executable_path']=os.environ['KM_CHROMIUM']
with sync_playwright() as w,w.chromium.launch(**opt) as b:
 with b.new_context(viewport={'width':851,'height':393},is_mobile=True,has_touch=True,service_workers='block') as c:
  c.route('**/*',lambda r:r.fulfill(body=page,content_type='text/html; charset=utf-8') if r.request.url==url else r.abort())
  c.route_web_socket('**/*',lambda _:None)
  p=c.new_page();errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
  p.add_init_script("""localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');
   const raf=requestAnimationFrame.bind(window);window.requestAnimationFrame=cb=>cb.name==='loop'?0:raf(cb);""")
  p.goto(url,wait_until='domcontentloaded',timeout=45000)
  p.wait_for_function("typeof modelQA529==='function'")
  run=lambda s:p.evaluate('s=>modelQA529(s)',s)
  result=run("""(()=>{const ids=new Set(),counts={},T=THREE,cap=renderer.getContext().getParameter(renderer.getContext().MAX_TEXTURE_SIZE); 
   for(const cls of ['sovalye','cadi']){
    const n=KMEQUIP200.list(cls);
    const l=(cls==='sovalye'?OCAK451.designs:CADI452.registry).map(q=>KMEQUIP200.get('old-'+cls+'-'+q.slot+'-'+(q.level||q.il)+'-'+q.f));
    if(n.length!==130||l.length!==150||!l.every(Boolean))throw Error(cls);
    let tris=0;const maps=new Set();for(const e of [...n,...l]){
     if(ids.has(e.id))throw Error(e.id);ids.add(e.id);const g=e.make();const b=new T.Box3().setFromObject(g);
     if(b.isEmpty()||!Number.isFinite(b.min.x+b.min.y+b.min.z+b.max.x+b.max.y+b.max.z))throw Error(e.id);
     g.traverse(m=>{if(m.isMesh){const a=m.geometry.attributes.position;if(!a.array.every(Number.isFinite))throw Error(e.id);tris+=(m.geometry.index?.count||a.count)/3;
      if(m.material?.map?.image&&!maps.has(m.material.map)){const tex=m.material.map;maps.add(tex);
       const im=tex.image.getContext('2d').getImageData(0,0,64,64).data;
       let min=255,max=0;for(let i=0;i<im.length;i+=4){if(im[i+3]!==255)throw Error('empty texture '+tex.name);min=Math.min(min,im[i]);max=Math.max(max,im[i]);}
       if(min<60||max-min<8)throw Error('non-varied texture '+tex.name+':'+min+'/'+max);
      }
      if(!e.legacy&&e.tier<=2&&m.material?.emissiveIntensity>0)throw Error('low-tier glow '+e.id);
      m.geometry.dispose();}});
    }
    counts[cls]=[n.length,l.length,tris,maps.size];if(maps.size<5)throw Error('missing material textures');
   }
   const host=document.createElement('div');document.body.appendChild(host);
   const before=renderer.getRenderTarget(),v=renderer.getViewport(new T.Vector4()).toArray().join(','),c=renderer.getScissorTest(),result=[];
   for(const id of ['knight-armor-0-0','witch-weapon-7-4','sovalye-legs-1-2','cadi-boots-2-4','old-cadi-helm-100-4','old-sovalye-weapon-70-0']){
    let dispose=KMEQUIP200.show(id,host);const canvas=host.querySelector('canvas'); canvas.id='probe529';
    const h=canvas.getContext('2d'),p=h.getImageData(0,0,canvas.width,canvas.height).data,bg=p.slice(0,3);let colored=0,hi=0;
    for(let i=0;i<p.length;i+=4){const d=Math.abs(p[i]-bg[0])+Math.abs(p[i+1]-bg[1])+Math.abs(p[i+2]-bg[2]);if(d>16)colored++;if(d>70)hi++;}
    result.push([id,colored,hi,renderer.getContext().getError()]);dispose();if(host.children.length)throw Error('preview cleanup');
   }
   host.remove();return {counts,ids:ids.size,result,restored:renderer.getRenderTarget()===before&&renderer.getViewport(new T.Vector4()).toArray().join(',')===v&&renderer.getScissorTest()===c};
  })()""")
  assert result['ids']==560 and result['restored'],result
  assert all(k[1]>550 and k[2]>150 and not k[3] for k in result['result']),result
  assert not errors,errors
  print(result,flush=True)
