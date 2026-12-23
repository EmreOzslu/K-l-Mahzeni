/* 703 · Ucuz stil: arayüzde tek sayı değişince bütün sayfanın stili yeniden hesaplanmasın.
   Sorun: gövdeye bağlı "body:has(#panel:not(.hide)) …" kuralları varken tarayıcı, sayfaya giren her yazı parçasında (altın, bekleme süresi,
   görev satırı) gövdenin tamamını (~700 öğe × binlerce kural) baştan eşler. Ölçüm (4× yavaş işlemci): kare başına 58–82 ms, oyunun bütün JS'inden çok.
   Çözüm: bu kurallar yüklemede aynı öncelikle sınıfa çevrilir: body:has(X) → body:is(.h703-n, <X ile aynı öncelikte, hiç eşleşmeyen seçici>).
   Sonu "> *" olan :has kuralları da (çanta, karakter ekranı, sefer destesi) aynı yolla çevrilir.
   Sınıfı karede bir, çizimden önce bakan tek döngü yazar (yalnız değişince). Görünüş aynıdır.
   Ayrıca zaten olmayan sınıfı silmek / olanı eklemek artık öznitelik yazımı ve gözlemci uyandırmaz. Kapatma: ?c703=0 */
const STIL703=(()=>{
 const S={on:!/[?&]c703=0\b/.test(location.search),L:[],R:[],n:0,kalan:0};
 /* derleme gövdeye bağlı kuralı kilitli yazar (tools/build.py GOVDE_HAS): ilk stil hesabı onu denemesin */
 const KILIT=':not(*):has(',ac=s=>s.split(KILIT).join(':has(');
 if(!S.on){const coz=R=>{for(const r of R){if(r.selectorText&&r.selectorText.includes(KILIT))r.selectorText=ac(r.selectorText);if(r.cssRules)coz(r.cssRules);}};const f=()=>{for(const s of document.styleSheets)try{coz(s.cssRules);}catch(e){}};f();addEventListener('load',()=>setTimeout(f,0));return S;}
 {const T=DOMTokenList.prototype,r=T.remove,a=T.add;
  T.remove=function(...k){for(const x of k)if(!x||this.contains(x))return r.apply(this,k);};
  T.add=function(...k){for(const x of k)if(!x||!this.contains(x))return a.apply(this,k);};}
 const ayir=s=>{const o=[];let d=0,q='',b=0;for(let i=0;i<s.length;i++){const c=s[i];if(q){if(c===q)q='';}else if(c==='"'||c==="'")q=c;else if(c==='('||c==='[')d++;else if(c===')'||c===']')d--;else if(c===','&&!d){o.push(s.slice(b,i));b=i+1;}}o.push(s.slice(b));return o.map(x=>x.trim());};
 const kapa=(s,i)=>{let d=0,q='';for(;i<s.length;i++){const c=s[i];if(q){if(c===q)q='';}else if(c==='"'||c==="'")q=c;else if(c==='(')d++;else if(c===')'&&!--d)return i;}return -1;};
 /* seçici önceliği (kimlik, sınıf, etiket) */
 const buyuk=L=>L.map(onc).reduce((m,x)=>m[0]-x[0]||m[1]-x[1]||m[2]-x[2]?((m[0]-x[0]||m[1]-x[1]||m[2]-x[2])>0?m:x):m,[0,0,0]);
 function onc(s){const p=[0,0,0];for(let i=0;i<s.length;){const c=s[i],m=/^[\w\-\u0080-\uffff\\]+/.exec(s.slice(i+1));
   if(c==='#'){p[0]++;i+=1+m[0].length;}else if(c==='.'){p[1]++;i+=1+m[0].length;}else if(c==='['){p[1]++;i=s.indexOf(']',i)+1;}
   else if(c===':'){if(s[i+1]===':'){p[2]++;i+=2+(/^[\w-]+/.exec(s.slice(i+2))||[''])[0].length;continue;}
    const ad=m[0];i+=1+ad.length;if(s[i]==='('){const e=kapa(s,i),ic=s.slice(i+1,e);i=e+1;if(/^(is|not|has)$/.test(ad)){const x=buyuk(ayir(ic));p[0]+=x[0];p[1]+=x[1];p[2]+=x[2];}else if(ad!=='where')p[1]++;}else p[1]++;}
   else if(/[a-zA-Z]/.test(c)){p[2]++;i+=1+(m?m[0].length:0);}else i++;}
  return p;}
 /* kap: sınıfın yazılacağı öğeler (gövde ya da ":has(…) > *" kuralının çapası) */
 function sinif(arg,kap){let o=S.L.find(x=>x.arg===arg&&x.kap===kap);if(!o){o={arg,kap,q:ayir(arg).map(x=>(/^[>+~]/.test(x)?':scope ':'')+x).join(','),c:'h703-'+S.L.length,v:false};document.body.querySelector(o.q);S.L.push(o);}return o;}
 const bas=(s,i)=>{let b=i,k=0;for(;b>0;b--){const c=s[b-1];if(c===')'||c===']')k++;else if(c==='('||c==='['){if(!k)break;k--;}else if(!k&&/[\s,>+~]/.test(c))break;}return b;};
 function parca(s){const hep=/[\s>+~]\*$/.test(s);let i=0;while((i=s.indexOf(':has(',i))>=0){
   const b=bas(s,i),e=kapa(s,i+4),on=s.slice(b,i);if(e<0)break;let kap='';
   if(/^body(?![\w-])/.test(on)||on.startsWith(':is(')&&ayir(on.slice(4,kapa(on,3))).every(x=>/^body(?![\w-])/.test(x)))kap='body';
   /* sonu "> *" olan :has kuralı da bütün sayfayı kirletir */
   else if(hep){if(on)kap=on;else if(s.slice(0,b).endsWith(':not(')){const n=b-5;kap=s.slice(bas(s,n),n);}if(!/^[#.][\w-]+$/.test(kap))kap='';}
   if(!kap){i+=5;continue;}
   const arg=s.slice(i+5,e).trim(),o=sinif(arg,kap),p=buyuk(ayir(arg)),yem='h703yok '.repeat(Math.max(0,p[2]-1))+(p[2]?'h703yok':'')+'#h703yok'.repeat(p[0])+'.h703yok'.repeat(p[1]);
   const y=`:is(.${o.c}${yem?','+yem:''})`;s=s.slice(0,i)+y+s.slice(e+1);i+=y.length;}
  return s;}
 const cevir=s=>{const y=ayir(s).map(parca).join(',');return y.includes('.h703-')?y:null;};
 function gez(R){for(const r of R){if(r.selectorText&&r.selectorText.includes(':has(')){try{const e=ac(r.selectorText),y=cevir(e);if(!y&&e!==r.selectorText)r.selectorText=e;if(y){r.selectorText=y;if(r.selectorText===e)S.kalan++;else{S.n++;S.R.push([r,e,r.selectorText]);}}}catch(x){S.kalan++;S.err=String(x);}}if(r.cssRules&&r.cssRules.length)gez(r.cssRules);}}
 const G=new WeakSet();
 S.tara=()=>{for(const s of document.styleSheets){if(G.has(s))continue;try{const R=s.cssRules;if(!R.length)continue;G.add(s);gez(R);}catch(e){G.add(s);}}S.yaz();};
 S.yaz=()=>{const B=document.body;if(!B)return;for(const o of S.L){if(o.kap==='body'){const v=!!B.querySelector(o.q);if(v!==o.v){o.v=v;B.classList.toggle(o.c,v);}}
  else for(const e of document.querySelectorAll(o.kap)){const v=!!e.querySelector(o.q);if(v!==e.classList.contains(o.c))e.classList.toggle(o.c,v);}}};
 let ist=0;const iste=()=>{if(!ist){ist=1;queueMicrotask(()=>{ist=0;S.tara();});}};
 const basla=()=>{S.tara();if(!S.erken)new MutationObserver(iste).observe(document.head,{childList:true,subtree:true});let n=0;const f=()=>{requestAnimationFrame(f);S.yaz();if(++n%60===0)S.tara();};requestAnimationFrame(f);};
 /* ilk çeviri hemen: tarayıcı bir öğeyi bir kez ":has çapası" diye işaretlerse işaret kalıcıdır ve sayfaya giren her öğe gövdeyi yine baştan hesaplatır */
 if(document.body)try{S.tara();new MutationObserver(iste).observe(document.head,{childList:true,subtree:true});S.erken=1;}catch(e){S.err=String(e);}
 if(document.readyState==='complete')setTimeout(basla,0);else addEventListener('load',()=>setTimeout(basla,0));
 return S;
})();
