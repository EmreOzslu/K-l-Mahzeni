#!/usr/bin/env python3
"""R147 actual rel17 and olSk17 skin/outline pixel fixture, local only."""
import argparse, json, pathlib, re, sys, hashlib
from playwright.sync_api import sync_playwright
p=argparse.ArgumentParser();p.add_argument('repo',type=pathlib.Path);p.add_argument('baseline',type=pathlib.Path);p.add_argument('candidate',type=pathlib.Path);p.add_argument('--chrome',required=True);p.add_argument('--out',type=pathlib.Path,required=True);a=p.parse_args();sys.path.insert(0,str(a.repo/'tools'));import build
core=build.vendor_script(re.match(r'<script src="([^"]+)"[^>]*></script>','<script src="https://cdn.jsdelivr.net/npm/three@0.147.0/build/three.min.js"></script>')).removeprefix('<script>').removesuffix('</script>')
def extract(f):
 s=f.read_text();return s[s.index('function flat17('):s.index('/* indeksli kopya:')]+s[s.index('function rel17('):s.index('/* kabuk için geometrileri')]+s[s.index('function olSk17('):s.index('{const _ol=outline;')]
CODE=r'''source=>{const T=THREE,r=new T.WebGLRenderer({antialias:false,alpha:false});r.setSize(128,96);r.setPixelRatio(1);r.debug.checkShaderErrors=true;const gl=r.getContext(),frames=[],scene=new T.Scene(),cam=new T.PerspectiveCamera(42,128/96,.1,30);cam.position.set(0,1.6,7);cam.lookAt(0,.4,0);
const F=new Function('THREE','FPS17',source+'return {rel17,olSk17};')(T,{olm:{}}),L=[],bones=[];for(let i=0;i<8;i++){let g=i%2?new T.SphereGeometry(.3,12,8):new T.BoxGeometry(.4,.65,.38,2,3,2);if(i===3||i===5){let P=g.attributes.position,N=g.attributes.normal,a=new Int16Array(P.count*6);for(let j=0;j<P.count;j++)for(let k=0;k<3;k++){a[j*6+k]=Math.round(P.array[j*3+k]*16000);a[j*6+3+k]=Math.round(N.array[j*3+k]*32767);}let b=new T.InterleavedBuffer(a,6);g.setAttribute('position',new T.InterleavedBufferAttribute(b,3,0,true));g.setAttribute('normal',new T.InterleavedBufferAttribute(b,3,3,true));}if(i===7)g=g.toNonIndexed();let rel=new T.Matrix4().compose(new T.Vector3((i%4-1.5)*.62,Math.floor(i/4)*.85,0),new T.Quaternion().setFromEuler(new T.Euler(.1*i,.2*i,0)),new T.Vector3(i===4?-1:1,1,.8));L.push({g,rel,bi:i});bones.push(new T.Bone());scene.add(bones[i]);}
const g=F.rel17(L),m=F.olSk17(0xf1bd73,.025),sm=new T.SkinnedMesh(g,m);sm.frustumCulled=false;scene.add(sm);scene.updateMatrixWorld(true);sm.bind(new T.Skeleton(bones),sm.matrixWorld);for(let j=0;j<12;j++){for(let i=0;i<bones.length;i++){bones[i].position.set(Math.sin(j*.2+i)*.06,Math.cos(j*.3+i)*.08,Math.sin(j*.17+i)*.04);bones[i].rotation.z=Math.sin(j*.12+i)*.2;}r.render(scene,cam);let px=new Uint8Array(128*96*4);gl.readPixels(0,0,128,96,gl.RGBA,gl.UNSIGNED_BYTE,px);frames.push({rgba:[...px],draw:r.info.render.calls,triangles:r.info.render.triangles,error:gl.getError()});}const memory={...r.info.memory},programs=r.info.programs.length;g.dispose();m.dispose();sm.skeleton.dispose();r.dispose();r.forceContextLoss();return {frames,memory,programs};}'''
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=a.chrome,args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-background-networking']);rows=[]
 for f in (a.baseline,a.candidate):
  q=b.new_page();err=[];console=[];q.on('pageerror',lambda _:err.append('pageerror'));q.on('console',lambda msg:console.append(msg.type) if msg.type=='error' else None);q.add_script_tag(content=core);r=q.evaluate(CODE,extract(f));r['errors']=err;r['console']=console;rows.append(r);q.close()
 b.close()
A,B=rows;equal=A==B;n=0;visible=0
for row in rows:
 for f in row['frames']:
  px=bytes(f.pop('rgba'));f['hash']=hashlib.sha256(px).hexdigest();f['visible_rgb']=sum(x!=0 for i,x in enumerate(px) if i%4!=3)
n=12*128*96*4;visible=sum(f['visible_rgb']>0 for f in A['frames']);res={'equal':equal,'pixel_bytes':n,'visible_frames':visible,'rows':rows};a.out.write_text(json.dumps(res,indent=2));print({k:v for k,v in res.items() if k!='rows'});assert equal and visible==12 and not A['errors'] and not A['console'] and all(f['error']==0 for f in A['frames'])
