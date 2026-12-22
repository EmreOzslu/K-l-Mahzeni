/* ================= BÖLÜM ORTASI MUHAFIZI (25. kat) + 25 sonrası zorluk rampası ================= */
PERSIST.push('midDone');
function realFloor(z){return z&&z.kind==='dungeon'&&!z.world&&!z.kuyu&&!z.sea&&!z.heart&&!z.pvp&&!z.train&&!z.rift&&z.atlasN==null;}
/* 25. kattan sonra her kat +%10 (50'de 3.5 kat) */
{const _zm2=zoneMul;zoneMul=function(z){const m=_zm2(z);/* denge-15 · 14: yalnız patron katı; sıradan katlarda 99zzz_bal12 bunu zaten siliyordu */if(realFloor(z)&&z.boss&&z.ff>25&&m&&typeof m==='object'){const k=1+.1*(z.ff-25);m.hp*=k;m.dmg*=k;}return m;};}
/* final patron %50 güçlü */
{const _se3=spawnEnemy;spawnEnemy=function(z,t,x,y,rar,o){const e=_se3(z,t,x,y,rar,o);if(e&&o&&o.boss&&realFloor(z)&&z.ff===50&&!e.mid){e.max*=1.5;e.hp=e.max;e.dmg*=1.5;}return e;};}
/* 25. kat: özel arena + patronun ilk fazı (%50 güçsüz) */
function midArena(){const z=Z;const rm=z.rooms[z.rooms.length-1]||z.rooms[0];const p=randIn(z,rm,2)||z.start;const M=propMats();
 const ar=new THREE.Group();ar.position.set(p.x,0,p.z);const rn=new THREE.Mesh(FXG.plane,M.rune.clone());rn.material.color.setHex(0xff2a1a);rn.material.opacity=.55;rn.rotation.x=-Math.PI/2;rn.position.y=.04;rn.scale.setScalar(9);ar.add(rn);z.anim.push({t:'rot',o:rn});
 for(let i=0;i<8;i++){const a=i/8*6.283,r=6.2;const cx=Math.cos(a)*r,cz=Math.sin(a)*r;if(cellAt(z,Math.floor(p.x+cx),Math.floor(p.z+cz))!==0)continue;mesh(new THREE.CylinderGeometry(.25,.35,2.6,6),M.stoneD,ar,cx,1.3,cz);const f=mesh(RG.cone,new THREE.MeshBasicMaterial({color:0xff3a1a}),ar,cx,2.85,cz,.14,.35,.14);z.anim.push({t:'flame',o:f,p:i});z.lights.push({x:p.x+cx,y:2.8,z:p.z+cz,c:0xff3a1a,i:1,r:4});}
 z.group.add(ar);z.mid={x:p.x,z:p.z,dead:false,started:false};z.labels.push({x:p.x,y:3.4,z:p.z,t:'☠ Bölüm Muhafızı',sub:ACTS[z.act].n+' · ilk faz'});}
{const _efm=enterFloor;enterFloor=function(f,s){const b=Z;_efm(f,s);if(Z===b||!realFloor(Z)||guestNet())return;if(Z.ff===25){midArena();after(2,()=>{banner('Bölüm Ortası','Bu bölümün patronu ilk fazıyla bekliyor — kırmızı arena');sfx('vo_boss');});}};}
XTICK.push(dt=>{const M2=Z&&Z.mid;if(!M2||M2.dead||guestNet())return;
 if(!M2.started&&Math.hypot(P.x-M2.x,P.z-M2.z)<9){M2.started=true;const bk=ACTS[Z.act].boss;const b=spawnEnemy(Z,bk,M2.x,M2.z,3,{boss:1,aggro:1,mid:1});if(!b)return;b.mid=1;b.ph2=1;b.ph3=1;b.max*=.5;b.hp=b.max;b.dmg*=.5;b.aggro=true;b.name=(b.name||b.d.n)+' · Gölge';b.champ=b.name;M2.e=b;
  cine&&cine(1.4);hitstop(.3);shake(.8);sfx('roar');sfx('bgrowl');vRune(M2.x,M2.z,'magic_02',0xff2a1a,10,2,2);banner(b.name,'İLK FAZ · Bölüm sonunda tam gücüyle döner');say(b.d.n||'Patron',[pick(['Daha bitmedi. Sadece tadına baktın.','Seni ölçüyorum, böcek.','Yarısıyla bile yeterim sana.'])],'#ff5a3a');}
 const b=M2.e;if(!b||b.dead)return;
 b.mcl=(b.mcl==null?10:b.mcl)-dt;if(b.mcl<=0&&b.aggro){b.mcl=R(12,15);const fp=freeSpot(Z,b.x+R(-3,3),b.z+R(-3,3));const c=spawnEnemy(Z,pick(ACTS[Z.act].mobs),fp.x,fp.z,2,{aggro:1});if(c){c.max*=2.5;c.hp=c.max;c.name='Gölge Klonu';c.aggro=true;if(c.rig)c.rig.root.traverse(m=>{if(m.material&&m.material.color){m.material=m.material.clone();m.material.color.setHex(0x1a0a0a);}});}smoke(fp.x,.4,fp.z,8,[.3,0,0]);banner('Gölge Klonu','Muhafız yardım çağırdı');}
 b.mrg=(b.mrg==null?6:b.mrg)-dt;if(b.mrg<=0&&b.aggro){b.mrg=R(7,9);const n=3;for(let i=0;i<n;i++){const a=R(0,6.28),d=R(1,4);after(i*.3,()=>tele({shape:'circle',x:P.x+Math.cos(a)*d*.4,z:P.z+Math.sin(a)*d*.4,r:2,delay:1,dmg:b.dmg*1.4,el:b.d.el||'fire',own:'e',src:b,col:0xff2a1a,onRes:()=>{sfx('boom');shake(.15);}}));}}
 if(Math.hypot(P.x-M2.x,P.z-M2.z)>14&&b.aggro&&chance(dt*.5)){const dx=M2.x-P.x,dz=M2.z-P.z,d=Math.hypot(dx,dz);moveEnt(P,dx/d*.4,dz/d*.4,.35);msg('Arenanın zinciri seni geri çekiyor');}});
{const _km=killEnemy;killEnemy=function(e,s,i){const w=e&&e.dead;_km(e,s,i);if(!e||w||!e.mid||!Z.mid)return;Z.mid.dead=true;X3();P.midDone=P.midDone||{};const key=Z.act+':'+P.tier;const first=!P.midDone[key];P.midDone[key]=1;
 hitstop(.4);shake(1);bigMsg('MUHAFIZ DÜŞTÜ','#ff8a3a');banner('Bölüm Muhafızı yenildi',first?'İlk zafer ödülü: zırh':'Ganimet');sfx('vo_win');for(let k=0;k<2;k++)after(.3*k,()=>dropItem(makeGear(Z.alvl+2,3),e.x+R(-1,1),e.z+R(-1,1)));dropGold(Math.round(R(200,320)*(1+Z.alvl*.6)),e.x,e.z);
 // Preserve the first-clear reward even if a town warp clears transient timers.
 if(first){const r=Math.random();let it;if(r<.02)it=makeDivine(Z.alvl+3,'armor');else if(r<.22)it=makeMythic(Z.alvl+3,'armor');else{it=makeGear(Z.alvl+4,chance(.5)?4:3,'armor');if(it.rar===4&&it.slot!=='armor')it=makeGear(Z.alvl+4,3,'armor');it.q=20;}CAD418.fixed(it,e.x,e.z+1,true);}save();};}
{const _dm2=descend;descend=function(){if(Z&&Z.mid&&!Z.mid.dead){msg('<b style="color:#ff5a3a">Önce Bölüm Muhafızını yen</b>');sfx('ui_err');return;}_dm2();};}
/* görünür bilgi */
{const _xh3=xhud;xhud=function(dt){_xh3(dt);const el=$('#xhud');if(!el||!inDungeon()||!realFloor(Z))return;const k=Z.boss?(Z.ff>25?1+.1*(Z.ff-25):1):(typeof newDepth12==='function'&&Z.floor>0?newDepth12(Z.floor)/Math.pow(1.6,floorAct(Z.floor)):1);const t=(Z.mid&&!Z.mid.dead?'☠ Muhafız bekliyor':'')+(k>1.05?' ⇧ Derinlik ×'+k.toFixed(1):'');/* denge-15 · 14: ekranda gerçek derinlik */const ex=el.querySelector('.xmid');if(!t){if(ex)ex.remove();return;}if(!ex)el.insertAdjacentHTML('beforeend',`<span class="xc x2 xmid" style="color:#ff8a6a">${t}</span>`);else if(ex.textContent!==t)ex.textContent=t;};}
SYSL.push(['☠','Bölüm Muhafızı','Her bölümün 25. katında, patronun %50 güçsüz ilk fazı. İlk zaferde zırh: %20 mitik, %2 ilahi. 25. kattan sonra her kat +%10 zorluk; final patron %50 güçlü.',null]);
window.__mid={enter:f=>enterFloor(f),get Z(){return Z}};
