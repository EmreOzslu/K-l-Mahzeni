/* 297 · Solo bölge geçişi: sahneyi kart altında kur, ısıt ve çiz.
   Kart görünürken oyun saati, girdiler, düşmanlar, süreli hasar ve XTICK durur. */
const HAZIR297={};/* 754 buradan bağlanır; aşağıdaki dönüş satırı yayın yamasının çıpası */
const LOADCARD297=(()=>{
 const cards=new Map(),enAz=900,holdMs=3150,startMs=12000;
 const startTips=[
  ['İlk mahzene Kül Kalesi meydanındaki Kül Kuyusu’ndan inersin.','Enter the first crypt from the Ash Well in the keep square.'],
  ['Kat Bekçisi’nin sandığı çıkışı açar. İpuçlarını dinlenme taşının defterinden de okuyabilirsin.','The Floor Guard’s chest unlocks the exit. Read more tips in the rest stone journal.'],
  ['Pas Şövalyesi yakın dövüşte, Fırtına Cadısı menzilde güçlü. İlk mahzende ikisinin de ritmini dene.','The Rust Knight excels up close; the Storm Witch at range. Try both styles in the first crypt.']
 ];
 const enActs=['Ash Crypt','Muffled Catacombs','Pale Forest','Crimson Foundry','Bone Cathedral'];
 let card,job=null,resumeFrame=false;
 const artCache297=new Map();let artFlight297=null;
 // Two ready pictures, at most 4 MiB nominal RGBA each. An abandoned request has no job/DOM callbacks.
 function closeArt297(){
  const f=artFlight297;artFlight297=null;if(f){f.image.onload=f.image.onerror=null;f.image.removeAttribute('src');}
 }
 function requestArt297(url,q,show,fail){
  closeArt297();const prior=artCache297.get(url);
  if(prior){artCache297.delete(url);if(prior.complete&&prior.naturalWidth>0){artCache297.set(url,prior);show(prior);return;}}
  const image=new Image(),f={image};artFlight297=f;image.decoding='async';image.fetchPriority='low';
  const finish=ok=>{if(artFlight297!==f)return;artFlight297=null;image.onload=image.onerror=null;
   if(job!==q)return;if(!ok||!image.naturalWidth){fail();return;}
   if(image.naturalWidth*image.naturalHeight<=1048576){artCache297.set(url,image);while(artCache297.size>2)artCache297.delete(artCache297.keys().next().value);}show(image);};
  image.onload=()=>finish(true);image.onerror=()=>finish(false);image.src=GORSEL744.yol(url);
 }

 let prep=null,prepFlight=null;/* prep: 754'ın gerçek hazırlığı {isle(q,canli)→Promise, metin(q), dokun(), bitti()} */
 const text=(x)=>Array.isArray(x)?T16(x[0]||'',x[1]||x[0]||''):'';
 function register(id,data){
  if(!/^(town|dungeon|(?:act|boss|floor)-\d+)$/.test(id)||!data||typeof data!=='object')return false;
  const {art,lore,credit}=data;
  if(art&&!/^assets\/(?:[A-Za-z0-9_-]+\/)*[A-Za-z0-9_-]+\.(?:avif|webp|png|jpg|jpeg)$/i.test(art))return false;
  cards.set(id,{...(art?{art}:{}),...(Array.isArray(lore)?{lore}:{}),...(Array.isArray(credit)?{credit}:{})});return true;
 }
 function destination(kind,f){
  if(kind==='town')return {id:'town',title:T16('Kül Kalesi','Ash Keep'),caption:T16('Kasabaya dönüş','Returning to town')};
  f=clamp(Math.trunc(Number(f)||1),1,MAXFLOOR);
  const act=floorAct(f),ff=floorFF(f),boss=ff===FLOORS_PER_ACT;
  return {id:'floor-'+f,act,boss,title:T16(ACTS[act].n,enActs[act]||ACTS[act].n),
   caption:boss?T16('Patron katı · '+ff,'Boss floor · '+ff):T16(ff+'. kat','Floor '+ff)};
 }
 function node(){
  if(card)return card;
  card=document.createElement('aside');card.id='kmWellLoad297';card.hidden=true;card.tabIndex=-1;
  card.setAttribute('role','dialog');card.setAttribute('aria-modal','true');card.setAttribute('aria-labelledby','loadTitle297');
  card.innerHTML='<i class="loadArt297" aria-hidden="true"></i><div class="loadCopy297"><small></small><h2 id="loadTitle297"></h2><p hidden></p><cite hidden></cite><span role="status"><b aria-hidden="true"></b><em></em></span></div>';
  document.body.append(card);return card;
 }
 function setCopy(d,q){
  const n=node(),c=n.lastElementChild,[label,title,lore,credit,status]=c.children;
  const m=d.id==='town'?cards.get('town')||{}:{...cards.get('dungeon'),...cards.get('act-'+d.act),...(d.boss?cards.get('boss-'+d.act):null),...cards.get(d.id)};
  n.dataset.destination=d.id;n.dataset.start=q.start?'1':'0';label.textContent=d.caption;title.textContent=d.title;
  lore.textContent=text(q.start?startTips[0]:m.lore);lore.hidden=!lore.textContent;q.tip=0;
  credit.textContent=text(m.credit);credit.hidden=!credit.textContent;
  status.lastElementChild.textContent=q.start?T16('Kül Kalesi hazırlanıyor…','Preparing Ash Keep…'):T16('Bölge hazırlanıyor…','Preparing the area…');
  n.style.setProperty('--start-progress297','0%');
  if(prep)prep.metin(q,d,n);
  n.style.removeProperty('--load-art297');
  if(!m.art)return;
  // Preserve the gradient and reuse the two most recent ready pictures.
  requestArt297(m.art,q,()=>n.style.setProperty('--load-art297','url("'+GORSEL744.yol(m.art)+'")'),()=>{credit.hidden=true;});
 }
 function release(){releaseGfx69();if(typeof IBUF!=='undefined')IBUF.i=-1;INP.lockE=null;INP.padAim=false;}
 const eligible=()=>MODE==='play'&&P&&!P.dead&&Z&&!NET.on&&!Z.pvp&&!GFX69.lost;
 const canStart=()=>!NET.on&&!GFX69.lost&&(MODE==='title'||MODE==='create'||MODE==='ship176'&&!SHIP176.active);/* gemi açılışından sonra da kart açılır: yeni oyuncu da hazırlanmış sahneyle başlar */
 const valid=q=>(q.start?(canStart()&&MODE===q.mode):eligible())&&P===q.p&&Z===q.z&&SLOT===q.slot;
 function startProgress(q,now=performance.now()){
  if(!q.start||prep)return;
  const ms=Math.min(startMs,q.elapsed+(q.liveAt!=null?Math.max(0,now-q.liveAt):0));
  const tip=Math.min(startTips.length-1,Math.floor(ms/4000)),pct=Math.min(q.ready?100:95,Math.floor(ms/startMs*100));
  if(q.tip!==tip){q.tip=tip;node().lastElementChild.children[2].textContent=text(startTips[tip]);}
  if(q.pct!==pct){q.pct=pct;node().style.setProperty('--start-progress297',pct+'%');}
 }
 const visible=()=>!document.hidden&&!(typeof landscapeBlock87==='function'&&landscapeBlock87());
 function retire(q,keepFocus=true){
  clearTimeout(q.timer);clearTimeout(q.watch);job=null;if(card)card.hidden=true;closeArt297();if(card)card.style.removeProperty('--load-art297');
  try{if(prep)prep.bitti(q);}catch(e){console.warn('Zone cleanup',e);}finally{release();resumeFrame=true;}
  if(keepFocus&&q.focus?.isConnected&&q.focus!==document.body&&!q.focus.closest('[hidden],.hide'))q.focus.focus({preventScroll:true});
 }
 function duration(q){return q.cut?0:prep?(q.start?4200:2200):q.start?startMs:holdMs;}
 function status(q,tr,en){
  if(job===q)node().querySelector('[role="status"] em').textContent=T16(tr,en);
 }
 function uncover(q,ticket){
  if(job!==q||q.ticket!==ticket||!visible())return;
  // Pick up resources that decoded during the existing display interval.
  // A normal render binds those textures; no waiting on optional downloads.
  if(!q.cut&&!GFX69.lost&&MODE==='play'){
   try{render();}catch(e){console.warn('Zone final covered frame',e);}
  }
  requestAnimationFrame(()=>{if(job===q&&q.ticket===ticket&&visible())retire(q);});
 }
 function waitVisible(q,ticket){
  /* V9-A28: sahne hazırsa sabit süre beklenmez; dokular hâlâ iniyorsa en çok eski süre kadar durur */
  const gecen=q.elapsed+(q.liveAt==null?0:performance.now()-q.liveAt),iner=typeof DOKUQ!=='undefined'&&DOKUQ.n>0;
  if(!prep&&!q.cut&&!q.start&&iner&&gecen<holdMs){q.timer=setTimeout(()=>{if(job===q&&q.ticket===ticket)waitVisible(q,ticket);},120);return;}
  const remain=(!prep&&!q.cut&&!q.start?enAz:duration(q))-gecen;
  q.timer=setTimeout(()=>uncover(q,ticket),Math.max(0,remain));
 }
 function waitPrep(q,ticket){
  if(!prepFlight)return false;
  if(q.prepWait!==ticket){q.prepWait=ticket;prepFlight.then(()=>{if(job===q&&ticket===q.ticket){q.prepWait=null;finish(q);}});}
  return true;
 }
 function finish(q){
  if(job!==q||!visible()){if(job===q)schedule(q);return;}
  if(!q.commit){
   if(waitPrep(q,q.ticket))return;
   if(!valid(q)){retire(q,false);return;}
   q.commit=true;
   try{q.work();}
   catch(e){console.warn('Zone loading',e);retire(q);msg(T16('Bölge açılamadı. Yeniden dene.','Could not enter the area. Try again.'));return;}
   // Do not keep a fixed-duration card over a cinematic that has begun.
   q.cut=!!(IN27.on||PRO10.on||SHIP176.active||K21.desc||document.querySelector('#w4intro.on'));
  }
  const ticket=q.ticket;
  if(q.ready){waitVisible(q,ticket);return;}
  status(q,'İlk kare hazırlanıyor…','Preparing the first frame…');
  // Native switchZone already queues shader/texture warmup after two RAFs.
  // Draw the actual scene/composer under the card, before accepting controls.
  requestAnimationFrame(()=>requestAnimationFrame(()=>requestAnimationFrame(()=>{
   if(job!==q||ticket!==q.ticket||!visible())return;
   if(GFX69.lost){retire(q,false);return;}
   if(prep&&!q.cut&&!q.hazir){/* gerçek hazırlık (754); bitince aynı akış ilk örtülü kareyle sürer */
    // Visibility / orientation can invalidate a preparation ticket while its
    // asynchronous cleanup is still running. Do not overlap global warmups.
    if(waitPrep(q,ticket))return;
    const son=e=>{if(e)console.warn('Zone prepare',e);if(job===q&&ticket===q.ticket){q.hazir=true;finish(q);}};
    const active=()=>job===q&&ticket===q.ticket&&visible()&&!GFX69.lost;
    const flight=Promise.resolve().then(()=>{if(active())return prep.isle(q,active);});
    prepFlight=flight.then(()=>null,e=>e).then(e=>{prepFlight=null;son(e);});return;
   }
   try{if(MODE==='play'||MODE==='ship176')render();}
   catch(e){
    q.drawRetry043=(q.drawRetry043||0)+1;
    if(q.drawRetry043<3){
     status(q,'İlk kare yeniden hazırlanıyor…','Retrying the first frame…');
     requestAnimationFrame(()=>{if(job===q&&ticket===q.ticket&&visible())finish(q);});
    }else{
     console.warn('Zone first covered frame failed after retries',e);retire(q,false);
     msg(T16('Bölge çizilemedi. Görüntü ayarını düşürüp tekrar dene.','Could not draw the area. Try lowering your graphics settings.'));
    }
    return;
   }
   q.ready=true;status(q,'Bölge hazır','Area ready');waitVisible(q,ticket);
  })));
 }
 function schedule(q){
  clearTimeout(q.timer);clearTimeout(q.watch);q.timer=0;
  if(q.liveAt!=null){q.elapsed+=Math.max(0,performance.now()-q.liveAt);q.liveAt=null;}
  q.seen=visible();const ticket=++q.ticket;if(!q.seen)return;
  const watch=()=> {
   if(job!==q||q.ticket!==ticket)return;
   if(!visible()){schedule(q);return;}
   retire(q);msg(T16('Yükleme zaman aşımına uğradı.','Loading timed out.'));
  };
  // Do not spend the scene budget while waiting for the first card paint.
  q.watch=setTimeout(watch,15000);
  // Two painted frames keep the overlay visible even on a slow first build.
  requestAnimationFrame(()=>requestAnimationFrame(()=>{
   if(job!==q||q.ticket!==ticket||!visible())return;
   q.liveAt=performance.now();clearTimeout(q.watch);q.watch=setTimeout(watch,Math.max(0,duration(q)-q.elapsed)+(prep?60000:8500));finish(q);
  }));
 }
 function queue(d,work,startPlayer=null){
  const q={p:P,z:Z,slot:SLOT,work,focus:document.activeElement,shown:false,commit:false,ticket:0,timer:0,
    start:!!startPlayer,mode:MODE,elapsed:0,liveAt:null,watch:0};
  job=q;
  // Some portal calls arrive midway through an already-running update.
  // Paint/freeze only at the next task boundary, after its final native tick.
  queueMicrotask(()=>{
   if(job!==q)return;
   if(!valid(q)){job=null;return;}
   q.shown=true;release();FGOV.grace=Math.max(FGOV.grace,performance.now()+(q.start?startMs+1000:6500));
   if(q.start)try{if(typeof load170==='function'&&on170())load170(startPlayer.cls);}catch(_){}
   try{setCopy(d,q);node().hidden=false;node().focus({preventScroll:true});schedule(q);}
   catch(e){retire(q,false);console.warn('Zone loading card',e);msg(T16('Yükleme ekranı açılamadı. Yeniden dene.','Loading screen failed. Try again.'));}
  });
 }
 const paused=()=>!!job?.shown&&(!NET.on||job.commit)&&!GFX69.lost;
 const priorLoop=loop;loop=function(now){
  if(job&&(GFX69.lost||(!job.commit&&(NET.on||!valid(job))))){retire(job,false);}
  if(paused()){
   if(job.seen!==visible())schedule(job);
   startProgress(job);last=now;requestAnimationFrame(loop);return;
  }
  // A queued rAF can carry a timestamp older than the expensive scene build.
  // Rebase on that frame itself, not performance.now() inside the timer.
  if(resumeFrame){last=now;resumeFrame=false;}
  return priorLoop.apply(this,arguments);
 };
 const priorHit=enemyHitPlayer;enemyHitPlayer=function(){if(!paused())return priorHit.apply(this,arguments);};
 for(const type of ['keydown','keyup','pointerdown','pointerup','touchstart','touchend','click','wheel','contextmenu']){
  addEventListener(type,e=>{
   if(!paused())return;
   if(prep&&(type==='pointerup'||type==='keydown'&&!e.repeat))prep.dokun();
   if(e.cancelable&&!e.ctrlKey&&!e.metaKey)e.preventDefault();e.stopImmediatePropagation();
  },{capture:true,passive:false});
 }
 document.addEventListener('visibilitychange',()=>{if(job?.shown)schedule(job);});
 // Town/return already use a timed portal wipe. At the loading handoff,
 // keep its native protection but don't add a second asynchronous gap.
 const warp=pwarp;pwarp=function(fn){
  if(job?.commit&&!NET.on){P.ifr=Math.max(P.ifr||0,1.4);return fn();}
  return warp.apply(this,arguments);
 };
 const floor=enterFloor,town=goTown,back=returnToDungeon;
 enterFloor=function(f){
  if(job&&!job.commit&&!NET.on)return;
  if(job?.commit||!eligible())return floor.apply(this,arguments);
  if(K21.desc)return;
  const d=destination('dungeon',f),args=arguments,self=this;
  const cage=!K21.go&&K21.cinOn&&SET.k21cin!==false&&Z===TOWN&&K21.cage&&Math.hypot(P.x-K21.cx,P.z-K21.cz)<=11;
  if(cage){
   const r=floor.apply(self,args),desc=K21.desc;
   if(desc&&typeof desc.run==='function'){
    const run=desc.run;desc.run=()=>{if(eligible()&&!job)queue(d,run);};
   }
   return r;
  }
  queue(d,()=>floor.apply(self,args));
 };
 goTown=function(){
  if(job&&!job.commit&&!NET.on)return;
  if(job?.commit||!eligible()||Z===TOWN)return town.apply(this,arguments);
  const args=arguments,self=this;queue(destination('town'),()=>town.apply(self,args));
 };
 returnToDungeon=function(){
  if(job&&!job.commit&&!NET.on)return;
  if(job?.commit||!eligible()||!DZ||Z===DZ)return back.apply(this,arguments);
  const args=arguments,self=this;queue(destination('dungeon',DZ.floor),()=>back.apply(self,args));
 };
 // Run only for menu entry. Character selection itself and the ship prologue remain intact.
 if(typeof startGame==='function'){
  const setup=startGame;
  startGame=function(p,fresh){
   if(job&&!job.commit)return;
   if(SET.startLoad473===false||!canStart()||!classPlayable406(p?.cls))return setup.apply(this,arguments);
   const d=destination('town');
   d.caption=fresh?T16('Yeni oyun','New game'):T16('Kayıttan devam','Continue saved game');
   const args=arguments,self=this;
   queue(d,()=>{const r=setup.apply(self,args),g=SHIP176.active;
    /* gemi açılışı araya girdiyse asıl kurulum onun sonunda koşar: o da kart altında */
    if(g&&g.resume&&!g.kart297){g.kart297=1;const f=g.resume;g.resume=()=>{if(job||!canStart()){f();return;}queue(d,()=>{SHIP176.pass=true;try{f();}finally{SHIP176.pass=false;}},p);};}
    return r;},p);
  };
 }
 HAZIR297.kur=p=>{prep=p;};HAZIR297.is=()=>job;
 /* 940 ara katlar: aynı kart, kendi bölgesi */HAZIR297.kuy=(d,w)=>{if(job&&!job.commit)return false;if(job||!eligible())w();else queue(d,w);return true;};
 return {register};
})();
