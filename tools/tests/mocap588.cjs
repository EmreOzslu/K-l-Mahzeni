// 588 · 100'er hareket kaydı: veri (sayılar, yuvalar, birim dönüşler) ve oyun bağı (vuruş adımı, beceri, tepki, bekleme,
// kapatma, takla, LOW, azaltılmış hareket). Tarayıcı yokken mantık denetimi; oyunun kendisi değil. node tools/tests/mocap588.cjs
const fs=require('fs'),vm=require('vm'),path=require('path');
const R=process.cwd();const now={t:1000};
const ctx={console,Math,Float32Array,Float64Array,Uint8Array,Int16Array,Array,Object,JSON,Number,String,Boolean,Infinity,NaN,isFinite,parseInt,Error,Promise,
 atob:s=>Buffer.from(s,'base64').toString('latin1'),performance:{now:()=>now.t}};
ctx.window=ctx;ctx.self=ctx;ctx.globalThis=ctx;vm.createContext(ctx);
const run=(f,src)=>vm.runInContext(src||fs.readFileSync(path.join(R,f),'utf8'),ctx,{filename:f});
const bin=fs.readFileSync(path.join(R,'assets/hareket/mocap588.bin'));
ctx.fetch=url=>Promise.resolve({ok:url.startsWith('assets/hareket/mocap588.bin?v='),status:200,arrayBuffer:()=>Promise.resolve(bin.buffer.slice(bin.byteOffset,bin.byteOffset+bin.length))});
run('vendor/three-r147/build/three.min.js');
run('stub',`var Z={kind:'dungeon',enemies:[]},TOWN={kind:'town',enemies:[]},TEMAS272={phase:p=>p.actT},SET={},LOW=false,MODE='play',P=null,AU={},TEX={},XTICK=[],KOR182={reduce:{matches:false}},ST={maxHp:100};
var ON={_:{},add(ev,fn,p){(this._[ev]||(this._[ev]=[])).push({fn,p:p||0});this._[ev].sort((a,b)=>b.p-a.p);},emit(ev,a,b,c,d){for(const h of this._[ev]||[])h.fn(a,b,c,d);}};
function ringFx(){}function sparks(){}function smoke(){}function impactDecal(){}function flashFx(){}function shake(){}function camPunch(){}function tone(){}function nz(){}
var VURUS428={lv:()=>1,calm:()=>false,weight:()=>1,COL:{phys:[1],fire:[1],cold:[1],light:[1]},HEX:{phys:1,fire:1,cold:1,light:1}};
var SILAH498={S:{cur:null}};var FL=0,CH=0,NPC=0,XP=0;
function flask(i){if(P.fl[i]<1)return;P.fl[i]--;FL++;}function openChest(){CH++;}function openNpc(){NPC++;}function gainXp(n){XP+=n;if(XP>=10){XP=0;P.lvl++;}}
var BIND=null;function applyStance180(r,K,p){ if(BIND)for(const [b,q] of BIND)b.quaternion.copy(q); }`);
const data=fs.readFileSync(path.join(R,'src/js/oynanis/02b_data.js'),'utf8');
const lit=(src,head)=>{const i=src.indexOf(head);let d=0,j=i+head.length-1;for(;j<src.length;j++){if(src[j]==='{')d++;else if(src[j]==='}'){d--;if(!d)break;}}return src.slice(i+head.length-1,j+1);};
run('skills','var SKILLS='+lit(data,'const SKILLS={')+';');
run('w498','var W498='+lit(fs.readFileSync(path.join(R,'src/js/x/498_silah_tarzi.js'),'utf8'),'const W498={')+';');
for(const f of['434_akrobatik_vurgu.js','435_guclu_beceri.js','441_ozgun_beceri.js','455_mocap_beceri.js','588_mocap_yuz.js'])
 run('src/js/x/'+f,fs.readFileSync(path.join(R,'src/js/x',f),'utf8').replace(/^const (\w+)=/gm,'var $1='));
function rig(THREE,file){
 const b=fs.readFileSync(file),L=b.readUInt32LE(12),doc=JSON.parse(b.slice(20,20+L));
 const sk=doc.skins[0],objs=doc.nodes.map(n=>{const o=sk.joints.includes(doc.nodes.indexOf(n))?new THREE.Bone():new THREE.Object3D();o.name=n.name||'';
  if(n.translation)o.position.fromArray(n.translation);if(n.rotation)o.quaternion.fromArray(n.rotation);if(n.scale)o.scale.fromArray(n.scale);return o;});
 doc.nodes.forEach((n,i)=>(n.children||[]).forEach(c=>objs[i].add(objs[c])));
 const root=new THREE.Group();doc.scenes[0].nodes.forEach(i=>root.add(objs[i]));
 const bones=sk.joints.map(i=>objs[i]),mesh=new THREE.Object3D();mesh.isSkinnedMesh=true;mesh.skeleton={bones};root.add(mesh);
 root.updateMatrixWorld(true);return {root,bones};
}
let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('✘ '+m);}};
(async()=>{
const THREE=ctx.THREE,X=ctx.MOCAP588,M=ctx.MOCAP455,IDX=ctx.MOCAP588_IDX,BONES=ctx.MOCAP455_DATA.bones.length;
// ---- veri ----
ok(bin.length===ctx.MOCAP588_BIN.bytes,'bin boyu dizinle uyuşmuyor');
const COMBAT='ashrkc',seen=new Set();
for(const cls of['sovalye','cadi']){
 const rows=IDX[cls],ids=new Set(rows.map(r=>r[0]));
 ok(rows.length===100,`${cls}: ${rows.length} klip (100 bekleniyor)`);ok(ids.size===rows.length,`${cls}: kimlik tekrarı`);
 const fight=rows.filter(r=>COMBAT.includes(r[1][0])).length;ok(fight===70,`${cls}: dövüş ${fight} (70 bekleniyor)`);
 ok(rows.length-fight===30&&rows.every(r=>COMBAT.includes(r[1][0])||'io'.includes(r[1][0])),`${cls}: diğer 30 değil`);
 for(const r of rows){
  ok(r[4]>=12&&r[4]<=48&&r[2]>=.3&&r[2]<=3.7&&r[3]>.5&&r[3]<=1,`${cls} ${r[0]}: süre/anahtar/ağırlık aralık dışı`);
  ok((r[5]+r[4]*BONES*4)*2<=bin.length,`${cls} ${r[0]}: veri dışı`);
  for(let i=0;i<r[4]*BONES;i++){const o=r[5]+i*4;const q=[0,1,2,3].map(k=>bin.readInt16LE((o+k)*2)/32767),l=Math.hypot(...q);if(Math.abs(l-1)>.002){ok(false,`${cls} ${r[0]}: birim olmayan dönüş`);break;}}
  ok(!seen.has(r[5]),`${cls} ${r[0]}: aynı veri iki kez`);seen.add(r[5]);
 }
 const has=y=>rows.some(r=>r[1]===y);
 for(const m in ctx.W498)if(ctx.W498[m].cls===cls)ctx.W498[m].H.forEach((_,k)=>ok(has(`a:${m}:${k}`),`${cls}: ${m} ${k+1}. vuruşa klip yok`));
 for(const id in ctx.SKILLS)if(id.startsWith(cls==='sovalye'?'s_':'c_'))ok(has('s:'+id),`${cls}: ${id} becerisine klip yok`);
 for(const y of['h:hafif','h:agir','h:arka','h:bas','h:seri','r:toparlan','k:bitir','k:kritik','c:hazir','c:meydan','c:yorgun','c:cek','i:kasaba','i:zindan','o:iksir','o:sandik','o:npc','o:seviye','o:zafer','o:giris'])ok(has(y),`${cls}: ${y} yuvası boş`);
}
// ---- duruş ve silah eli (15 Ara): göğüs geriye kıvrılmasın, vuruşu silahın durduğu hand_l yapsın ----
{const E=new THREE.Euler(),q=new THREE.Quaternion(),d=new THREE.Quaternion(),a=new THREE.Vector3(),b=new THREE.Vector3();
 for(const cls of['sovalye','cadi']){
  const {root,bones}=rig(THREE,path.join(R,`assets/hero/${cls}.glb`)),N=ctx.MOCAP455_DATA.bones,B=N.map(n=>bones.find(x=>x.name===n));
  const bind=B.map(x=>x.quaternion.clone()),chest=B[N.indexOf('spine_03')],head=B[N.indexOf('head')];
  const tip=s=>bones.find(x=>x.name==='middle_01_'+s);
  const c0=chest.getWorldQuaternion(new THREE.Quaternion()).invert(),h0=head.getWorldQuaternion(new THREE.Quaternion()).invert();
  let lo=0,hi=0,hl=0,share=0,na=0;
  const pose=(r,k)=>{for(let j=0;j<N.length;j++){const o=(r[5]+(k*N.length+j)*4)*2;B[j].quaternion.set(bin.readInt16LE(o)/32767,bin.readInt16LE(o+2)/32767,bin.readInt16LE(o+4)/32767,bin.readInt16LE(o+6)/32767).normalize();}root.updateMatrixWorld(true);};
  for(const r of IDX[cls]){
   let L=0,Rr=0,pl=null,pr=null;
   for(let k=0;k<r[4];k++){
    pose(r,k);
    E.setFromQuaternion(d.copy(chest.getWorldQuaternion(q)).multiply(c0),'YXZ');lo=Math.min(lo,E.x);hi=Math.max(hi,E.x);
    E.setFromQuaternion(d.copy(head.getWorldQuaternion(q)).multiply(h0),'YXZ');hl=Math.max(hl,Math.abs(E.x));
    tip('l').getWorldPosition(a);tip('r').getWorldPosition(b);if(pl){L+=a.distanceTo(pl);Rr+=b.distanceTo(pr);}pl=a.clone();pr=b.clone();
   }
   if(r[1].startsWith('a:')){share+=L/(L+Rr+1e-9);na++;}
  }
  // 455'in kendi klipleri de aynı yöntemle üretildi: aynı sınırlar
  let lo5=0,hi5=0;
  for(const k in ctx.MOCAP455_DATA[cls]){const D=ctx.MOCAP455_DATA[cls][k],raw=Buffer.from(D.q,'base64'),n=ctx.MOCAP455_DATA.keys;
   for(let i=0;i<n;i++){for(let j=0;j<N.length;j++){const o=(i*N.length+j)*8;B[j].quaternion.set(raw.readInt16LE(o)/32767,raw.readInt16LE(o+2)/32767,raw.readInt16LE(o+4)/32767,raw.readInt16LE(o+6)/32767).normalize();}
    root.updateMatrixWorld(true);E.setFromQuaternion(d.copy(chest.getWorldQuaternion(q)).multiply(c0),'YXZ');lo5=Math.min(lo5,E.x);hi5=Math.max(hi5,E.x);}}
  ok(lo5>-.18&&hi5<.63,`${cls}: 455 kliplerinde göğüs ${Math.round(lo5*57.3)}°..${Math.round(hi5*57.3)}°`);
  B.forEach((x,j)=>x.quaternion.copy(bind[j]));
  const deg=x=>Math.round(x*180/Math.PI);
  ok(lo>-.18,`${cls}: göğüs ${deg(lo)}° geriye kıvrılıyor (en çok -10°)`);ok(hi<.63,`${cls}: göğüs ${deg(hi)}° öne eğiliyor (en çok 36°)`);
  ok(hl<.55,`${cls}: baş ${deg(hl)}° eğiliyor (en çok 30°)`);
  ok(share/na>.55,`${cls}: vuruşlarda iş silah elinde değil (%${Math.round(100*share/na)})`);
  console.log(`  ${cls}: göğüs ${deg(lo)}°..${deg(hi)}°, baş en çok ${deg(hl)}°, vuruşta silah eli payı %${Math.round(100*share/na)}`);
 }}
// ---- yükleme ----
ctx.P={cls:'sovalye',x:0,z:0,face:0,roll:0,dead:false,hp:100,fl:[2,2],lvl:1,load:['s_yarma'],moving:0};
X.load();await new Promise(r=>setTimeout(r,20));ok(X.st===2,'bin yüklenmedi');
// ---- eylem klipleri: her beceri ve her vuruş adımı ----
let n=0,acts=0;const v=new THREE.Vector3();
for(const cls of['sovalye','cadi']){
 const {root,bones}=rig(THREE,`${R}/assets/hero/${cls}.glb`);
 ctx.BIND=bones.map(b=>[b,b.quaternion.clone()]);
 const K={s:root,motion180:{}},rg={kg170:K},hand=bones.find(b=>b.name==='hand_r');
 const cases=Object.keys(ctx.SKILLS).filter(k=>k.startsWith(cls==='sovalye'?'s_':'c_')).map(id=>[id,null]);
 for(const m in ctx.W498)if(ctx.W498[m].cls===cls)ctx.W498[m].H.forEach((_,k)=>cases.push([cls==='sovalye'?'s_yarma':'c_kivilcim',{m,k}]));
 for(const [id,w] of cases){
  n++;Object.assign(ctx.P,{cls,act:ctx.SKILLS[id].anim||'x',actSk:ctx.SKILLS[id],actStamp:n,actDur:.62,actT:0,load:[id],rig:rg,roll:0});
  ctx.SILAH498.S.cur=w?{key:id,m:w.m,k:w.k}:null;M.cur=null;M.cast=null;
  now.t+=5000;ctx.ON.emit('skill',0);
  const want=w?`a:${w.m}:${w.k}`:'s:'+id,row=IDX[cls].find(r=>r[1]===want);
  ok(M.cur&&M.cur.k==='588:'+row[0],`${cls} ${want}: 588 klibi başlamadı (${M.cur&&M.cur.k})`);
  if(!(ctx.SKILLS[id].cost>0))ok(true,'');else ok(ctx.BECERI435.row===null,`${cls} ${id}: 435/441 satırı kapanmadı`);
  let maxd=0;root.updateMatrixWorld(true);hand.getWorldPosition(v);const h0=v.clone();
  for(let k=1;k<=60;k++){ctx.P.actT=k*.62/50;ctx.applyStance180(rg,K,ctx.P);
   root.updateMatrixWorld(true);hand.getWorldPosition(v);maxd=Math.max(maxd,v.distanceTo(h0));
   for(const b of bones){const q=b.quaternion;if(![q.x,q.y,q.z,q.w].every(Number.isFinite)){ok(false,`${cls} ${want}: bozuk dönüş`);break;}}}
  ok(maxd>.02,`${cls} ${want}: klip eli oynatmadı (${maxd.toFixed(3)} m)`);ok(!M.cur,`${cls} ${want}: klip bitmedi`);
  ctx.applyStance180(rg,K,ctx.P);root.updateMatrixWorld(true);hand.getWorldPosition(v);ok(v.distanceTo(h0)<1e-6,`${cls} ${want}: sonda el yerine dönmedi`);
  acts++;
 }
 // ---- tepki ve bekleme katmanı ----
 Object.assign(ctx.P,{act:null,actSk:null,load:['x']});ctx.SILAH498.S.cur=null;M.cur=null;
 const tick=(s,dt=1/60)=>{for(let t=0;t<s;t+=dt){now.t+=dt*1000;for(const f of ctx.XTICK)f(dt);ctx.applyStance180(rg,K,ctx.P);}};
 const layer=(label,y)=>{ok(X.L.d&&X.L.y===y,`${cls} ${label}: ${y} başlamadı (${X.L.y})`);const d0=X.L.d;let maxd=0;root.updateMatrixWorld(true);
  for(let i=0;i<30;i++){tick(.05);root.updateMatrixWorld(true);hand.getWorldPosition(v);maxd=Math.max(maxd,v.distanceTo(h0b));}
  ok(maxd>.005,`${cls} ${label}: el oynamadı`);tick(4);ok(X.L.d!==d0,`${cls} ${label}: bitmedi`);};
 ctx.applyStance180(rg,K,ctx.P);root.updateMatrixWorld(true);hand.getWorldPosition(v);const h0b=v.clone();
 ctx.Z={kind:'dungeon',enemies:[]};tick(1.5);X.stop();
 ctx.ON.emit('hurt',30,{x:0,z:3});layer('ağır darbe','h:agir');
 ctx.ON.emit('hurt',5,{x:0,z:-3});layer('arkadan darbe','h:arka');
 ctx.ON.emit('hurt',5,{x:0,z:3});tick(.5);ctx.ON.emit('hurt',5,{x:0,z:3});ok(X.L.y==='h:seri',`${cls}: seri darbe başlamadı`);tick(4);
 ctx.ON.emit('kill',{boss:true});tick(.6);ok(X.L.y==='o:zafer',`${cls}: boss zaferi başlamadı`);tick(4);
 ctx.flask(0);tick(.02);ok(X.L.y==='o:iksir',`${cls}: iksir başlamadı`);tick(4);
 ctx.openChest({});ok(X.L.y==='o:sandik',`${cls}: sandık başlamadı`);tick(4);
 ctx.openNpc('x');ok(X.L.y==='o:npc',`${cls}: NPC selamı başlamadı`);tick(4);
 ctx.gainXp(10);tick(.4);ok(X.L.y==='o:seviye',`${cls}: seviye başlamadı`);tick(4);
 ctx.P.roll=.3;tick(.1);ctx.P.roll=0;let tp=false;for(let i=0;i<12&&!tp;i++){X.S.tpT=-99;ctx.P.roll=.3;tick(.05);ctx.P.roll=0;tick(.1);tp=X.L.y==='r:toparlan';tick(4);}ok(tp,`${cls}: takladan toparlanma yok`);
 ctx.Z={kind:'dungeon',enemies:[{x:0,z:5}]};X.S.cek=false;X.S.scan=0;tick(.3);ok(X.L.d&&X.L.y==='c:cek',`${cls}: ilk karşılaşma yok (${X.L.y})`);tick(4);
 X.S.hazT=-99;let hz=false;for(let i=0;i<40&&!hz;i++){tick(.05);hz=!!X.L.d&&X.L.y==='c:hazir';}ok(hz,`${cls}: hazır duruş yok (${X.L.y})`);tick(4);
 ctx.Z=ctx.TOWN;tick(.1);X.stop();X.S.idT=-99;X.S.stand=0;
 let idle=false;for(let i=0;i<300&&!idle;i++){tick(.05);idle=X.L.y==='i:kasaba'&&!!X.L.d;}ok(idle,`${cls}: kasaba beklemesi yok`);
 ctx.P.moving=.5;tick(.05);ok(!X.L.d,`${cls}: yürüyünce bekleme durmadı`);ctx.P.moving=0;
 // takla, LOW, azaltılmış hareket, kapatma
 ctx.Z={kind:'dungeon',enemies:[]};tick(.1);
 ctx.ON.emit('hurt',5,{x:0,z:3});ctx.P.roll=.3;tick(.05);ok(!X.L.d,`${cls}: takla tepkiyi durdurmadı`);ctx.P.roll=0;tick(1);
 ctx.LOW=true;tick(.05);ctx.ON.emit('hurt',5,{x:0,z:3});ok(!X.L.d,`${cls}: LOW'da tepki başladı`);ctx.LOW=false;tick(1);
 ctx.KOR182.reduce.matches=true;ctx.ON.emit('hurt',5,{x:0,z:3});ok(!X.L.d,`${cls}: azaltılmış harekette tepki başladı`);ctx.KOR182.reduce.matches=false;tick(1);
 ctx.SET.mocap588=false;ctx.ON.emit('hurt',5,{x:0,z:3});ok(!X.L.d,`${cls}: kapalıyken tepki başladı`);
 Object.assign(ctx.P,{act:'x',actSk:ctx.SKILLS.s_ezici,actStamp:++n,load:['s_ezici'],cls:'sovalye'});M.cur=null;ctx.ON.emit('skill',0);ok(!M.cur||!String(M.cur.k).startsWith('588'),`${cls}: kapalıyken 588 eylemi başladı`);
 ctx.SET.mocap588=true;ctx.P.cls=cls;tick(.1);
}
console.log(`588: ${IDX.sovalye.length+IDX.cadi.length} klip, ${acts} vuruş/beceri bağı denendi · ${(bin.length/1024).toFixed(0)} KB · hata ${bad}`);process.exit(bad?1:0);
})();
