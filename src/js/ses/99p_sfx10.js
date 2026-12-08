/* ================= 1.0.7+ · Yeni sesler (WebAudio sentezi, dosya gerektirmez): yay çekişi/bırakışı, arbalet kurma, görev al/teslim, kapı, köpek, kuzgun, at, toplanma, çekmece ================= */
const SYN10={
 bowdraw(){nz(.32,900,.05,2,2200,'bandpass');tone(140,.3,'sawtooth',.018,180);},
 bowrel(){tone(320,.09,'triangle',.08,120);nz(.06,3200,.06,1.5);},
 xreload(){nz(.05,1800,.09,4,null,'bandpass');nz(.05,1200,.08,4,null,'bandpass',.12);tone(90,.08,'square',.04,60,.12);},
 qaccept(){tone(523,.16,'triangle',.07);tone(784,.22,'triangle',.06,null,.12);},
 qdone(){[523,659,784,1047].forEach((f,i)=>tone(f,.28,'triangle',.06,null,i*.09,1));},
 gate(){nz(1.1,180,.16,.7,70,'lowpass');tone(55,1.1,'sawtooth',.05,40,0,1);nz(.12,2600,.06,3,null,'bandpass',.9);},
 bark(){for(let i=0;i<2;i++){tone(R(380,440),.07,'square',.05,R(220,260),i*.16);nz(.06,1400,.05,2,null,'bandpass',i*.16);}},
 caw(){tone(R(620,700),.22,'sawtooth',.035,R(420,480));nz(.2,1800,.03,3,900,'bandpass');},
 neigh(){tone(R(520,580),.5,'sawtooth',.03,R(300,340));tone(R(700,760),.35,'sawtooth',.02,R(420,460),.08);},
 drawer(){nz(.08,2400,.05,2,1200,'bandpass');tone(660,.06,'sine',.04);},
 prolog(){tone(73,2.2,'sine',.08,55,0,1);nz(1.8,400,.06,.6,200,'lowpass');}};
{const _sf=sfx;sfx=function(k){const f=SYN10[k];if(f){if(!AU.ctx||!SET.sound)return;const now=performance.now();if(AU.last[k]&&now-AU.last[k]<80)return;AU.last[k]=now;try{f();}catch(e){}return;}return _sf.apply(this,arguments);};}
/* bağlantılar */
{const _ar=animRig;animRig=function(r,dt,s){_ar.apply(this,arguments);try{if(typeof P==='undefined'||!P||r!==P.rig||!r.wm10||!s.act||!(s.actDur>0))return;const t=s.actT/s.actDur;
  if(r.wm10==='bow'&&shootAct10(s.act)){if(t<.1&&r.bd10!==P.actStamp){r.bd10=P.actStamp;sfx('bowdraw');}if(t>=.36&&r.br10!==P.actStamp){r.br10=P.actStamp;sfx('bowrel');}}
  else if(r.wm10==='xbow'&&t>=.6&&r.xr10!==P.actStamp){r.xr10=P.actStamp;sfx('xreload');}}catch(e){}};}
if(typeof qgTalk10==='function'){const _qt=qgTalk10;qgTalk10=function(k){const s0=tq10()[k].s;_qt.apply(this,arguments);try{sfx(s0===0?'qaccept':s0===2?'qdone':'ui_tab');}catch(e){}};}
if(typeof proEnd10==='function'){const _pe=proEnd10;proEnd10=function(skip){if(!skip)try{sfx('gate');}catch(e){}return _pe.apply(this,arguments);};}
if(typeof proStart10==='function'){const _ps=proStart10;proStart10=function(){const r=_ps.apply(this,arguments);try{sfx('prolog');}catch(e){}return r;};}
if(typeof drwToggle10==='function'){const _dt=drwToggle10;drwToggle10=function(){const r=_dt.apply(this,arguments);try{sfx('drawer');}catch(e){}return r;};}
/* kasaba: yakındaki köpek havlar, kuzgun öter, at kişner (seyrek, mesafeyle) */
setInterval(()=>{try{if(MODE!=='play'||Z!==TOWN||panelOpen()||typeof TL10==='undefined')return;for(const o of TL10.act){const d=Math.abs(o.x-P.x)+Math.abs(o.z-P.z);
  if(o.kind==='dog'&&d<7&&o.mode!=='sleep'&&chance(.12)){sfx('bark');break;}if(o.kind==='raven'&&chance(.05)){sfx('caw');break;}if(o.kind==='horse'&&d<8&&chance(.05)){sfx('neigh');break;}}}catch(e){}},2500);
