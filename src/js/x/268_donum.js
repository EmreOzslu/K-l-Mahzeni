/* DONUM268 · V8-09 · 250 katın ritmi: her diyarda (5 kat) bir dönüm katı ve bir güvenli oda
 Önce: diyarın 1-4. katları birbirinin aynısıydı (rastgele oda + paket); ritmi yalnız 5. devasa kat, 25. kat muhafızı ve 50. kat patronu veriyordu.
 Şimdi: her diyarda kat numarasından (rastgelelik değil) seçilen
  · 1 dönüm katı (diyarın 2-4. katı): en büyük odada "Diyar Bekçisi" (seçkin, ×4 can) + 2 muhafız; düşünce sandık bırakır. Mini patron ritmi: her 5 katta bir.
  · 1 güvenli oda (dönüm katı dışındaki 1-4. katlardan biri): düşmansız oda + ateş; yakında düşman yokken can/mana hızla dolar.
 37_wave1'in kat içi ritmi (doruk → nefes/Güvenli Köşe) zaten vardı ama yalnız ev sahibinde ve seed'siz; güvenli oda katında o köşe kaldırılır, tek oda kalır.
 Deterministik: kat planı h268(diyar) ile, oda seçimi oda listesinden (genDungeon zaten seed'li) → online herkes aynı odayı görür.
 Düşman temizleme/doğurma yalnız ev sahibi/tek oyuncu (misafir düşmanı ev sahibinden alır). Kapatma: SET.donum268=false. */
const DNM268={safe:null,t:0,in:0,near:0};
function on268(){return typeof SET!=='undefined'&&SET.donum268!==false;}
function h268(a,b){let x=(Math.imul(a+1,2654435761)^Math.imul(b+7,40503))>>>0;x^=x>>>15;x=Math.imul(x,2246822519)>>>0;x^=x>>>13;return x>>>0;}
/* f: mutlak kat (1..MAXFLOOR) → {d: diyar, k: diyar içi kat 1..5, donum: bu kat dönüm katı mı, safe: güvenli oda var mı, tk, sk} */
function plan268(f){const d=Math.floor((f-1)/5),k=(f-1)%5+1,tk=2+h268(d,1)%3;
 const L=[1,2,3,4].filter(x=>x!==tk&&!(d===0&&x===1)),sk=L[h268(d,2)%L.length];return {d,k,tk,sk,donum:k===tk,safe:k===sk};}
function room268(z,ex){const R0=z.rooms||[];return R0.filter((r,i)=>i>0&&r!==z.exitRoom&&r!==ex&&r.w>=6&&r.h>=6);}
function inRoom268(r,x,y,m){return x>=r.x-m&&x<=r.x+r.w+m&&y>=r.y-m&&y<=r.y+r.h+m;}
function cut268(z,e){e.dead=true;e.hp=0;if(e.rig&&e.rig.root.parent)e.rig.root.parent.remove(e.rig.root);if(e.bar&&e.bar.parent)e.bar.parent.remove(e.bar);const i=z.enemies.indexOf(e);if(i>=0)z.enemies.splice(i,1);}
function lbl268(z,f){z.labels=z.labels.filter(l=>{if(!f(l))return true;if(l.el){l.el.remove();l.el=null;}return false;});}
function fire268(z,x,y){const M=propMats(),g=new THREE.Group();g.position.set(x,0,y);
 for(let i=0;i<6;i++){const l=mesh(RG.cyl,M.woodD,g,0,.12,0,.08,1,.08);l.rotation.set(Math.PI/2,i*1.05,0);}
 for(let i=0;i<10;i++){const a=i/10*6.28;mesh(RG.sph,M.stoneD,g,Math.cos(a)*.8,.06,Math.sin(a)*.8,.18,.12,.18);}
 z.group.add(g);z.lights.push({x,y:1.2,z:y,c:0xff8a30,i:2.6,r:10,fl:1});z.emit.push({x,y:.3,z:y,k:'fire',a:0});}
function safe268(z){const C=room268(z);if(!C.length)return null;const r=C[h268(z.floor,3)%C.length];
 let x=r.cx+.5,y=r.cy+.5;if(cellAt(z,Math.floor(x),Math.floor(y))!==0){const p=freeSpot(z,x,y);if(!p)return null;x=p.x;y=p.z;}
 if(r.w1k!=='nefes')fire268(z,x,y);z.labels.push({x,y:2.4,z:y,t:T16('☗ Güvenli Oda','☗ Safe Room'),sub:T16('ateşin başında yaralar kapanır','wounds close by the fire')});
 let n=0;if(!guestNet()){for(const e of z.enemies.slice())if(!e.dead&&!e.boss&&inRoom268(r,e.x,e.z,1.5)){cut268(z,e);n++;}
  /* 37_wave1 aynı katta seed'siz bir "Güvenli Köşe" (nefes) kurmuş olabilir: tek güvenli oda kalsın; seçilen oda doruk/kilit odasıysa o olay iptal */
  for(const q of z.rooms){if(q.w1k==='nefes'&&q!==r){q.w1k=null;q.w1fire=null;lbl268(z,l=>l.t==='♨ Güvenli Köşe'&&Math.abs(l.x-(q.cx+.5))<.1&&Math.abs(l.z-(q.cy+.5))<.1);}}
  if(r.w1k){lbl268(z,l=>Math.abs(l.x-(r.cx+.5))<.1&&Math.abs(l.z-(r.cy+.5))<.1&&!/Güvenli Oda|Safe Room/.test(l.t));r.w1k=null;r.w1fire=null;r.w1e=1;}}
 z.safe268={r,x,y,n};return z.safe268;}
function donum268(z){const S=z.safe268&&z.safe268.r,C=room268(z,S);if(!C.length)return null;
 let r=C[0];for(const c of C)if(c.w*c.h>r.w*r.h)r=c;let x=r.cx+.5,y=r.cy+.5;
 if(cellAt(z,Math.floor(x),Math.floor(y))!==0){const p=freeSpot(z,x,y);if(!p)return null;x=p.x;y=p.z;}
 z.labels.push({x,y:3.4,z:y,t:T16('⚔ Dönüm Katı','⚔ Turning Floor'),sub:T16('Diyar Bekçisi bekliyor · sandık','Realm Warden waits · chest')});
 z.donum268={r,x,y};if(guestNet())return z.donum268;
 let mobs=ACTS[z.act].mobs.filter(k=>ENEMY[k]&&!/kulsutu/.test(k));if(typeof role266==='function'){const on=mobs.filter(k=>role266(k)==='on');if(on.length)mobs=on;}const key=mobs[h268(z.floor,4)%mobs.length];
 const b=spawnEnemy(z,key,x,y,2,{});if(!b)return z.donum268;b.max*=4;b.hp=b.max;b.dmg*=1.3;b.bekci268=1;b.name=(b.d&&b.d.n||key)+T16(' · Diyar Bekçisi',' · Realm Warden');b.champ=b.name;
 for(let i=0;i<2;i++){const p=freeSpot(z,x+(i?1.8:-1.8),y+1.2);if(p)spawnEnemy(z,key,p.x,p.z,1,{});}
 z.donum268.e=b;return z.donum268;}
ON.add('floor',n=>{const z=Z;if(!on268()||!z||z.floor!==n||z.ff==null||!realFloor(z)||z.boss||z.p268)return;z.p268=1;const p=plan268(n);
 try{if(p.safe)safe268(z);if(p.donum)donum268(z);}catch(e){console.warn('donum268',e);}
 if(p.k===1)msg(T16(`<b style="color:#d4ba8a">Diyar ${p.d+1}</b> · dönüm katı ${p.tk}/5 · güvenli oda ${p.sk}/5`,`<b style="color:#d4ba8a">Realm ${p.d+1}</b> · turning floor ${p.tk}/5 · safe room ${p.sk}/5`));
 if(p.donum&&z.donum268)after(1.2,()=>{if(Z===z)banner(T16('Dönüm Katı','Turning Floor'),T16('Diyar Bekçisi bu katta · düşünce sandık bırakır','The Realm Warden is here · drops a chest'));});
 if(p.safe&&z.safe268)msg(T16('Bu katta bir <b>güvenli oda</b> var: ateşin başında dinlen','There is a <b>safe room</b> on this floor: rest by the fire'));},0,'donum268');
ON.add('kill',e=>{if(!e||!e.bekci268||guestNet()||!Z)return;e.bekci268=0;try{addChest(Z,e.x,e.z,false);}catch(er){}
 banner(T16('Diyar Bekçisi düştü','Realm Warden falls'),T16('sandık açıldı','a chest appears'));sfx('shrine');},0,'donum268');
XTICK.push(dt=>{const s=Z&&Z.safe268;if(!s||P.dead||MODE!=='play')return;
 DNM268.t-=dt;if(DNM268.t<=0){DNM268.t=.5;DNM268.in=inRoom268(s.r,P.x,P.z,0)?1:0;DNM268.near=0;
  if(DNM268.in)for(const e of Z.enemies)if(!e.dead&&Math.abs(e.x-P.x)<7&&Math.abs(e.z-P.z)<7){DNM268.near=1;break;}
  if(DNM268.in&&!s.seen){s.seen=1;banner(T16('Güvenli Oda','Safe Room'),T16('Yakında düşman yokken can ve mana hızla dolar','Health and mana refill fast while no enemy is near'));}}
 if(DNM268.in&&!DNM268.near){P.hp=Math.min(ST.maxHp,P.hp+ST.maxHp*.08*dt);P.mp=Math.min(ST.maxMp,P.mp+ST.maxMp*.08*dt);}});
