/* ================= Alfa 1.2+ · Açık kaynak ses (CC0, assets/sfx12/CREDITS.md): Kenney kayıtları mevcut ses havuzlarına ek varyant olarak girer
   (aynı vuruşun hep aynı sesi gelmesin), açık dünyaya kendi müziği (cynicmusic · Battle Theme A), dirilmeye ve çoklu öldürmeye ayrı ses.
   Saf tonlu/dijital olanlar (onay biplemesi, sci-fi atış/atılma) karanlık fantezi temasına uymadığı için alınmadı. ================= */
const SN12={b:'assets/sfx12/',map:{hit:'punchM',impact:'impm',kill:'punchX',land:'mland',big_kill:'lowboom',coin:'coins',gem:'chime',ui:'click',step:'stepS',hurt:'softH',revive:'revive12',downed:'down12'},ok:false,mus:null,mg:null};
/* asıl yükleyici dolu anahtarı atlar (if(SMP[k])continue): varyantlar ancak o anahtarları başlattıktan sonra eklenir */
function snd12Load(){if(SN12.ok||!AU.ctx||typeof SMP==='undefined'||typeof SND10==='undefined'||!SND10.t0)return;SN12.ok=true;for(const f in SN12.map){const k=SN12.map[f];
 fetch(SN12.b+f+'.mp3').then(r=>{if(!r.ok)throw 0;return r.arrayBuffer();}).then(b=>new Promise((ok,no)=>AU.ctx.decodeAudioData(b,ok,no))).then(buf=>{(SMP[k]=SMP[k]||[]).push(buf);}).catch(()=>{});}}
setInterval(()=>{try{if(AU.ctx&&!SN12.ok)snd12Load();}catch(e){}},1500);
/* yeni ses olayları */
{const _sf=sfx;sfx=function(k){if((k==='revive12'||k==='down12')&&AU.ctx&&SET.sound){try{playS(k,.8);}catch(e){}return;}return _sf.apply(this,arguments);};}
if(typeof netRevived==='function'){const _nr=netRevived;netRevived=function(){const r=_nr.apply(this,arguments);try{sfx('revive12');}catch(e){}return r;};}
{const _pd=playerDie;playerDie=function(){const was=P&&P.dead;const r=_pd.apply(this,arguments);try{if(!was&&P.dead)sfx('down12');}catch(e){}return r;};}
/* çoklu öldürme: 1 sn içinde 5+ düşman → derin patlama sesi */
{const KQ=[];const _ke=killEnemy;killEnemy=function(e){const was=e&&!e.dead;const r=_ke.apply(this,arguments);try{if(was&&e.dead&&!e.pvp){const t=performance.now();KQ.push(t);while(KQ.length&&t-KQ[0]>1000)KQ.shift();if(KQ.length===5&&AU.ctx&&SET.sound)playS('lowboom',.7,.85);}}catch(x){}return r;};}
/* açık dünya müziği: mahzen müziği susar, bozkır teması çalar (müzik kanalından, ses ayarına uyar) */
{const _dw=dmusWant;dmusWant=function(){return _dw.apply(this,arguments)&&!(Z&&Z.world);};}
setInterval(()=>{try{const c=AU.ctx;if(!c)return;const want=MODE==='play'&&Z&&Z.world&&SET.sound&&!(typeof BMON!=='undefined'&&BMON);
 if(want&&!SN12.mus){const el=new Audio(SN12.b+'battle_theme_a.mp3');el.loop=true;el.preload='auto';el.crossOrigin='anonymous';const n=c.createMediaElementSource(el);SN12.mg=c.createGain();SN12.mg.gain.value=0;n.connect(SN12.mg);
  SN12.mg.connect(AU.mus10||AU.m);SN12.mus=el;try{dmusSync();}catch(e){}}
 if(!SN12.mus)return;if(want){if(SN12.mus.paused)SN12.mus.play().catch(()=>{});SN12.mg.gain.setTargetAtTime(.42,c.currentTime,1.2);clearTimeout(SN12.pt);SN12.pt=0;}
 else{SN12.mg.gain.setTargetAtTime(0,c.currentTime,.6);if(!SN12.mus.paused&&!SN12.pt)SN12.pt=setTimeout(()=>{SN12.pt=0;if(!(Z&&Z.world))SN12.mus.pause();},2500);}
 if(SN12.lw!==!!(Z&&Z.world)){SN12.lw=!!(Z&&Z.world);try{dmusSync();}catch(e){}}}catch(e){}},500);
