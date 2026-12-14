import {createAccountSaves} from './client.mjs';
export async function restoreEmptySlots({cloud,game,safety,onAligned=()=>{}}){
 let restored=0,unavailable=0;
 if(!safety||game.inPlay())return {restored,unavailable};
 // Two reads at a time; never send a PUT or DELETE.
 const pending=[];
 for(let i=0;i<16;i++){const k=game.keyForSlot(i);if(safety.mayRestore(k))pending.push([i,k]);}
 for(let i=0;i<pending.length&&!game.inPlay();i+=2){
  await Promise.all(pending.slice(i,i+2).map(async([slot,key])=>{
   try{
    const r=await cloud.load(slot);
    if(game.inPlay()||!safety.mayRestore(key)||!Number.isSafeInteger(r.rev)||r.rev<=0)return;
    if(r.data===null){safety.recordDeletion(key);return;}
    if(typeof r.data!=='string')return;
    const d=JSON.parse(r.data);
    if(!d||typeof d.cls!=='string'||!Number.isFinite(d.lvl)||d.lvl<1)return;
    if(safety.restore(key,r.data)){restored++;onAligned(slot,r);}
   }catch{unavailable++;}
  }));
 }
 if(restored&&!game.inPlay())game.refresh();
 return {restored,unavailable};
}
// Automatic updates only advance an observed matching revision, never resurrect
// a server-deleted slot, merge accounts, or overwrite another device's changes.
export function createAutoSave({cloud,storage,game,onStatus=()=>{}}){
 const known=new Map(),busy=new Set();
 async function tick(slot=game.selected()){
  if(!Number.isInteger(slot)||slot<0||slot>15||busy.has(slot))return 'idle';
  const key=game.keyForSlot(slot), local=storage.getItem(key);
  if(local===null)return 'idle';
  let d;
  try{d=JSON.parse(local);}catch{return 'idle';}
  if(!d||typeof d.cls!=='string'||!Number.isFinite(d.lvl)||d.lvl<1)return 'idle';
  if(new TextEncoder().encode(JSON.stringify({rev:0,data:local})).length+32>256*1024)return 'too_large';
  const hint=known.get(slot);
  if(hint?.blocked)return 'conflict';
  if(hint?.baseline===local)return 'same';
  busy.add(slot);
  try{
   const remote=await cloud.load(slot);
   if(!Number.isSafeInteger(remote.rev)||remote.rev<0||storage.getItem(key)!==local)return 'retry';
   if(remote.data===local){known.set(slot,{rev:remote.rev,baseline:local});return 'same';}
   if((remote.data===null&&remote.rev!==0)||
      (hint?(hint.rev!==remote.rev||hint.baseline!==remote.data):remote.rev!==0||remote.data!==null)){
    known.set(slot,{blocked:true});onStatus('conflict');return 'conflict';
   }
   const saved=await cloud.push(slot,remote.rev,local);
   if(!Number.isSafeInteger(saved?.rev)||saved.rev<=remote.rev)return 'retry';
   known.set(slot,{rev:saved.rev,baseline:local});
   onStatus('saved');return 'saved';
  }catch(e){
   if(e.status===409){known.set(slot,{blocked:true});onStatus('conflict');return 'conflict';}
   return 'retry';
  }finally{busy.delete(slot);}
 }
 return {tick,align(slot,r){if(typeof r?.data==='string'&&Number.isSafeInteger(r.rev)&&r.rev>0)known.set(slot,{rev:r.rev,baseline:r.data});}};
}

const txt=(tag,content)=>{const t=document.createElement(tag);t.textContent=content;return t;};
let cloud;
if(typeof window!=='undefined')try{
 if(!window.__kmVerifiedSaveScope)throw new Error('Hesap alanı doğrulanamadı.');
 const game=window.__kmCloudSaveGame;
 if(!game||typeof game.keyForSlot!=='function')throw new Error('Oyun bağlantısı eksik.');
 cloud=await createAccountSaves({keyForSlot:game.keyForSlot});
 // Hash independently from signed /api/account, to reject a stale cached
 // document for another signed-in member before reading any scoped saves.
 const who=await fetch('/api/account',{credentials:'same-origin',cache:'no-store',redirect:'error'}).then(r=>r.ok?r.json():null);
 const actual=who?.accountId && [...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(who.accountId)))].map(x=>x.toString(16).padStart(2,'0')).join('');
 if(actual!==window.__kmVerifiedSaveScope||who.accountId!==cloud.accountId)throw new Error('Hesap oturumu değişti.');
 addEventListener('pageshow',e=>{if(e.persisted)location.reload();});
 document.addEventListener('visibilitychange',async()=>{if(document.hidden)return;try{const who=await fetch('/api/account',{credentials:'same-origin',cache:'no-store',redirect:'error'});if(who.status===401||(who.ok&&(await who.json()).accountId!==cloud.accountId))location.replace('/signin.html');}catch{}});
 const p=txt('dialog',''), form=txt('form','');form.method='dialog';
 p.setAttribute('aria-label','Bulut kayıtları');p.id='kmCloudSaveDialog';
 const select=txt('select',''),label=txt('label','Karakter yuvası');select.id='kmCloudSaveSlot';label.htmlFor=select.id;
 for(let i=0;i<16;i++){const o=txt('option','Yuva '+(i+1));o.value=String(i);select.append(o);}
 const s=txt('p',''), info=txt('p','İndirilen kayıt yalnız bu hesaba ayrılmış cihaz alanına yazılır. Eski hesapların veya misafirlerin kayıtları değiştirilmez.');s.setAttribute('role','status');
 const up=txt('button','Buluta kaydet'), down=txt('button','Buluttan getir'), close=txt('button','Kapat'), account=txt('a','Hesabı yönet');account.href=cloud.isAdmin?'/yonetim':'/signin.html?mode=account';
 up.type=down.type='button';close.type='submit';
 form.append(txt('h2','Bulut kayıtları'),txt('p',cloud.email),label,select,info,up,down,close,account,s);
 p.append(form);document.body.append(p);
 let busy=false;
 function open(){
  if(game.inPlay()){s.textContent='Önce ana menüye dön.';if(!p.open)p.showModal();return;}
  select.value=String(game.selected());s.textContent='';if(!p.open)p.showModal();
 }
 for(const el of document.querySelectorAll('#bAcc,#fr5acc')){
  el.addEventListener('click',e=>{e.preventDefault();e.stopImmediatePropagation();open();},true);
  if(el.id==='bAcc')el.textContent='Bulut kayıtları';
 }
 const auto=createAutoSave({cloud,game,storage:localStorage,onStatus:function(value){
  const badge=document.querySelector('#fr5acc small');
  if(value==='conflict')s.textContent='Başka bir cihazdaki kayıt değişti. Üzerine yazılmadı; bulut menüsünde karşılaştır.';
  if(value==='saved'&&badge)badge.title='Son ilerleme buluta kaydedildi.';
 }});
 const autosync=()=>{if(game.inPlay()&&!busy&&!document.hidden)void auto.tick();};
 setInterval(autosync,30000);
 addEventListener('online',autosync);
 const act=async(direction)=>{
  if(busy)return;
  if(game.inPlay()){s.textContent='Önce ana menüye dön.';return;}
  busy=true;up.disabled=down.disabled=true;select.disabled=true;
  s.textContent='Kayıt kontrol ediliyor…';
  try{
   const slot=+select.value,r=await cloud.load(slot),local=localStorage.getItem(game.keyForSlot(slot));
   if(direction==='up'){
    if(local===null){s.textContent='Bu cihazda seçili yuvaya ait kayıt yok.';return;}
    if(local===r.data){s.textContent='Cihaz ve bulut kayıtları zaten aynı.';return;}
    if(r.data!==null&&!window.confirm('Var olan bulut kaydının üzerine bu cihazdaki kayıt yazılsın mı?')){s.textContent='Bulut kaydı değiştirilmedi.';return;}
    const saved=await cloud.push(slot,r.rev,local);auto.align(slot,{rev:saved.rev,data:local});s.textContent='Buluta kaydedildi.';
   }else{
    if(r.data===null){s.textContent='Bulutta seçili yuvaya ait kayıt yok. Cihazdaki kayıt silinmedi.';return;}
    if(local===r.data){s.textContent='Cihaz ve bulut kayıtları zaten aynı.';return;}
    if(local!==null&&!window.confirm('Bu cihazdaki kayıt buluttaki kayıtla değiştirilsin mi?')){s.textContent='Cihaz kaydı değiştirilmedi.';return;}
    if((await cloud.pullToGame(slot,{overwrite:local!==null,expectedRevision:r.rev,expectedLocal:local})).applied){auto.align(slot,r);game.refresh();s.textContent='Kayıt bu cihaza getirildi.';}
    else s.textContent='Bu cihazdaki kayıt değişti. Tekrar kontrol et.';
   }
  }catch(e){s.textContent=e.status===409?'Kayıt başka bir yerde değişti. Tekrar kontrol et.':e.status===401?'Oturum süresi dolmuş. Hesabı yönet bağlantısından tekrar giriş yap.':'Eşitleme tamamlanamadı. Kayıtlar silinmedi.';}
  finally{busy=false;up.disabled=down.disabled=false;select.disabled=false;}
 };
 up.onclick=()=>act('up');down.onclick=()=>act('down');
 const badge=document.getElementById('fr5acc');
 if(badge){
  const stamp=()=>{
   badge.classList.add('on');
   const title=badge.querySelector('b'),subtitle=badge.querySelector('small');
   const label=cloud.isAdmin?'Sahip oturumu':'Beta oturumu';
   if(title&&title.textContent!==label)title.textContent=label;
   if(subtitle&&subtitle.textContent!=='Bulut kayıtları')subtitle.textContent='Bulut kayıtları';
  };
  stamp();new MutationObserver(stamp).observe(badge,{childList:true});
 }
 const starting=game.selected(),localAtTitle=localStorage.getItem(game.keyForSlot(starting));
 if(localAtTitle!==null)void cloud.load(starting).then(r=>{if(r.data===localAtTitle)auto.align(starting,r);}).catch(()=>{});
 const recovered=await restoreEmptySlots({cloud,game,safety:window.__kmRestoreSafety,onAligned:auto.align});
 if(recovered.restored){
  const n=txt('p',recovered.restored+' bulut kaydı boş yuvalara getirildi.');
  n.setAttribute('role','status');document.getElementById('bAcc')?.insertAdjacentElement('afterend',n);
 }
 if(recovered.unavailable)s.textContent='Bazı yuvalar kontrol edilemedi; Buluttan getir seçeneğini kullanabilirsin.';
}catch(e){const el=document.querySelector('#bAcc');if(el){el.textContent='Bulut oturumunu kontrol et';el.addEventListener('click',x=>{x.preventDefault();x.stopImmediatePropagation();location.assign('/signin.html');},true);}}
