/* 580 · Ashbelow. Contact sounds use the already-resolved local combat callbacks.
   A cache miss falls through synchronously: decoding never replays an old action.
   Configuration and assets: tools/ash580.py and assets/ash580/CREDITS.md. */
const SND580=(()=>{
 const table={ /* SPRITES580 */
  d01:["temas_tok","contact_confirm",[18240,18240,18240]],
  d02:["kesik_sert","blade_heavy_confirm",[23040,23040,23040]],
  d03:["kemik_catlama","bone_break",[22080,22080,22080]],
  d04:["ezme","heavy_crush_confirm",[30240,30240,30240]],
  d05:["tas_parcalanma","stone_break",[35520,35520,35520]],
  d06:["zirh_darbe","armor_confirm",[21600,21600,21600]],
  d07:["kalkan_blok","shield_block",[19200,19200,19200]],
  d08:["yikim","ground_slam_confirm",[41280,41280,41280]],
  d09:["patlama","area_heavy_confirm",[42240,42240,42240]],
  d10:["simsek_temasi","witch_lightning_confirm",[25440,25440,25440]],
  d11:["insan_kalin","human_low_recoil",[17435,23611,15787]],
  d12:["insan_kadin","human_female_recoil",[39368,48000,48000]],
  d13:["yaratik_irkilme","creature_heavy_recoil",[18873,19260,20707]],
  d14:["yaratik_ofke","creature_rage_on_enter",[52504,49850,37423]],
  e01:["kilicin_hukmu","knight_combo_heavy",[23923,27418,25805,29030,25267]],
  e02:["zirh_yarilmasi","armor_break_confirm",[34603,39658,37325,41990,36547]],
  e03:["kemik_ezilmesi","bone_crush_confirm",[30331,34762,32717,36806,32035]],
  e04:["kuzgun_kesigi","execution_final_hit",[39302,45043,42394,47693,41510]],
  e05:["duvar_cokusu","masonry_destroyed",[51264,58752,55296,62208,54144]],
  e06:["boss_yersarsintisi","boss_ground_impact",[49555,56794,53453,60134,52339]],
  e07:["kalkan_kirilisi","guard_break",[33749,38678,36403,40954,35645]],
  e08:["yildirim_yargisi","witch_lightning_finisher",[43147,49450,46541,52358,45571]],
  e09:["kor_patlamasi","witch_fire_heavy_impact",[46138,52877,49766,55987,48730]],
  e10:["yaratik_hiddeti","creature_rage_on_enter",[58954,67565,63590,71539,62266]],
  w01:["kor_atimi","fire_cast",[25334,27562,31181,28954,29789]],
  w02:["alev_isabeti","fire_direct_confirm",[33197,36115,40858,37939,39034]],
  w03:["yanma_dongusu","burn_sustain",[105269,114523,129562,120307,123778]],
  w04:["cehennem_kivilcimi","inferno_finisher",[152006,165370,187085,173722,178733]],
  w05:["kivilcim_oku","spark_confirm",[22714,24710,27955,25958,26707]],
  w06:["zincir_simsek","chain_lightning",[36691,39917,45158,41933,43142]],
  w07:["gok_gurultusu","thunder_ultimate",[181272,197208,223104,207168,213144]],
  w08:["buz_halkasi","frost_nova",[50669,55123,62362,57907,59578]],
  w09:["kar_firtinasi","blizzard_cast",[131914,143510,162355,150758,155107]],
  w10:["isinlanma","teleport_arrive",[41059,44669,50534,46925,48278]],
  /* END580 */
 };
 // Recorded impacts: CC0 material/performer textures. Unchanged cue IDs and sprite offsets.
 const recorded=new Set(['d03','d04','d05','d06','d08','d09','e01','e02','e03','e04','e05','e06','e07']);
 const gains={
  d01:.65,d02:.70,d03:.62,d04:.74,d05:.43,d06:.62,d07:.72,d08:.77,d09:.72,d10:.65,
  d11:.45,d12:.44,d13:.36,d14:.39,e01:.79,e02:.70,e03:.71,e04:.71,e05:.52,e06:.74,
  e07:.74,e08:.72,e09:.76,e10:.57,w01:.46,w02:.68,w03:.27,w04:.75,w05:.64,w06:.68,
  w07:.64,w08:.59,w09:.51,w10:.53
 };
 const debounce={impact:.075,shield:.12,release:.075,voice:1.14,prop:.24,large:.185,burn:1.8,storm:.44};
 const common=['d07','e07','d13','d14','d05','e05','e06','e10'];
 const priority={
  sovalye:['d01','d02','e01','d04','d03','d06','d11','e04','d08','d09','e02','e03'],
  cadi:['w05','w01','w02','w03','d12','w08','w06','d10','e08','w10']
 };
 const long=id=>id==='w04'||id==='w07'||id==='w09';
 const state=new WeakMap(),casts=new WeakMap(),deaths=new WeakMap(),burning=new WeakMap();
 let prefer=null;
 function live(){return SET.ash580!==false&&SET.sound&&+SET.sfxVol>0&&+SET.impact>0&&
  AU.m&&AU.ctx?.state==='running'&&MODE==='play'&&P&&!P.dead&&!!priority[P.cls]&&
  (Z?.kind==='dungeon'||Z?.kind==='map')&&!NET.cosm&&!NET.tg&&audible10();}
 function bank(c){
  let b=state.get(c);if(b)return b;
  const bus=c.createGain();bus.connect(AU.m);
  b={c,bus,pcm:new Map(),size:0,wait:new Set(),queue:[],workers:0,retry:{},playing:new Set(),
     last:{},takes:{},count:{},skipped:0,miss:0,peak:0,held:0,candidate:null,stamp:0};
  state.set(c,b);return b;
 }
 function rebalance(b){
  let sum=0;for(const voice of b.playing)sum+=voice.gain;
  // Every encoded master is verified below 0.85 peak. Limit the summed bus
  // BEFORE the normal SFX gain and master compressor; no new output path.
  const t=b.c.currentTime,g=b.bus.gain,cap=Math.min(1,1.06/Math.max(.01,sum));
  g.cancelScheduledValues(t);
  if(cap<=(b.cap??1))g.setValueAtTime(cap,t);else g.setTargetAtTime(cap,t,.024);
  b.cap=cap;
 }
 async function decode(b,id,ext,folder){
  const row=table[id],url='assets/'+folder+'/'+id+'_'+row[0]+'.'+ext;
  const ac=new AbortController(),timer=setTimeout(()=>ac.abort(),9000);
  try{
   const r=await fetch(url,{signal:ac.signal,credentials:'same-origin'});
   if(!r.ok)throw Error('audio');
   const wave=await b.c.decodeAudioData(await r.arrayBuffer());
   const need=row[2].reduce((a,f)=>a+f+4800,0)/48000;
   if(wave.numberOfChannels!==1||Math.abs(wave.duration-need)>.045)throw Error('short sprite');
   return wave;
  }finally{clearTimeout(timer);}
 }
 async function fetchOne(b,id){
  if(!prefer)prefer=document.createElement('audio').canPlayType('audio/ogg; codecs="vorbis"')?'ogg':'mp3';
  const variant=async folder=>{
   try{return await decode(b,id,prefer,folder);}
   catch(_){return await decode(b,id,prefer==='ogg'?'mp3':'ogg',folder);}
  };
  let audio;
  if(recorded.has(id)){
   try{audio=await variant('heavy589');}
   catch(_){audio=await variant('ash580');}
  }else audio=await variant('ash580');
  const bytes=audio.length*4,limit=(LOW?16:24)*1048576;
  if(bytes>limit)return;
  while(b.size+bytes>limit&&b.pcm.size){
   // Evict occasional cues before the currently equipped casts, even
   // if a slow network completed the basic shot long before the others.
   let first=null;
   for(const k of b.pcm.keys())if(!b.pinned?.has(k)){first=k;break;}
   if(!first){if(!b.pinned?.has(id))return;first=b.pcm.keys().next().value;}
   b.size-=b.pcm.get(first).length*4;b.pcm.delete(first);
  }
  b.pcm.set(id,audio);b.size+=bytes;
 }
 function pump(b){
  while(b.workers<2&&b.queue.length){
   const id=b.queue.shift();b.workers++;
   fetchOne(b,id).catch(()=>{b.retry[id]=Date.now()+30000;}).finally(()=>{
    b.workers--;b.wait.delete(id);pump(b);
   });
  }
 }
 function ask(b,id,front=false){
  if(!table[id]||b.pcm.has(id)||b.wait.has(id)||b.retry[id]>Date.now())return;
  b.wait.add(id);if(front)b.queue.unshift(id);else b.queue.push(id);pump(b);
 }
 const advanced={c_goktasi:['w04','e09'],c_yildirim:['w07'],c_kar:['w09'],c_ejder:['e09']};
 function warm(){
  try{
   if(!live())return;
   const b=bank(AU.ctx);
   b.pinned=new Set(P.cls==='cadi'?['w05','w01','w02','w03','d12','d07','d10','e08']:priority.sovalye);
   for(const key of P.load){
    const ids=advanced[key]||({c_buzhalka:['w08'],c_zincir:['w06'],c_isin:['w10']})[key];
    if(ids)for(const id of ids)b.pinned.add(id);
   }
   for(const id of priority[P.cls])ask(b,id);
   for(const id of common)ask(b,id);
   for(const key of P.load)if(advanced[key])for(const id of advanced[key])ask(b,id);
  }catch(_){}
 }
 function available(id){
  if(!id||!live())return false;
  const b=bank(AU.ctx);
  if(b.pcm.has(id))return true;
  b.miss++;ask(b,id,true);return false;
 }
 function start(id,group='impact'){
  try{
   if(!available(id))return false;
   const c=AU.ctx,b=bank(c),t=c.currentTime;
   if(t-(b.last[group]??-20)<debounce[group]||b.playing.size>=(LOW?4:6)||
      (long(id)&&b.held>=(LOW?1:2))){b.skipped++;return true;}
   if(group==='voice')for(const v of b.playing)if(v.group==='voice'){b.skipped++;return true;}
   const pcm=b.pcm.get(id),durations=table[id][2],index=((b.takes[id]??-1)+1)%durations.length;
   let frame=2400;
   for(let i=0;i<index;i++)frame+=durations[i]+4800;
   // Include codec guard samples but never the adjacent take. Burn is a
   // single 0.64 s excerpt, not an unattended loop or a periodic damage cue.
   const offset=(frame-240)/48000;
   const len=Math.min(durations[index]/48000+.041,id==='w03'?.64:Infinity);
   const amp=gains[id]*Math.min(1,+SET.impact)*(VOL10.ok?1:Math.min(1,+SET.sfxVol));
   const src=c.createBufferSource(),gain=c.createGain();
   src.buffer=pcm;src.loop=false;src.connect(gain);gain.connect(b.bus);
   const level=gain.gain;
   level.setValueAtTime(amp,t);
   level.setValueAtTime(amp,t+len-(id==='w03'?.17:.046));
   level.linearRampToValueAtTime(0,t+len);
   const v={group,src,gain:amp,retire:null};
   v.retire=()=>{
    if(!b.playing.delete(v))return;
    if(long(id))b.held--;src.onended=null;src.disconnect();gain.disconnect();rebalance(b);
   };
   b.playing.add(v);if(long(id))b.held++;
   src.onended=v.retire;
   try{rebalance(b);src.start(t,offset,len);}catch(_){v.retire();return false;}
   b.pcm.delete(id);b.pcm.set(id,pcm);
   b.last[group]=t;b.takes[id]=index;b.count[id]=(b.count[id]||0)+1;b.peak=Math.max(b.peak,b.playing.size);
   return true;
  }catch(_){return false;}
 }
 function reset(){
  const b=AU.ctx&&state.get(AU.ctx);if(!b)return;
  b.candidate=null;b.last={};b.stamp++;
  for(const v of b.playing){try{v.src.stop();}catch(_){}v.retire();}
 }
 function large(id,x,z){
  if(!available(id))return false;
  const b=bank(AU.ctx),d=(P.x-x)**2+(P.z-z)**2;
  if(b.candidate){if(d<b.candidate.d)b.candidate={id,d};return true;}
  b.candidate={id,d};const stamp=b.stamp;
  queueMicrotask(()=>{if(b.stamp!==stamp)return;const pick=b.candidate;b.candidate=null;
   if(pick&&AU.ctx===b.c)start(pick.id,'large');});
  return true;
 }
 function current(s){
  const q=s&&casts.get(s);
  return q&&q.zone===Z&&q.p===P&&q.cls===P.cls&&!s.call&&!s.cosm&&live()?q:null;
 }
 const real=e=>e&&!e.dummy10&&!e.ally&&!e.owner&&e.pvp==null;
 function choose(e,s,o,crit,el){
  const key=s.key,end=e.hp<=0,heavy=!!(s.big||s.combo>=2||o.landing272||o.kb>=5);
  if(P.cls==='cadi'){
   if(key==='c_zincir')return 'w06';
   if(key==='c_goktasi'&&o.cue262)return end?'w04':'e09';
   if(key==='c_ejder'&&o.cue262)return 'e09';
   if(key==='c_atestopu'&&o.cue262&&o.arrow281==='fireball')return 'w02';
   if(key==='c_kivilcim'&&o.cue262&&o.arrow281==='bolt')return end?'e08':heavy?'d10':'w05';
   return null;
  }
  if(!o.cue262)return null;
  if(key==='s_deprem'||o.landing272)return 'd08';
  if(key==='s_gok'||key==='s_kiyamet')return 'd09';
  if(!s.sk?.tags?.includes('melee'))return null;
  const bone=e.d?.rig==='skel',metal=e.armorT>0||(e.res?.phys||0)>=17||/knight|smelter|golem|iron/.test(e.t||'');
  if(metal)return end?'e02':'d06';
  if(bone)return heavy||end?'e03':'d03';
  if(end)return 'e04';
  if(key==='s_yarma')return s.combo>=2?'e01':crit||s.combo===1?'d02':'d01';
  if(key==='s_ezici'||heavy)return 'd04';
  return crit||s.combo===1?'d02':'d01';
 }
 function ensure(){
  try{
   if(!live())return;
   const b=bank(AU.ctx),key=P.cls+':'+P.load.join(',');
   if(b.warmed===key&&b.zone===Z)return;
   b.warmed=key;b.zone=Z;warm();
  }catch(_){}
 }
 const zone=switchZone,init=auInit,refresh=refreshSkillBtns;
 switchZone=function(){reset();const r=zone.apply(this,arguments);ensure();return r;};
 auInit=function(){const r=init.apply(this,arguments);ensure();return r;};
 refreshSkillBtns=function(){const r=refresh.apply(this,arguments);ensure();return r;};
 // A local cast token is issued by useSkill only after validation/payment.
 // No aim, dummy, preview, pet, remote replay or reflected damage can claim it.
 const old={...FOLEY281},begin=cue262.begin;
 cue262.begin=function(s){
  if(s&&!s.call&&!s.cosm&&live()){
   ensure();casts.set(s,{p:P,cls:P.cls,zone:Z});
  }
  return begin.apply(this,arguments);
 };
 const castSound=s=>s.key==='c_atestopu'?'w01':s.key==='c_buzhalka'?'w08':null;
 FOLEY281.ready=function(s){
  return !!(current(s)&&available(castSound(s)))||old.ready.apply(this,arguments);
 };
 FOLEY281.release=function(s){
  const q=current(s),id=q&&castSound(s);
  if(id&&(q.released||start(id,'release'))){q.released=true;return true;}
  return old.release.apply(this,arguments);
 };
 FOLEY281.released=s=>!!casts.get(s)?.released||old.released(s);
 FOLEY281.handled=s=>!!casts.get(s)?.hit||old.handled(s);
 FOLEY281.block=function(s,o){
  return !!(current(s)&&(o?.cue262||s.key==='c_zincir')&&start('d07','shield'))||old.block.apply(this,arguments);
 };
 // At this point dealHit has subtracted a strictly positive total; shields
 // returned earlier. The chosen contact replaces (doesn't stack with) 281/336.
 FOLEY281.contact=function(e,s,o,crit,el){
  const q=real(e)&&current(s),id=q&&choose(e,s,o||{},crit,el);
  if(id){
   if(q.hit)return true;
   if(!q.tried){
    q.tried=true;
    if((id==='e04'||id==='e02'||id==='e08'||id==='w04')&&available(id)){
     deaths.set(e,{id,q,s});q.hit=true;
    }else if(id==='e09')q.hit=large(id,o.fx??e.x,o.fz??e.z);
    else q.hit=start(id);
    if(q.hit)return true;
   }
  }
  return old.contact.apply(this,arguments);
 };
 ON.add('kill',e=>{
  const mark=deaths.get(e);
  if(!mark)return;
  deaths.delete(e);
  if(e.dead&&current(mark.s)===mark.q)start(mark.id);
 },0,'ash580');
 // explode() emits a generic burst just before applying direct damage.
 // Hold it only inside this synchronous call, never pre-fire contact on a miss.
 const blast=explode;
 explode=function(p,direct){
  const q=p?.own==='p'&&p.kind==='fireball'&&p.s?.key==='c_atestopu'&&
   real(direct)&&!direct.dead&&!(direct.shieldT>0)&&current(p.s);
  if(!q||q.tried||!available('w02'))return blast.apply(this,arguments);
  q.defer=p;
  try{return blast.apply(this,arguments);}
  finally{
   q.defer=null;
   if(q.delayed&&!q.hit&&!old.blast(p,p.s.sk.el))sfx('boom');
   q.delayed=false;
  }
 };
 FOLEY281.blast=function(p){
  const q=current(p?.s);
  if(q&&q.defer===p){q.delayed=true;return true;}
  return old.blast.apply(this,arguments);
 };
 const rain=ARCH.rain,dash=ARCH.dash;
 ARCH.rain=function(s){
  const r=rain.apply(this,arguments),q=current(s);
  if(q&&!q.cloud&&(s.key==='c_kar'||s.key==='c_yildirim')){
   q.cloud=true;start(s.key==='c_kar'?'w09':'w07','storm');
  }
  return r;
 };
 ARCH.dash=function(s){
  const q=s?.key==='c_isin'&&current(s),x=q&&P.x,z=q&&P.z;
  const r=dash.apply(this,arguments);
  if(q&&!q.blink&&(P.x!==x||P.z!==z)){q.blink=true;start('w10','release');}
  return r;
 };
 const creature=e=>real(e)&&!!e.d&&!/^(skel|human|construct|knight)$/.test(e.d.rig||'');
 ON.add('preHit',(e,s)=>{
  if(s?.sk?.el!=='fire'||!real(e)||!current(s))return;
  if(e.ail?.ign<=0)burning.set(e,s);else burning.delete(e);
 },-90,'ash580');
 ON.add('hit',(e,s,dmg,crit,o)=>{
  if(!(dmg>0&&e.hp>0)||!real(e))return;
  const q=current(s);if(!q)return;
  if(!q.burn&&burning.get(e)===s&&e.ail?.ign>0){
   burning.delete(e);q.burn=true;start('w03','burn');
  }
  if(!q.recoil&&q.hit&&e.hurt>0&&!e.boss&&creature(e)&&(crit||o?.kb>=5)){
   q.recoil=true;start('d13','voice');
  }
 },-90,'ash580');
 const absorb=surface265.absorb;
 surface265.absorb=function(src,broken){
  const quiet=Z?.kind==='dungeon'&&start(broken?'e07':'d07','shield');
  return absorb.call(this,src,broken,quiet);
 };
 const took=enemyHitPlayer,oldPlay=playS,oldFx=sfx;
 let taking=null,quietVoice=false;
 enemyHitPlayer=function(){
  const prior=taking;taking=live()?P.hp:null;
  try{return took.apply(this,arguments);}finally{taking=prior;}
 };
 // Keep the native hurt mix and its random sample decisions; mute just its
 // previous spoken take if our class-specific recording already owns the voice.
 playS=function(k,v,rate){
  if(quietVoice&&k==='el_hurt')return oldPlay.call(this,k,0,rate);
  return oldPlay.apply(this,arguments);
 };
 sfx=function(k){
  if(k==='hurt'&&taking!==null&&P.hp>0&&P.hp<taking&&start(KADIN431.fem()?'d12':'d11','voice')){
   const prior=quietVoice;quietVoice=true;
   try{return oldFx.apply(this,arguments);}finally{quietVoice=prior;}
  }
  return oldFx.apply(this,arguments);
 };
 const alert=aggro,seen=new WeakSet();
 aggro=function(e){
  const was=e.aggro,r=alert.apply(this,arguments);
  if(!was&&e.aggro&&e.hp>0&&e.rar>=1&&!e.boss&&creature(e)&&live()&&!seen.has(e)&&
     (P.x-e.x)**2+(P.z-e.z)**2<144){
   seen.add(e);start('d14','voice');
  }
  return r;
 };
 const phase=bossPhase,angered=new WeakSet();
 bossPhase=function(e,n){
  const r=phase.apply(this,arguments);
  if(n===2&&real(e)&&e.boss&&!e.dead&&!angered.has(e)&&live()){
   angered.add(e);start('e10','voice');
  }
  return r;
 };
 const prop=breakProp;
 breakProp=function(b){
  const was=b&&b.dead,r=prop.apply(this,arguments);
  if(!was&&b?.dead&&(b.kind==='urn'||b.kind==='sutun499'))start(b.kind==='urn'?'d05':'e05','prop');
  return r;
 };
 const warn=tele;
 tele=function(o){
  if(o?.own==='e'&&o.src?.boss&&o.shape==='circle'&&o.delay===.95&&
     (o.r===3.8||o.r===3.2)&&typeof o.onRes==='function'){
   const resolve=o.onRes,z=Z;
   o.onRes=function(){
    const r=resolve.apply(this,arguments);
    if(Z===z&&!o.src.dead&&live())large('e06',o.x,o.z);
    return r;
   };
  }
  return warn.apply(this,arguments);
 };
 function inspect(){
  const b=AU.ctx&&state.get(AU.ctx);
  return {families:Object.keys(table).length,variants:Object.values(table).reduce((a,d)=>a+d[2].length,0),
   ready:b?[...b.pcm.keys()]:[],pending:b?.wait.size||0,bytes:b?.size||0,active:b?.playing.size||0,
   peak:b?.peak||0,held:b?.held||0,miss:b?.miss||0,skipped:b?.skipped||0,takes:{...b?.takes},count:{...b?.count}};
 }
 // Wounded survivors reuse the short, budgeted recoil and anger takes.
 function wound(e,anger){
  if(!real(e)||e.dead||e.hp<=0||!live()||(e.x-P.x)**2+(e.z-P.z)**2>169)return false;
  return start(anger?'d14':'d13','voice');
 }
 return {inspect,warm,wound};
})();
