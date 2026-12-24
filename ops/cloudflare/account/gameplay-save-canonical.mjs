import {createAccountSaves} from './client.mjs';
const el=(t,txt)=>{const a=document.createElement(t);a.textContent=txt;return a;};
// Module-local, raw-string keyed cache. Never shares across page/account lifetimes.
const rawCache=new Map();
// The catalog keeps at most 16 record objects. Cache validity and tiny delete
// prompt fields of each exact string, never the inventory; weak keys expire with records.
const safeCache=new WeakMap();
function inspect(raw){
 if(typeof raw!=='string'||raw.length>256*1024)return {parsed:JSON.parse(raw)};
 if(rawCache.has(raw))return rawCache.get(raw);
 const item={parsed:JSON.parse(raw)};
 if(rawCache.size>=4)rawCache.delete(rawCache.keys().next().value);
 rawCache.set(raw,item);return item;
}
const safe=r=>{
 if(!r||!Number.isSafeInteger(r.rev)||r.rev<0)return false;
 if(r.data===null)return true;
 if(r.rev===0||typeof r.data!=='string')return false;
 const raw=r.data,known=safeCache.get(r);if(known?.raw===raw)return known.ok;
 let ok=false,name,lvl;
 try{
  const d=inspect(raw).parsed;
  ok=!!(d&&typeof d.cls==='string'&&d.cls&&Number.isSafeInteger(d.lvl)&&d.lvl>0&&
    ['inv','stash'].every(k=>d[k]===undefined||Array.isArray(d[k]))&&
    (d.eq===undefined||(d.eq&&typeof d.eq==='object'&&!Array.isArray(d.eq))));
  if(ok){lvl=d.lvl;name=typeof d.name!=='string'?null:d.name.length<=512?d.name:undefined;}
 }catch{}
 safeCache.set(r,{raw,ok,name,lvl});return ok;
};
const rawComparable=raw=>{
 // Native current working bytes already came from JSON.stringify. Never
 // use this fast path for a different/legacy snapshot or an invalid bridge.
 try{if(typeof raw==='string'&&raw===game?.working?.()){const direct=game.workingComparable?.(raw);if(typeof direct==='string')return direct;}}catch{}
 try{
  const item=inspect(raw);
  if(!Object.hasOwn(item,'normalized')){
   const d=item.parsed;
   // _t is irrelevant to all readers of the parsed snapshot.
   delete d._t;item.normalized=JSON.stringify(d);
  }
  return item.normalized;
 }catch{return null;}
};
// Genuine earned progression is accepted even if the browser does not surface its input device.
const advanced=(a,b)=>{
 try{
  const now=inspect(a).parsed,then=inspect(b).parsed,plus=k=>(Number(now[k])||0)>(Number(then[k])||0);
  return ['lvl','xp','kills','maxFloor','acts','mapsDone'].some(plus);
 }catch{return false;}
};
let cloud, game=window.__kmCloudSaveGame, alive=true, busy=false, checking=false, playing=null, pending=false, creating=null, checkpointOnHide=false;
const entries=new Map(), unsure=new Set();
const toast=el('p','Bulut karakterleri yükleniyor…');toast.setAttribute('role','status');toast.id='ashCloud145Status';
document.querySelector('#bSlots')?.insertAdjacentElement('afterend',toast);
for(const b of document.querySelectorAll('#bSlots,#bNew'))b.disabled=true;
const recovery=window.__kmCloudRecovery145;
const notice=t=>{if(toast.textContent!==t)toast.textContent=t;const status=document.querySelector('#slotO:not(.hide) [role=status],#cErr');if(status&&status.textContent!==t)status.textContent=t;};
const progressNotice=()=>notice(playing?.conflict?'Bulut kaydı başka bir yerde değişti. Bu oturumun taslağı cihazda korunuyor.':navigator.onLine===false?'İnternet yok. İlerleme cihaz taslağında korunuyor.':'Bulut kaydı bekliyor.');
const own=()=>alive&&!!cloud&&!!game;
const scratchId=crypto.randomUUID();
const scratch=(i)=>'km-cloud145-recovery:'+i+':'+scratchId;
const keepDraft=(p,raw)=>{
 if(p.savedDraft===raw)return;
 try{if(recovery?.put){recovery.put(scratch(p.i),raw);p.savedDraft=raw;}}catch{}
};
const dropDraft=p=>{
 p.savedDraft=undefined;
 try{recovery?.remove(scratch(p.i));}catch{}
};
const tr=(a,b)=>document.documentElement?.lang==='en'?b:a;
const occupied=i=>safe(entries.get(i))&&entries.get(i)?.data!==null&&!unsure.has(i);
const hideStateless=()=>{
 for(const b of document.querySelectorAll('#slotO [data-sl]')){
  const value=b.dataset.sl;
  // The canonical click bridge intercepts these; never use browser-local deletion.
  if(/^d(?:[0-9]|1[0-5])$/.test(value||'')){
   const can=occupied(+value.slice(1));b.hidden=!can;b.disabled=!can;
  }
  if(/^n\d+$/.test(value||''))b.disabled=!empty(+value.slice(1));
 }
};
const empty=i=>safe(entries.get(i))&&entries.get(i)?.data===null&&!unsure.has(i);
const refreshCards=()=>{
 game.catalog([...entries].filter(([i])=>!unsure.has(i)));hideStateless();
 const slotButton=document.querySelector('#bSlots'),newButton=document.querySelector('#bNew');
 if(slotButton)slotButton.disabled=false;
 if(newButton)newButton.disabled=![...entries.keys()].some(empty);
};
const observe=(i,r)=>{
 if(!safe(r)){unsure.add(i);refreshCards();return false;}
 entries.set(i,r);unsure.delete(i);refreshCards();return true;
};
async function catalog(){
 if(!own()||checking||busy||game.inPlay())return;
 if(playing&&!playing.ready&&!activatePlaying()&&playing)return;
 checking=true;
 try{
  const finite=Array.from({length:16},(_,i)=>i);
  for(let i=0;i<16&&own()&&!game.inPlay();i+=4) await Promise.all(finite.slice(i,i+4).map(async n=>{
   try{const r=await cloud.load(n);if(!own())return;if(!safe(r))throw Error();entries.set(n,r);unsure.delete(n);}catch{if(own())unsure.add(n);}
  }));
  if(!own()||game.inPlay())return;
  refreshCards();
  notice(unsure.size?'Bulutun tamamı okunamadı. Bilinmeyen yuvalar açılmaz.':recovery?.pending()>0?
   'Karakterler Brorest bulutundan gelir. Eşitlenmemiş bir cihaz taslağı ayrı korunuyor.':'Karakterler Brorest bulutundan gelir.');
 }finally{checking=false;}
}
// Pending starts are not gameplay sessions yet. Adopt the actual owner snapshot
// only after the native start chain reports the same character in MODE play.
function activatePlaying(){
 const p=playing;if(!p||p.ready)return !!p?.ready;
 const state=typeof game.startState==='function'?game.startState():(game.inPlay()&&game.playingId()===p.i?'play':'starting');
 if(state==='idle'){
  playing=null;notice(tr('Karakter açılışı tamamlanmadı. Buluttaki kayıt korunuyor.','Opening did not complete. The cloud character is preserved.'));
  return false;
 }
 if(state!=='play'||!game.inPlay()||game.playingId()!==p.i)return false;
 const base=rawComparable(game.baseline());
 if(!base)return false;
 p.base=base;p.ready=true;return true;
}
async function flush(){
 if(!own()||!activatePlaying()||!playing.touched||busy||pending||playing.conflict)return;
 const p=playing,working=game.working();
 if(!working||game.playingId()!==p.i)return;
 if(!p.awaiting){const comparable=rawComparable(working);if(comparable===p.base||comparable===p.rejected)return;}
 // Keep the latest draft while resolving the exact previous write.
 keepDraft(p,working);
 if(navigator.onLine===false){progressNotice();return;}
 pending=true;
 const prior=p.awaiting,rev=prior?.rev??p.rev,data=prior?.data??working;
 try{
  let r;
  try{r=await cloud.push(p.i,rev,data);}
  catch(e){
   if(!own()||playing!==p)return;
   if(e.status!==409){if(e.status===400||e.status===415){p.awaiting=null;p.rejected=rawComparable(data);}else p.awaiting={rev,data};throw e;}
   if(!prior)throw e;
   // Require the expected immediate successor and exact bytes from the sent write.
   try{r=await cloud.load(p.i);}
   catch{throw Error('Cloud acknowledgement could not be verified');}
   if(!safe(r)||r.rev!==rev+1||r.data!==data)throw e;
  }
  if(!own()||playing!==p)return;
  if(r.rev!==rev+1)throw Error('bad revision');
  p.awaiting=null;p.rejected=undefined;p.rev=r.rev;p.base=rawComparable(data);entries.set(p.i,{rev:r.rev,data});
  if(rawComparable(game.working())===p.base){
   dropDraft(p);
   notice('İlerleme Brorest’e kaydedildi.');
  }else progressNotice();
 }catch(e){
  if(e.status===409){p.conflict=true;notice('Bulut kaydı başka bir yerde değişti. Bu oturumun taslağı cihazda korunuyor.');}
  else if(e.status===400||e.status===415)notice(tr('Kayıt doğrulanamadı. Sağlam sunucu kaydı değişmedi; cihaz taslağı korundu.','Invalid save. The server record is unchanged; the local draft is retained.'));
  else notice('Bulut bağlantısı kesildi. Bu oturumun taslağı korunuyor.');
 }finally{pending=false;}
}
document.addEventListener('ash-cloud-working145',()=>{
 const local=game?.working?.();if(!own()||!activatePlaying()||!local)return;
 if(!playing.touched){
  if(!advanced(local,playing.base)){playing.base=rawComparable(local);return;}
  playing.touched=true;
 }
 const comparable=rawComparable(local);if(comparable===playing.base||comparable===playing.rejected)return;
 // Synchronous checkpoint for fast navigation. It is not auto-imported into another browser or into another server revision.
 keepDraft(playing,local);
 progressNotice();
 if(!game.inPlay())void flush();
});
async function removeCharacter(i){
 if(!occupied(i)||game.inPlay())return;
 const before=entries.get(i);
 const memo=safeCache.get(before);
 // occupied() just validated this record. Only an exact byte match can reuse
 // its prompt fields; unusually long legacy names retain the old parse path.
 const d=memo?.raw===before.data&&memo.ok&&memo.name!==undefined?memo:JSON.parse(before.data),name=typeof d.name==='string'&&d.name.trim()?d.name.trim():tr('Adsız','Unnamed');
 // Confirm the exact card on screen before the asynchronous fetch.
 if(typeof window.confirm!=='function'||!window.confirm(tr(
  `"${name}" (seviye ${d.lvl}, yuva ${i+1}) Brorest sunucusundan kalıcı olarak silinsin mi? Diğer karakterler kalır. Bu işlem geri alınamaz.`,
  `Permanently delete "${name}" (level ${d.lvl}, slot ${i+1}) from Brorest? Other characters remain. This cannot be undone.`
 ))){notice(tr('Karakter silinmedi.','Character was not deleted.'));return;}
 busy=true;
 try{
  const current=await cloud.load(i);
  if(!own()||game.inPlay())return;
  if(!safe(current)||current.rev!==before.rev||current.data!==before.data){
   observe(i,current);
   notice(tr('Karakter başka cihazda değişti; silinmedi. Listeyi yeniden aç.','Character changed on another device; not deleted. Reopen the list.'));
   return;
  }
  try{const r=await cloud.deleteSlot(i,before.rev,before.data);if(r.rev!==before.rev+1)throw Error('bad delete acknowledgement');}
  catch(e){
   // A lost response is not permission to delete whatever now occupies the slot.
   const r=await cloud.load(i);
   if(!safe(r)||r.rev!==before.rev+1||r.data!==null)throw e;
  }
  if(!own()||game.inPlay())return;
  entries.set(i,{rev:before.rev+1,data:null});
  if(playing?.i===i){dropDraft(playing);playing=null;}
  if(creating?.i===i)creating=null;
  refreshCards();
  notice(tr(`Yuva ${i+1} Brorest’ten silindi. Yeniden kullanabilirsin.`,`Slot ${i+1} deleted from Brorest; it can be reused.`));
 }catch{
  notice(tr('Silme doğrulanamadı. Yuva kontrol edilmeden tekrar işlem yapılmayacak.','Deletion could not be verified. Check the slot again before retrying.'));
  if(own()&&!game.inPlay()){unsure.add(i);refreshCards();}
 }finally{busy=false;}
}
// Owner test heroes (1034). Same create intent and server checks as any new character;
// a hero that already carries the mark is never created twice.
async function heroes({list,mark,done}){
 if(!own()||busy||checking||pending||playing||game.inPlay()){done(0,'mesgul');return;}
 busy=true;let n=0,err;
 // The marked-class lookup belongs only to this operation. Advance lazily
 // so a first early match costs no more than before, and never rescan the
 // earlier records for another class. A new confirmed row is remembered
 // from its actual persisted bytes, not the requested class label.
 const marked=new Set(),createdRows=[];let cursor,createdAt=0;
 const remember=r=>{try{const d=JSON.parse(r.data);if(d?.[mark])marked.add(d.cls);}catch{}};
 const hasMarked=cls=>{if(marked.has(cls))return true;if(!cursor)cursor=entries.values();for(;;){const step=cursor.next();if(step.done)break;remember(step.value);if(marked.has(cls))return true;}
  while(createdAt<createdRows.length){remember(createdRows[createdAt++]);if(marked.has(cls))return true;}return false;};
 try{
  for(const h of list){
   if(unsure.size){err='mesgul';break;}
   if(typeof mark==='string'?hasMarked(h.cls):[...entries.values()].some(r=>{try{const d=JSON.parse(r.data);return d?.[mark]&&d.cls===h.cls;}catch{return false;}}))continue;
   const i=Array.from({length:16},(_,k)=>15-k).find(empty);
   if(i===undefined){err='dolu';break;}
   const r=await cloud.load(i);
   if(!own()||!safe(r)||r.data!==null){err='hata';break;}
   try{await cloud.createSlot(i,r.rev,h.data);}
   catch(e){
    const seen=await cloud.load(i);
    if(!safe(seen)||seen.rev!==r.rev+1||seen.data!==h.data)throw e;
   }
   if(!own())return;
   const created={rev:r.rev+1,data:h.data};entries.set(i,created);if(typeof mark==='string')createdRows.push(created);n++;
  }
 }catch{err='hata';}
 finally{busy=false;}
 if(!own()||game.inPlay())return;
 if(n){game.catalog([...entries].filter(([j])=>!unsure.has(j)));hideStateless();}
 done(n,err);
}
async function act({id,kind}={}){
 if(!own()||busy)return;
 if(kind!=null&&(typeof kind!=='string'||!/^([dnp])(?:[0-9]|1[0-5])$/.test(kind)))return;
 if(playing&&!playing.ready&&!activatePlaying()&&playing){notice(tr('Karakter açılıyor…','Opening character…'));return;}
 if(game.inPlay())return;
 if(checking||pending){notice(tr('Bulut işlemi sürüyor. Biraz sonra tekrar dene.','Cloud operation is finishing. Try again shortly.'));return;}
 if(id==='bAcc'||id==='fr5acc'){game.archive();hideStateless();return;}
 if(/^d(?:[0-9]|1[0-5])$/.test(kind||'')){await removeCharacter(+kind.slice(1));return;}
 if(id==='bNew'||kind?.[0]==='n'){
  const i=kind&&/^n\d+$/.test(kind)?+kind.slice(1):Array.from({length:16},(_,i)=>i).find(empty);
  if(i===undefined||!empty(i)){notice('Bulutta doğrulanmış boş yuva yok.');return;}
  if(game.beginCreate(i))notice('Yeni karakter doğrudan Brorest’e kaydedilecek.');
  return;
 }
 const create=id==='cGo';
 if(!create&&id!=='bCont'&&kind?.[0]!=='p')return;
 const i=kind&&/^p\d+$/.test(kind)?+kind.slice(1):game.selected();
 if(!Number.isInteger(i)||i<0||i>15||unsure.has(i))return;
 busy=true;
 try{
  let r=await cloud.load(i),p=null;
  if(!own())return;
  if(!safe(r)){observe(i,r);notice(tr('Yuva doğrulanamadı. Listeyi yeniden aç.','Slot could not be verified. Reopen the list.'));return;}
  if(create){
   if(creating?.i===i&&r.rev===creating.rev+1&&r.data===creating.data){
    p=creating.p;creating=null;entries.set(i,r);
   }else{
    if(r.data!==null){observe(i,r);notice('Yuva bulutta doldu. Başka yuva seç.');return;}
    const d=creating?.i===i&&creating.rev===r.rev?creating:game.draft(i);if(!d)return;
    creating={i,rev:r.rev,data:d.data,p:d.p};
    let saved;
    try{saved=await cloud.createSlot(i,r.rev,d.data);}
    catch(e){
     const observed=await cloud.load(i);
     if(!safe(observed)||observed.rev!==r.rev+1||observed.data!==d.data)throw e;
     saved=observed;
    }
    if(!own()||saved.rev!==r.rev+1)return;
    r={rev:saved.rev,data:d.data};p=d.p;creating=null;entries.set(i,r);
   }
  }else if(r.data===null){observe(i,r);notice('Bu yuva artık boş.');return;}
  // From this point the actual normal native game may prepare a working copy only.
  if(game.enter(i,r,p)){
   // r.data is the immutable server snapshot, not the creator preview.
   rawCache.clear();
   const serverBase=rawComparable(r.data);
   playing={i,rev:r.rev,serverBase,base:serverBase,ready:false,conflict:false,touched:false};
   activatePlaying();
  }
 }catch(e){notice(e.status===409?'Bulut değişti. Kayıt değiştirilmedi.':'Brorest açılamadı; tekrar dene.');}
 finally{busy=false;}
}
const canPlay=()=>own()&&activatePlaying()&&game.inPlay()&&game.playingId()===playing.i;
// The pagehide transport must not bypass the canonical touched/conflict gates.
const checkpointAllowed=()=>!!(canPlay()&&playing.touched&&!playing.conflict);
Object.defineProperty(window,'__kmCloudCheckpoint145',{value:()=>checkpointOnHide||checkpointAllowed()});
addEventListener('ash-cloud-started145',()=>{if(own())activatePlaying();});
addEventListener('ash-cloud-advance145',()=>{if(canPlay())playing.touched=true;});
document.addEventListener('ash-cloud-intent145',e=>{if(e.detail?.id==='cGo'||e.detail?.id==='bCont'||e.detail?.kind?.[0]==='p')game?.audio?.();void act(e.detail);});
document.addEventListener('ash-cloud-heroes145',e=>{e.preventDefault();void heroes(e.detail);});
// Registered before createAccountSaves installs its final-send listener. Capture
// eligibility while the game is alive, before suppressing async module work.
addEventListener('pagehide',()=>{checkpointOnHide=checkpointAllowed();alive=false;});
addEventListener('pageshow',e=>{if(e.persisted)location.reload();});
try{
 if(!window.__kmVerifiedSaveScope||!game?.catalog||!game?.enter)throw Error();
 cloud=await createAccountSaves({keyForSlot:game.keyForSlot});
 const hash=[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(cloud.accountId)))].map(x=>x.toString(16).padStart(2,'0')).join('');
 if(hash!==window.__kmVerifiedSaveScope)throw Error();
 document.querySelector('#bSlots')?.addEventListener('click',()=>{hideStateless();if(unsure.size&&!checking)void catalog();});
 let was=game.inPlay();
 setInterval(()=>{if(!own())return;activatePlaying();const now=game.inPlay();if(was&&!now){void flush().then(catalog);}was=now;},900);
 setInterval(()=>{if(!document.hidden)void flush();},15000);
 let verifying=false;
 async function verifyResume(){
  if(!own()||document.hidden||verifying)return;
  verifying=true;
  try{
   const r=await fetch('/api/account',{credentials:'same-origin',cache:'no-store',redirect:'error'});
   if(r.status!==401&&!r.ok)return;
   const id=r.ok?(await r.json()).accountId:null;
   if(!own())return;
   if(id!==cloud.accountId){
    const local=game.working();
    if(playing&&local&&rawComparable(local)!==playing.base)keepDraft(playing,local);
    alive=false;rawCache.clear();entries.clear();unsure.clear();game.catalog([]);
    location.replace('/signin.html');return;
   }
   if(!document.hidden){if(game.inPlay())void flush();else void catalog();}
  }catch{if(own())notice('Oturum doğrulanamadı. Bulut bağlantısı bekleniyor.');}
  finally{verifying=false;}
 }
 addEventListener('offline',()=>{if(canPlay()&&playing.touched&&(playing.awaiting||rawComparable(game.working())!==playing.base))progressNotice();});
 addEventListener('online',verifyResume);
 document.addEventListener('visibilitychange',verifyResume);
 await catalog();
}catch{notice('Brorest hesabı doğrulanamadı. Yerel karakter listesi açılmadı.');}
