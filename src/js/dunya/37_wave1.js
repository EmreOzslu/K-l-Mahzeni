/* ================= DALGA 1: kilit odalar · ritim (gerilim→doruk→nefes) · çevre etkileşimi · taktik düşman rolleri · sahnelenmiş patronlar ================= */
PERSIST.push('lore');
const LORE=[
 'Kül ilk yağdığında kimse korkmadı. Sıcaktı. Çocuklar avuçlarına aldı.',
 'Mahzeni kazanlar kral için değil, sıcaklık için kazdı. Aşağıda ateş hâlâ yanıyor diyorlardı.',
 'Demirci Aldrek bu kapıyı üç kez mühürledi. Üçünde de sabah açık buldu.',
 'Ziyafet bitmeden ışıklar söndü. Tabaklar hâlâ dolu, misafirler hâlâ oturuyor.',
 'Turkuaz alev yakmaz; hatırlatır. Unuttuğun her şeyi, tek tek.',
 'Zincirler aşağıyı tutmak için değildi. Yukarıdakileri aşağı çekmek içindi.',
 'Gözcü Aldis bozkırda kül fırtınasını gördüğünde ağlamadı. Saydı: yedi gün, yedi gece.',
 'Kül Kralı tahtını terk etmedi. Taht onu terk etti; o hâlâ oturduğunu sanıyor.',
 'Yağmur buraya hiç ulaşmaz. Ama taşlar ıslak. Kimin gözyaşı olduğunu sorma.',
 'Mahzenin dibinde bir çan var. Her çaldığında yukarıda biri uyanmaz.',
 'Barut fıçılarını kazancılar bıraktı. "Gerekirse tavanı indirin" yazıyor kapağında.',
 'Kütüphaneyi yakan ateş kitapları değil, okuyanları seçti.'];
function w1Lore(){X3();P.lore=P.lore||[];const free=LORE.map((_,i)=>i).filter(i=>!P.lore.includes(i));const i=free.length?pick(free):RI(0,LORE.length-1);if(!P.lore.includes(i))P.lore.push(i);
 say('Yanık Sayfa · '+P.lore.length+'/'+LORE.length,[LORE[i]],'#e8c890');sfx('ui_tab');save();}
const W1ROOM={
 hazine:{n:'Hazine Odası',c:0xffc050,dress(z,r){for(let i=0;i<2;i++){const p=randIn(z,r,1.6);if(p)addChest(z,p.x,p.z,false);}for(let i=0;i<5;i++){const p=randIn(z,r,1);if(p)decal(TEX.scorch,p.x,p.z,R(.6,1.2),0xffd070,.35,9999);}},
  enter(z,r){banner('Hazine Odası','Bekçiler uyanıyor');w1Pack(z,r,3,'bekci');}},
 sunak:{n:'Meydan Sunağı',c:0xff3a2a,dress(z,r){const p={x:r.cx+.5,z:r.cy+.5};inter(z,p.x,p.z,'w1altar','Meydan Sunağı · dokun: dalga başlar',0xff3a2a,function(){if(this.used)return;this.used=true;this.label='Sunak sönmüş';banner('Meydan Okuma','3 dalga · ödül: nadir eşya');let w=0;const go=()=>{if(Z!==z)return;w++;w1Pack(z,r,2+w,'dalga');if(w<3)after(9,go);else after(11,()=>{if(Z!==z)return;dropItem(makeGear(z.alvl+2,chance(.3)?4:3),p.x,p.z+1);dropGold(Math.round(R(60,120)*(1+z.alvl*.5)),p.x+1,p.z);bigMsg('SUNAK ÖDÜLÜ','#ffc050');sfx('unique');});};go();});}},
 tuzak:{n:'Tuzak Koridoru',c:0xbfc8d0,dress(z,r){const p=randIn(z,{x:r.x+r.w-3,y:r.y+r.h-3,w:3,h:3},.5)||randIn(z,r,1.5);if(p){addChest(z,p.x,p.z,false);z.w1trapChest=p;}r.w1trap=1;},
  enter(z,r){banner('Tuzak Koridoru','Zemin çizgilerine dikkat — sonunda sandık var');}},
 kutuphane:{n:'Yanık Kütüphane',c:0xe8c890,dress(z,r){const M=propMats();for(let i=0;i<6;i++){const s=edgeSpot(z,r);if(!s)continue;const g=new THREE.Group();g.position.set(s.x,0,s.z);g.rotation.y=Math.atan2(s.nx,s.nz);mesh(RG.box,M.woodD||M.wood,g,0,1,0,1.4,2,.35);for(let k=0;k<3;k++)mesh(RG.box,mkMat(pick([0x6a2a1a,0x2a3a5a,0x4a3a1a]),{nomap:1}),g,0,.5+k*.6,.08,1.2,.4,.25);z.group.add(g);}
  const p={x:r.cx+.5,z:r.cy+.5};inter(z,p.x,p.z,'w1lore','Yanık Sayfa',0xe8c890,function(){if(this.used)return;this.used=true;this.hidden=true;if(this.g)this.g.visible=false;w1Lore();});w1Light(z,p.x,p.z,0xffb060,1.6,6);}},
 ziyafet:{n:'Terk Edilmiş Ziyafet',c:0x9fe8d0,dress(z,r){const M=propMats();const g=new THREE.Group();g.position.set(r.cx+.5,0,r.cy+.5);mesh(RG.box,M.wood,g,0,.75,0,Math.min(r.w-3,5),.1,1.2);for(let k=-2;k<=2;k++){mesh(RG.cyl,M.metal,g,k*.9,.88,.3,.1,.16,.1);mesh(RG.cyl,mkMat(0xc0b8a0,{nomap:1}),g,k*.9,.81,-.3,.22,.02,.22);mesh(RG.box,M.woodD||M.wood,g,k*.9,.4,chance(.5)?.95:-.95,.4,.8,.4).rotation.z=chance(.3)?1.4:0;}z.group.add(g);w1Light(z,r.cx+.5,r.cy+.5,0x9fe8d0,1.2,6);
  const p=randIn(z,r,1.2);if(p)inter(z,p.x,p.z,'w1lore','Davetiye',0x9fe8d0,function(){if(this.used)return;this.used=true;this.hidden=true;if(this.g)this.g.visible=false;w1Lore();});},
  enter(z,r){banner('Terk Edilmiş Ziyafet','Misafirler hâlâ oturuyor…');sfx('dc_ghost');after(1.2,()=>{if(Z===z)w1Pack(z,r,4,'hayalet');});}}};
function w1Light(z,x,y,c,i,r){const L={x,y:1.6,z:y,c,i,r};z.lights.push(L);if(typeof addZoneLight==='function')try{addZoneLight(L);}catch(e){}}
function w1Pack(z,r,n,kind){const A=ACTS[z.act];const out=[];for(let i=0;i<n;i++){const p=randIn(z,r,1.2)||freeSpot(z,r.cx+.5,r.cy+.5);const t=pick(A.mobs);const e=spawnEnemy(z,t,p.x,p.z,i===0&&kind!=='dalga'?2:1,{aggro:1});if(!e)continue;e.aggro=true;out.push(e);
  if(kind==='hayalet'&&e.rig)e.rig.root.traverse(m=>{if(m.material&&m.material.color&&!m.userData.own){m.material=m.material.clone();m.material.transparent=true;m.material.opacity=.55;m.material.color.multiplyScalar(.6).add(new THREE.Color(0x205040));}});
  smoke(p.x,.3,p.z,8,[.2,.2,.24],1,.6);}
 if(out.length>=3){const sh=out[out.length-1];sh.role='saman';sh.name='Şaman · '+(sh.name||sh.d.n);}return out;}
/* oda içinde mi */
const w1In=(r,x,y)=>x>=r.x&&x<r.x+r.w&&y>=r.y&&y<r.y+r.h;
function w1Gen(z){if(!realFloor(z)||z.w1)return;z.w1=1;const s=z.rooms[0];
 const cand=z.rooms.filter(r=>r!==s&&r!==z.exitRoom&&!r.circ&&r.w>=6&&r.h>=6&&!(z.mid&&w1In(r,z.mid.x,z.mid.z)));
 const by=cand.slice().sort((a,b)=>dist(a.cx,a.cy,s.cx,s.cy)-dist(b.cx,b.cy,s.cx,s.cy));
 /* doruk ~%65, nefes hemen sonra */
 if(by.length>=4&&!z.boss&&!z.mid){const ci=Math.floor(by.length*.62);const cr=by[ci],rr=by[Math.min(by.length-1,ci+1)];cr.w1k='doruk';
  if(rr!==cr){rr.w1k='nefes';for(const e of z.enemies.slice())if(!e.dead&&w1In(rr,e.x,e.z)){e.x=cr.cx+.5+R(-2,2);e.z=cr.cy+.5+R(-2,2);const fp=freeSpot(z,e.x,e.z);e.x=fp.x;e.z=fp.z;if(e.rig)e.rig.root.position.set(e.x,0,e.z);}
   brazier(z,rr.cx+.5,rr.cy+.5,0xffa040);w1Light(z,rr.cx+.5,rr.cy+.5,0xffa040,2,7);z.labels.push({x:rr.cx+.5,y:2.4,z:rr.cy+.5,t:'♨ Güvenli Köşe',sub:'dinlen: can ve mana dolar'});rr.w1fire={x:rr.cx+.5,z:rr.cy+.5};}}
 /* 1-2 kilit oda */
 const ks=shuffle(Object.keys(W1ROOM));const free=shuffle(cand.filter(r=>!r.w1k));const nk=Math.min(free.length,(z.ff||1)%5===0?3:2);
 for(let i=0;i<nk;i++){const r=free[i],k=ks[i];r.w1k=k;try{W1ROOM[k].dress(z,r);}catch(e){console.warn('w1',k,e);}z.labels.push({x:r.cx+.5,y:3,z:r.cy+.5,t:W1ROOM[k].n,sub:''});}
 /* patlayıcı fıçılar */
 for(const r of z.rooms){if(r===s||!chance(.35))continue;for(let k=0;k<RI(1,2);k++){const p=randIn(z,r,1.3);if(!p)continue;const g=propMesh('barrel',z,p.x,p.z);g.traverse(m=>{if(m.material&&m.material.color){m.material=m.material.clone();m.material.color.multiplyScalar(.7).add(new THREE.Color(0x401008));}});const c=mesh(RG.cyl,mkMat(0xff3a10,{e:0xff3010,ei:1.4,nomap:1}),g,0,.8,0,.12,.06,.12);z.brk.push({x:p.x,z:p.z,r:.4,g,kind:'barrel',boom:1});}}
}
{const _bp=breakProp;breakProp=function(b){const was=b.dead;_bp(b);if(was||!b.boom||!Z)return;const x=b.x,y=b.z;after(.12,()=>{fireBurst(x,.5,y,1.6);ringFx(x,y,0xff7020,.3,3.2,.45);flashFx(x,1,y,0xffa040,4,.25);shake(.35);sfx('boom');
 const s=uS();if(s)hitArea(x,y,3,Object.assign({},s,{call:1}),2.2,{kb:8});if(dist(P.x,P.z,x,y)<2.6)enemyHitPlayer(null,ST.maxHp*.12,'fire','aoe');for(const o of Z.brk)if(!o.dead&&o.boom&&dist(o.x,o.z,x,y)<3.2)after(.18,()=>breakProp(o));impactDecal(TEX.scorch,x,y,3,0xffffff,.8,30);});};}
{const _efw=enterFloor;enterFloor=function(f,s){const b=Z;_efw(f,s);if(Z!==b&&Z&&!guestNet())try{w1Gen(Z);}catch(e){console.warn('w1Gen',e);}};}
/* oda olayları + nefes + tuzaklar + roller + patron sahnesi */
let W1T=0;
XTICK.push(dt=>{if(!Z||!Z.w1||!P||P.dead||guestNet())return;W1T+=dt;
 const r=Z.rooms.find(q=>w1In(q,P.x,P.z));
 if(r&&r.w1k&&!r.w1e){r.w1e=1;const K=W1ROOM[r.w1k];if(K&&K.enter)K.enter(Z,r);else if(r.w1k==='doruk'){banner('Doruk','Seçkin bir sürü yolunu kesiyor');sfx('vo_boss');const L=w1Pack(Z,r,5,'doruk');L.slice(0,2).forEach(e=>{e.max*=1.6;e.hp=e.max;});}else if(r.w1k==='nefes'){banner('Güvenli Köşe','Ateşin başında soluklan');}}
 /* nefes ateşi */
 if(r&&r.w1fire&&dist(P.x,P.z,r.w1fire.x,r.w1fire.z)<3.2&&!Z.enemies.some(e=>!e.dead&&e.aggro&&dist(e.x,e.z,P.x,P.z)<9)){P.hp=Math.min(ST.maxHp,P.hp+ST.maxHp*.06*dt);P.mp=Math.min(ST.maxMp,P.mp+ST.maxMp*.08*dt);if(chance(dt*3))PA.emit(P.x,.5,P.z,R(-.3,.3),R(1,2),R(-.3,.3),R(.5,1),R(.08,.14),[1,.7,.3],-1,1,0);}
 /* tuzak koridoru: sırayla inen çivi şeritleri */
 if(r&&r.w1trap){r.w1tt=(r.w1tt||0)-dt;if(r.w1tt<=0){r.w1tt=2.1;const vert=r.w>r.h;const n=vert?Math.floor(r.w/3):Math.floor(r.h/3);const off=(r.w1ph=(r.w1ph||0)+1)%2;
  for(let i=off;i<n;i+=2){const x=vert?r.x+1.5+i*3:r.cx+.5,y=vert?r.cy+.5:r.y+1.5+i*3;for(let j=-1;j<=1;j++){const tx=vert?x:x+j*2.2,ty=vert?y+j*2.2:y;if(cellAt(Z,Math.floor(tx),Math.floor(ty))!==0)continue;tele({shape:'circle',x:tx,z:ty,r:1.25,delay:1,dmg:ST.maxHp*.14,el:'phys',own:'e',src:null,col:0xd0d8e0,onRes:()=>{sparks(tx,.3,ty,[[.9,.9,1]],6,3,.3,.08);sfx('clang');}});}}}}
 /* düşman rolleri — 0,25 sn'de bir */
 if(W1T<.25)return;const step=W1T;W1T=0;
 for(const e of Z.enemies){if(e.dead||!e.aggro||e.ally)continue;const d=dist(e.x,e.z,P.x,P.z);
  /* ağır gövde: okunabilir yer sarsıntısı */
  if(!haskOwns557(Z,e)&&!e.boss&&((e.d.sc||1)>=1.25||e.d.ai==='slammer'||e.rar>=2)&&d<4.5){e.w1s=(e.w1s==null?R(2,4):e.w1s)-step;if(e.w1s<=0&&!(e.ail&&(e.ail.frozen>0||e.ail.stunned>0))){e.w1s=R(6,8);const tx=e.x+(P.x-e.x)*.55,tz=e.z+(P.z-e.z)*.55;tele({shape:'circle',x:tx,z:tz,r:2.2,delay:.95,dmg:e.dmg*1.7,el:e.d.el||'phys',own:'e',src:e,col:0xff6a20,cancelOnDeath:1,onRes:()=>{shake(.25);smoke(tx,.2,tz,10,[.25,.2,.15],1,.8);sfx('slam');}});}}
  /* şaman: yakındakileri iyileştirir, önce onu öldür */
  if(e.role==='saman'){e.w1h=(e.w1h==null?3:e.w1h)-step;if(e.w1h<=0){e.w1h=5;ringFx(e.x,e.z,0x6aff8a,.3,6,.6);let k=0;for(const o of Z.enemies)if(!o.dead&&o!==e&&dist(o.x,o.z,e.x,e.z)<6&&o.hp<o.max){o.hp=Math.min(o.max,o.hp+o.max*.1*DAY1079.sifa(o));k++;sparks(o.x,1.4,o.z,[[.4,1,.5]],5,2,.4,.1);}if(k&&chance(.4))msg('<b style="color:#6aff8a">Şaman</b> sürüyü iyileştiriyor — önce onu indir');}}}
 /* patron sahnesi */
 for(const e of Z.enemies){if(!e.boss||e.dead||e.mid)continue;const d=dist(e.x,e.z,P.x,P.z),f=e.hp/e.max;
  if(!e.w1i&&d<15){e.w1i=1;try{cine(2);}catch(_){}hitstop(.35);shake(.6);sfx('roar');w1Title(e.name||e.d.n,ACTS[Z.act].n);}
  if(f<.5&&!e.w1p2){e.w1p2=1;banner('ARENA ÇÖKÜYOR','Tavandan taş yağıyor — hareket et');shake(.9);sfx('phase');}
  if(e.w1p2){e.w1r=(e.w1r||0)-step;if(e.w1r<=0){e.w1r=f<.25?1.8:2.8;for(let i=0;i<(f<.25?4:3);i++){const a=R(0,6.28),rr=R(0,3.5);const tx=P.x+Math.cos(a)*rr,tz=P.z+Math.sin(a)*rr;if(cellAt(Z,Math.floor(tx),Math.floor(tz))!==0)continue;after(i*.2,()=>tele({shape:'circle',x:tx,z:tz,r:1.5,delay:1.1,dmg:e.dmg*1.2,el:'phys',own:'e',src:e,col:0xffb060,onRes:()=>{smoke(tx,.2,tz,8,[.3,.27,.22],1,.7);shake(.2);}}));}}}
  if(f<.25&&!e.w1p3){e.w1p3=1;bigMsg('SON NEFES','#ff3a1a');banner('Patron çıldırdı','Işıklar sönüyor');e.dmg*=1.2;e.spd=(e.spd||1)*1.2;sfx('buff');document.body.classList.add('w1dark');ringFx(e.x,e.z,0xff2010,.5,8,.8);Z.w1dark=1;}}
});
/* sahne: patron adı ekrana kazınır */
function w1Title(n,sub){let el=document.getElementById('w1title');if(!el){el=document.createElement('div');el.id='w1title';document.body.appendChild(el);}el.innerHTML=`<div class="n">${esc(n)}</div><div class="s">${esc(sub||'')}</div>`;el.classList.remove('on');void el.offsetWidth;el.classList.add('on');}
XTICK.push(()=>{if(document.body.classList.contains('w1dark')&&!(Z&&Z.w1dark&&Z.enemies&&Z.enemies.some(e=>e.boss&&!e.dead)))document.body.classList.remove('w1dark');});
SYSL.push(['⚷','Kilit Odalar','Her katta elle tasarlanmış 2-3 özel oda: Hazine Odası, Meydan Sunağı, Tuzak Koridoru, Yanık Kütüphane, Terk Edilmiş Ziyafet. Katlar gerilim → doruk (seçkin sürü) → nefes (güvenli ateş) ritmiyle akar. Kırmızı fıçılar patlar ve zincirleme gider; ağır düşmanlar yere vurmadan önce işaret verir; şamanlar sürüyü iyileştirir. Patronlar sahneyle girer, %50\'de arena çöker, %25\'te çıldırır.',null]);
