#!/usr/bin/env python3
"""Real game floor, native enemy marker callback and WebGL buffer/pixel parity.
Usage: KM_CHROMIUM=... python3 tools/tests/fps_indicator772_web.py BASE CANDIDATE
Synthetic hero and no live network. Desktop and mobile software GL; not device FPS.
"""
import inspect, json, os, sys, hashlib
from pathlib import Path
import p45_reconcile_paired96_web as p

p.SETUP=p.SETUP.replace('renderer.compile=()=>{};render=()=>{};','')
p.FLOOR=p.FLOOR.replace('HAZIR297.kur(null);','')
p.BENCH=r"""(()=>{
const tick=XTICK.find(f=>String(f).includes('govde();tara();iz(dt)'));
if(!tick)throw Error('native marker hook not found');
T=100;const initialRng=qaRand49;tick(1/60);let im=scene.getObjectByName('iz772');const afterInitial=qaRand49;
if(!im||im.count<1)throw Error('no actual markers');
const gl=renderer.getContext(),buf=im.instanceMatrix.array.buffer,sub=gl.bufferSubData;
let bytes=0,calls=0;gl.bufferSubData=function(t,d,a,o,n){if(a.buffer===buf){bytes+=n===undefined?a.byteLength:n*a.BYTES_PER_ELEMENT;calls++;}return sub.apply(this,arguments)};
const sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(48,1,.1,100),rt=new THREE.WebGLRenderTarget(128,128),old=renderer.getRenderTarget();
cam.position.set(P.x,16,P.z+10);cam.lookAt(P.x,0,P.z);
const beforeFrames=qaRand49;reset49(49026);
const rows=[],pixels=[],arrays=[],state=[],errors=[];
const enemy=Z.enemies.filter(e=>!e.dead&&!e.gone&&!e.ally&&e.pvp==null&&e.rig?.root.visible&&!(e.rise>0)&&!(e.rise35>0)&&(e.x-P.x)**2+(e.z-P.z)**2<=300);
if(enemy.length<10)throw Error('insufficient actual nearby enemies '+enemy.length);
const pos=enemy.map(e=>[e.x,e.z,e.r,e.dead,e.aggro,e.ail]);const kind=Z.kind;
for(let i=0;i<48;i++){
 T=100+i/60;
 // stationary, one moving marker, hidden/visible and skipped draws, then many moving.
 for(let k=0;k<enemy.length;k++){let e=enemy[k],v=pos[k];e.x=v[0]+(i>=8&&i<24&&k===5?i*.01:i>=32?((k%2)?i*.006:0):0);e.z=v[1];e.r=v[2];e.dead=i>=24&&i<28&&k%3===0?true:v[3];e.aggro=v[4];e.ail=v[5];}
 Z.kind=i===29||i===30?'town':kind;tick(1/60);
 if(i===10||i===11||i===25)continue;
 sc.add(im);renderer.setRenderTarget(rt);renderer.render(sc,cam);
 const a=new Uint8Array(128*128*4);renderer.readRenderTargetPixels(rt,0,0,128,128,a);
 pixels.push(Array.from(a));arrays.push(Array.from(new Uint8Array(buf)));
 state.push([im.count,im.visible,OKU772.S.iz,Array.from(im.geometry.attributes.aR.array),Array.from(im.geometry.attributes.aP.array),renderer.info.render.calls,renderer.info.render.triangles,qaRand49]);
 rows.push([i,bytes,calls]);bytes=calls=0;let er=gl.getError();if(er)errors.push(er);
 scene.add(im);
}
Z.kind=kind;for(let k=0;k<enemy.length;k++){let e=enemy[k];[e.x,e.z,e.r,e.dead,e.aggro,e.ail]=pos[k];}
renderer.setRenderTarget(old);rt.dispose();gl.bufferSubData=sub;
return {rows,pixels,arrays,state,errors,warmErrors:[],nearby:enemy.length,initialRng:[initialRng,afterInitial,beforeFrames]};
})()"""
source=inspect.getsource(p.run).replace('page.wait_for_timeout(1500)',"""page.wait_for_function("()=>__ev('AKICI754.bekleyen()===0')",timeout=90000);page.wait_for_timeout(4000)""")
for name,old,new in [('desktop','device_scale_factor=1','device_scale_factor=1'),('mobile','device_scale_factor=1','device_scale_factor=2,is_mobile=True,has_touch=True')]:
    if os.getenv('KM_PROFILE') not in (None,name): continue
    exec(source.replace(old,new),p.__dict__)
    with p.sync_playwright() as pw,pw.chromium.launch(executable_path=os.getenv('KM_CHROMIUM') or os.getenv('KM_CHROME'),args=['--no-sandbox','--no-zygote','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']) as b:
        f,a=p.run(b,Path(sys.argv[1]).resolve());_,c=p.run(b,Path(sys.argv[2]).resolve(),f)
    assert a['nearby']==c['nearby']
    # Loader/updatePlayerVisual can consume different RNG counts before
    # the measured hook; the hook and render-target preparation deltas must match.
    assert [a['initialRng'][i]-a['initialRng'][i-1] for i in (1,2)]==[c['initialRng'][i]-c['initialRng'][i-1] for i in (1,2)]
    for k in ('pixels','arrays','state'):
        if a[k]!=c[k]:
            for i,(x,y) in enumerate(zip(a[k],c[k])):
                if x!=y:
                    print('mismatch',k,i,[(j, (v if not isinstance(v,list) else v[:12]), (w if not isinstance(w,list) else w[:12])) for j,(v,w) in enumerate(zip(x,y)) if v!=w][:5],flush=True)
                    break
            raise AssertionError(k)
    assert len(set(bytes(x) for x in a['pixels']))>5
    before=sum(x[1] for x in a['rows']);after=sum(x[1] for x in c['rows'])
    assert before>after and all(x[1]==0 for x in c['rows'] if 1<=x[0]<8)
    print(json.dumps({'profile':name,'initial_rng':[a['initialRng'],c['initialRng']],'nearby':a['nearby'],'frames':len(a['rows']),'RGBA_bytes':len(a['pixels'])*128*128*4,'matrix_bytes_equal':len(a['arrays'])*64*64,'upload_bytes': [before,after], 'uploads':[sum(x[2] for x in a['rows']),sum(x[2] for x in c['rows'])],'stationary':[(x[0],x[1],y[1]) for x,y in zip(a['rows'],c['rows']) if 1<=x[0]<8],'pixels_sha':hashlib.sha256(b''.join(bytes(x) for x in a['pixels'])).hexdigest()},ensure_ascii=False),flush=True)
