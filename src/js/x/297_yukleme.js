/* 297 · Solo bölge geçişi: önce okunabilir kart, sonra var olan sahne API'si.
   Kart görünürken oyun saati, girdiler, düşmanlar, süreli hasar ve XTICK durur. */
const LOADCARD297=(()=>{
 const cards=new Map(),holdMs=3150;
 const enActs=['Ash Crypt','Muffled Catacombs','Pale Forest','Crimson Foundry','Bone Cathedral'];
 let card,job=null,resumeFrame=false;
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
  n.dataset.destination=d.id;label.textContent=d.caption;title.textContent=d.title;
  lore.textContent=text(m.lore);lore.hidden=!lore.textContent;
  credit.textContent=text(m.credit);credit.hidden=!credit.textContent;
  status.lastElementChild.textContent=T16('Bölge hazırlanıyor…','Preparing the area…');
  n.style.removeProperty('--load-art297');
  if(!m.art)return;
  // Only one destination image, and never leave the player waiting for it.
  const image=new Image();image.decoding='async';image.fetchPriority='low';
  image.onload=()=>{if(job===q)n.style.setProperty('--load-art297','url("'+m.art+'")');};
  image.src=m.art;
 }
 function release(){releaseGfx69();if(typeof IBUF!=='undefined')IBUF.i=-1;INP.lockE=null;INP.padAim=false;}
 const eligible=()=>MODE==='play'&&P&&!P.dead&&Z&&!NET.on&&!Z.pvp&&!GFX69.lost;
 const visible=()=>!document.hidden&&!(typeof landscapeBlock87==='function'&&landscapeBlock87());
 function retire(q,keepFocus=true){
  clearTimeout(q.timer);job=null;node().hidden=true;
  release();resumeFrame=true;
  if(keepFocus&&q.focus?.isConnected&&q.focus!==document.body&&!q.focus.closest('[hidden],.hide'))q.focus.focus({preventScroll:true});
 }
 function finish(q){
  if(job!==q)return;
  if(!eligible()||P!==q.p||Z!==q.z||SLOT!==q.slot){retire(q,false);return;}
  if(!visible()){schedule(q);return;}
  // Leave the native synchronous call chain (including rewards and save) intact.
  // The overlay is hidden before that call, not after it.
  q.commit=true;node().hidden=true;
  try{q.work();}
  catch(e){console.warn('Zone loading',e);msg(T16('Bölge açılamadı. Yeniden dene.','Could not enter the area. Try again.'));}
  finally{retire(q);}
 }
 function schedule(q){
  clearTimeout(q.timer);q.timer=0;q.seen=visible();const ticket=++q.ticket;
  if(!q.seen)return;
  requestAnimationFrame(()=>requestAnimationFrame(()=>{
   if(job!==q||q.ticket!==ticket||!visible())return;
   q.timer=setTimeout(()=>finish(q),holdMs);
  }));
 }
 function queue(d,work){
  const q={p:P,z:Z,slot:SLOT,work,focus:document.activeElement,shown:false,commit:false,ticket:0,timer:0};
  job=q;
  // Some portal calls arrive midway through an already-running update.
  // Paint/freeze only at the next task boundary, after its final native tick.
  queueMicrotask(()=>{
   if(job!==q)return;
   if(!eligible()||P!==q.p||Z!==q.z||SLOT!==q.slot){job=null;return;}
   q.shown=true;release();FGOV.grace=Math.max(FGOV.grace,performance.now()+6500);
   setCopy(d,q);node().hidden=false;node().focus({preventScroll:true});schedule(q);
  });
 }
 const paused=()=>!!job?.shown&&!job.commit&&!NET.on;
 const priorLoop=loop;loop=function(now){
  if(job&&NET.on){retire(job,false);}
  if(paused()){
   if(job.seen!==visible())schedule(job);
   last=now;requestAnimationFrame(loop);return;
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
 return {register};
})();
