// 455 · iki sınıfın bütün becerileri: 435→441→455 zinciri, duruş kancası, kapatma, takla, LOW. node tools/tests/mocap455.cjs
// 435 → 441 → 455 kanca zinciri için Node koşum düzeneği (oyunun kendisi değil; tarayıcı yokken mantık denetimi)
const fs=require('fs'),vm=require('vm'),path=require('path');
const R=process.cwd();const now={t:1000};
const ctx={console,Math,Float32Array,Float64Array,Uint8Array,Int16Array,Array,Object,JSON,Number,String,Boolean,Infinity,NaN,isFinite,parseInt,atob:s=>Buffer.from(s,'base64').toString('latin1'),
 performance:{now:()=>now.t}};
ctx.window=ctx;ctx.self=ctx;ctx.globalThis=ctx;vm.createContext(ctx);
const run=(f,src)=>vm.runInContext(src||fs.readFileSync(path.join(R,f),'utf8'),ctx,{filename:f});
run('vendor/three-r147/build/three.min.js');
// oyun globalleri (yalnız bu modüllerin kullandıkları)
run('stub',`var Z={},TEMAS272={phase:p=>p.actT},SET={},LOW=false,MODE='play',P=null,AU={},TEX={},XTICK=[],KOR182=null;
var ON={add(){}};function ringFx(){}function sparks(){}function smoke(){}function impactDecal(){}function flashFx(){}function shake(){}function camPunch(){}function tone(){}function nz(){}
var VURUS428={lv:()=>1,calm:()=>false,weight:()=>1,COL:{phys:[1],fire:[1],cold:[1],light:[1]},HEX:{phys:1,fire:1,cold:1,light:1}};
var BIND=null;function applyStance180(r,K,p){ if(BIND)for(const [b,q] of BIND)b.quaternion.copy(q); }`);
// SKILLS: 02b_data.js'den yalnız SKILLS nesnesi
const data=fs.readFileSync(path.join(R,'src/js/oynanis/02b_data.js'),'utf8');const i=data.indexOf('const SKILLS={');
let d=0,j=i+13;for(;j<data.length;j++){if(data[j]==='{')d++;else if(data[j]==='}'){d--;if(!d)break;}}
run('skills','var SKILLS='+data.slice(i+13,j+1)+';');
for(const f of['434_akrobatik_vurgu.js','435_guclu_beceri.js','441_ozgun_beceri.js','455_mocap_beceri.js'])run('src/js/x/'+f,fs.readFileSync(path.join(R,'src/js/x',f),'utf8').replace(/^const (\w+)=/gm,'var $1='));

// GLB düğümlerinden THREE.Bone ağacı (bağlama duruşu)
function rig(THREE,file){
 const b=fs.readFileSync(file),L=b.readUInt32LE(12),doc=JSON.parse(b.slice(20,20+L));
 const sk=doc.skins[0],objs=doc.nodes.map(n=>{const o=sk.joints.includes(doc.nodes.indexOf(n))?new THREE.Bone():new THREE.Object3D();o.name=n.name||'';
  if(n.translation)o.position.fromArray(n.translation);if(n.rotation)o.quaternion.fromArray(n.rotation);if(n.scale)o.scale.fromArray(n.scale);return o;});
 doc.nodes.forEach((n,i)=>(n.children||[]).forEach(c=>objs[i].add(objs[c])));
 const root=new THREE.Group();doc.scenes[0].nodes.forEach(i=>root.add(objs[i]));
 const bones=sk.joints.map(i=>objs[i]),mesh=new THREE.Object3D();mesh.isSkinnedMesh=true;mesh.skeleton={bones};root.add(mesh);
 root.updateMatrixWorld(true);return {root,bones};
}
const THREE=ctx.THREE;
let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('✘ '+m);}};
const ids={sovalye:Object.keys(ctx.SKILLS).filter(k=>k.startsWith('s_')),cadi:Object.keys(ctx.SKILLS).filter(k=>k.startsWith('c_'))};
const v=new THREE.Vector3();let n=0,mocap=0,fall=0;
for(const cls of['sovalye','cadi']){
 const {root,bones}=rig(THREE,`${R}/assets/hero/${cls}.glb`);
 ctx.BIND=bones.map(b=>[b,b.quaternion.clone()]);
 const K={s:root,motion180:{}},rg={kg170:K};
 const hand=bones.find(b=>b.name==='hand_r');
 for(const id of ids[cls]){
  n++;ctx.P={cls,act:ctx.SKILLS[id].anim,actSk:ctx.SKILLS[id],actStamp:n,actDur:.62,actT:0,load:[id],x:0,z:0,face:0,rig:rg,roll:0,dead:false};
  now.t+=5000;ctx.BECERI435.cast(0);
  const M=ctx.MOCAP455,has=!!ctx.MOCAP455_SKILL[cls][id];
  const basic=!(ctx.SKILLS[id].cost>0);if(basic){console.log(cls+' '+id+': temel saldırı (maliyetsiz), 435 dokunmuyor');continue;}ok(!!M.cur===has,`${cls} ${id}: mocap ${has?'başlamadı':'yanlışlıkla başladı'}`);
  if(has){mocap++;ok(ctx.BECERI435.row===null,`${cls} ${id}: 435/441 satırı kapanmadı`);}
  else{fall++;}
  // 455, klibin gerçek süresini ve temas evresini oyuncunun eylem saatinden okur.
  const dur=ctx.P.actDur;let maxd=0;root.updateMatrixWorld(true);hand.getWorldPosition(v);const h0=v.clone();
  for(let k=1;k<=60;k++){
   ctx.P.actT=k*dur/50;now.t+=dur*1000/50;ctx.applyStance180(rg,K,ctx.P);
   for(const b of bones){const q=b.quaternion;if(![q.x,q.y,q.z,q.w].every(Number.isFinite)||Math.abs(q.length()-1)>1e-3){ok(false,`${cls} ${id}: bozuk dönüş ${b.name}`);break;}}
   root.updateMatrixWorld(true);hand.getWorldPosition(v);maxd=Math.max(maxd,v.distanceTo(h0));
  }
  if(has)ok(maxd>0.001,`${cls} ${id}: klip eli hareket ettirmedi`);
  ok(!M.cur,`${cls} ${id}: klip süresi sonunda bitmedi`);
  // son kare bağlamaya dönmeli
  ctx.applyStance180(rg,K,ctx.P);root.updateMatrixWorld(true);hand.getWorldPosition(v);
  ok(v.distanceTo(h0)<1e-6,`${cls} ${id}: sonda el yerine dönmedi`);
  console.log(`${cls.padEnd(8)} ${id.padEnd(12)} ${has?('455 '+M.last).padEnd(14):'441/435      '} el yolu en çok ${maxd.toFixed(2)} m`);
 }
}
// kapatma ve takla
Object.assign(ctx.P,{actSk:ctx.SKILLS.s_ezici,actT:0,act:'slam'});ctx.SET.mocap455=false;ctx.P.load=['s_ezici'];ctx.P.cls='sovalye';now.t+=5000;ctx.BECERI435.cast(0);ok(!ctx.MOCAP455.cur&&ctx.BECERI435.row,'SET.mocap455=false: 441 dönmedi');
ctx.SET.mocap455=true;now.t+=5000;ctx.BECERI435.cast(0);ctx.P.roll=.2;ctx.applyStance180(ctx.P.rig,ctx.P.rig.kg170,ctx.P);ok(!ctx.MOCAP455.cur,'takla klibi durdurmadı');
ctx.P.roll=0;ctx.LOW=true;now.t+=5000;ctx.BECERI435.cast(0);ok(!ctx.MOCAP455.cur,'LOW: klip başladı');ctx.LOW=false;
console.log(`${n} beceri, ${mocap} gerçek klip, ${fall} 441/435'e düşen · hata ${bad}`);process.exit(bad?1:0);
