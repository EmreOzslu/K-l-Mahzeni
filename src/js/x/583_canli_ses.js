/* 583 · Ashbelow: decisions, field Foley and spatial town sounds.
   New recordings replace only named, confirmed cues. Save/AI/RNG untouched;
   no delayed playback for an action whose sound bank hasn't decoded. */
const LIVE583=(()=>{
 const groups={
  decision:'ui_accept ui_reject ui_locked ui_no_resource ui_cooldown ui_inventory_full ui_error ui_potion_empty ui_notify ui_low_health ui_skill_ready ui_heal',
  interface:'ui_equip ui_unequip ui_loot_common ui_loot_rare ui_gold ui_sell ui_buy ui_quest_update ui_quest_complete ui_panel_open ui_panel_close ui_tab ui_toggle ui_level',
  dungeon:'dg_door_stone dg_gate_iron dg_chest_latch dg_portal dg_checkpoint dg_trap_arm dg_trap_disarm dg_floor_clear dg_elevator dg_ambush',
  city_foley:'city_chain city_wheel city_bell city_door city_gate city_forge city_cart',
  city_foley2:'city_hoof city_footstone city_footwood city_crate city_barrel city_cloth city_paper city_coin',
  city_foley3:'city_trade city_glass city_ceramic city_shop_open city_chest city_rope city_latch',
  city_env:'city_wind city_rain city_fire',
  city_env2:'city_water city_well city_camp',
  city_voice:'crowd_murmur market_call npc_greet npc_reply',
  city_voice2:'npc_question npc_refuse npc_approve npc_effort'
 };
 const lookup=Object.create(null);
 for(const k in groups)for(const id of groups[k].split(' '))lookup[id]=k;
 const bankEnd={decision:45,interface:56,dungeon:81};
 const uiSfx={ui_open:['ui_panel_open','panel'],ui_close:['ui_panel_close','panel'],ui_tab:['ui_tab','panel'],ui_err:['ui_error','decision'],ui_ok:['ui_accept','decision'],warden_release597:['dg_checkpoint','field',.86]};
 const values=new WeakMap(),pin=new Set(['decision','interface']);
 const delay={decision:.31,notice:.85,panel:.125,loot:.13,steps:.23,field:.25,trap:.65,trade:.30,ambient:1.85,voice:3.5};
 const volumes={decision:.46,notice:.49,panel:.30,loot:.42,steps:.24,field:.57,trap:.53,trade:.39,ambient:.43,voice:.57};
 let zone=null,player=null,when=0,airAt=-1,localAt=-1,townPick=0,nearBank=null,warmed=false,explicit=null;
 let scope=null,scopeStarted=false,voc=-1,pref=null,lowWarn=false,cdLast={},nextSet=0;
 const limit=()=>((LOW?24:34)*1048576);
 const city=()=>Z?.kind==='town';
 function live(inWorld=false){
  return SET.live583!==false&&SET.sound&&+(SET.sfxVol??1)>0&&audible10()&&AU.m&&AU.ctx?.state==='running'&&
   (!inWorld||(MODE==='play'&&P&&!P.dead&&Z&&!NET.cosm&&!NET.tg&&!SHIP176.active&&!IN27.on));
 }
 function mixer(c){
  let m=values.get(c);if(m)return m;
  const bus=c.createGain(),silent=c.createGain();bus.connect(AU.m);silent.gain.value=0;
  m={c,bus,silent,active:new Set(),wait:new Set(),queue:[],loading:0,pcm:new Map(),bytes:0,
   retry:{},last:{},take:{},count:{},fallback:{},max:0,mostLoading:0,err:{},serial:0};
  values.set(c,m);return m;
 }
 function parse(body,k){
  if(!body||body.version!==1||body.sampleRate!==24000||!body.families||!body.sprites)throw Error('manifest');
  const file=k.startsWith('city_')?'city':k;
  if(body.sprites.ogg!==file+'.ogg'||body.sprites.mp3!==file+'.mp3')throw Error('format');
  const expected=groups[k].split(' '),ranges=[];
  if(Object.keys(body.families).length!==expected.length)throw Error('count');
  for(const id of expected){
   const cues=body.families[id];
   if(!Array.isArray(cues)||cues.length!==7)throw Error('variants');
   for(const q of cues){
    if(![q.start,q.duration,q.peak,q.rms].every(Number.isFinite)||q.start<0||q.duration<.09||q.duration>6.55||q.peak<=0||q.peak>.99||q.rms<=0||q.rms>q.peak)throw Error('bounds');
    ranges.push([q.start,q.start+q.duration]);
   }
  }
  ranges.sort((a,b)=>a[0]-b[0]);
  for(let i=1;i<ranges.length;i++)if(ranges[i][0]<ranges[i-1][1]+.021)throw Error('overlap');
  const end=ranges.at(-1)[1];
  if(end>(bankEnd[k]||48))throw Error('bank size');
  return {book:body.families,sprites:body.sprites,end};
 }
 async function bytes(path,json=false){
  const ctrl=new AbortController(),t=setTimeout(()=>ctrl.abort(),10000);
  try{
   const res=await fetch(path,{credentials:'same-origin',redirect:'error',signal:ctrl.signal});
   if(!res.ok||+(res.headers.get('content-length')||0)>(json?32768:2097152))throw Error('fetch');
   const data=json?await res.text():await res.arrayBuffer();
   if((json?data.length:data.byteLength)>(json?32768:2097152))throw Error('asset size');
   return json?JSON.parse(data):data;
  }finally{clearTimeout(t);}
 }
 function prune(m,size){
  while(m.bytes+size>limit()){
   let drop=null;for(const [k,v] of m.pcm)if(!pin.has(k)&&v.uses===0){drop=k;break;}
   if(!drop)return false;
   m.bytes-=m.pcm.get(drop).size;m.pcm.delete(drop);
  }
  return true;
 }
 async function readBank(m,k){
  const base='assets/live583/'+k+'/',data=parse(await bytes(base+'manifest.json',true),k);
  if(!pref)pref=document.createElement('audio').canPlayType('audio/ogg; codecs="vorbis"')?'ogg':'mp3';
  let pcm;
  async function decode(ext){
   const raw=await bytes(base+data.sprites[ext]);
   const DC=window.OfflineAudioContext||window.webkitOfflineAudioContext;
   const decoder=DC?(m.decoder||(m.decoder=new DC(1,1,24000))):m.c;
   const a=await decoder.decodeAudioData(raw);
   if(a.numberOfChannels!==1||a.duration<data.end-.025||a.duration>data.end+.45||a.sampleRate>96000)throw Error('PCM length');
   return a;
  }
  try{pcm=await decode(pref);}catch(_){pcm=await decode(pref==='ogg'?'mp3':'ogg');}
  const size=pcm.length*4;
  if(!prune(m,size)){m.retry[k]=Date.now()+1800;return;}
  m.bytes+=size;m.pcm.set(k,{...data,pcm,size,uses:0});
 }
 function pump(m){
  while(m.loading<2&&m.queue.length){
   const k=m.queue.shift();m.loading++;m.mostLoading=Math.max(m.mostLoading,m.loading);
   readBank(m,k).catch(()=>{m.retry[k]=Date.now()+90000;m.err[k]=(m.err[k]||0)+1;}).finally(()=>{
    m.loading--;m.wait.delete(k);pump(m);
   });
  }
 }
 function ask(m,k,front=false){
  if(!groups[k]||m.pcm.has(k)||m.wait.has(k)||m.retry[k]>Date.now())return;
  m.wait.add(k);
  if(front)m.queue.unshift(k);else m.queue.push(k);
  pump(m);
 }
 function cap(m){
  let sum=0;for(const v of m.active)sum+=v.amp;
  const g=m.bus.gain,c=m.c,t=c.currentTime,newGain=Math.min(1,.69/Math.max(.01,sum));
  g.cancelScheduledValues(t);g.setValueAtTime(newGain,t);
 }
 function halt(m,accept=()=>true){
  if(!m)return;
  for(const v of m.active)if(accept(v)){try{v.src.stop();}catch(_){}v.end();}
 }
 function point(pos){
  if(!pos)return [1,0];
  const dx=pos.x-P.x,dz=pos.z-P.z,d=Math.hypot(dx,dz),r=pos.range||13;
  if(d>=r)return [0,0];
  const ax=camera.matrixWorld.elements,pan=clamp((dx*ax[0]+dz*ax[2])/Math.max(3,d),-.72,.72);
  return [(1-d/r)**1.4,pan];
 }
 const spoken=()=>performance.now()<voc||VOCUR||DLG.on||IN27.on||SHIP176.active;
 function emit(id,type='notice',gain=1,pos=null){
  try{
   const k=lookup[id],world=k?.startsWith('city_')||k==='dungeon'||pos!=null;
   if(!k||!live(world))return false;
   const speech=type==='voice',ambient=type==='ambient',bed=ambient||type==='steps';
   if(speech&&(spoken()||PANEL||!city()))return false;
   if(ambient&&(PANEL||spoken()))return false;
   const [atten,pan]=point(pos);if(atten<.035)return false;
   const c=AU.ctx,t=c.currentTime,m=mixer(c),b=m.pcm.get(k);
   if(!b){ask(m,k,true);m.fallback[id]=(m.fallback[id]||0)+1;return false;}
   let ambientN=0;
   for(const v of m.active)if(v.type==='ambient')ambientN++;
   if((t-(m.last[type]??-99)<delay[type])||(speech&&m.speech)||(ambient&&ambientN>=(LOW?1:2)))return true;
   const max=LOW?4:6;
   if(m.active.size>=max&&!bed&&!speech){
    const low=[...m.active].find(v=>v.type==='ambient'||v.type==='steps');
    if(low){try{low.src.stop();}catch(_){}low.end();}
   }
   if(m.active.size>=max)return true;
   const cuts=b.book[id],i=((m.take[id]??-1)+1)%cuts.length,q=cuts[i];
   const len=Math.min(q.duration,speech?1.32:ambient?4.4:Infinity,b.pcm.duration-q.start);
   if(!(len>.06))return false;
   const src=c.createBufferSource(),v=c.createGain(),st=pos&&c.createStereoPanner?c.createStereoPanner():null;
   const amp=Math.max(0,Math.min(.85,gain*atten*volumes[type]))*(VOL10.ok?1:Math.min(1,+SET.sfxVol));
   src.buffer=b.pcm;src.loop=false;src.connect(v);
   if(st){st.pan.value=pan;v.connect(st);st.connect(m.bus);}else v.connect(m.bus);
   const g=v.gain,fade=speech||ambient?.12:.026;
   g.setValueAtTime(0,t);g.linearRampToValueAtTime(amp,t+(ambient?.17:.007));
   g.setValueAtTime(amp,t+Math.max(.018,len-fade));g.linearRampToValueAtTime(0,t+len);
   const mark={type,src,amp,end:null};
   mark.end=()=>{
    if(!m.active.delete(mark))return;
    b.uses--;if(m.speech===mark)m.speech=null;src.onended=null;
    src.disconnect();v.disconnect();if(st)st.disconnect();cap(m);
   };
   src.onended=mark.end;b.uses++;m.active.add(mark);cap(m);
   try{src.start(t,q.start,len);}catch(_){mark.end();return false;}
   m.pcm.delete(k);m.pcm.set(k,b);if(speech)m.speech=mark;
   m.last[type]=t;m.take[id]=i;m.count[id]=(m.count[id]||0)+1;m.max=Math.max(m.max,m.active.size);
   return true;
  }catch(_){return false;}
 }
 function positional(id,type,pos,range=13,gain=1){
  return emit(id,type,gain,{x:pos.x,z:pos.z??pos.y,range});
 }
 function warm(){
  if(!live())return;
  const m=mixer(AU.ctx);
  for(const k of pin)ask(m,k);
  if(live(true))ask(m,city()?'city_voice':'dungeon');
 }
 function ready(id){const m=AU.ctx&&values.get(AU.ctx);return !!m?.pcm.has(lookup[id]);}
 function clearWorld(){
  const m=AU.ctx&&values.get(AU.ctx);
  halt(m,v=>v.type==='ambient'||v.type==='voice'||v.type==='steps'||v.type==='field'||v.type==='trap');
  when=0;airAt=-1;localAt=-1;nearBank=null;explicit=null;lowWarn=false;cdLast={};
 }
 function silent(fn,self,args){
  const m=mixer(AU.ctx),out=AU.m,rv=AU.rv;AU.m=m.silent;AU.rv=m.silent;
  try{return fn.apply(self,args);}finally{AU.m=out;AU.rv=rv;}
 }
 function scoped(map,fn,self,args){
  const before=scope,started=scopeStarted;scope=map;scopeStarted=false;
  try{return fn.apply(self,args);}finally{scope=before;scopeStarted=started;}
 }
 const baseSfx=sfx;
 sfx=function(k){
  const rule=scope?.[k]||uiSfx[k];
  if(rule&&(scope?.[k]&&scopeStarted||emit(...rule))){
   if(scope?.[k])scopeStarted=true;
   return silent(baseSfx,this,arguments);
  }
  if((k==='step'||k==='gallop')&&city()&&live(true)){
   const wood=inside();
   if(emit(P.riding||k==='gallop'?'city_hoof':wood?'city_footwood':'city_footstone','steps',.72))return silent(baseSfx,this,arguments);
  }
  return baseSfx.apply(this,arguments);
 };
 const hudKeys={Space:0,Digit1:1,Digit2:2,Digit3:3,Digit4:4};
 function keyRequest(i){
  if(!live(true)||PANEL||i<0||i>4)return;
  const k=P.load[i];explicit={i,p:P,z:Z,time:performance.now()+520};
  if(!k){if(nextLocked(i))emit('ui_locked','decision');return;}
  if(city()){emit('ui_reject','decision',.76);return;}
  if((P.cds[k]||0)>.10)emit('ui_cooldown','decision',.80);
 }
 document.addEventListener('pointerdown',e=>{
  if(!e.isTrusted)return;const b=e.target?.closest?.('#s0,#s1,#s2,#s3,#s4');
  if(b&&!b.disabled)keyRequest(+b.id[1]);
 },true);
 addEventListener('keydown',e=>{
  if(e.isTrusted&&!e.repeat&&!e.target?.matches?.('input,textarea,[contenteditable]')&&e.code in hudKeys)keyRequest(hudKeys[e.code]);
 },true);
 const skill=useSkill,payment=pay;
 useSkill=function(i){
  const yer=ON.first('skillYerine',i);if(yer!==undefined)return yer;
  const liveNow=live(true),p=liveNow?P:null,old=p?.noMana||0;
  const r=skill.apply(this,arguments);
  if(!r&&p===P&&p&&(P.noMana||0)>Math.max(old,.99)&&
     (!explicit||explicit.p===p&&explicit.z===Z&&explicit.i===i&&performance.now()<explicit.time)){
   explicit=null;emit('ui_no_resource','decision');
  }
  return r;
 };
 pay=function(cost){
  if(!live(true))return payment.apply(this,arguments);
  const r=scoped({ui_err:['ui_no_resource','decision']},payment,this,arguments);
  // Craft 54's pay() shares this path but reports false without a sound.
  if(r===false)emit('ui_no_resource','decision');
  return r;
 };
 const gated=gateMsg27,unlocked=gateShow27;
 gateMsg27=function(){
  return scoped({ui_close:['ui_locked','decision']},gated,this,arguments);
 };
 gateShow27=function(){return scoped({ui_open:['ui_notify','notice']},unlocked,this,arguments);};
 const emptyFlask=flask;
 flask=function(i){
  if(!live(true)||i<0||i>1)return emptyFlask.apply(this,arguments);
  const old=P.fl[i],map=i===0?{drink:['ui_heal','notice'],pick:['ui_heal','notice']}:{drink:['ui_accept','decision',.70],pick:['ui_accept','decision',.70]};
  const r=scoped(map,emptyFlask,this,arguments);
  if(old<1)emit('ui_potion_empty','decision');
  else if(i===0&&P.fl[i]===old&&P.hp>=ST.maxHp-1)emit('ui_reject','decision',.75);
  return r;
 };
 const ground=pickup,all=pickAll;
 pickup=function(o,manual){
  if(!live(true)||!o)return ground.apply(this,arguments);
  if(o.kind==='item'&&(o.it.kind==='charm'?charmCnt()>=CHARM_MAX:invCnt()>=INV_MAX)){
   const warn=Z.ground.includes(o)&&(manual||!P.fullWarn);const r=ground.apply(this,arguments);if(warn)emit('ui_inventory_full','decision');return r;
  }
  if(o.kind==='gold')return scoped({gold:[city()?'city_coin':'ui_gold','loot',.72]},ground,this,arguments);
  if(o.kind==='item'||o.kind==='mat'||o.kind==='cur'||o.kind==='orb'){
   let id='ui_loot_common';
   if(o.kind==='item'&&(o.it.rar>=2||o.it.kind==='charm')||o.kind==='cur'&&/^(exalt|divine|vaal)$/.test(o.ck))id='ui_loot_rare';
   if(o.kind==='orb'&&o.ot!=='mana'&&P.hp<ST.maxHp-1)id='ui_heal';
   return scoped({pick:[id,id==='ui_heal'?'notice':'loot',manual?.94:.70]},ground,this,arguments);
  }
  return ground.apply(this,arguments);
 };
 pickAll=function(){
  const empty=live(true)&&!Z.ground.some(o=>(o.x-P.x)**2+(o.z-P.z)**2<49);
  const r=all.apply(this,arguments);
  if(empty)emit('ui_reject','decision',.83);
  return r;
 };
 const item=itemAction,quick=quickAct,smart=smartEquip,sell=sellJunk,currency=applyCurrency;
 itemAction=function(a){
  const p=live(true)?P:null,it=SEL?.it,slot=SEL?.slot,gold=p?.gold,sz=p?.inv?.length;
  if(!p||!it||typeof a!=='string')return item.apply(this,arguments);
  if(a==='sell'&&it.lock){const r=item.apply(this,arguments);emit('ui_locked','decision');return r;}
  if((a==='uneq'||a==='unstash')&&invCnt()>=INV_MAX){const r=item.apply(this,arguments);emit('ui_inventory_full','decision');return r;}
  if(a==='charm'&&ST.charm<1||a.startsWith('eq:')&&it.cls&&it.cls!==P.cls){const r=item.apply(this,arguments);emit('ui_locked','decision');return r;}
  const r=a==='sell'?scoped({gold:['ui_sell','trade']},item,this,arguments):item.apply(this,arguments);
  if(p!==P)return r;
  if(a.startsWith('eq:')&&p.eq[a.slice(3)]===it||a==='charm'&&p.charms?.includes(it))emit('ui_equip','panel');
  else if(a==='uneq'&&slot&&!p.eq[slot]||a==='unch'&&p.inv.includes(it))emit('ui_unequip','panel');
  else if(a==='sell'&&p.gold===gold&&p.inv.length===sz)emit('ui_reject','decision');
  return r;
 };
 quickAct=function(it){
  if(!live(true)||!P.inv.includes(it))return quick.apply(this,arguments);
  const wasUnknown=it.unid,r=quick.apply(this,arguments);
  if(P.charms.includes(it)||Object.values(P.eq).includes(it))emit('ui_equip','panel');
  else if(wasUnknown&&!it.unid)emit('ui_accept','decision',.76);
  return r;
 };
 smartEquip=function(){
  if(!live(true))return smart.apply(this,arguments);
  const old={...P.eq},r=scoped({smart:['ui_equip','panel']},smart,this,arguments);
  if(Object.keys(P.eq).every(k=>P.eq[k]===old[k]))emit('ui_reject','decision',.78);
  return r;
 };
 sellJunk=function(){
  if(!live(true))return sell.apply(this,arguments);
  const n=P.inv.length,r=scoped({gold:['ui_sell','trade']},sell,this,arguments);
  if(P.inv.length===n)emit('ui_reject','decision',.78);
  return r;
 };
 applyCurrency=function(){
  return scoped({craft:['ui_accept','decision'],curr_x:['ui_accept','decision']},currency,this,arguments);
 };
 const xp=gainXp;
 gainXp=function(){
  return scoped({lvl:['ui_level','notice']},xp,this,arguments);
 };
 const npcBind=bindNpc,settings=bindSet;
 bindNpc=function(B){
  const r=npcBind.apply(this,arguments);
  for(const b of B.querySelectorAll('[data-buy],[data-buym],[data-ex],[data-craft],[data-flask],[data-sellr]')){
   const click=b.onclick;
   if(!click)continue;
   b.onclick=function(){
    if(!live(true)||b.disabled)return click.apply(this,arguments);
    const buy=b.hasAttribute('data-buy'),exchange=b.hasAttribute('data-ex'),sell=b.hasAttribute('data-sellr'),mount=b.hasAttribute('data-buym');
    const expect=buy||mount?'ui_buy':sell?'ui_sell':exchange?'city_trade':'ui_accept';
    const gold=P.gold,inv=P.inv.length,lv=P.flaskLv;
    const before=buy?P.cur[BUY[+b.dataset.buy]?.[0]]||0:0;
    const r=scoped({gold:[expect,'trade'],craft:[expect,'trade'],whinny:[expect,'trade'],lvl:[expect,'trade',.8]},click,this,arguments);
    if(sell&&P.gold>gold)emit(expect,'trade');
    else if(buy&&(P.cur[BUY[+b.dataset.buy]?.[0]]||0)===before)emit('ui_no_resource','decision');
    else if(b.hasAttribute('data-craft')&&P.inv.length===inv&&invCnt()>=INV_MAX)emit('ui_inventory_full','decision');
    else if(b.hasAttribute('data-flask')&&lv>=5&&P.flaskLv===lv)emit('ui_locked','decision');
    return r;
   };
  }
  return r;
 };
 bindSet=function(B){
  const r=settings.apply(this,arguments);
  B.querySelectorAll('[data-set]').forEach(b=>{
   const k=b.dataset.set.split(':')[0],f=b.onclick;
   if(!f||!['rumble','filt','shake','hideNormal','sound','q','pick'].includes(k))return;
   b.onclick=function(){
    const old=SET[k],r=f.apply(this,arguments);
    if(SET[k]!==old)emit('ui_toggle','panel',.84);
    return r;
   };
  });
  return r;
 };
 const townQ=qgTalk10,qevent=qgEvent10,majorCheck=K3qCheck,majorTalk=K3selviTalk;
 qgTalk10=function(k){
  const old=P?.tq10?.[k]?.s||0,r=townQ.apply(this,arguments);
  if(old===0&&P?.tq10?.[k]?.s===1)emit('ui_quest_update','notice');
  return r;
 };
 function readyQs(){
  const q=P?.tq10;if(!q)return 0;
  let n=0;for(const k in q)if(q[k]?.s===2)n++;
  return n;
 }
 qgEvent10=function(){
  const n=readyQs(),r=qevent.apply(this,arguments);
  if(readyQs()>n)emit('ui_quest_complete','notice');
  return r;
 };
 K3qCheck=function(){
  const old=P?.qs?.ready,r=majorCheck.apply(this,arguments);
  if(!old&&P?.qs?.ready)emit('ui_quest_complete','notice');
  return r;
 };
 K3selviTalk=function(){
  const old=P?.qs?.on,r=majorTalk.apply(this,arguments);
  if(!old&&P?.qs?.on)emit('ui_quest_update','notice');
  return r;
 };
 const chest=openChest,vault=openVault,guardChest=openGuardChest,shrine=useShrine;
 openChest=function(it){
  if(!it||it.used)return chest.apply(this,arguments);
  return scoped({chest:[city()?'city_chest':'dg_chest_latch','field']},chest,this,arguments);
 };
 openGuardChest=function(it){
  if(!it||it.used)return guardChest.apply(this,arguments);
  return scoped({chest:['dg_chest_latch','field']},guardChest,this,arguments);
 };
 openVault=function(it){
  if(!it||it.used)return vault.apply(this,arguments);
  return scoped(P?.keys>0?{chest:['dg_chest_latch','field']}:{ui_err:['ui_locked','decision']},vault,this,arguments);
 };
 useShrine=function(it){
  if(!it||it.used)return shrine.apply(this,arguments);
  return scoped({shrine:['dg_checkpoint','field',.82]},shrine,this,arguments);
 };
 const nativeBreak=breakProp,nativeToll=typeof toll557==='function'?toll557:null;
 breakProp=function(o){
  if(!o||o.dead||!city())return nativeBreak.apply(this,arguments);
  const k=o.kind==='barrel'?'city_barrel':o.kind==='crate'?'city_crate':null;
  return k?scoped({break:[k,'field',.78]},nativeBreak,this,arguments):nativeBreak.apply(this,arguments);
 };
 if(nativeToll)toll557=function(){
  return scoped({bell:['city_bell','trap',.91]},nativeToll,this,arguments);
 };
 document.addEventListener('click',e=>{
  if(!city()||!live(true)||!e.isTrusted||!e.target?.closest?.('[data-lock]')||!SEL?.it)return;
  const it=SEL.it,was=it.lock;
  queueMicrotask(()=>{if(city()&&it.lock!==was)emit('city_latch','trade',.70);});
 },true);
 const sit=DIN457.sit;
 DIN457.sit=function(){
  const before=this.st,r=sit.apply(this,arguments);
  if(before!==this.st&&this.st===1)emit('dg_checkpoint','field',.73);
  return r;
 };
 const bossIn=bossRoomEnter,seal=bossSeal,unseal=bossUnseal,gate=typeof openGate557==='function'?openGate557:null,zoneSwitch=switchZone,cageTick=cageTick21,warning=tele;
 bossRoomEnter=function(z){
  const a=z?.lordEnter57,r=bossIn.apply(this,arguments);
  if(!a&&z?.lordEnter57)emit('dg_door_stone','field');
  return r;
 };
 bossSeal=function(z){
  const a=z?.sealed,r=seal.apply(this,arguments);
  if(!a&&z?.sealed)emit('dg_gate_iron','field',.72);
  return r;
 };
 bossUnseal=function(z){
  return z?.sealed?scoped({door:['dg_gate_iron','field']},unseal,this,arguments):unseal.apply(this,arguments);
 };
 if(gate)openGate557=function(z){
  return z?.gateShut557?scoped({door:['dg_gate_iron','field'],chain:['dg_gate_iron','field']},gate,this,arguments):gate.apply(this,arguments);
 };
 const lifts=new WeakSet();
 cageTick21=function(){
  const ride=K21.desc||K21.arr;
  if(city()&&ride&&!lifts.has(ride)&&emit('dg_elevator','field'))lifts.add(ride);
  return cageTick.apply(this,arguments);
 };
 tele=function(o){
  const r=warning.apply(this,arguments);
  if(o?.own==='e'&&!o.src&&o.delay===.8&&o.net===1&&Z?.p499?.traps&&
     Z.p499.traps.some(t=>Math.abs(t.x-o.x)<1.65&&Math.abs(t.y-o.z)<1.65))
   positional('dg_trap_arm','trap',o,10,.86);
  return r;
 };
 switchZone=function(z){
  const before=Z;
  const r=zoneSwitch.apply(this,arguments);
  if(Z!==before){
   clearWorld();seenAmbush=new WeakSet();lastBuilding=city()?inside():null;seenFloor=null;
   if(live()){
    warm();
    if(before&&Z&&!city()&&!K21.desc){const m=mixer(AU.ctx);if(!m.active.size||m.c.currentTime-(m.last.field??-99)>.22)emit('dg_portal','field',.75);}
   }
  }
  return r;
 };
 let seenFloor=null;
 ON.add('kill',e=>{
  if(!live(true)||city()||Z===seenFloor||!e?.dead||e.pvp!=null||e.ally||e.dummy10)return;
  if(e.boss||e.lord||e.bekci268||e===Z.g557?.e){seenFloor=Z;emit('dg_floor_clear','notice');}
 },-99,'live583');
 // Natural snippets belong to unvoiced townsfolk only. The written line,
 // game timing and native dialogue/audible narration always keep priority.
 const talk=talk29,answer=answer29,bark=greet21,line=line28,npc=openNpc,vo=voPlay;
 function voiced(){
  const m=AU.ctx&&values.get(AU.ctx);
  halt(m,v=>v.type==='voice'||v.type==='ambient');
 }
 voPlay=function(){
  voc=performance.now()+1400;voiced();return vo.apply(this,arguments);
 };
 talk29=function(o){
  const old=HK29.talk,r=talk.apply(this,arguments);
  if(HK29.talk===o&&old!==o&&o?.kind!=='kid'&&o?.vis!==false)positional('npc_greet','voice',o,7,.86);
  return r;
 };
 answer29=function(k){
  const o=HK29.talk,r=answer.apply(this,arguments);
  if(o&&HK29.talk===o&&k!=='x'&&o.kind!=='kid'){
   const id=k==='sir'?(o.trait==='agzisiki'||o.kind==='ref'?'npc_refuse':'npc_approve'):'npc_reply';
   positional(id,'voice',o,7,.78);
  }
  return r;
 };
 greet21=function(K){
  const r=bark.apply(this,arguments);
  if(K?.r?.root&&K21.keep.includes(K))positional('npc_greet','voice',K.r.root.position,8,.69);
  return r;
 };
 line28=function(){
  const r=line.apply(this,arguments),o=SZ28.who===1?SZ28.b:SZ28.a;
  if(SZ28.on&&o&&o.kind!=='kid'){
   const raw=SZ28.lines?.[SZ28.i]||'';
   positional(raw.trim().endsWith('?')?'npc_question':'npc_reply','voice',o,8,.65);
  }
  return r;
 };
 openNpc=function(k){
  const id=k==='stash'?'city_chest':k==='smith'||k==='alch'||k==='gam'?'city_shop_open':null;
  return city()&&id?scoped({ui_open:[id,'trade',.78]},npc,this,arguments):npc.apply(this,arguments);
 };
 function inside(){
  if(Z!==TOWN||!P||!Z.k21)return null;
  for(const b of KB21)if(inside21(b,P.x,P.z))return b;
  return null;
 }
 const smith={bellows:'city_fire',quench:'city_water',work:'npc_effort'};
 const strike=strike21,tlSound=tlSfx10;
 strike21=function(K){
  const q=K?.st[K.ci],pos=q&&{x:q[3],z:q[4]};
  if(!pos||!city()||!positional('city_forge','ambient',pos,14,.89))return strike.apply(this,arguments);
  const old=tlSfx10;tlSfx10=function(){return silent(tlSound,this,arguments);};
  try{return strike.apply(this,arguments);}finally{tlSfx10=old;}
 };
 const steps7=stepSnd7;
 stepSnd7=function(){
  const m=AU.ctx&&values.get(AU.ctx);
  if(city()&&live(true)&&m&&m.c.currentTime-(m.last.steps??-10)<.12)return silent(steps7,this,arguments);
  return steps7.apply(this,arguments);
 };
 const jobs={han:{shelf:'city_paper',pour:'city_ceramic',wipe:'city_cloth'},
  demir:smith,simya:{stir:'city_glass',shelf:'city_glass',work:'city_ceramic'},
  muhur:{read:'city_paper',write:'city_paper',ritual:'city_paper'},
  carsi:{spin:'city_wheel',count:'city_coin',work:'city_trade'},
  talim:{groom:'city_rope',work:'npc_effort'}};
 let lastBuilding=null,seenAmbush=new WeakSet(),ambushZone=null,ambushN=0;
 function nearWork(){
  let best=null,d=7.5;
  for(const K of K21.keep){
   const p=K.r.root.position;
   if(K.mode!=='work'||!K.act||!K.r.root.visible)continue;
   const k=Math.hypot(P.x-p.x,P.z-p.z);
   if(k<d){d=k;best=K;}
  }
  return best;
 }
 const well=()=>({x:K21.cx,z:K21.cz});
 function localSound(t,b){
  if(t<localAt||K21.desc||K21.arr)return;
  localAt=t+(LOW?4.5:3.3);
  const near=nearWork(),count=++townPick;
  if(Math.hypot(P.x-DOCK29[0][0],P.z-DOCK29[0][1])<12){
   positional('city_water','ambient',{x:DOCK29[0][0],z:DOCK29[0][1]},15,.92);return;
  }
  if(near){
   const id=jobs[near.b.id]?.[near.act];
   if(id){positional(id,id==='npc_effort'?'voice':'ambient',near.r.root.position,9,.84);return;}
  }
  if(Math.hypot(P.x-K21.cx,P.z-K21.cz)<10){
   positional(['city_well','city_wheel','city_chain'][count%3],'ambient',well(),12,.72);return;
  }
  if(b?.id==='carsi'||b?.id==='han'){
   positional(count%4===1?'market_call':'crowd_murmur','ambient',{x:(b.r[0]+b.r[2])/2,z:(b.r[1]+b.r[3])/2},15,.70);return;
  }
  for(const o of Z.emit){
   if(o.k==='fire'&&Math.abs(o.x-P.x)<6&&Math.abs(o.z-P.z)<6){
    positional('city_fire','ambient',o,8,.73);break;
   }
  }
 }
 function cityTick(t){
  const b=inside();
  if(b!==lastBuilding){
   if(lastBuilding||b)emit('city_door','field',.60);
   lastBuilding=b;
  }
  const m=mixer(AU.ctx);
  if(!nearBank||t>=nextSet){
   nextSet=t+3;const nearWell=Math.hypot(P.x-K21.cx,P.z-K21.cz)<13;
   nearBank=nearWell?'city_env2':b?.id==='demir'?'city_foley':b?.id==='han'||b?.id==='simya'?'city_foley3':'city_env';
   ask(m,nearBank);if(!m.pcm.has('city_foley2'))ask(m,'city_foley2');
  }
  localSound(t,b);
  if(t>=airAt&&!b&&!K21.desc&&!K21.arr){
   airAt=t+(LOW?7.5:6.2);
   emit('city_wind','ambient',.50);
  }
 }
 function step(dt){
  if(!live()){
   const m=AU.ctx&&values.get(AU.ctx);if(m?.active.size)halt(m);
   return;
  }
  if(zone!==Z||player!==P){zone=Z;player=P;clearWorld();lastBuilding=city()?inside():null;warmed=false;}
  if(!warmed&&AU.ctx.state==='running'){warmed=true;warm();}
  if(!live(true))return;
  if((PANEL||spoken())&&AU.ctx){const m=values.get(AU.ctx);if(m?.active.size)halt(m,v=>v.type==='voice'||v.type==='ambient');}
  when+=Math.max(0,Math.min(.25,dt||0));
  if(when<.19)return;
  when=0;const t=AU.ctx.currentTime;
  if(city()){cityTick(t);return;}
  if(Z.safe268&&t>=localAt){
   localAt=t+6;
   positional('city_camp','ambient',{x:Z.safe268.x,z:Z.safe268.y},8,.74);
  }
  const amb=Z.p499?.amb;
  if(amb&&(ambushZone!==Z||ambushN!==amb.length)){
   ambushZone=Z;ambushN=amb.length;seenAmbush=new WeakSet();
   for(const a of amb)if(a.done)seenAmbush.add(a);
  }
  if(amb)for(const a of amb)if(a.done&&!seenAmbush.has(a)){
   seenAmbush.add(a);const q=a.r;
   if(q)positional('dg_ambush','trap',{x:q.cx,z:q.cy},16,.94);
   break;
  }
  const hp=P.hp/Math.max(1,ST.maxHp);
  if(hp>.42)lowWarn=false;
  else if(hp<=.23&&hp>0&&!lowWarn){lowWarn=true;emit('ui_low_health','notice',.80);}
  if(PANEL)return;
  for(let i=1;i<5;i++){
   const k=P.load[i];if(!k)continue;
   const now=P.cds[k]||0;
   if(cdLast[k]?.v>0&&now<=0&&cdLast[k].long)emit('ui_skill_ready','notice',.68);
   cdLast[k]=now>.01?{v:now,long:now>=1.8||!!cdLast[k]?.long}:{v:0,long:false};
  }
 }
 const init=auInit;
 auInit=function(){
  const r=init.apply(this,arguments);
  try{warm();}catch(_){}
  return r;
 };
 XTICK.push(step);
 function inspect(){
  const m=AU.ctx&&values.get(AU.ctx);
  return {families:Object.keys(lookup).length,banks:Object.keys(groups).length,
   ready:m?[...m.pcm.keys()]:[],active:m?.active.size||0,peak:m?.max||0,pending:m?.wait.size||0,
   loads:m?.mostLoading||0,bytes:m?.bytes||0,count:{...m?.count},fallback:{...m?.fallback},err:{...m?.err}};
 }
 return {inspect};
})();
