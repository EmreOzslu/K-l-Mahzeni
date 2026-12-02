/* ================= K4b · Ayarlar sekmeli (E7 P13): Oyun · Görsel · Ses · Kontrol · Erişilebilirlik · Hesap =================
   Mevcut satırlar yeniden yazılmaz; anahtar sözcüğe göre sekmelere etiketlenir (data-t14), aktif sekme dışındakiler CSS ile gizlenir.
   Görsel sekmesinde teknik satırlar "Gelişmiş" katlanır bölümüne taşınır. */
const ST15={tab:'oyun',tabs:[['oyun','Oyun'],['gorsel','Görsel'],['ses','Ses'],['kontrol','Kontrol'],['erisim','Erişilebilirlik'],['hesap','Hesap']]};
const RX15=[['oyun',/Yankı|Vuruş|sarsıntı|Akış ve his|iksir/i],['kontrol',/Kısayol|Kasaba turu|Tuş|Kontrol|Ekran yönü|Kumanda|Dokunmatik|Gamepad|Joystick|Titreşim/i],['ses',/Müzik|Efektler %|\bSes\b|vol10/i],['erisim',/Erişilebilirlik|Yazı boyutu|Dil \/|Renk körü|Okunak|Kontrast/i],
 ['hesap',/Bulut|GitHub|Hesap|Profil|Hata kaydı|Çevrimiçi|Online/i],['gorsel',/Görsel|Kenar|Efekt|doku|fiziği|Hasar sayıları|Klasik|ikonlar|Parlaklık|Kalite|FPS/i]];
const ADV15=/Kenar yumuşatma|Efekt dokuları|Çizim ikonlar|Çizim dokular|Karakter fiziği|Hasar sayıları|Efekt yoğunluğu/i;
function tab15(t){t=t.trim().slice(0,26);for(const[k,rx]of RX15)if(rx.test(t))return k;return'oyun';}
{const _rp=renderPanel;renderPanel=function(){const r=_rp.apply(this,arguments);try{if(PANEL!=='set')return r;const b=$('#pBody');if(!b||b.querySelector('.tabs15'))return r;
 const kids=[...b.children];let carry=null,adv=null;
 for(let i=kids.length-1;i>=0;i--){const e=kids[i],t=e.textContent||'';let k;if(e.classList.contains('sub')){const o=RX15.find(([,rx])=>rx.test(t.trim().slice(0,26)));k=o?o[0]:(carry||'oyun');}else{k=tab15(t);if(e.classList.contains('vol10'))k='ses';carry=k;}
  e.dataset.t14=k;
  if(k==='gorsel'&&!e.classList.contains('sub')&&ADV15.test(t)){if(!adv){adv=document.createElement('details');adv.className='adv15';adv.dataset.t14='gorsel';adv.innerHTML='<summary>Gelişmiş</summary>';}}}
 if(adv){const first=kids.find(e=>e.dataset.t14==='gorsel'&&!e.classList.contains('sub')&&ADV15.test(e.textContent||''));first.parentNode.insertBefore(adv,first);
  for(const e of kids)if(e.dataset.t14==='gorsel'&&!e.classList.contains('sub')&&ADV15.test(e.textContent||''))adv.appendChild(e);}
 const bar=document.createElement('div');bar.className='tabs15';
 bar.innerHTML=ST15.tabs.map(([k,n])=>`<button type="button" class="tab${ST15.tab===k?' on':''}" data-st="${k}">${n}</button>`).join('');
 b.insertAdjacentElement('afterbegin',bar);b.dataset.st15=ST15.tab;
 bar.onclick=ev=>{const x=ev.target.closest('[data-st]');if(!x)return;ST15.tab=x.dataset.st;b.dataset.st15=ST15.tab;for(const t of bar.children)t.classList.toggle('on',t===x);try{sfx('ui_tab');}catch(e){}b.scrollTop=0;};
 }catch(e){console.warn('set15',e);}return r;};}
