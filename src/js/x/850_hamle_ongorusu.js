/* 850 · Gerçek dövüş saatiyle hamle öngörüsü ve savunma geri bildirimi.
   Düşman yer uyarısını yeniden çizmez; gerçek teleHits ve tele.t/delay okunur.
   İki bağımsız katman: (1) en acil tehlike, şekli ve kalan süre, (2) gerçekten
   çözülen saldırıda konum, kalkan/ES, can veya oyunun kusursuz kaçış sonucu.
   Hiçbir hasar, random, süre, ödül, kamera, kayıt veya hareket değeri yazılmaz.
   Sadece 10 Hz DOM güncellemesi, en çok 1 uyarı + 1 sonuç. SET.hamle850=false. */
const HAMLE850=(()=>{
 const S={z:null,p:null,t:0,shown:null,due:[],exits:[],watch:new Map(),last:null,resultT:0,inside:0,
  scans:0,writes:0,resolved:0,escape:0,hits:0,absorbed:0};
 const K={circle:['Çember','Circle','Alanı terk et','Leave the area'],ring:['Halka','Ring','İç boşluğa gir veya uzaklaş','Move inside the gap or outside'],
  cone:['Yay','Cone','Yan tarafa çık','Move out to the side'],line:['Hat','Line','Hattın dışına çık','Step off the line']};
 const E={phys:['Fiziksel','Physical'],fire:['Ateş','Fire'],cold:['Soğuk','Cold'],light:['Yıldırım','Lightning']};
 const tr=(a,b)=>typeof LANG12!=='undefined'&&LANG12==='en'?b:a;
 const enabled=!/[?&]h850=0(?:&|$)/.test(location.search);
 const on=()=>enabled&&SET.hamle850!==false;
 const game=()=>on()&&MODE==='play'&&P&&!P.dead&&Z&&Z.kind==='dungeon'&&!PANEL&&!BOON_OPEN&&!NET.tg&&!NET.cosm;
 function valid(o){return !!(o&&o.own==='e'&&K[o.shape]&&o.delay>0&&Number.isFinite(o.t)&&
  o.src&&(o.src.boss||o.src.lord||o.src.mid||o.src.elite||o.src.guard||o.src.rar>=2)&&!(o.src.dead&&o.cancelOnDeath));}
 const inside=o=>teleHits(o,P.x,P.z);
 function reset(){
  S.z=Z;S.p=P;S.shown=null;S.watch.clear();S.due.length=0;S.exits.length=0;S.last=null;S.resultT=0;S.inside=0;S.t=0;hide();
 }
 let dom=null,card,lead,sub,time,bar,arrow,result;
 const write=(el,k,v)=>{if(el[k]!==v){el[k]=v;S.writes++;}};
 const attr=(el,k,v)=>{if(el.getAttribute(k)!==v){el.setAttribute(k,v);S.writes++;}};
 const style=(el,k,v)=>{if(el.style.getPropertyValue(k)!==v){el.style.setProperty(k,v);S.writes++;}};
 function build(){
  if(dom)return;
  dom=document.createElement('div');dom.id='hamle850';dom.hidden=true;dom.setAttribute('aria-hidden','true');
  dom.innerHTML='<div class="h850-card" hidden><div class="h850-head"><svg class="h850-arrow" viewBox="0 0 20 20" aria-hidden="true"><path d="M10 2 17 15 10 12 3 15Z" fill="currentColor"/><path d="M10 2v10" fill="none" stroke="#372019"/></svg><span class="h850-title"></span><span class="h850-time"></span></div><div class="h850-sub"></div><div class="h850-track"><i></i></div></div><div class="h850-result" hidden></div>';
  card=dom.querySelector('.h850-card');lead=dom.querySelector('.h850-title');sub=dom.querySelector('.h850-sub');time=dom.querySelector('.h850-time');
  bar=dom.querySelector('.h850-track i');arrow=dom.querySelector('.h850-arrow');result=dom.querySelector('.h850-result');
  document.querySelector('#hud').appendChild(dom);
 }
 const v=new THREE.Vector3();
 function direction(o){
  try{v.set(P.x,1,P.z).project(camera);const x=v.x,y=v.y;
   v.set(o.src.x,1,o.src.z).project(camera);
   if(!Number.isFinite(v.x+v.y+x+y)||Math.hypot(v.x-x,v.y-y)<.015)return '';
   const a=Math.atan2((v.x-x)*innerWidth,-(v.y-y)*innerHeight)*180/Math.PI;
   return Math.round(a/5)*5+'deg';}catch(_){return '';}
 }
 function hide(){if(dom&&!dom.hidden)write(dom,'hidden',true);}
 function label(o){const k=K[o.shape],e=E[o.el]||E.phys;return tr(e[0]+' · '+k[0],e[1]+' · '+k[1]);}
 function show(o,count,i){
  if(!o&&!S.last){hide();return;}
  build();write(dom,'hidden',false);
  write(card,'hidden',!o);
  if(o){
   const k=K[o.shape],remaining=Math.max(0,o.delay-o.t),left=Math.ceil(Math.max(0,remaining-1e-9)*10)/10;
   write(lead,'textContent',label(o));write(time,'textContent',left.toFixed(1)+tr(' sn',' s'));
   const other=count>1?tr(' · '+count+' alan',' · '+count+' areas'):'';
   write(sub,'textContent',(i?tr(k[2],k[3]):tr('Bu alanın dışındasın','Outside this area'))+other);
   attr(card,'data-danger',i?'1':'0');attr(card,'data-urgent',remaining<=.3&&i?'1':'0');attr(card,'data-shape',o.shape);
   style(bar,'--go',(Math.round(Math.min(1,o.t/o.delay)*20)/20).toFixed(2));
   const a=direction(o);style(arrow,'--ang',a||'0deg');attr(arrow,'data-dir',a?'1':'0');
  }
  write(result,'hidden',!S.last);
  if(S.last){const r=S.last,h=tr(' Can',' Life'),b=tr(' Koruma',' Ward'),hm=Math.round(r.hp),bm=Math.round(r.ward);
   const text=r.kind==='escape'?tr('ALANDAN ÇIKTIN','LEFT THE AREA'):r.kind==='perfect'?tr('KUSURSUZ KAÇIŞ','PERFECT DODGE'):
    r.kind==='evade'?tr('DARBEYİ ATLATTIN','AVOIDED THE HIT'):r.kind==='ward'?tr('KALKAN KARŞILADI','WARD ABSORBED')+' · '+bm:
    tr('DARBE ALDIN','HIT TAKEN')+' · '+hm+h+(bm?' · '+bm+b:'');
   write(result,'textContent',text);attr(result,'data-kind',r.kind);}
 }
 function assign(kind,hp=0,ward=0){S.last={kind,hp,ward};S.resultT=1.65;S.resolved++;if(kind==='escape')S.escape++;
  if(kind==='ward')S.absorbed++;if(kind==='hit')S.hits++;}
 // Her gerçek enemyHitPlayer çağrısı yalnız updateTele çözülürken gözlenir.
 // Kaybedilen can/koruma, saldırının verdiği ham hasar veya rastgele sonuç değildir.
 let resolving=false,observed=0,escaped=0,oh=0,ow=0,op=0,oe=0;
 // Membership indexes only for crowded scans; clear immediately (never retain telegraphs).
 const liveIndex=new Set(),exitIndex=new Set();
 function indexList(index,list,checks){if(checks<8||list.length<16)return false;for(const o of list)index.add(o);return true;}
 function hasDueSource(src){for(const o of S.due)if(o.src===src)return true;return false;}
 function begin(dt){
  if(S.z!==Z||S.p!==P)reset();
  resolving=false;S.due.length=0;S.exits.length=0;observed=escaped=oh=ow=op=oe=0;
  if(!game()||!Z.tele?.length)return;
  for(const o of Z.tele){
   if(!valid(o))continue;
   const due=o.t+dt>=o.delay,watched=S.watch.has(o);
   // A previously entered area cannot add new information until its resolution.
   if(watched&&!due)continue;
   const i=inside(o);
   // Kayıt yalnız bu alana gerçekten girmiş oyuncu içindir; uzaktan boş
   // kalan saldırı "başarı" sayılmaz.
   if(i&&!watched)S.watch.set(o,true);
   if(due){S.due.push(o);if(!i&&watched)S.exits.push(o);}
  }
  resolving=S.due.length>0;
 }
 function finish(){
  if(!resolving)return;resolving=false;
  if(S.z!==Z||S.p!==P){reset();return;}
  const hasLive=indexList(liveIndex,Z.tele,S.due.length),hasExit=indexList(exitIndex,S.exits,S.due.length);
  try{for(const o of S.due){
   if((hasLive?liveIndex.has(o):Z.tele.includes(o))||!valid(o))continue;
   if((hasExit?exitIndex.has(o):S.exits.includes(o))&&!inside(o))escaped++;
   S.watch.delete(o);
  }}finally{liveIndex.clear();exitIndex.clear();}
  if(oh>0)assign('hit',oh,ow);else if(ow>0)assign('ward',0,ow);else if(op)assign('perfect');else if(oe)assign('evade');else if(escaped&&!observed)assign('escape');
  S.due.length=0;S.exits.length=0;
 }
 {const _hurt=enemyHitPlayer;enemyHitPlayer=function(src,dmg,el,kind){
  let p=null,h=0,w=0,pd=0,ifr=false;
  try{if(resolving&&kind==='aoe'&&hasDueSource(src)&&P===S.p&&!P.dead&&dmg>0){
   p=P;h=p.hp;w=(p.es||0)+(p.shield||0);pd=p.pdBuff||0;ifr=!!(p.ifr>0&&p.roll>0);
  }}catch(_){}
  const r=_hurt.apply(this,arguments);
  if(p===P&&p)try{
   const dh=Math.max(0,h-p.hp),dw=Math.max(0,w-(p.es||0)-(p.shield||0));
   oh+=dh;ow+=dw;observed++;
   if(!dh&&!dw){if((p.pdBuff||0)>pd)op++;else if(ifr)oe++;}
  }catch(_){}
  return r;
 };}
 {const _tick=updateTele;updateTele=function(dt){
  try{begin(dt);}catch(_){resolving=false;}
  try{return _tick.apply(this,arguments);}finally{try{finish();}catch(_){resolving=false;}}
 };}
 function tick(dt){
  if(S.z!==Z||S.p!==P)reset();
  if(!game()){hide();S.watch.clear();S.last=null;S.resultT=0;S.shown=null;return;}
  S.resultT=Math.max(0,S.resultT-dt);if(!S.resultT)S.last=null;
  S.t+=dt;if(S.t<.1)return;S.t=0;S.scans++;
  const L=Z.tele;let best=null,count=0,insideBest=false,score=Infinity;
  const indexed=indexList(liveIndex,L,S.watch.size);
  try{for(const o of S.watch.keys())if(!(indexed?liveIndex.has(o):L.includes(o))||!valid(o))S.watch.delete(o);}finally{liveIndex.clear();}
  for(const o of L){
   if(!valid(o))continue;
   const i=inside(o),left=o.delay-o.t;if(left<=0)continue;
   if(i){count++;if(!S.watch.has(o))S.watch.set(o,true);}else if(!S.watch.has(o)&&!teleHits(o,P.x,P.z,1.5))continue;
   const s=left+(i?0:100);
   if(s<score){score=s;best=o;insideBest=i;}
  }
  S.shown=best;S.inside=count;show(best,count,insideBest);
 }
 // HUD wrapper runs even when panel pauses gameplay; use actual simulated dt
 // for the countdown while visual result persists on a short real UI lifetime.
 {const _hud=hud;hud=function(raw){const r=_hud.apply(this,arguments);
  try{tick(Math.max(0,Math.min(.1,Number(raw)||0)));}catch(_){}return r;};}
 return{S,tick,valid,on};
})();
