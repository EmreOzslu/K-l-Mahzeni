/* 601 · Kül Yükü: unutan arayüz (Opus · 5 büyük gelişim, 3/5)
 Neden: Emre'nin 100 fikir listesinde 1 numara. 522'nin İniş Yükü (0..10) şimdiye kadar yalnız ganimet
 yüzdesiydi; artık derinliği hissettiriyor. Kasabaya dönmeden indikçe arayüz "unutur":
   3+  harita küle bulanır (#mmw/#mm soluk ve sepya),
   6+  adlar silikleşir: patron/hedef çubuğundaki ad (#bbN) bulanır, mesaj akışı (#msgs) solar,
   9+  kenarlarda kül perdesi ve ara sıra fısıltı satırı.
 Asla gizlenmez: can/mana, beceriler, uyarı parıltıları (599), patron can çubuğu, eşya ve kapı/portal etiketleri.
 Dinlenme taşında (457) ya da kasabada hepsi geri gelir. 600, İniş Yükü arttıkça Hatıralı şansını artırır.
 Ayar: SET.unut601 'acik' (varsayılan) | 'hafif' (yalnız harita) | 'kapali'. Sınıflar yalnız değişince yazılır. */
const UN601=(()=>{
 const S={tier:-1,t:0,next:0,el:null,fis:null,fisT:0,last:-1};
 const LINES=[
  ['Bu koridoru daha önce yürüdün mü?','Have you walked this hall before?'],
  ['Kül, adları ilk önce alır.','Ash takes the names first.'],
  ['Haritan seni değil, seni hatırlayanı gösterir.','Your map shows who remembers you, not you.'],
  ['Geri dön, ya da unutmaya razı ol.','Turn back, or agree to forget.'],
  ['Sesler kendi adını sayıyor.','The voices count their own names.'],
  ['Ocak uzakta. Kül yakında.','The hearth is far. The ash is near.']
 ];
 const mode=()=>{const v=typeof SET!=='undefined'&&SET?SET.unut601:null;return v==='kapali'||v==='hafif'?v:'acik';};
 function resting(){return typeof DIN457!=='undefined'&&DIN457&&(DIN457.st===1||DIN457.st===2);}
 function tierOf(){
  if(typeof MODE==='undefined'||MODE!=='play'||typeof P==='undefined'||!P||P.dead||typeof Z==='undefined'||!Z||Z.kind!=='dungeon'||resting())return 0;
  const m=mode();if(m==='kapali')return 0;
  const a=Math.min(10,P.ash522|0);let t=a>=9?3:a>=6?2:a>=3?1:0;
  if(m==='hafif')t=Math.min(1,t);return t;
 }
 function body(){return typeof document!=='undefined'&&document.body&&document.body.classList?document.body:null;}
 function apply(t){
  const b=body();if(!b)return;
  b.classList.toggle('unut601a',t>=1);b.classList.toggle('unut601b',t>=2);b.classList.toggle('unut601c',t>=3);
  if(t>=3&&!S.el){S.el=document.createElement('div');S.el.id='unut601';S.el.setAttribute('aria-hidden','true');b.appendChild(S.el);}
  if(S.tier>=1&&t<S.tier&&S.tier>0&&typeof msg==='function'&&resting())msg(T16('Ateşin yanında adlar geri geliyor.','By the fire, the names return.'));
  S.tier=t;
 }
 function whisper(){
  const b=body();if(!b)return;
  if(!S.fis){S.fis=document.createElement('div');S.fis.id='fis601';S.fis.setAttribute('aria-hidden','true');b.appendChild(S.fis);}
  let i=Math.floor(Math.random()*LINES.length);if(i===S.last)i=(i+1)%LINES.length;S.last=i;
  S.fis.textContent=T16(LINES[i][0],LINES[i][1]);
  S.fis.classList.remove('on');void S.fis.offsetWidth;S.fis.classList.add('on');
 }
 if(typeof XTICK!=='undefined')XTICK.push(dt=>{
  S.t+=dt;if(S.t<S.next)return;S.next=S.t+.5;
  const t=tierOf();if(t!==S.tier)apply(t);
  if(t>=3){S.fisT-=.5;if(S.fisT<=0){S.fisT=38+Math.random()*30;whisper();}}else S.fisT=12;
 });
 /* ---- ayar satırı ---- */
 if(typeof setHTML==='function'){const _sh=setHTML;setHTML=function(){
  const v=mode(),b=(x,t)=>`<button class="btn sm${v===x?' pri':''}" data-unut601="${x}">${t}</button>`;
  return _sh.apply(this,arguments)+`<div class="clw"><div class="row">${T16('İniş Yükü arayüzü unutsun','Descent Load fades the UI')} ${b('acik',T16('açık','on'))}${b('hafif',T16('hafif','light'))}${b('kapali',T16('kapalı','off'))}</div></div>`;};}
 if(typeof document!=='undefined'&&document.addEventListener)document.addEventListener('click',ev=>{
  const t=ev.target&&ev.target.closest&&ev.target.closest('[data-unut601]');if(!t)return;
  SET.unut601=t.dataset.unut601;saveSet();S.next=0;if(typeof renderPanel==='function')renderPanel();
 });
 return {S,tierOf,apply,mode,LINES};
})();
