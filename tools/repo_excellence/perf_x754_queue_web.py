#!/usr/bin/env python3
"""Actual WebGL2 context loss/restore with exact x754 extracted queue/listeners."""
import argparse,json,pathlib,re,sys,hashlib
from playwright.sync_api import sync_playwright
a=argparse.ArgumentParser();a.add_argument('repo',type=pathlib.Path);a.add_argument('baseline',type=pathlib.Path);a.add_argument('candidate',type=pathlib.Path);a.add_argument('--chrome',required=True);a.add_argument('--out',type=pathlib.Path,required=True);args=a.parse_args()
sys.path.insert(0,str(args.repo/'tools'));import build
m=re.match(r'<script src="([^"]+)"[^>]*></script>','<script src="https://cdn.jsdelivr.net/npm/three@0.147.0/build/three.min.js"></script>')
core=build.vendor_script(m).removeprefix('<script>').removesuffix('</script>')
def extract(p):
 s=p.read_text()
 def cut(a,b):
  i=s.index(a);j=s.index(b,i);return s[i:j]
 listeners=[x.strip() for x in s.splitlines() if "renderer.domElement.addEventListener('webglcontext" in x and ('754' in x or 'webglcontextlost\',bosalt' in x)]
 return {'core':cut('function gordum(){',' if(AK){\n'),'texture':cut('const surum=t=>',' function dokular()')+'\n'+cut('function dokuIs754(t){','\n /* kuşan'),'scene':cut('function sahnede(o){','\n function gecTik'),'pin':[x for x in listeners if 'bosalt' in x],'own':[x for x in listeners if 'bosalt' not in x]}
CODE=r"""async({parts,pin})=>{
 const T=THREE,r=new T.WebGLRenderer({antialias:false});r.setSize(96,72);r.setPixelRatio(1);document.body.append(r.domElement);
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(45,96/72,.1,10);cam.position.z=3;
 const S={kuy:[],gor:new WeakSet(),sicak:new WeakMap()},G={lost:false},zone={id:1},counts={bosalt:0,bind:0,ext:0};
 r.domElement.addEventListener('webglcontextlost',()=>G.lost=true);r.domElement.addEventListener('webglcontextrestored',()=>G.lost=false);
 const factory=new Function('THREE','renderer','scene','S','GFX69','PIN754','AK','hooks',parts.texture+'\n'+parts.scene+'\n'+parts.core+'\n'+
 "let Z=hooks.zone,FPS17={lights:[]},TS=new THREE.Scene(),camera=new THREE.PerspectiveCamera(),PSC=null;const lights17=()=>[];const bosalt=hooks.bosalt,bindProgram754=hooks.bindProgram754,shaderExt754=hooks.shaderExt754;"+
 'if(PIN754){'+parts.pin.join('\n')+'}if(AK){'+parts.own.join('\n')+'}\n'+
 "return {gordum,artim,birIs,kuyTemiz754,state:()=>({n:S.kuy.length,queue:S.kuy.map(o=>o.name),tex:kuyTex754.size,nodes:kuyNes754.size,mats:kuyMat754.size,zone:!!kuyZ754,warm:S.sicak.has(Z)})};");
 const api=factory(T,r,scene,S,G,pin,true,{zone,bosalt:()=>counts.bosalt++,bindProgram754:()=>counts.bind++,shaderExt754:()=>++counts.ext});
 const tx=(name,color)=>{const t=new T.DataTexture(new Uint8Array([...color,255]),1,1);t.name=name;t.needsUpdate=true;return t};
 const mesh=(name,t,x)=>{const m=new T.MeshBasicMaterial({map:t}),o=new T.Mesh(new T.BoxGeometry(.8,.8,.8),m);o.name=name;o.position.x=x;scene.add(o);return o;};
 const t1=tx('tex-active',[200,150,50]),t2=tx('tex-other',[100,50,200]),m1=mesh('active',t1,-.55),m2=mesh('other',t2,.55);
 S.sicak.set(zone,1);
 let err=0;function drain(){let n=0;while(S.kuy.length&&n++<40)api.birIs();if(S.kuy.length)throw Error('queue not drained')}
 function draw(){r.render(scene,cam);const g=r.getContext(),p=new Uint8Array(96*72*4);g.readPixels(0,0,96,72,g.RGBA,g.UNSIGNED_BYTE,p);err=g.getError();return [...p];}
 api.artim();const initial=api.state();drain();const normal=api.state();const pixelsBefore=draw(),glBefore=err;
 const lateTx=tx('late-texture',[20,220,20]),late=mesh('detached-late',lateTx,0);api.artim();const beforeLoss=api.state();scene.remove(late);
 const gl=r.getContext(),ext=gl.getExtension('WEBGL_lose_context');if(!ext)throw Error('WEBGL_lose_context missing');
 const lost=await new Promise((resolve,reject)=>{const t=setTimeout(()=>reject(Error('lost event timeout')),4000);r.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();clearTimeout(t);resolve({trusted:e.isTrusted,...api.state(),lost:gl.isContextLost()})},{once:true});ext.loseContext()});
 api.artim();const rescan=api.state();
 const restored=await new Promise((resolve,reject)=>{const t=setTimeout(()=>reject(Error('restore timeout')),5000);r.domElement.addEventListener('webglcontextrestored',e=>{clearTimeout(t);resolve({trusted:e.isTrusted,...api.state(),lost:r.getContext().isContextLost()})},{once:true});setTimeout(()=>ext.restoreContext(),50)});
 api.artim();drain();const final=api.state();const pixelsAfter=draw(),glAfter=err;
 const exact=pixelsBefore.every((x,i)=>x===pixelsAfter[i]);const nonzero=pixelsBefore.filter((x,i)=>i%4!==3&&x!==0).length;
 const out={pin,initial,normal,beforeLoss,lost,rescan,restored,final,counts,glBefore,glAfter,exact,nonzero,pixelsBefore,pixelsAfter,drawCalls:r.info.render.calls,programs:r.info.programs.length};
 for(const m of [m1,m2,late]){m.geometry.dispose();m.material.dispose()}for(const t of [t1,t2,lateTx])t.dispose();r.dispose();r.forceContextLoss();r.domElement.remove();return out;
}"""
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=args.chrome,args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-background-networking']);rows=[]
 for pin in (False,True):
  for label,file in [('base',args.baseline),('candidate',args.candidate)]:
   p=b.new_page(viewport={'width':128,'height':96});errors=[];p.on('pageerror',lambda _:errors.append('pageerror'));p.add_script_tag(content=core)
   r=p.evaluate(CODE,{'parts':extract(file),'pin':pin});r['label']=label;r['errors']=errors;rows.append(r);p.close()
 b.close()
for i in (0,2):
 a,b=rows[i:i+2];assert a['pixelsBefore']==b['pixelsBefore'] and a['normal']==b['normal'];assert b['exact'] and b['nonzero']>0 and b['glBefore']==b['glAfter']==0 and not b['errors']
 assert a['lost']['n']>0 and b['lost']['n']==b['rescan']['n']==b['restored']['n']==b['final']['n']==0
 assert b['restored']['warm'] is False and b['lost']['trusted'] and b['restored']['trusted'] and not b['restored']['lost']
 if not b['pin']:assert a['restored']['warm'] and a['restored']['n']>0
for r in rows:
 for key in ('pixelsBefore','pixelsAfter'):
  r[key+'Hash']=hashlib.sha256(bytes(r.pop(key))).hexdigest()
out={'rows':rows,'normal_pair_pixel_bytes':2*96*72*4,'candidate_restore_pixel_bytes':2*96*72*4,'pass':True};args.out.write_text(json.dumps(out,indent=2));print(json.dumps({'pass':True,'rows':[{'label':r['label'],'pin':r['pin'],'before':r['beforeLoss']['n'],'lost':r['lost']['n'],'rescan':r['rescan']['n'],'restored':r['restored']['n'],'warm':r['restored']['warm'],'pixels':r['exact'],'gl':[r['glBefore'],r['glAfter']]} for r in rows]}))
