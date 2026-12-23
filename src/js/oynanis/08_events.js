/* ================= GANİMET VE OLAYLAR: yere düşen eşya/altın/küre, etiketler, toplama, sandık/sunak, lanetli ve yarık olayları, etkileşim ================= */
const LBL=$('#labels');
const RCOL=[0xd6d6d6,0x8f8fff,0xffef6a,0xff8a24,0xd4a35a,0x3dffd0];
function labelText(it){if(it.kind==='gear'&&it.unid)return it.rar===4?'Eşsiz '+it.base:it.base;return it.name;}
function groundLabel(o,text,cls){const el=document.createElement('div');el.className='lbl '+cls;el.textContent=text;
 el.addEventListener('pointerdown',ev=>{ev.stopPropagation();if(dist(o.x,o.z,P.x,P.z)<1.6)pickup(o,true);else if(ev.pointerType==='mouse'||dist(o.x,o.z,P.x,P.z)<14)walkToGround(o);else msg('Çok uzak');});LBL.appendChild(el);o.el=el;}
/* V9-A23: nadir ve üstü parça düştüğü yerden yay çizip yana iner, yere çarpınca bir kez seker; eşsiz ve mitikte an yavaşlar */
function yayla08(o){const r=o.it.rar;if(o.it.kind!=='gear'||r<2)return;
 for(let i=0;i<6;i++){const a=R(0,6.28),d=R(.9,1.5),x=o.x+Math.cos(a)*d,z=o.z+Math.sin(a)*d;if(blocked(x,z,.3)||blocked((x+o.x)/2,(z+o.z)/2,.3))continue;o.sx=o.x;o.sz=o.z;o.x=x;o.z=z;break;}
 o.vy=5.4+r*.5;o.uc=(o.vy+Math.sqrt(o.vy*o.vy+36*o.y))/18;o.sek=r>=3?2:1;if(r>=4&&!NET.on)slowmo(.45);}
function carp08(o){const r=o.it.rar;if(o.sx!=null){o.g.position.x=o.x;o.g.position.z=o.z;o.sx=null;}
 if(o.sek===2||o.sek===1){const ilk=o.sek>0;o.sek=-1;if(r>=3){o.vy=2.7;shake(.08);}ringFx(o.x,o.z,RCOL[r],.2,r>=4?2.4:1.3,.4,.05,.55);if(ilk&&r>=3)sfx('clang');}}
function popIn(o,h){o.vy=R(3,4.5);o.y=.6;o.h=h||0;}
/* Ganimet kaynağı yalnız eşya gerçekten zemine konurken okunur; kayda yazılmaz. */
let wardenDropOrigin08=null;
function withWardenDropOrigin08(origin,fn){const previous=wardenDropOrigin08;wardenDropOrigin08=origin;try{return fn();}finally{wardenDropOrigin08=previous;}}
function dropItem(it,x,z){if(!Z)return;if(blocked(x,z,.2)){x=lerp(x,P.x,.5);z=lerp(z,P.z,.5);}const g=new THREE.Group();const col=it.kind==='support'?0x5fe0c8:it.kind==='charm'?0x9fe8ff:it.kind==='waystone'?0xb0c8d8:RCOL[it.rar];
 const b=mesh(RG.box,mkMat(col,{e:col,ei:.35,nomap:1}),g,0,.08,0,it.kind==='gear'?.3:.22,.1,it.kind==='gear'?.42:.22);b.rotation.y=R(0,3);
 if(it.kind!=='gear'||it.rar>0){const my=it.rar===5;const op=it.rar>=3?.75:.42;const bm=new THREE.Mesh(new THREE.CylinderGeometry(.05,.05,my?9:it.rar>=3?3:1.6,6,1,true),fadeMat(my?0x0e7a60:col,my?.32:op));bm.userData.own=1;bm.position.y=my?4.5:it.rar>=3?1.5:.8;bm.scale.set(my?3:it.rar>=3?2.4:1.2,1,my?3:it.rar>=3?2.4:1.2);g.add(bm);g.userData.bm=bm;}
 g.position.set(x,0,z);Z.group.add(g);const o={kind:'item',it,g,x,z,t:0};popIn(o);yayla08(o);groundLabel(o,labelText(it),rarCls(it));Z.ground.push(o);
 const dr=it.kind==='gear'?it.rar:it.kind==='waystone'?2:1;sfx('drop'+dr);
 if(it.kind==='gear'&&it.rar>=3){rumble(.3,.9,160);setTimeout(()=>rumble(.8,.3,220),200);}
 if(it.rar===5&&it.kind==='gear')myDropFx(x,z);else if(it.rar===4&&it.kind==='gear'){msg('<span class="r4">Eşsiz eşya düştü!</span>');shake(.25);flashFx(x,1.5,z,0xd4a35a,2.5,.5);}else if(it.rar===3&&it.kind==='gear'){msg('<span class="r3">Efsanevi eşya düştü!</span>');shake(.2);flashFx(x,1.5,z,0xff8a24,2.5,.5);}
 if(it.kind==='gear'&&it.rar>=3)for(let i=0;i<qn(24);i++)PA.emit(x,.2,z,R(-1,1),R(3,7),R(-1,1),R(.8,1.4),R(.08,.16),hexArr(RCOL[it.rar]),4,1,0);
 const src=wardenDropOrigin08;
 if(src?.z===Z&&src.p===P&&it.kind==='gear')ON.emit('wardenChestLoot',Z,src.ch,it);}
// Direct placement for a guaranteed milestone. Regular loot still uses the full filter chain.
const dropMilestone469=dropItem;
// 562 · Ground currency: quieter at a glance, distinct rare silhouettes.
// Keep the first child as a group so the existing ground spin rotates the entire token.
function dropCur(k,x,z){if(!Z)return;const g=new THREE.Group(),token=new THREE.Group();
 const rare=k==='divine'||k==='exalt'||k==='vaal';
 const colors={wis:0xb49969,trans:0x9c6e54,aug:0xb98959,alch:0x9aa17a,regal:0x90a2ab,chaos:0x9b84ad,exalt:0xf7bd62,divine:0x7ddbc6,vaal:0xe47d91};
 const c=colors[k]||(k==='splinter'?0xb080cf:0xb9a881);
 sfx(k==='divine'||k==='exalt'?'drop3':'drop1');
 const mat=mkMat(c,{e:c,ei:rare?.78:.22,m:.48,r:rare?.37:.69,nomap:1,t:!rare,op:rare?1:.7});
 if(!rare)mat.depthWrite=false;
 token.position.y=.14;g.add(token);
 if(k==='wis'){
  mesh(RG.cyl,mat,token,0,0,0,.058,.15,.058).rotation.z=Math.PI*.5;
  const tie=mkMat(0x84534b,{nomap:1,r:.85,t:1,op:.7});
  tie.depthWrite=false;mesh(RG.tor,tie,token,0,0,0,.033,.033,.033).rotation.y=Math.PI*.5;
 }else{
  const shape=k==='exalt'?RG.cyl:RG.oct;
  const core=mesh(shape,mat,token,0,0,0,rare?.074:.075,k==='exalt'?.075:rare?.098:.075,rare?.074:.075);
  if(k==='exalt')core.rotation.x=Math.PI*.5;
  if(rare){
   const ring=new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:.57,depthWrite:false});
   mesh(RG.tor,ring,token,0,0,0,.094,.077,.062).rotation.set(k==='divine'?.82:.29,.36,k==='vaal'?.62:0);
  }
 }
 g.position.set(x,0,z);Z.group.add(g);const o={kind:'cur',ck:k,g,x,z,t:0};popIn(o);if(k!=='splinter')groundLabel(o,CURR[k].n,'rc');Z.ground.push(o);}
function dropGold(n,x,z){if(!Z)return;n=Math.max(1,Math.round(n*(P.buff.hirs?2:1)));const g=new THREE.Group();const gm=mkMat(0xf1c15a,{m:.9,r:.3,e:0x403000,nomap:1});for(let i=0;i<Math.min(5,1+Math.floor(n/6));i++)mesh(RG.cyl,gm,g,R(-.12,.12),.02+i*.02,R(-.12,.12),.07,.02,.07);
 g.position.set(x,0,z);Z.group.add(g);const o={kind:'gold',n,g,x,z,t:0};popIn(o);Z.ground.push(o);}
function dropMat(k,n,x,z){if(!Z)return;const g=new THREE.Group();const c=parseInt(MATS[k].c.slice(1),16);mesh(RG.box,mkMat(c,{e:c,ei:.4,m:.5,nomap:1}),g,0,.1,0,.14,.14,.14);g.position.set(x,0,z);Z.group.add(g);const o={kind:'mat',mk:k,n,g,x,z,t:0};popIn(o);groundLabel(o,MATS[k].n+(n>1?' x'+n:''),'');o.el.style.color=MATS[k].c;Z.ground.push(o);}
function dropOrb(x,z,type){if(!Z)return;const g=new THREE.Group();const c=type==='mana'?0x4070ff:0xff2020;mesh(FXG.sph,new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:.7,depthWrite:false}),g,0,.35,0,.055,.055,.077);mesh(FXG.sph,fadeMat(c,.245),g,0,.35,0,.075,.075,.105);
 g.position.set(x,0,z);Z.group.add(g);const o={kind:'orb',ot:type,g,x,z,t:0};popIn(o);Z.ground.push(o);}
/* Sıradan ilk kat düşüşünün kaynağı, eşyanın/kaydın üstüne yazılmaz. */
const plainLoot08=new WeakMap();
let ordinarySource08=null;
function enemyLoot08(e){
 const prev=ordinarySource08;
 ordinarySource08=e.rar===0&&!e.boss&&!e.mapBoss&&!e.summon&&!e.guard&&!e.champ&&!e.breach&&!e.w4gate&&
  !e.quest&&!e.bound&&!e.duel&&!e.gobLoot&&!e.lord&&!e.mid&&Z?.floor===1&&!Z.boss&&!Z.prolog10&&realFloor(Z)?Z:null;
 try{return dropLoot(e.x,e.z,e.rar);}finally{ordinarySource08=prev;}
}
/* denge-15 · 5: ganimet eşya seviyesi kata bağlı (1. bölgede kat 50'de 21); düşman ölçeği bölge sv'de kalır. Hiçbir zaman bölge sv'nin altına inmez. */
function lootIl08(z){z=z||Z;const a=(z&&z.alvl)||1;if(!z||z.kind!=='dungeon'||!(z.ff>0)||!Number.isInteger(z.floor)||(typeof realFloor==='function'&&!realFloor(z)))return a;return Math.max(a,1+floorAct(z.floor)*11+Math.round(z.ff*.4));}
function dropLoot(x,z,rar,boss){const Ti=TIERS[P.tier];const q=(1+(Z.wq||0)/100)*Ti.drop;
 let n=boss?RI(4,6):rar===2?RI(1,3):rar===1?(chance(.4)?1:0):(chance(.1*q)?1:0);
 const il=lootIl08(Z)+(chance(.3)?1:0);
 for(let i=0;i<n;i++){
  const it=chance(MY_ODDS*(boss?5:rar===2?2:1))?makeMythic(il):makeGear(il,ilahLoot(rollRarity(boss?1.6:rar===2?.8:rar===1?.3:0)));
  if(!boss&&rar===0&&it?.rar===0&&ordinarySource08===Z)plainLoot08.set(it,Z);
  dropItem(it,x+R(-1,1),z+R(-1,1));
 }
 if(boss)dropItem(makeGear(il+1,chance(.5)?4:3),x+R(-1,1),z+R(-1,1));
 const cc=(boss?3:rar===2?.8:rar===1?.2:.055)*q;let k=Math.floor(cc)+(chance(cc%1)?1:0);while(k-->0)dropCur(rollCurrency(),x+R(-.8,.8),z+R(-.8,.8));
 if(chance(boss?.7:rar===2?.12:.012))dropItem(makeSupport(),x+R(-.8,.8),z+R(-.8,.8));
 if(chance(boss?.35:rar===2?.06:.008))dropItem(makeCharm(il),x+R(-.8,.8),z+R(-.8,.8));
 if(P.atlas&&(Z.kind==='map'||Z.floor>=16)&&chance(rar===2?.18:.025*q))dropItem(makeWaystone(Math.max(1,Z.tier||1),rollRarity(0)>0?1:0),x+R(-.8,.8),z+R(-.8,.8));
 if(chance(boss?1:.3))dropGold(R(2,6)*(1+Z.alvl*.35)*(boss?8:rar===2?3:1),x+R(-.6,.6),z+R(-.6,.6));
 if(chance(rar>=1?.6:.1))dropOrb(x+R(-.5,.5),z+R(-.5,.5),'life');
 if(chance(boss?1:rar===2?.5:.04))dropMat(boss||rar===2&&chance(.3)?'ruh':'demir',boss?RI(3,6):1,x+R(-.6,.6),z+R(-.6,.6));if(boss&&chance(.5))dropMat('kor',1,x,z+1);}
function removeGround(i){const o=Z.ground[i];Z.group.remove(o.g);o.g.traverse(m=>{if(m.material&&m.material.dispose)m.material.dispose();if(m.userData.own)m.geometry.dispose();});if(o.el)o.el.remove();Z.ground.splice(i,1);}
/* Yalnız açıkça düz eşyalar. Sonradan eklenen, tanınmayan her öznitelik korumalı. */
const plainKeys08=new Set(['id','kind','slot','base','m','cls','rar','il','q','imp','def','mods','unid','cor','asp','name','bt','nw','_k']);
function plainGear08(it){
 return !!(it&&it.kind==='gear'&&it.rar===0&&it.unid===false&&it.cor===false&&it.asp==null&&
  it.q===0&&it.mods?.length===0&&Object.keys(it).every(k=>plainKeys08.has(k)));
}
function sameNumbers08(a,b){
 if(!a||!b)return a===b;
 const keys=Object.keys(a);
 return keys.length===Object.keys(b).length&&keys.every(k=>typeof a[k]==='number'&&Number.isFinite(a[k])&&a[k]===b[k]);
}
function earlyDuplicate08(it){
 if(!Z||plainLoot08.get(it)!==Z||!plainGear08(it))return false;
 let need=it.slot==='ring'?2:1;
 function repeats(o){
  return o!==it&&plainGear08(o)&&o.slot===it.slot&&o.base===it.base&&o.name===it.name&&
   o.m===it.m&&o.cls===it.cls&&o.il===it.il&&o.bt===it.bt&&sameNumbers08(o.imp,it.imp)&&sameNumbers08(o.def,it.def);
 }
 for(const k in P.eq)if(repeats(P.eq[k])&&--need===0)return true;
 for(const o of P.inv)if(repeats(o)&&--need===0)return true;
 return false;
}
function wantAuto(it){
 // Bu seçim eşya/küre dışı kaynak toplamanın ayarı değildir.
 if(SET.pick===0)return false;
 if(it.kind==='charm')return SET.pick>0&&charmCnt()<CHARM_MAX;
 if(it.kind!=='gear')return SET.pick>0;
 if(SET.pick===3)return !it.unid?isUpgrade(it)>0:it.rar>=2;
 if(!it.unid&&isUpgrade(it)>0)return SET.pick!==1||!earlyDuplicate08(it);
 if(SET.pick===2)return true;
 if(SET.pick===1)return it.rar>=1;
 return false;
}
function pickup(o,manual){const i=Z.ground.indexOf(o);if(i<0)return;
 if(o.kind==='item'){if(o.it.kind==='charm'?charmCnt()>=CHARM_MAX:invCnt()>=INV_MAX){if(manual||!P.fullWarn){msg('Çanta dolu');P.fullWarn=3;}return;}P.inv.push(o.it);o.it.nw=1;sfx('pick');if(o.it.kind==='gear'&&!o.it.unid&&isUpgrade(o.it)>0)upToast(o.it);msg(`<span class="${rarCls(o.it)}">${esc(labelText(o.it))}</span> alındı`);}
 else if(o.kind==='cur'){P.cur[o.ck]=(P.cur[o.ck]||0)+1;sfx('pick');if(o.ck!=='splinter')msg(`<span class="rc">${CURR[o.ck].n}</span>`);}
 else if(o.kind==='mat'){P.mats[o.mk]=(P.mats[o.mk]||0)+o.n;sfx('pick');msg(`<span style="color:${MATS[o.mk].c}">+${o.n} ${MATS[o.mk].n}</span>`);}
 else if(o.kind==='gold'){P.gold+=o.n;sfx('gold');dmgNum(o.x,o.z,'+'+o.n,'gold',false,1);}
 else if(o.kind==='orb'){if(o.ot==='mana')P.mp=Math.min(ST.maxMp,P.mp+ST.maxMp*.25);else{P.hp=Math.min(ST.maxHp,P.hp+ST.maxHp*.22);if(ST.asp.kanayin)buff('kanayin',6,'Kan Ayini','#ff5a5a');}
  sfx('pick');sparks(o.x,.4,o.z,o.ot==='mana'?[[.4,.5,1]]:[[1,.3,.3]],10,2,.4,.1,0);}
 removeGround(i);}
function updatePickups(dt){if(!Z)return;if(P.fullWarn>0)P.fullWarn-=dt;
 for(let i=Z.ground.length-1;i>=0;i--){const o=Z.ground[i];o.t+=dt;
  if(o.vy!=null){o.vy-=18*dt;o.y+=o.vy*dt;if(o.sx!=null){const k=Math.min(1,o.t/o.uc);o.g.position.x=o.sx+(o.x-o.sx)*k;o.g.position.z=o.sz+(o.z-o.sz)*k;}if(o.y<=0){o.y=0;o.vy=null;if(o.sek>0)carp08(o);}o.g.position.y=o.y;}
  if(o.kind==='orb')o.g.position.y=(o.y||0)+Math.sin(o.t*3)*.08;
  if(o.kind==='cur'||o.kind==='mat'){o.g.children[0].rotation.y+=dt*2;}
  if(o.g.userData.bm)o.g.userData.bm.material.opacity=(o.it.rar>=3?.6:.35)+Math.sin(o.t*3)*.12;if(o.it&&o.it.rar===5&&chance(.7))PA.emit(o.x+R(-.3,.3),R(.1,.6),o.z+R(-.3,.3),R(-.2,.2),R(1,2.6),R(-.2,.2),R(.4,.9),R(.08,.2),C_MY,-.4,1,0);
  if(P.dead||Math.abs(o.x-P.x)>=5.5||Math.abs(o.z-P.z)>=5.5)continue;let d=dist(o.x,o.z,P.x,P.z);if((o.kind==='gold'||o.kind==='orb'||o.kind==='cur'||o.kind==='mat')&&d>0&&d<5.5&&o.vy==null&&o.t>.3){const sp=Math.min(d,dt*(6+(5.5-d)*6));o.x+=(P.x-o.x)/d*sp;o.z+=(P.z-o.z)/d*sp;o.g.position.x=o.x;o.g.position.z=o.z;d=dist(o.x,o.z,P.x,P.z);}
  if((o.kind==='mat'&&d<1.3)||(o.kind==='gold'&&d<1.4)||(o.kind==='orb'&&d<1.3)||(o.kind==='cur'&&d<1.2)){pickup(o);continue;}
  if(o.kind==='item'&&d<.95&&o.vy==null&&wantAuto(o.it)&&(o.it.kind==='charm'||invCnt()<INV_MAX)){pickup(o);continue;}}}
/* Sınır dışındaki etiket çizilmez; görünür olan yalnız pikseli değişince taşınır. */
const labelXY08=[],labelProjection08=[0,0,false];
function labelShow08(el,on){const v=on?'block':'none';if(el.style.display!==v)el.style.display=v;}
function labelPlace08(el,x,y){x=x|0;y=y|0;if(el._lx08===x&&el._ly08===y)return;el._lx08=x;el._ly08=y;el.style.transform=`translate(${x}px,${y}px) translate(-50%,-100%)`;}
function updateLabels(){if(!Z)return;const used=labelXY08;used.length=0;labelColsReset08();
 if(typeof MOB612==='undefined'||!MOB612.ground(used))for(const o of Z.ground){const el=o.el;if(!el)continue;const hide=Math.abs(o.x-P.x)>23||Math.abs(o.z-P.z)>23||dist(o.x,o.z,P.x,P.z)>23||(SET.hideNormal&&o.kind==='item'&&o.it.kind==='gear'&&o.it.rar===0)||(SET.pick===3&&o.kind==='item'&&o.it.kind==='gear'&&!o.it.unid&&o.it.rar<3&&isUpgrade(o.it)<=0);
  if(hide){labelShow08(el,false);continue;}toScreen(o.x,.45+(o.g.position.y||0),o.z,labelProjection08);const sx=labelProjection08[0],sy0=labelProjection08[1],v=labelProjection08[2];if(!v){labelShow08(el,false);continue;}
  const sy=labelLootY08(used,sx,sy0);labelPush08(used,sx,sy);
  labelShow08(el,true);labelPlace08(el,sx,sy);}
 // Mobile ground writes directly to used via its own protected layout.
 if(used.length>24&&!labelColsBuilt08)labelColsBuild08(used);
 for(const L of Z.labels){if(!L.el){L.el=document.createElement('div');L.el.className='lbl npc';L.el.innerHTML=esc(L.t)+(L.sub?`<br><span style="font-size:10px;color:#a19380">${esc(L.sub)}</span>`:'');LBL.appendChild(L.el);}
  const el=L.el;if(Math.abs(L.x-P.x)>=22||Math.abs(L.z-P.z)>=22||dist(L.x,L.z,P.x,P.z)>=22){labelShow08(el,false);continue;}
  toScreen(L.x,L.y,L.z,labelProjection08);const sx=labelProjection08[0],sy0=labelProjection08[1],v=labelProjection08[2];
  if(!v){labelShow08(el,false);continue;}
  // Reserve loot first; spread city titles only. Fixed passes, no DOM reads.
  if(Z.kind!=='town'){labelShow08(el,true);labelPlace08(el,sx,sy0);continue;}
  let sy=sy0,placed=false;
  for(let row=0;row<4;row++){
   const clear=labelTownClear08(used,sx,sy);
   if(clear&&sy>=28){placed=true;break;}sy=sy0-(row+1)*22;
  }
  labelShow08(el,placed);
  if(placed){labelPush08(used,sx,sy);labelPlace08(el,sx,sy);}}if(typeof MOB612!=='undefined')MOB612.namesOnly();}
// Label overlap depends on X independently of the shifting Y. For crowded
// views index X columns, then merge candidate indices in original insert order.
// Small lists and non-finite projections keep the original exact scan.
const labelCols08=new Map(),labelColPool08=[];let labelColsBuilt08=false;
function labelColsReset08(){if(labelCols08.size){for(const a of labelCols08.values()){a.length=0;labelColPool08.push(a);}labelCols08.clear();}labelColsBuilt08=false;}
function labelColAdd08(used,i){const k=Math.floor(used[i]/100);if(!Number.isSafeInteger(k))return;let a=labelCols08.get(k);if(!a){a=labelColPool08.pop()||[];labelCols08.set(k,a);}a.push(i);}
function labelColsBuild08(used){for(let i=0;i<used.length;i+=2)labelColAdd08(used,i);labelColsBuilt08=true;}
function labelPush08(used,x,y){const i=used.length;used.push(x,y);if(labelColsBuilt08)labelColAdd08(used,i);else if(used.length>24)labelColsBuild08(used);}
function labelLootY08(used,sx,sy){
 const lo=Math.floor((sx-90)/100),hi=Math.floor((sx+90)/100);
 if(!labelColsBuilt08||!Number.isSafeInteger(lo)||!Number.isSafeInteger(hi)){
  for(let i=0;i<used.length;i+=2)if(Math.abs(used[i]-sx)<90&&Math.abs(used[i+1]-sy)<17)sy=used[i+1]-18;
  return sy;
 }
 const a=labelCols08.get(lo),b=hi>lo?labelCols08.get(lo+1):null,c=hi>lo+1?labelCols08.get(lo+2):null;
 let ai=0,bi=0,ci=0;
 for(;;){
  const v=a?.[ai]??Infinity,w=b?.[bi]??Infinity,z=c?.[ci]??Infinity,i=Math.min(v,w,z);
  if(i===Infinity)break;
  if(i===v)ai++;else if(i===w)bi++;else ci++;
  if(Math.abs(used[i]-sx)<90&&Math.abs(used[i+1]-sy)<17)sy=used[i+1]-18;
 }
 return sy;
}
function labelTownClear08(used,sx,sy){
 const lo=Math.floor((sx-103)/100),hi=Math.floor((sx+103)/100);
 if(!labelColsBuilt08||!Number.isSafeInteger(lo)||!Number.isSafeInteger(hi)){
  for(let i=0;i<used.length;i+=2)if(Math.abs(used[i]-sx)<103&&Math.abs(used[i+1]-sy)<21)return false;
  return true;
 }
 for(let k=lo;k<=hi;k++){const a=labelCols08.get(k);if(!a)continue;
  for(let j=0;j<a.length;j++){const i=a[j];if(Math.abs(used[i]-sx)<103&&Math.abs(used[i+1]-sy)<21)return false;}
 }
 return true;
}
function hideZoneLabels(z){if(!z)return;for(const o of z.ground)if(o.el)o.el.style.display='none';for(const L of z.labels)if(L.el)L.el.style.display='none';}

/* ---------- interactables ---------- */
function breakProp(b){b.dead=1;Z.group.remove(b.g);sfx('break');const c=b.kind==='urn'?[.55,.35,.22]:[.45,.3,.18];
 for(let i=0;i<qn(14);i++)PN.emit(b.x,.4,b.z,R(-3,3),R(1,4),R(-3,3),R(.4,.8),R(.08,.16),c,12,1,0);smoke(b.x,.3,b.z,4,[.15,.12,.1],.6,.9);
 if(chance(.4))dropGold(R(2,6)*(1+Z.alvl*.3),b.x,b.z);if(chance(.12))dropOrb(b.x,b.z,'life');if(chance(.05))dropCur(rollCurrency(),b.x,b.z);if(chance(.04))dropItem(makeGear(Z.alvl,rollRarity(0)),b.x,b.z);}
function openChest(it){it.used=true;sfx('chest');const lid=it.g.userData.lid;addFx(new THREE.Object3D(),.4,(o,k)=>{lid.rotation.x=-easeOut(k)*1.9;});
 sparks(it.x,.6,it.z,[[1,.85,.4]],16,3,.6,.1);const n=RI(1,2);for(let i=0;i<n;i++)after(.15*i+.2,()=>dropItem(makeGear(Z.alvl,rollRarity(.4)),it.x+R(-1,1),it.z+R(.3,1.2)));
 dropGold(R(8,20)*(1+Z.alvl*.4),it.x+R(-.6,.6),it.z+.8);if(chance(.6))dropCur(rollCurrency(),it.x,it.z+.9);}
function useShrine(it){it.used=true;const sh=SHRINES[it.sk];buff(it.sk,20,sh.n,'#'+sh.c.toString(16).padStart(6,'0'));calcStats();sfx('shrine');banner(sh.n,sh.d);
 ringFx(it.x,it.z,sh.c,.5,5,.7);sparks(it.x,1.5,it.z,[hexArr(sh.c)],30,4,.9,.14,-1);it.L.i=.3;const a=Z.anim.find(a=>a.g===it.g);if(a)a.used=1;}
function startCursed(it){it.used=true;sfx('boss');banner('Lanetli Sandık','Dalgalara dayan');shake(.3);
 const ring=new THREE.Mesh(FXG.ring,fadeMat(0xff2020,.5));ring.rotation.x=-Math.PI/2;ring.position.set(it.x,.05,it.z);ring.scale.setScalar(7.5);Z.group.add(ring);
 Z.ev.cc={it,t:0,dur:24,sp:0,ring};}
function startBreach(it){it.used=true;it.g.visible=false;sfx('portal');banner('Yarık açıldı','Kıymıkları topla');
 const ring=new THREE.Mesh(FXG.ring,fadeMat(0xb050ff,.7));ring.rotation.x=-Math.PI/2;ring.position.set(it.x,.06,it.z);const disc=new THREE.Mesh(FXG.disc,fadeMat(0x401060,.25,false));disc.rotation.x=-Math.PI/2;disc.position.set(it.x,.03,it.z);
 Z.group.add(ring,disc);Z.ev.br={it,t:0,dur:17,r:1.5,sp:0,ring,disc};}
// Cap checks do not need a materialized list or to scan beyond the cap.
function belowEventEnemyCap08(enemies,key,cap){
 let n=0;for(let i=0;i<enemies.length;i++){const e=enemies[i];if(e&&e[key]&&!e.dead&&++n>=cap)return false;}
 return true;
}
function updateEvents(dt){for(let i=Z.corpses.length-1;i>=0;i--){Z.corpses[i].t-=dt;if(Z.corpses[i].t<=0)Z.corpses.splice(i,1);}const A=Z.kind==='town'?null:ACTS[Z.act];
 const cc=Z.ev.cc;if(cc){cc.t+=dt;cc.sp-=dt;cc.ring.material.opacity=.35+Math.sin(T*5)*.15;
  if(cc.t<cc.dur&&cc.sp<=0&&belowEventEnemyCap08(Z.enemies,'ev',10)){cc.sp=1.3;const n=RI(2,3);for(let i=0;i<n;i++){const a=R(0,6.28),r=R(3,7),x=cc.it.x+Math.sin(a)*r,z=cc.it.z+Math.cos(a)*r;if(blocked(x,z,.4))continue;
    ringFx(x,z,0xff3030,.2,1.2,.5);after(.4,()=>spawnEnemy(Z,pick(A.mobs),x,z,chance(.12)?1:0,{ev:1,aggro:1,aff:['hiz']}));}}
  if(cc.t>=cc.dur){Z.ev.cc=null;Z.group.remove(cc.ring);banner('Lanet kırıldı','Ödülün açıldı');sfx('unique');const it=cc.it;const lid=it.g.userData.lid;addFx(new THREE.Object3D(),.5,(o,k)=>{lid.rotation.x=-easeOut(k)*1.9;});
   const n=RI(3,5);for(let i=0;i<n;i++)after(.12*i,()=>dropItem(makeGear(Z.alvl+1,i===0?Math.max(2,rollRarity(1.5)):rollRarity(1)),it.x+R(-1.4,1.4),it.z+R(-1.4,1.4)));
   for(let i=0;i<3;i++)dropCur(rollCurrency(),it.x+R(-1,1),it.z+R(-1,1));dropGold(R(30,60)*(1+Z.alvl*.4),it.x,it.z+1);}}
 const br=Z.ev.br;if(br){br.t+=dt;br.sp-=dt;const tr=br.t<4?lerp(1.5,9,easeOut(br.t/4)):br.t>br.dur-1.2?lerp(9,0,(br.t-(br.dur-1.2))/1.2):9;br.r=tr;br.ring.scale.setScalar(Math.max(.01,tr));br.disc.scale.setScalar(Math.max(.01,tr));br.ring.material.opacity=.5+Math.sin(T*6)*.2;
  if(chance(.6*QF)){const a=R(0,6.28);PA.emit(br.it.x+Math.cos(a)*tr,.2,br.it.z+Math.sin(a)*tr,0,R(.5,1.5),0,R(.5,1),R(.1,.2),[.8,.3,1],0,0,0);}
  if(br.t<br.dur-1.5&&br.sp<=0&&belowEventEnemyCap08(Z.enemies,'breach',16)){br.sp=.42;for(let k=0;k<2;k++){const a=R(0,6.28),r=R(1,tr),x=br.it.x+Math.sin(a)*r,z=br.it.z+Math.cos(a)*r;if(blocked(x,z,.4))continue;
    sparks(x,.5,z,[[.8,.3,1]],10,2,.5,.12,0);spawnEnemy(Z,pick(A.mobs),x,z,chance(.03)?2:chance(.12)?1:0,{breach:1,aggro:1,aff:['hiz']});}}
  for(const e of Z.enemies)if(e.breach&&!e.dead&&dist(e.x,e.z,br.it.x,br.it.z)>tr+.5&&br.t>4){e.dead=.001;e.hp=0;if(e.bar)e.bar.visible=false;smoke(e.x,.5,e.z,4,[.2,.08,.25]);}
  if(br.t>=br.dur){Z.ev.br=null;Z.group.remove(br.ring,br.disc);for(const e of Z.enemies)if(e.breach&&!e.dead){e.dead=.001;e.hp=0;if(e.bar)e.bar.visible=false;}msg('Yarık kapandı');}}
 if(Z.boss&&!Z.bossOn&&Z.arena&&!(NET.on&&!NET.host&&NET.peers.length)&&dist(P.x,P.z,Z.arena.x,Z.arena.z)<Z.arena.r-2){Z.bossOn=1;const bk=ACTS[Z.act].boss;const b=spawnEnemy(Z,bk,Z.arena.x,Z.arena.z+3,3,{boss:true,aggro:1});Z.bossE=b;
  banner(BOSS[bk].n,'Patron');sfx('boss');after(1.2,()=>sfx('vo_boss'));shake(.6);cine(2.4);setAmbience('boss');ringFx(b.x,b.z,0xff4020,.5,6,.8);smoke(b.x,.3,b.z,20,null,1.5,2);}}
function nearestInter(){
 if(!Z||P.dead)return null;let best=null,bd=99;
 for(const it of Z.inter){if(it.used||it.hidden)continue;const r=Math.min(it.r,bd);if(Math.abs(it.x-P.x)>=r||Math.abs(it.z-P.z)>=r)continue;const d=dist(it.x,it.z,P.x,P.z);if(d<it.r&&d<bd){bd=d;best=it;}}
 if(!best?.pactAltar13)return best;
 // The guided exit wins a near tie with an optional pact altar, not a clear approach to the altar.
 const ex=Z.exitIt;
 if(ex?.kind!=='portal'||ex.pk!=='exit'||ex.hidden||ex.used||lordExitBlocked46(Z,ex))return best;
 const dx=ex.x-P.x,dz=ex.z-P.z,ed=Math.hypot(dx,dz);
 if(ed>=ex.r||ed>bd+.25)return best;
 if(bd>0&&ed>0){
  const fx=Math.sin(P.face),fz=Math.cos(P.face);
  const altarFacing=((best.x-P.x)*fx+(best.z-P.z)*fz)/bd,exitFacing=(dx*fx+dz*fz)/ed;
  if(altarFacing>.82&&exitFacing<.45)return best;
 }
 return walkLine(P.x,P.z,ex.x,ex.z)?ex:best;
}
function portalAct(kind){if((kind==='exit'||kind==='bossexit')&&NET.on&&!NET.host&&NET.peers.length){sendP(NET.peers[0],{k:'rq'});msg('Lidere inme isteği gönderildi');return;}if(kind==='exit'||kind==='bossexit')descend();else if(kind==='town')goTown();else if(kind==='back')returnToDungeon();}
/* ---------- floor guardian chest, sealed vault, keys ---------- */
function lidOpen(it){const lid=it.g.userData.lid;addFx(new THREE.Object3D(),.45,(o,k)=>{lid.rotation.x=-easeOut(k)*1.9;});}
function addGuardChest(z,x,y){if(!z||z!==Z)return;if(blocked(x,y,.4)){
 const ox=x,oy=y;let p=null;
 for(let radius=.25;radius<=2&&!p;radius+=.25)for(let i=0;i<8&&!p;i++){
  const a=i*Math.PI/4,nx=ox+Math.cos(a)*radius,ny=oy+Math.sin(a)*radius;
  if(!blocked(nx,ny,.4)&&sealRoute57(z,null,P.x,P.z,nx,ny,.32))p={x:nx,z:ny};
 }
 if(!p&&!P.dead&&!blocked(P.x,P.z,.4))p={x:P.x,z:P.z};
 if(p){x=p.x;y=p.z;}
 }const g=chestMesh(false);g.scale.setScalar(1.25);g.position.set(x,0,y);z.group.add(g);
 const L={x,y:1,z:y,c:0xffc050,i:2.2,r:6};z.lights.push(L);if(typeof addZoneLight==='function')addZoneLight(L);ringFx(x,y,0xffc050,.3,2.4,.6);flashFx(x,.8,y,0xffd080,3,.3);sfx('drop3');
 z.inter.push({kind:'gchest',x,z:y,r:1.7,label:'Bekçi Sandığı',g,act:function(){openGuardChest(this);}});}
function openGuardChest(it){if(!it||it.used||!Z?.inter?.includes(it))return;const wasSealed=Z.exitIt?.hidden===true&&!it.used,src=wasSealed&&Z.hand557===1&&Z.floor===1?{z:Z,p:P,ch:it}:null;it.used=true;lidOpen(it);/* denge-15 · 12: 1–12. katta erken altın desteği (gösterilen ~2 altın) */if((Z.act||0)===0&&Z.floor>=1&&Z.floor<=12&&(typeof realFloor!=='function'||realFloor(Z)))dropGold(440,it.x+R(-.6,.6),it.z+R(.4,1));sfx('chest');sfx('unlock');sfx('curr_x');sfx('key');sparks(it.x,.7,it.z,[[1,.85,.4]],26,4,.8,.12);rumble(.6,.4,200);
 const ex=Z.exitIt;if(ex){ex.hidden=false;ex.g.visible=true;if(Z.seal)Z.seal.visible=false;ringFx(ex.x,ex.z,0x3fe0cc,.3,3,.8);}
 P.keys=(P.keys||0)+1;
 if(lordStopsDescent46(Z))banner(T16('Kat Anahtarı','Floor Key')+' · +1',lordGateStep46(Z));
 else banner('Kat Anahtarı','Alt katın mührü kırıldı · +1 Mühür Anahtarı ('+P.keys+')');
 const n=chance(.35)?2:1;for(let i=0;i<n;i++)after(.2+i*.18,()=>{const it2=makeGear(lootIl08(Z),Math.max(1,rollRarity(.9)));it2.bound=1;
  const x=it.x+R(-1,1),z=it.z+R(.4,1.3);if(src)withWardenDropOrigin08(src,()=>dropItem(it2,x,z));else dropItem(it2,x,z);});
 dropGold(Math.round(R(25,45)*(1+Z.alvl*.5)),it.x+R(-.6,.6),it.z+.9);if(chance(.7))dropCur(rollCurrency(),it.x,it.z+1);save();
 if(src&&ex&&!ex.hidden)ON.emit('wardenChestOpen',Z,it);}
function addVault(z,x,y){const g=chestMesh(false);g.scale.setScalar(1.55);g.position.set(x,0,y);z.group.add(g);
 const rn=new THREE.Mesh(FXG.plane,propMats().rune.clone());rn.material.color.setHex(0x3fe0ff);rn.material.opacity=.55;rn.rotation.x=-Math.PI/2;rn.position.set(x,.03,y);rn.scale.setScalar(3.4);z.group.add(rn);z.anim.push({t:'rot',o:rn});
 z.lights.push({x,y:1,z:y,c:0x3fc0ff,i:1.8,r:6});
 z.inter.push({kind:'vault',x,z:y,r:1.8,get label(){return 'Mühürlü Sandık · '+(P.keys||0)+' anahtar';},g,act:function(){openVault(this);}});}
function openVault(it){if(!(P.keys>0)){msg('<b style="color:#7fe0ff">Mühür Anahtarı</b> gerekli · Kat Bekçilerinin sandıklarından düşer');sfx('ui_err');return;}
 P.keys--;it.used=true;lidOpen(it);sfx('chest');sfx('vault');sfx('vo_win');shake(.25);flashFx(it.x,1,it.z,0x80e0ff,4,.4);sparks(it.x,.8,it.z,[[.5,.9,1],[1,.9,.5]],40,5,1,.14);
 const n=RI(3,4);for(let i=0;i<n;i++)after(.15+i*.16,()=>{let r=rollRarity(2);r=Math.max(2,r);if(chance(.22))r=3;if(chance(.05))r=4;const g=makeGear(Z.alvl+2,r);g.bound=1;dropItem(g,it.x+R(-1.4,1.4),it.z+R(.4,1.6));});
 dropGold(Math.round(R(80,140)*(1+Z.alvl*.6)),it.x,it.z+1.2);for(let i=0;i<3;i++)after(.4+i*.1,()=>dropCur(rollCurrency(),it.x+R(-1,1),it.z+R(.5,1.5)));
 const mk=Object.keys(MATS);dropMat(pick(mk),RI(3,6),it.x+.8,it.z+.8);banner('Mühürlü Sandık','Yalnızca senin için');save();}
