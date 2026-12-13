/* ================= VURUŞ HİSSİ 8× · ağırlık, savrulma, yönlü saçılma, kamera, ses katmanı ================= */
const IMP={hs:0,big:0};if(SET.impact==null)SET.impact=1;
const IMPC={phys:[[1,.95,.85],[1,.75,.45]],fire:C_FIRE,cold:C_ICE,light:C_LIT};
function impSpray(x,z,dx,dz,el,n,spd,big){const cols=IMPC[el]||IMPC.phys;const l=Math.hypot(dx,dz)||1,nx=dx/l,nz=dz/l;const N=Math.max(2,Math.round(n*(typeof PBUD!=='undefined'?PBUD:1)));
 for(let i=0;i<N;i++){const a=Math.atan2(nz,nx)+R(-.55,.55),s=spd*R(.45,1.15);PA.emit(x,R(.7,1.3),z,Math.cos(a)*s,R(1,4.5)*(big?1.4:1),Math.sin(a)*s,R(.18,.42),R(.05,.11)*(big?1.5:1),pick(cols),11,2.2,0);}
 /* kan/iç saçılması (fiziksel) */if(el==='phys'||!el)for(let i=0;i<Math.ceil(N*.45);i++){const a=Math.atan2(nz,nx)+R(-.8,.8),s=spd*R(.3,.8);PA.emit(x,1,z,Math.cos(a)*s,R(1.5,3.5),Math.sin(a)*s,R(.35,.6),R(.06,.12),[R(.45,.7),.02,.02],14,1.2,0);}}
{const _dh=dealHit;dealHit=function(e,s,m,o){if(!e||e.dead||(s&&s.cosm))return _dh.apply(this,arguments);const h0=e.hp,mx=e.max||1;const r=_dh.apply(this,arguments);try{
 const dmg=Math.max(0,h0-Math.max(0,e.hp));if(dmg<=0||!SET.impact)return r;const pct=Math.min(1,dmg/mx),k=e.dead?1:Math.min(1,pct*3.5);const fx=(o&&o.fx!=null)?o.fx:P.x,fz=(o&&o.fz!=null)?o.fz:P.z;let dx=e.x-fx,dz=e.z-fz;if(Math.hypot(dx,dz)<.05){dx=Math.sin(P.face||0);dz=Math.cos(P.face||0);}
 const heavy=e.boss||e.lord||e.rar>=2;const el=(s&&s.sk&&s.sk.el)||'phys';const now=performance.now();const big=pct>.18||e.dead;
 /* 1) yönlü kıvılcım + kan saçılması */impSpray(e.x,e.z,dx,dz,el,big?14:7,big?9:6,big);
 /* 2) savrulma: hafif düşman zıplayıp geri kayar, ağır düşman sarsılır */const l=Math.hypot(dx,dz)||1;
 if(!heavy&&!e.dead){const kb=(1.5+k*5)*(o&&o.kb?Math.min(2,o.kb/3):1);e.kb=e.kb||[0,0];e.kb[0]+=dx/l*kb;e.kb[1]+=dz/l*kb;if(!o?.local272)e.hop=Math.max(e.hop||0,.12+k*.35);}else if(!e.dead){e.jit=.12;}
 if(!o?.local272)e.tilt=Math.min(.55,(e.tilt||0)+.18+k*.35);e.tdx=dx/l;e.tdz=dz/l;
 /* 3) ağırlıklı duraksama + kamera itişi */const accent=big&&now-IMP.big>160;
 if(accent){IMP.big=now;if(!o||!cue262.handled(s,o))sfx('slam');}
 if(!o?.local272){const hs=e.dead?(heavy?.1:.055):big?.045:.022;hitstop(hs);camPunch(dx,dz,(big?.32:.12)*SET.impact);if(big)shake(heavy?.28:.16);
 if(accent){document.body.classList.remove('imp');void document.body.offsetWidth;document.body.classList.add('imp');try{cam.zoomT=.95;setTimeout(()=>{cam.zoomT=1;},90);}catch(_){}}
 }
 /* 4) ölüm: havaya savrulma, dönerek düşme, kemik/kan patlaması */if(e.dead&&!e.fling&&!heavy&&!e.gone&&!e.ash&&!e.shock277&&!SET.nf12&&!KOR182.reduce.matches){
  const fin=s?.combo>=2,force=clamp((o?.kb||3)*.14,.3,1),side=s?.combo===1?-1:1;
  e.fling=1;const f=2.8+force*4+(fin?2:0);
  e.dvx=dx/l*f;e.dvz=dz/l*f;e.fvy=1.7+2.4*force+(fin?1.4:0);
  e.fy=0;e.fspin=side*(1.4+force*1.8);e.bounces277=0;
 }
 }catch(x){}return r;};}
/* her kare: zıplama, eğilme, savrulma uçuşu */
let IMPL=performance.now();function impFrame(){const now=performance.now();const dt=Math.min(.05,(now-IMPL)/1000);IMPL=now;if(!Z||!Z.enemies||MODE!=='play')return;const pz=typeof panelOpen==='function'&&panelOpen();if(pz)return;for(const e of Z.enemies){if(!e.rig)continue;const R0=e.rig.root,B=e.rig.body;
 if(e.dead&&e.fling&&e.fvy!=null){e.fy+=e.fvy*dt;e.fvy-=22*dt;if(e.fy<=0){e.fy=0;if(Math.abs(e.fvy)>3&&!e.bounces277){e.bounces277=1;e.fvy=-e.fvy*.28;e.dvx*=.5;e.dvz*=.5;smoke(e.x,.2,e.z,3,null,.3,.6,SURFACE_HAZE276);}else e.fvy=null;}R0.position.y=e.fy;B.rotation.z+=e.fspin*dt*(e.fy>0?1:.1);continue;}
 if(e.dead&&e.shock277&&e.dead<.32&&!SET.nf12&&!KOR182.reduce.matches){
  B.rotation.z=Math.sin(e.dead*86)*.22*(1-e.dead/.32);
 }
 if(e.dead)continue;if(e.hop>0){e.hopT=(e.hopT||0)+dt;const h=Math.max(0,Math.sin(Math.min(1,e.hopT/.22)*Math.PI))*e.hop;R0.position.y=h;if(e.hopT>=.22){e.hop=0;e.hopT=0;R0.position.y=0;}}
 if(e.tilt>0){e.tilt=Math.max(0,e.tilt-dt*3.2);B.rotation.x=-e.tilt*.9;if(!e.tilt)B.rotation.x=0;}
 if(e.jit>0){e.jit-=dt;R0.position.x=e.x+R(-.06,.06);R0.position.z=e.z+R(-.06,.06);}}}
{const _rn=render;render=function(){try{impFrame();}catch(e){}return _rn.apply(this,arguments);};}
/* oyuncu saldırısında ileri hamle (yakın dövüş): hedefe 0,25 birim ağırlık aktarımı */
{const _us=useSkill;useSkill=function(i){const r=_us.apply(this,arguments);try{if(r!==false&&P.load[i]){const sk=SKILLS[P.load[i]];if(!DUEL279.owns()&&sk&&sk.tags&&sk.tags.includes('melee')){const t=aimTarget(4);if(t&&t.e){const d=dist(t.x,t.z,P.x,P.z);if(d>1&&d<4){moveEnt(P,(t.x-P.x)/d*.28,(t.z-P.z)/d*.28,.3);}}camPunch(Math.sin(P.face||0),Math.cos(P.face||0),.08);}}}catch(e){}return r;};}
/* ayar: vuruş şiddeti */
{const _sh=setHTML;setHTML=function(){return _sh.apply(this,arguments)+`<div class="clw"><div class="row">Vuruş hissi ${[0,.6,1].map(v=>`<button class="btn sm${SET.impact===v?' pri':''}" data-imp="${v}">${v===0?'kapalı':v===1?'tam':'yumuşak'}</button>`).join('')}</div></div>`;};}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-imp]');if(!b)return;SET.impact=+b.dataset.imp;saveSet();renderPanel();});
