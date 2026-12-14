const $=id=>document.getElementById(id);
const status=s=>{$('status').textContent=s;};
const authBase='https://identitytoolkit.googleapis.com/v1/accounts:';
let busy=false, apiKey;
async function json(url,init={}){
 let r; try{r=await fetch(url,{cache:'no-store',redirect:'error',...init});}catch{throw new Error('Sunucuya bağlanılamadı. Tekrar dene.');}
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
 if(e.code==='not_approved')return 'Bu adres henüz beta için onaylanmamış.';
 if(/(INVALID_LOGIN_CREDENTIALS|INVALID_PASSWORD|EMAIL_NOT_FOUND)/.test(e.code))return 'E-posta veya şifre doğru değil.';
 if(/TOO_MANY/.test(e.code))return 'Çok fazla deneme yapıldı. Biraz bekle.';
 if(e.code==='EMAIL_EXISTS')return 'Hesap zaten var. Giriş yapmayı dene.';
 if(/WEAK_PASSWORD|PASSWORD_DOES_NOT_MEET/.test(e.code))return 'Daha güçlü bir şifre seç.';
 if(e.http===503)return 'Hesap servisi şu anda hazır değil.';
 return e.message||'İşlem tamamlanamadı.';
}
async function lock(work){if(busy)return;busy=true;const buttons=[...document.querySelectorAll('button:not([disabled])')];for(const b of buttons)b.disabled=true;try{await work();}catch(e){status(explain(e));}finally{busy=false;for(const b of buttons)b.disabled=false;}}
async function start(create){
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
 const a=await json('/api/session',{method:'POST',headers:{Authorization:'Bearer '+f.idToken}});
 if(typeof a.expiresIn!=='number'||a.expiresIn<=0)throw new Error('Beta oturumu açılamadı.');
 const who=await json('/api/account');
 status('Giriş doğrulandı.');await show(who);
 if(!who.isAdmin)location.assign('/');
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
 $('admin').hidden=!who.isAdmin;if(who.isAdmin)try{await loadLists();}catch(e){status(explain(e));}
}
$('login').addEventListener('submit',e=>{e.preventDefault();lock(()=>start(false));});
$('register').addEventListener('click',()=>{if($('login').reportValidity())lock(()=>start(true));});
$('logout').addEventListener('click',()=>lock(async()=>{const r=await json('/api/session',{method:'DELETE'});if(r.ok!==true)throw new Error('Çıkış doğrulanamadı.');location.reload();}));
$('refresh').addEventListener('click',()=>lock(loadLists));
$('grant').addEventListener('submit',e=>{e.preventDefault();lock(async()=>{await setGrant($('add-email').value.trim(),true);$('grant').reset();});});
try{const who=await json('/api/account');await show(who);}catch(e){if(e.http!==401)status(explain(e));}
