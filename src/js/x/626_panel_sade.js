/* 626 · Panel sadeliği: sekme şeridi taşmaz, telefonda okunur yazı, düzgün ayar satırları,
   seviye kilitli araçlar katalogda katlanır, ayar gezinmesinde yanlış onay balonu çıkmaz.
   Oyun döngüsüne girmez; yalnız panel çizildikten sonra bir kez çalışır. */
queueMicrotask(()=>{
 const S='html body #panel#panel:not(#x626)';
 const sc='html body #panel#panel #pBody[data-settings616]:not(#x626) .pane616';
 const st=document.createElement('style');st.id='st626';
 st.textContent=`
 ${S} #pTabs{min-width:0;max-width:100%;overflow-x:auto;overflow-y:hidden;scrollbar-width:none;overscroll-behavior-x:contain;-webkit-overflow-scrolling:touch}
 ${S} #pTabs::-webkit-scrollbar{display:none}
 ${S} #pTabs.ov626{justify-content:flex-start!important;-webkit-mask-image:linear-gradient(90deg,transparent 0,#000 18px,#000 calc(100% - 18px),transparent);mask-image:linear-gradient(90deg,transparent 0,#000 18px,#000 calc(100% - 18px),transparent)}
 ${S} #pTabs.ov626>*{flex:0 0 auto}
 ${S} #pTabs.ov626.bas626{-webkit-mask-image:linear-gradient(90deg,#000 0,#000 calc(100% - 18px),transparent);mask-image:linear-gradient(90deg,#000 0,#000 calc(100% - 18px),transparent)}
 ${S} #pTabs.ov626.son626{-webkit-mask-image:linear-gradient(90deg,transparent 0,#000 18px);mask-image:linear-gradient(90deg,transparent 0,#000 18px)}
 ${S} #pBody :is(.grid,.hg26)>small:only-child,${S} #pBody .bagEmpty615{grid-column:1/-1;width:auto;max-width:none;white-space:normal;padding:10px 4px;opacity:.8}
 ${sc}{grid-template-columns:minmax(0,1fr)!important}
 ${sc}>*{grid-column:1/-1!important}
 ${sc}>.row{display:flex;align-items:center;gap:6px;padding:calc(8 * var(--u616,1px));border:1px solid #4d3a26;background:#18120d;box-sizing:border-box;margin:0!important}
 ${sc} .row>button:first-of-type,${sc} .row>.btn:first-of-type{margin-left:auto}
 ${sc} .row.gp25>.row>button:first-of-type{margin-left:0}
 ${sc} :is(.clw,.li)>.sub{flex-basis:100%}
 html body.kh626 #panel#panel:not(#x626) #pBody:not(:has(#hq26:not(:placeholder-shown))) .hk26.g27{display:none}
 html body.kh626 #panel#panel:not(#x626) #pBody:not(:has(#hq26:not(:placeholder-shown))) .hc26:not(:has(.hk26:not(.g27))){display:none}
 ${S} #pBody:has(#hq26:not(:placeholder-shown)) .kt626{display:none}
 ${S} #pBody .kt626{display:block;width:100%;margin:8px 0 4px;min-height:40px;text-align:center;opacity:.85}
 `;
 document.head.append(st);
 document.body.classList.add('kh626');

 /* telefonda panel zoom:.75 içinde 9-11 px yazılar ~7-8 px görünüyor: en az bu boya çek */
 const MIN=13,ATLA='svg,canvas,i,.kgw,.cell,.slot,.it,.sk,.gem,.rune,.badge,.bdg,sup,sub,kbd,input,select,textarea,#treeWrap';
 const mob=()=>document.body.classList.contains('mob');
 const OLC=new Map();
 function okunur(){
  const B=document.getElementById('pBody');if(!B||!mob())return;
  const P0=document.getElementById('panel');if(!P0||P0.classList.contains('hide'))return;
  const w=document.createTreeWalker(B,NodeFilter.SHOW_TEXT),els=new Set();let n,k=0;
  while((n=w.nextNode())&&k<2500){k++;if(!n.nodeValue.trim())continue;const e=n.parentElement;if(!e||e.dataset.r626||e.closest(ATLA))continue;els.add(e);}
  const al=[];
  /* aynı sınıf zinciri bir kez ölçülür (995): çantada yüzlerce yazının stili tek tek okunuyordu */
  for(const e of els){let a=PANEL+(PTAB||'')+innerWidth,q=e;for(let i=0;i<4&&q&&q!==B;i++,q=q.parentElement)a+='|'+q.tagName+q.className+(q.getAttribute('style')||'');
   let kucuk=OLC.get(a);if(kucuk===undefined){const cs=getComputedStyle(e),f=parseFloat(cs.fontSize);kucuk=cs.position!=='absolute'&&cs.position!=='fixed'&&!!f&&f<MIN;if(OLC.size>4000)OLC.clear();OLC.set(a,kucuk);}if(kucuk)al.push(e);}
  for(const e of al){e.dataset.r626='1';e.style.setProperty('font-size',MIN+'px','important');e.style.setProperty('line-height','1.3');}
 }
 function sekme(){
  const T=document.getElementById('pTabs');if(!T)return;
  const kids=[...T.children].filter(x=>x.offsetParent!==null);
  T.classList.remove('ov626','bas626','son626');
  if(kids.length<2)return;
  const tw=kids.reduce((s,x)=>s+x.getBoundingClientRect().width,0),cw=T.getBoundingClientRect().width;
  if(tw<=cw-4)return;
  T.classList.add('ov626');
  const on=T.querySelector('.on');
  if(on){const a=on.getBoundingClientRect(),b=T.getBoundingClientRect();if(a.left<b.left+20||a.right>b.right-20)T.scrollLeft+=a.left-b.left-(b.width-a.width)/2;}
  uc();
 }
 function uc(){const T=document.getElementById('pTabs');if(!T||!T.classList.contains('ov626'))return;
  T.classList.toggle('bas626',T.scrollLeft<4);T.classList.toggle('son626',T.scrollLeft+T.clientWidth>=T.scrollWidth-4);}
 function kilit(){
  const B=document.getElementById('pBody');if(!B||!B.querySelector('#hq26'))return;
  const g=B.querySelectorAll('.hk26.g27').length;let t=B.querySelector('.kt626');
  if(!g){if(t)t.remove();return;}
  if(!t){t=document.createElement('button');t.type='button';t.className='btn sm kt626';const hf=B.querySelector('.hf26');if(hf)hf.before(t);else B.append(t);}
  const acik=!document.body.classList.contains('kh626');
  t.textContent=acik?T16('Seviyeyle açılanları gizle','Hide level-locked tools'):T16('Seviyeyle açılanlar ('+g+')','Level-locked tools ('+g+')');
 }
 let q=0;
 function sonra(){if(q)return;q=requestAnimationFrame(()=>{q=0;/* önce yazılar, sonra ölçüm: tersi bütün paneli iki kez ölçtürüyordu (1014) */try{kilit();}catch(e){}try{okunur();}catch(e){}try{sekme();}catch(e){}});}
 {const _rp=renderPanel;renderPanel=function(){const r=_rp.apply(this,arguments);try{if(PANEL!=='set'){const d=document.getElementById('st20');if(d)d.classList.remove('on');}}catch(e){}sonra();return r;};}
 document.addEventListener('click',e=>{
  const t=e.target.closest&&e.target.closest('.kt626');
  if(t){document.body.classList.toggle('kh626');kilit();return;}
  if(e.target.closest&&e.target.closest('#panel'))setTimeout(sonra,0);
 });
 document.addEventListener('scroll',e=>{if(e.target&&e.target.id==='pTabs')uc();},true);
 addEventListener('resize',()=>setTimeout(sonra,60));

 /* ayarlarda geri, kategori, arama ve grup başlığı bir ayar değiştirmez: onay balonu çıkmasın */
 let sus=0;
 document.addEventListener('click',e=>{try{if(PANEL==='set'&&e.target.closest&&e.target.closest('.ashSettingsNav,.ashSettingsCards,[data-st],.sq26,summary'))sus=performance.now();}catch(x){}},true);
 if(typeof setToast20==='function'){const _t=setToast20;setToast20=function(){if(performance.now()-sus<600)return;return _t.apply(this,arguments);};}
});
