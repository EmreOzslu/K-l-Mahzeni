import {createAccountSaves} from './client.mjs';
const el=(t,txt)=>{const a=document.createElement(t);a.textContent=txt;return a;};
const safe=r=>{
 if(!r||!Number.isSafeInteger(r.rev)||r.rev<0)return false;
 if(r.data===null)return true;
 if(r.rev===0||typeof r.data!=='string')return false;
 try{const d=JSON.parse(r.data);return !!(d&&d.cls&&Number.isSafeInteger(d.lvl)&&d.lvl>0);}
 catch{return false;}
};
const rawComparable=raw=>{
 try{const d=JSON.parse(raw);delete d._t;return JSON.stringify(d);}catch{return null;}
};
// Genuine earned progression is accepted even if the browser does not surface its input device.
const advanced=(a,b)=>{
 try{
  const now=JSON.parse(a),then=JSON.parse(b),plus=k=>(Number(now[k])||0)>(Number(then[k])||0);
  return ['lvl','xp','kills','maxFloor','acts','mapsDone'].some(plus);
 }catch{return false;}
};
let cloud, game=window.__kmCloudSaveGame, alive=true, busy=false, checking=false, playing=null, pending=false;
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
const hideStateless=()=>{
 for(const b of document.querySelectorAll('#slotO [data-sl]')){
  const value=b.dataset.sl;if(value?.[0]==='d')b.hidden=true; // Never use legacy browser deletion for server-owned characters.
  if(value?.[0]==='n'&&(/^n\d+$/.test(value))&&!empty(+value.slice(1)))b.disabled=true;
 }
};
const empty=i=>entries.get(i)?.rev===0&&entries.get(i)?.data===null&&!unsure.has(i);
async function catalog(){
 if(!own()||checking||game.inPlay())return;checking=true;unsure.clear();
 try{
  const finite=Array.from({length:16},(_,i)=>i);
  for(let i=0;i<16&&own()&&!game.inPlay();i+=4) await Promise.all(finite.slice(i,i+4).map(async n=>{
   try{const r=await cloud.load(n);if(!own())return;if(!safe(r))throw Error();entries.set(n,r);}catch{unsure.add(n);}
  }));
  if(!own()||game.inPlay())return;
  game.catalog([...entries].filter(([i])=>!unsure.has(i)));hideStateless();
  const slotButton=document.querySelector('#bSlots'),newButton=document.querySelector('#bNew');
  if(slotButton)slotButton.disabled=false;
  if(newButton)newButton.disabled=![...entries.keys()].some(empty);
  notice(unsure.size?'Bulutun tamamı okunamadı. Bilinmeyen yuvalar açılmaz.':recovery?.pending()>0?
   'Karakterler Brorest bulutundan gelir. Eşitlenmemiş bir cihaz taslağı ayrı korunuyor.':'Karakterler Brorest bulutundan gelir.');
 }finally{checking=false;}
}
async function flush(){
 if(!own()||!playing||!playing.touched||busy||pending||playing.conflict)return;
 const p=playing,working=game.working();
 if(!working||game.playingId()!==p.i||(!p.awaiting&&rawComparable(working)===p.base))return;
 // Keep the latest draft while resolving the exact previous write.
 try{recovery?.put(scratch(p.i),working);}catch{}
 if(navigator.onLine===false){progressNotice();return;}
 pending=true;
 const prior=p.awaiting,rev=prior?.rev??p.rev,data=prior?.data??working;
 try{
  let r;
  try{r=await cloud.push(p.i,rev,data);}
  catch(e){
   if(!own()||playing!==p)return;
   if(e.status!==409){p.awaiting={rev,data};throw e;}
   if(!prior)throw e;
   // Require the expected immediate successor and exact bytes from the sent write.
   try{r=await cloud.load(p.i);}
   catch{throw Error('Cloud acknowledgement could not be verified');}
   if(!safe(r)||r.rev!==rev+1||r.data!==data)throw e;
  }
  if(!own()||playing!==p)return;
  if(r.rev!==rev+1)throw Error('bad revision');
  p.awaiting=null;p.rev=r.rev;p.base=rawComparable(data);entries.set(p.i,{rev:r.rev,data});
  if(rawComparable(game.working())===p.base){
   try{recovery?.remove(scratch(p.i));}catch{}
   notice('İlerleme Brorest’e kaydedildi.');
  }else progressNotice();
 }catch(e){
  if(e.status===409){p.conflict=true;notice('Bulut kaydı başka bir yerde değişti. Bu oturumun taslağı cihazda korunuyor.');}
  else notice('Bulut bağlantısı kesildi. Bu oturumun taslağı korunuyor.');
 }finally{pending=false;}
}
document.addEventListener('ash-cloud-working145',()=>{
 const local=game?.working?.();if(!own()||!playing||!local)return;
 if(!playing.touched&&!advanced(local,playing.base)){playing.base=rawComparable(local);return;}
 if(advanced(local,playing.base))playing.touched=true;
 if(rawComparable(local)===playing.base)return;
 // Synchronous checkpoint for fast navigation. It is not auto-imported into another browser or into another server revision.
 try{recovery?.put(scratch(playing.i),local);}catch{}
 progressNotice();
 if(!game.inPlay())void flush();
});
async function act({id,kind}={}){
 if(!own()||busy)return;
 if(id==='bAcc'||id==='fr5acc'){if(!game.inPlay()){game.archive();hideStateless();}return;}
 if(game.inPlay())return;
 if(kind?.[0]==='d')return; // No new cloud-delete operation in this pilot.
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
  if(!own()||!safe(r))return;
  if(create){
   if(r.rev!==0||r.data!==null){notice('Yuva bulutta doldu. Başka yuva seç.');return;}
   const d=game.draft(i);if(!d)return;
   const saved=await cloud.push(i,r.rev,d.data);
   if(!own()||saved.rev!==1)return;
   r={rev:saved.rev,data:d.data};p=d.p;entries.set(i,r);
  }else if(r.data===null){notice('Bu yuva artık boş.');return;}
  // From this point the actual normal native game may prepare a working copy only.
  if(game.enter(i,r,p))playing={i,rev:r.rev,base:game.baseline(),conflict:false,touched:false};
 }catch(e){notice(e.status===409?'Bulut değişti. Kayıt değiştirilmedi.':'Brorest açılamadı; tekrar dene.');}
 finally{busy=false;}
}
const canPlay=()=>own()&&game.inPlay()&&playing&&game.playingId()===playing.i;
addEventListener('ash-cloud-advance145',()=>{if(canPlay())playing.touched=true;});
document.addEventListener('ash-cloud-intent145',e=>{if(e.detail?.id==='cGo'||e.detail?.id==='bCont'||e.detail?.kind?.[0]==='p')game?.audio?.();void act(e.detail);});
addEventListener('pagehide',()=>{alive=false;});
addEventListener('pageshow',e=>{if(e.persisted)location.reload();});
try{
 if(!window.__kmVerifiedSaveScope||!game?.catalog||!game?.enter)throw Error();
 cloud=await createAccountSaves({keyForSlot:game.keyForSlot});
 const hash=[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(cloud.accountId)))].map(x=>x.toString(16).padStart(2,'0')).join('');
 if(hash!==window.__kmVerifiedSaveScope)throw Error();
 document.querySelector('#bSlots')?.addEventListener('click',()=>{hideStateless();});
 let was=game.inPlay();
 setInterval(()=>{if(!own())return;const now=game.inPlay();if(was&&!now){void flush().then(catalog);}was=now;},900);
 setInterval(()=>{if(!document.hidden)void flush();},15000);
 async function verifyResume(){
  if(!own()||document.hidden)return;
  try{
   const r=await fetch('/api/account',{credentials:'same-origin',cache:'no-store',redirect:'error'});
   if(r.status!==401&&!r.ok)return;
   const id=r.ok?(await r.json()).accountId:null;
   if(id!==cloud.accountId){
    const local=game.working();
    if(playing&&local&&rawComparable(local)!==playing.base)try{recovery?.put(scratch(playing.i),local);}catch{}
    alive=false;entries.clear();unsure.clear();game.catalog([]);
    location.replace('/signin.html');return;
   }
   if(game.inPlay())void flush();else void catalog();
  }catch{notice('Oturum doğrulanamadı. Bulut bağlantısı bekleniyor.');}
 }
 addEventListener('offline',()=>{if(canPlay()&&playing.touched&&(playing.awaiting||rawComparable(game.working())!==playing.base))progressNotice();});
 addEventListener('online',verifyResume);
 document.addEventListener('visibilitychange',verifyResume);
 await catalog();
}catch{notice('Brorest hesabı doğrulanamadı. Yerel karakter listesi açılmadı.');}
