#!/usr/bin/env python3
"""Actual emitted game rig, 686/689 skin/visibility/ownership across two classes and two profiles."""
import argparse,hashlib,json,subprocess
from pathlib import Path
from urllib.parse import urlsplit,unquote
from playwright.sync_api import sync_playwright
URL="http://rig-proof.invalid/"
# Direct synthetic P state + real buildPlayerRig/eq170. No gameplay/save/network traffic.
PREP=r"""(()=>{P=newPlayer(CLASS,'RigQA');MODE='play';
 const item=makeGear(1,0,'armor');item.base=P.cls==='sovalye'?'Deri Yelek':'Ayin Zırhı';item.kmStarter225=1;
 P.eq.armor=item;buildPlayerRig();calcStats();P.hp=ST.maxHp;return true;})()"""
SETUP=r"""(()=>{const r=P.rig,K=r.kg170,pt=K.yb686;
 window.rigProbe={r,K,pt,starter:P.eq.armor,base:pt.yg_base.skeleton,owned:new Map(),dispose:0};
 const active=o=>!!(o&&o.visible&&(o.layers.mask&1));
 window.rigActive=active;
 window.rigState=()=>({starter:active(pt.yg_govde),starterSkirt:active(pt.yg_etek),base:active(pt.yg_base),
  oldBase:active(K.parts.kg_base),oldArmor:active(K.parts.kg_armor),oldHelm:active(K.parts.kg_helm),
  slots:Object.fromEntries(['armor','helm','gloves','boots','belt'].map(y=>[y,{active:active(K.zirh689?.m?.[y]),flag:!!K.zirh689?.acik?.[y]}])),
  low:LOW,quality:SET.q,bones:pt.yg_base.skeleton.bones.length,bodyReference:pt.yg_base.skeleton===rigProbe.base,
  oldReference:K.parts.kg_base.skeleton.bones.every((b,i)=>b===pt.yg_base.skeleton.bones[i]),
  bodyError:!!KG170.err,armorError:!!ZIRH689.err});
 return rigState();})()"""
EQUIP=r"""(rar=>{const Q=rigProbe,r=Q.r,K=Q.K,slots=['armor','helm','gloves','boots','belt'];
 for(const y of slots){const it=makeGear(30,rar,y);it.rar=rar;it.il=30;it.kind='gear';it.unid=false;
   if(y==='armor'||y==='helm'){it.base=it.name=GEAR222[P.cls][y][2];delete it.km222;delete it.kmStarter225;}
   P.eq[y]=it;
 }
 Q.eq=JSON.stringify(P.eq);eq170(r,K);return true;})"""
CHECK=r"""(()=>{const Q=rigProbe,K=Q.K,pt=Q.pt;
 const out={state:rigState(),eqUntouched:Q.eq===JSON.stringify(P.eq),slots:{}};
 for(const y of ['armor','helm','gloves','boots','belt']){
 const m=K.zirh689?.m?.[y];if(!m){out.slots[y]={missing:true};continue}
 const g=m.geometry,i=g.index,attrs=g.attributes;
 const same=m.skeleton===pt.yg_base.skeleton&&m.bindMatrix.equals(pt.yg_base.bindMatrix)&&m.parent===pt.yg_base.parent;
 const weights=attrs.skinWeight,joints=attrs.skinIndex;let bad=0,maxError=0;
 for(let k=0;k<weights.count;k++){let sum=0;for(let a=0;a<4;a++){const w=weights.getComponent?weights.getComponent(k,a):[weights.getX(k),weights.getY(k),weights.getZ(k),weights.getW(k)][a];const j=[joints.getX(k),joints.getY(k),joints.getZ(k),joints.getW(k)][a];sum+=w;if(!Number.isFinite(w)||w<0||j<0||j>=m.skeleton.bones.length)bad++}maxError=Math.max(maxError,Math.abs(sum-1))}
 const ids=Q.owned.get(y);if(!ids){Q.owned.set(y,{m,g,mat:m.material});for(const o of [g,m.material])o.addEventListener('dispose',()=>Q.dispose++);}
 const old=K.parts['kg_'+y];
 out.slots[y]={sameSkeletonBindParent:same,vertices:attrs.position.count,indices:i.count,indexInBounds:i.array.every(x=>x<attrs.position.count),bad,maxError,
  active:rigActive(m),oldActive:rigActive(old),sameMesh:ids?ids.m===m:true,sameGeometry:ids?ids.g===m.geometry:true,sameMaterial:ids?ids.mat===m.material:true};
 }
 out.dispose=Q.dispose;return out;})()"""
POSE=r"""(()=>{const Q=rigProbe,r=Q.r,K=Q.K,b=Q.base;
 const bones=b.bones,old=bones.map(x=>x.quaternion.clone()),owned=Object.values(K.zirh689.m),root=r.root;
 const target=new THREE.WebGLRenderTarget(320,240,{format:THREE.RGBAFormat,depthBuffer:true,stencilBuffer:false}),host=new THREE.Scene();
 host.background=new THREE.Color(0x242928);const l=new THREE.DirectionalLight(0xffe7c4,1.3),rim=new THREE.DirectionalLight(0x9bcaff,.64);l.position.set(3,5,2);rim.position.set(-3,3,-2);host.add(new THREE.HemisphereLight(0xe1d7c1,0x4c5560,1.12),l,rim);
 const parent=root.parent,rootPosition=root.position.clone(),rootQuaternion=root.quaternion.clone(),rootScale=root.scale.clone(),priorTarget=renderer.getRenderTarget(),camera=new THREE.PerspectiveCamera(37,320/240,.03,12),results=[],p=new THREE.Vector3(),pt=new THREE.Vector3(),before=[];let firstPixels=null;
 const oldWorld=root.getWorldPosition(new THREE.Vector3());host.add(root);root.position.copy(oldWorld);root.updateMatrixWorld(true);
 const at=root.getWorldPosition(new THREE.Vector3());camera.position.copy(at).add(new THREE.Vector3(.8,1.24,3.9));camera.lookAt(at.clone().add(new THREE.Vector3(0,.96,0)));
 const buf=new Uint8Array(320*240*4),ctx=renderer.getContext();
 function sample(m){const a=m.geometry.attributes.position;let count=0,bad=0,lo=[Infinity,Infinity,Infinity],hi=[-Infinity,-Infinity,-Infinity],vec=[];
  for(let k=0;k<a.count;k++){m.boneTransform(k,p.fromBufferAttribute(a,k));if(![p.x,p.y,p.z].every(Number.isFinite)){bad++;continue}count++;lo=[Math.min(lo[0],p.x),Math.min(lo[1],p.y),Math.min(lo[2],p.z)];hi=[Math.max(hi[0],p.x),Math.max(hi[1],p.y),Math.max(hi[2],p.z)];vec.push(p.x,p.y,p.z)}
  return {count,bad,lo,hi,vec};}
 try{
 for(const pose of [0,1,0]){
  for(let i=0;i<bones.length;i++){const x=bones[i];x.quaternion.copy(old[i]);if(pose&&/^(spine_03|upperarm_l|lowerarm_r|thigh_l|calf_r)$/.test(x.name)){const q=new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,0,1),x.name.includes('arm')?.28:.15);x.quaternion.multiply(q)}}
  root.updateMatrixWorld(true);b.update();
  const samples=owned.map(sample);let maxMove=0;
  if(!before.length)before.push(...samples.map(x=>x.vec));
  else for(let i=0;i<samples.length;i++)for(let j=0;j<samples[i].vec.length;j++)maxMove=Math.max(maxMove,Math.abs(samples[i].vec[j]-before[i][j]));
  renderer.setRenderTarget(target);renderer.clear();renderer.render(host,camera);renderer.clear();renderer.render(host,camera);renderer.readRenderTargetPixels(target,0,0,320,240,buf);
  let visible=0,h=2166136261;for(let i=0;i<buf.length;i++){h=Math.imul(h^buf[i],16777619);if(i%4===0&&(buf[i]!==buf[0]||buf[i+1]!==buf[1]||buf[i+2]!==buf[2]))visible++}
  if(!firstPixels)firstPixels=buf.slice();let pixelDiff=0,pixelMax=0;for(let j=0;j<buf.length;j++){const d=Math.abs(buf[j]-firstPixels[j]);if(d)pixelDiff++;pixelMax=Math.max(pixelMax,d);}
  results.push({pose,maxMove,pixelDiff,pixelMax,vertices:samples.reduce((x,q)=>x+q.count,0),bad:samples.reduce((x,q)=>x+q.bad,0),
  bounds:samples.map(x=>[x.lo,x.hi]),draws:renderer.info.render.calls,triangles:renderer.info.render.triangles,visible,hash:(h>>>0).toString(16),gl:ctx.getError()});
 }
 }finally{bones.forEach((x,i)=>x.quaternion.copy(old[i]));if(parent)parent.add(root);root.position.copy(rootPosition);root.quaternion.copy(rootQuaternion);root.scale.copy(rootScale);root.updateMatrixWorld(true);renderer.setRenderTarget(priorTarget);target.dispose();}
 return results;})()"""
RESTORE=r"""(()=>{const Q=rigProbe;for(const y of ['armor','helm','gloves','boots','belt'])P.eq[y]=null;P.eq.armor=Q.starter;eq170(Q.r,Q.K);
 return {state:rigState(),dispose:Q.dispose,geometryRetained:[...Q.owned].every(([y,v])=>Q.K.zirh689.m[y]===v.m&&v.g===v.m.geometry)};})()"""
def main():
 p=argparse.ArgumentParser(description=__doc__);p.add_argument("--root",type=Path,required=True);p.add_argument("--chrome",type=Path,required=True);p.add_argument("--json",type=Path,required=True);p.add_argument("--class",dest="classes",choices=("sovalye","cadi"),action="append");p.add_argument("--quality",choices=("low","mid"),action="append");a=p.parse_args()
 root=a.root.resolve();out=a.json.resolve()
 if out.is_relative_to(root):raise ValueError("proof output outside repo")
 # Fixed SHA for the exact emitted page; no build in shared checkout.
 release=subprocess.check_output(["git","-C",str(root),"rev-parse","HEAD"]).decode().strip()
 built=subprocess.check_output(["git","-C",str(root),"show",release+":index.html"])
 if built!=(root/"index.html").read_bytes():raise ValueError("emitted page differs from fixed source")
 html=built.decode();end=html.rindex("})();");html=html[:end]+"\nwindow.gearProbe=s=>eval(s);\n"+html[end:]
 paths={}
 def route(req):
  q=urlsplit(req.request.url)
  if req.request.url==URL:return req.fulfill(body=html,content_type="text/html; charset=utf-8")
  if q.netloc!="rig-proof.invalid" or not q.path.startswith("/assets/"):return req.abort()
  rel=unquote(q.path[1:]);f=(root/rel).resolve()
  if not f.is_relative_to(root/"assets") or not f.is_file():return req.abort()
  # Local user-owned repo only. Remote fetch/socket blocked. Hash actual requested hero assets.
  if rel.startswith("assets/hero/") and rel.endswith(".glb"):
   blob=f.read_bytes();expected=subprocess.check_output(["git","-C",str(root),"show",release+":"+rel])
   if blob!=expected:raise ValueError("hero request differs from release "+rel)
   paths[rel]=hashlib.sha256(blob).hexdigest()
  return req.fulfill(path=str(f))
 rows=[]
 with sync_playwright() as pw:
  br=pw.chromium.launch(executable_path=str(a.chrome),headless=True,args=["--no-sandbox","--use-angle=swiftshader","--enable-unsafe-swiftshader"])
  try:
   for cls in a.classes or ("sovalye","cadi"):
    for quality in a.quality or ("low","mid"):
     context=br.new_context(viewport={"width":851,"height":393},is_mobile=True,has_touch=True,service_workers="block");context.route("**/*",route);context.route_web_socket("**/*",lambda _:None);page=context.new_page();errors=[]
     page.on("pageerror",lambda e:errors.append(str(e)));page.on("console",lambda m:errors.append(m.text) if "Shader Error" in m.text or m.text.startswith(("yb686","689 ")) else None)
     page.add_init_script("const next=requestAnimationFrame.bind(window);requestAnimationFrame=f=>f.name==='loop'?0:next(f);localStorage.setItem('km2set',JSON.stringify({q:"+json.dumps(quality)+",sound:false}));")
     row={"class":cls,"quality":quality}
     try:
      page.goto(URL,wait_until="domcontentloaded",timeout=60000);page.wait_for_function("typeof gearProbe==='function'")
      run=lambda s:page.evaluate("s=>gearProbe(s)",s)
      run(PREP.replace("CLASS",json.dumps(cls)));page.wait_for_function("()=>gearProbe('!!P?.rig?.kg170?.yb686')",timeout=60000)
      row["starter"]=run(SETUP);run("("+EQUIP+")(2)")
      page.wait_for_function("""()=>gearProbe("(()=>{const K=P.rig.kg170;eq170(P.rig,K);return !!(K.zirh689&&Object.values(K.zirh689.acik).every(Boolean)&&Object.keys(K.zirh689.m).length===5)})()")""",timeout=30000)
      row["equipped"]=run(CHECK);row["poses"]=run(POSE);run("eq170(P.rig,P.rig.kg170)");row["repeated"]=run(CHECK);row["restored"]=run(RESTORE);row["status"]="measured"
     except Exception as e:row["status"]="failed";row["error"]=str(e)[:1000]
     row["errors"]=errors;rows.append(row);print(json.dumps({"class":cls,"quality":quality,"status":row["status"],"error":row.get("error"),"errors":errors}),flush=True);context.close()
  finally:br.close()
 out.write_text(json.dumps({"schema":1,"release":release,"index_sha256":hashlib.sha256(built).hexdigest(),"hero_requests":paths,"rows":rows,"adoptions":0},indent=2)+"\n")
if __name__=="__main__":main()
