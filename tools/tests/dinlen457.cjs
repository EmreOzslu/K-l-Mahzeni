// 457 · dinlenme taşı: taş, oturma/bağdaş/kalkış, poz, leğen yüksekliği, kamera, hasarsız oda, defter. node tools/tests/dinlen457.cjs
// Node koşum düzeneği (oyunun kendisi değil; tarayıcı yokken mantık denetimi)
const fs=require('fs'),vm=require('vm'),path=require('path');
const R=process.cwd();
function el(){const cls=new Set(),kids=[];const o={id:'',className:'',innerHTML:'',style:{},dataset:{},children:kids,
 classList:{add:c=>cls.add(c),remove:(...c)=>c.forEach(x=>cls.delete(x)),contains:c=>cls.has(c),toggle:(c,f)=>{(f===undefined?!cls.has(c):f)?cls.add(c):cls.delete(c);}},
 appendChild(k){kids.push(k);return k;},addEventListener(){},querySelector(){return o.sub||(o.sub=el());},set onclick(f){o._oc=f;},get onclick(){return o._oc;}};return o;}
const body=el(),head=el(),byId={};
const document={body,head,getElementById:id=>byId[id]||null,createElement:()=>{const e=el();return new Proxy(e,{set(t,k,v){t[k]=v;if(k==='id')byId[v]=t;return true;}});}};
const ctx={console,Math,Float32Array,Float64Array,Uint8Array,Int16Array,Array,Object,JSON,Number,String,Boolean,Infinity,NaN,isFinite,parseInt,Set,Proxy,
 atob:s=>Buffer.from(s,'base64').toString('latin1'),performance:{now:()=>0},document,requestAnimationFrame:f=>f(),setTimeout:()=>0,clearTimeout(){},addEventListener(){}};
ctx.window=ctx;ctx.self=ctx;ctx.globalThis=ctx;vm.createContext(ctx);
const run=(f,src)=>vm.runInContext(src||fs.readFileSync(path.join(R,f),'utf8'),ctx,{filename:f});
run('vendor/three-r147/build/three.min.js');
run('stub',`var SET={sound:true},LOW=false,T=1,MODE='play',P=null,Z=null,PANEL=null,SEL=null,PTAB=null,XTICK=[],INP={mv:{x:0,z:0}},RULE={t:0,still:0};
var ON={add(){}};var MSG=[];function msg(t){MSG.push(t);}function T16(a){return a;}function sfx(){}function esc(s){return String(s);}
var AU={ctx:null,m:null};var MEL=0;function mel6(){MEL++;return {output:{connect(){}},play(){},pause(){}};}var DSYNC=0;function dmusWant(){return true;}function dmusSync(){DSYNC++;}
var AMB75={pts:{visible:true}};var FLOORS_PER_ACT=50;function realFloor(z){return !!(z&&z.kind==='dungeon')}
function inRoom268(r,x,y,m){return x>=r.x-m&&x<=r.x+r.w+m&&y>=r.y-m&&y<=r.y+r.h+m;}
function cellAt(){return 0;}
var RG={box:new THREE.BoxGeometry(1,1,1),sph:new THREE.SphereGeometry(1,6,4)};var PM_={stoneD:new THREE.MeshBasicMaterial()};function propMats(){return PM_;}
function mesh(g,m,par,x,y,z,sx,sy,sz){const o=new THREE.Mesh(g,m);o.position.set(x||0,y||0,z||0);if(sx!=null)o.scale.set(sx,sy==null?sx:sy,sz==null?sx:sz);par.add(o);return o;}
var camera=new THREE.PerspectiveCamera(50,1.6,.1,200);
function updateCamera(){camera.position.set(P.x,13.8,P.z+7.6);camera.lookAt(P.x,0,P.z);camera.updateMatrixWorld(true);}
var BIND=null;function applyStance180(r,K,p){K.s.position.set(0,0,0);if(BIND)for(const [b,q] of BIND)b.quaternion.copy(q);K.s.updateMatrixWorld(true);}
var SKILLS={s_a:{n:'Alev',d:'yak',el:'fire',ic:'fire',cost:5,tags:['spell']},s_b:{n:'Kor',d:'yak',el:'fire',ic:'fire',cost:6,tags:['area']}};
var ICON={fire:'<path/>'},ELC={fire:'#f00'},RARN=['Normal','Büyülü'];
var TREE=[{id:0,t:'c',name:'Başlangıç',st:{}},{id:1,t:'s',st:{}},{id:2,t:'n',name:'Kor Kalbi',st:{},d:'ateş'},{id:3,t:'k',name:'Kül Ruhu',st:{},d:'ruh'}];
function nodeText(n){return n.d||'';}function cellHTML(){return '<button class="ic5"></button>';}function itemCol(){return '#fff';}function labelText(it){return it.name;}
var COMBO=[{n:'Kor Zinciri',t:(a,b)=>a.el==='fire'&&b.el==='fire'&&a.key!==b.key,c:0xff8a30},{n:'Buhar Patlaması',t:(a,b)=>a.el==='fire'&&b.el==='cold',c:0xe0f0ff}];
var ACTRULE=[{n:'Kül Yağmuru',d:'kor düşer'}],SYSL=[['⛬','Kuyu','sonsuz']],LORE=['Kül ilk yağdığında kimse korkmadı.'];
function openPanel(k,t){PANEL=k;PTAB=t||null;}`);
run('src/js/x/457_dinlenme_tasi.js',fs.readFileSync(path.join(R,'src/js/x/457_dinlenme_tasi.js'),'utf8').replace(/^const (\w+)=/gm,'var $1='));

function rig(THREE,file){
 const b=fs.readFileSync(file),L=b.readUInt32LE(12),doc=JSON.parse(b.slice(20,20+L));
 const sk=doc.skins[0],objs=doc.nodes.map(n=>{const o=sk.joints.includes(doc.nodes.indexOf(n))?new THREE.Bone():new THREE.Object3D();o.name=n.name||'';
  if(n.translation)o.position.fromArray(n.translation);if(n.rotation)o.quaternion.fromArray(n.rotation);if(n.scale)o.scale.fromArray(n.scale);return o;});
 doc.nodes.forEach((n,i)=>(n.children||[]).forEach(c=>objs[i].add(objs[c])));
 const root=new THREE.Group();doc.scenes[0].nodes.forEach(i=>root.add(objs[i]));
 const bones=sk.joints.map(i=>objs[i]),mesh=new THREE.Object3D();mesh.isSkinnedMesh=true;mesh.skeleton={bones};root.add(mesh);
 return {root,bones};
}
const THREE=ctx.THREE,D=()=>ctx.DIN457,dt=1/60;
let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('✘ '+m);}else console.log('✓ '+m);};
const tick=n=>{for(let i=0;i<n;i++){for(const f of ctx.XTICK)f(dt);ctx.applyStance180(ctx.P.rig,ctx.P.rig.kg,ctx.P);}};
function zone(){const g=new THREE.Group();return {kind:'dungeon',group:g,inter:[],labels:[],rooms:[],enemies:[],safe268:{r:{x:0,y:0,w:10,h:10},x:5,y:5,n:0}};}
const v=new THREE.Vector3();

for(const cls of['sovalye','cadi','okcu']){
 console.log('-- '+cls);
 const file=`${R}/assets/hero/${cls==='okcu'?'sovalye':cls}.glb`,{root,bones}=rig(THREE,file);
 // gövde: rig kökü (zemin) → gövde (ölçekli) → GLB
 const rroot=new THREE.Group(),bodyG=new THREE.Group();bodyG.scale.setScalar(1.1);rroot.add(bodyG);bodyG.add(root);rroot.updateMatrixWorld(true);
 ctx.BIND=bones.map(b=>[b,b.quaternion.clone()]);
 const K={s:root},rg={root:rroot,kg:K};
 ctx.Z=zone();ctx.P={cls,load:['s_a','s_b'],x:3,z:3,face:0,rig:rg,roll:0,dead:false,hp:100,mp:50,ail:{ign:1,ignD:3},ifr:0,eq:{weapon:{name:'Paslı Kılıç',rar:1,il:4}},tree:[0,1,2,3],treePts:2,act:null};
 ctx.SET.dinlen457=true;D().stop();ctx.MSG.length=0;
 tick(1);
 const st=ctx.Z.inter.find(i=>i.kind==='rest457');
 ok(st&&/Dinlenme Taşı/.test(st.label)&&Math.hypot(st.x-5,st.z-5)>1.5,'taş ateşin yanında, etiketi görünür');
 ok(ctx.Z.group.children.length===1,'taş sahneye eklendi (tek grup)');
 // oda dışında oturulmaz
 ctx.P.x=20;ctx.P.z=20;st.act();ok(D().st===0,'oda dışında oturulmaz');ctx.P.x=3;ctx.P.z=3;
 // yakında düşman varken oturulmaz
 ctx.Z.enemies.push({x:5,z:4,dead:false});st.act();ok(D().st===0&&ctx.MSG.length===1,'yakında düşman: uyarı, oturma yok');ctx.Z.enemies.length=0;
 // ayakta leğen yüksekliği
 const pel=bones.find(b=>b.name==='pelvis');ctx.applyStance180(rg,K,ctx.P);rroot.updateMatrixWorld(true);const ys=pel.getWorldPosition(v).y,g=0;
 st.act();ok(D().st===1&&ctx.document.body.classList.contains('rest457'),'oturma başladı, şerit sınıfı açık');
 ok(Math.abs(ctx.P.face-Math.atan2(5-3,5-3))<1e-6,'yüzü ateşe dönük');
 let worst=0,min=9;
 for(let i=0;i<150;i++){tick(1);rroot.updateMatrixWorld(true);
  for(const b of bones){const q=b.quaternion;if(![q.x,q.y,q.z,q.w].every(Number.isFinite)||Math.abs(q.length()-1)>1e-3){worst=1;}}
  min=Math.min(min,pel.getWorldPosition(v).y);}
 ok(!worst,'bütün dönüşler geçerli ve birim');
 ok(D().st===2,'bağdaşa geçti');
 const posed=cls!=='okcu';
 const yb=pel.getWorldPosition(v).y;
 if(posed){ok(Math.abs((yb-g)/(ys-g)-.0975)<.02,`bağdaşta leğen ${(yb/ys).toFixed(3)} × ayakta (beklenen 0.0975)`);}
 else ok(Math.abs(yb-ys)<1e-6,'pozsuz sınıf: iskelete dokunulmadı');
 if(posed){let lo=9,lb='';for(const b of bones){if(!/foot|ball|calf|thigh|hand|pelvis/.test(b.name))continue;const y=b.getWorldPosition(v).y;if(y<lo){lo=y;lb=b.name;}}
  const hd=bones.find(b=>b.name==='head').getWorldPosition(v).y;console.log(`   en alçak kemik ${lb} ${lo.toFixed(3)} m · baş ${hd.toFixed(2)} m · ayakta leğen ${ys.toFixed(2)} m`);
  ok(lo>.07,'bağdaşta kemikler yerin altına inmiyor');}
 // kamera
 for(let i=0;i<240;i++)for(const f of ctx.XTICK)f(dt);
 ctx.updateCamera(dt,false);const C=ctx.camera.position,T=new THREE.Vector3(ctx.P.x,.75,ctx.P.z);
 const d0=Math.hypot(0,13.8-.75,7.6),e0=Math.atan2(13.8-.75,7.6),d1=C.distanceTo(T),e1=Math.atan2(C.y-.75,Math.hypot(C.x-T.x,C.z-T.z));
 ok(Math.abs(d1/d0-.5)<.02&&Math.abs(e1/e0-.7)<.02,`kamera uzaklık ×${(d1/d0).toFixed(2)}, açı ×${(e1/e0).toFixed(2)}`);
 // hasarsız oda
 ok(ctx.P.ifr>0&&ctx.P.ail.ign===0&&ctx.RULE.t>=1.4&&ctx.RULE.still===0,'oda: dokunulmazlık, yanma yok, bölge kuralı durdu');
 ctx.P.hp=40;tick(1);ok(ctx.P.hp===100,'oda içinde düşen can geri geldi');
 ok(ctx.AMB75.pts.visible===false,'dinlenirken kül zerreleri gizli');
 ok(ctx.dmusWant()===false,'zindan müziği kısıldı');
 // defter
 let fine=true;for(const [k] of D().TABS){D().tab=k;try{D().render();const h=D()['h_'+k]();if(!h||h.length<10)fine=false;}catch(e){fine=false;console.log(e);}}
 ok(fine,'defterin altı sekmesi doluyor');
 ok(/Kor Zinciri/.test(D().h_cb())&&/Alev → Kor/.test(D().h_cb()),'kombo: yükteki çift işaretli');
 ok(/2 pasif puan/.test(D().h_pas()),'pasif: harcanmamış puan uyarısı');
 // hareketle kalk
 ctx.INP.mv.x=1;tick(1);ctx.INP.mv.x=0;ok(D().st===3&&D().quick===1,'hareket: hızlı kalkış');
 ok(!ctx.document.body.classList.contains('rest457'),'şerit kapandı');
 tick(120);ok(D().st===0&&D().w===0,'kalkış bitti');
 rroot.updateMatrixWorld(true);ok(Math.abs(pel.getWorldPosition(v).y-ys)<1e-6,'leğen ayakta yüksekliğine döndü');
 ok(ctx.AMB75.pts.visible===true&&ctx.dmusWant()===true,'kül zerreleri ve zindan müziği geri');
 // taşla aç-kapa, sonra odadan çıkış
 st.act();tick(10);st.act();ok(D().st===3&&D().quick===0,'taşa yeniden basınca sakin kalkış');tick(200);ok(D().st===0,'kalkış bitti');
 st.act();tick(5);ctx.P.roll=.2;tick(1);ctx.P.roll=0;ok(D().st===3,'takla kaldırır');tick(120);
 st.act();tick(5);ctx.P.dead=true;tick(1);ctx.P.dead=false;ok(D().st===0,'ölüm her şeyi kapatır');
 // kapatma
 ctx.SET.dinlen457=false;st.act();tick(1);ok(D().st===0,'SET.dinlen457=false: oturulmaz');
 ctx.Z=zone();tick(1);ok(!ctx.Z.inter.length,'SET.dinlen457=false: taş çıkmaz');ctx.SET.dinlen457=true;
}
console.log(`hata ${bad}`);process.exit(bad?1:0);
