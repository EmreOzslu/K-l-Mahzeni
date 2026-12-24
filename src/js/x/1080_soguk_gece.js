/* 1080 · Soğuk gece: Kül Kalesi'nin ikinci renk dili (öneri 86). Süzgeç değildir, ekranın tamamını boyamaz: gölge, ıslak taş ve uzaklık lacivert-turkuaza iner,
   ateşin ve pencerenin değdiği yer sıcak kalır. Işık renginin erimi daralır (678'deki kT), o yüzden sarı yalnız kaynağının dibinde görünür.
   Varsayılan kapalı: Emre'nin eski notu kasabada mavi istemiyordu, seçim oyuncunun. Ayarlar > Görüntü > Kale rengi · SET.gece1080=1 · deneme ?c1080=1, zorla kapatma ?c1080=0.
   Yeni çizim, ışık, doku ve kare başına iş yok; yalnız 678'in var olan değerleri değişir. Zindan etkilenmez. LOW'da 678 kapalı olduğu için etkisizdir. */
const GECE1080=(()=>{
 const q=(/[?&]c1080=([01])/.exec(location.search)||[])[1],S={ac:null,err:null};if(typeof CEHRE678==='undefined'||q==='0')return S;
 const p=CEHRE678.PR.kasaba,TN=CEHRE678.TN,D=CEHRE678.D,E={p:Object.assign({},p),t:TN.slice()};
 const Y={s:[.40,.90,1.30],h:[1.07,.98,.86],d:.78,m:[.020,.047,.062],mk:.30,b:0x9cc4cc,u:.42},YT=[.74,1.0,1.20];
 const ist=()=>q==='1'||SET.gece1080===1;
 function uygula(ac){Object.assign(p,ac?Y:E.p);for(let i=0;i<3;i++)TN[i]=(ac?YT:E.t)[i];const C=CEHRE678.S;
  if(S.ac!=null&&Z&&Z.kind==='town'&&C.z===Z&&C.pr){CEHRE678.ortam(false);CEHRE678.gir(Z);C.ent=0;/* bölge girişi değil: kamera yakınlaşmasın */}S.ac=ac;}
 XTICK.push(()=>{if(S.err)return;try{if(!Z)return;const ac=ist();if(ac!==S.ac)uygula(ac);const k=ac&&Z.kind==='town'&&D[12]>0;D[95]=k?1:0;if(!k)return;
  D[19]=.92;/* gölge renginin payı */if(typeof G671!=='undefined')G671.ton.value.setRGB(.74,.98,1.16);
  if(typeof SIN900!=='undefined'){const t=SIN900.U.tod.value;t.x+=(1-t.x)*.8;t.y+=(1-t.y)*.8;t.z+=(1.02-t.z)*.8;}}catch(e){S.err=String(e&&e.stack||e);console.warn('1080',e);}});
 {const T=(a,b)=>typeof t27==='function'?t27(a,b):a,ad=()=>ist()?T('Soğuk gece','Cold night'):T('Sıcak','Warm');
  const _h=setHTML;setHTML=function(){let h=_h.apply(this,arguments);try{const satir=`<div class="li"><span>${T('Kale rengi','Keep palette')}</span><button class="btn sm" data-gece1080="1">${ad()}</button></div><div class="aciklama132">${T('Soğuk gecede gölge ve taş laciverte iner; sarı yalnız ateşin ve pencerenin yanında kalır.','Cold night turns shadow and stone deep blue; yellow stays only near fire and windows.')}</div>`;
   if(h.includes('<!-- Emre 2026-12-10'))h=h.replace('<!-- Emre 2026-12-10',satir+'<!-- Emre 2026-12-10');}catch(e){}return h;};
  document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('[data-gece1080]');if(!t)return;SET.gece1080=SET.gece1080===1?0:1;try{saveSet();}catch(_){}t.textContent=ad();},true);}
 return S;
})();
