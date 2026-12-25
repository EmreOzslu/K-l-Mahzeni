#!/usr/bin/env python3
"""Real loading-card + native shield stage A/B; no external network/user data.
KM_CHROME=/path/chromium python3 tools/tests/fps_shield754_web.py BASE CANDIDATE
"""
import json, os, sys
from pathlib import Path
import p45_reconcile_paired96_web as p
p.SETUP=p.SETUP.replace('renderer.compile=()=>{};render=()=>{};','')
mobile='--mobile' in sys.argv
if mobile:p.SETUP=p.SETUP.replace("newPlayer('sovalye'","newPlayer('cadi'")
p.FLOOR=p.FLOOR.replace('HAZIR297.kur(null);','').replace('reset49(49024);',r'''
window.shieldLinks754=[];window.shieldStage754='loading';
{const gl=renderer.getContext(),get=gl.getAttachedShaders,src=gl.getShaderSource,link=gl.linkProgram;
gl.linkProgram=function(pr){const ss=get.call(gl,pr).map(sh=>src.call(gl,sh));const f=ss.find(s=>s.includes('k=smoothstep(.80,.97,k)')||s.includes('float cz=(1.-smoothstep(.0,.06'));
if(f)shieldLinks754.push([shieldStage754,f.includes('k=smoothstep(.80,.97,k)')?'690':'841']);return link.apply(this,arguments);};}
reset49(49024);''')
p.FIGHT=p.FIGHT.replace('let spawned=0;', "shieldStage754='spawn';let spawned=0;")
p.BENCH=r"""(()=>{const gl=renderer.getContext(),res={warmErrors:[],errors:[],links:shieldLinks754,
load:AKICI754.S.asama,loadMs:AKICI754.S.toplam,stages:[],pixels:[]};
const e=Z.enemies.find(e=>!e.dead&&e.rig&&!e.shieldM&&Math.hypot(e.x-P.x,e.z-P.z)<14);
if(!e)throw Error('no actual enemy for shield test');
const oldEnemies=Z.enemies,oldTime=SB830.zaman.value,prev=renderer.getRenderTarget();
const k690=XTICK.find(f=>f.toString().includes('q.userData.n690')),k841=XTICK.find(f=>f.toString().includes('m.userData.k841'));
if(!k690||!k841)throw Error('native shield callbacks missing');
const rt=new THREE.WebGLRenderTarget(128,128),sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(45,1,.1,20);cam.position.set(0,0,4);
Z.enemies=[e];e.rise=0;e.ail.frozen=100;e.ail.stunned=0;e.kb=[0,0];e.dead=0;e.shieldT=2.5;
reset49(49026);T=100;SB830.zaman.value=1.25;const origHp=e.hp;
try{
 shieldStage754='shield690';updateEnemies(1/60);if(!e.shieldM?.visible)throw Error('native enemy shield missing');k690(1/60);
 for(const kind of ['690','841']){
  if(kind==='841'){shieldStage754='shield841';k841(.31);}
  const m=e.shieldM.material;if(!m.isShaderMaterial||m.fragmentShader.length!==(kind==='690'?189:416))throw Error('native shield '+kind);
  const mesh=new THREE.Mesh(e.shieldM.geometry,m);sc.add(mesh);renderer.setRenderTarget(rt);const t=performance.now();renderer.render(sc,cam);const ms=performance.now()-t;
  const bytes=new Uint8Array(128*128*4);renderer.readRenderTargetPixels(rt,0,0,128,128,bytes);renderer.setRenderTarget(prev);sc.remove(mesh);
  res.pixels.push([kind,Array.from(bytes)]);res.stages.push({kind,ms,draw:[renderer.info.render.calls,renderer.info.render.triangles],rgb:m.uniforms.c.value.toArray(),size:e.shieldM.scale.toArray(),shield:e.shieldT,hp:e.hp,visible:e.shieldM.visible,root:e.shieldM.parent===e.rig.root,rng:qaRand49});
  const er=gl.getError();if(er)res.errors.push(er);
 }
 e.shieldT=0;updateEnemies(1/60);
 res.after={hp:e.hp,origHp,visible:e.shieldM.visible,shield:e.shieldT,rng:qaRand49};
}finally{Z.enemies=oldEnemies;SB830.zaman.value=oldTime;renderer.setRenderTarget(prev);rt.dispose();}
return res;})()"""
chrome=os.environ.get('KM_CHROME') or os.environ.get('KM_CHROMIUM')
with p.sync_playwright() as pw,pw.chromium.launch(executable_path=chrome,args=['--no-sandbox','--no-zygote','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']) as b:
    class Mobile:
        def new_context(self,**kw):
            return b.new_context(**(kw|{'viewport':{'width':740,'height':360},'device_scale_factor':2,'is_mobile':True,'has_touch':True}))
    browser=Mobile() if mobile else b
    f,a=p.run(browser,Path(sys.argv[1]).resolve());_,c=p.run(browser,Path(sys.argv[2]).resolve(),f)
for label,r in [('A',a),('B',c)]:
    print(label,'load',r['loadMs'],'links',r['links'],'pixels',[(x[0],len(x[1]),sum(x[1])) for x in r['pixels']],flush=True)
out=Path(os.environ.get('SHIELD_OUT','/tmp/shield754.json'));out.write_text(json.dumps({'A':a,'B':c}))
assert a['after']==c['after'], 'state/RNG mismatch'
assert [{k:v for k,v in f.items() if k!='ms'} for f in a['stages']]==[{k:v for k,v in f.items() if k!='ms'} for f in c['stages']], 'shield/draw parity'
assert a['pixels']==c['pixels'] and a['pixels'], 'native pixel parity'
assert {s for ph,s in a['links'] if ph.startswith('shield')} == {'690','841'}, 'baseline must show both late links'
assert {s for ph,s in c['links'] if ph=='loading'} == {'690','841'}, 'both native programs must be warmed'
assert not [x for x in c['links'] if x[0].startswith('shield')], 'late link remains'
print('PASS: native shield frame, state, RNG, draw, and pixel parity; no late links')
