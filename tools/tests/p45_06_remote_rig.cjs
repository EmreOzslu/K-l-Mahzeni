/* Native Chromium + actual Three r147. Real remote build/drop/update,
   170 model subscription/cancel and equipment visibility, production 429/99q wrappers.
   Dummy local rigs are generated scene objects, not live clients or assets. */
'use strict';
const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process'),A=require('node:assert/strict'),{chromium}=require('playwright');
const root=path.resolve(__dirname,'../..'),base=process.env.P45_REMOTE_BASE||'68351ef218465d3f5251c1ee5ff489553d7b07dc';
const paths=['src/js/ag/99q_netfx10.js','src/js/x/429_mobil_online.js'];
const old=paths.map(p=>cp.execFileSync('git',['show',base+':'+p],{cwd:root,encoding:'utf8'})),next=paths.map(p=>fs.readFileSync(path.join(root,p),'utf8'));
const cut=(s,a,b)=>{const i=s.indexOf(a),j=s.indexOf(b,i+1);A.ok(i>=0&&j>i,a);return s.slice(i,j)};
const read=p=>fs.readFileSync(path.join(root,p),'utf8'),net=read('src/js/ag/12_net.js'),body=read('src/js/x/170_sovalye.js'),rigsrc=fs.existsSync(path.join(root,'src/js/gorsel/04_rig.js'))?read('src/js/gorsel/04_rig.js'):cp.execFileSync('git',['show',base+':src/js/gorsel/04_rig.js'],{cwd:root,encoding:'utf8'});
const baseNet=cut(net,'function netBuildRemote(','function netLook('),dispose=rigsrc.match(/^function disposeRig\(r\).*$/m)[0],
 load=cut(body,'function load170(','/* dış hat'),wait=cut(body,'function wait170(','{const _bp=buildPlayerRig;'),
 dispose170=cut(body,'{const _dr=disposeRig;disposeRig=function(r){try{if(r){r.kgWaitCancel','{const _r=renderer.render;'),
 look=body.match(/^const EQ170=.*$/m)[0]+'\n'+cut(body,'function look170(','function eq170(');
const vendor=process.env.KM_THREE_R147||path.join(root,'vendor/three-r147/build/three.min.js');
(async()=>{const browser=await chromium.launch({executablePath:process.env.KM_CHROMIUM||undefined,args:['--no-sandbox']});try{
 const page=await browser.newPage();await page.addScriptTag({path:vendor});
 const r=await page.evaluate(({old,next,baseNet,dispose,load,wait,dispose170,look})=>{
  const run=src=>{
   let now=1000,remoteReads=0,trackEq=false,trackRemote=false,allowModel=false,viewCallback=null,renderCalls=0;
   const THREE=window.THREE,scene=new THREE.Scene(),eqIdentities=new Set(),seenGeometry=new Set(),seenMaterial=new Set(),visuals=[],attached=[],disposeCount={geometry:0,material:0},drops=[];
   const P={x:0,z:0,cls:'sovalye',eq:{}},NET={on:true,host:true,remote:{},pid:0},Z={kind:'town'};
   function makeRig(){const root=new THREE.Group(),yaw=new THREE.Group(),body=new THREE.Group();root.add(yaw);yaw.add(body);
    const weapon=new THREE.Group(),shield=new THREE.Group(),weaponL10=new THREE.Group();weapon.position.set(1,2,3);yaw.add(weapon,shield,weaponL10);
    return{root,yaw,body,weapon,shield,weaponL10,knee10:true,armR:new THREE.Group(),armL:new THREE.Group(),elbowR:new THREE.Group(),elbowL:new THREE.Group()};}
   const pnames=['kg_helm','kg_armor','kg_gloves','kg_boots','kg_belt','kg_start_armor','kg_start_gloves','kg_start_boots','kg_shoes'];
   function K(r){const s=new THREE.Group();r.root.add(s);const parts=Object.fromEntries(pnames.map(n=>[n,new THREE.Group()])),kafes=[new THREE.Group()];for(const k in parts)s.add(parts[k]);s.add(...kafes);return{s,parts,kafes,wh:0,gp0:[]}}
   const visual=r=>[pnames.map(n=>!!r.kg170.parts[n].visible),r.kg170.kafes.map(n=>!!n.visible),r.weapon.visible,r.shield.visible,r.weaponL10.visible,r.kg170.wh];
   function chargeView(r){const g=r.chO10;if(!g)return null;return{xyz:g.position.toArray(),scale:g.scale.toArray(),visible:g.visible,arms:[r.armR.rotation.x,r.armL.rotation.x,r.armL.rotation.z,r.elbowR.rotation.x,r.elbowL.rotation.x],geo:[...g.geometry.attributes.position.array,...g.geometry.index.array],color:g.material.color.getHex(),alpha:g.material.opacity,blend:g.material.blending,depthWrite:g.material.depthWrite};}
   function markGlow(r){const g=r.chO10;A0(!!g,'missing charge glow');if(!seenGeometry.has(g.geometry)){seenGeometry.add(g.geometry);g.geometry.addEventListener('dispose',()=>disposeCount.geometry++);}if(!seenMaterial.has(g.material)){seenMaterial.add(g.material);g.material.addEventListener('dispose',()=>disposeCount.material++);}return g;}
   const A0=(v,s)=>{if(!v)throw Error(s)};
   const env={P,NET,Z,scene,performance:{now:()=>now},THREE,
    buildRig:makeRig,FXG:{ring:new THREE.RingGeometry(.86,1,10)},allow:()=>allowModel,
    fixtureK:K,att170:r=>{attached.push(r);r.kg170=K(r);},
    render(){renderCalls++;},recordEq:e=>{if(trackEq)eqIdentities.add(e);return e;},recordVisual:r=>visuals.push(visual(r)),viewCallback:r=>{if(viewCallback)viewCallback(r);},
    drop:r=>drops.push(r),remoteReads:()=>remoteReads};
   const construct=new Function('env',`const {P,NET,Z,scene,performance,THREE,FXG,buildRig}=env,T=0,blobMat={};
    const CLASSES={sovalye:{look:{col:1,skin:2},wpn:['sword']},cadi:{look:{col:3,skin:4},wpn:['staff']}};
    let bcast=()=>{},netPS=()=>{},netRecv=()=>{},netLook=()=>({}),animRig=()=>{},applyBody180=()=>1,applyStance180=()=>1,saCast=undefined;
    const zoneKey=()=>Z.kind,renderer={render:env.render},fadeMat=(c,a)=>new THREE.MeshBasicMaterial({color:c,opacity:a,transparent:true}),setWeapon=()=>{};
    const lerp=(a,b,k)=>a+(b-a)*k,angDiff=(a,b)=>Math.atan2(Math.sin(a-b),Math.cos(a-b)),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),snapAt=()=>null,toScreen=()=>[1,2,true];
    const KG170={URL:{sovalye:'sovalye.glb',cadi:'cadi.glb'},C:{}},BOY172={P:1.25},on172=()=>true,on170=env.allow,glbLoader=()=>({load(){}}),tune170=()=>{};
    const GORSEL744={iste(){},yol:x=>x,figur:()=>new THREE.Sprite(new THREE.SpriteMaterial())},att170=env.att170;
    ${dispose}\n${baseNet}\n${src[0]}\n${load}\n${wait}\n${dispose170}\n${look}
    let eq170=()=>{};function u170(r){eq170(r,r.kg170);eqOf429(remOf429(r));eqOf429(remOf429(r));env.recordVisual(r);env.viewCallback(r);}
    ${src[1]}
    const orig=eqOf429;eqOf429=function(r){return env.recordEq(orig(r));};
    return{netBuildRemote,dropRemote,animRig,updateRemotes,disposeRig,renderer,KG170,eqOf429,remOf429,NETRIG429};
   `);
   const api=construct(env);
   function remote(i,c='sovalye'){const r={i,zk:'town',x:i,z:0,tx:i,tz:0,tf:0,alive:true,dead:false,cls:c,lk:{e429:0,wm:'sword'},ch10:.4,el:document.createElement('div')};NET.remote[i]=r;api.netBuildRemote(r,{c,f:0});return r;}
   const p1=remote(1),p2=remote(2),p3=remote(3);for(const r of [p1,p2,p3])r.rig.kg170=K(r.rig);
   const target=NET.remote;NET.remote=new Proxy(target,{get(o,k,recv){if(trackRemote&&Object.hasOwn(o,k))remoteReads++;return Reflect.get(o,k,recv);}});
   // Each real remote render calls the actual eq170 and the two read-only
   // view accessors used by 686/689. All 128 bitmasks on all three rigs.
   trackEq=trackRemote=true;
   for(let b=0;b<128;b++){p1.lk.e429=b;p2.lk.e429=(b+1)%128;p3.lk.e429=(b+2)%128;api.renderer.render(scene);}
   trackEq=trackRemote=false;const equip={frames:128,rigs:3,remoteReads,objects:eqIdentities.size,visuals:JSON.stringify(visuals),renders:renderCalls};
   const e1=api.eqOf429(p1),e2=api.eqOf429(p1);A0(e1!==e2&&JSON.stringify(e1)===JSON.stringify(e2),'direct synthetic gear view');
   // First owner is the same if a malformed duplicate rig appears. Replace
   // that owner during a synchronous view callback and ensure no frame cache
   // leaks into subsequent lookup or next render.
   visuals.length=0;const priorRig=p1.rig,secondRig=p2.rig;target[2].rig=priorRig;p1.lk.e429=63;p2.lk.e429=0;
   api.renderer.render(scene);const duplicate=JSON.stringify(visuals);target[2].rig=secondRig;visuals.length=0;
   let changed=false;viewCallback=r=>{if(!changed&&r===priorRig){changed=true;target[1]={...p1,lk:{e429:4}};const owner=api.remOf429(r);A0(owner===target[1],'frame owner stale');const after=api.eqOf429(owner);A0(after.armor===null,'gear stale');}};
   api.renderer.render(scene);viewCallback=null;A0(changed&&api.remOf429(priorRig)===target[1],'replacement owner not observed');
   const rebind=JSON.stringify(visuals),directAfter=JSON.stringify(api.eqOf429(target[1]));A0(api.remOf429(new THREE.Group())===null,'unknown rig owner');
   // Keep a clean normal roster for charge tests.
   target[1]=p1;target[2]=p2;
   const a=p1.rig,b=p2.rig;api.animRig(a,1/60,{});api.animRig(b,1/60,{});
   const ga=markGlow(a),gb=markGlow(b),visA=chargeView(a),visB=chargeView(b);
   const shared=ga.geometry===gb.geometry;
   api.dropRemote(1);const afterOne={removed:ga.parent===null,disposed:disposeCount.material,geometryDisposed:disposeCount.geometry,other:chargeView(b),otherParent:gb.parent===scene};
   p2.zk='other';api.updateRemotes(1/60);const offZone=gb.visible;p2.zk='town';p2.x=p2.tx=2;api.updateRemotes(1/60);const back=gb.visible;
   p2.x=p2.tx=40;api.updateRemotes(1/60);const far=gb.visible;p2.x=p2.tx=2;api.updateRemotes(1/60);const close=gb.visible;
   // 48 real base netBuildRemote replacements, each charged; disposing
   // the old rig cannot free the live/shared sphere or leak a visible mesh.
   const byReplace=[];for(let i=0;i<48;i++){const prev=p2.rig,glow=prev.chO10;api.netBuildRemote(p2,{c:'sovalye',f:0});if(glow)byReplace.push(glow.parent===null);api.animRig(p2.rig,1/60,{});markGlow(p2.rig);}
   const finalGlow=p2.rig.chO10;api.dropRemote(2);api.dropRemote(3);
   const glow={shared,visA,visB,afterOne,offZone,back,far,close,removedBefore:byReplace.filter(Boolean).length,replacements:byReplace.length,finalRemoved:finalGlow.parent===null,geometries:seenGeometry.size,materials:seenMaterial.size,disposed:disposeCount,sceneGlowMeshes:scene.children.filter(o=>o.isMesh&&seenGeometry.has(o.geometry)).length};
   // Real 170 callback registry. Ordinary disconnect before loader completion,
   // then the harder case where the callback list was already copied before
   // disposal; live replacement still attaches. No network/model download.
   allowModel=true;
   const r4=remote(4,'sovalye'),r4rig=r4.rig,entry=api.KG170.C.sovalye;
   const beforeCancel=entry.cb.length;api.dropRemote(4);const afterCancel=entry.cb.length;entry.bag({scene:new THREE.Group()});
   const delayed={beforeCancel,afterCancel,retiredAttached:!!r4rig.kg170,retiredRoot:!!r4rig.root.parent};
   const r5=remote(5,'cadi'),retired=r5.rig,entry2=api.KG170.C.cadi,queued=entry2.cb.slice();entry2.cb=[];
   api.dropRemote(5);const newR=remote(5,'cadi'),newRig=newR.rig;
   // Already copied callback can still run, but cannot attach to a disposed rig.
   for(const f of queued)f();entry2.bag({scene:new THREE.Group()});
   delayed.copiedRetiredAttached=!!retired.kg170;delayed.liveAttached=!!newRig.kg170;delayed.liveRoot=!!newRig.root.parent;
   // Cached synchronous loader has to attach normally too.
   const r6=remote(6,'sovalye');delayed.cachedAttach=!!r6.rig.kg170;api.dropRemote(5);api.dropRemote(6);
   delayed.totalAttached=attached.length;
   return{equip,duplicate,rebind,directAfter,glow,delayed};
  };return [run(old),run(next)];
 },{old,next,baseNet,dispose,load,wait,dispose170,look});
 const [a,b]=r;for(const k of ['frames','rigs','visuals','renders'])A.deepEqual(a.equip[k],b.equip[k]);
 A.equal(a.duplicate,b.duplicate);A.equal(a.rebind,b.rebind);A.equal(a.directAfter,b.directAfter);
 A.ok(a.equip.remoteReads>b.equip.remoteReads);A.equal(a.equip.objects,128*3*3);A.equal(b.equip.objects,128*3);
 A.deepEqual(a.glow.visA,b.glow.visA);A.deepEqual(a.glow.visB,b.glow.visB);A.deepEqual(a.glow.afterOne.other,b.glow.afterOne.other);A.equal(a.glow.afterOne.otherParent,true);A.equal(b.glow.afterOne.otherParent,true);
 A.equal(a.glow.shared,false);A.equal(b.glow.shared,true);A.equal(b.glow.geometries,1);A.ok(a.glow.geometries>1);A.equal(a.glow.materials,b.glow.materials);
 A.equal(a.glow.afterOne.removed,false);A.equal(b.glow.afterOne.removed,true);A.equal(b.glow.afterOne.disposed,1);A.equal(b.glow.afterOne.geometryDisposed,0);
 A.equal(a.glow.offZone,true);A.equal(b.glow.offZone,false);A.equal(a.glow.far,true);A.equal(b.glow.far,false);A.equal(a.glow.back,true);A.equal(b.glow.back,true);A.equal(a.glow.close,true);A.equal(b.glow.close,true);
 A.equal(a.glow.removedBefore,0);A.equal(b.glow.removedBefore,b.glow.replacements);A.equal(a.glow.finalRemoved,false);A.equal(b.glow.finalRemoved,true);A.equal(b.glow.disposed.geometry,0);A.equal(b.glow.disposed.material,b.glow.materials);A.equal(b.glow.sceneGlowMeshes,0);
 A.deepEqual([a.delayed.beforeCancel,a.delayed.afterCancel],[1,1]);A.deepEqual([b.delayed.beforeCancel,b.delayed.afterCancel],[1,0]);A.equal(a.delayed.retiredAttached,true);A.equal(b.delayed.retiredAttached,false);A.equal(a.delayed.copiedRetiredAttached,true);A.equal(b.delayed.copiedRetiredAttached,false);for(const k of ['liveAttached','liveRoot','cachedAttach']){A.equal(a.delayed[k],true);A.equal(b.delayed[k],true)}
 console.log(JSON.stringify({equipment:{frames:128,rigs:3,remoteReads:[a.equip.remoteReads,b.equip.remoteReads],objects:[a.equip.objects,b.equip.objects],masksAndVisibilityExact:true,duplicateFirstOwnerAndRebindExact:true},charge:{geometryObjects:[a.glow.geometries,b.glow.geometries],materials:[a.glow.materials,b.glow.materials],sharedGeometryDisposals:[a.glow.disposed.geometry,b.glow.disposed.geometry],sameActivePoseAndGeometry:true,orphanSceneMeshes:[a.glow.sceneGlowMeshes,b.glow.sceneGlowMeshes],materialDisposals:[a.glow.disposed.material,b.glow.disposed.material],removedReplacements:[a.glow.removedBefore,b.glow.removedBefore],offZoneVisible:[a.glow.offZone,b.glow.offZone],farVisible:[a.glow.far,b.glow.far],backAndCloseExact:true},loader:{before:a.delayed,after:b.delayed}},null,2));
 }finally{await browser.close()}})().catch(e=>{console.error(e);process.exitCode=1});
