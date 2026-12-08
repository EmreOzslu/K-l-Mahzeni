/* ================= ALFA 1.0 · Faz 1a: Vuruş tokluğu (PvE+PvP tek boru hattı) ve hasar alma geri bildirimi =================
   impactFeedback10(hedef, hasar, element, yön, ağırlık, kritik) · takenFx10(hasar, element, kaynak, tür)
   Not: 62_impact.js'teki savrulma/saçılma katmanı korunur; burada eksik katmanlar eklenir. */
const FEEL10={hsWin:0,hsSum:0,lastTaken:0,lastSnd:0,hb:0,trailT:0,esFull:0,pvp:{d:0,h:0,mx:0,tk:0}};
/* silah ağırlığı: hafif / orta / ağır → yerel duraksama ms */
function wpnW10(){try{const w=P.eq&&P.eq.weapon;const m=w?(w.m||(baseOf(w.base)||{}).m||''):((CLASSES[P.cls]||{}).wpn||[''])[0];
 if(/dagger|hancer|bow|yay|wand|orb/.test(m))return 0;if(/axe|balta|mace|gurz|hammer|cekic|great|iki|scythe|tirpan|maul/.test(m))return 2;return 1;}catch(e){return 1;}}
const HSW10=[.018,.032,.05];
/* küresel duraksama tavanı: 240 ms pencerede toplam en fazla 0,12 sn */
{const _hs=hitstop;hitstop=function(t){const now=performance.now();if(now-FEEL10.hsWin>240){FEEL10.hsWin=now;FEEL10.hsSum=0;}const lv=SET.impact==null?1:SET.impact;t*=lv?(lv<1?.6:1):0;const room=Math.max(0,.12-FEEL10.hsSum);t=Math.min(t,room);if(t<=0)return;FEEL10.hsSum+=t;return _hs.call(this,t);};}
/* düşman tepki katmanları: sıkış-uza, parlama sprite'ı, şok halkası, element ölümü */
const ELC10={phys:0xfff0d8,fire:0xff7a30,cold:0x9fe8ff,light:0xd8b8ff,chaos:0x9aff7a};
function impactFeedback10(e,dmg,el,dx,dz,w,crit){if(!e||!SET.impact)return;el=el||'phys';const mx=e.max||1,pct=Math.min(1,dmg/mx),heavy=pct>.15||crit;
 if(!(e.sq10>0)&&e.rig)e.sc10=e.rig.root.scale.x||1;e.sq10=heavy?.16:.1;e.sqT10=0;
 try{flashFx(e.x,1.05,e.z,heavy?0xffffff:0xfff2d8,heavy?1.25:.8,.04);}catch(x){}
 if(heavy)try{ringFx(e.x,e.z,ELC10[el]||0xfff0d0,.12,1.3,.09,.95,.7);}catch(x){}
 /* zırhlı hedefte metal kıvılcım, etli hedefte koyu damla */const metal=e.armorT||/golem|knight|sovalye|zirh|iron|demir|skel|kemik/.test(String(e.t||''));
 if(metal)try{sparks(e.x,1.1,e.z,[[1,.95,.7],[1,.7,.3]],heavy?8:4,3,.25,.06);}catch(x){}
 /* duruş: orta yaratık 3 vuruşta bir sendeler (hasar artırmayan kısa yavaşlatma) */
 if(!e.boss&&!e.dead){e.hc10=(e.hc10||0)+1;if(e.rar===1&&e.hc10%3===0){e.jit=Math.max(e.jit||0,.14);if(e.ail)e.ail.chill=Math.max(e.ail.chill||0,.35);}}
 if(heavy&&!e.dead){try{camPunch(dx,dz,.14*SET.impact);}catch(x){}if(crit)try{rumble(.55,.4,30);}catch(x){}}
 if(e.dead&&!e.dth10&&!e.boss){if(el==='cold'){e.dth10='cold';for(let i=0;i<14;i++)PA.emit(e.x,R(.4,1.5),e.z,R(-4,4),R(1,5),R(-4,4),R(.4,.8),R(.06,.12),[.75,.92,1],16,1,0);try{sfx('ice');}catch(x){}}
  else if(el==='fire'){e.dth10='fire';for(let i=0;i<12;i++)PA.emit(e.x+R(-.3,.3),R(.3,1.6),e.z+R(-.3,.3),R(-.6,.6),R(1.5,3.5),R(-.6,.6),R(.8,1.4),R(.08,.16),pick([[.2,.18,.16],[1,.45,.1],[.35,.3,.28]]),-1,.4,0);}
  else if(el==='light'){e.dth10='light';try{flashFx(e.x,1.2,e.z,0xd8c0ff,2,.12);}catch(x){}}}}
{const _dh=dealHit;dealHit=function(e,s,m,o){if(!e||e.dead||(s&&s.cosm))return _dh.apply(this,arguments);const h0=e.hp;const r=_dh.apply(this,arguments);try{
 const d=Math.max(0,h0-Math.max(0,e.hp));if(e.pvp!=null){/* PvP: istatistik (hasar e.hp=1e9 ile sıfırlanıyor; r döner) */return r;}
 if(d>0){const fx=(o&&o.fx!=null)?o.fx:P.x,fz=(o&&o.fz!=null)?o.fz:P.z;let dx=e.x-fx,dz=e.z-fz;const l=Math.hypot(dx,dz)||1;dx/=l;dz/=l;const melee=s&&s.sk&&s.sk.tags&&s.sk.tags.includes('melee');
  if(melee&&!e.boss){const w=wpnW10();hitstop(HSW10[w]*(e.dead?1.2:1));}
  impactFeedback10(e,d,(s&&s.sk&&s.sk.el)||'phys',dx,dz,0,!!(o&&o.cr));}}catch(x){}return r;};}
/* kare: sıkış-uza ve element ölüm sönümlemesi (animRig sonrası) */
function feelFrame10(dt){if(!Z||!Z.enemies)return;for(const e of Z.enemies){const R0=e.rig&&e.rig.root;if(!R0)continue;
 if(e.sq10>0){e.sqT10+=dt;const k=Math.max(0,1-e.sqT10/.12);const s=e.sq10*k*Math.sin(Math.min(1,e.sqT10/.12)*Math.PI);const b=e.sc10||1;R0.scale.set(b*(1+s),b*(1-s),b*(1+s));if(k<=0){e.sq10=0;R0.scale.setScalar(b);}}
 if(e.dead&&e.dth10&&!e.dthD10){e.dthT10=(e.dthT10||0)+dt;const b=e.sc10||1;if(e.dth10==='cold'){const k=Math.max(0,1-e.dthT10/.22);R0.scale.setScalar(b*Math.max(.01,k));if(k<=0){R0.visible=false;e.dthD10=1;}}
  else if(e.dth10==='fire'&&e.dthT10>.5){const k=Math.max(0,1-(e.dthT10-.5)/.9);R0.position.y=-(1-k)*.9;if(k<=0){R0.visible=false;e.dthD10=1;}}}
}}

/* ---------------- hasar alma ---------------- */
function hitArcEl10(){let a=$('#harc10');if(!a){a=document.createElement('div');a.id='harc10';document.body.appendChild(a);}return a;}
function dirArc10(sx,sz){try{const v=new THREE.Vector3(sx,1,sz).project(camera);const p=new THREE.Vector3(P.x,1,P.z).project(camera);const ang=Math.atan2(-(v.y-p.y),v.x-p.x);const a=hitArcEl10();a.style.setProperty('--a',(ang*180/Math.PI+90)+'deg');a.classList.remove('on');void a.offsetWidth;a.classList.add('on');}catch(e){}}
function orbTrail10(){const o=$('#oH');if(!o)return;o.classList.remove('jolt10');void o.offsetWidth;o.classList.add('jolt10');}
function takenFx10(a,el,src,o){o=o||{};if(!(a>0)||P.dead&&!o.kill)return;const now=performance.now();const frac=a/Math.max(1,ST.maxHp);const quiet=now-FEEL10.lastTaken<140;FEEL10.lastTaken=now;
 /* oyuncu irkilmesi (yalnız üst gövde, hareket kilitlenmez) */P.flin10=.12;const sx=src&&src.x!=null?src.x:(o.fx!=null?o.fx:P.x+Math.sin(P.face||0)),sz=src&&src.z!=null?src.z:(o.fz!=null?o.fz:P.z+Math.cos(P.face||0));P.flinDx10=P.x-sx;P.flinDz10=P.z-sz;
 const col=el==='fire'?[[1,.5,.15]]:el==='cold'?[[.7,.9,1]]:el==='light'?[[.85,.75,1]]:el==='chaos'?[[.5,1,.4]]:[[1,.25,.18],[.7,.05,.05]];try{sparks(P.x,1.1,P.z,col,quiet?3:7,2.4,.3,.08);}catch(x){}
 if(src||o.fx!=null)dirArc10(sx,sz);orbTrail10();
 if(frac>.15&&!quiet){hitstop(.025);try{camPunch(P.x-sx,P.z-sz,.32);}catch(x){}try{sfx('slam');}catch(x){}try{rumble(.8,.6,35);}catch(x){}}
 else if(!quiet&&frac>.05)try{rumble(.35,.25,20);}catch(x){}}
function esFx10(ab,broke){const now=performance.now();if(now-(FEEL10.esT||0)<120&&!broke)return;FEEL10.esT=now;try{sparks(P.x,1.2,P.z,[[.5,.95,1],[.8,1,1]],broke?16:5,broke?4:2.2,.3,.07);}catch(x){}const r=$('#esR');if(r){r.classList.remove('hit10');void r.offsetWidth;r.classList.add('hit10');}
 if(broke){try{ringFx(P.x,P.z,0x7fe0ff,.2,2.4,.15,.95,.9);}catch(x){}try{sfx('shatter');}catch(x){try{sfx('ice');}catch(y){}}msg('<b style="color:#7fe0ff">Enerji kalkanı kırıldı</b>');}else{try{sfx('ui_tab');}catch(x){}}}
{const _eh=enemyHitPlayer;enemyHitPlayer=function(src,dmg,el,kind){if(Z&&Z.pvp)return _eh.apply(this,arguments);const h0=P.hp,e0=P.es||0,if0=P.ifr>0&&!P.dead;const r=_eh.apply(this,arguments);try{
 const dh=Math.max(0,h0-P.hp),de=Math.max(0,e0-(P.es||0));if(if0&&dh===0&&de===0&&P.roll>0){const now=performance.now();if(now-(FEEL10.sy||0)>500){FEEL10.sy=now;dmgNum(P.x,P.z,'SIYRILDI','evade',false,1.6);try{sfx('evade');}catch(x){}}}
 if(de>0)esFx10(de,e0>0&&(P.es||0)<=0);if(dh>0)takenFx10(dh,el,src,{});}catch(x){}return r;};}
{const _ph=pvpHurt;pvpHurt=function(m){const h0=P.hp;const r=_ph.apply(this,arguments);try{const d=h0-P.hp;if(d>0){FEEL10.pvp.tk+=d;takenFx10(d,m.el||'phys',null,{fx:m.fx,fz:m.fz});if(m.big)try{rumble(.9,.7,35);}catch(x){}}
 else if(P.ifr>0&&Z&&Z.pvp){dmgNum(P.x,P.z,'KAÇTI','evade',false,1.6);const pid=Object.values(NET.remote).find(r=>r.name===m.by);const mm={k:'pvpev',to:pid?pid.i:0,by:P.name,x:P.x,z:P.z};if(NET.host){if(pid)toPid(pid.i,mm);}else sendP(NET.peers[0],mm);}}catch(x){}return r;};}
/* düşük can: kalp atışı alt-sesi ve iksir nabzı */
XTICK.push(dt=>{if(!P||P.dead||!ST.maxHp)return;const low=P.hp<ST.maxHp*.3;const f0=$('#f0')||$('#mpot');if(f0)f0.classList.toggle('pulse10',low);if(!low){FEEL10.hb=0;return;}FEEL10.hb-=dt;if(FEEL10.hb<=0){FEEL10.hb=1.1-Math.max(0,.3-P.hp/ST.maxHp)*1.5;try{if(AU.ctx&&SET.sound){const t=AU.ctx.currentTime,g=AU.ctx.createGain(),o=AU.ctx.createOscillator();o.frequency.value=52;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.12*(SET.sfxV==null?1:SET.sfxV),t+.02);g.gain.exponentialRampToValueAtTime(.001,t+.18);o.connect(g);g.connect(AU.sfx||AU.ctx.destination);o.start(t);o.stop(t+.2);}}catch(e){}}});
/* yanma/zehir: ekranı sarsmak yerine ayakta element parçacığı + küre nabzı */
XTICK.push(dt=>{if(!P||!P.ail)return;const o=$('#oH');if(!o)return;const dot=P.ail.ign>0||P.ail.poison>0||P.ail.bleed>0;o.classList.toggle('dot10',!!dot);});
/* oyuncu irkilmesi: yalnız üst gövde, animRig sonrasında */
function playerFlinch10(dt){if(!P||!P.rig||!(P.flin10>0))return;P.flin10-=dt;const k=Math.max(0,P.flin10/.12),B=P.rig.body;if(!B)return;const yr=P.rig.yaw?P.rig.yaw.rotation.y:0;const lx=P.flinDx10||0,lz=P.flinDz10||0,l=Math.hypot(lx,lz)||1;const fw=(Math.sin(yr)*lx+Math.cos(yr)*lz)/l;B.rotation.x+=-.22*k*fw;}
/* ölüm: kısa ağır çekim */
{const _pd=playerDie;playerDie=function(){if(!(Z&&Z.pvp)){try{hitstop(.3);flashFx(P.x,1,P.z,0x601010,3,.35);}catch(e){}}return _pd.apply(this,arguments);};}
{const _rn=render;render=function(){try{const now=performance.now(),dt=Math.min(.05,(now-(FEEL10.rl||now))/1000);FEEL10.rl=now;if(typeof MODE==='undefined'||MODE==='play'){feelFrame10(dt);playerFlinch10(dt);}}catch(e){}return _rn.apply(this,arguments);};}
/* boss barı hasar izi */
XTICK.push(()=>{const h=$('#bbH');if(!h)return;let t=$('#bbT10');if(!t){t=document.createElement('i');t.id='bbT10';h.parentNode.insertBefore(t,h);}const w=h.style.width;if(w!==FEEL10.bw){const now=performance.now();if(parseFloat(w)<parseFloat(FEEL10.bw||'100')){clearTimeout(FEEL10.bwT);FEEL10.bwT=setTimeout(()=>{t.style.width=h.style.width;},280);}else t.style.width=w;FEEL10.bw=w;}});
