/* ================= DYZ40 · Düşman yapay zekâsı, vuruş stilleri ve nekromant minyonları =================
 Düşman (yalnız yakın dövüşçüler: melee/flank/blink; patron, kukla ve özel saldırılı slammer/leaper/charger dışarıda):
  • Saldırı sırası: oyuncuya aynı anda en çok 3 yakın dövüşçü vurur; sırası gelmeyen menzilde çevresinde döner (kalabalık okunur).
  • Bekleyişte çember: saldırı arasında yerinde dikilmez, hedefin çevresinde yavaşça yan adımlar.
  • Vur-çekil: çevik türler vuruştan sonra kısa bir geri adım atar.
  • Kaçınma: oyuncu saldırıya başlayınca önündeki çevik düşman (3 sn bekleme) yana sıçrayabilir.
  • Yaralı geri çekilme: canı %25 altına inen sıradan düşman bir kez 1,5 sn geri çekilip yeniden saldırır.
  • Vuruş stilleri (türe göre ağırlıklı): hızlı dürtme · normal · ağır (uzun hazırlık, kafada kızıl uyarı, 1,6× hasar, kaçılabilir)
    · ikili kombo (iki darbe) · atılma (2 m dışından ileri sıçrayıp vurur). Elit daha çok ağır/kombo seçer.
 Minyon (nekromant iskeletleri, iskelet büyücü, golem): ayrı yapay zekâ
  • Hedef: oyuncuya saldıran ya da oyuncunun hedeflediği düşman önce; aynı düşmana en çok 2 minyon (dağılırlar).
  • Bağ: oyuncudan 12 m uzaklaşmaz; boşta oyuncunun arkasında yay düzeninde yürür.
  • Kuşatma: hedefin çevresinde kendi açısına yerleşir; iskelet büyücü 5 m mesafede yan adımlar.
  • Vuruş stili: savaşçı iskelet savuruş → saplama atılması → ağır tepeden (1,6×, itme); büyücü her 3. atışta 3'lü yelpaze; golem her 3. vuruşta geniş yer sarsıntısı.
 Kare başına: düşman başına birkaç çarpma; kaçınma taraması yalnız oyuncu saldırı başlatınca; yeni nesne yok. Kapatma: SET.dyz40=false. */
const DYZ40={on:!(typeof SET!=='undefined'&&SET.dyz40===false),tok:0,tokN:0,max:3,stamp:null,v:0,
 MEL:{melee:1,flank:1,blink:1},AGI:{flank:1,blink:1},
 /* stil ağırlıkları [dürt, normal, ağır, kombo, atıl] */
 W:{beast:[.2,.2,.05,.25,.3],skel:[.3,.2,.15,.3,.05],golem:[0,.35,.5,.15,0],wraith:[.25,.25,.1,.3,.1],robe:[.15,.35,.25,.2,.05],hum:[.15,.3,.2,.25,.1]}};
/* insansı düşmanlar için stil animasyonları (canavar rig'leri kendi 'bite' pozunu kullanır) */
ANIMS.e40_jab=G.thrust(.3);ANIMS.e40_heavy=G.chop(.1,.35,1);ANIMS.e40_lunge=G.thrust(.75);
ANIMS.e40_combo=[[0,{}],[.16,{aR:-2,aRz:-.5,chY:.6,chX:-.1,e:'out'}],[.3,{aR:.6,aRz:-.2,chY:-.7,chX:.3,fw:.15,e:'snap'}],[.45,{aR:-.6,aRz:.9,chY:-.7,chX:.1}],[.62,{aR:-1.2,aRz:-1.4,chY:.8,chX:.3,fw:.25,e:'snap'}],[.85,{aR:-1.1,aRz:-1.5,chY:.85,chX:.22,fw:.2}],[1,{}]];
function pk40(w){let s=Math.random(),i=0;for(;i<w.length;i++){s-=w[i];if(s<=0)return i;}return 1;}
function melee40(e){return DYZ40.on&&!e.boss&&!e.summonBoss&&e.d&&DYZ40.MEL[e.d.ai||'melee']&&!(typeof isPuppet==='function'&&isPuppet(e));}
/* her karede önceki karenin saldırı sayısı (sıra jetonu) */
if(typeof ON!=='undefined')ON.add('enemies',()=>{DYZ40.tok=DYZ40.tokN;DYZ40.tokN=0;},0,'dyz40');
{const _ba=basicAI;basicAI=function(e,dt,d,dx,dz,slow){
 if(!melee40(e))return _ba.apply(this,arguments);
 const reach=e.d.reach*(e.d.sc||1)*(e.rar===2?1.1:1)+.3;
 /* yaralı geri çekilme */
 if(e.rt40>0){e.rt40-=dt;e.act=null;const st=e.spd*slow*dt*.9;moveEnt(e,-dx/d*st,-dz/d*st,e.r);e.face=Math.atan2(dx,dz);return e.spd;}
 if(!e.rtd40&&e.rar<2&&e.hp<e.max*.25&&chance(.3)){e.rtd40=1;e.rt40=1.5;return 0;}
 e.rtd40=e.rtd40||(e.hp<e.max*.25?1:0);
 /* kaçınma adımı */
 if(e.dg40>0){e.dg40-=dt;const st=7*dt;moveEnt(e,e.dgx40*st,e.dgz40*st,e.r);e.face=Math.atan2(dx,dz);return 6;}
 /* vur-çekil */
 if(e.bk40>0){e.bk40-=dt;const st=e.spd*slow*dt*1.1;moveEnt(e,-dx/d*st,-dz/d*st,e.r);e.face=Math.atan2(dx,dz);return e.spd;}
 const wasAct=!!e.act,st0=e.actStamp,dm0=e.dmg;
 if(e.act){if(e.dm40)e.dmg=dm0*e.dm40;if(d<reach+1)DYZ40.tokN++;}
 else{
  const W=DYZ40.W[e.d.rig]||DYZ40.W.hum,elite=e.rar>=2;
  /* atılma: menzilin biraz dışından ileri sıçrayıp vur */
  if(e.cd<=0&&d>reach+.4&&d<reach+2.2&&e.los&&chance(W[4]*dt*3)&&DYZ40.tok<DYZ40.max){
   const an=Math.atan2(dx,dz),len=d-reach*.6;enemyAct(e,e.rig.kind==='beast'?'bite':'e40_lunge',.72);e.hitAt=.62;e.face=an;e.dm40=1.15;
   e.onAct=(d2,at)=>{if(at<.45){const st=len/.45*d2;moveEnt(e,Math.sin(an)*st,Math.cos(an)*st,e.r);e.moving=6;}else e.moving=0;};DYZ40.tokN++;return 0;}
  /* sıra: menzilde ama jeton dolu → çevresinde dön */
  if(d<=reach+.1&&e.cd<=0&&DYZ40.tok>=DYZ40.max){e.cd=R(.25,.5);}
  if(d<=reach+.6&&e.cd>0){const sd=e.sd40||(e.sd40=chance(.5)?1:-1);if(chance(dt*.4))e.sd40=-sd;const st=e.spd*slow*dt*.45,ux=dx/d,uz=dz/d;
   const back=d<reach*.7?-.6:0;moveEnt(e,(uz*sd+ux*back)*st,(-ux*sd+uz*back)*st,e.r);e.face=Math.atan2(dx,dz);
   const r=_ba.apply(this,arguments);return r||e.spd*.45;}
 }
 const res=_ba.apply(this,arguments);e.dmg=dm0;
 /* yeni başlayan normal yakın saldırıyı stile çevir */
 if(e.act&&!wasAct&&e.actStamp!==st0&&(e.act==='swing'||e.act==='claw'||e.act==='bite')){
  const W=DYZ40.W[e.d.rig]||DYZ40.W.hum;let s=pk40(W.slice(0,4));if(e.rar>=2&&s<2&&chance(.4))s=chance(.5)?2:3;
  const beast=e.rig.kind==='beast',hum=!beast&&e.rig.armR;e.dm40=null;
  if(s===0){if(hum)e.act='e40_jab';e.actDur=.38;e.hitAt=.5;e.dm40=.75;}
  else if(s===2){if(hum)e.act='e40_heavy';e.actDur=1.0;e.hitAt=.72;e.dm40=1.6;try{if(FX13.on&&!LOW)spr13('ember',e.x,2.1*(e.d.sc||1),e.z,.8,.7,{col:0xff3020,gr:.6});}catch(x){}}
  else if(s===3){if(hum)e.act='e40_combo';e.actDur=.85;e.hitAt=.7;e.dm40=.7;let h1=0;
   e.onAct=(d2,at)=>{if(!h1&&at>=.3*.85){h1=1;const pt=pickTarget(e,dist(P.x,P.z,e.x,e.z));if(pt[1]<reach+.6)hitTarget(e,pt[0],e.dmg*.7,e.d.el);}};}
  if(DYZ40.AGI[e.d.ai]||e.d.rig==='skel'||beast)e.bk40p=1;
  DYZ40.tokN++;}
 /* saldırı bitti: çevik tür kısa geri adım */
 if(wasAct&&!e.act){e.dm40=null;if(e.bk40p){e.bk40p=0;if(chance(.45))e.bk40=.35;}}
 return res;};}
/* kaçınma: oyuncu saldırı başlatınca önündeki çevik düşman */
XTICK.push(()=>{if(!DYZ40.on||!P||!P.act||P.actStamp===DYZ40.stamp||!Z||!Z.enemies)return;DYZ40.stamp=P.actStamp;
 const fx=Math.sin(P.face),fz=Math.cos(P.face),now=performance.now();
 for(const e of Z.enemies){if(e.dead||!e.aggro||e.act||!melee40(e))continue;if(!(DYZ40.AGI[e.d.ai]||e.d.rig==='skel'||e.d.rig==='wraith'))continue;
  const vx=e.x-P.x,vz=e.z-P.z;if(Math.abs(vx)>3.2||Math.abs(vz)>3.2)continue;const dd=Math.hypot(vx,vz);if(dd>3.2||dd<.01||(vx*fx+vz*fz)/dd<.5)continue;
  if(now-(e.dgT40||0)<3000||!chance(.22))continue;e.dgT40=now;const sd=chance(.5)?1:-1;e.dgx40=fz*sd*.8+vx/dd*.5;e.dgz40=-fx*sd*.8+vz/dd*.5;e.dg40=.28;
  try{smoke(e.x,.1,e.z,2,[.15,.12,.1]);}catch(x){}}});

/* ================= Minyon yapay zekâsı ================= */
function mTarget40(a,taken){let b=null,bs=1e9;const pt=(typeof STK17!=='undefined'&&STK17.e&&!STK17.e.dead)?STK17.e:null;
 for(const e of Z.enemies){if(e.dead||(e.rig&&!e.rig.root.visible))continue;const dp=dist(e.x,e.z,P.x,P.z);if(dp>9.5)continue;
  const da=dist(e.x,e.z,a.x,a.z);let s=da*.6+dp*.4;if(e.act&&dp<3.5)s-=3;if(e===pt)s-=2;s+=(taken.get(e)||0)*2.5;if(e.boss)s-=1;if(s<bs){bs=s;b=e;}}return b;}
function minion40(a,dt,idx,n,taken){
 const ms=minionInst(a.mk),mage=a.mk==='skelM',gol=a.mk==='golem',range=mage?5.5:gol?1.6:1.2;let spd=0;
 const dP=dist(a.x,a.z,P.x,P.z);
 if(dP>18){a.x=P.x+R(-1,1);a.z=P.z+R(-1,1);a.tgt=null;}
 if(a.act){a.actT+=dt;if(a.onAct)a.onAct(dt,a.actT);
  if(!a.hd&&a.actT>a.actDur*(a.hitAt||.5)){a.hd=1;const t=a.tgt;
   if(mage&&t&&!t.dead){const an=Math.atan2(t.x-a.x,t.z-a.z),k=a.k40%3===2?[-.22,0,.22]:[0];for(const o of k)spawnProj({kind:'ice',x:a.x,z:a.z,y:1.2,ang:an+o,spd:14,life:1,own:'p',s:ms,r:.25,pierce:0,bounce:0});}
   else if(gol){const big=a.k40%3===2,r0=big?2.6:1.8;hitArea(a.x+Math.sin(a.face)*.8,a.z+Math.cos(a.face)*.8,r0,ms,big?1.5:1,{kb:big?7:4});shake(big?.25:.12);smoke(a.x,.2,a.z,big?8:4);if(big)try{impactDecal(TEX.crack,a.x,a.z,3,0xffffff,.7,8);}catch(x){}}
   else if(t&&!t.dead&&dist(t.x,t.z,a.x,a.z)<range+.9){const heavy=a.k40%3===2;dealHit(t,ms,heavy?1.6:a.k40%3===1?1.15:1,{fx:a.x,fz:a.z,kb:heavy?4.5:2,noLuck:1});if(heavy)try{smoke(t.x,.2,t.z,3,[.2,.18,.15]);}catch(x){}}}
  if(a.actT>=a.actDur){a.act=null;a.onAct=null;a.k40=(a.k40||0)+1;}}
 else{
  a.rt=(a.rt||0)-dt;if(a.rt<=0||!a.tgt||a.tgt.dead||dist(a.tgt.x,a.tgt.z,P.x,P.z)>11){a.rt=.4;a.tgt=mTarget40(a,taken);}
  const e=a.tgt;
  if(e&&dP<12){taken.set(e,(taken.get(e)||0)+1);const d=dist(e.x,e.z,a.x,a.z);a.face=Math.atan2(e.x-a.x,e.z-a.z);
   /* kuşatma noktası: hedefin çevresinde kendi açısı */
   const base=Math.atan2(a.x-e.x,a.z-e.z),sa=base+((idx%3)-1)*.5,rr=mage?range*.9:range*.85+(e.r||.4),gx=e.x+Math.sin(sa)*rr,gz=e.z+Math.cos(sa)*rr,gd=dist(gx,gz,a.x,a.z);
   if(d>range+.2||(mage&&d<range*.6)){const sp=(gol?3:mage?3.4:3.9)*dt;if(gd>.05)moveEnt(a,(gx-a.x)/gd*Math.min(sp,gd),(gz-a.z)/gd*Math.min(sp,gd),a.r);spd=3.5;}
   else if(a.cd<=0){const k=(a.k40||0)%3;a.hd=0;a.actT=0;a.onAct=null;a.hitAt=.5;
    if(mage){a.act='cast';a.actDur=k===2?.7:.5;a.cd=k===2?1.4:.9;}
    else if(gol){a.act=k===2?'e40_heavy':'slam';a.actDur=k===2?1.1:.8;a.hitAt=k===2?.68:.5;a.cd=k===2?1.6:1.2;}
    else if(k===1){a.act='e40_lunge';a.actDur=.6;a.hitAt=.55;a.cd=.8;const an=a.face;a.onAct=(d2,at)=>{if(at<.3)moveEnt(a,Math.sin(an)*4*d2,Math.cos(an)*4*d2,a.r);};}
    else if(k===2){a.act='e40_heavy';a.actDur=.95;a.hitAt=.7;a.cd=1.2;}
    else{a.act='swing';a.actDur=.5;a.cd=.8;}}
   else if(mage){/* büyücü mesafede yan adımlar */const sd=idx%2?1:-1,ux=(e.x-a.x)/d,uz=(e.z-a.z)/d,st=1.4*dt;moveEnt(a,uz*sd*st,-ux*sd*st,a.r);spd=1.2;}}
  else{/* boşta: oyuncunun arkasında yay düzeni */a.tgt=null;const back=P.face+Math.PI+(n>1?(idx/(n-1)-.5)*1.6:0),fx=P.x+Math.sin(back)*2.2,fz=P.z+Math.cos(back)*2.2,d=dist(fx,fz,a.x,a.z);
   if(d>.35){const sp=Math.min(d*2.2,6)*dt;moveEnt(a,(fx-a.x)/d*sp,(fz-a.z)/d*sp,a.r);a.face=Math.atan2(fx-a.x,fz-a.z);spd=d>1.5?4:1.5;}else a.face+=angDiff(P.face,a.face)*Math.min(1,dt*4);}}
 a.rig.root.position.set(a.x,0,a.z);a.rig.yaw.rotation.y+=angDiff(a.face,a.rig.yaw.rotation.y)*Math.min(1,dt*10);
 animRig(a.rig,dt,{spd,act:a.act,actT:a.actT,actDur:a.actDur,hurt:0,T});}
DYZ40.mine=[];DYZ40.oth=[];DYZ40.taken=new Map();
{const _ua=updateAllies;updateAllies=function(dt){
 if(!DYZ40.on||!Z||!Z.allies||!Z.allies.length||!P)return _ua.apply(this,arguments);
 const all=Z.allies,mine=DYZ40.mine,oth=DYZ40.oth,taken=DYZ40.taken;mine.length=0;oth.length=0;taken.clear();
 for(const a of all)(a.kind==='minion'&&a.rig?mine:oth).push(a);
 if(!mine.length)return _ua.apply(this,arguments);
 const R2m=typeof R2!=='undefined';if(R2m)R2.minion=true;
 try{for(let i=0;i<mine.length;i++){const a=mine[i];a.t-=dt;a.cd-=dt;if(a.t<=0||a.hp<=0){killAlly(a);a.gone40=1;continue;}try{minion40(a,dt,i,mine.length,taken);}catch(x){if(!DYZ40.err){DYZ40.err=1;console.warn('dyz40',x);}}}}
 finally{if(R2m)R2.minion=false;}
 /* totem ve tuzaklar eski döngüde; minyonlar sonra geri eklenir (yeni dizi yok) */
 Z.allies=oth;let r;
 try{r=_ua.apply(this,arguments);}finally{all.length=0;for(const a of mine)if(!a.gone40)all.push(a);for(const a of oth)all.push(a);Z.allies=all;}
 return r;};}

/* ================= NPC ve minyon görünümü =================
 • İsimli NPC'ler (görev, tüccar, kâhin… eye:0x222222 insansı) doğrudan buildRig ile kuruluyordu: anatomi/kıyafet kiti (dus35 + halk35)
   hiç uygulanmıyordu. Artık uygulanır; isimli NPC'de sakal yok (cinsiyet bilinmiyor), görünüm renklerinden kararlı seçilir.
 • Tüm sivil yüzlere burun, kulak, kaş (rig'in kendi deri/koyu malzemesi → fps17 birleştirmesinde ek çizim çağrısı yok).
 • Nekromant minyonları (iskelet, iskelet büyücü, golem) düşman anatomi kitinden geçer (kavisli kaburga, pelvis, çene…). */
function wrapK40(t,rig,fn,civ){if(typeof K35==='undefined'||K35.mesh!=null||K35.t!=null||typeof mesh35!=='function')return fn();
 K35.t=t;K35.rig=rig;K35.civ=civ||{};K35.mesh=mesh;mesh=mesh35;try{return fn();}finally{mesh=K35.mesh;K35.mesh=null;K35.t=null;K35.rig=null;K35.civ=null;}}
function face40(r,S,D){const hd=r&&r.head;if(!hd||r.face40||!S)return;r.face40=1;
 add35('rb',S,hd,0,.0,.185,.042,.075,.05,-.15);/* burun */
 for(const sd of [-1,1]){add35('sph',S,hd,sd*.185,.0,-.01,.03,.06,.045);/* kulak */if(D&&D!==S)add35('rb',D,hd,sd*.07,.1,.17,.07,.016,.02,0,0,-sd*.12);/* kaş */}}
/* yüz, halk35 kitinin içinde (fps17 birleştirmesinden ÖNCE) eklenir: ek çizim çağrısı yok */
if(typeof K35!=='undefined'&&K35.T&&K35.T.halk35){const _h=K35.T.halk35;K35.T.halk35=function(r,o,M,S,D){_h.apply(this,arguments);try{if(DYZ40.on)face40(r,S,D);}catch(e){}};}
{const _br=buildRig;buildRig=function(o){
 const civ=DYZ40.on&&o&&!o.hero&&!o.cls&&o.rig==='hum'&&o.eye===0x222222;
 if(civ&&!DYZ40.ally){const a=arguments,h=(((o.col||0)*31)^((o.skin||0)*7)^((o.cloak||0)*3)^((o.hood||0)*11))>>>0;let k=h%23;if(k%3===0)k++;
  return wrapK40('halk35','hum',()=>_br.apply(this,a),{k});}
 if(DYZ40.on&&DYZ40.ally&&o&&(o.rig==='skel'||o.rig==='golem')){const a=arguments;return wrapK40('minion40',o.rig,()=>_br.apply(this,a));}
 return _br.apply(this,arguments);};}
{const _aa=addAlly;addAlly=function(o){DYZ40.ally=o&&o.kind==='minion';try{return _aa.apply(this,arguments);}finally{DYZ40.ally=false;}};}
/* Açılışta (10_main boot, 45_town3 yüklenirken) kurulan kale NPC'leri dus35/fps17 sarmalayıcılarından ÖNCE doğuyordu:
   kel yumurta kafa + 19 ayrı parça (birleşmemiş, NPC başına ~19 çizim çağrısı). Yükte yerinde yükselt ve birleştir. */
function top40(g){const c=new Map();let best=null,bn=0;if(g)for(const ch of g.children){if(!ch.isMesh||!ch.material||Array.isArray(ch.material)||ch.material.transparent||!ch.material.color||ch.material.isMeshBasicMaterial)continue;const n=(c.get(ch.material)||0)+1;c.set(ch.material,n);if(n>bn){bn=n;best=ch.material;}}return best;}
function npcRig40(r){if(!r||!r.root||!r.head||!r.chest||r.dus35||r.gm||r.sk17)return false;for(const c of r.head.children)if(c.isMesh&&c.material&&c.material.isMeshBasicMaterial&&c.material.color&&c.material.color.getHex()===0x222222)return true;return false;}
function up40(z){if(!DYZ40.on||!z||!z.anim||typeof anat35!=='function'||!K35.T.halk35)return 0;let n=0;
 for(const a of z.anim){const r=a&&(a.r||a.rig);if(!npcRig40(r))continue;
  try{const M=top40(r.chest)||top40(r.armL)||r.mats[0],S=top40(r.head)||M;let D=null;r.root.traverse(m=>{if(!D&&m.isMesh&&m.material&&m.material.color&&!m.material.transparent&&m.material.color.getHex()===0x241a14)D=m.material;});D=D||M;
   const h=((M&&M.color?M.color.getHex():0)*31^(S&&S.color?S.color.getHex():0)*7)>>>0;let k=h%23;if(k%3===0)k++;
   anat35(r,{rig:'hum'},M,S,D);K35.civ={k};try{K35.T.halk35(r,{},M,S,D);}finally{K35.civ=null;}r.dus35=1;
   if(typeof sk17==='function')sk17(r);n++;}catch(e){if(!DYZ40.err2){DYZ40.err2=1;console.warn('up40',e);}}}
 return n;}
try{if(typeof TOWN!=='undefined'&&TOWN)DYZ40.up=up40(TOWN);}catch(e){}
