/* ================= 621 · Düşman YZ temeli (Emre, 15 Ara: "düşman yapay zekasını 20 büyük gelişmede uçur") =================
 Üç parça, sonraki dört modülün (622–625) zemini:
  19 · Mobil YZ bütçesi: oyuncuya 14 m'den uzak, saldırıda olmayan, patron/bekçi olmayan düşmanın kararı 5 Hz'de (24 m ötesi 3 Hz)
       alınır. Ara karelerde düşman son kararın hızıyla akar (sıçrama yok). Kararı değiştiren her şey (vuruş, sersemleme) bir
       sonraki karede tam karar verir. Sarmalayıcı ilk 'enemies' olayında en dışa takılır: 622–625 dahil hepsini kapsar.
  1  · Grup Beyni: 0,2 sn'de bir oyuncunun 16 m çevresindeki uyanık düşmanlardan "manga" kurar: ön/arka/destek/kamikaze sayısı,
       ağırlık merkezi, oyuncuyu meşgul eden ön saf var mı (kıskaç için), yakın saldırı jetonu (40_dyz'deki üst sınırı yönetir,
       taban 3, zekâ bütçesi 625 2–4 arası oynatır) ve menzilli atış jetonu (aynı anda en çok 2 okçu/büyücü ateş hazırlar).
  18 · Tehdit tablosu: düşman kime saldıracağını yalnız uzaklıkla değil tehditle seçer. Vuran oyuncu ve minyonlar tehdit kazanır,
       vurulan düşmanın 8 m çevresindeki manga arkadaşları da bunun %30'unu duyar; şövalyenin kalkan becerisi 4 sn meydan okuma
       yazar. Tehdit saniyede %15 söner. Birlikte oyunda (ev sahibi) nearestPlayerFor tehdit farkını mesafeye çevirir: düşmanlar
       ekibe bölünür, en yakına yığılmaz. Tekte minyon ve tuzaklar için pickTarget aynı tabloyu kullanır.
 Kare başına: yeni nesne yok (manga dizisi yeniden kullanılır), tehdit sayıları düşmanın üstünde iki alan.
 Kapatma: SET.yz621=false (hepsi), SET.yzLod621=false (yalnız bütçe). Çevrimiçi misafirde çalışmaz (YZ ev sahibinde). */
const YZ621={T:0,w:0,tokBase:3,tok:3,rngMax:2,rngN:0,rngNx:0,rngG:0,taunt:0,frame:0,
 CFG:{near:14,far:24,hzNear:.2,hzFar:.33,radius:16,share:.3,decay:.15,taunt:4,tauntW:40},
 S:{list:[],n:0,on:0,arka:0,destek:0,kamikaze:0,cx:0,cz:0,engaged:0,engT:0,face:0},
 on(){return !(typeof SET!=='undefined'&&SET.yz621===false)&&!(typeof NET!=='undefined'&&NET.on&&!NET.host);},
 role(e){const ai=e&&e.d&&e.d.ai;if(ai==='ranged')return 'arka';if(ai==='summoner')return 'destek';if(ai==='exploder')return 'kamikaze';return e&&e.sup622?'destek':'on';},
 /* tehdit: anahtar 'P' (yerel oyuncu) ya da uzak oyuncu kimliği */
 add(e,key,v){if(!e||e.dead||!(v>0))return;const m=e.th621||(e.th621={});m[key]=(m[key]||0)+v;},
 get(e,key){return (e&&e.th621&&e.th621[key])||0;}
};
function pool621(){return (typeof Z!=='undefined'&&Z&&Z.enemies)||[];}
function dungeon621(){return typeof inDungeon==='function'?inDungeon():(typeof Z!=='undefined'&&Z&&Z.kind!=='town');}

/* ---------- 1 · Grup Beyni ---------- */
function squad621(dt){YZ621.tok=YZ621.tokBase;const S=YZ621.S,L=S.list;L.length=0;S.n=S.on=S.arka=S.destek=S.kamikaze=0;S.cx=S.cz=0;let eng=0;
 if(!dungeon621()||P.dead)return;const R2=YZ621.CFG.radius;
 for(const e of pool621()){if(e.dead||!e.aggro||e.boss||(typeof isPuppet==='function'&&isPuppet(e)))continue;
  const d=Math.hypot(e.x-P.x,e.z-P.z);if(d>R2)continue;L.push(e);S.n++;const r=YZ621.role(e);S[r]++;S.cx+=e.x;S.cz+=e.z;e.d621=d;
  /* ön saf oyuncunun önünde ve menzildeyse oyuncu "meşgul" */
  if(r==='on'&&d<2.6){const fx=Math.sin(P.face||0),fz=Math.cos(P.face||0);if(((e.x-P.x)*fx+(e.z-P.z)*fz)/(d||1)>.35)eng=1;}}
 if(S.n){S.cx/=S.n;S.cz/=S.n;}
 /* meşguliyet kısa süre hatırlanır: kıskaç birden dönüp gitmesin */
 S.engT=eng?1.2:Math.max(0,S.engT-dt);S.engaged=S.engT>0?1:0;S.face=P.face||0;
}
/* menzilli atış jetonu: önceki karede hazırlanan atış sayısı */
function rangedGate621(e){if(!YZ621.on())return true;const ai=e.d&&e.d.ai;if(ai!=='ranged'&&ai!=='summoner')return true;
 if(e.act){YZ621.rngNx++;return true;}if(e.cd>0||e.los===false||Math.hypot(P.x-e.x,P.z-e.z)>9.6)return true;
 if(YZ621.rngN+YZ621.rngG>=YZ621.rngMax){e.cd=.25+Math.random()*.35;return false;}YZ621.rngG++;return true;}
{const _ba=basicAI;basicAI=function(e,dt,d,dx,dz,slow){if(e&&e.d&&!e.boss)rangedGate621(e);return _ba.apply(this,arguments);};}

/* ---------- 18 · Tehdit tablosu ---------- */
if(typeof ON!=='undefined'){
 ON.add('hit',(e,s,dmg)=>{if(!YZ621.on()||!e||e.dead||!(dmg>0))return;const v=dmg/Math.max(1,e.max||1)*100;YZ621.add(e,'P',v);
  const sh=v*YZ621.CFG.share;for(const o of YZ621.S.list){if(o===e||o.dead)continue;if(Math.abs(o.x-e.x)<8&&Math.abs(o.z-e.z)<8)YZ621.add(o,'P',sh);}},-20,'tehdit621');
 ON.add('skill',idx=>{try{if(!YZ621.on()||!P||!P.load)return;const k=P.load[idx];if(k==='s_kalkan'){YZ621.taunt=YZ621.CFG.taunt;
   for(const o of pool621())if(!o.dead&&o.aggro&&Math.hypot(o.x-P.x,o.z-P.z)<9)YZ621.add(o,'P',YZ621.CFG.tauntW);}}catch(x){}},-20,'tehdit621s');
}
/* uzak oyuncu: ev sahibinde 'dm' (misafirin düşmana verdiği hasar) mesajı gönderenin anahtarına tehdit yazar */
if(typeof netRecv==='function'){const _nr=netRecv;netRecv=function(p,m){
 if(!(m&&m.k==='dm'&&typeof NET!=='undefined'&&NET.host&&YZ621.on()))return _nr.apply(this,arguments);
 const e=pool621().find(x=>x.nid===m.n&&!x.dead),h0=e?e.hp:0;const r=_nr.apply(this,arguments);
 try{if(e&&h0>e.hp){let key=null;for(const k in NET.remote)if(NET.remote[k].via===p){key=k;break;}
   if(key!=null){const v=(h0-e.hp)/Math.max(1,e.max||1)*100;YZ621.add(e,String(key),v);
    for(const o of YZ621.S.list)if(o!==e&&!o.dead&&Math.abs(o.x-e.x)<8&&Math.abs(o.z-e.z)<8)YZ621.add(o,String(key),v*YZ621.CFG.share);}}}catch(x){}
 return r;};}
if(typeof nearestPlayerFor==='function'){const _np=nearestPlayerFor;nearestPlayerFor=function(e){const best=_np.apply(this,arguments);
 try{if(!YZ621.on()||!e||!e.th621||typeof NET==='undefined')return best;const zk=typeof zoneKey==='function'?zoneKey():null;
  /* skor = mesafe - tehdit/10 (60 tehdit ≈ 6 m yakınlık); null = yerel oyuncu */
  let pick=null,ps=Math.hypot(P.x-e.x,P.z-e.z)+(P.dead?999:0)-YZ621.get(e,'P')/10;
  for(const k in NET.remote){const r=NET.remote[k];if(!r||(zk!=null&&r.zk!==zk)||!r.alive)continue;
   const s=Math.hypot(r.x-e.x,r.z-e.z)-YZ621.get(e,String(k))/10;if(s<ps-.5){ps=s;pick=r;}}
  return pick;}catch(x){return best;}};}
/* tek oyunculuda minyon/totem hedefi: tehdit eşitse eski kural (6 m, 1,2 m önde) */
{const _pt=pickTarget;pickTarget=function(e,d){const r=_pt.apply(this,arguments);
 try{if(!YZ621.on()||r[0]===P||!e)return r;/* minyon seçildiyse ve oyuncu meydan okuyorsa oyuncuya dön */
  if(YZ621.taunt>0&&d<9)return [P,d];}catch(x){}return r;};}

/* ---------- 19 · Mobil YZ bütçesi (en dış sarmalayıcı, ilk 'enemies' olayında takılır) ---------- */
function lodWrap621(){if(YZ621.w)return;YZ621.w=1;const _ba=basicAI;
 basicAI=function(e,dt,d,dx,dz,slow){
  if(!YZ621.on()||(typeof SET!=='undefined'&&SET.yzLod621===false)||!e||e.boss||e.guard||e.act||e.ail&&(e.ail.stunned>0||e.ail.frozen>0)||d<YZ621.CFG.near||e.hurt>0||e.lodSkip621===0){
   e.la621=0;const x0=e.x,z0=e.z,r=_ba.apply(this,arguments);if(dt>0){e.vx621=(e.x-x0)/dt;e.vz621=(e.z-z0)/dt;}e.ls621=r;return r;}
  const hz=d>YZ621.CFG.far?YZ621.CFG.hzFar:YZ621.CFG.hzNear;e.la621=(e.la621||0)+dt;
  if(e.la621>=hz||e.ls621==null){const acc=Math.min(e.la621,.4);e.la621=0;const x0=e.x,z0=e.z;const r=_ba.call(this,e,acc,d,dx,dz,slow);
   const cap=(e.spd||2)*1.6;let vx=(e.x-x0)/acc,vz=(e.z-z0)/acc;const sp=Math.hypot(vx,vz);if(sp>cap){vx*=cap/sp;vz*=cap/sp;}
   e.vx621=vx;e.vz621=vz;e.ls621=r;YZ621.frame++;return r;}
  /* ara kare: son kararın hızıyla akış (çarpışmalı) */
  if(e.vx621||e.vz621)moveEnt(e,e.vx621*dt,e.vz621*dt,e.r);return e.ls621;};}

if(typeof ON!=='undefined')ON.add('enemies',dt=>{if(!YZ621.w)lodWrap621();if(!YZ621.on())return;
 YZ621.rngN=YZ621.rngNx;YZ621.rngNx=0;YZ621.rngG=0;if(YZ621.taunt>0)YZ621.taunt=Math.max(0,YZ621.taunt-dt);
 /* tehdit sönümü (0,2 sn'de bir) ve manga */
 YZ621.T-=dt;if(YZ621.T>0)return;const st=.2-YZ621.T;YZ621.T=.2;const k=Math.max(0,1-YZ621.CFG.decay*st);
 for(const e of pool621()){const m=e.th621;if(!m)continue;for(const q in m){m[q]*=k;if(m[q]<.5)delete m[q];}}
 squad621(st);},5,'yz621');

/* yakın saldırı jetonu: 40_dyz bu sınırı okur (622/625 düzeltmelerinden sonra, her kare) */
if(typeof ON!=='undefined')ON.add('enemies',()=>{if(typeof DYZ40!=='undefined')DYZ40.max=YZ621.on()?YZ621.tok:3;},-100,'yz621j');
