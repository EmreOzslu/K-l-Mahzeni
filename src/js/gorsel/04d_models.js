/* ================= KayKit (CC0, Kay Lousberg) animated character models =================
   the procedural rig keeps running as the logic skeleton; the glTF model rides on rig.body and plays real animation clips */
const MODELS={};let MODELS_READY=false;
(function loadModels(){if(!THREE.GLTFLoader||!Object.keys(GLB64).length)return;const L=new THREE.GLTFLoader();let n=0;const keys=Object.keys(GLB64);
 keys.forEach(k=>{try{const b=atob(GLB64[k]),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);
  L.parse(u.buffer,'',g=>{let tx=null;if(GLBTEX[k]){tx=new THREE.TextureLoader().load(GLBTEX[k]);tx.flipY=false;tx.encoding=THREE.sRGBEncoding;}g.scene.traverse(o=>{if(o.isMesh&&tx&&o.material){o.material.map=tx;o.material.needsUpdate=true;}});const box=new THREE.Box3().setFromObject(g.scene);const h=box.max.y-box.min.y||1;g.scene.traverse(o=>{if(o.isMesh){o.castShadow=false;o.frustumCulled=false;if(o.material&&o.material.map)o.material.map.anisotropy=2;}});
   MODELS[k]={scene:g.scene,clips:g.animations,h};if(++n===keys.length)MODELS_READY=true;},e=>{console.warn('model',k,e);n++;});}catch(e){n++;}});})();
const CLSMODEL={sovalye:{m:'Knight',show:/^(1H_Sword|Badge_Shield)$/},cadi:{m:'Mage',show:/^(2H_Staff)$/},avci:{m:'Rogue_Hooded',show:/^(Knife|Knife_Offhand)$/},
 rahip:{m:'Mage',show:/^(1H_Wand|Spellbook_open)$/,tint:0x8a3040},arbalet:{m:'Rogue',show:/^(2H_Crossbow)$/,tint:0xb09070}};
const WPNNODE=/^(1H_|2H_|Knife|Badge_Shield|Rectangle_Shield|Round_Shield|Spike_Shield|Barbarian_Round_Shield|Spellbook|Throwable|Mug)/;
function attachModel(r,name,o){const M=MODELS[name];if(!M||!THREE.SkeletonUtils)return false;o=o||{};
 const obj=THREE.SkeletonUtils.clone(M.scene);const s=(o.h||1.78)/M.h;obj.scale.setScalar(s);
 obj.traverse(n=>{if(n.isMesh){if(WPNNODE.test(n.name))n.visible=!!(o.show&&o.show.test(n.name));n.material=n.material.clone();if(o.tint)n.material.color.multiply(new THREE.Color(o.tint));if(o.glow){n.material.emissive=new THREE.Color(o.glow);n.material.emissiveIntensity=.25;}}});
 r.body.children.forEach(c=>{c.visible=false;});r.body.add(obj);
 const mixer=new THREE.AnimationMixer(obj);const acts={};for(const c of M.clips)acts[c.name]=mixer.clipAction(c);
 const mats=[];obj.traverse(n=>{if(n.isMesh&&n.visible)mats.push(n.material);});r.gm={obj,mixer,acts,cur:null,curK:'',hand:null,mats,eb:(o.glow||0)};obj.traverse(n=>{if(n.isBone&&/handslot\.r/i.test(n.name))r.gm.hand=n;});
 if(o.weapon&&r.gm.hand){const w=weaponMesh(o.weapon,o.wcol);w.scale.setScalar(1/s*.9);w.rotation.x=-Math.PI/2;r.gm.hand.add(w);}
 gmPlay(r,'Idle');return true;}
function gmPlay(r,k,opt){const G=r.gm;if(!G)return;opt=opt||{};const a=G.acts[k];if(!a)return;if(G.curK===k&&!opt.restart){if(opt.ts)a.timeScale=opt.ts;return;}
 a.reset();a.enabled=true;a.setLoop(opt.once?THREE.LoopOnce:THREE.LoopRepeat,Infinity);a.clampWhenFinished=!!opt.once;a.timeScale=opt.ts||1;
 if(G.cur&&G.cur!==a)a.crossFadeFrom(G.cur,opt.fade==null?.12:opt.fade,false);a.play();G.cur=a;G.curK=k;}
/* pick a clip for a skill */
function clipFor(cls,sk,combo){if(!sk)return'1H_Melee_Attack_Slice_Diagonal';const a=sk.a,t=sk.tags||[];
 if(a==='whirl')return'2H_Melee_Attack_Spin';
 if(a==='trap'||a==='ground'&&(cls==='arbalet'||cls==='avci')&&!sk.p.self||a==='curse'&&cls!=='cadi')return'Throw';
 if(['buff','summon','totem','orbit','rain','curse'].includes(a)||a==='ground'&&!t.includes('attack'))return cls==='avci'||cls==='arbalet'?(a==='rain'?'2H_Ranged_Shoot':'Spellcast_Raise'):'Spellcast_Raise';
 if(['proj','chain'].includes(a)||t.includes('projectile'))return cls==='arbalet'?'2H_Ranged_Shoot':cls==='avci'?'1H_Ranged_Shoot':'Spellcast_Shoot';
 if(a==='cone'&&t.includes('spell'))return'Spellcast_Shoot';
 if(a==='line'||a==='ground')return'1H_Melee_Attack_Chop';
 return['1H_Melee_Attack_Slice_Diagonal','1H_Melee_Attack_Chop','2H_Melee_Attack_Slice','2H_Melee_Attack_Spin'][combo||0]||'1H_Melee_Attack_Slice_Diagonal';}
/* player */
function playerModel(r){const cm=CLSMODEL[P.cls];if(!cm)return;const ar=P.eq.armor,gl=ar&&ar.rar>=3?(ar.rar===4?0xd4a35a:0xff7a20):0;
 if(attachModel(r,cm.m,{show:cm.show,tint:cm.tint,glow:gl}))r.gmCls=P.cls;}
function gmPlayer(dt){const r=P.rig;if(!r||!MODELS_READY&&!Object.keys(MODELS).length)return;if(!r.gm){if(MODELS_READY||MODELS[CLSMODEL[P.cls]&&CLSMODEL[P.cls].m])playerModel(r);if(!r.gm)return;}
 const G=r.gm;if(P.dead){gmPlay(r,'Death_A',{once:true});}
 else if(P.roll>0)gmPlay(r,'Dodge_Forward',{once:true,ts:1.6});
 else if(P.whirl)gmPlay(r,'2H_Melee_Attack_Spin',{ts:1.4});
 else if(P.act&&P.actT<P.actDur){if(G.actKey!==P.act+P.actStamp){G.actKey=P.act+P.actStamp;const sk=P.actSk;const c=clipFor(P.cls,sk,P.act==='combo1'?1:P.act==='combo2'?2:P.act==='combo3'?3:0);const a=G.acts[c];const dur=a?a.getClip().duration:1;gmPlay(r,c,{once:true,restart:true,ts:clamp(dur/Math.max(.25,P.actDur*1.05),.8,3.2),fade:.06});}}
 else if(P.moving>0.1&&!P.riding)gmPlay(r,'Running_A',{ts:clamp(P.moving/4.2,.6,1.6)});
 else gmPlay(r,'Idle');
 if(P.hurt>.55&&G.curK!=='Hit_A'&&!P.act&&!P.moving)gmPlay(r,'Hit_A',{once:true,restart:true,ts:1.5});
 G.mixer.update(dt);}
/* enemies (skeletons) */
const EMODEL={skel:(e)=>e.d.bow?'Skeleton_Minion':(e.d.sc||1)>=1.1||e.rar>=2?'Skeleton_Warrior':'Skeleton_Minion'};
function enemyModel(e){const f=EMODEL[e.d.rig];if(!f)return;const m=f(e);if(!MODELS[m])return;
 attachModel(e.rig,m,{h:1.7*(e.d.sc||1),weapon:e.d.bow?'bow':e.d.wpn==='sword'?'great':pick(['sword','axe','mace']),wcol:e.d.eye,tint:e.d.col&&e.d.col!==0xcfc3a8?mixC(0xffffff,e.d.col,.5):null,glow:e.rar>=2?e.d.eye:0});}
const EACT={swing:'1H_Melee_Attack_Slice_Diagonal',claw:'1H_Melee_Attack_Slice_Diagonal',bite:'1H_Melee_Attack_Chop',slam:'1H_Melee_Attack_Chop',cast:'Spellcast_Shoot',shoot:'1H_Ranged_Shoot'};
function gmEnemy(e,dt,mv){const r=e.rig;if(!r.gm){if(e.gmTry==null){e.gmTry=1;enemyModel(e);}if(!r.gm)return false;}
 if(e.dead)gmPlay(r,'Death_A',{once:true});
 else if(e.act&&EACT[e.act]){if(r.gm.ek!==e.act+(e.actStamp||0)){r.gm.ek=e.act+(e.actStamp||0);const a=r.gm.acts[EACT[e.act]];const d=a?a.getClip().duration:1;gmPlay(r,EACT[e.act],{once:true,restart:true,ts:clamp(d/Math.max(.3,e.actDur||.6),.7,2.5)});}}
 else if(mv>.2)gmPlay(r,'Running_A',{ts:clamp(mv/3,.5,1.6)});else gmPlay(r,'Idle');
 r.gm.mixer.update(e.ail&&e.ail.frozen>0?0:dt*(e.ail&&e.ail.stunned>0?.2:1));return true;}
function gmFlash(r,c){const G=r.gm;const k=c==null?G.eb:c;if(G.lf===k)return;G.lf=k;for(const m of G.mats){if(!m.emissive)m.emissive=new THREE.Color();m.emissive.setHex(k||0);m.emissiveIntensity=c==null?.25:.8;}}
