#!/usr/bin/env python3
"""Real patched r147 particle draw fixture, exact sync RGBA comparison."""
import argparse,json,pathlib,re,sys,hashlib
from playwright.sync_api import sync_playwright
a=argparse.ArgumentParser();a.add_argument('repo',type=pathlib.Path);a.add_argument('baseline',type=pathlib.Path);a.add_argument('candidate',type=pathlib.Path);a.add_argument('--chrome',required=True);a.add_argument('--out',type=pathlib.Path,required=True);args=a.parse_args()
sys.path.insert(0,str(args.repo/'tools'));import build
m=re.match(r'<script src="([^"]+)"[^>]*></script>','<script src="https://cdn.jsdelivr.net/npm/three@0.147.0/build/three.min.js"></script>')
core=build.vendor_script(m).removeprefix('<script>').removesuffix('</script>')
def extract(p):
 s=p.read_text();a=s.index('function obscuringSpark610(');b=s.index('const PA=new PSys',a);return s[a:b]
CODE=r"""(source)=>{
 const T=THREE,r=new T.WebGLRenderer({antialias:false,alpha:false});r.setSize(128,96);r.setPixelRatio(1);r.outputEncoding=T.sRGBEncoding;r.toneMapping=T.ACESFilmicToneMapping;r.debug.checkShaderErrors=true;
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(45,128/96,.1,30);camera.position.set(0,2,6);camera.lookAt(0,0,0);
 const P={x:0,z:0};let fade=true,state=85401,count=0;const rng=()=>{count++;state=(Math.imul(state,1664525)+1013904223)>>>0;return state/4294967296;};
 const F=new Function('scene','camera','P','activeContrast610','pick',source+'\nlet PA;return {PSys,asPA:p=>PA=p};')(scene,camera,P,()=>fade,a=>a[Math.floor(rng()*a.length)]);
 const p=new F.PSys(96,true);F.asPA(p);p.mat.uniforms.scale.value=80;const gl=r.getContext(),frames=[];
 for(let j=0;j<18;j++){
  fade=j%3!==0;for(let i=0;i<19;i++){const range=(a,b)=>a+rng()*(b-a);p.emit(range(-1.4,1.4),range(.05,1.7),range(-.7,.7),range(-.3,.3),range(-.2,.4),range(-.2,.2),i%9===0?0:range(.08,.75),range(.03,.13),[rng(),rng(),rng()],range(0,1),range(0,.4),range(0,.3),range(.3,1),i%2===0);}
  p.update(j%5===0?.09:1/60);if(j===8)p.clear();r.render(scene,camera);const px=new Uint8Array(128*96*4);gl.readPixels(0,0,128,96,gl.RGBA,gl.UNSIGNED_BYTE,px);
  frames.push({j,rgba:[...px],draw:r.info.render.calls,points:r.info.render.points,range:[p.geo.drawRange.start,p.geo.drawRange.count],alive:p.alive,error:gl.getError(),rng:[state,count]});
 }
 const memory={...r.info.memory},programs=r.info.programs.length;p.geo.dispose();p.mat.dispose();r.dispose();r.forceContextLoss();return {frames,memory,programs};
}"""
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=args.chrome,args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-background-networking']);rows=[]
 for f in [args.baseline,args.candidate]:
  p=b.new_page();errs=[];p.on('pageerror',lambda _:errs.append('pageerror'));p.add_script_tag(content=core);r=p.evaluate(CODE,extract(f));r['errors']=errs;rows.append(r);p.close()
 b.close()
A,B=rows;exact=all(a['rgba']==b['rgba'] for a,b in zip(A['frames'],B['frames']));n=sum(len(a['rgba']) for a in A['frames']);states=True;visible=0
for q in (A,B):
 for f in q['frames']:
  v=f.pop('rgba');f['hash']=hashlib.sha256(bytes(v)).hexdigest();f['nonzero_rgb']=sum(x!=0 for i,x in enumerate(v) if i%4!=3)
states=A==B;visible=sum(f['nonzero_rgb']>0 for f in A['frames'])
out={'pixel_equal':exact,'compared_bytes':n,'all_state_equal':states,'visible_frames':visible,'rows':rows}
args.out.write_text(json.dumps(out,indent=2));print(json.dumps({k:v for k,v in out.items() if k!='rows'}));assert exact and states and visible>0 and not A['errors'] and all(f['error']==0 for f in A['frames'])
