const $=id=>document.getElementById(id);
const status=s=>{$('status').textContent=s;};
const authBase='https://identitytoolkit.googleapis.com/v1/accounts:';
let busy=false, apiKey, google, pending;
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
 $('register').hidden=true;
 $('signup-note').hidden=true;
 $('owner-note').hidden=false;
 $('enter').textContent='Sahip hesabıyla giriş yap';
}
if(applying){
 document.querySelector('h1').textContent='Beta erişimi iste';
 $('intro').textContent='İkinci mahzeni geçtin. Devamı için başvurunu gönder.';
 $('google-apply-info').hidden=false;
 $('login').hidden=true;
 $('register').hidden=true;
}

if(noStorage)status('Tarayıcı oyun kayıtları için cihaz depolamasına izin vermiyor. Safari’de normal bir sekmede aç.');
if(problem&&['verification_required','verification_service','verification_provider','verification_identity','owner_account_required','not_approved','unavailable','expired'].includes(problem))status(explain({code:problem}));
if(noSession)status('Oturum bu tarayıcıda bulunamadı. Bağlantıyı Safari veya Chrome’da normal bir sekmede açıp tekrar giriş yap.');
if(dashboard){$('signin').hidden=true;$('intro').textContent='Oturum doğrulanıyor…';}
const canonicalEmail=value=>typeof value==='string'?value.trim().toLowerCase():'';
const sdkRoot='https://www.gstatic.com/firebasejs/13.5.0/';
async function initGoogle(){
 const config=await json('/api/auth/config');
 apiKey=config.apiKey;
 if(config.googleEnabled!==true){if(applying)status('Google başvurusu şu anda açık değil. E-posta formundan başvurabilirsin.');return;}
 const [a,f]=await Promise.all([import(sdkRoot+'firebase-app.js'),import(sdkRoot+'firebase-auth.js')]);
 const app=a.initializeApp({apiKey,authDomain:'kul-mahzeni.firebaseapp.com',projectId:'kul-mahzeni'},'km-google');
 const auth=f.initializeAuth(app,{persistence:f.inMemoryPersistence,popupRedirectResolver:f.browserPopupRedirectResolver});
 google={f,auth};
 if(applying)$('google').textContent='Google ile erişim iste';
 else if(ownerMode)$('google').textContent='Google ile sahip girişi';
 $('google').hidden=false;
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
 const email=canonicalEmail($('email').value);
 provider.setCustomParameters({prompt:'select_account',...(ownerMode&&$('email').validity.valid&&email?{login_hint:email}:{})});
 pending=undefined;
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
 }catch(e){
  if(e.code==='auth/account-exists-with-different-credential'){
   const email=canonicalEmail(e.customData?.email),credential=f.GoogleAuthProvider.credentialFromError(e);
   if(email&&credential){
    pending={email,credential};
    $('login').hidden=false;
    $('email').value=email;
    $('password').focus();
    status('Bu adresle zaten bir hesabın var. Google girişini aynı karakter kaydına bağlamak için mevcut şifrenle giriş yap.');
    return;
   }
  }
  throw e;
 }finally{await f.signOut(auth).catch(()=>{});}
}
async function linkIfPending(email,password,firebaseResult){
 const request=pending;
 if(!request||request.email!==canonicalEmail(email)||!google)return firebaseResult.idToken;
 const {f,auth}=google;
 try{
  const {user}=await f.signInWithEmailAndPassword(auth,email,password);
  if(user.uid!==firebaseResult.localId||!user.emailVerified||canonicalEmail(user.email)!==request.email)
   throw new Error('Google hesabı mevcut hesapla eşleşmedi.');
  await f.linkWithCredential(user,request.credential);
  pending=undefined;
  return await user.getIdToken(true);
 }finally{await f.signOut(auth).catch(()=>{});}
}

async function json(url,init={}){
 let r;const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),18000);
 try{r=await fetch(url,{cache:'no-store',credentials:'same-origin',redirect:'error',...init,signal:controller.signal});}
 catch{throw new Error('Sunucuya bağlanılamadı veya yanıt gecikti. Tekrar dene.');}
 finally{clearTimeout(timer);}
 const b=await r.json().catch(()=>({}));
 if(!r.ok)throw Object.assign(new Error('İşlem tamamlanamadı.'),{http:r.status,code:b.error?.message||b.error});
 return b;
}
const post=(method,body)=>({method,headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
async function firebase(action,body){
 if(!apiKey)apiKey=(await json('/api/auth/config')).apiKey;
 return json(authBase+action+'?key='+encodeURIComponent(apiKey),{...post('POST',body),credentials:'omit',referrerPolicy:'no-referrer'});
}
function explain(e){
 if(e.code==='google_return_timeout'||e.code==='auth/web-storage-unsupported'||e.code==='auth/operation-not-supported-in-this-environment')
  return 'Google girişi bu pencerede betaya dönemedi. Sayfayı Safari veya Chrome’da aç ya da e-posta ve şifrenle giriş yap.';
 if(e.code==='verification_service')return 'Betanın Firebase doğrulama servisine erişimi kesildi. Hesabın değişmedi. Sorun kimliği: BETA-DOĞRULAMA.';
 if(e.code==='verification_provider')return 'Firebase bu giriş oturumunu reddetti. Sorun kimliği: BETA-GOOGLE.';
 if(e.code==='verification_identity')return 'Firebase mevcut girişin kimlik bilgilerini doğrulayamadı. Sorun kimliği: BETA-KİMLİK.';
 if(e.code==='verification_required')return 'Kimlik doğrulaması tamamlanamadı. Doğru Google hesabını seç veya e-postandaki doğrulamayı açıp tekrar gir.';
 if(e.code==='auth/popup-closed-by-user')return 'Google girişi kapatıldı.';
 if(e.code==='auth/popup-blocked')return 'Tarayıcı Google penceresini engelledi. Açılır pencereye izin ver veya şifrenle giriş yap.';
 if(e.code==='auth/operation-not-allowed'||e.code==='auth/unauthorized-domain')return 'Google girişi şu anda kullanılamıyor. E-posta ve şifrenle girebilirsin.';
 if(e.code==='owner_account_required')return 'Bu hesap oyun sahibi hesabı olarak doğrulanmadı. Doğru Google hesabını seç veya mevcut şifreni yenile.';
 if(e.code==='not_approved')return 'Bu adres henüz beta için onaylanmamış.';
 if(/(INVALID_LOGIN_CREDENTIALS|INVALID_PASSWORD|EMAIL_NOT_FOUND)/.test(e.code))return 'E-posta veya şifre doğru değil. Hesabın varsa Şifremi unuttum seçeneğini kullan.';
 if(/TOO_MANY/.test(e.code))return 'Çok fazla deneme yapıldı. Biraz bekle.';
 if(e.code==='EMAIL_EXISTS')return 'Yeni hesap oluşturulamadı. Daha önce bu adresi kullandıysan giriş yap veya Şifremi unuttum’a dokun.';
 if(/WEAK_PASSWORD|PASSWORD_DOES_NOT_MEET/.test(e.code))return 'Daha güçlü bir şifre seç.';
 if(e.code==='request_limit')return 'Bugünkü başvuru sınırı doldu. Yarın tekrar dene.';
 if(e.code==='expired')return 'Girişin süresi doldu. Tekrar giriş yap.';
 if(e.http===503||e.code==='unavailable')return 'Hesap servisi şu anda hazır değil.';
 return e.message||'İşlem tamamlanamadı.';
}
async function lock(work){if(busy)return;busy=true;const buttons=[...document.querySelectorAll('button:not([disabled])')];for(const b of buttons)b.disabled=true;try{await work();}catch(e){status(explain(e));}finally{busy=false;for(const b of buttons)b.disabled=false;}}
async function sendReset(){
 const address=$('email');
 if(!address.reportValidity())return;
 status('Şifre yenileme isteği işleniyor…');
 try{await firebase('sendOobCode',{requestType:'PASSWORD_RESET',email:canonicalEmail(address.value)});}
 catch(e){if(!['EMAIL_NOT_FOUND','USER_DISABLED'].includes(e.code))throw e;}
 status('Bu adresle bir hesap varsa şifre yenileme bağlantısı gönderildi. Gelen kutunu ve spam klasörünü kontrol et.');
}
async function start(create){
 if(create&&(ownerMode||applying))return;

 const email=$('email').value.trim(),password=$('password').value;
 if(create&&password.length<6){status('En az 6 karakterlik bir şifre gir.');return;}
 status(create?'Hesap oluşturuluyor…':'Oturum açılıyor…');
 const f=await firebase(create?'signUp':'signInWithPassword',{email,password,returnSecureToken:true});
 $('password').value='';
 if(typeof f.idToken!=='string')throw new Error('Giriş sunucusu geçerli oturum döndürmedi.');
 const record=await firebase('lookup',{idToken:f.idToken});
 if(record.users?.length!==1)throw new Error('Hesap doğrulanamadı.');
 if(record.users[0].emailVerified!==true){
  try{await firebase('sendOobCode',{requestType:'VERIFY_EMAIL',idToken:f.idToken});}catch(e){throw new Error('Doğrulama e-postası gönderilemedi. Biraz sonra tekrar dene.');}
  status('Doğrulama e-postası gönderildi. E-postadaki bağlantıyı açıp tekrar giriş yap.');return;
 }
 let token=f.idToken,linkFailed=false;
 if(!create&&pending){
  try{token=await linkIfPending(email,password,f);}
  catch{linkFailed=true;}
  finally{pending=undefined;}
 }
 if(applying){
  $('login').hidden=true;
  status(linkFailed?'Hesaplar bağlanamadı. E-posta formundan da erişim isteyebilirsin.':'Google hesabın bağlandı. Başvuruyu göndermek için Google ile erişim iste’ye tekrar dokun.');
  return;
 }
 await openBeta(token,linkFailed);
}
async function openBeta(token,linkFailed=false){
 if(typeof token!=='string'||!token)throw new Error('Giriş sunucusu geçerli oturum döndürmedi.');
 // Top-level, same-site POST: the browser receives the cookie and game redirect
 // in a single navigation. The Firebase token stays out of URLs/storage.
 status(linkFailed?'Şifre doğrulandı. Google bağlanamadı; sayfan açılıyor…':'Giriş doğrulandı. Sayfan açılıyor…');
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
$('login').addEventListener('submit',e=>{e.preventDefault();lock(()=>start(false));});
$('google').addEventListener('click',()=>lock(startGoogle));
$('register').addEventListener('click',()=>{if(!ownerMode&&!applying&&$('login').reportValidity())lock(()=>start(true));});
$('reset').addEventListener('click',()=>lock(sendReset));
$('logout').addEventListener('click',()=>lock(async()=>{const r=await json('/api/session',{method:'DELETE'});if(r.ok!==true)throw new Error('Çıkış doğrulanamadı.');location.replace(ownerMode?'/signin.html?mode=owner':'/signin.html');}));
$('refresh').addEventListener('click',()=>lock(loadLists));
$('grant').addEventListener('submit',e=>{e.preventDefault();lock(async()=>{await setGrant($('add-email').value.trim(),true);$('grant').reset();});});
try{
 const who=await json('/api/account');
 if(dashboard){
  if(!who.isAdmin)location.replace('/signin.html?mode=owner');
  else await show(who);
 }else if(accountMode){
  await show(who);
 }else if(noStorage){
  status('Oturumun açık, ancak tarayıcı oyun kayıtları için depolamaya izin vermiyor. Safari’de normal bir sekmede aç.');
 }else if(who.isAdmin||!ownerMode){
  location.replace(ownerMode?'/yonetim':'/?giris=1');
 }else status('Bir testçi oturumu açık. Sahip hesabıyla giriş yapabilirsin.');
}catch(e){
 if(dashboard&&e.http===401)location.replace('/signin.html?mode=owner&session=missing');
 else if(e.http!==401)status(explain(e));
}

if(!$('signin').hidden) void initGoogle().catch(()=>{if(ownerMode)status('Google girişi yüklenemedi. Şifre veya şifre yenileme ile devam edebilirsin.');if(applying)status('Google girişi şu anda açılamadı. E-posta formundan başvurabilirsin.');});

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
 const pass=document.getElementById('password'),visibility=document.getElementById('passView');
 if(pass&&visibility){
  visibility.hidden=false;
  visibility.addEventListener('click',()=>{
   const show=pass.type==='password';pass.type=show?'text':'password';
   visibility.setAttribute('aria-pressed',String(show));visibility.textContent=show?'Gizle':'Göster';
   pass.focus({preventScroll:true});
  });
  pass.form?.addEventListener('submit',()=>{pass.type='password';visibility.setAttribute('aria-pressed','false');visibility.textContent='Göster';},true);
 }
})();
