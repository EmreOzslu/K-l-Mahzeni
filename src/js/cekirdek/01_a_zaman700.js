/* 700 · Zaman orkestrası: oyundaki 120'den fazla zamanlayıcı (setInterval) artık kare ortasına düşmez.
   Eskiden her biri rastgele bir anda çalışıp sayfa ölçtürüyordu; tarayıcı o anda bütün yerleşimi yeniden hesaplıyor, dövüşte takılma oluyordu.
   Burada: süresi gelen iş kuyruğa girer, kare ekrana verildikten hemen sonra (yerleşim temizken) çalışır; kare başına bütçe ~1,5 ms, artanı sonraki kareye kalır.
   Sekme gizliyken ya da kare akmıyorken eskisi gibi hemen çalışır. 60 ms'den sık olanlara dokunulmaz.
   Pencere ölçüsü (innerWidth/innerHeight) olayla ve yarım saniyede bir okunur; her okuma ayrı yerleşim hesabı doğurmaz.
   Kapatma: ?c700=0. */
const ZAMAN700=(()=>{
 const S={on:!/[?&]c700=0\b/.test(location.search),Q:[],son:-1e9,n:0,ge:0,w:innerWidth,h:innerHeight};if(!S.on||typeof MessageChannel==='undefined'){S.on=false;return S;}
 const si=window.setInterval.bind(window),ci=window.clearInterval.bind(window),M=new Map(),Q=S.Q,K=new MessageChannel();
 window.setInterval=function(f,ms,...a){if(typeof f!=='function'||!(ms>=60))return si(f,ms,...a);
  const o={f,a,d:0},id=si(()=>{if(o.d===1)return;if(document.hidden||performance.now()-S.son>250){f(...a);return;}o.d=1;Q.push(o);},ms);M.set(id,o);return id;};
 window.clearInterval=function(id){const o=M.get(id);if(o){o.d=-1;M.delete(id);}return ci(id);};
 const D=['innerWidth','innerHeight'].map(k=>{const d=Object.getOwnPropertyDescriptor(window,k)||Object.getOwnPropertyDescriptor(Window.prototype,k);return d&&d.get&&d.configurable?d:null;});
 const oku=()=>{if(D[0]&&D[1]){S.w=D[0].get.call(window);S.h=D[1].get.call(window);}};
 if(D[0]&&D[1]){oku();Object.defineProperty(window,'innerWidth',{configurable:true,enumerable:true,get:()=>S.w,set(v){D[0].set&&D[0].set.call(window,v);}});Object.defineProperty(window,'innerHeight',{configurable:true,enumerable:true,get:()=>S.h,set(v){D[1].set&&D[1].set.call(window,v);}});
  for(const e of ['resize','orientationchange'])addEventListener(e,oku,true);if(window.visualViewport)visualViewport.addEventListener('resize',oku);document.addEventListener('fullscreenchange',oku,true);}
 let ot=0;K.port1.onmessage=()=>{const t=performance.now();if(t-ot>500){ot=t;oku();}if(!Q.length)return;const b=Q.length>20?4:1.5;do{const o=Q.shift();if(o.d!==1)continue;o.d=0;S.n++;o.f(...o.a);}while(Q.length&&performance.now()-t<b);S.ge=Math.max(S.ge,Q.length);};
 const kare=t=>{requestAnimationFrame(kare);S.son=performance.now();K.port2.postMessage(0);};requestAnimationFrame(kare);
 return S;
})();
