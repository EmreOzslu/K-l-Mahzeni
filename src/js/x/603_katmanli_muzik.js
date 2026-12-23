/* 603 · Katmanlı dinamik zindan müziği (Opus · 5 büyük gelişim, 5/5)
 Neden: D4/PoE2'de müzik dövüşe göre kabarır; bizde zindanda tek döngü, patronda ayrı parça vardı.
 Dört katman (assets/muzik/kat603_0..3.mp3, tools/katmanli_muzik603.py ile özgün prosedürel, dış örnek yok):
   0 keşif · 1 gerilim · 2 dövüş · 3 patron. Hepsi aynı anda, aynı saatte başlar; yalnız sesleri açılıp kısılır,
 bu yüzden geçişler ritimden kopmaz. Durum her 0,15 sn'de bir okunur:
   patron  : bossFightOn() (59b) doğru
   dövüş   : 12 m içinde saldırgan 3+ düşman ya da seçkin, son 3 sn'de vurdun/vuruldun
   gerilim : 18 m içinde saldırgan düşman ya da dövüş yeni bitti
   keşif   : geri kalan; kasaba, açık dünya (Z.world) ve dinlenme taşı (457) kendi müziğinde kalır.
 Yukarı anında, aşağı gecikmeli (dövüş→gerilim 5 sn, gerilim→keşif 7 sn).
 Hazır olana dek ve "klasik" seçilince eski müzik (59/59b/76_r1) aynen çalar. Düşük kalitede (LOW) klasik.
 Dosyalar gelmezse (tek dosya dışa aktarımı, ağ hatası) sessizce klasikte kalır.
 Ayar: SET.mus603 'klasik' (varsayılan, Emre 2026-12-23) | 'katmanli'. Yalnız düğmeyle yazılır: seçim yapmamış oyuncuda alan boştur, klasik çalar
 ve katmanlı dosyalar (603, 736) hiç indirilmez. Gürlük: AU.mus10 üzerinden müzik kaydırıcısına bağlı. */
const KM603=(()=>{
 const PAD=.5,LEN=24,FILES=[0,1,2,3].map(i=>'@assets/muzik/kat603_'+i+'.mp3');
 const MIX={off:[0,0,0,0],explore:[1.4,0,0,0],tension:[1,1,0,0],combat:[.8,1,.9,0],boss:[.5,.7,1,1]};
 const MASTER=.5,HOLD={combat:5,tension:7};
 const S={t:0,tick:0,bufs:null,loading:0,fail:0,src:null,g:null,mg:null,state:'off',want:'off',down:0,lastAct:-99,offT:0,started:0};
 const fn=f=>typeof f==='function';
 const mode=()=>typeof SET!=='undefined'&&SET&&SET.mus603==='katmanli'?'katmanli':'klasik';
 const low=()=>typeof LOW!=='undefined'&&!!LOW;
 function active(){return mode()==='katmanli'&&(!!S.ustOn||!!S.bufs&&!S.fail)&&!low();}/* S.ust: 736 diyar müziği */
 function resting(){return typeof DIN457!=='undefined'&&DIN457&&(DIN457.st===1||DIN457.st===2);}
 function place(){return typeof MODE!=='undefined'&&MODE==='play'&&typeof Z!=='undefined'&&Z&&Z.kind!=='town'&&!Z.world&&typeof SET!=='undefined'&&SET.sound&&!resting();}
 /* ---- durum ---- */
 const RANK={off:0,explore:1,tension:2,combat:3,boss:4};
 function raw(){
  if(!place())return 'off';
  if(fn(typeof bossFightOn!=='undefined'?bossFightOn:null)&&bossFightOn())return 'boss';
  if(typeof P==='undefined'||!P)return 'explore';
  let n=0,elite=0,near=0;
  if(Z.enemies)for(const e of Z.enemies){if(!e||e.dead||e.ally||!e.aggro)continue;const dx=e.x-P.x,dz=e.z-P.z,d2=dx*dx+dz*dz;
   if(d2<324)near=1;if(d2<144){n++;if(e.rar>=2)elite=1;}}
  if(n>=3||elite||S.t-S.lastAct<3)return 'combat';
  if(near)return 'tension';
  return 'explore';
 }
 function decide(dt){
  const r=raw();
  if(r==='off'||RANK[r]>=RANK[S.want]){S.want=r;S.down=0;return r;}
  S.down+=dt;const h=HOLD[S.want]||1.5;
  if(S.down>=h){S.want=RANK[r]<RANK[S.want]-1&&S.want!=='boss'?(S.want==='combat'?'tension':'explore'):r;S.down=0;}
  return S.want;
 }
 /* ---- ses grafiği ---- */
 function load(){
  if(S.bufs||S.loading||S.fail||typeof AU==='undefined'||!AU||!AU.ctx||typeof fetch!=='function')return;
  S.loading=1;const c=AU.ctx;
  Promise.all(FILES.map(p=>fetch(p.slice(1)).then(r=>{if(!r.ok)throw Error(r.status);return r.arrayBuffer();}).then(b=>new Promise((ok,no)=>{const q=c.decodeAudioData(b,ok,no);if(q&&q.then)q.then(ok,no);}))))
   .then(bs=>{if(bs.some(b=>!b||b.duration<PAD+LEN))throw Error('kısa');S.bufs=bs;})
   .catch(()=>{S.fail=1;})
   .finally(()=>{S.loading=0;});
 }
 function out(){return typeof AU!=='undefined'&&AU?(AU.mus10||AU.m):null;}
 function start(){
  const c=AU.ctx;if(S.src||!S.bufs)return;
  if(!S.mg){S.mg=c.createGain();S.mg.gain.value=MASTER;S.mg.connect(out());S.g=S.bufs.map(()=>{const g=c.createGain();g.gain.value=0;g.connect(S.mg);return g;});}
  const when=c.currentTime+.06,src=[];
  try{for(let i=0;i<S.bufs.length;i++){const s=c.createBufferSource();src.push(s);s.buffer=S.bufs[i];s.loop=true;s.loopStart=PAD;s.loopEnd=PAD+LEN;s.connect(S.g[i]);s.start(when,PAD);}}
  catch(e){for(const s of src){try{s.stop();}catch(_){}try{s.disconnect();}catch(_){}}throw e;}
  S.src=src;S.started=1;
 }
 function stop(){if(!S.src)return;for(const s of S.src){try{s.stop();}catch(e){}try{s.disconnect();}catch(e){}}S.src=null;S.offT=0;}
 function mix(st){
  const c=AU.ctx,v=MIX[st]||MIX.off,now=c.currentTime;
  for(let i=0;i<4;i++){const g=S.g[i].gain,up=v[i]>g.value;g.setTargetAtTime(v[i],now,up?(st==='boss'?.35:.6):1.4);}
 }
 function classicBoss(on){
  try{if(typeof MU6==='undefined'||!MU6||!MU6.b||!MU6.bOn)return;const c=AU.ctx;
   if(on){if(MU6.k603){clearTimeout(MU6.k603);MU6.k603=0;}if(MU6.b.paused){MU6.b.play().catch(()=>{});}if(MU6.bg)MU6.bg.gain.setTargetAtTime(.5,c.currentTime,.5);}
   else{if(MU6.bg)MU6.bg.gain.setTargetAtTime(0,c.currentTime,.3);if(!MU6.b.paused&&!MU6.k603){const b=MU6.b;MU6.k603=setTimeout(()=>{MU6.k603=0;if(active()&&MU6.bOn&&MU6.b===b)b.pause();},900);}}
  }catch(e){}
 }
 function step(dt){
  if(typeof AU==='undefined'||!AU||!AU.ctx)return;
  if(mode()==='katmanli'&&!low())load();
  const act=active();
  if(!act){if(S.src){if(S.state!=='off')mix('off');S.offT+=dt;if(S.offT>2.5)stop();}classicBoss(true);S.state='off';return;}
  if(S.mg&&fn(typeof volRoute10!=='undefined'?volRoute10:null))volRoute10(S.mg);
  const st=decide(dt);
  if(st==='off'){if(S.src){if(S.state!=='off')mix('off');S.offT+=dt;if(S.offT>4)stop();}S.state='off';return;}
  S.offT=0;if(!S.src)start();
  if(st!==S.state){S.state=st;mix(st);}
  classicBoss(false);
 }
 if(typeof dmusWant==='function'){const _w=dmusWant;dmusWant=function(){return _w.apply(this,arguments)&&!active();};}
 if(typeof ON!=='undefined'){
  ON.add('hit',()=>{S.lastAct=S.t;},-120,'km603');
  ON.add('hurt',()=>{S.lastAct=S.t;return undefined;},-999,'km603');
 }
 if(typeof XTICK!=='undefined')XTICK.push(dt=>{S.t+=dt;S.tick+=dt;if(S.tick<.15)return;const d=S.tick;S.tick=0;try{S.ustOn=!!(S.ust&&S.ust(d));if(S.ustOn){if(S.src){mix('off');S.state='off';stop();}classicBoss(false);}else step(d);}catch(e){}});
 /* ---- ayar satırı ---- */
 if(typeof setHTML==='function'){const _sh=setHTML;setHTML=function(){
  const v=mode(),b=(x,t)=>`<button class="btn sm${v===x?' pri':''}" data-mus603="${x}">${t}</button>`;
  return _sh.apply(this,arguments)+`<div class="clw"><div class="row">${T16('Zindan müziği','Dungeon music')} ${b('katmanli',T16('katmanlı','layered'))}${b('klasik',T16('klasik','classic'))}</div></div>`;};}
 if(typeof document!=='undefined'&&document.addEventListener)document.addEventListener('click',ev=>{
  const t=ev.target&&ev.target.closest&&ev.target.closest('[data-mus603]');if(!t)return;
  SET.mus603=t.dataset.mus603;saveSet();try{if(fn(typeof dmusSync!=='undefined'?dmusSync:null))dmusSync();}catch(e){}if(typeof renderPanel==='function')renderPanel();
 });
 return {S,MIX,PAD,LEN,raw,decide,step,active,mode};
})();
