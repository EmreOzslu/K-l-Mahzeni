/* 700 · Zaman orkestrası: oyundaki 120'den fazla zamanlayıcı (setInterval) artık kare ortasına düşmez.
   Eskiden her biri rastgele bir anda çalışıp sayfa ölçtürüyordu; tarayıcı o anda bütün yerleşimi yeniden hesaplıyor, dövüşte takılma oluyordu.
   Burada: süresi gelen iş kuyruğa girer, kare ekrana verildikten hemen sonra (yerleşim temizken) çalışır; kare başına bütçe ~1,5 ms, artanı sonraki kareye kalır.
   Sekme gizliyken ya da kare akmıyorken eskisi gibi hemen çalışır. 60 ms'den sık olanlara dokunulmaz.
   Pencere ölçüsü (innerWidth/innerHeight) olayla ve yarım saniyede bir okunur; her okuma ayrı yerleşim hesabı doğurmaz.
   Kapatma: ?c700=0. */
const ZAMAN700=(()=>{
 const S={on:!/[?&]c700=0\b/.test(location.search),Q:new Set(),son:-1e9,n:0,ge:0,w:innerWidth,h:innerHeight};if(!S.on||typeof MessageChannel==='undefined'){S.on=false;return S;}
 const si=window.setInterval.bind(window),ci=window.clearInterval.bind(window),ct=window.clearTimeout.bind(window),st=window.setTimeout.bind(window),M=new Map(),Q=S.Q,K=new MessageChannel();
 const run700=o=>Reflect.apply(o.f,window,o.a);
 // RAF durduğunda bekleyen iş yerel interval'ına döner; eski kuyruğu tekrar çalıştırma.
 const cancel700=id=>{const n=id|0,o=M.get(n);if(o){o.d=-1;Q.delete(o);M.delete(n);}return n;};
 window.setInterval=function(f,ms,...a){if(typeof f!=='function'||!(ms>=60))return si(f,ms,...a);
  const o={f,a,d:0},id=si(()=>{if(o.d===-1)return;if(document.hidden||performance.now()-S.son>250){Q.delete(o);o.d=0;run700(o);return;}if(o.d===1)return;o.d=1;Q.add(o);},ms);M.set(id,o);return id;};
 // Tarayıcının ortak timer ID uzayında iki temizleyici de geçerlidir.
 window.clearInterval=id=>ci(cancel700(id));window.clearTimeout=id=>ct(cancel700(id));
 const D=['innerWidth','innerHeight'].map(k=>{const d=Object.getOwnPropertyDescriptor(window,k)||Object.getOwnPropertyDescriptor(Window.prototype,k);return d&&d.get&&d.configurable?d:null;});
 const oku=()=>{if(D[0]&&D[1]){S.w=D[0].get.call(window);S.h=D[1].get.call(window);}};
 if(D[0]&&D[1]){oku();Object.defineProperty(window,'innerWidth',{configurable:true,enumerable:true,get:()=>S.w,set(v){D[0].set&&D[0].set.call(window,v);}});Object.defineProperty(window,'innerHeight',{configurable:true,enumerable:true,get:()=>S.h,set(v){D[1].set&&D[1].set.call(window,v);}});
  for(const e of ['resize','orientationchange'])addEventListener(e,oku,true);if(window.visualViewport)visualViewport.addEventListener('resize',oku);document.addEventListener('fullscreenchange',oku,true);}
 let ot=0,pending700=false;const viewport700=!!(D[0]&&D[1]);
 const post700=()=>{if(!pending700){pending700=true;K.port2.postMessage(0);}};
 const hata700=x=>{if(typeof window.reportError==='function')window.reportError(x);else st(()=>{throw x;},0);};
 K.port1.onmessage=()=>{pending700=false;const t=performance.now();if(viewport700&&t-ot>500){ot=t;oku();}if(!Q.size)return;const b=Q.size>20?4:1.5;
  for(const o of Q){Q.delete(o);if(o.d!==1)continue;o.d=0;S.n++;try{run700(o);}catch(x){hata700(x);}if(performance.now()-t>=b)break;}S.ge=Math.max(S.ge,Q.size);if(document.hidden&&Q.size)post700();};
 // Boş karede MessageChannel işi yok; gönderilmiş iş henüz alınmadıysa yenisini biriktirme.
 const kare=t=>{requestAnimationFrame(kare);S.son=performance.now();if(Q.size||(viewport700&&S.son-ot>500))post700();};requestAnimationFrame(kare);
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&Q.size)post700();});
 return S;
})();
