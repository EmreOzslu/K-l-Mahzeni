/* ================= Alfa 1.2 · Çevrimiçi
   1) Partiyle açık dünya: lider açık dünyaya (4 yön) girince konuklar aynı dünyaya götürülür. Canavarları yalnız lider doğurur ve yayınlar;
      konukta yerel (eşitlenmemiş) doğum olmaz. Geç gelen konuk için lider canlı düşmanları yeniden yayınlar.
   2) Oda sahibi doğrulaması: konuktan gelen hasar paketleri (dm) makul tavanla sınırlanır, saniyelik bütçe aşılırsa kırpılır ================= */
{const _zk=zoneKey;zoneKey=function(z){z=z||Z;if(z&&z.world){const d=z.dir10?WDIR10.list[z.dir10]:WDIR10.p;return'w:'+(d?d.seed:9091);}return _zk.apply(this,arguments);};}
const NW12={sp:0};
function worldDir12(){return Z&&Z.world?(Z.dir10||'bozkir'):null;}
function hostWorld12(){if(!NET.on||!NET.host)return;const d=worldDir12();if(!d)return;try{bcast({k:'w12',d,lead:P.name},false);}catch(e){}}
{const _ed=enterDir10;enterDir10=function(k){const r=_ed.apply(this,arguments);hostWorld12();return r;};}
{const _ew=enterWorld;enterWorld=function(){const r=_ew.apply(this,arguments);if(!WDIR10.p)setTimeout(hostWorld12,0);return r;};}
function guestWorld12(d){if(P.dead)return;if(worldDir12()===d)return;NET.lock=1;try{if(d==='bozkir')enterWorld();else enterDir10(d);}finally{NET.lock=0;}
 if(Z&&Z.world){for(const e of Z.enemies.slice())if(e.nid==null){if(e.rig&&e.rig.root.parent)e.rig.root.parent.remove(e.rig.root);Z.enemies.splice(Z.enemies.indexOf(e),1);}
  banner('Parti','Lider seni açık dünyaya götürdü');try{bcast({k:'w12ok',z:zoneKey()},false);}catch(e){}}}
{const _se=spawnEnemy;spawnEnemy=function(z,t,x,y,rar,o){if(NET.on&&!NET.host&&z&&z.world&&!NW12.sp)return null;return _se.apply(this,arguments);};}
{const _nr=netRecv;netRecv=function(p,m){if(m){if(m.k==='w12'){if(!NET.host)guestWorld12(m.d);return true;}
  if(m.k==='w12ok'){if(NET.host&&zoneKey()===m.z){for(const e of Z.enemies)if(e.nid!=null&&!e.dead)try{sendP(p,{k:'sp',z:m.z,n:e.nid,t:e.t,x:e.x,y:e.z,r:e.rar,o:{boss:e.boss,aggro:1}});}catch(x){}}return true;}
  if(m.k==='sp'){NW12.sp++;try{return _nr.apply(this,arguments);}finally{NW12.sp--;}}
  if(m.k==='dm'&&NET.host&&typeof m.v==='number'){const now=performance.now(),b=p.b12||(p.b12={t:now,s:0});if(now-b.t>1000){b.t=now;b.s=0;}
   const cap=Math.max(5000,(ST.maxHp||1000)*40);m.v=Math.max(0,Math.min(m.v,cap,cap*3-b.s));b.s+=m.v;if(!m.v)return true;}}
 return _nr.apply(this,arguments);};}
/* konukta dünya doğurucusu çalışmaz (WT.sp hiç sıfırlanmaz) */
XTICK.push(()=>{if(NET.on&&!NET.host&&Z&&Z.world&&typeof WT!=='undefined')WT.sp=5;});
/* ---- Hesap: kurtarma e-postası bağla (kullanıcı adıyla açılmış hesaplar) · hesabı ve bulut kayıtlarını kalıcı sil ---- */
async function accIdt12(body,kind){const r=await fetch('https://identitytoolkit.googleapis.com/v1/accounts:'+kind+'?key='+FB5.apiKey,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});const j=await r.json().catch(()=>({}));if(!r.ok)throw new Error(accErr(j.error&&j.error.message));return j;}
async function accLinkMail12(mail){mail=String(mail||'').trim().toLowerCase();if(!/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/.test(mail))throw new Error('Geçerli bir e-posta yaz');const t=await accTok();
 const j=await accIdt12({idToken:t,email:mail,returnSecureToken:true},'update');if(j.idToken){ACC.it=j.idToken;ACC.rt=j.refreshToken||ACC.rt;}ACC.email=mail;accStore();
 try{await accIdt12({requestType:'VERIFY_EMAIL',idToken:ACC.it},'sendOobCode');}catch(e){}return mail;}
async function accDelete12(){const L=await accFS('/slots?pageSize=50');for(const d of(L&&L.documents)||[]){const i=d.name.split('/').pop();await accFS('/slots/'+i,{method:'DELETE'});}
 await accFS('',{method:'DELETE'});const t=await accTok();await accIdt12({idToken:t},'delete');ACC.uid='';ACC.rt='';ACC.it='';ACC.user='';ACC.email='';accStore();}
{const _ar=accPanelRender;accPanelRender=function(){_ar.apply(this,arguments);try{if(!accOn())return;const box=$('#accO .acc5');if(!box||box.querySelector('.acc12'))return;const real=ACC.email&&!/@kulmahzeni\.oyun$/.test(ACC.email);
  box.insertAdjacentHTML('beforeend',`<div class="acc12" style="margin-top:12px;border-top:1px solid #fff2;padding-top:10px;font-size:12px">
  ${real?`<div>Kurtarma e-postası: <b>${esc(ACC.email)}</b> · girişte bunu da kullanabilirsin; "Şifremi unuttum" bu adrese gider.</div>`:`<label>Kurtarma e-postası (şifreni unutursan)<input id="acc12m" type="email" autocomplete="email" maxlength="80" placeholder="ornek@posta.com"></label><button class="btn sm" data-a12="mail">E-postayı bağla</button>`}
  <div class="acce" id="acc12e" style="margin:6px 0"></div><button class="btn sm" data-a12="del" style="background:#5a1a14">Hesabı kalıcı sil</button><small style="display:block;opacity:.7;margin-top:4px">Silme: buluttaki tüm karakterlerin ve hesabın silinir; bu cihazdaki kayıtlar kalır.</small></div>`);}catch(e){}};}
document.addEventListener('click',async e=>{const b=e.target.closest&&e.target.closest('[data-a12]');if(!b)return;const E=$('#acc12e');const say=(t,ok)=>{if(E){E.textContent=t;E.classList.add('on');E.style.color=ok?'#9fe07a':'';}};
 try{if(b.dataset.a12==='mail'){const m=await accLinkMail12($('#acc12m').value);say('Bağlandı: '+m+' · doğrulama e-postası gönderildi. Artık bu adresle de giriş yapabilirsin.',true);}
  else if(b.dataset.a12==='del'){ask12('Hesap kalıcı silinsin mi?','Hesabın ve buluttaki TÜM karakterlerin silinir; bu geri alınamaz. Onay için kullanıcı adını yaz: <b>'+esc(ACC.user)+'</b>','Hesabı sil',async()=>{try{await accDelete12();say('Hesap silindi.',true);accUI();}catch(x){say(String(x.message||x));}},ACC.user);}}catch(x){say(String(x.message||x));}});
ACC_ERR.CREDENTIAL_TOO_OLD_LOGIN_AGAIN='Güvenlik için çıkış yapıp tekrar giriş yap, sonra yeniden dene';
