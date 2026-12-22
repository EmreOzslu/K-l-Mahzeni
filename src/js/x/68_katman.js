/* ===== 68 · Katmanlar, dokunma alanları, savaşta bildirim kuyruğu =====
   Ölçüm (tools/tik.py, 4 ekran × kasaba/zindan/4 panel, 347 tuş): üstü kapanan tuş YOK. Sorun boyut:
   dokunmatikte üst köşe elmas tuşlar 19×19 px, panel kapat 29 px yüksek, panel sekmeleri 29 px (parmak ~44 px ister).
   1) Dokunma alanı: elmas tuşların görünüşü aynı kalır, görünmez bir halka (::after) dokunma alanını ~35 px'e çıkarır (komşu tuşu yemeden).
      Kapat ve sekmeler dokunmatikte en az 40 px yükseklik.
   2) Geri tuşu (Android / tarayıcı geri): oyunu terk etmek yerine en üstteki katmanı kapatır: önce açılır pencere, sonra panel.
   3) Bildirimler: aynı satır tekrar gelirse yeni satır açılmaz, "×N" sayacı artar. Savaşta (67'nin savaş durumu) ekranda en çok 2 satır;
      fazlası kuyruğa girer (en çok 6, tekrarlar birleşir), çatışma bitince 0,45 sn arayla gösterilir. */
const KT68={q:[],t:0,pushed:0,skip:0};
const TOUCH68=matchMedia('(pointer:coarse)').matches||MOBILE;
{const st=document.createElement('style');st.textContent=`
body.tch68 .dia::after{content:"";position:absolute;inset:-8px;border-radius:50%}
body.tch68 #drwb10::after{display:none}
body.tch68 #pClose{min-height:40px!important;min-width:48px!important}
body.tch68 #panel .tab{min-height:40px}
#lootlog .ll i.x68,#msgs .msg i.x68{font-style:normal;margin-left:6px;padding:0 5px;border-radius:7px;background:#c9a86a33;color:#f0d89a;font-size:.85em}`;document.head.appendChild(st);}
if(TOUCH68)document.body.classList.add('tch68');
/* bildirimler: oyunda msg() ekrana değil ganimet günlüğüne (llPush → #lootlog) yazar (48_ui2). Birleştirme ve kuyruk orada. */
function kLive68(){return [...LLOG.children].filter(d=>!d.classList.contains('out'));}
function kTag68(d,n){d.dataset.n68=n;let x=d.querySelector('i.x68');if(!x){x=document.createElement('i');x.className='x68';d.appendChild(x);}x.textContent='×'+n;}
{const _ll=llPush;llPush=function(h){if(typeof LLOG==='undefined'||!LLOG)return _ll.apply(this,arguments);
 for(const d of kLive68()){if(d.dataset.h68===h){kTag68(d,(+d.dataset.n68||1)+1);return;}}
 if(!KT68.fl&&document.body.classList.contains('cbt67')&&kLive68().length>=2){const o=KT68.q.find(e=>e.h===h);if(o)o.n++;else{KT68.q.push({h,n:1});if(KT68.q.length>6)KT68.q.shift();}return;}
 const last=LLOG.lastElementChild;const r=_ll.apply(this,arguments);const d=LLOG.lastElementChild;if(d&&d!==last)d.dataset.h68=h;return r;};}
XTICK.push(dt=>{if(!KT68.q.length||(KT68.t-=dt)>0)return;KT68.t=.45;if(document.body.classList.contains('cbt67'))return;
 const e=KT68.q.shift();const last=LLOG.lastElementChild;KT68.fl=1;try{llPush(e.h);}finally{KT68.fl=0;}const d=LLOG.lastElementChild;if(e.n>1&&d&&d!==last)kTag68(d,e.n);});
/* geri tuşu → en üst katmanı kapat (yalnız dokunmatik: masaüstünde Esc zaten var) */
function kOpen68(){const o=document.getElementById('rcO');return (o&&!o.classList.contains('hide'))||!!PANEL;}
/* 673 · Kapat-aç aynı anda olursa history.back() geç gelip oyundan çıkarıyordu: kayıt hemen bırakılmaz, dönüş sürerken yenisi eklenmez. */
function kBirak68(){if(!KT68.pushed||kOpen68())return;clearTimeout(KT68.bt);KT68.bt=setTimeout(()=>{KT68.bt=0;if(!KT68.pushed||kOpen68()||!history.state?.k68)return;KT68.pushed=0;KT68.skip=1;try{history.back();}catch(e){KT68.skip=0;}},400);}
function kPush68(){if(KT68.bt){clearTimeout(KT68.bt);KT68.bt=0;}if(!TOUCH68||KT68.pushed||KT68.skip)return;try{history.pushState({k68:1},'');KT68.pushed=1;}catch(e){}}
{const _op=openPanel;openPanel=function(){const r=_op.apply(this,arguments);kPush68();return r;};}
{const _md=modal;modal=function(){const r=_md.apply(this,arguments);kPush68();return r;};}
/* oyun içinden kapatılınca boşta kalan geçmiş kaydını geri al (bir sonraki geri tuşu boşa gitmesin) */
{const _cp=closePanel;closePanel=function(){const r=_cp.apply(this,arguments);kBirak68();return r;};}
{const _mc=modalClose;modalClose=function(){const r=_mc.apply(this,arguments);kBirak68();return r;};}
addEventListener('popstate',()=>{if(KT68.skip){KT68.skip=0;if(kOpen68())kPush68();return;}if(!KT68.pushed)return;KT68.pushed=0;
 const o=document.getElementById('rcO');
 if(o&&!o.classList.contains('hide')){let d=null;try{if(typeof dismiss14==='function')d=dismiss14(o);}catch(e){}if(d)d.click();else modalClose();}
 else if(PANEL)closePanel();
 if(kOpen68())kPush68();});
