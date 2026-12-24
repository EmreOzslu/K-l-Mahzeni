const $=id=>document.getElementById(id);
const status=s=>{$('status').textContent=s;};
const retry=show=>{$('authRetry').hidden=!show;};
$('authRetry').addEventListener('click',()=>location.reload());
let busy=false, google, navigating=false;
const params=new URLSearchParams(location.search);
const applying=params.get('apply')==='google';
const dashboard=location.pathname==='/yonetim';
const accountMode=!applying&&params.get('mode')==='account';
const ownerMode=dashboard||(!applying&&params.get('mode')==='owner');
const noSession=params.get('session')==='missing';
const noStorage=params.get('session')==='storage';
const problem=params.get('problem');
if(ownerMode){
 document.querySelector('h1').textContent=dashboard?'Sahip paneli':'Oyun sahibi girişi';
 $('intro').textContent='Mevcut oyun sahibi hesabınla giriş yap. Bu ekrandan testçi kaydı veya yeni sahip hesabı oluşturulmaz.';
 $('beta-access-note').hidden=true;
 $('owner-note').hidden=false;
}
if(applying){
 document.querySelector('h1').textContent='Beta erişimi iste';
 $('intro').textContent='İkinci mahzeni geçtin. Devamı için başvurunu gönder.';
 $('google-apply-info').hidden=false;
 $('beta-access-note').hidden=true;
}

if(noStorage)status('Tarayıcı oyun kayıtları için cihaz depolamasına izin vermiyor. Safari’de normal bir sekmede aç.');
if(problem&&['google_required','verification_required','verification_service','verification_provider','verification_identity','owner_account_required','not_approved','unavailable','expired'].includes(problem))status(explain({code:problem}));
if(noSession)status('Oturum bu tarayıcıda bulunamadı. Bağlantıyı Safari veya Chrome’da normal bir sekmede açıp tekrar giriş yap.');
if(dashboard){$('signin').hidden=true;$('intro').textContent='Oturum doğrulanıyor…';}
const sdkRoot='https://www.gstatic.com/firebasejs/13.5.0/';
async function initGoogle(){
 const config=await json('/api/auth/config');
 const apiKey=config.apiKey;
 if(config.googleEnabled!==true){$('google-wait').hidden=true;retry(true);status('Google girişi şu anda kullanılamıyor. Biraz sonra tekrar dene.');return;}
 // The CDN can leave a module request pending. Never leave a permanent spinner.
 let timer;const [a,f]=await Promise.race([Promise.all([import(sdkRoot+'firebase-app.js'),import(sdkRoot+'firebase-auth.js')]),new Promise((_,reject)=>{timer=setTimeout(()=>reject(new Error('Google yükleme zaman aşımı')),18000);})]).finally(()=>clearTimeout(timer));
 const app=a.initializeApp({apiKey,authDomain:'kul-mahzeni.firebaseapp.com',projectId:'kul-mahzeni'},'km-google');
 const auth=f.initializeAuth(app,{persistence:f.inMemoryPersistence,popupRedirectResolver:f.browserPopupRedirectResolver});
 google={f,auth};
 if(applying)$('google').textContent='Google ile erişim iste';
 else if(ownerMode)$('google').textContent='Google ile sahip girişi';
 $('google-wait').hidden=true;
 $('google').hidden=false;retry(false);
}
// Close/dismiss is reported by the provider; a bounded wait also keeps the form usable
// in embedded mobile browsers that don't deliver the popup return event.
async function googlePopup(f,auth,provider){
 let timer;
 try{return await Promise.race([f.signInWithPopup(auth,provider),new Promise((_,reject)=>{
   timer=setTimeout(()=>reject(Object.assign(new Error(),{code:'google_return_timeout'})),60000);
 })]);}finally{clearTimeout(timer);}
}
async function startGoogle(){
 if(!google)return;
 const {f,auth}=google,provider=new f.GoogleAuthProvider();
 provider.setCustomParameters({prompt:'select_account'});
 status('Google hesabını seç…');
 try{
  const {user}=await googlePopup(f,auth,provider);
  if(!user.emailVerified)throw new Error('Google hesabının e-posta adresi doğrulanmalı.');
  const token=await user.getIdToken();
  if(!applying){await openBeta(token);return;}
  const a=await json('/api/request/google',{method:'POST',headers:{Authorization:'Bearer '+token}});
  if(a.alreadyApproved===true){await openBeta(token);return;}
  if(a.accepted!==true)throw new Error('Başvuru kaydedilemedi. Tekrar dene.');
  status('Başvurun kaydedildi. Oyun sahibi onayladıktan sonra Google hesabınla betaya girebilirsin.');
 }finally{await f.signOut(auth).catch(()=>{});}
}

async function json(url,init={}){
 let r,b;const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),18000);
 try{
  r=await fetch(url,{cache:'no-store',credentials:'same-origin',redirect:'error',...init,signal:controller.signal});
  try{b=await r.json();}catch(e){if(controller.signal.aborted)throw e;b=null;}
 }catch{throw new Error('Sunucuya bağlanılamadı veya yanıt gecikti. Tekrar dene.');}
 finally{clearTimeout(timer);}
 if(!r.ok)throw Object.assign(new Error('İşlem tamamlanamadı.'),{http:r.status,code:b?.error?.message||b?.error});
 if(!b||typeof b!=='object'||Array.isArray(b))throw new Error('Sunucu geçerli yanıt vermedi. Tekrar dene.');
 return b;
}
const post=(method,body)=>({method,headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
function explain(e){
 if(e.code==='google_return_timeout'||e.code==='auth/web-storage-unsupported'||e.code==='auth/operation-not-supported-in-this-environment')
  return 'Google girişi bu pencerede betaya dönemedi. Sayfayı Safari veya Chrome’da aç ve tekrar dene.';
 if(e.code==='verification_service')return 'Betanın Firebase doğrulama servisine erişimi kesildi. Hesabın değişmedi. Sorun kimliği: BETA-DOĞRULAMA.';
 if(e.code==='verification_provider')return 'Firebase bu giriş oturumunu reddetti. Sorun kimliği: BETA-GOOGLE.';
 if(e.code==='verification_identity')return 'Firebase mevcut girişin kimlik bilgilerini doğrulayamadı. Sorun kimliği: BETA-KİMLİK.';
 if(e.code==='verification_required')return 'Kimlik doğrulaması tamamlanamadı. Doğrulanmış Google hesabınla tekrar dene.';
 if(e.code==='auth/popup-closed-by-user')return 'Google girişi kapatıldı.';
 if(e.code==='auth/popup-blocked')return 'Tarayıcı Google penceresini engelledi. Açılır pencereye izin verip tekrar dene.';
 if(e.code==='auth/operation-not-allowed'||e.code==='auth/unauthorized-domain')return 'Google girişi şu anda kullanılamıyor.';
 if(e.code==='owner_account_required')return 'Bu hesap oyun sahibi hesabı olarak doğrulanmadı. Doğru Google hesabını seç.';
 if(e.code==='google_required')return 'Bu betada yalnızca Google hesabıyla giriş yapabilirsin.';
 if(e.code==='auth/account-exists-with-different-credential')return 'Bu Google adresi eski bir hesaba bağlı. Kayıtlarını değiştirmeden eşleştirmek için oyun sahibine yaz.';
 if(e.code==='not_approved')return 'Bu adres henüz beta için onaylanmamış.';
 if(/TOO_MANY/.test(e.code))return 'Çok fazla deneme yapıldı. Biraz bekle.';
 if(e.code==='request_limit')return 'Bugünkü başvuru sınırı doldu. Yarın tekrar dene.';
 if(e.code==='expired')return 'Girişin süresi doldu. Tekrar giriş yap.';
 if(e.http===503||e.code==='unavailable')return 'Hesap servisi şu anda hazır değil.';
 return e.message||'İşlem tamamlanamadı.';
}
async function lock(work){if(busy)return;busy=true;const buttons=[...document.querySelectorAll('button:not([disabled])')];for(const b of buttons)b.disabled=true;try{await work();}catch(e){status(explain(e));}finally{busy=false;for(const b of buttons)b.disabled=false;}}
async function openBeta(token){
 if(typeof token!=='string'||!token)throw new Error('Giriş sunucusu geçerli oturum döndürmedi.');
 // Top-level, same-site POST: the browser receives the cookie and game redirect
 // in a single navigation. The Firebase token stays out of URLs/storage.
 status('Google hesabın doğrulandı. Sayfan açılıyor…');
 const form=document.createElement('form');form.method='POST';form.action='/api/session/finish';form.hidden=true;
 for(const [name,value] of [['ticket',token],['intent',ownerMode?'owner':'game']]){
  const input=document.createElement('input');input.type='hidden';input.name=name;input.value=value;form.append(input);
 }
 document.body.append(form);form.submit();
}

function row(list,email,label,next){
 const li=document.createElement('li'),txt=document.createElement('span'),b=document.createElement('button');
 txt.textContent=email;b.textContent=label;b.type='button';
 b.addEventListener('click',()=>lock(()=>setGrant(email,next)));
 li.append(txt,b);list.append(li);
}
function empty(list,text){const p=document.createElement('li');p.textContent=text;list.append(p);}
async function setGrant(email,approved){
 const r=await json('/api/admin/access',post('PUT',{email,approved}));
 if(r.approved!==approved||typeof r.email!=='string')throw new Error('Yetki değişikliği doğrulanamadı.');
 status(approved?'Erişim onaylandı: '+r.email:'Erişim iptal edildi: '+r.email);
 await loadLists();
}
async function loadLists(){
 const a=await json('/api/admin/access'),yes=$('approved'),no=$('revoked'),pending=$('pending');
 for(const e of [yes,no,pending])e.replaceChildren();
 for(const x of a.items){if(x.approved===1)row(yes,x.email,'İzni kaldır',false);else row(no,x.email,'Yeniden izin ver',true);}
 if(!yes.children.length)empty(yes,'Henüz ek testçi onayı yok.');
 if(!no.children.length)empty(no,'İptal edilen erişim yok.');
 $('pending-note').textContent='';
 try{const p=await json('/api/admin/requests');for(const x of p.items)row(pending,x.email,'Onayla',true);if(!pending.children.length)empty(pending,'Bekleyen başvuru yok.');}
 catch{$('pending-note').textContent='Başvuru listesi alınamadı. Onaylananlar ayrı gösteriliyor.';}
}
async function show(who){
 $('signin').hidden=true;$('session').hidden=false;$('account').textContent=who.email;
 if(dashboard){$('intro').textContent='Oyuna, Hareket Atölyesi’ne ve testçi izinlerine buradan ulaş.';status('');}
 $('admin').hidden=!who.isAdmin;if(who.isAdmin)try{await loadLists();}catch(e){status(explain(e));}
}
$('google').addEventListener('click',()=>lock(startGoogle));
$('logout').addEventListener('click',()=>lock(async()=>{const r=await json('/api/session',{method:'DELETE'});if(r.ok!==true)throw new Error('Çıkış doğrulanamadı.');location.replace(ownerMode?'/signin.html?mode=owner':'/signin.html');}));
$('refresh').addEventListener('click',()=>lock(loadLists));
$('grant').addEventListener('submit',e=>{e.preventDefault();lock(async()=>{await setGrant($('add-email').value.trim(),true);$('grant').reset();});});
try{
 const who=await json('/api/account');
 if(typeof who.email!=='string'||!who.email||typeof who.isAdmin!=='boolean')throw new Error('Oturum bilgileri doğrulanamadı. Tekrar dene.');
 if(dashboard){
  if(!who.isAdmin){location.replace('/signin.html?mode=owner');navigating=true;}
  else await show(who);
 }else if(accountMode){
  await show(who);
 }else if(noStorage){
  status('Oturumun açık, ancak tarayıcı oyun kayıtları için depolamaya izin vermiyor. Safari’de normal bir sekmede aç.');
 }else if(who.isAdmin||!ownerMode){
  location.replace(ownerMode?'/yonetim':'/?giris=1');navigating=true;
 }else status('Bir testçi oturumu açık. Sahip hesabıyla giriş yapabilirsin.');
}catch(e){
 if(dashboard&&e.http===401){location.replace('/signin.html?mode=owner&session=missing');navigating=true;}
 else if(e.http!==401){status(explain(e));retry(true);}
}

if(!navigating&&!$('signin').hidden) void initGoogle().catch(()=>{$('google-wait').hidden=true;retry(true);status('Google girişi yüklenemedi. Bağlantını kontrol edip yeniden dene.');});

/* Presentation only. Auth routes, permissions and stored character data are untouched. */
(()=>{
 const wall=document.querySelector('.wall'), cards=Array.from(document.querySelectorAll('.portrait-focus'));
 const role=document.getElementById('spotRole'),name=document.getElementById('spotName'),lore=document.getElementById('spotLore');
 function feature(button){
  if(!cards.includes(button))return;
  cards.forEach(c=>c.setAttribute('aria-pressed',String(c===button)));
  role.textContent=button.dataset.role;name.textContent=button.dataset.title;lore.textContent=button.dataset.lore;
 }
 wall?.addEventListener('click',e=>feature(e.target.closest('button[data-archetype]')));
 const motion=document.getElementById('ambientToggle'),reduced=matchMedia('(prefers-reduced-motion: reduce)');
 function syncMotion(){
  motion.hidden=reduced.matches;
  const paused=document.body.classList.contains('ambient-paused');
  motion.setAttribute('aria-pressed',String(paused));
  motion.textContent=paused?'Hareketi aç':'Hareketi durdur';
 }
 if(motion){
  syncMotion();
  reduced.addEventListener?.('change',syncMotion);
  motion.addEventListener('click',()=>{document.body.classList.toggle('ambient-paused');syncMotion();});
 }

})();
