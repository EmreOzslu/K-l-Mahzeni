/* ================= v1.9 Ön yüz: başlangıç ekranı, hesap paneli, karakter yaratma sahnesi ================= */
(function(){const st=$('#startO');if(!st)return;const box=st.firstElementChild;st.classList.add('fr5');
 const logo=$('#s1title'),cont=$('#bCont'),nw=$('#bNew'),sl=$('#bSlots');
 [...box.querySelectorAll('button')].forEach(b=>{if(/Bulut/.test(b.textContent))b.remove();});
 const ash=Array.from({length:22},(_,i)=>`<i style="left:${(i*37)%100}%;animation-delay:${-(i*1.37)%9}s;animation-duration:${7+(i*13)%7}s;--dx:${((i*29)%40)-20}px"></i>`).join('');
 const wrap=document.createElement('div');wrap.className='fr5w';
 wrap.innerHTML=`<div class="fr5ash">${ash}</div><div class="fr5l"><div class="fr5logo"></div><div class="fr5tag"><span></span>BİR İNİŞ HİKÂYESİ · SEZON 1<span></span></div><div class="fr5m"></div><div class="fr5hint">Dokunmatik: solda joystick, sağda beceriler · Klavye: WASD, Space, 1–4, Shift, Q/E</div></div>
 <button class="fr5acc" id="fr5acc"></button><div class="fr5ver">${typeof KMLBL!=='undefined'?KMLBL.toLocaleUpperCase('tr-TR'):''}</div>`;
 if(logo)wrap.querySelector('.fr5logo').appendChild(logo);else wrap.querySelector('.fr5logo').innerHTML='<h1>Ashbelow</h1>';
 const m=wrap.querySelector('.fr5m');const item=(b,ic,sub)=>{b.classList.add('fr5i');b.dataset.ic=ic;if(sub)b.dataset.sub=sub;m.appendChild(b);};
 item(cont,'▶');item(nw,'✦','Kül Şövalyesi veya Fırtına Cadısı ile başla');item(sl,'❖','Tüm karakterlerin');
 const ab=document.createElement('button');ab.className='btn';ab.id='bAcc';ab.textContent='Hesap';item(ab,'☁','Kayıtların her cihazda');ab.onclick=()=>accOpen();
 box.style.display='none';st.appendChild(wrap);
 const acc=document.createElement('div');acc.id='accO';acc.className='hide';document.body.appendChild(acc);
 $('#fr5acc').onclick=()=>accOpen();})();
/* devam kartı: emblem + isim + sınıf/seviye */
{const _st=showTitle;showTitle=function(){const r=_st.apply(this,arguments);try{const b=$('#bCont');const d=loadSave();if(d&&b){const C=CLASSES[d.cls];
 b.style.setProperty('--cc',C.rc);b.innerHTML=`<svg viewBox="0 0 48 48">${EMBLEM[d.cls]||''}</svg><span><small>${T16('DEVAM ET','CONTINUE')}</small><b>${esc(d.name)}</b><em>${esc(typeof semanticLabel473==='function'?semanticLabel473(C.n):C.n)} · ${d.ilah?T16('İlah ','Divine ')+d.ilah:T16('Seviye ','Level ')+d.lvl}${d.maxFloor?' · '+T16(d.maxFloor+'. kat','Floor '+d.maxFloor):''}</em></span><u>›</u>`;b.classList.add('fr5c');}
 const sb=$('#bSlots');if(sb){const n=(sb.textContent.match(/\((\d+)\/16\)/)||[])[1];sb.textContent=T16('Karakterler','Characters');if(n)sb.dataset.sub=n+T16(' / 16 yuva dolu',' of 16 slots used');}const yb=$('#bNew');if(yb)yb.dataset.sub=T16('Kül Şövalyesi veya Fırtına Cadısı ile başla','Begin as the Ash Knight or the Storm Witch');frAccChip();if(typeof VITRIN996!=='undefined'){VITRIN996.koru(document.querySelector('#bCont b'));VITRIN996.ciz();}}catch(e){}return r;};}
function frAccChip(){const c=$('#fr5acc');if(!c)return;const ab=$('#bAcc');
 if(accOn()){c.className='fr5acc on';c.innerHTML=`<i></i><span><b>${esc(ACC.user||'Hesap')}</b><small>${ACC.busy?'Eşitleniyor…':ACC.st&&/Hata/.test(ACC.st)?esc(ACC.st):'Bulutta · '+accAgo(ACC.last)}</small></span>`;if(ab)ab.dataset.sub=T16(ACC.user+' olarak giriş yapıldı','Signed in as '+ACC.user);}
 else{c.className='fr5acc';c.innerHTML=`<i></i><span><b>${T16('Misafir','Guest')}</b><small>${T16('Kayıtlar bu cihazda · Giriş yap','Saved on this device · Sign in')}</small></span>`;if(ab)ab.dataset.sub=T16('Giriş yap · kayıtların her cihazda','Sign in · your saves on every device');}}
/* ---- hesap paneli ---- */
let ACCT='in';
function accOpen(){const o=$('#accO');o.classList.remove('hide');accPanelRender();}
function accClose(){$('#accO').classList.add('hide');}
function accPanelRender(){const o=$('#accO');let h=`<div class="acc5"><button class="acx" data-a="x">✕</button><div class="acch"><div class="accem">☁</div><div><h2>Hesap</h2><small>Karakterlerin hesabına bağlanır: iPad'de, telefonda ve APK'da aynı kayıt.</small></div></div>`;
 if(!accReady())h+=`<div class="accw">Hesap sunucusu henüz bağlanmadı. Firebase kurulumu tamamlanınca burası açılacak; o zamana kadar kayıtlar bu cihazda tutuluyor.</div>`;
 else if(accOn()){h+=`<div class="accp"><div class="acca">${esc((ACC.user||'?')[0].toUpperCase())}</div><div><b>${esc(ACC.user)}</b><small>${ACC.busy?'Eşitleniyor…':esc(ACC.st||'Bağlı')} · son eşitleme ${accAgo(ACC.last)}</small></div></div>
  <div class="accb"><button class="btn pri" data-a="sync">⟳ Şimdi eşitle</button><button class="btn" data-a="out">Çıkış yap</button></div>
  <div class="accn">Oyun içinde her kayıt birkaç saniye içinde buluta gider. Çıkış yapınca bu cihazdaki kopyalar silinir, karakterlerin hesabında kalır.</div>`;}
 else{h+=`<div class="acct"><button class="${ACCT==='in'?'on':''}" data-a="tin">Giriş</button><button class="${ACCT==='up'?'on':''}" data-a="tup">Hesap oluştur</button></div>
  <label>Kullanıcı adı ya da e-posta<input id="accU" autocomplete="username" autocapitalize="off" spellcheck="false" maxlength="60" value="${esc(ACC.user||'')}"></label>
  <label>Şifre<input id="accP" type="password" autocomplete="${ACCT==='up'?'new-password':'current-password'}" maxlength="64"></label>
  ${ACCT==='up'?'<label>Şifre (tekrar)<input id="accP2" type="password" autocomplete="new-password" maxlength="64"></label>':''}
  <div class="acce" id="accE"></div>
  <div class="accb"><button class="btn pri" data-a="go">${ACCT==='up'?'Hesabı oluştur':'Giriş yap'}</button>${ACCT==='in'?'<button class="btn" data-a="rst">Şifremi unuttum</button>':''}</div>
  <div class="accn">${ACCT==='up'?'Bu cihazdaki mevcut karakterlerin yeni hesabına taşınır. E-posta ile kayıt olursan şifre sıfırlama da çalışır.':'Misafir olarak oynamaya devam edebilirsin; istediğin an giriş yapıp karakterlerini buluta taşırsın.'}</div>`;}
 o.innerHTML=h+'</div>';
 o.onclick=async e=>{const b=e.target.closest('[data-a]');if(e.target===o){accClose();return;}if(!b)return;const a=b.dataset.a;const E=$('#accE');const er=t=>{if(E){E.textContent=t;E.classList.add('on');}};
  if(a==='x')return accClose();if(a==='tin'||a==='tup'){ACCT=a==='tin'?'in':'up';return accPanelRender();}
  if(a==='sync'){await accSync();return;}if(a==='out'){if(!b.dataset.ok){b.dataset.ok=1;b.textContent='Emin misin? Tekrar bas';return;}b.disabled=true;await accLogout();accPanelRender();return;}
  const u=($('#accU')||{}).value||'',p=($('#accP')||{}).value||'';
  if(a==='rst'){if(u.indexOf('@')<0)return er('Şifre sıfırlama sadece e-postayla açılan hesaplarda var.');try{await accReset(u);er('Sıfırlama bağlantısı e-postana gönderildi.');}catch(x){er(x.message);}return;}
  if(a==='go'){if(u.trim().length<3)return er('Kullanıcı adı en az 3 karakter.');if(p.length<6)return er('Şifre en az 6 karakter.');if(ACCT==='up'&&p!==(($('#accP2')||{}).value||''))return er('Şifreler aynı değil.');
   b.disabled=true;b.textContent='Bağlanıyor…';try{await accLogin(ACCT==='up'?'signUp':'signInWithPassword',u,p);sfx&&sfx('buff');accPanelRender();frAccChip();}catch(x){b.disabled=false;b.textContent=ACCT==='up'?'Hesabı oluştur':'Giriş yap';er(x.message);}}};
 o.onkeydown=e=>{e.stopPropagation();if(e.key==='Enter'){const g=o.querySelector('[data-a="go"]');if(g)g.click();}if(e.key==='Escape')accClose();};
 o.onkeyup=e=>e.stopPropagation();}
/* ---- karakter yaratma sahnesi: başlık, sınıf plakası, sinematik kadraj ---- */
(function(){const c=$('#createO');if(!c)return;c.classList.add('cr5');const plate=document.createElement('div');plate.className='cr5p';plate.id='cr5p';c.appendChild(plate);
 const hd=document.createElement('div');hd.className='cr5h';hd.innerHTML='<b>KARAKTERİNİ YARAT</b><span><i class="on">Sınıf</i><i>İsim</i><i>Görünüm</i></span>';c.appendChild(hd);
 const n=$('#cName');if(n)n.addEventListener('input',()=>crSteps());})();
function crSteps(){const s=$$('.cr5h i');if(!s.length)return;const nm=(($('#cName')||{}).value||'').trim().length>=2;s[1].classList.toggle('on',nm);s[2].classList.toggle('on',nm&&SELCLOAK>0);}
{const _rc=renderCreate;renderCreate=function(){const r=_rc.apply(this,arguments);try{const C=CLASSES[SELCLS];const c=$('#createO');c.style.setProperty('--cc5',C.rc);
 const dif=C.stars&&C.stars.diff||1;$('#cr5p').innerHTML=`<small>${esc(C.res||'')} · ${C.wpn.map(creatorWeapon178).join(' · ')}</small><b>${C.n}</b><em>Zorluk ${'◆'.repeat(dif)}<u>${'◆'.repeat(5-dif)}</u></em>`;
 const p=$('#cr5p');p.classList.remove('in');void p.offsetWidth;p.classList.add('in');crSteps();}catch(e){}return r;};}
{const _pt=previewTick;previewTick=function(dt){const r=_pt.apply(this,arguments);try{if(MODE==='create'&&P&&P.rig){const ph=innerHeight<500;camera.position.set(30.2,ph?1.95:2.1,33.4+(ph?5.0:5.4));camera.lookAt(30.2,ph?1.1:1.2,33.4);torch.intensity=1.25;}}catch(e){}return r;};}
/* açılış: wrapper'lar kurulmadan önce çizilen başlığı yenile; başlık/yaratma ekranında dünya etiketlerini gizle */
setTimeout(()=>{try{if(MODE==='title')showTitle(true);frAccChip();}catch(e){}},0);
setInterval(()=>{try{document.body.classList.toggle('m5menu',MODE==='title'||MODE==='create');}catch(e){}},250);
/* yaratma sahnesi: kamera ile karakter arasından geçen NPC/obje görüntüyü kapatmasın */
const CRH5=new Set();
setInterval(()=>{try{const on=MODE==='create'&&P&&P.rig;const L=on?[...(Z&&Z.group?Z.group.children:[]),...scene.children]:[];
 if(on){for(const o of L){if(o===P.rig.root||!o.visible||o.isLight||o.isCamera)continue;const p=o.position;if(p.x>27.6&&p.x<32.8&&p.z>33.8&&p.z<40.0&&!(o.geometry&&o.isInstancedMesh)){o.visible=false;CRH5.add(o);}}}
 else if(CRH5.size){CRH5.forEach(o=>o.visible=true);CRH5.clear();}}catch(e){}},120);
