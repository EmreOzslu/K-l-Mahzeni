/* ================= HESAP · Firebase (Auth + Firestore REST) — tüm cihazlarda aynı kayıt ================= */
/* Firebase web config: gizli değil (istemcide zaten görünür); güvenliği Firestore kuralları sağlar. */
const FB5={apiKey:'AIzaSyD109U7u_2I5vkFtG-SUR_k5Z64A0v9nA8',projectId:'kul-mahzeni'};
const ACC={uid:'',user:'',email:'',rt:'',it:'',exp:0,last:0,st:'',busy:0,q:{},qt:0};
try{Object.assign(ACC,JSON.parse(localStorage.getItem('km_acc')||'{}'));ACC.busy=0;ACC.q={};ACC.qt=0;}catch(e){}
function accReady(){return !!(FB5.apiKey&&FB5.projectId);}
function accOn(){return !!(ACC.uid&&ACC.rt);}
function accStore(){try{localStorage.setItem('km_acc',JSON.stringify({uid:ACC.uid,user:ACC.user,email:ACC.email,rt:ACC.rt,it:ACC.it,exp:ACC.exp,last:ACC.last,owner:ACC.uid}));}catch(e){}}
function accOwner(){try{return(JSON.parse(localStorage.getItem('km_acc')||'{}').owner)||localStorage.getItem('km_acc_owner')||'';}catch(e){return'';}}
const ACC_ERR={EMAIL_EXISTS:'Bu kullanıcı adı alınmış',INVALID_LOGIN_CREDENTIALS:'Kullanıcı adı ya da şifre yanlış',EMAIL_NOT_FOUND:'Kullanıcı adı ya da şifre yanlış',INVALID_PASSWORD:'Kullanıcı adı ya da şifre yanlış',
 USER_DISABLED:'Hesap kapatılmış',TOO_MANY_ATTEMPTS_TRY_LATER:'Çok fazla deneme — biraz bekle',WEAK_PASSWORD:'Şifre en az 6 karakter olmalı',INVALID_EMAIL:'Geçersiz kullanıcı adı',OPERATION_NOT_ALLOWED:'Sunucuda e-posta/şifre girişi açık değil',
 CONFIGURATION_NOT_FOUND:'Firebase Authentication henüz açılmamış',TOKEN_EXPIRED:'Oturum süresi doldu, tekrar giriş yap',USER_NOT_FOUND:'Hesap bulunamadı',INVALID_REFRESH_TOKEN:'Oturum geçersiz, tekrar giriş yap',PERMISSION_DENIED:'Sunucu izni yok (Firestore kuralları)'};
function accErr(m){m=String(m||'');const k=Object.keys(ACC_ERR).find(x=>m.indexOf(x)>=0);return k?ACC_ERR[k]:(m||'Bağlantı hatası');}
function accMail(u){u=String(u||'').trim();if(u.indexOf('@')>0)return u.toLowerCase();return u.toLowerCase().replace(/[^a-z0-9_.ğüşıöç-]/g,'').replace(/[ğüşıöç]/g,c=>({ğ:'g',ü:'u',ş:'s',ı:'i',ö:'o',ç:'c'})[c])+'@kulmahzeni.oyun';}
async function accAuth(kind,u,pw){if(!accReady())throw new Error('Hesap sunucusu kurulmamış');const r=await fetch('https://identitytoolkit.googleapis.com/v1/accounts:'+kind+'?key='+FB5.apiKey,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email:accMail(u),password:pw,returnSecureToken:true})});
 const j=await r.json().catch(()=>({}));if(!r.ok)throw new Error(accErr(j.error&&j.error.message));ACC.uid=j.localId;ACC.email=j.email;ACC.user=String(u).trim();ACC.it=j.idToken;ACC.rt=j.refreshToken;ACC.exp=Date.now()+(+j.expiresIn||3600)*1000-60000;return j;}
async function accTok(){if(ACC.it&&Date.now()<ACC.exp)return ACC.it;const r=await fetch('https://securetoken.googleapis.com/v1/token?key='+FB5.apiKey,{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:'grant_type=refresh_token&refresh_token='+encodeURIComponent(ACC.rt)});
 const j=await r.json().catch(()=>({}));if(!r.ok){const e=accErr(j.error&&j.error.message);if(/Oturum|bulunamadı|kapatılmış/.test(e)){ACC.rt='';ACC.it='';accStore();accUI();}throw new Error(e);}ACC.it=j.id_token;ACC.rt=j.refresh_token||ACC.rt;ACC.exp=Date.now()+(+j.expires_in||3600)*1000-60000;accStore();return ACC.it;}
const FS5=()=>'https://firestore.googleapis.com/v1/projects/'+FB5.projectId+'/databases/(default)/documents/users/'+ACC.uid;
async function accFS(path,opt){const t=await accTok();const r=await fetch(FS5()+path,Object.assign({},opt,{headers:Object.assign({'Authorization':'Bearer '+t},opt&&opt.body?{'Content-Type':'application/json'}:{})}));
 if(r.status===404)return null;const j=await r.json().catch(()=>({}));if(!r.ok)throw new Error(accErr((j.error&&(j.error.status||j.error.message))||('HTTP '+r.status)));return j;}
/* sıkıştırma: gzip + base64 (Firestore belge sınırı 1 MB) */
async function gz5(s){if(!window.CompressionStream)return{s};const cs=new Blob([s]).stream().pipeThrough(new CompressionStream('gzip'));const b=new Uint8Array(await new Response(cs).arrayBuffer());let bin='';for(let i=0;i<b.length;i+=8192)bin+=String.fromCharCode.apply(null,b.subarray(i,i+8192));return{z:btoa(bin)};}
async function ungz5(f){if(f.s)return f.s.stringValue;if(!f.z)return null;const bin=atob(f.z.bytesValue||f.z.stringValue);const b=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)b[i]=bin.charCodeAt(i);
 const ds=new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'));return await new Response(ds).text();}
function slotT(s){try{return(JSON.parse(s)._t)||0;}catch(e){return 0;}}
async function accPut(i){const k=slotKey(i);const s=localStorage.getItem(k);let body;
 if(s){const p=await gz5(s);body={fields:{t:{integerValue:String(slotT(s)||Date.now())},del:{booleanValue:false},...(p.z?{z:{bytesValue:p.z}}:{s:{stringValue:p.s}})}};}
 else body={fields:{t:{integerValue:String(Date.now())},del:{booleanValue:true}}};
 await accFS('/slots/'+i,{method:'PATCH',body:JSON.stringify(body)});}
async function accPutMeta(){const set=localStorage.getItem('km2set')||'';await accFS('',{method:'PATCH',body:JSON.stringify({fields:{user:{stringValue:ACC.user},t:{integerValue:String(Date.now())},set:{stringValue:set},slot:{integerValue:String(SLOT)}}})});}
/* tam eşitleme: her slotta en yenisi kazanır; silinmeler mezar taşıyla taşınır */
async function accSync(note){if(!accOn()||!accReady()||ACC.busy)return;ACC.busy=1;ACC.st='Eşitleniyor…';accUI();
 try{const L=await accFS('/slots?pageSize=50');const cloud={};for(const d of(L&&L.documents)||[]){const i=+d.name.split('/').pop();cloud[i]=d.fields||{};}
  let down=0,up=0;
  for(let i=0;i<NSLOT;i++){const k=slotKey(i),loc=localStorage.getItem(k),lt=loc?slotT(loc):0,c=cloud[i],ct=c?+(c.t&&c.t.integerValue||0):0,cdel=c&&c.del&&c.del.booleanValue;
   if(c&&ct>lt){if(cdel){if(loc){localStorage.removeItem(k);down++;}}else{const s=await ungz5(c);if(s){localStorage.setItem(k,s);down++;}}}
   else if(loc&&lt>ct){await accPut(i);up++;}}
  const m=await accFS('',{method:'GET'});if(m&&m.fields&&m.fields.set&&m.fields.set.stringValue&&!localStorage.getItem('km2set'))localStorage.setItem('km2set',m.fields.set.stringValue);
  await accPutMeta();ACC.last=Date.now();accStore();ACC.st=(down||up)?`Eşitlendi · ${down} indi, ${up} yüklendi`:'Eşit';
  if(down&&MODE==='title')try{showTitle(true);}catch(e){}
 }catch(e){ACC.st='Hata: '+e.message;}
 ACC.busy=0;accUI();}
/* oyun içi: gerçek kayıt yazılınca o slotu 8 sn sonra buluta gönder */
function accQueue(i){if(!accOn()||!accReady())return;ACC.q[i]=1;if(ACC.qt)return;ACC.qt=setTimeout(accFlushQ,8000);}
async function accFlushQ(){ACC.qt=0;if(ACC.busy){ACC.qt=setTimeout(accFlushQ,4000);return;}const ks=Object.keys(ACC.q);ACC.q={};if(!ks.length)return;ACC.busy=1;
 try{for(const i of ks)await accPut(+i);ACC.last=Date.now();accStore();ACC.st='Kaydedildi';}catch(e){ACC.st='Hata: '+e.message;for(const i of ks)ACC.q[i]=1;}ACC.busy=0;accUI();}
{ const _rm=Storage.prototype.removeItem;Storage.prototype.removeItem=function(k){const r=_rm.apply(this,arguments);try{if(!ACC.busy)for(let i=0;i<NSLOT;i++)if(k===slotKey(i)){accQueue(i);break;}}catch(e){}return r;};
 const _si=Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){const r=_si.apply(this,arguments);try{if(!ACC.busy&&MODE==='play'&&k===SAVEK)accQueue(SLOT);}catch(e){}return r;};}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&ACC.qt){clearTimeout(ACC.qt);accFlushQ();}});
setInterval(()=>{if(accOn()&&accReady()&&!document.hidden&&MODE==='title'&&Date.now()-ACC.last>60000)accSync();},30000);
/* giriş / kayıt / çıkış */
async function accLogin(kind,u,pw){const prev=accOwner();await accAuth(kind,u,pw);
 if(prev&&prev!==ACC.uid){ACC.busy=1;try{for(let i=0;i<NSLOT;i++)localStorage.removeItem(slotKey(i));}finally{ACC.busy=0;}} /* önceki hesabın yerel önbelleği temizlenir (o kayıtlar kendi hesabının bulutunda) */
 ACC.last=0;accStore();await accSync();}
async function accLogout(){if(!accOn())return;try{ACC.busy=0;if(ACC.qt){clearTimeout(ACC.qt);ACC.qt=0;}for(const i of Object.keys(ACC.q))await accPut(+i);ACC.q={};}catch(e){}
 ACC.busy=1;for(let i=0;i<NSLOT;i++)localStorage.removeItem(slotKey(i));ACC.busy=0;ACC.uid=ACC.rt=ACC.it=ACC.user=ACC.email='';ACC.exp=0;ACC.st='';try{localStorage.removeItem('km_acc');}catch(e){}accUI();try{showTitle(true);}catch(e){}}
async function accReset(u){const r=await fetch('https://identitytoolkit.googleapis.com/v1/accounts:sendOobCode?key='+FB5.apiKey,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({requestType:'PASSWORD_RESET',email:accMail(u)})});const j=await r.json().catch(()=>({}));if(!r.ok)throw new Error(accErr(j.error&&j.error.message));}
function accUI(){try{if(typeof frAccChip==='function')frAccChip();if(typeof accPanelRender==='function'&&!$('#accO').classList.contains('hide'))accPanelRender();}catch(e){}}
function accAgo(t){if(!t)return'hiç';const s=(Date.now()-t)/1000|0;return s<60?'az önce':s<3600?(s/60|0)+' dk önce':s<86400?(s/3600|0)+' sa önce':(s/86400|0)+' gün önce';}
/* açılışta: oturum varsa sessizce eşitle */
setTimeout(()=>{if(accOn()&&accReady())accSync();},1200);
