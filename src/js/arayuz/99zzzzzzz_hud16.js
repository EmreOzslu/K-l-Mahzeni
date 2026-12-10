/* V7-35: HUD16 yerleşim iticisi (hudLay16, inline translate) kaldırıldı; HUD tek sabit düzen. Aşağıda yalnız Hata 9 (odak işareti). */

/* Hata 9 · menüde fare/dokunmayla seçilen düğmede odak görünmüyordu: odak işareti (.pfoc) eski düğmede kalıyor
   ya da yeniden çizimde kayboluyordu. Kumanda bağlıysa ya da kumanda odağı kullanıldıysa işareti tıklanan düğmeye taşı. */
document.addEventListener('pointerup',ev=>{try{
  if(typeof focusables!=='function'||typeof PFE==='undefined')return;
  let pad=!!PFE;if(!pad&&navigator.getGamepads){for(const g of navigator.getGamepads())if(g&&g.connected){pad=true;break}}
  if(!pad)return;
  const L=focusables();if(!L||!L.length)return;
  let b=ev.target;while(b&&b!==document.body&&!L.includes(b))b=b.parentElement;
  if(!b||b===document.body)return;
  const S=typeof pfSig==='function'?pfSig(b):null,mark=typeof pfMark16==='function'?pfMark16:padMark;
  // Tıklama işleyicisi paneli yeniden çizebilir: çizimden sonra aynı düğmeyi (ya da imzasıyla eşini) işaretle.
  setTimeout(()=>{try{if(b.isConnected){if(PFE!==b)mark(b);return}if(S&&typeof pfFind16==='function'){const c=pfFind16(S);if(c&&c!==PFE)mark(c)}}catch(e){}},60);
}catch(e){}},true);
