/* 430 · Emre 2026-12-13: masaüstü/iPad HUD'u eğri büğrü.
   Neden: "Tuşları düzenle" (77) ile sürüklenen konumlar tek SET.btn77'de tutuluyordu; ayarlar hesapla eşitlendiği için
   telefonda mobil halkaya göre kaydırılan tuşlar iPad/masaüstü çubuğuna da aynı kaymayla uygulanıyordu.
   Şimdi kaymalar HUD moduna göre ayrı: mobil → SET.btn77m, masaüstü → SET.btn77p. Eski SET.btn77 telefonda yapıldığı için mobile taşınır.
   77'nin kodu değişmez: SET.btn77 artık o anki modun kaydına bakan, JSON'a yazılmayan bir erişimci. */
const BTN430={m:'btn77m',p:'btn77p',mode:''};
function mode430(){
 try{const b=document.body;if(b.classList.contains('hud-mob'))return 'm';if(b.classList.contains('hud-pc'))return 'p';
  if(typeof hudMode==='function')return hudMode()==='mob'?'m':'p';}catch(e){}
 return 'p';
}
{
 const own=Object.getOwnPropertyDescriptor(SET,'btn77');
 if(own&&'value' in own){
  if(own.value&&typeof own.value==='object'&&Object.keys(own.value).length&&!SET.btn77m)SET.btn77m=own.value;
  delete SET.btn77;
 }
 Object.defineProperty(SET,'btn77',{configurable:true,enumerable:false,
  get(){return SET[BTN430[mode430()]];},
  set(v){SET[BTN430[mode430()]]=v&&typeof v==='object'?v:{};}});
 try{saveSet();}catch(e){}
}
/* mod değişince (döndürme, kumanda, pencere boyu) doğru kaymaları yeniden uygula */
{const _hl=hudLayout;hudLayout=function(){const r=_hl.apply(this,arguments);try{const m=mode430();if(m!==BTN430.mode){BTN430.mode=m;btApply77();}}catch(e){}return r;};}
setTimeout(()=>{try{BTN430.mode=mode430();btApply77();}catch(e){}},1600);
