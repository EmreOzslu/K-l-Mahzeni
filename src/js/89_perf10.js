/* ================= ALFA 1.0 · Faz 4: Performans — kademeli ses, harici varlık, sıfır tahsisli ışık, devasa kat dalga yedeği, ısınma koruması ================= */
/* --- ses: "@yol" dizgileri dosyadan, base64 olanlar yerinde; öncelik sırasıyla arka planda decode --- */
const SND10={q:[],busy:0,t0:0};
function sndBytes10(s){if(typeof s==='string'&&s.charCodeAt(0)===64)return fetch(s.slice(1)).then(r=>{if(!r.ok)throw new Error('ses '+r.status);return r.arrayBuffer();});
 const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return Promise.resolve(u.buffer);}
function sndDecode10(k,s){return sndBytes10(s).then(ab=>new Promise(res=>{try{const p=AU.ctx.decodeAudioData(ab,buf=>{(SMP[k]||(SMP[k]=[])).push(buf);res();},()=>res());if(p&&p.catch)p.catch(()=>res());}catch(e){res();}})).catch(()=>{});}
const SNDPRI10=/^(el_)?(hit|crit|swing|slam|ui|uiOk|punch|whM|whS|swoosh|kick|evade|roll|pick|coin|gold|drink|hurt|die)/;
loadSamples=function(){if(!AU.ctx)return;if(!SND10.t0){SND10.t0=performance.now();const hi=[],lo=[];for(const k in SMPB64){if(SMP[k])continue;SMP[k]=[];(SNDPRI10.test(k)?hi:lo).push(k);}SND10.q=hi.concat(lo);}
 const pump=()=>{if(!SND10.q.length){SND10.done=performance.now()-SND10.t0;return;}const batch=SND10.q.splice(0,6);Promise.all(batch.map(k=>Promise.all((SMPB64[k]||[]).map(s=>sndDecode10(k,s))))).then(()=>setTimeout(pump,MODE==='play'?90:20));};
 if(!SND10.busy){SND10.busy=1;pump();}};
/* müzik akışı: dosya yolu varsa doğrudan akıt */
if(typeof mel6==='function'){const _m6=mel6;mel6=function(b64){if(typeof b64==='string'&&b64.charCodeAt(0)===64){const el=new Audio(b64.slice(1));el.loop=true;el.preload='auto';el.crossOrigin='anonymous';return el;}return _m6.apply(this,arguments);};}
/* --- dinamik ışık: sıfır tahsis (havuzlu renk, yerinde silme, sıralamasız en parlak 2) --- */
const DLP10=[];
addLight=function(x,y,z,c,i,t){let d=DLP10.pop();if(!d)d={c:new THREE.Color()};d.x=x;d.y=y;d.z=z;d.c.set(c);d.i=i;d.t=t;d.max=t;DL.push(d);if(DL.length>24){const o=DL.shift();DLP10.push(o);}};
updateLights=function(dt,T){for(let i=DL.length-1;i>=0;i--){const d=DL[i];d.t-=dt;if(d.t<=0){DL[i]=DL[DL.length-1];DL.pop();DLP10.push(d);}}
 lightSort-=dt;if(lightSort<=0&&Z){lightSort=.25;lightCand.length=0;for(const l of Z.lights)if(Math.abs(l.x-P.x)<15&&Math.abs(l.z-P.z)<15)lightCand.push(l);lightCand.sort((a,b)=>dist(a.x,a.z,P.x,P.z)-dist(b.x,b.z,P.x,P.z));}
 let a=null,b=null;for(const d of DL){if(!a||d.i>a.i){b=a;a=d;}else if(!b||d.i>b.i)b=d;}
 let li=0;for(const d of[a,b]){if(!d||li>=LP.length)continue;const l=LP[li++];l.position.set(d.x,d.y,d.z);l.color.copy(d.c);l.intensity=d.i*(d.t/d.max);l.distance=9;}
 for(const s of lightCand){if(li>=LP.length)break;const l=LP[li++];l.position.set(s.x,s.y,s.z);l.color.setHex(s.c);l.distance=s.r||8.5;l.intensity=s.i*(s.fl?(.82+.12*Math.sin(T*9+s.x)+.08*Math.sin(T*23+s.z)):1);}
 for(;li<LP.length;li++)LP[li].intensity=0;};
/* --- devasa katlar: profil başına eşzamanlı düşman tavanı; fazlası "dalga yedeği" olarak uyur, temizledikçe ileride uyanır --- */
function cap10(){return LOW?90:(typeof MID!=='undefined'&&MID)?120:150;}
{const _sz=spawnZone;spawnZone=function(z){const r=_sz.apply(this,arguments);try{if(!z||!z.big9||!z.enemies||(NET.on&&!NET.host))return r;const cap=cap10();const L=z.enemies.filter(e=>!e.dead);if(L.length<=cap)return r;
  const sx=z.start?z.start.x:P.x,sz=z.start?z.start.z:P.z;const cand=L.filter(e=>!e.boss&&!e.guard&&!e.lord&&(e.rar||0)<=1&&!e.pvp).sort((p,q)=>dist(q.x,q.z,sx,sz)-dist(p.x,p.z,sx,sz));z.res10=z.res10||[];
  for(const e of cand.slice(0,L.length-cap)){z.res10.push({t:e.t,x:e.x,z:e.z,rar:e.rar||0});if(e.rig&&e.rig.root.parent)e.rig.root.parent.remove(e.rig.root);if(e.bar&&e.bar.parent)e.bar.parent.remove(e.bar);const i=z.enemies.indexOf(e);if(i>=0)z.enemies.splice(i,1);}}catch(e){console.warn('res10',e);}return r;};}
XTICK.push(dt=>{if(!Z||!Z.res10||!Z.res10.length||P.dead)return;Z.rt10=(Z.rt10||0)-dt;if(Z.rt10>0)return;Z.rt10=1.2;let live=0;for(const e of Z.enemies)if(!e.dead)live++;const want=Math.floor(cap10()*.8)-live;if(want<=0)return;
 let n=0;for(let i=Z.res10.length-1;i>=0&&n<Math.min(want,10);i--){const s=Z.res10[i];if(dist(s.x,s.z,P.x,P.z)<22)continue;const e=spawnEnemy(Z,s.t,s.x,s.z,s.rar,{});Z.res10.splice(i,1);if(e)n++;}});
/* --- çok sayıda düşman aynı anda patlarken parçacık kırpma --- */
const EMB10={n:0,t:0};{const _ke=killEnemy;killEnemy=function(){const now=performance.now();if(now-EMB10.t>500){EMB10.t=now;EMB10.n=0;}EMB10.n++;const hot=EMB10.n>12;let pb;if(hot&&typeof PBUD!=='undefined'){pb=PBUD;PBUD=Math.min(PBUD,.45);}try{return _ke.apply(this,arguments);}finally{if(hot&&pb!=null)PBUD=pb;}};}
/* --- ısınma (termal) koruması: son 30 sn kare süresi başlangıca göre %35 artarsa ikincil efektleri azalt --- */
const TH10={ref:0,acc:0,n:0,t:0,lv:0,last:performance.now()};
{const _rn=render;render=function(){const now=performance.now(),ft=now-TH10.last;TH10.last=now;if(ft>0&&ft<200&&MODE==='play'&&!document.hidden&&now>(FGOV.grace||0)){TH10.acc+=ft;TH10.n++;TH10.t+=ft;if(TH10.t>30000){const avg=TH10.acc/TH10.n;if(!TH10.ref)TH10.ref=avg;else if(avg>TH10.ref*1.35&&TH10.lv<2){TH10.lv++;if(typeof PBUD!=='undefined')PBUD=Math.max(.4,PBUD*.75);if(LP&&LP.length>3)for(let i=3;i<LP.length;i++)LP[i].visible=false;}
  /* toparlanma: sekme dönüşü takılmaları ya da geçici ısınma kalıcı olmasın */else if(TH10.lv>0&&avg<TH10.ref*1.12){TH10.lv--;if(typeof PBUD!=='undefined')PBUD=Math.min(FGOV.lv>=2?.6:1,PBUD/.75);if(!TH10.lv&&LP)for(let i=3;i<LP.length;i++)LP[i].visible=true;}TH10.acc=0;TH10.n=0;TH10.t=0;}}return _rn.apply(this,arguments);};}
/* --- arka planda tamamen dur (pil/ısı) --- */
document.addEventListener('visibilitychange',()=>{try{TH10.acc=0;TH10.n=0;TH10.t=0;TH10.last=performance.now();if(document.hidden){if(AU.ctx&&AU.ctx.state==='running')AU.ctx.suspend().catch(()=>{});}else if(AU.ctx&&AU.ctx.state==='suspended'&&SET.sound)AU.ctx.resume().catch(()=>{});}catch(e){}});
/* --- performans katmanı: F3 ya da Ayarlar → ortalama FPS, %1 düşük, kare ms, çizim çağrısı, üçgen --- */
const PF10={on:false,ft:[],el:null,t:0};
addEventListener('keydown',e=>{if(e.key==='F3'){e.preventDefault();PF10.on=!PF10.on;if(PF10.el)PF10.el.style.display=PF10.on?'block':'none';}});
{const _rn=render;render=function(){const r=_rn.apply(this,arguments);if(PF10.on){const now=performance.now();PF10.ft.push(now-(PF10.l||now));PF10.l=now;if(PF10.ft.length>180)PF10.ft.shift();if(now-PF10.t>500){PF10.t=now;if(!PF10.el){PF10.el=document.createElement('div');PF10.el.id='pf10';document.body.appendChild(PF10.el);}
  const s=PF10.ft.slice().sort((a,b)=>a-b);const avg=s.reduce((a,b)=>a+b,0)/Math.max(1,s.length);const p99=s[Math.floor(s.length*.99)]||avg;const inf=renderer.info.render;PF10.el.textContent=`${(1000/avg).toFixed(0)} FPS · %1 düşük ${(1000/p99).toFixed(0)} · ${avg.toFixed(1)} ms · çizim ${inf.calls} · üçgen ${(inf.triangles/1000).toFixed(0)}k · ${QL}${TH10.lv?' · ısı '+TH10.lv:''}${SND10.done?' · ses '+(SND10.done/1000).toFixed(1)+'s':''}`;}}else PF10.l=null;return r;};}
{const _sh=setHTML;setHTML=function(){return _sh.apply(this,arguments)+`<div class="clw"><div class="row">Kenar yumuşatma <button class="btn sm${AA10?' pri':''}" data-aa10="1">${(SET.aa10!=null?SET.aa10:AA10)?'Açık':'Kapalı'}</button><small style="opacity:.7">Testere kenarları ve çatlak görünümünü giderir. Değişiklik oyun yeniden açılınca uygulanır.</small></div><div class="row">Performans katmanı (F3) <button class="btn sm${PF10.on?' pri':''}" data-pf10="1">${PF10.on?'Açık':'Kapalı'}</button></div></div>`;};}
document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('[data-aa10]');if(a){SET.aa10=!(SET.aa10!=null?SET.aa10:AA10);saveSet();msg('Kenar yumuşatma '+(SET.aa10?'açılacak':'kapanacak')+': oyunu yeniden açınca uygulanır');renderPanel();return;}const b=e.target.closest&&e.target.closest('[data-pf10]');if(b){PF10.on=!PF10.on;if(PF10.el)PF10.el.style.display=PF10.on?'block':'none';renderPanel();}});
/* --- açılış süresi ölçümü --- */
const BOOT10=performance.now();{const _st=showTitle;showTitle=function(){const r=_st.apply(this,arguments);if(!window.__boot10){window.__boot10=Math.round(performance.now());try{console.info('Kül Mahzeni açılış: '+window.__boot10+' ms');}catch(e){}}return r;};}
