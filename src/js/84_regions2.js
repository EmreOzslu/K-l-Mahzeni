/* ================= ALFA 0.9.9 · Diyarlar (çalışma zamanı): çatılar, patron yolu, kısım geçişleri, Ruh Yoldaşı ödülü ================= */
/* köy ve şehir çatıları */
{const _bt=buildTiles;buildTiles=function(z){_bt.apply(this,arguments);try{const L=z.roof9;if(!L||!L.length)return;const geo=new THREE.ConeGeometry(.71,1,4);geo.rotateY(Math.PI/4);
 const im=new THREE.InstancedMesh(geo,mkMat(0xffffff,{r:.95}),L.length),m=new THREE.Matrix4(),q=new THREE.Quaternion(),p=new THREE.Vector3(),s=new THREE.Vector3(),c=new THREE.Color();
 L.forEach((o,k)=>{p.set(o.x+o.w/2,2.75+.75,o.y+o.h/2);s.set(o.w+.7,1.5,o.h+.7);m.compose(p,q,s);im.setMatrixAt(k,m);c.setHex(o.c||0x5a2a1a);im.setColorAt(k,c);});z.group.add(im);}catch(e){console.warn('roof9',e);}};}
/* devasa patron katı: arenaya giden yolda düşman sürüleri */
{const _sz=spawnZone;spawnZone=function(z){const r=_sz.apply(this,arguments);try{if(!z||!z.boss||!z.big9||z.kind!=='dungeon')return r;const A=ACTS[z.act];
 z.rooms.forEach((rm,i)=>{if(i===0||rm===z.exitRoom||z.enemies.length>(LOW?90:130))return;const n=RI(4,7)+Math.floor(Math.min(z.alvl,30)/10);const mt=pick(A.mobs);
  for(let k=0;k<n;k++){const p=randIn(z,rm);if(p)spawnEnemy(z,chance(.65)?mt:pick(A.mobs),p.x,p.z,chance(.12)?1:0,{});}});
 for(let i=0;i<3;i++){const rm=pick(z.rooms.slice(1,-1));const p=rm&&randIn(z,rm);if(p)spawnEnemy(z,pick(A.mobs),p.x,p.z,2);}}catch(e){console.warn('boss9 spawn',e);}return r;};}
/* kat açılış duyurusu */
{const _ef=enterFloor;enterFloor=function(f){const b=Z;const r=_ef.apply(this,arguments);try{if(Z!==b&&Z&&Z.kind==='dungeon'&&Z.reg9){const I=Z.reg9,ff=Z.floor||f,k=(ff-1)%5+1;const nm=Z.layout9&&!I.T.lg?GEN9N[Z.layout9]||I.T.n:I.T.n;
   const t=Z.boss?`Devasa patron mahzeni · ${Z.big9} kısım`:I.last?`DEVASA KAT · ${Z.big9} kısım: ${(Z.sec9||[]).map(s=>s.n).join(' → ')}`:`${I.T.n} · diyar katı ${k}/5`;
   after(2.4,()=>{if(Z.floor!==ff)return;if(k===1||I.last||Z.boss)banner(k===1?'Yeni diyar: '+I.T.n:I.T.n,t);else msg(`<b style="color:#c8b090">${t}</b>`);});Z.sec9i=-1;}}catch(e){}return r;};}
XTICK.push(dt=>{if(!Z||!Z.sec9||!P||Z.kind!=='dungeon')return;Z.sec9t=(Z.sec9t||0)-dt;if(Z.sec9t>0)return;Z.sec9t=.5;const s=Z.sec9.find(o=>P.z>=o.y0&&P.z<o.y1);if(!s||s.i===Z.sec9i)return;const first=Z.sec9i==null||Z.sec9i<0;Z.sec9i=s.i;if(first)return;
 banner('Kısım '+(s.i+1)+' / '+Z.sec9.length,s.n);sfx('bell');});
/* Ruh Yoldaşı: 1. bölüm 25. katın ödülü */
PERSIST.push('petUnl');
function petUnlock9(){if(P.petUnl)return;P.petUnl=1;P.pet=true;banner('Ödül: Ruh Yoldaşı','Arkanda süzülür ve yakındaki düşmanlara şimşek atar');sfx('lvl');save();}
XTICK.push(()=>{if(!P||P.petUnl)return;if((P.maxFloor||0)>=26||(Z&&Z.kind==='dungeon'&&Z.floor>=26))petUnlock9();});
{const _kE=killEnemy;killEnemy=function(e){const w=e&&e.dead;const r=_kE.apply(this,arguments);try{if(e&&!w&&e.guard&&Z&&Z.kind==='dungeon'&&Z.floor===25)after(.8,petUnlock9);}catch(x){}return r;};}
