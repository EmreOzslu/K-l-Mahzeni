/* ================= KEYG28 · Yazı kutusuna yazarken oyun kısayolları çalışmasın =================
   Sorun: ~10 modülün pencere/belge düzeyindeki keydown dinleyicisi (O ayarlar, U sezon, L/N kitap, R, Y/V/B, X, M, tuş yeniden atama…)
   yazı kutusu kontrolü yapmıyordu; oda kodu ya da isim yazarken bir harf, yazının üstüne başka bir panel açıyordu.
   Çözüm: her şeyden önce yüklenir; window/document/body'ye eklenen klavye dinleyicileri, olay bir yazı alanından geliyorsa çağrılmaz
   (Esc ve F tuşları hariç). Doğrudan yazı kutusuna bağlı dinleyiciler (Enter ile gönder vb.) etkilenmez. ================= */
function edit28(t){if(!t||t.nodeType!==1)return false;const n=t.tagName;if(n==='TEXTAREA'||n==='SELECT')return true;
 if(n==='INPUT')return !/^(button|checkbox|radio|range|color|submit|reset|file|image)$/i.test(t.type||'text');return !!t.isContentEditable;}
(function(){const EP=EventTarget.prototype,_a=EP.addEventListener,_r=EP.removeEventListener,K={keydown:1,keyup:1,keypress:1},W=new WeakMap();
 const top=o=>o===window||o===document||(typeof document!=='undefined'&&(o===document.body||o===document.documentElement));
 EP.addEventListener=function(type,fn,opt){if(Object.hasOwn(K,type)&&fn&&top(this)){let byTarget=W.get(this);if(!byTarget){byTarget=new WeakMap();W.set(this,byTarget);}
  let g=byTarget.get(fn);if(!g){g=function(e){if(edit28(e.target)&&e.key!=='Escape'&&!/^F\d+$/.test(e.key||''))return;
   return typeof fn==='function'?fn.call(this,e):fn.handleEvent(e);};byTarget.set(fn,g);}return _a.call(this,type,g,opt);}return _a.call(this,type,fn,opt);};
 // Same callback may also be registered unwrapped on a normal input element.
 // Resolve the wrapper for this target only, even if an old body was replaced.
 EP.removeEventListener=function(type,fn,opt){return _r.call(this,type,(Object.hasOwn(K,type)&&fn&&W.get(this)?.get(fn))||fn,opt);};})();
