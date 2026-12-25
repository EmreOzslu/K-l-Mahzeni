/* ================= ANA DÖNGÜ: kayıt yuvaları, oyuncu (P) ve kalıcı alanlar (PERSIST), kayıt/yükleme, görünüm (eqLook), bölge geçişleri (enterFloor/goTown), oyun döngüsü ve render ================= */
{const n=document.getElementById('nojs');if(n)n.remove();}
const NSLOT=16,SAVE_EPOCH='e20261213',SAVE_SLOT_PICK='km_slot_'+SAVE_EPOCH;
function slotKey(i){return 'kulmahzeni_'+SAVE_EPOCH+'_s'+i;}
let SLOT=0;try{SLOT=Math.max(0,Math.min(NSLOT-1,+localStorage.getItem(SAVE_SLOT_PICK)||0));}catch(e){}let SAVEK=slotKey(SLOT);
function setSlot(i){SLOT=i;SAVEK=slotKey(i);try{localStorage.setItem(SAVE_SLOT_PICK,String(i));}catch(e){}}
function slotMeta(i){try{const d=JSON.parse(localStorage.getItem(slotKey(i))||'null');if(!d||!CLASSES[d.cls])return null;return{name:d.name,cls:d.cls,lvl:d.lvl,ilah:d.ilah||0,fl:d.maxFloor||d.flMax||0,t:d._t||0,my:d.mythic};}catch(e){return null;}}
const INP={keys:{},hold:[false,false,false,false,false],mv:{x:0,z:0},joy:null,mouse:false,mAim:false,mw:{x:0,z:0},mDown:false,rDown:false};
let MODE='title',SELCLS='sovalye',SELCLOAK=0,last=performance.now();
function newPlayer(cls,name,cloak){const C=CLASSES[cls];return{cls,name:name||'Adsız',cloak:cloak||0,lvl:1,xp:0,gold:60,hp:1,mp:0,es:0,shield:0,shieldT:0,inv:[],stash:[],eq:{},charms:[null,null,null],charmCh:[1,1,1],
 cur:{wis:4,trans:2},mats:{demir:0,ruh:0,kor:0,sir:0},codex:{},tree:[TREE.findIndex(n=>n.t==='c'&&n.arm===C.tree)],treePts:0,asc:null,ascN:[],ascPts:0,load:C.load.slice(),sup:{},auras:[],
 tier:0,tiersOpen:2,floor:1,maxFloor:1,acts:0,ckpt:{0:1},keys:0,mythic:false,v:5,v6:1,atlas:false,kills:0,mapsDone:0,fl:[3,3],flMax:3,flaskLv:1,flp:[0,0],mounts:[],mount:null,bestStreak:0,
 x:0,z:0,face:0,busy:0,cds:{},cdMax:{},roll:0,rollCd:0,ifr:0,hot:0,hotA:0,mot:0,motA:0,buff:{},buffN:{},ail:{chill:0,frozen:0,ign:0,ignD:0,shock:0},lastHit:9,noMana:0,dead:false,
 act:null,actT:0,actDur:0,hurt:0,orbits:[],streak:0,streakT:0,riding:false,mountCast:0,stepT:0,topcuT:0};}
const PERSIST=['createdAt','createdSeason','skSeen','cls','name','cloak','lvl','xp','gold','inv','stash','eq','charms','cur','mats','codex','tree','treePts','asc','ascN','ascPts','load','sup','auras','tier','tiersOpen','floor','maxFloor','acts','atlas','kills','mapsDone','flMax','flaskLv','mounts','mount','bestStreak','ckpt','keys','mythic','v','v6','ilah','ixp','boons','boonAct','boonF'];
function save(){if(MODE!=='play')return;try{const o={};for(const k of PERSIST)o[k]=P[k];o._t=Date.now();localStorage.setItem(SAVEK,JSON.stringify(o));}catch(e){}}
function loadSave(){try{const d=JSON.parse(localStorage.getItem(SAVEK)||'null');if(!d||!CLASSES[d.cls])return null;const p=newPlayer(d.cls,d.name,d.cloak);for(const k of PERSIST)if(d[k]!==undefined)p[k]=d[k];p.charms=(p.charms||[]).concat([null,null,null]).slice(0,3);p.charmCh=[1,1,1];p.fl=[p.flMax,p.flMax];p.mats=Object.assign({demir:0,ruh:0,kor:0,sir:0},p.mats);if(!d.v||d.v<5){p.v=5;p.ckpt={};for(let a=0;a<=Math.min(ACTS.length-1,p.acts||0);a++)p.ckpt[a]=a*FLOORS_PER_ACT+1;p.maxFloor=Math.min(MAXFLOOR,(Math.min(ACTS.length-1,p.acts||0))*FLOORS_PER_ACT+1);p.floor=p.maxFloor;}p.ckpt=p.ckpt||{0:1};if(!d.v6){const st=TREE.findIndex(n=>n.t==='c'&&n.arm===CLASSES[p.cls].tree);if(p.tree&&p.tree.length>1){p.treePts=(p.treePts||0)+p.tree.length-1;}p.tree=[st];p.v6=1;}return p;}catch(e){return null;}}
const RMET=[0x8a8a92,0x6a7ab4,0xb8964a,0xc0602a,0xd0a868,0x2ad8b0];
function mixCol(a,b,t){const A=new THREE.Color(a),B=new THREE.Color(b);return A.lerp(B,t).getHex();}
function eqLook(){const L=CLASSES[P.cls].look,E=P.eq,o={rig:'hum',col:L.col,skin:L.skin,eye:0x202020,cloak:CLOAKS[P.cloak]||L.cloak,hood:L.hood,pads:L.pads,helm:L.helm};const mc=it=>RMET[it.rar];
 if(E.helm){o.helm=mc(E.helm);o.hood=null;o.helmS=E.helm.rar>=3?'horn':E.helm.rar>=1?'crest':'';o.helmE=E.helm.rar>=3?(E.helm.rar===5?0x3dffd0:E.helm.rar===4?0xd4a35a:0xff7a20):0;}
 if(E.armor){o.col=mixCol(L.col,mc(E.armor),.42);o.pads=mc(E.armor);o.padsBig=E.armor.rar>=2;}
 if(E.gloves)o.gloves=mc(E.gloves);if(E.boots)o.boots=mixCol(mc(E.boots),0x2a1a10,.35);if(E.belt)o.beltC=mixCol(mc(E.belt),0x3a2410,.5);if(E.amulet)o.amulet=RCOL[E.amulet.rar];if(E.armor&&E.armor.rar===5)o.cloak=0x0e4a40;return o;}
const EQL10=['helm','armor','gloves','boots','belt','amulet'],EQS10=[],NOEQ10=Symbol();
let EQCL10=null,EQCO10=null,EQTEXT10='';
function eqSig(){
 const c=P.cls,k=P.cloak,e=P.eq;let changed=c!==EQCL10||k!==EQCO10;
 for(let i=0;i<EQL10.length;i++){const item=e[EQL10[i]],value=item?item.rar:NOEQ10;if(EQS10[i]!==value){EQS10[i]=value;changed=true;}}
 if(changed){EQCL10=c;EQCO10=k;let t=c+'|'+k+'|';for(let i=0;i<EQL10.length;i++)if(e[EQL10[i]])t+=EQL10[i][0]+EQS10[i];EQTEXT10=t;}
 return EQTEXT10;
}
function buildPlayerRig(){
 // Ekipman değişirken yürüyüşün o anki açısını yeni modele aktar.
 const heading=P.rig?.yaw?.rotation.y??P.face;
 if(P.rig){scene.remove(P.rig.root);disposeRig(P.rig);}
 P.rig=buildRig(eqLook());if(Number.isFinite(heading))P.rig.yaw.rotation.y=heading;P.rig.eqSig=eqSig();
 const ring=new THREE.Mesh(FXG.ring,fadeMat(CLASSES[P.cls].rc==='#ff6a2a'?0xff8a3c:0xffd0a0,.25));ring.rotation.x=-Math.PI/2;ring.position.y=.03;ring.scale.setScalar(.55);P.rig.root.add(ring);
 scene.add(P.rig.root);P.rig.wkey=null;calcStats();}

/* ---------- zones ---------- */
function applyEnv(z){const A=z.kind==='town'?TOWNPAL:ACTS[z.act];scene.fog.color.setHex(A.fog);scene.background.setHex(A.fog);hemi.color.setHex(A.hemi[0]);hemi.groundColor.setHex(A.hemi[1]);hemi.intensity=A.hemi[2];
 dirL.color.setHex(A.dir[0]);dirL.intensity=A.dir[1];scene.fog.near=(A.outdoor?17:15)+6;scene.fog.far=(A.outdoor?38:31)+11;setAmbience(z.kind==='town'?'town':z.boss&&z.bossOn?'boss':A.amb);}
function clearTransient(){DUEL279.clear();AIL283?.clear();for(const p of PROJ){scene.remove(p.m);if(p.fire282)p.fire282.material.dispose();}PROJ.length=0;TIMERS.length=0;clearDebris();for(const o of P.orbits)if(o.meshes)o.meshes.forEach(m=>scene.remove(m));P.orbits=[];PA.clear();PN.clear();DL.length=0;
 for(let i=fxl.length-1;i>=0;i--){const m=fxl[i].mesh;scene.remove(m);if(m.name.startsWith("spell282-"))m.material.dispose();}fxl.length=0;P.whirl=null;P.leap=null;P.dashS=null;P.busy=0;P.roll=0;}
function switchZone(z,pos){if(Z)sfx('door');if(Z){scene.remove(Z.group);hideZoneLabels(Z);}clearTransient();Z=z;scene.add(z.group);P.x=pos.x;P.z=pos.z;applyEnv(z);FLOW=null;flowT=0;lightSort=0;calcStats();updateCamera(0,true);
 if(TOWN&&TOWN.back){TOWN.back.hidden=!DZ;TOWN.back.g.visible=!!DZ;}if(P.riding&&P.mRig)P.mRig.root.position.set(P.x,0,P.z);}
function disposeZone(z){if(!z||z===TOWN)return;hideZoneLabels(z);for(const o of z.ground)if(o.el)o.el.remove();z.group.traverse(o=>{if(o.isInstancedMesh){o.geometry.dispose();}if(o.material&&o.material.map&&o.material.map!==TEX.water&&o.material.map!==TEX.lava&&o.material.map.image&&o.material.map.image.width===64&&o.material.map!==TEX.grime){}});}
function buildTown(){TOWN=newZone('town',{});genTown(TOWN);decorate(TOWN);buildTiles(TOWN);TOWN.name='Kül Kalesi';TOWN.back=addExit(TOWN,30,33.2,'back');TOWN.back.hidden=true;TOWN.back.g.visible=false;}
function enterFloor(f,seed){f=clamp(f,1,MAXFLOOR);if(NET.on&&!NET.host&&!NET.lock&&NET.peers.length){sendP(NET.peers[0],{k:'rq2',f,i:NET.pid});msg('Lidere iniş isteği gönderildi · onay bekleniyor');return;}if(NET.on&&NET.host&&!NET.rcGo&&!NET.lock&&NET.peers.some(p=>p.open)){rcStart(f,seed);return;}const act=floorAct(f),ff=floorFF(f),boss=ff===FLOORS_PER_ACT;seed=seed||((Math.random()*1e9)|0);
 const z=newZone('dungeon',{act,alvl:floorAlvl(f),floor:f,boss});z.seed=seed;z.ff=ff;z.depth=Math.pow(1.022,ff-1);seeded(seed,()=>genDungeon(z));earlyCryptGallery24(z);seeded(seed+1,()=>decorate(z));buildTiles(z);seeded(seed+2,()=>spawnZone(z));z.netReady=1;z.name=`${ACTS[act].n} · ${boss?'Patron':ff+'. kat'}`;
 if(ff%5===0&&!boss){const r=z.rooms[0];const p=seeded(seed+3,()=>randIn(z,r,1.2));if(p)addVault(z,p.x,p.z);}
 if(DZ)disposeZone(DZ);DZ=z;P.floor=f;P.maxFloor=Math.max(P.maxFloor,f);P.ret=null;switchZone(z,z.start);if(ff%5===0&&!boss)after(1.8,()=>offerBoons());
 P.ckpt=P.ckpt||{};if(isCkpt(f)&&!(P.ckpt[act]>=f)){P.ckpt[act]=f;after(1.4,()=>{msg('<b style="color:#7fe0ff">◆ Kontrol noktası</b> · '+ff+'. kat');sfx('bell');});}
 banner(ACTS[act].n,boss?'50. kat · Bölge Patronu':`${ff}. kat / 50 · Alan seviyesi ${z.alvl}`+(NET.on?` · parti zorluğu +%${Math.round((partyMul()-1)*100)}`:''));sfx('portal');save();if(NET.on&&NET.host)bcast({k:'fl',f,seed,lead:P.name});}
function openMap(ws){const tier=ws.tier,act=RI(0,ACTS.length-1),mods={};for(const m of ws.mods)mods[m.k]=m.v;
 const z=newZone('map',{act,alvl:20+tier*2,mods,tier});z.wq=wayQuant(ws);genDungeon(z);decorate(z);buildTiles(z);spawnZone(z);z.name=`Harita · ${ACTS[act].n} · K${tier}`;
 if(DZ)disposeZone(DZ);DZ=z;P.ret=null;switchZone(z,z.start);banner('Kademe '+tier+' Haritası',ACTS[act].n);sfx('portal');}
function descend(){if(Z.kind==='map'){goTown();return;}if(Z.floor>=MAXFLOOR){goTown();return;}enterFloor(Z.floor+1);}
function goTown(){if(Z===TOWN)return;P.ret=Z.kind!=='town'?{x:P.x,z:P.z}:null;switchZone(TOWN,{x:30,z:32.8});banner('Kül Kalesi','Güvendesin');sfx('portal');save();}
function backPoint10(z,p){
 if(!z?.grid||!p)return false;
 const x=p.x,y=p.z,r=.32;
 if(!Number.isFinite(x)||!Number.isFinite(y))return false;
 return cellAt(z,Math.floor(x-r),Math.floor(y-r))===0&&cellAt(z,Math.floor(x+r),Math.floor(y-r))===0&&
   cellAt(z,Math.floor(x-r),Math.floor(y+r))===0&&cellAt(z,Math.floor(x+r),Math.floor(y+r))===0;
}
function returnToDungeon(){
 const z=DZ;if(!z)return;
 const pos=P.ret||z.start;
 if(backPoint10(z,pos)){switchZone(z,pos);sfx('portal');return;}
 // Use only this dungeon's original entrance when the old spot is blocked.
 if(!backPoint10(z,z.start)){msg(T16('Dönüş yolu kapalı. Şimdilik kasabada kaldın.','Return path is blocked. You stayed in town.'));return;}
 switchZone(z,z.start);sfx('portal');
}
function townPortal(){if(P.dead)return;if(Z.kind==='town'){if(P.tpBack>0){P.tpBack=0;msg('Portal iptal edildi');return;}P.tpBack=2.5;ringFx(P.x,P.z,0xffa040,.3,1.5,2.5);sfx('portal');msg('Mahzene portal açılıyor… (hareket edersen iptal)');return;}if(P.tpCast>0){P.tpCast=0;msg('Portal iptal edildi');return;}P.tpCast=2.5;ringFx(P.x,P.z,0xd8cdb4,.3,1.5,2.5);sfx('portal');msg('Portal açılıyor…');}
function cine(t){const c=$('#cine');c.classList.add('on');cam.zoomT=.78;setTimeout(()=>{c.classList.remove('on');cam.zoomT=1;},t*1000);}
let RLB=null;
function deathCheckpoint470(z,p){
 if(!realFloor(z)||!Number.isInteger(z.floor)||z.floor<1||z.floor>MAXFLOOR)return 0;
 const act=floorAct(z.floor),start=act*FLOORS_PER_ACT+1,limit=ckptOf(z.floor);
 const saved=p.ckpt?.[act];
 // Missing or malformed checkpoint metadata falls back inside the correct region.
 return Number.isInteger(saved)&&saved>=start&&floorAct(saved)===act&&isCkpt(saved)?Math.min(limit,saved):start;
}
function playerDie(){if(P.dead)return;rumble(1,1,600);P.dead=true;P.hp=0;sfx('die');sfx('p_die');after(.8,()=>sfx('vo_lose'));shake(.6);if(P.riding)dismount();const xl=Math.floor(P.xp*.08),gl=Math.floor(P.gold*.1);P.xp-=xl;P.gold-=gl;
 $('#deadT').textContent=`${P.lastKiller?P.lastKiller+' seni öldürdü. ':''}${xl} tecrübe ve ${gl} altın kaybettin.`;$('#atl7')?.remove();P.deathF=realFloor(Z)?Z.floor:0;{const b=$('#bCk'),c=deathCheckpoint470(Z,P);b.classList.toggle('hide',!c);
 if(c){b.dataset.f=c;b.textContent=`Kontrol noktasından devam · ${floorFF(c)}. kat`;}else delete b.dataset.f;}$('#deadO').classList.remove('hide');for(let i=0;i<6;i++)spawnDebris(P.x,1,P.z,R(-3,3),R(3,6),R(-3,3),'gore',0x6a0a0a);P.rig.root.visible=false;save();}
function respawn(){P.dead=false;P.rig.root.visible=true;calcStats();P.hp=ST.maxHp;P.mp=ST.rage?0:ST.maxMp;P.es=ST.maxEs;P.ail={chill:0,frozen:0,ign:0,ignD:0,shock:0};P.ret=null;$('#deadO').classList.add('hide');switchZone(TOWN,{x:30,z:32.8});}

/* ---------- input ---------- */
addEventListener('keydown',e=>{if(e.target.tagName==='INPUT')return;if(e.repeat)return;INP.keys[e.code]=true;auInit();if(MODE!=='play')return;const c=e.code;
 if(c==='Space'){INP.hold[0]=true;e.preventDefault();}const dg={Digit1:1,Digit2:2,Digit3:3,Digit4:4}[c];if(dg){INP.hold[dg]=true;}
 if(c==='ShiftLeft'||c==='ShiftRight')doRoll();if(c==='KeyQ')flask(0);if(c==='KeyE')flask(1);if(c==='KeyF'){const it=nearestInter();if(it)it.act();}
 if(c==='KeyT')townPortal();if(c==='KeyG'){smartEquip();$('#upq').classList.remove('on');}if(c==='KeyJ')sellJunk();if(c==='KeyZ')pickAll();if(c==='Tab'){e.preventDefault();const L=['inv','skills','pas'];const i=L.indexOf(PANEL);SEL=null;PTAB=null;openPanel(L[(i+1)%L.length]);}if(c==='KeyH')toggleMount();if(c==='KeyI')togglePanel('inv');if(c==='KeyK')togglePanel('skills');if(c==='KeyP')togglePanel('pas');if(c==='Escape'&&PANEL&&!e.defaultPrevented){e.preventDefault();closePanel();}});
addEventListener('keyup',e=>{INP.keys[e.code]=false;if(e.code==='Space')INP.hold[0]=false;const dg={Digit1:1,Digit2:2,Digit3:3,Digit4:4}[e.code];if(dg)INP.hold[dg]=false;});
const touchEl=$('#touch'),joyEl=$('#joy'),knob=joyEl.querySelector('i');const ray=new THREE.Raycaster(),plane=new THREE.Plane(new THREE.Vector3(0,1,0),0),ndc=new THREE.Vector2(),hitV=new THREE.Vector3();
function mouseWorld(cx,cy){ndc.set(cx/innerWidth*2-1,-(cy/innerHeight)*2+1);ray.setFromCamera(ndc,camera);if(ray.ray.intersectPlane(plane,hitV)){INP.mw.x=hitV.x;INP.mw.z=hitV.z;}}
touchEl.addEventListener('contextmenu',e=>e.preventDefault());
touchEl.addEventListener('pointerdown',e=>{auInit();if(MODE!=='play')return;if(e.pointerType==='mouse'){INP.mouse=true;INP.mAim=true;INP.cx=e.clientX;INP.cy=e.clientY;mouseWorld(e.clientX,e.clientY);hoverUpdate();if(e.button===0){INP.mDown=true;clickWorld(e);}if(e.button===2)INP.rDown=true;return;}
 if(INP.joy||e.clientX>innerWidth*.58)return;INP.joy={id:e.pointerId,x:e.clientX,y:e.clientY,vx:0,vy:0};joyEl.style.left=e.clientX+'px';joyEl.style.top=e.clientY+'px';joyEl.style.display='block';knob.style.transform='';});
addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){INP.mouse=true;INP.cx=e.clientX;INP.cy=e.clientY;mouseWorld(e.clientX,e.clientY);}const j=INP.joy;if(!j||e.pointerId!==j.id)return;let dx=e.clientX-j.x,dy=e.clientY-j.y;const l=Math.hypot(dx,dy),mx=52;if(l>mx){const ex=dx*(1-mx/l),ey=dy*(1-mx/l);j.x+=ex;j.y+=ey;joyEl.style.left=j.x+'px';joyEl.style.top=j.y+'px';dx*=mx/l;dy*=mx/l;}j.vx=dx/mx;j.vy=dy/mx;knob.style.transform=`translate(${dx}px,${dy}px)`;});
const endP=e=>{if(e.pointerType==='mouse'){if(e.button===0){INP.mDown=false;INP.forceAtk=false;}if(e.button===2)INP.rDown=false;}if(INP.joy&&e.pointerId===INP.joy.id){INP.joy=null;joyEl.style.display='none';}};
addEventListener('pointerup',endP);addEventListener('pointercancel',endP);
for(let i=0;i<5;i++){const b=$('#s'+i);b.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();auInit();INP.hold[i]=true;b.classList.add('on');});const up=()=>{INP.hold[i]=false;b.classList.remove('on');};b.addEventListener('pointerup',up);b.addEventListener('pointercancel',up);b.addEventListener('pointerleave',up);}
$('#sR').addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();const owned=SPR608.press(e);if(owned!==false)doRoll();});$('#sT').addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();townPortal();});
for(let i=0;i<4;i++)$('#f'+i).addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();if(i<2)flask(i);else{const c=P.charms[i-2];msg(c?`<b>${esc(c.name)}</b> · kendiliğinden tetiklenir`:'Tılsım yuvası boş');}});
$('#oH').addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();flask(0);});$('#oM').addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();flask(1);});
$('#ctx').addEventListener('pointerdown',e=>{e.preventDefault();const it=nearestInter();if(it)it.act();});
$('#bMnt').onclick=()=>{if(P.mount)toggleMount();else msg('Önce ahırdan bir binek al');};
$('#bInv').onclick=()=>togglePanel('inv');$('#upq').onclick=()=>{smartEquip();$('#upq').classList.remove('on');};$('#pka').onclick=pickAll;$('#bNet').onclick=()=>togglePanel('net');$('#bSk2').onclick=()=>togglePanel('skills');$('#bPas2').onclick=()=>togglePanel('pas');$('#bSk').onclick=()=>togglePanel('skills');$('#bPas').onclick=()=>togglePanel('pas');$('#bSet').onclick=()=>togglePanel('set');$('#pClose').onclick=()=>closePanel();
$('#bFs').onclick=()=>{try{if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen().then(()=>screen.orientation&&screen.orientation.lock&&screen.orientation.lock('landscape').catch(()=>{})).catch(()=>{});}catch(e){}};
$('#bRes').onclick=()=>respawn();$('#bCk').onclick=()=>{if(!P?.dead)return;const f=deathCheckpoint470(Z,P);if(!f)return;respawn();enterFloor(f);};
function flask(i){if(P.dead||P.fl[i]<1)return;if(i===0&&P.hp>=ST.maxHp-1&&P.hot<=0)return;P.fl[i]--;sfx('pick');if(i===0){P.hot=1.2;P.hotA=ST.maxHp*flaskHeal()/1.2;P.ail.ign=0;}else{P.mot=1.2;P.motA=(ST.rage?50:ST.maxMp*.6)/1.2;P.ail.chill=0;}
 sparks(P.x,1,P.z,i?[[.4,.6,1]]:[[1,.3,.3]],14,2,.6,.1,-1);flaskFx(i);sfx('drink');uFlask(i);ringFx(P.x,P.z,i?0x4a8aff:0xff3a30,.3,1.6,.5);}

/* ---------- player update ---------- */
function updatePlayer(dt){const K=INP.keys;
 let ix=(K.KeyD||K.ArrowRight?1:0)-(K.KeyA||K.ArrowLeft?1:0),iz=(K.KeyS||K.ArrowDown?1:0)-(K.KeyW||K.ArrowUp?1:0);if(INP.joy){ix=INP.joy.vx;iz=INP.joy.vy;}if(INP.pad){ix=INP.pad.x;iz=INP.pad.y;}
 hoverUpdate();if(ix||iz){CLK.kind=null;INP.auto0=false;INP.lockE=null;}else if(!P.dead){const cs=clickSteer(dt);if(cs){ix=cs[0];iz=cs[1];}}
 const il=Math.hypot(ix,iz);INP.mv.x=il>.15?ix/Math.max(1,il):0;INP.mv.z=il>.15?iz/Math.max(1,il):0;if((INP.joy||il>0)&&!INP.padAim)INP.mAim=INP.mouse&&!INP.joy&&!INP.pad;
 P.busy-=dt;P.rollCd-=dt;P.ifr-=dt;P.noMana-=dt;P.lastHit+=dt;P.hurt=Math.max(0,P.hurt-dt*3);for(const k in P.cds)if(P.cds[k]>0)P.cds[k]-=dt;
 for(const k in P.buff){if(P.buff[k]>0){P.buff[k]-=dt;if(P.buff[k]<=0){delete P.buff[k];calcStats();}}}
 if(P.streakT>0){P.streakT-=dt;if(P.streakT<=0){if(P.streak>=10)msg(`Katliam sona erdi · <b>x${P.streak}</b>`);P.streak=0;}}
 if(P.shieldT>0){P.shieldT-=dt;if(P.shieldT<=0)P.shield=0;}
 if(P.dead)return;
 const A=P.ail;if(A.ign>0){A.ign-=dt;P.hp-=A.ignD*dt;if(chance(.4))PA.emit(P.x+R(-.2,.2),R(.4,1.4),P.z+R(-.2,.2),0,1.2,0,.4,.18,pick(C_FIRE),-.3,1,-.4);if(P.hp<=0){playerDie();return;}}
 if(A.chill>0)A.chill-=dt;if(A.frozen>0)A.frozen-=dt;if(A.shock>0)A.shock-=dt;
 // regen
 P.hp=Math.min(ST.maxHp,P.hp+ST.regen*dt);if(ST.rage){if(P.lastHit>4&&P.busy<-2)P.mp=Math.max(0,P.mp-3*dt);}else P.mp=Math.min(ST.maxMp,P.mp+ST.mregen*dt);
 if(P.lastHit>3&&P.es<ST.maxEs)P.es=Math.min(ST.maxEs,P.es+ST.maxEs*.25*dt);
 if(P.hot>0){P.hot-=dt;P.hp=Math.min(ST.maxHp,P.hp+P.hotA*dt);}if(P.mot>0){P.mot-=dt;P.mp=Math.min(ST.maxMp,P.mp+P.motA*dt);}
 if(P.hp<ST.maxHp*.35)charmTrigger('low');
 mUpdate(dt);
 // casts
 if(P.pend){P.pend.t-=dt;if(P.pend.t<=0){const f=P.pend.fn;P.pend=null;try{f();}catch(e){console.error(e);}}}
 if(P.tpCast>0){P.tpCast-=dt;if(INP.mv.x||INP.mv.z||P.lastHit<.2){P.tpCast=0;msg('Portal bozuldu');}else if(P.tpCast<=0)goTown();}
 if(P.mountCast>0){P.mountCast-=dt;if(P.lastHit<.2){P.mountCast=0;}else if(P.mountCast<=0)doMount();}
 if(P.buff.topcu){P.topcuT-=dt;if(P.topcuT<=0){P.topcuT=.55;const e=nearestEnemy(P.x,P.z,11);if(e){const s=skillInst('c_atestopu');const a=Math.atan2(e.x-P.x,e.z-P.z);spawnProj({kind:'fireball',x:P.x,z:P.z,y:1.6,ang:a,spd:14,life:1.2,own:'p',s,r:.3,pierce:0,bounce:0,expl:1.4});}}}
 let spd=mSpeed()*ST.move*(P.riding?1+MOUNTS[P.mount].spd/100:1)*(P.busy>0?.45:1)*(A.chill>0?.7:1)*(P.whirl?.8:1)*(P.mountCast>0||P.tpCast>0?0:1);
 if(A.frozen>0){spd=0;}
 if(SPR608.run(spd))spd*=1.25;
 // special movement states
 if(P.leap){const l=P.leap;l.t+=dt;const k=Math.min(1,l.t/l.dur);P.x=lerp(l.x0,l.x1,k);P.z=lerp(l.z0,l.z1,k);P.rig.root.position.y=Math.sin(k*Math.PI)*2.2;P.face=Math.atan2(l.x1-l.x0,l.z1-l.z0);
  if(k>=1){P.leap=null;P.rig.root.position.y=0;const s=l.s,r=s.p.r*Math.sqrt(s.area);TEMAS272.land(s,P.x,P.z);sfx('slam');elBurst(P.x,.2,P.z,s.sk.el,1.4);ringFx(P.x,P.z,ELFX[s.sk.el],.4,r,.35);impactDecal(TEX.crack,P.x,P.z,r*1.6,0xffffff,.85,14);hitArea(P.x,P.z,r,s,1,{kb:5,local272:true,landing272:true,cue262:true});}}
 else if(P.dashS){const d=P.dashS;d.t-=dt;const st=d.spd*dt;moveEnt(P,d.dx*st,d.dz*st,.3);if(!d.back)P.face=Math.atan2(d.dx,d.dz);
  if(chance(.8))PA.emit(P.x,.8,P.z,0,.3,0,.3,.35,hexArr(ELFX[d.s.sk.el]),0,0,0);
  if(d.back){d.vt-=dt;if(d.vt<=0&&d.volley>0){d.vt=.05;d.volley--;const e=nearestEnemy(P.x,P.z,12);const a=e?Math.atan2(e.x-P.x,e.z-P.z):Math.atan2(-d.dx,-d.dz);P.face=a;spawnProj({kind:'arrow',x:P.x,z:P.z,y:1.2,ang:a+R(-.1,.1),spd:24,life:.7,own:'p',s:d.s,r:.28,pierce:0,bounce:0});sfx('arrow');}}
  else for(const e of Z.enemies){if(e.dead||d.hit.has(e))continue;if(dist(e.x,e.z,P.x,P.z)<d.w/2+e.r+.3){d.hit.add(e);dealHit(e,d.s,1,{fx:P.x-d.dx,fz:P.z-d.dz,kb:4});}}
  if(d.t<=0)P.dashS=null;}
 else if(P.roll>0){P.roll=Math.max(0,P.roll-dt);const rk=Math.max(0,Math.min(1,1-P.roll/.34));const rv=rk<.8?1.12:lerp(1.12,.42,(rk-.8)/.2);const rs=13*ST.rollDist*(hasM('ghost')?1.15:1)*rv;moveEnt(P,P.rdx*rs*dt,P.rdz*rs*dt,.3);{const B=P.rig.body,Y=P.rig.yaw;if(P.rig.gm){B.rotation.x=0;Y.position.y=Math.sin(rk*Math.PI)*.12;Y.position.x=0;Y.position.z=0;}
  // 93/215: eklemli kahramanın (GLB veya yedek) kaçışı iskeletten gelir.
  // 16'nın sınırladığı tam dönüşü 77'nin geçiş belleğine sokma.
  else if(P.rig.knee10){B.rotation.x=0;B.scale.set(1,1,1);Y.position.set(0,0,0);}
  else{const a=rk*Math.PI*2,h=.72,tk=Math.sin(rk*Math.PI);B.rotation.x=a;B.scale.set(1,1-.22*tk,1-.12*tk);const f=-h*Math.sin(a),yr=Y.rotation.y;Y.position.set(Math.sin(yr)*f,0,Math.cos(yr)*f);try{P.rig.root.updateMatrixWorld(true);if(!RLB)RLB=new THREE.Box3();RLB.setFromObject(B);const gy=P.rig.root.position.y||0;Y.position.y=Math.max(0,gy-RLB.min.y+.01)+tk*.06;}catch(e){}}}
  if(ST.asp.alevizi&&chance(.4))hazard({x:P.x,z:P.z,r:.6,t:2.5,s:Object.assign(skillInst(P.load[0]||CLASSES[P.cls].load[0]),{}),mult:ST.asp.alevizi/100,own:'p',kind:'fire'});
  if(P.roll<=0){P.rig.body.rotation.x=0;P.rig.yaw.position.set(0,0,0);P.rig.body.scale.set(1,1,1);if(ST.rollDmg)buff('golge',2,'Gölge Takla','#b090ff');}}
 else if(spd>0&&(INP.mv.x||INP.mv.z)){const x0=P.x,z0=P.z;moveEnt(P,INP.mv.x*spd*dt,INP.mv.z*spd*dt,.3);if(P.busy<=0&&!P.whirl&&!INP.padAim&&!(INP.mAim&&(INP.mDown||INP.rDown)))P.face=cmbFace23(INP.mv.x,INP.mv.z);P.moving=dt>0?Math.hypot(P.x-x0,P.z-z0)/dt:0;
  P.stepT-=dt*spd;if(P.stepT<=0){P.stepT=P.riding?1.6:1.5;sfx(P.riding?'gallop':'step');if(P.riding&&P.mount==='aygir')for(let i=0;i<3;i++)PA.emit(P.x+R(-.3,.3),.2,P.z+R(-.3,.3),0,R(.5,1.5),0,R(.4,.8),R(.15,.3),pick(C_FIRE),-.3,1,-.4);}}
 else P.moving=0;
 if(P.whirl){const w=P.whirl;w.t-=dt;w.tick-=dt;P.rig.yaw.rotation.y+=dt*18;if(w.tick<=0){w.tick=.22;sfx('swing');hitArea(P.x,P.z,w.r,w.s,1,{kb:1.5});const g=new THREE.Mesh(FXG.ring,fadeMat(ELFX[w.s.sk.el],.5));g.rotation.x=-Math.PI/2;g.position.set(P.x,.7,P.z);addFx(g,.2,(o,k)=>{o.scale.setScalar(w.r*(.7+k*.4));o.material.opacity=.5*(1-k);});}if(w.t<=0)P.whirl=null;}
 // skills
 if(INP.mouse&&INP.mAim&&(INP.mDown||INP.rDown)&&!INP.lockE)P.face=Math.atan2(INP.mw.x-P.x,INP.mw.z-P.z);
 if(INP.padAim)P.face=Math.atan2(INP.mw.x-P.x,INP.mw.z-P.z);
 const want=[INP.hold[0]||(INP.mDown&&INP.forceAtk)||INP.auto0,INP.hold[1]||INP.rDown,INP.hold[2],INP.hold[3],INP.hold[4]];
 for(let i=0;i<5;i++)if(want[i]&&useSkill(i))break;
 if(P.act){P.actT+=dt;DUEL279.tick(dt);if(P.actT>=P.actDur)P.act=null;}
 // seen
 const cx=Math.floor(P.x),cz=Math.floor(P.z);if(Z.seen)for(let a=-8;a<=8;a++)for(let b=-8;b<=8;b++){const i=cx+a,j=cz+b;if(i>=0&&j>=0&&i<Z.W&&j<Z.H&&a*a+b*b<64)Z.seen[j*Z.W+i]=1;}
}
function updatePlayerVisual(dt){let r=P.rig;if(!r)return;if(r.eqSig!==eqSig()&&!NORIG){buildPlayerRig();r=P.rig;}r.root.position.x=P.x;r.root.position.z=P.z;if(!P.whirl)r.yaw.rotation.y+=angDiff(P.face,r.yaw.rotation.y)*Math.min(1,dt*16);
 ACRO281.undo(r);ULPOSE280.undo(r);SKILLPOSE279.clear(r);POSTURE277.clear(r);animRig(r,P.dead?0:dt,{spd:P.riding?0:(P.moving||0),act:P.act,actT:TEMAS272.phase(P),actDur:P.actDur,hurt:P.hurt,T});POSTURE277.apply(r,dt);SKILLPOSE279.compose(P,r,dt);const rise280=ULPOSE280.apply(r,P)||0,rise281=ACRO281.apply(r,P);gmPlayer(dt);if(dt>0)basicGrip267(r);
 if(r.bowHand&&!P.act){r.armL.rotation.x=-.4;}
 if(P.riding&&P.mRig){const m=P.mRig;m.root.position.set(P.x,0,P.z);m.yaw.rotation.y+=angDiff(P.face,m.yaw.rotation.y)*Math.min(1,dt*10);animRig(m,dt,{spd:(P.moving||0)*.8,act:null,hurt:0,T});
  r.root.position.y=.62*1.55+(m.hips.position.y||0);r.yaw.rotation.y=m.yaw.rotation.y;if(r.legL){r.legL.rotation.set(-1.3,0,.45);r.legR.rotation.set(-1.3,0,-.45);}}
 else if(!P.leap)r.root.position.y=Math.max(rise280,rise281,DUEL279.lift());
 if(P.shield>0&&!P.shieldM){P.shieldM=new THREE.Mesh(FXG.sph,fadeMat(P.shieldC||0xffffff,.18));P.shieldM.scale.set(.75,1.1,.75);P.shieldM.position.y=.9;r.root.add(P.shieldM);}
 if(P.shieldM){P.shieldM.visible=P.shield>0;P.shieldM.material.opacity=.12+Math.sin(T*4)*.05;}
 torch.position.set(P.x-.38,2.7,P.z+.68);torch.intensity=(Z===TOWN?1.08:1.28)+Math.sin(T*7)*.035+Math.sin(T*11)*.018;}

/* ---------- loop ---------- */
function render(){contrastMobile610.value=activeContrast610()?1:0;if(composer){try{composer.render();return;}catch(e){composer=null;console.warn('bloom kapatıldı',e);}}renderer.render(scene,camera);}
function previewTick(dt){T+=dt;if(MODE==='title'){const a=T*.08;camera.position.set(30+Math.sin(a)*18,12,26+Math.cos(a)*18);camera.lookAt(30,1,26);}
 else if(MODE==='create'&&P&&P.rig){P.rig.yaw.rotation.y+=dt*.6;camera.position.set(30.2,2.4,20.5+5.6);camera.lookAt(30.2,1.1,20.5);torch.position.set(30.5,2.8,22.6);torch.intensity=2.2;
  animRig(P.rig,dt,{spd:0,act:P.act,actT:P.actT,actDur:P.actDur,hurt:0,T});if(P.act){P.actT+=dt;if(P.actT>P.actDur)P.act=null;}if(!P.rig.gm)gmPlayer(0);if(P.rig.gm){if(!P.rig.gmCheer){P.rig.gmCheer=1;gmPlay(P.rig,'Spellcast_Raise',{once:true});setTimeout(()=>{if(P.rig&&P.rig.gm)gmPlay(P.rig,'Idle');},1600);}P.rig.gm.mixer.update(dt);}}}
let FPS=60,fpsT=0;function loop(now){requestAnimationFrame(loop);const raw=Math.max(0,Math.min(.05,(now-last)/1000));/* FERAH 7: eski damgalı kare eksi süre verirse kamera sonsuza kaçıyordu (boş sahne) */
 const sideways=typeof landscapeBlock87==='function'&&landscapeBlock87();
 if(sideways&&!(MODE==='play'&&NET.on)){last=now;if(typeof SHIP176!=='undefined'&&SHIP176.active)SHIP176.active.prev=now;return;}
 try{if(!sideways)updatePad(raw);}catch(e){if(!window.__pe){window.__pe=1;console.error('PAD',e.stack)}}FPS=lerp(FPS,1000/Math.max(1,now-last),.05);last=now;fpsT-=raw;if(fpsT<=0){fpsT=.5;const f=$('#fps');if(f)f.textContent=Math.round(FPS)+' fps';}
 try{
 if(MODE!=='play'){AIL283?.clear();clearHoverClick();}
 if(MODE==='ship176'){render();return;}
 if(MODE==='create')return; // the 2D folio never renders or updates the old class stage
 if(MODE!=='play'){previewTick(raw);updateZoneAnim(raw);updateFx(raw);PA.update(raw);PN.update(raw);if(P)updateLights(raw,T);updateLabels();render();return;}
 let dt=raw;if(!NET.on&&(panelOpen()||P.dead||BOON_OPEN)){dt=0;clearHoverClick();}if(MODE==='play')netTick(raw);if(HS>0){HS-=raw;dt*=.08;}else if(SLOW>0){SLOW-=raw;dt*=.3;}if(P.comboT>0)P.comboT-=raw;T+=dt;
 if(dt>0){updatePlayer(dt);updateFlow(dt);updateEnemies(dt);updateAllies(dt);updateOrbits(dt);updateProj(dt);updateTele(dt);updateHaz(dt);updateEvents(dt);updateTimers(dt);updatePickups(dt);updateDebris(dt);updateDecals(dt);ambTick(dt);}
 updateZoneAnim(dt);updateFx(dt);PA.update(dt);PN.update(dt);updateLights(raw,T);cam.zoom=lerp(cam.zoom,cam.zoomT||1,Math.min(1,raw*3));updateCamera(raw);updatePlayerVisual(dt||0);AIL283?.update();updateLabels();updateDN(raw);hud(raw);
 mmT-=raw;if(mmT<=0){mmT=NET.on?.08:.2;drawMap();}try{drsTick(raw);}catch(e){}
 }catch(err){console.error(err);}
 if(!sideways)render();}

/* ---------- title / creation ---------- */
function classPlayable406(cls){return !!CLASSES[cls]&&(cls==='sovalye'||cls==='cadi');}
const classSoon406=()=>T16('Çok yakında','Coming soon');
// Önce kaydı oku; başarısız okuma aktif yuvayı değiştirmesin.
function readPlayableSlot(i){const k=SAVEK;SAVEK=slotKey(i);try{const p=loadSave();return classPlayable406(p?.cls)?p:null;}finally{SAVEK=k;}}
function showSlots(note){
 const O=$('#slotO'),tr=(a,b)=>T16(a,b),cards=[];
 let occupied=0,firstEmpty=-1,selected=-1;
 for(let i=0;i<NSLOT;i++){
  const m=slotMeta(i),C=m&&Object.hasOwn(CLASSES,m.cls)?CLASSES[m.cls]:null;
  if(!C){cards.push(null);if(firstEmpty<0)firstEmpty=i;continue;}
  let raw;
  try{raw=JSON.parse(localStorage.getItem(slotKey(i))||'null');}catch(_){}
  const asc=raw&&typeof raw.asc==='string'&&Object.hasOwn(ASC,raw.asc)?ASC[raw.asc].n:'';
  const paths=typeof PATHS==='object'&&Object.hasOwn(PATHS,m.cls)?PATHS[m.cls]:null;
  const path=paths&&typeof raw?.path==='string'&&Object.hasOwn(paths,raw.path)?paths[raw.path].n:'';
  const ok=classPlayable406(m.cls);
  if(ok&&(selected<0||SLOT===i))selected=i;
  cards.push({m,C,asc,path,ok,reached:raw?.maxFloor,createdAt:raw?.createdAt,createdSeason:raw?.createdSeason});
  occupied++;
 }
 const label=(key,n)=>key+' '+String(n).padStart(2,'0');
 const lang=tr('tr-TR','en-US'),dateStyle={day:'numeric',month:'short',year:'numeric'};
 const inner=cards.map((entry,i)=>{
  const num=String(i+1).padStart(2,'0');
  if(!entry)return `<div class="slc slotArchiveCard empty"><span class="mark" aria-hidden="true">${num}</span><button type="button" class="slp" data-sl="n${i}" aria-label="${label(tr('Yeni karakter, yuva','New character, slot'),i+1)}"><span class="slplus plus" aria-hidden="true">+</span><small>${tr('Boş yuva','Empty slot')}</small></button></div>`;
  const {m,C,asc,path,ok,reached,createdAt,createdSeason}=entry;
  const rank=Number.isSafeInteger(m.ilah)&&m.ilah>0?m.ilah:0;
  const title=typeof m.name==='string'&&m.name?esc(m.name):tr('Adsız','Unnamed');
  const level=Number.isSafeInteger(m.lvl)&&m.lvl>0?m.lvl:null;
  const floor=Number.isSafeInteger(reached)&&reached>0?reached:null;
  const dateText=ms=>{
   const date=typeof ms==='number'&&ms>0?new Date(ms):null;
   return date&&Number.isFinite(date.getTime())?date.toLocaleDateString(lang,dateStyle):'';
  };
  const stamp=dateText(m.t), opened=dateText(createdAt), season=createdSeason==='s1'?tr('Sezon 1','Season 1'):'';
  const specialization=path||asc;
  const crest=`<svg class="slotArchiveEmblem" aria-hidden="true" viewBox="0 0 48 48">${EMBLEM[m.cls]||''}</svg>`;
  const artwork=/^(sovalye|bekci|cadi|rahip|avci|arbalet|rahibe|dansci)$/.test(m.cls);
  const bronze=rank||specialization;
  return `<div class="slc on slotArchiveCard${bronze?' asc':''}${selected===i?' cur pick':''}" style="--cc:${esc(C.rc)}">
   <span class="mark" aria-hidden="true">${num}</span>
   ${rank?`<span class="rank">${tr('İlah','Divine')} ${rank}</span>`:specialization?`<span class="rank">${tr('Yükseliş','Ascended')}</span>`:''}
   <button type="button" class="slp" data-sl="s${i}" aria-pressed="${selected===i}"${ok?'':' disabled'}>
    <span class="medal${m.cls==='cadi'?' witch':''}">${artwork?`<img class="slotPortrait" src="assets/intro/class-${m.cls}.webp?v=${/^(arbalet|dansci)$/.test(m.cls)?'folio2':/^(sovalye|cadi)$/.test(m.cls)?'guverte1':'folio1'}" alt="" decoding="async" loading="lazy"><span class="slotPortraitFallback" hidden>${crest}</span>`:crest}</span>
    <b class="slotName">${specialization?esc(specialization):title}</b>
    <small class="slotClass">${specialization?title+' · ':''}${esc(C.n)}${path&&asc&&path!==asc?' · '+esc(asc):''}</small>
    <span class="record"><b>${tr('Seviye','Level')} ${level??'—'} · ${tr('Mahzen','Crypt')} ${floor??'—'}</b>
     <span>${stamp?tr('Son kayıt: ','Last saved: ')+esc(stamp):tr('Son kayıt tarihi yok','No last-save date')}</span>
     <span>${tr('Açılış: ','Created: ')}${opened?esc(opened):tr('kayıtlı değil','not recorded')} · ${season||tr('Sezon kayıtlı değil','Season not recorded')}</span>
     ${ok?'':`<span>${classSoon406()}</span>`}
    </span>
   </button>
   <button type="button" class="sld" data-sl="d${i}" title="${tr('Sil','Delete')}" aria-label="${label(tr('Kaydı sil, yuva','Delete save, slot'),i+1)}">×</button>
  </div>`;
 }).join('');
 O.classList.remove('hide');
 O.innerHTML=`<div class="slw slotArchive" role="group" aria-labelledby="slotArchiveTitle">
  <div class="ornaments" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
  <div class="slh slotArchiveHead bar"><small class="slotGlobalSeason">${tr('Sezon 1 · Kül Yağmurları','Season 1 · Ash Rains')}</small><h2 id="slotArchiveTitle">${tr('Köz Arşivi','Ember Archive')}</h2><button type="button" class="btn close" aria-label="${tr('Kapat','Close')}" data-sl="x">×</button></div>
  <div class="slg slotArchiveDeck deck">${inner}</div>
  <div class="slotArchiveFoot footbar">
   <span class="note" role="status">${note?esc(note):tr(`${occupied} / ${NSLOT} yuva dolu`,`${occupied} / ${NSLOT} slots used`)}</span>
   <button type="button" class="btn low" data-sl="${firstEmpty>=0?'n'+firstEmpty:'n'}"${firstEmpty<0?' disabled':''}>${tr('Yeni karakter','New character')}</button>
   <button type="button" class="btn hot slotArchivePlay" data-sl="${selected>=0?'p'+selected:'p'}"${selected<0?' disabled':''}>${tr('Seçili karakterle oyna','Play selected character')}</button>
  </div>
 </div>`;
 O.querySelectorAll('.slotPortrait').forEach(img=>{
  const fallback=()=>{img.hidden=true;img.nextElementSibling.hidden=false;};
  img.addEventListener('error',fallback,{once:true});
  if(img.complete&&!img.naturalWidth)fallback();
 });
 const play=O.querySelector('.slotArchivePlay');
 O.querySelectorAll('[data-sl]').forEach(b=>{
  b.onkeydown=e=>{if(e.repeat&&b.classList.contains('sld')&&(e.key==='Enter'||e.key===' '))e.preventDefault();};
  b.onclick=()=>{
   auInit();
   const v=b.dataset.sl,i=+v.slice(1);
   sfx('ui_tab');
   if(v==='x'){O.classList.add('hide');return;}
   if(v[0]==='s'){
    if(!cards[i]?.ok)return;
    selected=i;
    O.querySelectorAll('.slp[aria-pressed]').forEach(btn=>{
     const active=btn===b,card=btn.closest('.slc');
     btn.setAttribute('aria-pressed',String(active));
     card.classList.toggle('cur',active);card.classList.toggle('pick',active);
    });
    play.dataset.sl='p'+i;
    play.disabled=false;
    return;
   }
   if(v[0]==='p'){
    if(i!==selected||!classPlayable406(slotMeta(i)?.cls))return;
    const p=readPlayableSlot(i);
    if(!p){O.querySelector('[role=status]').textContent=tr('Bu kayıt okunamadı. Başka bir karakter seçebilirsin.','This save could not be opened. You can select another character.');return;}
    setSlot(i);O.classList.add('hide');
    if(P&&P.rig){scene.remove(P.rig.root);try{disposeRig(P.rig);}catch(_){}P.rig=null;}
    startGame(p,false);return;
   }
   if(v[0]==='n'){
    if(!/^n\d+$/.test(v)||i<0||i>=NSLOT||slotMeta(i))return;
    setSlot(i);O.classList.add('hide');showCreate();return;
   }
   if(v[0]==='d'){
    const remove=label(tr('Kaydı sil, yuva','Delete save, slot'),i+1);
    if(b.dataset.ok){
     try{localStorage.removeItem(slotKey(i));}
     catch(_){O.querySelector('[role=status]').textContent=tr('Kayıt silinemedi.','The save could not be deleted.');return;}
     sfx('break');showTitle(true);showSlots(tr(`Yuva ${i+1} silindi`,`Slot ${i+1} deleted`));
    }else{
     b.dataset.ok='1';b.textContent=tr('Emin misin?','Are you sure?');b.setAttribute('aria-label',label(tr('Silmeyi onayla, yuva','Confirm deletion, slot'),i+1));b.classList.add('ok');
     setTimeout(()=>{if(b.isConnected){delete b.dataset.ok;b.textContent='×';b.setAttribute('aria-label',remove);b.classList.remove('ok');}},3000);
    }
   }
  };
 });
}
function showTitle(keep){MODE='title';$('#startO').classList.remove('hide');$('#createO').classList.add('hide');
 let d=loadSave();
 if(!classPlayable406(d?.cls)){for(let i=0;i<NSLOT;i++)if(i!==SLOT&&classPlayable406(slotMeta(i)?.cls)){const p=readPlayableSlot(i);if(p){setSlot(i);d=p;break;}}}
 const has=classPlayable406(d?.cls);let nS=0;for(let i=0;i<NSLOT;i++)if(slotMeta(i))nS++;
 const sb=$('#bSlots');if(sb)sb.textContent=`Kayıt slotları (${nS}/16)`;
 $('#bCont').classList.toggle('hide',!has);$('#bCont').disabled=!has;
 if(has)$('#bCont').textContent=`Devam et · ${d.name} (${CLASSES[d.cls].n}, Sv ${d.lvl})`;
}
function stars(n){return'<span><i>'+'◆'.repeat(n)+'</i><u>'+'◆'.repeat(5-n)+'</u></span>';}
const CLASS_FANTASY523={
 sovalye:['Ağır zırhla safları yarıp öfkeyi yeri sarsan darbelere çevir. Yakın dövüşte yerini bırakmak istemeyenlere.','Break the line in heavy armor and turn Rage into earthshaking blows. For players who like to stand their ground.'],
 cadi:['Buzla yaklaşanı durdur, ateşle kümeleri dağıt, şimşekle sıradaki hedefe uzan. Mesafeyi yönetmeyi sevenlere.','Stop enemies with frost, scatter crowds with fire, and reach the next target with lightning. For players who like controlling distance.'],
 avci:['Tuzakla yolu daralt, gölgede konum değiştir ve açılan aralığa ok yağdır. Önce yerini, sonra hedefini seçmeyi sevenlere.','Narrow the approach with traps, reposition in shadow, and rain arrows through the opening. For players who pick their ground before their target.'],
 rahip:['İskelet ordun ön safta dövüşürken kan büyüsü ve lanetlerle savaşı yönlendir. Bir orduya komuta etmek isteyenlere.','Let a skeleton army hold the front while blood magic and curses shape the fight. For players who would rather command an army.'],
 arbalet:['Doğru açıyı bul, ağır arbaletinle sırayı tek atışta del. Az ama etkili atış sevenlere.','Find the right angle and punch through a line with a heavy crossbow. For players who prefer fewer, heavier shots.'],
 bekci:['Zincirle kaçanı geri çek, savurduğun düşmanı duvara çarp ya da kafese hapset. Dövüşün yerini belirlemek isteyenlere.','Hook runners back, fling them into walls, or trap them in a cage of chains. For players who want to decide where a fight happens.'],
 rahibe:['Mızrağının ucunda mesafe tut; düşmanlar yan yana dizilince tek hamleyle hattı aç. Menzil ve zamanlama sevenlere.','Keep foes at spearpoint, then open a lane when they line up. For players who like reach and timing.'],
 dansci:['Çift bıçakla gir, yön değiştirip boşluğa sıyrıl, rakip toparlanmadan yeniden vur. Hareketli kombolar sevenlere.','Slip in with twin blades, change direction through the gap, then strike before foes recover. For players who like mobile combos.']
};
function creatorWeapon178(w){
 const names={sword:['kılıç','sword'],axe:['balta','axe'],mace:['gürz','mace'],great:['çift el','two-handed'],
  staff:['asa','staff'],wand:['değnek','wand'],orb:['küre','orb'],bow:['yay','bow'],dagger:['hançer','dagger'],
  scythe:['tırpan','scythe'],xbow:['arbalet','crossbow'],spear:['mızrak','spear'],flail:['zincirli gürz','chain flail'],blades:['çift bıçak','twin blades']};
 return Object.hasOwn(names,w)?T16(...names[w]):T16('silah','weapon');
}
// Creation season follows the shipped season campaign, not the rotating bonus track.
const ARCHIVE_SEASON='s1';
function renderCreate(){if(!Object.hasOwn(CLASSES,SELCLS))SELCLS='sovalye';const C=CLASSES[SELCLS],playable=classPlayable406(SELCLS);
 const root=$('#createO'),go=$('#cGo');
 root.classList.toggle('lockedCreator523',!playable);go.disabled=!playable;
 go.textContent=playable?T16('⚔ Maceraya başla','⚔ Begin adventure'):classSoon406();
 $('#cErr').textContent='';
 $('#createO').style.setProperty('--class-ink',C.rc);
 $('#clsCards').innerHTML=Object.keys(CLASSES).map(k=>{const c=CLASSES[k],ok=classPlayable406(k);return`<button class="clsc${k===SELCLS?' on':''}${ok?'':' soon406'}" aria-pressed="${k===SELCLS}" type="button" data-cls="${k}" style="--cc:${c.rc}"><img class="cem kaPortrait" src="assets/intro/class-${k}.webp?v=${k==='arbalet'||k==='dansci'?'folio2':k==='sovalye'||k==='cadi'?'guverte1':'folio1'}" alt="" decoding="async"><svg hidden class="cem" aria-hidden="true" viewBox="0 0 48 48">${EMBLEM[k]||''}</svg>${ok?'':`<em class="classSoon406">${classSoon406()}</em>`}<span><b>${c.n}</b><small>${c.res} · ${c.wpn.map(creatorWeapon178).join(', ')}</small></span></button>`;}).join('');
 root.querySelectorAll('.kaPortrait').forEach(img=>{const fail=()=>{img.hidden=true;img.nextElementSibling.hidden=false;};img.addEventListener('error',fail,{once:true});if(img.complete&&!img.naturalWidth)fail();});
 const skillRow523=k=>{const sk=SKILLS[k];return `<div class="skill523"><svg aria-hidden="true" viewBox="0 0 24 24" style="color:${ELC[sk.el]}">${ICON[sk.ic]||''}</svg><div><b>${esc(sk.n)}</b><small>${esc(sk.d||'')}</small></div></div>`;};
 $('#clsInfo').innerHTML=`<h3 id="classTitle178" style="color:${C.rc}">${C.n}</h3><p class="classFantasy523">${esc(T16(...CLASS_FANTASY523[SELCLS]))}</p>${playable?'':`<div class="classStatus523">${classSoon406()} · ${T16('Yetenekleri inceleyebilirsin.','Preview this class and its skills.')}</div>`}<div class="cbars">${[[T16('Hasar','Damage'),C.stars.dmg,'#ff7a3a'],[T16('Dayanıklılık','Durability'),C.stars.def,'#c8a878'],[T16('Hız','Speed'),C.stars.spd,'#7ae07a'],[T16('Zorluk','Difficulty'),C.stars.diff,'#ff5a7a']].map(([n,v,c])=>`<span>${n}</span><div class="cb" role="meter" aria-label="${n}" aria-valuemin="0" aria-valuemax="5" aria-valuenow="${v}" title="${v}/5"><i style="width:${v*20}%;background:${c}"></i></div>`).join('')}</div>
  <div class="sub">${T16(`${C.sk.length} beceri önizlemesi`,`${C.sk.length} skill previews`)}</div><div class="skr skillPreview523">${C.sk.slice(0,4).map(skillRow523).join('')}${C.sk.length>4?`<details class="moreSkills523"><summary>${T16('Diğer beceriler','More skills')} · ${C.sk.length-4}</summary>${C.sk.slice(4).map(skillRow523).join('')}</details>`:''}</div>`;
 $('#cCloak').innerHTML=CLOAKS.map((c,i)=>`<button class="sw${i===SELCLOAK?' on':''}" aria-pressed="${i===SELCLOAK}" data-ck="${i}" style="background:#${(c||C.look.cloak).toString(16).padStart(6,'0')}" aria-label="Pelerin ${i+1}"></button>`).join('');
 $$('#clsCards [data-cls]').forEach(b=>b.onclick=e=>{const moved=SELCLS!==b.dataset.cls;SELCLS=b.dataset.cls;if(classPlayable406(SELCLS))previewChar();renderCreate();if(moved)$('#classReview178').scrollTop=0;if(!e.detail)$('#clsCards .on').focus({preventScroll:true});});
 $$('#cCloak [data-ck]').forEach(b=>b.onclick=e=>{SELCLOAK=+b.dataset.ck;previewChar();renderCreate();if(!e.detail)$('#cCloak .on').focus({preventScroll:true});});}
function previewChar(){if(!classPlayable406(SELCLS))return;const name=$('#cName').value;
 if(P?.rig){scene.remove(P.rig.root);disposeRig(P.rig);P.rig=null;}
 // Class selection is data and portrait only; the selected class GLB is loaded by the
 // cinematic or startGame, never by a second 3D preview underneath.
 P=newPlayer(SELCLS,name,SELCLOAK);
}
function showCreate(){if(!classPlayable406(SELCLS))SELCLS='sovalye';MODE='create';$('#startO').classList.add('hide');$('#createO').classList.remove('hide');previewChar();renderCreate();}
function startGame(p,fresh){if(!classPlayable406(p?.cls))return;P=p;buildPlayerRig();calcStats();P.hp=ST.maxHp;P.mp=ST.rage?0:ST.maxMp;P.es=ST.maxEs;
 if(fresh){const C=CLASSES[P.cls];const w=makeGear(1,0,'weapon');const b=BASES.weapon.find(x=>x.n===C.start);w.base=b.n;w.m=b.m;w.cls=b.cls;w.imp={};for(const k in b.imp)w.imp[k]=b.imp[k][0];w.name=b.n;P.eq.weapon=w;
  P.eq.armor=makeGear(1,0,'armor');P.inv.push(makeGear(1,1,'boots'));P.inv[0].unid=false;}
 calcStats();P.hp=ST.maxHp;MODE='play';$('#startO').classList.add('hide');$('#createO').classList.add('hide');$('#hud').classList.remove('hide');hudLayout();refreshSkillBtns();
 switchZone(TOWN,{x:30,z:32.8});updateCamera(0,true);
 if(fresh){banner('Kül Kalesi',`${esc(P.name)}, ${CLASSES[P.cls].n}`);after(3.8,()=>msg(T16('İlk bölgeye <b>Kül Kuyusu</b> üzerinden in.','Enter the first area through the <b>Ash Well</b>.')));}else banner('Hoş geldin',esc(P.name));save();}
$('#bNew').onclick=()=>{try{auInit();let e=-1;for(let i=0;i<NSLOT;i++)if(!slotMeta(i)){e=i;break;}if(e<0){showSlots('Tüm slotlar dolu — birini silip yer aç.');return;}setSlot(e);showCreate();}catch(e){__showErr('Yeni karakter: '+e.message+'\n'+(e.stack||'').split('\n').slice(0,3).join('\n'));}};$('#bSlots').onclick=()=>{auInit();showSlots();};$('#bCont').onclick=()=>{auInit();const p=loadSave();if(classPlayable406(p?.cls))startGame(p,false);};
$('#cBack').onclick=()=>showTitle();$('#cName').addEventListener('input',()=>{$('#cName').classList.remove('bad');$('#cErr').textContent='';});$('#cName').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();$('#cGo').click();}});
$('#cGo').onclick=()=>{try{if(!classPlayable406(SELCLS)){$('#cErr').textContent=classSoon406();return;}auInit();const n=$('#cName').value.trim();if(n.length<2){const i=$('#cName');i.classList.remove('bad');void i.offsetWidth;i.classList.add('bad');$('#cErr').textContent=n.length?T16('İsim en az 2 karakter olmalı','Use at least 2 characters'):T16('Lütfen bir isim gir','Enter a name');sfx('ui_err');try{i.focus();}catch(x){}return;}const p=newPlayer(SELCLS,n.slice(0,16),SELCLOAK);p.createdAt=Date.now();p.createdSeason=ARCHIVE_SEASON;if(P&&P.rig){scene.remove(P.rig.root);}startGame(p,true);
 try{if(MOBILE||typeof SHIP176!=='undefined'&&SHIP176.active)return;document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen().then(()=>screen.orientation&&screen.orientation.lock&&screen.orientation.lock('landscape').catch(()=>{})).catch(()=>{});}catch(e){}}catch(e){__showErr('Başlat: '+e.message+'\n'+(e.stack||'').split('\n').slice(0,3).join('\n'));}};
$('#cName').addEventListener('input',()=>{if(P)P.name=$('#cName').value;});
setInterval(save,15000);
/* Web Audio yaşam döngüsü: sekme, Android kabuğu ve yatay ekran aynı
   çıkışı kilitler. Dönüşte yeni müzik kaynağı veya ikinci bağlam yaratma. */
const wake10={page:false,native:false,job:null,retry:0,attempts:0};
function audible10(){
 return !!SET.sound&&!document.hidden&&!wake10.page&&!wake10.native&&
  (NET.on||!landscapeBlock87());
}
function auWake(gesture){
 const c=AU.ctx,s=wake10;
 if(!c||c.state==='closed'||!AU.gate)return;
 const want=audible10(),run=c.state==='running',gain=AU.gate.gain;
 const job=s.job,trusted=gesture===true;
 // Sessize alma anında etkilidir; daha önce verilmiş resume sözü geç
 // çözülse de gizli sayfada müzik veya efekt çıkamaz.
 if(!want||!run){if(gain.value!==0)gain.value=0;}
 if(!want||run||trusted){
  clearTimeout(s.retry);s.retry=0;s.attempts=0;
 }
 if(job){
  if(job.want===run)s.job=null; // statechange, promise'den önce gelebilir
  else if(!(trusted&&want&&job.want&&(!job.trusted||performance.now()-job.at>450)))return;
  // Otomatik resume, tarayıcı güvenilir bir hareket beklerken askıda
  // kalabilir. İlk gerçek dokunuşta aynı bağlama yeniden izin iste.
 }
 if(want===run){
  if(want&&gain.value!==1){
   try{dmusSync();}catch(_){}
   gain.value=1;
  }
  return;
 }
 if(want&&(s.retry||s.attempts>=2))return;
 const token=s.job={want,trusted,at:performance.now()};
 if(want)s.attempts++;
 function settled(){
  if(s.job!==token||AU.ctx!==c)return;
  s.job=null;
  // Önceki karar değil, o anki sekme/kabuk/ses durumu geçerlidir.
  if(want!==audible10()||want===(c.state==='running')){auWake();return;}
  if(want&&s.attempts<2)s.retry=setTimeout(()=>{s.retry=0;auWake();},280);
 }
 try{Promise.resolve(want?c.resume():c.suspend()).then(settled,settled);}
 catch(_){settled();}
}
document.addEventListener('visibilitychange',()=>{auWake();if(document.hidden)save();});
addEventListener('pagehide',()=>{wake10.page=true;auWake();save();});
addEventListener('pageshow',()=>{wake10.page=false;auWake();});
addEventListener('focus',()=>auWake());
for(const name of ['pointerdown','touchend','keydown','click']){
 addEventListener(name,e=>{if(e.isTrusted&&e.pointerType!=='touch'&&!e.repeat)auWake(true);},{capture:true,passive:true});
}

/* ---------- boot ---------- */
try{
makeTextures();try{setupComposer();}catch(e){composer=null;}resize();
P=newPlayer('sovalye','',0);calcStats();buildTown();switchZone(TOWN,{x:30,z:26});P.rig=null;
$('#hud').classList.add('hide');showTitle();const bn=$('#bNew');bn.disabled=false;bn.textContent='Yeni karakter';requestAnimationFrame(loop);}
catch(e){__showErr('Açılış: '+e.message+'\n'+(e.stack||'').split('\n').slice(0,4).join('\n'));}

window.__km={makeMythic,dropItem,padDir,padClick,get PAD(){return PAD},NET,partyMul,get cam(){return cam},ANIMS,killEnemy,openNpc,TIMERS,after,addGuardChest,townPortal,returnToDungeon,descend,toggleMount,doRoll,openNpc,openPanel,closePanel,get PTAB(){return PTAB},setTab:t=>{PTAB=t;renderPanel();},dropLoot,enterFloor,openMap,goTown,makeGear,makeWaystone,calcStats,get P(){return P},get Z(){return Z},SKILLS,CLASSES,spawnEnemy};
