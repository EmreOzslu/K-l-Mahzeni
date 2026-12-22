/* ================= Alfa 1.1 · Denge: ilk 30 seviyede yetersizlik hissi; 15. kata kadar mahzen temposu yarı; 25. kata kadar eşya düşüşü yarı;
   en zor kademenin son 5 katı mitik + doğru build ister; güvenli bölgede silah sırtta ================= */
/* 1) Dövüşmeden öldürme yok: otomatik Kül Mızrağı ve otomatik Tanrı Çağrısı Sv 30'a kadar kapalı */
{const _cs=castSpear;castSpear=function(){if(P&&P.lvl<30)return;return _cs.apply(this,arguments);};}
{const _gc=godCall;godCall=function(){if(P&&P.lvl<30)return;return _gc.apply(this,arguments);};}
/* 2) Sv 1–30: oyuncu hasarı %60'tan başlayıp Sv 30'da %100'e çıkar */
function earlyMul11(){const l=P?P.lvl||1:30;return l>=30?1:.6+.4*(l-1)/29;}
{const _dh=dealHit;dealHit=function(e,s,m,o){if(e&&!e.dummy10&&!e.pvp&&P&&P.lvl<30&&s&&!(s.cosm))m=(m==null?1:m)*earlyMul11();return _dh.call(this,e,s,m,o);};}
/* 3) 15. kata kadar tempo: düşman sayısı yarı, akış hız bonusları kapalı */
const TEMPO11=f=>f>0&&f<=15;
const firstVault11=z=>z&&z.floor===1&&!z.boss&&!z.prolog10&&realFloor(z);
const tempoMob11=e=>!(e.boss||e.lord||e.mid||(e.rar||0)>=2||e.amb10||e.dummy10||e.w4gate);
{const _sz=spawnZone;spawnZone=function(z){const r=_sz.apply(this,arguments);try{if(!z||z.kind!=='dungeon'||!TEMPO11(z.floor)||z.boss||z.prolog10||z.train||(NET.on&&!NET.host))return r;let k=0;
  const first=firstVault11(z);const base=z.enemies.slice(),extra=first?new Set():null;
  if(first){/* Mevcut yarı tempodan kalan kadrodan %30 daha az. Elitleri ve geçitleri koru. */
    const normal=base.filter(tempoMob11),survivors=Math.floor(normal.length/2);
    const cuts=Math.min(survivors,Math.round((base.length-normal.length+survivors)*.3));
    for(let j=0;j<cuts;j++)extra.add(normal[2*Math.floor((j+.5)*survivors/cuts)+1]);
  }
  for(const e of base){if(!tempoMob11(e))continue;if((k++)%2===0||(extra&&extra.has(e))){e.dead=true;e.hp=0;if(e.rig&&e.rig.root.parent)e.rig.root.parent.remove(e.rig.root);if(e.bar&&e.bar.parent)e.bar.parent.remove(e.bar);const i=z.enemies.indexOf(e);if(i>=0)z.enemies.splice(i,1);}}}catch(e){console.warn('tempo11',e);}return r;};}
/* İlk mahzende düşman canı ve taban hasarı ×0,8; ödül ve savaş zamanlaması aynı. */
{const _zm=zoneMul;zoneMul=function(z){const m=_zm.apply(this,arguments);if(firstVault11(z)){m.hp*=.8;m.dmg*=.8;}return m;};}
XTICK.push(()=>{if(Z&&Z.kind==='dungeon'&&TEMPO11(Z.floor)&&typeof FLW!=='undefined'){FLW.t=0;FLW.calm=0;}});
/* 4) 25. kata kadar düşmandan eşya düşüşü yarı (sandık, görev, etkinlik ödülleri etkilenmez) */
let KILL11=0;{const _ke=killEnemy;killEnemy=function(){KILL11++;try{return _ke.apply(this,arguments);}finally{KILL11--;}};}
{const _di=dropItem;dropItem=function(it,x,z){if(KILL11>0&&Z&&Z.kind==='dungeon'&&Z.floor>0&&Z.floor<=25&&it&&it.kind!=='waystone'&&(it.rar||0)<4&&Math.random()<.5)return;return _di.apply(this,arguments);};}
/* 5) En zor kademe (IV · İşkence) son 5 kat (246–250): düşman can ×2,6, hasar ×1,9 — mitik eşya ve doğru build gerekir */
{const _se=spawnEnemy;spawnEnemy=function(z,t,x,y,rar,o){const e=_se.apply(this,arguments);try{if(e&&z&&z.kind==='dungeon'&&P&&P.tier>=TIERS.length-1&&z.floor>=MAXFLOOR-4&&!e.pvp&&!e.dummy10){e.max*=2.6;e.hp=e.max;e.dmg=(e.dmg||0)*1.9;e.end11=1;}}catch(x){}return e;};}
{const _ef=enterFloor;enterFloor=function(f){const r=_ef.apply(this,arguments);try{if(Z&&Z.floor>=MAXFLOOR-4&&P.tier>=TIERS.length-1)after(1.2,()=>{banner('SON BEŞ KAT','Düşmanlar ×2,6 can · ×1,9 hasar — mitik eşya ve doğru build olmadan geçilmez');try{sfx('roar');}catch(e){}});}catch(e){}return r;};}
/* 6) Güvenli bölgede (kale) silah sırtta; mahzende ele döner */
/* silahın kendi ekseni +z (kabzadan uca). Sırtta: kabza sağ omuz üstünde, uç sol kalçaya doğru aşağı, gövdenin arkasında (göğüs-yerel z<0) */
const WB11={p:new THREE.Vector3(.12,.42,-.26),q:new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,0,1),-.55).multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1,0,0),Math.PI/2))};
const WQ11=new THREE.Quaternion();
function wBack11(r,W,on,side){if(!W)return;const u=W.userData;if(on){if(!u.home11)u.home11=W.parent;if(W.parent!==r.chest){r.chest.add(W);}W.position.set(side?-WB11.p.x:WB11.p.x,WB11.p.y,WB11.p.z-(side?.05:0));W.quaternion.copy(WB11.q);if(side)W.quaternion.premultiply(WQ11.set(0,0,Math.sin(.55),Math.cos(.55)));}
 else if(u.home11&&W.parent===r.chest){u.home11.add(W);W.position.set(0,0,0);W.rotation.set(u.rx10||0,0,0);}}
{const _ar=animRig;animRig=function(r,dt,s){_ar.apply(this,arguments);try{if(!r||!r.weapon||!r.chest||!r.knee10)return;const safe=typeof MODE!=='undefined'&&MODE==='play'&&Z&&Z.kind==='town';wBack11(r,r.weapon,safe,0);if(r.weaponL10)wBack11(r,r.weaponL10,safe,-1);}catch(e){}};}
