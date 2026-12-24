/* 1077 · Seçkin düellosu (Emre, 24 Ara: "savaşlar yeterince zorlayıcı ve epik değil; animasyon ve davranış olarak epikleştir").
   Seçkin düşman artık kalabalığın büyük canlısı değil, okuyup yenmen gereken bir dövüşçü. 9–12 sn'de bir kükrer, yanındakiler bir an geri çekilir
   ve bedenine uygun üç adımlı imza saldırısını yapar. Her adım yerde uyarıyla gelir ve ayrı cevap ister:
     savaşçı  sağdan savuruş → soldan savuruş → tepeden iniş (yana, yana, geri)
     canavar  iki av sıçrayışı → dümdüz dalış (sürekli yer değiştir, sonunda yana)
     iri      yelpaze yarık → uzak halka → yakın çakış (çizgi arası, dibine gir, dışarı kaç)
     büyücü   ardından gelen üç çukur → çevreni saran halka → nişanlı hat (yürü, dur, yana)
   Üçünü atlatırsan 1,8 sn açıkta kalır: hasarın %20 artar, vurmaz. Dizi sürerken sersemletir ya da dondurursan dizi kırılır, 3,5 sn açıkta kalır.
   Aynı anda tek seçkin düello yapar. 1. katta yok. Patron, bekçi, lord, yandaş ve ortak oyunda misafir dışarıda.
   Savaş sertliği (Ayarlar · Oynanış): Rahat = eski tempo, imza yok · Dengeli = 3. kattan sonra aynı anda iki düşman fazla vurabilir, saldırı arası %15 kısa, takip %15 hızlı · Amansız = dört fazla, %35 kısa, takip %30 hızlı, imza sık ve %30 daha sert, kimse geri çekilmez.
   Yeni ağ, ışık, doku yok; yerdeki uyarı, ses ve poz var olanlar. Kare başına düşman başına birkaç sayı. Ayar: SET.sert1077 (0,1,2). Kapatma: ?c1077=0 */
const DUELLO1077=(()=>{
 const off=/[?&]c1077=0\b/.test(location.search),T=(a,b)=>T16(a,b),S={e:null,q:null,i:0,z:null,n:0,kir:0,bit:0,isa:[],t:0},HIZ=[1,1.15,1.3];
 const sert=()=>off?0:SET.sert1077==null?1:clamp(SET.sert1077|0,0,2);
 const kat=()=>Z&&(Z.ff||Z.floor)||1;
 const oldu=e=>!e||e.dead||e.gone||!Z||Z.enemies.indexOf(e)<0;
 const uygun=e=>e.rar>=2&&e.aggro&&!e.dead&&!e.boss&&!e.mid&&!e.lord&&!e.ally&&!e.summon&&!e.mapBoss&&!(e.rise)&&e.rig&&e.rig.root.visible&&e.d&&e.d.ai!=='exploder'&&!isPuppet(e);
 function tur(e){const a=e.d.ai;if(a==='ranged'||a==='summoner')return'buyucu';if(e.rig.kind==='beast'||a==='leaper'||a==='charger')return'canavar';if(a==='slammer'||e.d.rig==='golem')return'iri';return'savasci';}
 const poz=(e,a)=>e.rig.kind==='beast'?(a==='cast'?'claw':'bite'):a;
 const renk=e=>({fire:0xff5020,cold:0x50a0ff,light:0xc060ff})[e.d.el]||0xff3020;
 function isaret(e,o){o.own='e';o.src=e;o.cancelOnDeath=true;o.col=o.col||renk(e);if(!o.el)o.el=e.d.el||'phys';o.dmg*=e.dmg*(sert()===2?2.2:1.7);/* kaçılabilen darbe ağır olur; yoksa imza, seçkinin düz dövüşünden az acıtıyordu */S.isa.push(tele(o));}
 function sil(){for(const o of S.isa){const i=Z.tele.indexOf(o);if(i<0)continue;Z.tele.splice(i,1);if(o.g){Z.group.remove(o.g);o.g.traverse(m=>{if(m.material)m.material.dispose();if(m.userData.own&&m.geometry)m.geometry.dispose();});}}S.isa.length=0;}
 /* adım başlat: temel yapay zekânın kendi vuruşu kapalı (hitAt 9), hareketi ve uyarıyı biz veririz */
 function adim(e,a,sure,kos){e.face=Math.atan2(P.x-e.x,P.z-e.z);const hz=e.aff&&e.aff.includes('hiz')?1.35:1;/* basicAI saati hızlı seçkinde 1,35 akar; uyarılar gerçek sürede kalsın */
  enemyAct(e,poz(e,a),sure*hz);e.hitAt=9;e.dm40=null;e.moving=0;e.lock16=0;S.t=sure;e.onAct=kos?(dt,at)=>kos(dt,at/hz):null;}
 const ileri=(e,an,yol,bas,son)=>{let g=0;return(dt,at)=>{if(at<bas||at>son){e.moving=0;return;}const st=Math.min(yol-g,yol/(son-bas)*dt);if(st<=0)return;g+=st;e.moving=5;moveEnt(e,Math.sin(an)*st,Math.cos(an)*st,e.r);};};
 const bak=e=>Math.atan2(P.x-e.x,P.z-e.z),uz=e=>Math.hypot(P.x-e.x,P.z-e.z);
 const toz=(x,z,n)=>{smoke(x,.12,z,n||5,null,.5,.8,SURFACE_HAZE276);};
 const HAM={
  savasci:[
   e=>{const an=bak(e),y=clamp(uz(e)-1.5,0,2.2);adim(e,'e40_heavy',.95,ileri(e,an,y,.12,.5));isaret(e,{shape:'cone',x:e.x+Math.sin(an)*y,z:e.z+Math.cos(an)*y,r:3.1,ang:an+.25,arc:1.9,delay:.66,dmg:.85,onRes:()=>{sfx('swing');shake(.12);}});},
   e=>{const an=bak(e),y=clamp(uz(e)-1.4,0,2.6);adim(e,'swing',.78,ileri(e,an,y,.08,.4));isaret(e,{shape:'cone',x:e.x+Math.sin(an)*y,z:e.z+Math.cos(an)*y,r:3.1,ang:an-.25,arc:1.9,delay:.52,dmg:.85,onRes:()=>{sfx('swing');shake(.12);}});},
   e=>{const an=bak(e),y=clamp(uz(e)-1.2,0,3),x=e.x+Math.sin(an)*(y+1.1),z=e.z+Math.cos(an)*(y+1.1);adim(e,'slam',1.22,ileri(e,an,y,.25,.75));isaret(e,{shape:'circle',x,z,r:2.4,delay:.95,dmg:1.45,onRes:()=>{sfx('slam');shake(.34);toz(x,z,8);impactDecal(TEX.crack,x,z,3.4,0xffffff,.6,10);}});}],
  canavar:[...[.76,.68].map(g=>e=>{const an=bak(e),d=Math.min(uz(e),7),x=e.x+Math.sin(an)*d,z=e.z+Math.cos(an)*d;let x0=e.x,z0=e.z;adim(e,'claw',g+.26,(dt,at)=>{const k=clamp((at-.12)/(g-.12),0,1);
     if(k<1&&at>.12){const nx=lerp(x0,x,k),nz=lerp(z0,z,k);moveEnt(e,nx-e.x,nz-e.z,e.r);e.rig.root.position.y=Math.sin(k*Math.PI)*1.3;e.moving=6;}else{e.rig.root.position.y=0;e.moving=0;}});
     isaret(e,{shape:'circle',x,z,r:1.5,delay:g,dmg:.8,onRes:()=>{sfx('slam');shake(.14);toz(x,z,5);}});}),
   e=>{const an=bak(e),len=Math.min(9,uz(e)+3.5);adim(e,'bite',1.12,ileri(e,an,len,.62,.98));sfx('roar');isaret(e,{shape:'line',x:e.x,z:e.z,ang:an,len,w:1.6,warnKind264:'rush',delay:.72,dmg:1.25,onRes:()=>shake(.2)});}],
  iri:[
   e=>{const an=bak(e);adim(e,'slam',1.2);for(const o of[-.62,0,.62])isaret(e,{shape:'line',x:e.x,z:e.z,ang:an+o,len:7.5,w:1.2,delay:.88,dmg:1,onRes:o?null:()=>{sfx('slam');shake(.32);toz(e.x,e.z,7);}});},
   e=>{adim(e,'slam',1.15);const x=e.x,z=e.z;isaret(e,{shape:'ring',x,z,r:6.6,r2:2.7,warnKind264:'annulus',delay:.95,dmg:1.05,onRes:()=>{sfx('slam');shake(.26);}});},
   e=>{adim(e,'slam',1.05);const x=e.x,z=e.z;isaret(e,{shape:'circle',x,z,r:3.2,delay:.78,dmg:1.4,onRes:()=>{sfx('slam');shake(.38);toz(x,z,9);impactDecal(TEX.crack,x,z,4.2,0xffffff,.6,10);}});}],
  buyucu:[
   e=>{let n=0;const at0=(dt,at)=>{if(n<3&&at>=n*.36){const x=P.x+INP.mv.x*ST.move*.22,z=P.z+INP.mv.z*ST.move*.22;n++;isaret(e,{shape:'circle',x,z,r:1.55,delay:.82,dmg:.8,onRes:()=>{elBurst(x,.3,z,e.d.el||'phys',.7);}});}};adim(e,'cast',1.55,at0);},
   e=>{adim(e,'cast',1.2);isaret(e,{shape:'ring',x:P.x,z:P.z,r:5,r2:1.7,warnKind264:'annulus',delay:1,dmg:1,onRes:()=>{sfx('cast');shake(.14);}});},
   e=>{const an=bak(e);adim(e,'cast',1.05);isaret(e,{shape:'line',x:e.x,z:e.z,ang:an,len:11,w:1.3,delay:.78,dmg:1.25,onRes:()=>{sfx('cast');shake(.18);}});}]};
 function acik(e,sn){e.a1077=performance.now()+sn*1000;/* 1079: bu sürede tavan yükselir */e.ail.vuln=Math.max(e.ail.vuln||0,sn);e.cd=e.c1077=Math.max(e.cd||0,sn);e.hurt=1;}
 function birak(e,ara){if(e){e.t1077=ara;e.i1077=0;if(e.rig&&!e.dead)e.rig.root.position.y=0;}S.e=null;S.q=null;S.i=0;}
 function basla(e){const m0=sert();
  S.e=e;S.q=HAM[tur(e)];S.i=0;S.z=Z;S.isa.length=0;S.n++;e.i1077=1;e.sd1077=0;
  adim(e,e.rig.kind==='beast'?'claw':'v_nara',.72);sfx('roar');shake(.1);
  if(m0<2)for(const o of Z.enemies){if(o===e||o.dead||o.boss||o.rar>=2||!o.aggro||o.act||dist(o.x,o.z,e.x,e.z)>7)continue;o.cd=o.c1077=Math.max(o.cd||0,1+Math.random()*.6);const dx=o.x-P.x,dz=o.z-P.z,d=Math.hypot(dx,dz)||1;if(d<3.4){o.kb[0]+=dx/d*2.6;o.kb[1]+=dz/d*2.6;}}
  if(typeof HAMLE980!=='undefined'&&!SET.ip77){SET.ip77=1;saveSet();msg(`<b style="color:#e8c890">${T('Seçkin düellosu.','Elite duel.')}</b> ${T('Üç darbeyi atlat, sonra açıkta kalır.','Survive three strikes, then it stands exposed.')}`);}}
 function kirildi(e){S.kir++;sil();birak(e,sert()===2?7:10);acik(e,3.5);dmgNum(e.x,e.z,T('KIRILDI','BROKEN'),'phys',true);sfx('shatter');slowmo(.22);shake(.22);}
 function tik(dt){
  if(!Z||Z.kind!=='dungeon'||P.dead||NET.on&&!NET.host){if(S.e){if(S.z===Z)sil();birak(S.e,6);}return;}
  const m=sert(),f=kat(),kc=m===2?.65:m===1&&f>=3?.85:1;
  /* asıl zorluk kolu: aynı anda kaç yakın dövüşçü vurabilir (40_dyz jetonu; 621 her karede -100 önceliğiyle yeniden yazar) */
  if(m&&f>=3&&typeof DYZ40!=='undefined')DYZ40.max+=m===2?4:2;
  /* saldırı arası: basicAI bekleyişi yeni yazdıysa bir kez kısalt */
  const hk=f>=3?m:0;/* takip: düello oyuncuyu yürütür, sürü yetişemezse savaş kolaylaşıyordu (ölçüldü) */
  for(const e of Z.enemies){if(e.dead||e.boss)continue;if((e.s1077||0)!==hk&&!e.lord&&!e.ally&&e.d.ai!=='ranged'&&e.d.ai!=='summoner'){e.spd*=HIZ[hk]/HIZ[e.s1077||0];e.s1077=hk;}if(kc===1)continue;const c=e.cd;if(c>(e.c1077||0)+.02&&c<1.6)e.cd=c*kc;e.c1077=e.cd;}
  const e=S.e;
  if(e){
   if(S.z!==Z||oldu(e)){if(S.z===Z)sil();birak(null);return;}
   if(e.ail.frozen>0||e.ail.stunned>0||e.gizli980){kirildi(e);return;}
   S.t-=dt;e.lock16=0;e.lodSkip621=0;e.rt40=0;e.dg40=0;e.bk40=0;
   if(!e.act&&S.t<=0){
    if(S.i<S.q.length&&uz(e)<11&&!P.riding){S.q[S.i++](e);return;}
    const tam=S.i>=S.q.length;S.isa.length=0;birak(e,m===2?R(6,8):R(9,12));if(tam){S.bit++;acik(e,1.8);dmgNum(e.x,e.z,T('AÇIK','EXPOSED'),'phys',false);}}
   return;}
  if(!m||f<2||P.riding)return;
  let b=null,bd=8.5;for(const o of Z.enemies){if(!uygun(o))continue;if(o.t1077==null)o.t1077=R(.4,1);/* açılış: ekipmanlı oyuncu seçkini birkaç saniyede indiriyor, beklerse imza hiç görülmez */o.t1077-=dt;if(o.t1077>0||o.act||o.ail.frozen>0||o.ail.stunned>0||o.shieldT>0)continue;const d=uz(o);if(d<bd&&o.los!==false){bd=d;b=o;}}
  if(b)basla(b);}
 if(!off){
  ON.add('enemies',tik,-120,'duello1077');
  ON.add('floor',()=>{S.e=null;S.q=null;S.isa.length=0;},0,'duello1077');
  const _sh=setHTML;setHTML=function(){const g=sert(),b=(v,a)=>`<button type="button" class="btn sm${g===v?' pri':''}" data-sert1077="${v}">${a}</button>`;
   return _sh.apply(this,arguments)+`<div class="clw" data-t14="oyun"><div class="row">${T('Savaş sertliği','Combat intensity')} ${b(0,T('Rahat','Relaxed'))}${b(1,T('Dengeli','Balanced'))}${b(2,T('Amansız','Relentless'))}</div></div>`;};
  document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-sert1077]');if(!b)return;SET.sert1077=+b.dataset.sert1077;saveSet();for(const q of b.parentNode.querySelectorAll('[data-sert1077]'))q.classList.toggle('pri',q===b);});
 }
 return{S,HAM,basla,tik,tur,uygun,sert};
})();
