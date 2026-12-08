/* ================= DI2 · savaş akışı (docs/arsiv/fikir/DI50.md) =================
   #2 seri kademeleri (15/30/60: hız + öldürme XP'si, bozulunca bonus) · #3 elit %50 can küresi, kürelere ömür/üst sınır
   #8 ağır silah kırılganlığı (vuln15) · #9 hareketle toparlanma iptali · #10 öncelikli otomatik hedef + halka
   Mevcut: STREAKS kilometre taşları (07b), küre mıknatısı (08_events), I39 beceri iptali (r2), 56_flow ağırlıklı nişan korunur. */
const DI15B={tiers:[15,30,60],mv:[1.04,1.07,1.1],xp:[1.1,1.2,1.3],brk:[.01,.025,.05],
 glHp:.5,glLife:12,glCap:16,vulnMul:1.2,vulnDur:5,vulnCd:4,heavy:['great','axe','hammer','scythe','mace','spear'],
 cancelAt:.4,pri:{boss:3,elite:1.6,summoner:1.2,ranged:.6},ringMs:1500};
/* --- #2 · seri kademesi --- */
const STK15={lv:0,best:0,kx:0,t:0};
function stkLv15(){const s=P?P.streak||0:0;let l=0;for(let i=0;i<DI15B.tiers.length;i++)if(s>=DI15B.tiers[i])l=i+1;return l;}
{const _ms=mSpeed;mSpeed=function(){const v=_ms.apply(this,arguments);return STK15.lv?v*DI15B.mv[STK15.lv-1]:v;};}
{const _gx=gainXp;gainXp=function(n){if(STK15.kx&&STK15.lv&&typeof n==='number')arguments[0]=Math.round(n*DI15B.xp[STK15.lv-1]);return _gx.apply(this,arguments);};}
{const _ke=killEnemy;killEnemy=function(){STK15.kx=1;try{return _ke.apply(this,arguments);}finally{STK15.kx=0;}};}
XTICK.push(()=>{const now=performance.now();if(now<STK15.t||!P)return;STK15.t=now+200;const l=stkLv15();
 if(l>STK15.best)STK15.best=l;
 if(l!==STK15.lv){const up=l>STK15.lv;STK15.lv=l;let el=document.getElementById('stk15');
  if(!el){const s=document.getElementById('streak');if(s){el=document.createElement('em');el.id='stk15';s.appendChild(el);}}
  if(el)el.textContent=l?`K${l} · hız +%${Math.round((DI15B.mv[l-1]-1)*100)} · XP +%${Math.round((DI15B.xp[l-1]-1)*100)}`:'';
  if(up&&l)try{sfx('ui_tab');}catch(e){}}
 if(!(P.streak>0)&&STK15.best){const b=STK15.best;STK15.best=0;if(!P.dead){const xp=Math.round(xpNeed(P.lvl)*DI15B.brk[b-1]);if(xp>0){gainXp(xp);msg(`Seri kapandı · Kademe ${b} bonusu <b>+${xp} tecrübe</b>`);}}}});
/* --- #3 · elit/patron %50 canda bir küre; DI küreleri 12 sn sonra söner, yerde en çok 16 küre --- */
const GL15={t:0};
function dropGl15(x,z){const n=Z.ground.length;dropOrb(x,z,'life');const o=Z.ground[Z.ground.length-1];if(Z.ground.length>n&&o&&o.kind==='orb')o.gl15=1;}
XTICK.push(()=>{const now=performance.now();if(now<GL15.t||!Z||!Z.ground)return;GL15.t=now+500;let c=0;
 for(let i=Z.ground.length-1;i>=0;i--){const o=Z.ground[i];if(o.kind!=='orb')continue;c++;if((o.gl15&&o.t>DI15B.glLife)||c>DI15B.glCap){try{removeGround(i);}catch(e){}}}});
/* --- #8 · kırılganlık + #3 tetik: dealHit sarmalayıcı --- */
const VN15={on:0};DNC.vuln15='#d79cff';
function heavy15(){const k=P&&P.rig&&P.rig.wm10;return !!k&&DI15B.heavy.indexOf(k)>=0;}
{const _dh=dealHit;dealHit=function(e,s,m,o){if(!e||e.dead)return _dh.apply(this,arguments);
 const vul=e.vuln15>T;if(vul&&typeof m==='number')arguments[2]=m*DI15B.vulnMul;VN15.on=vul?1:0;let r;
 try{r=_dh.apply(this,arguments);}finally{VN15.on=0;}
 try{if(r>0&&s&&s.atk&&!e.dead&&heavy15()&&!(e.vcd15>T)){e.vuln15=T+DI15B.vulnDur;e.vcd15=T+DI15B.vulnDur+DI15B.vulnCd;sparks(e.x,1.1,e.z,[[.85,.6,1],[1,.85,.4]],6,3,.35,.06);}
  if(!e.gl15&&(e.rar>=2||e.boss)&&e.hp>0&&e.max&&e.hp<=e.max*DI15B.glHp&&!guestNet()){e.gl15=1;dropGl15(e.x+R(-.6,.6),e.z+R(-.6,.6));}}catch(x){}
 return r;};}
{const _dn=dmgNum;dmgNum=function(x,z,v,type){if(VN15.on&&type!=='hurt'&&type!=='heal'&&type!=='player')arguments[3]='vuln15';return _dn.apply(this,arguments);};}
/* --- #9 · toparlanmanın son %40'ında hareket kolu itilirse toparlanma kesilir; kalan süre dolmadan yeni beceri başlamaz (saldırı hızı açığı yok) --- */
const CX15={until:-1,last:0};
XTICK.push(()=>{if(!P||P.dead||!(P.busy>0)||!(P.busyMax>0)||P.whirl||P.leap||P.dashS||P.roll>0)return;if(P.busy>P.busyMax*DI15B.cancelAt||performance.now()-CX15.last<300)return;
 const mv=INP.mv;if(!mv||(mv.x*mv.x+mv.z*mv.z)<.09)return;CX15.until=T+P.busy;P.busy=0;P.act=null;});
{const _us=useSkill;useSkill=function(){CX15.last=performance.now();if(T<CX15.until)return false;return _us.apply(this,arguments);};}
/* --- #10 · öncelikli otomatik hedef (patron > elit > çağırıcı > menzilli, canı az olana artı) + hedef halkası; elle nişanda devre dışı --- */
const TG15={e:null,t:0,ring:null,x:0,z:0};
function pri15(e){const p=DI15B.pri;return e.boss?p.boss:e.rar>=2?p.elite:e.ai==='summoner'?p.summoner:e.ai==='ranged'?p.ranged:0;}
{const _at=aimTarget;aimTarget=function(range){const r=_at.apply(this,arguments);
 try{if(!r||(INP.lockE&&!INP.lockE.dead)||(INP.mouse&&INP.mAim)||INP.padAim||AIMO.fire||AU9.aim||!Z||!Z.enemies)return r;
  const R0=range||8,p0=r.e?pri15(r.e):0;if(r.e&&dist(r.e.x,r.e.z,P.x,P.z)<3)return r;/* yakındaki düşmandan karakteri çevirme */let best=null,bs=1e9;
  for(const e of Z.enemies){if(e.dead||e===r.e)continue;const p=pri15(e);if(p<=p0)continue;const d=dist(e.x,e.z,P.x,P.z);if(d>Math.min(R0*.6,7))continue;
   const sc=d*.5-p-(e.max?(1-e.hp/e.max):0);if(sc<bs&&(d<2.5||losClear(P.x,P.z,e.x,e.z))){bs=sc;best=e;}}
  const out=best?{x:best.x,z:best.z,e:best}:r;if(out.e){TG15.e=out.e;TG15.t=performance.now();}return out;}catch(x){return r;}};}
XTICK.push(()=>{const e=TG15.e;const on=e&&!e.dead&&performance.now()-TG15.t<DI15B.ringMs&&P&&!P.dead&&MODE==='play';
 if(!on){if(TG15.ring&&TG15.ring.visible)TG15.ring.visible=false;return;}
 if(!TG15.ring){const m=new THREE.Mesh(new THREE.RingGeometry(.62,.72,40),new THREE.MeshBasicMaterial({color:0xffd070,transparent:true,opacity:.55,depthWrite:false}));m.rotation.x=-Math.PI/2;m.renderOrder=2;scene.add(m);TG15.ring=m;TG15.x=e.x;TG15.z=e.z;}
 const g=TG15.ring;if(!g.visible){g.visible=true;TG15.x=e.x;TG15.z=e.z;}TG15.x+=(e.x-TG15.x)*.35;TG15.z+=(e.z-TG15.z)*.35;
 const s=e.boss?1.9:e.rar>=2?1.3:1;g.position.set(TG15.x,.05,TG15.z);g.scale.set(s,s,s);g.rotation.z+=.03;});
