/* ================= ALFA 1.0 · Faz 5: Akıcılık, adil ölüm, boss, ses miksajı, geçiş kemerleri ================= */
/* --- 140 ms girdi tamponu: animasyonun/beklemenin son anında basılan takla/beceri kaybolmaz; takla her zaman önceliklidir --- */
const INB10={roll:0,sk:-1,skT:0};
{const _dr=doRoll;doRoll=function(){if(!P.dead&&P.rollCd>0&&P.rollCd<=.14){INB10.roll=performance.now();INB10.sk=-1;return;}return _dr.apply(this,arguments);};}
{const _us=useSkill;useSkill=function(i){const r=_us.apply(this,arguments);if(r===false&&!P.dead&&P.busy>0&&P.busy<=.14&&i!=null&&!(typeof oneHandOn10==='function'&&oneHandOn10())){INB10.sk=i;INB10.skT=performance.now();}return r;};}
XTICK.push(()=>{const now=performance.now();if(INB10.roll){if(now-INB10.roll>180)INB10.roll=0;else if(P.rollCd<=0){INB10.roll=0;doRoll();return;}}
 if(INB10.sk>=0){if(now-INB10.skT>180)INB10.sk=-1;else if(P.busy<=0){const i=INB10.sk;INB10.sk=-1;useSkill(i);}}});
/* --- akış temposu: art arda kesişte +%12 hız (3,5 sn), boş koridorda 3 sn sonra +%18 --- */
const FLW10={kill:0,last:0,calm:0};
{const _ke=killEnemy;killEnemy=function(e){const w=e&&!e.dead;const r=_ke.apply(this,arguments);if(w&&inDungeon()){FLW10.kill=3.5;FLW10.last=performance.now();}return r;};}
XTICK.push(dt=>{if(!Z||!P)return;FLW10.kill=Math.max(0,FLW10.kill-dt);FLW10.ct=(FLW10.ct||0)-dt;if(FLW10.ct>0)return;FLW10.ct=.5;let near=false;if(inDungeon())for(const e of Z.enemies){if(!e.dead&&Math.abs(e.x-P.x)<14&&Math.abs(e.z-P.z)<14){near=true;break;}}FLW10.calm=near?0:FLW10.calm+.5;
 const b=FLW10.kill>0?12:(FLW10.calm>=3&&inDungeon()?18:0);if(b!==FLW10.b){FLW10.b=b;calcStats();}});
XSTAT.push(add=>{if(FLW10.b)add('move',FLW10.b);});
/* --- adil zafer: patron/lord ölünce sahnedeki düşman mermileri ve zemin tehlikeleri temizlenir --- */
/* tehlikenin kendisi öldürdüyse (alevde yanan patron) liste o döngünün içinden boşaltılmaz, süresi bitirilir: yoksa döngü o karede hata verip kalanları atlıyordu */
{const _uh=updateHaz;updateHaz=function(){FLW10.haz=1;try{return _uh.apply(this,arguments);}finally{FLW10.haz=0;}};}
{const _ke=killEnemy;killEnemy=function(e){const big=e&&!e.dead&&(e.boss||e.lord);const r=_ke.apply(this,arguments);if(big){try{for(let i=PROJ.length-1;i>=0;i--)if(PROJ[i].own!=='p')killProj(i);if(Z&&Z.hazards){if(typeof FLW10!=='undefined'&&FLW10.haz)for(const h of Z.hazards){h.t=0;h.tick=9;}else Z.hazards.length=0;}if(typeof TELE!=='undefined'&&Array.isArray(TELE))TELE.length=0;P.ifr=Math.max(P.ifr||0,1);}catch(x){}}return r;};}
/* --- patron arenasında kamera %12 geniş --- */
{const _uc=updateCamera;updateCamera=function(dt,snap){const r=_uc.apply(this,arguments);try{if(Z&&Z.boss&&Z.arena&&MODE==='play'&&dist(P.x,P.z,Z.arena.x,Z.arena.z)<Z.arena.r+2){const k=.12;const tx=cam.x,tz=cam.z;camera.position.x=tx+(camera.position.x-tx)*(1+k);camera.position.y*=1+k;camera.position.z=tz+(camera.position.z-tz)*(1+k);}}catch(e){}return r;};}
/* --- ses: tür başına en fazla 3 eşzamanlı kanal; kritik/nadir anlarda müziği 250 ms bastır --- */
const VC10={};{const _ps=playS;playS=function(k,v,rate){const now=performance.now();const L=VC10[k]||(VC10[k]=[]);while(L.length&&now-L[0]>260)L.shift();if(L.length>=3)return true;L.push(now);return _ps.apply(this,arguments);};}
{const _sf=sfx;sfx=function(k){try{if(/^(crit|unique|mythdrop|myth|drop3|phase|roar|boss)$/.test(k)&&AU.ctx&&typeof DMG!=='undefined'&&DMG&&DMG.gain){const g=DMG.gain,t=AU.ctx.currentTime,v=g.value;if(v>.05){g.cancelScheduledValues(t);g.setValueAtTime(v,t);g.linearRampToValueAtTime(v*.55,t+.04);g.linearRampToValueAtTime(v,t+.3);}}}catch(e){}return _sf.apply(this,arguments);};}
/* --- ölüm kaydı: panoya kopyala --- */
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-dlc10]');if(!b)return;const t=$('#deadO .dlog');if(!t)return;const txt=`Ashbelow ${typeof KMLBL!=='undefined'?KMLBL:KMVER} · ${P.name} Sv${P.lvl} · kat ${Z&&Z.floor||'-'}\n`+t.innerText;try{navigator.clipboard.writeText(txt).then(()=>msg('Ölüm kaydı panoya kopyalandı'),()=>{});}catch(x){}});
setInterval(()=>{const d=$('#deadO .dlog');if(d&&!d.querySelector('[data-dlc10]')){const b=document.createElement('button');b.className='btn sm';b.dataset.dlc10='1';b.textContent='Panoya kopyala';d.appendChild(b);}},700);
/* --- devasa kat kısım geçişleri: taş kemer --- */
{const _bt=buildTiles;buildTiles=function(z){_bt.apply(this,arguments);try{if(!z||!z.gates9||!z.gates9.length)return;const st=mkMat(0x5a5048,{r:.9});const pg=new THREE.BoxGeometry(1,1,1);
 for(const g of z.gates9){const grp=new THREE.Group();grp.position.set(g.x+.5,0,g.y+.5);const h=2.6,w=g.w||4;
  const top=new THREE.Mesh(pg,st);top.scale.set(w+1.1,.55,.85);top.position.set(0,h+.25,0);grp.add(top);const key=new THREE.Mesh(pg,mkMat(0x8a6a3a,{m:.6,r:.5}));key.scale.set(.5,.6,.9);key.position.set(0,h+.35,0);grp.add(key);
  if(typeof addLight==='function'&&z.lights)z.lights.push({x:g.x+.5,y:2.4,z:g.y+.5,c:0xff9a50,i:1.2,r:7,fl:1});z.group.add(grp);}}catch(e){console.warn('gate10',e);}};}
