/* 727 · V9-B29 · Fotoğraf modu ve koşu kartı.
   Mod: oyun durur, kamera serbest döner, yaklaşır, kayar; arayüz gizlenir. Beş süzgeç, üç en boy oranı.
   Kart: ölünce ve patron düşünce koşunun dikey kartı çıkar (o anın karesi, kat, süre, öldürme, katil, lanetler).
   Kayıt: resim önce ekranda gösterilir; "Paylaş / Kaydet" telefonda sistemin paylaşım penceresini, bilgisayarda indirmeyi açar. İkisi de yoksa resme basılı tutulur.
   Hiçbir şey sunucuya gitmez. Kare başı iş yalnız mod açıkken vardır. Kapatma: ?c727=0 */
const FOTO727=(()=>{const T=(a,b)=>T16(a,b),AK=acik710(727);
 const F={yalin:{n:T('Yalın','Plain'),o:[]},kul:{n:T('Kül','Ash'),o:[['saturate',.35],['contrast',1.18]]},kor:{n:T('Kor','Ember'),o:[['sepia',.45],['saturate',1.5],['contrast',1.06]]},ay:{n:T('Soluk','Pale'),o:[['saturate',.6],['brightness',1.18],['contrast',.94]]},murekkep:{n:T('Mürekkep','Ink'),o:[['saturate',0],['contrast',1.55]]}};
 const O={genis:[16,9],kare:[1,1],dik:[9,16]},ON_AD={genis:T('Yatay','Wide'),kare:T('Kare','Square'),dik:T('Dikey','Tall')};
 const S={on:0,yaw:0,pit:.7,d:7,x:0,z:0,y:1,f:'yalin',o:'genis',gizli:[],el:null,ptr:new Map(),k:{},son:null,run:{t:0,kill:0,max:0,z:null},url:''};
 /* CSS süzgeç matrislerinin aynısı: ekranda gördüğün, kaydedilenle aynı */
 function suz(c,ops){if(!ops.length)return;const g=c.getContext('2d'),im=g.getImageData(0,0,c.width,c.height),d=im.data;let m=[1,0,0,0,1,0,0,0,1],b=0;
  const carp=(a,q)=>{const r=[];for(let i=0;i<3;i++)for(let j=0;j<3;j++)r.push(a[i*3]*q[j]+a[i*3+1]*q[3+j]+a[i*3+2]*q[6+j]);return r;};
  const adim=[];for(const[k,v]of ops){if(k==='saturate')adim.push([[.213+.787*v,.715-.715*v,.072-.072*v,.213-.213*v,.715+.285*v,.072-.072*v,.213-.213*v,.715-.715*v,.072+.928*v],0]);else if(k==='sepia'){const u=1-v;adim.push([[.393+.607*u,.769-.769*u,.189-.189*u,.349-.349*u,.686+.314*u,.168-.168*u,.272-.272*u,.534-.534*u,.131+.869*u],0]);}else if(k==='brightness')adim.push([[v,0,0,0,v,0,0,0,v],0]);else adim.push([[v,0,0,0,v,0,0,0,v],127.5*(1-v)]);}
  for(let i=0;i<d.length;i+=4){let r=d[i],q=d[i+1],w=d[i+2];for(const[a,e]of adim){const R1=a[0]*r+a[1]*q+a[2]*w+e,G1=a[3]*r+a[4]*q+a[5]*w+e,B1=a[6]*r+a[7]*q+a[8]*w+e;r=R1<0?0:R1>255?255:R1;q=G1<0?0:G1>255?255:G1;w=B1<0?0:B1>255?255:B1;}d[i]=r;d[i+1]=q;d[i+2]=w;}
  g.putImageData(im,0,0);}
 const css=k=>F[k].o.map(([a,v])=>`${a}(${v})`).join(' ')||'none';
 /* sahnenin o anki karesi, istenen orana kırpılmış */
 function kare(o,uzun){render();const s=renderer.domElement,[a,b]=O[o],r=a/b;let w=s.width,h=s.height;if(w/h>r)w=h*r;else h=w/r;const c=document.createElement('canvas'),k=Math.min(uzun/Math.max(w,h),2);c.width=Math.round(w*k);c.height=Math.round(h*k);const g=c.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(s,(s.width-w)/2,(s.height-h)/2,w,h,0,0,c.width,c.height);return c;}
 const blob=c=>new Promise(r=>c.toBlob(r,'image/jpeg',.93));
 async function kaydet(b,ad){const f=typeof File==='function'?new File([b],ad,{type:b.type}):null;if(f&&navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f]});return'paylasildi';}catch(e){if(e&&e.name==='AbortError')return'vazgecildi';}}
  const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=ad;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),20000);return'indirildi';}
 function goster(c,ad){return blob(c).then(b=>{if(!b)return null;if(S.url)URL.revokeObjectURL(S.url);S.url=URL.createObjectURL(b);const el=document.createElement('div');el.id='foto727r';el.dataset.f727='1';el.style.cssText='position:fixed;inset:0;z-index:100001;background:rgba(6,5,4,.94);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:max(10px,env(safe-area-inset-top)) 12px max(10px,env(safe-area-inset-bottom))';
   el.innerHTML=`<img alt="${T('Kaydedilecek resim','Picture to save')}" src="${S.url}" style="max-width:100%;min-height:0;flex:0 1 auto;max-height:calc(100% - 64px);object-fit:contain;-webkit-touch-callout:default;-webkit-user-select:auto;user-select:auto"><div class="row" style="flex:none"><button class="btn pri" data-r727="k">${T('Paylaş / Kaydet','Share / Save')}</button><button class="btn" data-r727="x">${T('Kapat','Close')}</button></div>`;
   document.getElementById('foto727r')?.remove();document.body.appendChild(el);el.addEventListener('click',async e=>{const k=e.target.closest&&e.target.closest('[data-r727]')?.dataset.r727;e.stopPropagation();if(k==='x')el.remove();if(k==='k'){S.sonuc=await kaydet(b,ad);if(S.sonuc==='indirildi')msg(T('Resim indirildi.','Picture downloaded.'));}});S.son={w:c.width,h:c.height,boy:b.size,tip:b.type};return S.son;});}
 /* ---- serbest kamera ---- */
 function kam(){const c=Math.cos(S.pit),y=S.y+Math.sin(S.pit)*S.d;camera.position.set(S.x+Math.sin(S.yaw)*c*S.d,Math.max(.35,y),S.z+Math.cos(S.yaw)*c*S.d);camera.lookAt(S.x,S.y,S.z);}
 const sinir=()=>{S.pit=clamp(S.pit,.02,1.5);S.d=clamp(S.d,1.8,17);S.y=clamp(S.y,.3,3);const dx=S.x-P.x,dz=S.z-P.z,l=Math.hypot(dx,dz);if(l>7){S.x=P.x+dx/l*7;S.z=P.z+dz/l*7;}};
 const kay=(a,b)=>{const c=Math.cos(S.yaw),s=Math.sin(S.yaw);S.x+=c*a+s*b;S.z+=-s*a+c*b;sinir();};
 function bagla(el){const p=S.ptr;el.addEventListener('pointerdown',e=>{if(e.target!==el)return;try{el.setPointerCapture(e.pointerId);}catch(_){}p.set(e.pointerId,[e.clientX,e.clientY]);});
  el.addEventListener('pointermove',e=>{const o=p.get(e.pointerId);if(!o)return;const dx=e.clientX-o[0],dy=e.clientY-o[1];if(p.size>1){const q=[...p.entries()].find(x=>x[0]!==e.pointerId)[1],a=Math.hypot(o[0]-q[0],o[1]-q[1]),b=Math.hypot(e.clientX-q[0],e.clientY-q[1]);S.d*=clamp(a/Math.max(20,b),.8,1.25);kay(-dx*.004*S.d*.5,-dy*.004*S.d*.5);}else if(e.shiftKey||e.buttons===2)kay(-dx*.0025*S.d,-dy*.0025*S.d);else{S.yaw-=dx*.006;S.pit+=dy*.005;}o[0]=e.clientX;o[1]=e.clientY;sinir();});
  for(const n of['pointerup','pointercancel'])el.addEventListener(n,e=>p.delete(e.pointerId));el.addEventListener('wheel',e=>{e.preventDefault();S.d*=e.deltaY>0?1.1:.91;sinir();},{passive:false});el.addEventListener('contextmenu',e=>e.preventDefault());}
 function ciz(){const b=S.el.querySelector('[data-bar]');b.innerHTML=Object.keys(F).map(k=>`<button class="btn sm${k===S.f?' pri':''}" data-f727b="f:${k}" aria-pressed="${k===S.f}">${F[k].n}</button>`).join('')+'<i style="width:10px"></i>'+Object.keys(O).map(k=>`<button class="btn sm${k===S.o?' pri':''}" data-f727b="o:${k}" aria-pressed="${k===S.o}">${ON_AD[k]}</button>`).join('')+`<i style="width:10px"></i><button class="btn pri" data-f727b="c:">${T('Çek','Shoot')}</button><button class="btn" data-f727b="x:">${T('Çık','Leave')}</button>`;
  renderer.domElement.style.filter=css(S.f);cerceve();}
 function cerceve(){const c=S.el.querySelector('[data-cer]'),[a,b]=O[S.o],W=innerWidth,H=innerHeight,r=a/b;let w=W,h=H;if(W/H>r)w=H*r;else h=W/r;c.style.width=w+'px';c.style.height=h+'px';}
 /* 297 kat kartı açıkken girdi ve çizim ona aittir */
 const yukleniyor=()=>{const e=document.getElementById('kmWellLoad297');return !!(e&&!e.hidden);};
 /* sonradan eklenen ve iç içe görünür kılınan arayüz de gizlensin */
 const stil=document.createElement('style');stil.textContent='body.f727 [data-h727],body.f727 [data-h727] *,body.f727>*:not([data-f727]):not([data-cv727]){visibility:hidden!important}';document.head.appendChild(stil);
 function ac(){if(!AK||S.on||MODE!=='play'||!P)return false;if(NET.on){msg(T('Fotoğraf modu oyunu durdurur; partideyken açılmaz.','Photo mode pauses the game, so it stays closed in a party.'));return false;}
  if(yukleniyor()||document.body.classList.contains('cin27'))return false;
  try{closePanel();}catch(e){}S.on=1;S.bo=BOON_OPEN;BOON_OPEN=true;/* tek kişide oyunu durduran ortak bayrak */S.x=P.x;S.z=P.z;S.y=1;S.yaw=0;S.pit=.62;S.d=7;INP.keys={};S.ptr.clear();for(let i=0;i<5;i++)INP.hold[i]=false;INP.mv.x=INP.mv.z=0;
  S.gizli=[];const cv=renderer.domElement;for(const e of document.body.children)if(!e.contains(cv)&&!/^(SCRIPT|STYLE|LINK)$/.test(e.tagName)&&e.id!=='foto727r'){S.gizli.push(e);e.dataset.h727='1';}
  {let e=cv;while(e.parentElement&&e.parentElement!==document.body)e=e.parentElement;e.dataset.cv727='1';if(e!==cv)for(const q of e.children)if(!q.contains(cv)){S.gizli.push(q);q.dataset.h727='1';}}document.body.classList.add('f727');
  const el=S.el=document.createElement('div');el.id='foto727';el.dataset.f727='1';el.dataset.dur='1';el.style.cssText='position:fixed;inset:0;z-index:100000;touch-action:none;cursor:grab';
  el.innerHTML='<div data-cer style="position:absolute;inset:0;margin:auto;pointer-events:none;box-shadow:0 0 0 200vmax rgba(0,0,0,.55);outline:1px solid rgba(230,210,170,.35)"></div><div data-bar style="position:absolute;left:0;right:0;bottom:max(8px,env(safe-area-inset-bottom));display:flex;flex-wrap:wrap;gap:5px;justify-content:center;align-items:center;padding:0 max(8px,env(safe-area-inset-right)) 0 max(8px,env(safe-area-inset-left))"></div>';
  document.body.appendChild(el);el.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-f727b]');if(!b)return;e.stopPropagation();const[k,v]=b.dataset.f727b.split(':');if(k==='f'){S.f=v;ciz();}if(k==='o'){S.o=v;ciz();}if(k==='x')kapat();if(k==='c')cek();});bagla(el);ciz();return true;}
 function kapat(){if(!S.on)return;S.on=0;BOON_OPEN=S.bo;for(const e of S.gizli)delete e.dataset.h727;S.gizli=[];document.body.classList.remove('f727');for(const e of document.querySelectorAll('[data-cv727]'))delete e.dataset.cv727;renderer.domElement.style.filter='';S.el&&S.el.remove();S.el=null;document.getElementById('foto727r')?.remove();updateCamera(0,true);INP.keys={};}
 async function cek(){kam();camera.updateMatrixWorld();const c=kare(S.o,1920);suz(c,F[S.f].o);sfx('ui_open');return goster(c,'ashbelow-'+Date.now()+'.jpg');}
 /* ---- koşu kartı ---- */
 const sure=t=>{t=Math.max(0,Math.round(t));return`${Math.floor(t/60)}:${String(t%60).padStart(2,'0')}`;};
 function an(tur,kim){if(!AK||!Z)return;let im=null;try{im=kare('kare',LOW?640:900);}catch(e){}const y=Z.yol730;
  S.kart={tur,im,ad:String(P.name||'?').slice(0,20),cls:P.cls,lvl:P.lvl,yer:Z.name||'',kat:realFloor(Z)?floorFF(Z.floor):0,kim:kim||'',t:T_()-S.run.t,kill:S.run.kill,max:S.run.max,lan:y?LANET730.ad(y.r.lanet?y.r.lanet(y.i):[]):'',tar:new Date().toLocaleDateString(T('tr-TR','en-GB'))};}
 const T_=()=>performance.now()/1000;
 function ciz2(k){const W=1080,H=1350,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d'),zafer=k.tur==='zafer',A=zafer?'#e0b868':'#c4563c',ft=(s,b)=>g.font=`${b||600} ${s}px Cinzel, Georgia, serif`,fb=(s,b)=>g.font=`${b||500} ${s}px Inter, system-ui, sans-serif`;
  g.fillStyle='#0d0b0a';g.fillRect(0,0,W,H);if(k.im){const s=Math.max(W/k.im.width,900/k.im.height),w=k.im.width*s,h=k.im.height*s;g.save();g.beginPath();g.rect(0,0,W,900);g.clip();g.drawImage(k.im,(W-w)/2,(900-h)/2,w,h);g.restore();if(!zafer){g.fillStyle='rgba(40,6,4,.35)';g.fillRect(0,0,W,900);}}
  let q=g.createLinearGradient(0,420,0,900);q.addColorStop(0,'rgba(13,11,10,0)');q.addColorStop(1,'#0d0b0a');g.fillStyle=q;g.fillRect(0,420,W,482);q=g.createLinearGradient(0,0,0,190);q.addColorStop(0,'rgba(13,11,10,.85)');q.addColorStop(1,'rgba(13,11,10,0)');g.fillStyle=q;g.fillRect(0,0,W,190);
  const yaz=(t,x,y,mw,s,f,b)=>{t=String(t);if(LANG12==='en'&&typeof trStr12==='function')t=trStr12(t)||t;do{f(s,b);s-=2;}while(g.measureText(t).width>mw&&s>18);g.fillText(t,x,y);};
  g.textAlign='left';g.fillStyle='#e8dcc4';ft(34);g.fillText('ASHBELOW',60,82);g.textAlign='right';g.fillStyle='#b0a48e';fb(26);g.fillText(k.tar,W-60,80);g.textAlign='left';
  g.fillStyle=A;yaz(zafer?T('ZAFER','VICTORY'):T('BURADA DÜŞTÜ','FELL HERE'),60,800,W-120,42,ft);g.fillStyle='#f4ead6';yaz(k.ad,60,890,W-120,84,ft,700);
  g.fillStyle='#c2b69e';yaz(`${(CLASSES[k.cls]||{}).n||''} · ${T('Seviye','Level')} ${k.lvl}`,60,940,W-120,32,fb);
  if(k.kim){g.fillStyle='#e8dcc4';yaz((zafer?T('Yendiği: ','Defeated: '):T('Öldüren: ','Killed by: '))+k.kim,60,992,W-120,34,fb);}
  g.fillStyle=A;g.fillRect(60,1024,W-120,2);const h=[[k.kat||'—',T('kat','floor')],[sure(k.t),T('süre','time')],[k.kill,T('öldürme','kills')],[k.max?Math.round(k.max).toLocaleString(T('tr-TR','en-GB')):'—',T('en sert vuruş','hardest hit')]];
  h.forEach((x,i)=>{const X=60+i*(W-120)/4;g.fillStyle='#f4ead6';yaz(x[0],X,1112,(W-160)/4,54,ft,700);g.fillStyle='#9a8f7c';yaz(x[1],X,1152,(W-160)/4,26,fb);});
  g.fillStyle='#c2b69e';yaz(k.yer,60,1218,W-120,30,fb);if(k.lan){g.fillStyle='#c98a6a';yaz(k.lan,60,1260,W-120,28,fb);}g.fillStyle='#7d735f';fb(24);g.fillText('emreozslu.github.io/K-l-Mahzeni',60,1312);return c;}
 function kart(tur){if(tur||!S.kart)an(tur||'zafer','');return goster(ciz2(S.kart),`ashbelow-${S.kart.tur==='zafer'?T('zafer','victory'):T('olum','death')}.jpg`);}
 if(AK){{const _c=updateCamera;updateCamera=function(dt){const r=_c.apply(this,arguments);if(S.on){const k=S.k,h=(dt||.016)*S.d*.7;if(k.KeyA||k.ArrowLeft)kay(-h,0);if(k.KeyD||k.ArrowRight)kay(h,0);if(k.KeyW||k.ArrowUp)kay(0,-h);if(k.KeyS||k.ArrowDown)kay(0,h);if(k.KeyQ)S.y-=h*.5;if(k.KeyE)S.y+=h*.5;sinir();kam();}return r;};}
  addEventListener('keydown',e=>{if(!S.on)return;e.stopImmediatePropagation();if(e.code==='Escape'){e.preventDefault();const r=document.getElementById('foto727r');r?r.remove():kapat();return;}if(e.code==='Enter'&&!document.getElementById('foto727r')){e.preventDefault();cek();return;}if(e.code!=='Tab')S.k[e.code]=1;},true);
  addEventListener('keyup',e=>{delete S.k[e.code];},true);addEventListener('blur',()=>{S.k={};});addEventListener('resize',()=>{if(S.on)cerceve();});
  ON.add('floor',()=>{if(S.run.z===null||S.run.kale){S.run={t:T_(),kill:0,max:0,z:Z,kale:0};}},-130,'foto727');
  XTICK.push(()=>{if(Z===TOWN&&!S.run.kale)S.run.kale=1;});
  ON.add('kill',e=>{if(!e||e.summon)return;S.run.kill++;if((e.boss||e.lord)&&!e.mid&&realFloor(Z)){const z=Z,n=e.name||'';after(1.1,()=>{if(Z===z&&!P.dead){an('zafer',n);msg(`<b style="color:#e0b868">${T('Zafer kartın hazır','Your victory card is ready')}</b> · ${T('Ayarlar → Fotoğraf','Settings → Photo')}`);}});}},-20,'foto727');
  ON.add('hit',(e,s,C)=>{const v=+C||0;if(v>S.run.max)S.run.max=v;},-20,'foto727');
  ON.add('die',()=>{an('olum',P.lastKiller||'');const row=document.querySelector('#deadO .row');if(row&&!row.querySelector('[data-b727]')){const b=document.createElement('button');b.className='btn';b.dataset.b727='kart';b.textContent=T('Kartını kaydet','Save your card');row.appendChild(b);}},-20,'foto727');
  const _sh=setHTML;setHTML=function(){return _sh.apply(this,arguments)+`<div class="li"><span>${T('Fotoğraf modu','Photo mode')}</span>${S.kart?`<button class="btn sm" data-b727="kart">${T('Son kart','Last card')}</button>`:''}<button class="btn sm" data-b727="ac">${T('Aç','Open')}</button></div>`;};
  document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-b727]');if(!b)return;if(b.dataset.b727==='kart')kart();else{try{closePanel();}catch(_){}setTimeout(ac,200);}});}
 return{S,F,O,ac,kapat,cek,kart,an,ciz2,suz,css,kare,kam};})();
