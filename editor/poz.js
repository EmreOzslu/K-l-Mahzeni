'use strict';
(()=>{
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const classes={avci:'Gölge Avcısı',sovalye:'Kül Şövalyesi',bekci:'Zincir Bekçisi',arbalet:'Demir Arbaletçi',rahibe:'Kül Mızrakçısı',dansci:'Ayna Dansçısı',cadi:'Fırtına Cadısı',rahip:'Kan Rahibi'};
const joints={pelvis:'Kalça',spine_01:'Bel',spine_03:'Göğüs',head:'Baş',clavicle_l:'Sol omuz',clavicle_r:'Sağ omuz',upperarm_l:'Sol üst kol',upperarm_r:'Sağ üst kol',lowerarm_l:'Sol dirsek',lowerarm_r:'Sağ dirsek',hand_l:'Sol el',hand_r:'Sağ el',thigh_l:'Sol uyluk',thigh_r:'Sağ uyluk',calf_l:'Sol diz',calf_r:'Sağ diz',foot_l:'Sol ayak',foot_r:'Sağ ayak'};
const angles=['pitch','yaw','roll'], stage=$('#view'), layer=$('#joint-layer'), status=$('#model-status'), controls=$('#bone'), clips=$('#clip'), heroes=$('#hero'), time=$('#time'), exp=$('#export-status'), handoff='km-pose-handoff-v1';
const enable='#clip,#bone,#pitch,#yaw,#roll,#play,#prev,#next,#time,#compare,#zero-bone,#zero-all,#hip-height,#share-pose,#copy-pose,#to-reference';
const opt=(value,text)=>new Option(text,value), select=(el,values)=>el.replaceChildren(...values.map(([k,v])=>opt(k,v)));
select(heroes,Object.entries(classes));
const params=new URLSearchParams(location.search),queryHero=params.get('sinif'),common=window.KMCommonMoves;
const originalBattle=window.KMBattleStudies355, moreBattle=window.KMBattleStudies358;
const battle=originalBattle&&{
 items:c=>[...originalBattle.items(c),...(moreBattle?.items(c)||[])],
 get:(id,c)=>originalBattle.get(id,c)||moreBattle?.get(id,c)
},battleMode=params.get('prova')==='dovus'&&!!battle;
const acro=window.KMAkrobatik361,acroMode=params.get('prova')==='akrobatik'&&!!acro;
const studyBank=acroMode?acro:battle;
let wanted=params.get('klip'), choreography=null, bindings=[], freezeBasis=new Map();
if(battleMode){$('h1').textContent='Dövüş Provası';$('.hero p:last-child').textContent='Sınıfı seç; temel pozu ve öneriyi aynı karede karşılaştır. Bu kütüphane bir prova alanı; oyuna alınan hareketler ayrıca doğrulanır.';}
if(acroMode){
 $('h1').textContent='Akrobatik Dövüş';
 $('.hero p:last-child').textContent='Sekiz sınıfın iniş, yön değişimi ve toparlanış provaları. Kaynak kaydı ve oyundaki durum ayrı gösterilir.';
}
const pilot=()=>current==='avci'?window.KMRetarget347:null;
const desc=name=>((battleMode||acroMode)&&studyBank.get(name,current))||data?.klip?.[name]||common?.lookup(name)||(pilot()?.id===name?pilot():null);
if(Object.hasOwn(classes,queryHero))heroes.value=queryHero;
let gpu;
try{
 if(!window.THREE?.GLTFLoader)throw Error('3B okuyucu yüklenmedi.');
 gpu=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
}catch{
 status.textContent='Bu tarayıcıda 3B görüntü açılamadı. Safari’yi veya Chrome’u güncelleyip tekrar dene.';return;
}
gpu.outputEncoding=THREE.sRGBEncoding;gpu.toneMapping=THREE.ACESFilmicToneMapping;gpu.toneMappingExposure=1.25;
const canvas=gpu.domElement;canvas.setAttribute('aria-label','3B karakter modeli');stage.prepend(canvas);
const scene=new THREE.Scene(), camera=new THREE.PerspectiveCamera(34,1,.03,50);
scene.background=new THREE.Color(0x232934);
scene.add(new THREE.HemisphereLight(0xffedd8,0x77889e,1.35));
for(const [c,k,x,y,z] of [[0xffe2c6,2,-4,6,5],[0x91cde9,1.6,4,4,-5]]){
 const light=new THREE.DirectionalLight(c,k);light.position.set(x,y,z);scene.add(light);
}
const grid=new THREE.GridHelper(12,24,0x8398a8,0x465666);grid.position.y=-.008;scene.add(grid);
const loader=new THREE.GLTFLoader();
const rig=new THREE.Group();scene.add(rig);
let model=null, mixer=null, data=null, track=null, action=null, bones=new Map(), rest=new Map(), edits=new Map(), markers=new Map(), active='', current='', phase=0, playing=false, original=false, points=true, request=0, heading=.34, elevation=.12, zoom=1, centerY=.94, fit=3.8, dirty=true, trackStart=0, bounds={w:0,h:0}, hip=0, loading=false;
const iv=new THREE.Matrix4(), legs=['l','r'].map(s=>({s,target:new THREE.Vector3(),shoe:new THREE.Quaternion()}));
const lv=Array.from({length:8},()=>new THREE.Vector3()), lq=Array.from({length:3},()=>new THREE.Quaternion());
const v=new THREE.Vector3(), q=new THREE.Quaternion(), euler=new THREE.Euler(), rad=Math.PI/180;
function setEnabled(value){for(const n of $$(enable))n.disabled=!value;}
const mark=()=>{dirty=true;};
function clearScene(o){
 if(!o)return;const all=new Set();
 o.traverse(n=>{if(!n.isMesh)return;all.add(n.geometry);for(const m of [].concat(n.material||[])){all.add(m);for(const t of Object.values(m))if(t?.isTexture)all.add(t);}});
 all.forEach(x=>x?.dispose());rig.remove(o);
}
function bankClip(k,c,bank){
 if(!Number.isFinite(c.sn)||c.sn<=0||c.sn>12||!Number.isInteger(c.n)||c.n<2||c.n>300||!Array.isArray(c.t))throw Error('Hareket kaydı eksik.');
 const time=Float32Array.from({length:c.n},(_,i)=>i*c.sn/(c.n-1));
 const ins=c.t.map(([idx,w,b64])=>{
  const n=bank.kemik[idx],x=atob(b64);if(!n||![3,4].includes(w)||x.length!==time.length*w*2)throw Error('Klip izi eksik.');
  const a=Float32Array.from({length:x.length/2},(_,i)=>(((x.charCodeAt(i*2)|x.charCodeAt(i*2+1)<<8)<<16)>>16)/(w===4?32767:12000));
  if(w===4)for(let i=0;i<a.length;i+=4){
   const length=Math.hypot(a[i],a[i+1],a[i+2],a[i+3])||1;for(let j=0;j<4;j++)a[i+j]/=length;
  }
  return w===4?new THREE.QuaternionKeyframeTrack(n+'.quaternion',time,a):new THREE.VectorKeyframeTrack(n+'.position',time,a);
 });
 return new THREE.AnimationClip(k,c.sn,ins);
}
function choose(n){
 if(!bones.has(n))return;active=n;controls.value=n;
 const a=edits.get(n)||[0,0,0];
 angles.forEach((key,i)=>{$('#'+key).value=a[i];$('#'+key+'-value').textContent=a[i]+'°';});
 for(const [k,m]of markers)m.setAttribute('aria-pressed',String(k===active));
}
function setDots(){
 layer.replaceChildren();markers.clear();
 for(const [n,name] of Object.entries(joints)){
  if(!bones.has(n))continue;
  const b=document.createElement('button');b.type='button';b.title=name;b.setAttribute('aria-label',name+' eklemini seç');b.addEventListener('click',()=>{choose(n);setPlaying(false);mark();});
  markers.set(n,b);layer.append(b);
 }
 layer.hidden=!points;
}
function tune(g){
 g.traverse(o=>{
  if(!o.isMesh)return;
  if(/^(kg_start_|Sphere)/.test(o.name)||o.name==='kg_shoes')o.visible=false;
  if(o.isSkinnedMesh)o.frustumCulled=false;
 });
}
function bindTracks(clip){
 return clip.tracks.map(t=>{
  const [name,property]=t.name.split('.'),bone=bones.get(name);
  return {bound:bone?.[property],read:t.createInterpolant()};
 }).filter(x=>x.bound);
}
function setClip(name){
 const m=desc(name);if(!m||!model)return;
 choreography=m.beats?m:null;
 const info=$('#combat-brief');info.hidden=!m.study;
 const ref=$('#combat-source');
 ref.hidden=!m.reference;
 if(m.reference){ref.href='mocap.html?klip='+encodeURIComponent(m.reference);ref.textContent='Bu provanın hareket referansını aç ↗';}
 if(m.study)info.textContent=m.skill+' · '+m.why+' Temas, güç ve silah çizimi bu provada simüle edilmez.';
 original=false;cmp();
 setPlaying(false);mixer.stopAllAction();mixer.uncacheRoot(model);
 track=m.make?m.make(THREE):choreography?common.make(name,choreography,data,bankClip,rest,current):bankClip(name,m,data);
 bindings=bindTracks(track);resetBridge();
 action=mixer.clipAction(track);
 action.setLoop(THREE.LoopOnce,1);action.clampWhenFinished=true;action.play();action.paused=true;
 phase=0;time.value=0;mark();
}
async function load(id){
 const token=++request;loading=true;resetBridge();setPlaying(false);setEnabled(false);status.textContent=classes[id]+' yükleniyor…';
 try{
  const [g,bank]=await Promise.all([loader.loadAsync('../assets/hero/'+id+'.glb'),fetch('../assets/hareket/'+id+'.json?v=km173').then(r=>{if(!r.ok)throw Error('Hareket bankası bulunamadı.');return r.json();})]);
  if(token!==request){clearScene(g.scene);return;}
  if(!Array.isArray(bank.kemik)||!bank.klip)throw Error('Hareket bankası okunamadı.');
  if(mixer){mixer.stopAllAction();mixer.uncacheRoot(model);}
  clearScene(model);rig.position.set(0,0,0);model=g.scene;rig.add(model);tune(model);rig.updateMatrixWorld(true);
  const box=new THREE.Box3().setFromObject(model), size=box.getSize(new THREE.Vector3()),center=box.getCenter(new THREE.Vector3());
  if(box.isEmpty()||!Number.isFinite(size.y))throw Error('Modelin ölçüsü okunamadı.');
  rig.position.set(-center.x,-box.min.y,-center.z);centerY=size.y*.50;fit=Math.max(2.7,size.y*2.07);zoom=1;
  data=bank;current=id;edits.clear();setHip(0);bones=new Map();rest=new Map();
  model.traverse(o=>{if(o.isBone){bones.set(o.name,o);rest.set(o.name,{p:o.position.clone(),q:o.quaternion.clone()});}});
  mixer=new THREE.AnimationMixer(model);original=false;cmp();setDots();
  select(controls,Object.entries(joints).filter(([k])=>bones.has(k)));choose(bones.has('pelvis')?'pelvis':controls.value);
  clips.replaceChildren();
  function appendGroup(title,entries){
   const group=document.createElement('optgroup');group.label=title;
   group.append(...entries.map(([id,name])=>opt(id,name)));clips.append(group);
  }
  if(acroMode){
   const list=studyBank.items(current);
   appendGroup('Hibrit · Akrobatik Dövüş',list.map(m=>[m.id,m.ad]));
   const total=Object.keys(classes).reduce((sum,id)=>sum+studyBank.items(id).length,0);
   $('#clip-count').textContent=list.length+' akrobatik prova bu sınıfta · '+total+' toplam';
  }else if(battleMode){
   const groups=new Map();
   for(const m of battle.items(current)){
    const key=m.category||'İlk dövüş provaları';
    if(!groups.has(key))groups.set(key,[]);
    groups.get(key).push([m.id,m.ad]);
   }
   for(const [label,moves] of groups)appendGroup(label,moves);
   const count=Object.keys(classes).reduce((sum,id)=>sum+battle.items(id).length,0);
   $('#clip-count').textContent=clips.options.length+'/150 bu sınıfta · '+count+'/1.200 prova toplam';
  }else{
   if(pilot())appendGroup('Gerçek mocap · uyarlanmış',[[pilot().id,pilot().ad]]);
   appendGroup('Önceki hareketler',Object.entries(bank.klip).map(([k,c])=>[k,c.ad]));
   for(const [group,keys]of common?.categories||[])appendGroup(group,keys.map(k=>[k,common.lookup(k).ad]));
   $('#clip-count').textContent=clips.options.length+' hareket · '+(common?.keys.length||0)+' ortak prova'+(pilot()?' · 1 uyarlanmış mocap':'');
  }
  freezeBasis=new Map();rig.updateMatrixWorld(true);
  for(const [n,b]of bones)freezeBasis.set(n,b.getWorldQuaternion(new THREE.Quaternion()));
  const initial=(battleMode||acroMode)?studyBank.items(current)[0]?.id:'idle';
  clips.value=wanted&&[...clips.options].some(o=>o.value===wanted)?wanted:initial;wanted=undefined;
  setClip(clips.value);loading=false;setEnabled(true);resetBridge();restorePose();mark();
 }catch(err){if(token===request){loading=true;status.textContent='Model açılamadı: '+(err?.message||'Ağ hatası')+' Başka sınıfa geçerek yeniden deneyebilirsin.';layer.hidden=true;}}
}
// Hold the pre-adjustment ankle target during the optional pelvis-height demo.
function plant(leg){
 const a=bones.get('thigh_'+leg.s),b=bones.get('calf_'+leg.s),c=bones.get('foot_'+leg.s);
 if(!a||!b||!c)return;
 const [p,k,f,dir,pole,g,old,next]=lv;
 a.getWorldPosition(p);b.getWorldPosition(k);c.getWorldPosition(f);
 const r=p.distanceTo(k),s=k.distanceTo(f),raw=dir.subVectors(leg.target,p).length();
 if(r<.04||s<.04||raw<.03)return;
 dir.multiplyScalar(1/raw);
 const d=Math.max(Math.abs(r-s)+.006,Math.min(r+s-.008,raw)), along=(r*r-s*s+d*d)/(2*d);
 pole.subVectors(k,p).addScaledVector(dir,-pole.dot(dir));
 if(pole.lengthSq()<1e-6)return;
 g.copy(dir).multiplyScalar(along).addScaledVector(pole.normalize(),Math.sqrt(Math.max(0,r*r-along*along))).add(p);
 old.subVectors(k,p).normalize();next.subVectors(g,p).normalize();
 if(old.dot(next)<.72)return;
 const [rot,world,inv]=lq;
 rot.setFromUnitVectors(old,next);a.getWorldQuaternion(world);a.parent.getWorldQuaternion(inv);
 a.quaternion.copy(inv.invert().multiply(rot).multiply(world));a.updateWorldMatrix(false,true);
 b.getWorldPosition(k);c.getWorldPosition(f);g.copy(dir).multiplyScalar(d).add(p);
 rot.setFromUnitVectors(old.subVectors(f,k).normalize(),next.subVectors(g,k).normalize());
 b.getWorldQuaternion(world);b.parent.getWorldQuaternion(inv);b.quaternion.copy(inv.invert().multiply(rot).multiply(world));b.updateWorldMatrix(false,true);
 c.parent.getWorldQuaternion(inv);c.quaternion.copy(inv.invert().multiply(leg.shoe));c.updateWorldMatrix(false,true);
}
const tempQ=new THREE.Quaternion();
function localAccent(n,p=0,y=0,z=0){
 const b=bones.get(n),basis=freezeBasis.get(n);if(!b||!basis||!(p||y||z))return;
 q.setFromEuler(euler.set(p*rad,y*rad,z*rad,'YXZ'));
 q.premultiply(tempQ.copy(basis).invert()).multiply(basis);
 b.quaternion.multiply(q);
}
function footTargets(){
 for(const leg of legs){const foot=bones.get('foot_'+leg.s);foot?.getWorldPosition(leg.target);foot?.getWorldQuaternion(leg.shoe);}
}
function shiftPelvis(x,y,z){
 const pelvis=bones.get('pelvis');if(!pelvis?.parent)return;
 const m=iv.copy(pelvis.parent.matrixWorld).invert().elements;
 pelvis.position.x+=(m[0]*x+m[4]*y+m[8]*z)/100;
 pelvis.position.y+=(m[1]*x+m[5]*y+m[9]*z)/100;
 pelvis.position.z+=(m[2]*x+m[6]*y+m[10]*z)/100;
}
function actCommon(){
 const [h,r,l,n]=common.gesture(choreography,phase,current),lock=choreography.feet;
 model.updateMatrixWorld(true);if(lock)footTargets();
 shiftPelvis(h[0],h[1],h[2]);
 localAccent('pelvis',h[3]*.28,h[4]*.38,h[5]*.55);
 localAccent('spine_01',h[3]*.23,h[4]*.22,h[5]*.17);
 localAccent('spine_03',h[3]*.49,h[4]*.40,h[5]*.28);
 localAccent('clavicle_r',r[0]*.09,r[1]*.13,r[2]*.22);
 localAccent('clavicle_l',l[0]*.09,l[1]*.13,l[2]*.22);
 localAccent('upperarm_r',r[0],r[1],r[2]);localAccent('upperarm_l',l[0],l[1],l[2]);
 localAccent('lowerarm_r',r[3],0,r[2]*.11);localAccent('lowerarm_l',l[3],0,l[2]*.11);
 localAccent('neck_01',n[0]*.38,n[1]*.37,n[2]*.33);
 localAccent('head',n[0]*.62,n[1]*.63,n[2]*.67);
 model.updateMatrixWorld(true);
 if(lock)legs.forEach(plant);
}
// For the combat audition preserve every base lower-body transform. The
// editable body layer is a comparison, not a new gameplay/weapon trajectory.
function actStudy(){
 const [h,r,l,n]=common.gesture(choreography,phase,current);
 localAccent('spine_01',h[3]*.19,h[4]*.16,h[5]*.18);
 localAccent('spine_02',h[3]*.27,h[4]*.23,h[5]*.29);
 localAccent('spine_03',h[3]*.54,h[4]*.61,h[5]*.53);
 localAccent('clavicle_r',r[0]*.11,r[1]*.12,r[2]*.16);
 localAccent('clavicle_l',l[0]*.11,l[1]*.12,l[2]*.16);
 localAccent('upperarm_r',r[0]*.85,r[1]*.90,r[2]*.89);
 localAccent('upperarm_l',l[0]*.85,l[1]*.90,l[2]*.89);
 localAccent('lowerarm_r',r[3],0,r[2]*.08);localAccent('lowerarm_l',l[3],0,l[2]*.08);
 localAccent('neck_01',n[0]*.36,n[1]*.36,n[2]*.39);localAccent('head',n[0]*.64,n[1]*.64,n[2]*.61);
}
function apply(useEdits,packed=null){
 if(!action||!model)return;
 for(const [n,b]of bones){const base=rest.get(n);b.position.copy(base.p);b.quaternion.copy(base.q);}
 const sec=Math.max(0,Math.min(track.duration,phase*track.duration));
 // After restoring bind pose the mixer can skip an unchanged write. Read
 // every bound channel explicitly for stable A/B, scrubbing and baking.
 for(const p of packed||bindings)p.bound.fromArray(p.read.evaluate(sec));
 if(packed){model.updateMatrixWorld(true);return;}
 if(choreography?.study){if(useEdits)actStudy();}else if(choreography)actCommon();
 if(useEdits)for(const [n,a] of edits){
  const b=bones.get(n);if(b)b.quaternion.multiply(q.setFromEuler(euler.set(a[0]*rad,a[1]*rad,a[2]*rad,'YXZ')));
 }
 model.updateMatrixWorld(true);
 if(useEdits&&hip){
  const pelvis=bones.get('pelvis'),lock=$('#foot-lock').checked;
  if(!pelvis?.parent)return;
  if(lock)footTargets();
  shiftPelvis(0,hip,0);
  model.updateMatrixWorld(true);
  if(lock)legs.forEach(plant);
 }
}
function cameraFit(){
 const w=stage.clientWidth,h=stage.clientHeight;
 if(w<2||h<2)return;
 if(w!==bounds.w||h!==bounds.h){
  bounds={w,h};gpu.setPixelRatio(Math.min(1.5,devicePixelRatio||1));gpu.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();
 }
 const d=fit/zoom*Math.max(1,.73/camera.aspect);
 camera.position.set(Math.sin(heading)*Math.cos(elevation)*d,centerY+Math.sin(elevation)*d,Math.cos(heading)*Math.cos(elevation)*d);
 camera.lookAt(0,centerY,0);
}
function project(){
 for(const [n,m]of markers){
  v.setFromMatrixPosition(bones.get(n).matrixWorld).project(camera);
  m.hidden=Math.abs(v.x)>1||Math.abs(v.y)>1||Math.abs(v.z)>1;
  m.style.left=((v.x+1)*50)+'%';m.style.top=((1-v.y)*50)+'%';m.style.zIndex=n===active?2:1;
 }
}
function draw(useEdits=!original,ui=true){
 if(!bounds.w)cameraFit();
 apply(useEdits,ui?replay:null);cameraFit();gpu.render(scene,camera);
 if(ui&&model&&!loading){
  if(points)project();
  const delta=(edits.size?' · '+edits.size+' eklem değişti':'')+(hip?' · Kalça '+hip+' cm':'');
  status.textContent=(replay?'Dönüştürülmüş klip · ':'')+classes[current]+' · '+(desc(clips.value)?.ad||'')+' · '+(phase*(track?.duration||0)).toFixed(2)+' sn'+delta;
 }
}
function setPlaying(v){playing=!!v&&!!action;$('#play').textContent=playing?'Duraklat':'Oynat';trackStart=performance.now();}
function cmp(){
 $('#compare').setAttribute('aria-pressed',String(original));$('#compare').textContent=(battleMode||acroMode)?(original?'Önerilen pozu göster':'Temel pozu göster'):(original?'Düzenlenen pozu göster':'Orijinal pozu göster');
}
function scrub(k){setPlaying(false);phase=Math.min(1,Math.max(0,k));time.value=phase*1000;mark();}
heroes.onchange=()=>load(heroes.value);
clips.onchange=()=>{try{setClip(clips.value);}catch(e){status.textContent=e.message;}};
controls.onchange=()=>{choose(controls.value);setPlaying(false);mark();};
time.oninput=()=>scrub(+time.value/1000);
$('#play').onclick=()=>{if(!playing&&phase>=1)scrub(0);setPlaying(!playing);};
$('#prev').onclick=()=>{if(track)scrub(phase-1/(24*track.duration));};
$('#next').onclick=()=>{if(track)scrub(phase+1/(24*track.duration));};
for(const key of angles)$('#'+key).oninput=()=>{
 setPlaying(false);original=false;cmp();const vals=angles.map(k=>Number($('#'+k).value));
 if(vals.some(x=>x!==0))edits.set(active,vals);else edits.delete(active);choose(active);mark();
};
function setHip(v){hip=v;$('#hip-height').value=v;$('#hip-height-value').textContent=v+' cm';}
$('#foot-lock').onchange=mark;
$('#hip-height').oninput=()=>{setHip(+$('#hip-height').value);setPlaying(false);original=false;cmp();mark();};
$('#zero-bone').onclick=()=>{edits.delete(active);choose(active);mark();};
$('#zero-all').onclick=()=>{edits.clear();setHip(0);choose(active);mark();};
$('#compare').onclick=()=>{setPlaying(false);original=!original;cmp();mark();};
$('#dots').onclick=()=>{points=!points;layer.hidden=!points;$('#dots').setAttribute('aria-pressed',String(points));mark();};
for(const b of $$('[data-angle]'))b.onclick=()=>{heading={front:0,side:Math.PI/2,back:Math.PI}[b.dataset.angle];elevation=.08;mark();};
function dolly(s){zoom=Math.min(2.9,Math.max(.70,zoom*s));mark();}
$('#zoom-in').onclick=()=>dolly(1.24);$('#zoom-out').onclick=()=>dolly(1/1.24);
canvas.addEventListener('wheel',e=>{e.preventDefault();dolly(Math.exp(-e.deltaY*.002));},{passive:false});
const fingers=new Map();
const dist=()=>{const [a,b]=fingers.values();return Math.hypot(a.x-b.x,a.y-b.y);};
canvas.onpointerdown=e=>{if(fingers.size<2){fingers.set(e.pointerId,{x:e.clientX,y:e.clientY});canvas.setPointerCapture(e.pointerId);}};
canvas.onpointermove=e=>{
 const old=fingers.get(e.pointerId);if(!old)return;
 const before=fingers.size===2?dist():0;
 fingers.set(e.pointerId,{x:e.clientX,y:e.clientY});
 if(before>1){dolly(dist()/before);return;}
 heading-=(e.clientX-old.x)*.009;elevation=Math.min(1.1,Math.max(-.79,elevation+(e.clientY-old.y)*.009));mark();
};
canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=e=>fingers.delete(e.pointerId);
canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();status.textContent='3B bağlantı kesildi; sayfayı yenile.';setEnabled(false);setPlaying(false);});
canvas.addEventListener('webglcontextrestored',()=>{if(model){setEnabled(true);mark();}});
new ResizeObserver(mark).observe(stage);
function frame(t){
 if(document.visibilityState!=='hidden'&&model){
  if(playing){
   phase+=Math.max(0,Math.min(.09,(t-trackStart)/1000))/track.duration;trackStart=t;
   if(phase>=1){if(desc(clips.value)?.loop)phase%=1;else{phase=1;setPlaying(false);}}
   time.value=phase*1000;dirty=true;
  }
  if(dirty){dirty=false;draw();}
 }
 requestAnimationFrame(frame);
}
const poseText=()=>[
 acroMode?'Kül Mahzeni · Akrobatik Dövüş hibrit provası':battleMode?'Kül Mahzeni · Dövüş provası':'Kül Mahzeni · 3B poz referansı',
 classes[current]+' · '+desc(clips.value).ad+' ['+clips.value+'] · '+(phase*track.duration).toFixed(2)+' sn / '+Math.round(phase*100)+'%',
 'Kamera: yatay '+Math.round(heading/rad)+'°, yükseklik '+Math.round(elevation/rad)+'°, yakınlık '+zoom.toFixed(2),
 ...(hip?['Kalça yüksekliği: '+hip+' cm · ayak kilidi '+($('#foot-lock').checked?'açık':'kapalı')]:[]),
 ...[...edits.entries()].map(([k,a])=>joints[k]+' ['+k+']: öne/arkaya '+a[0]+'°, dönüş '+a[1]+'°, yana '+a[2]+'°'),
 ...($('#pose-note').value.trim()?['İstek: '+$('#pose-note').value.trim()]:[])
];
function snapshot(edited){
 draw(edited,false);const c=document.createElement('canvas'),s=Math.min(1,780/canvas.width,750/canvas.height);c.width=Math.max(1,Math.round(canvas.width*s));c.height=Math.max(1,Math.round(canvas.height*s));
 c.getContext('2d').drawImage(canvas,0,0,c.width,c.height);return c;
}
function grabs(){setPlaying(false);const a=snapshot(false),b=snapshot(true);draw();return [a,b];}
function wrapped(g,text,max){
 const out=[];for(const raw of text.split('\n')){let line='';for(const word of raw.split(/\s+/)){
  if(word.length>45){if(line)out.push(line);line='';for(let i=0;i<word.length;i+=40)out.push(word.slice(i,i+40));continue;}
  if(line&&g.measureText(line+' '+word).width>max){out.push(line);line=word;}else line+=(line?' ':'')+word;
 }out.push(line);}return out;
}
function buildShare(){
 const [a,b]=grabs();const c=document.createElement('canvas');c.width=1140;
 const g=c.getContext('2d');g.font='24px system-ui';
 const lines=poseText().flatMap(line=>wrapped(g,line,1070));
 const imgW=525, imgH=Math.round(Math.min(660,imgW*a.height/a.width)),w=Math.round(Math.min(imgW,imgH*a.width/a.height));
 c.height=150+imgH+lines.length*33+34;
 g.fillStyle='#161a22';g.fillRect(0,0,c.width,c.height);g.fillStyle='#f2cd89';g.font='bold 32px system-ui';g.fillText('KÜL MAHZENİ · 3B POZ KARŞILAŞTIRMASI',32,48);
 g.font='bold 25px system-ui';g.fillStyle='#87e3d3';g.fillText((battleMode||acroMode)?'Temel prova pozu':'Orijinal poz',32,93);g.fillText('Önerdiğim poz',586,93);
 g.drawImage(a,32+(imgW-w)/2,108,w,imgH);g.drawImage(b,586+(imgW-w)/2,108,w,imgH);
 g.font='24px system-ui';g.fillStyle='#eeefe9';lines.forEach((l,i)=>g.fillText(l,35,155+imgH+i*33));
 return c.toDataURL('image/jpeg',.9);
}
function download(blob,name){
 const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),45000);
}
$('#share-pose').onclick=()=>{
 if(!action)return;
 try{
  const pixels=atob(buildShare().split(',')[1]),bytes=Uint8Array.from(pixels,x=>x.charCodeAt(0)),file=new File([bytes],'kul-mahzeni-poz.jpg',{type:'image/jpeg'}),packet={files:[file]};
  if(navigator.share&&navigator.canShare?.(packet)){
   navigator.share(packet).then(()=>{exp.textContent='Poz görseli paylaşıldı.';}).catch(e=>{if(e.name!=='AbortError'){download(file,file.name);exp.textContent='Görsel indiriliyor.';}});
  }else{download(file,file.name);exp.textContent='Görsel indiriliyor. ChatGPT’ye fotoğraf olarak ekle.';}
 }catch{exp.textContent='Görsel alınamadı. Modeli açıp tekrar dene.';}
};
$('#copy-pose').onclick=async()=>{
 const content=poseText().join('\n'),fallback=$('#pose-copy-text');
 try{await navigator.clipboard.writeText(content);fallback.hidden=true;exp.textContent='Poz metni kopyalandı.';}
 catch{fallback.value=content;fallback.hidden=false;fallback.focus();fallback.select();exp.textContent='Metin seçildi; kopyalayabilirsin.';}
};
$('#to-reference').onclick=()=>{
 try{
  const [a,b]=grabs(), note=$('#pose-note').value.trim();
  sessionStorage.setItem(handoff,JSON.stringify({
   cls:classes[current],subject:classes[current]+' · '+desc(clips.value).ad,
   time:(phase*track.duration).toFixed(2)+' sn',current:a.toDataURL('image/jpeg',.84),reference:b.toDataURL('image/jpeg',.84),
   note:(note||'3B Poz Atölyesi’nde hazırladığım pozu incele.')+'\n'+poseText().slice(1).filter(s=>!s.startsWith('İstek:')).join(' · ')}));
  location.href='referans.html?poz=1';
 }catch{exp.textContent='Aktarma yapılamadı. Paylaş düğmesinden görseli alabilirsin.';}
};
// Portable bridge runs only on an explicit click. The in-game mixer and its
// caches are not loaded or written. A staged bank always stays a download.
const bridge=window.KMClipBridge, message=$('#bridge-state'), slot=$('#bridge-slot'), watch=$('#bridge-watch');
let baked=null, replay=null, restored=false;
function resetBridge(){
 baked=null;replay=null;watch.setAttribute('aria-pressed','false');$('#bridge-back').hidden=true;
 watch.textContent='Dönüştürüleni izle';$('#bridge-url').hidden=true;
 $('#bridge-link').disabled=$('#bridge-test').disabled=!bridge||loading;
 for(const key of ['km','three','watch','step','bank','slot'])$('#bridge-'+key).disabled=true;
 message.textContent=bridge?'Önizleme hazır. Düzenlenmiş klibi dönüştür ve değerlendir.':'Klip Köprüsü yüklenmedi; sayfayı yenile.';
}
function restorePose(){
 if(restored)return;restored=true;
 if(!params.has('poz1')||params.get('sinif')!==current||params.get('klip')!==clips.value)return;
 try{
  const raw=params.get('poz1');if(raw.length>1700)throw Error();
  const [u,h,e,z,y,lock,a,base,show]=JSON.parse(raw);
  const inRange=(n,min,max)=>Number.isFinite(n)&&n>=min&&n<=max;
  if(!inRange(u,0,1)||!inRange(h,-4,4)||!inRange(e,-.79,.88)||!inRange(z,.7,2.9)||!inRange(y,-30,25)||!Number.isInteger(y)||
    ![lock,base,show].every(k=>typeof k==='boolean')||!Array.isArray(a)||a.length>Object.keys(joints).length||a.some(r=>!Array.isArray(r)||r.length!==2||
    !Object.hasOwn(joints,r[0])||!bones.has(r[0])||!Array.isArray(r[1])||r[1].length!==3||r[1].some(k=>!Number.isInteger(k)||Math.abs(k)>75)))throw Error();
  phase=u;time.value=phase*1000;heading=h;elevation=e;zoom=z;setHip(y);$('#foot-lock').checked=lock;
  edits=new Map(a);choose(a[0]?.[0]||active);original=base;cmp();points=show;layer.hidden=!show;$('#dots').setAttribute('aria-pressed',String(show));mark();
  message.textContent='Paylaşılan kare ve poz açıldı.';
 }catch{message.textContent='Geçersiz poz atlandı. Temel animasyon açıldı.';}
}
$('#bridge-link').onclick=async()=>{
 if(!track||loading)return;
 setPlaying(false);
 const url=new URL('poz.html',location.href),to=url.searchParams;
 to.set('sinif',current);if(battleMode||acroMode)to.set('prova',acroMode?'akrobatik':'dovus');
 to.set('klip',clips.value);
 const round=x=>+x.toFixed(6);
 to.set('poz1',JSON.stringify([round(phase),round(Math.atan2(Math.sin(heading),Math.cos(heading))),round(elevation),round(zoom),hip,$('#foot-lock').checked,[...edits],original,points]));
 url.hash='view';
 const field=$('#bridge-url');field.value=url.href;field.hidden=false;
 try{await navigator.clipboard.writeText(url.href);message.textContent='Kare bağlantısı kopyalandı. Notun ve indirdiğin dosyalar paylaşılmadı.';}
 catch{field.focus();field.select();message.textContent='Bağlantıyı seçip kopyalayabilirsin.';}
};
function bakeCurrent(){
 if(!track||loading||!bridge)return;
 const u=phase,info=desc(clips.value);
 const source={kind:info.make?'retargeted-mocap':info.beats?'authored-study':'authored-bank',clip:clips.value,
  base:info.clip||null,reference:info.reference||null,editCount:edits.size,hipCm:hip,footLock:$('#foot-lock').checked};
 if(info.make)source.credit='Female1_A07_Crouch · ACCAD / The Ohio State University · https://accad.ohio-state.edu/research/motion-lab/mocap-system-and-data · CC BY 3.0 https://creativecommons.org/licenses/by/3.0/ · 58–114 adapted, edited and resampled';
 try{
  return bridge.bake({rig:current,id:clips.value,title:info.ad,loop:info.loop,duration:track.duration,rate:info.beats?120:60,segments:track.tracks[0].times.length-1,rest,source,
   sample:t=>{phase=t;apply(true);return bones;}});
 }finally{phase=u;apply(!original);mark();}
}
$('#bridge-test').onclick=()=>{
 if(!track||loading||!bridge)return;
 setPlaying(false);resetBridge();
 try{
  const packet=bakeCurrent(),decoded=THREE.AnimationClip.parse(bridge.three(packet));
  const bindings=bindTracks(decoded);if(bindings.length!==decoded.tracks.length)throw Error('İskelette eksik eklem var.');
  baked={packet,bindings};
  const {clip,metrics:m}=packet;
  const mText=clip.n+' kare · '+m.sampleHz.toFixed(1)+' Hz · '+clip.t.length+' iz. Örneklerde en büyük yerel dönüşüm hatası: '+m.maxLocalAngleErrorDeg.toFixed(4)+'° / '+(m.maxLocalPositionError*1000).toFixed(3)+' mm. En büyük eklem adımı: '+(m.joint?(joints[m.joint]||m.joint)+' · '+m.frame+'. kare · '+m.maxStepDeg.toFixed(1)+'°':'sabit');
  message.textContent=mText;
  $('#bridge-step').disabled=!m.joint;
  select(slot,[['','Bir yuva seç'],...Object.entries(data.klip).map(([k,c])=>[k,c.ad+' · '+k])]);
  for(const key of ['km','three','watch','slot'])$('#bridge-'+key).disabled=false;
 }catch(e){message.textContent='Klip dönüştürülemedi: '+e.message;}
};
slot.onchange=()=>{$('#bridge-bank').disabled=!baked||!slot.value;};
for(const mode of ['km','three','bank'])$('#bridge-'+mode).onclick=()=>{
 if(!baked||loading)return;
 try{
  const p=baked.packet,doc=mode==='km'?p:mode==='three'?bridge.three(p):bridge.stage(data,p,slot.value);
  if(mode==='bank')doc.bridgeSource={...p.source,slot:slot.value};
  download(new Blob([JSON.stringify(doc)],{type:'application/json'}),current+'-'+p.id+'-'+(mode==='bank'?slot.value+'.trial':mode)+'.json');
 }catch(e){message.textContent='İndirme yapılamadı: '+e.message;}
};
$('#bridge-step').onclick=()=>{
 if(!baked||loading)return;
 const {clip,metrics}=baked.packet;
 if(!replay){original=false;cmp();}
 choose(metrics.joint);scrub(metrics.frame/(clip.n-1));stage.scrollIntoView({block:'start'});
};
watch.onclick=()=>{
 if(!baked||loading)return;
 setPlaying(false);replay=replay?null:baked.bindings;
 if(replay){original=false;cmp();}
 watch.setAttribute('aria-pressed',String(!!replay));$('#bridge-back').hidden=!replay;
 watch.textContent=replay?'Atölye pozuna dön':'Dönüştürüleni izle';
 stage.scrollIntoView({block:'start'});mark();
};
$('#bridge-back').onclick=()=>watch.click();
for(const id of [...angles,'hip-height','foot-lock','zero-all','zero-bone']){
 const el=$('#'+id);
 el.addEventListener(id.startsWith('zero')?'click':id==='foot-lock'?'change':'input',()=>{resetBridge();mark();});
}
$('#compare').addEventListener('click',()=>{if(replay)resetBridge();});
load(heroes.value);requestAnimationFrame(frame);
})();
