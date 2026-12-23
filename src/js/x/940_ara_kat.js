/* 940 · Ara katlar: iki katın arasında kalan, numarası olmayan yerler. Aşağı inerken yol bazen kesilir ve olay orada geçer:
   941 Kafes pususu · 942 Zifiri kat · 943 Çöken kat · 944 Maden vagonu.
   Hiçbir katın yerine geçmez: elle kurulu katlar, patron, dönüm ve güvenli oda katları olduğu gibi kalır; olay bitince asıl kat her zamanki yoldan açılır.
   Ne zaman: her diyarda (5 kat) en çok bir kez, dönüm, 5. ve patron katı olmayan bir kata inerken. Sıra tohumsuz ve sabittir (yer): 1. diyar kafes, 2. çöken, 3. zifiri, 4. vagon, sonra karışık.
   İlk inişte ve türü hiç görmemişken kesin, sonraki inişlerde yarı yarıya gelir. Yalnız üst kattan yürüyerek inerken; yarış, sınav, çukur ve partide gelmez (misafirin yetkisi yoktur).
   Ölüm, portal ve kasaba her zamanki gibi: portal bir önceki kata döner. Hata olursa olay atlanır, asıl kat açılır.
   Deneme: ?ara=kafes|coken|zifiri|vagon her inişte (kaleden de) o olayı açar. Kapatma: Ayarlar ya da ?c940=0; tek tek ?c941=0 … ?c944=0 */
PERSIST.push('ara940');
const ARA940=(()=>{
 const Q=location.search,T=(a,b)=>T16(a,b),kap=n=>new RegExp('[?&]c'+n+'=0\\b').test(Q),off=kap(940);
 const S={zorla:(/[?&]ara=(kafes|zifiri|coken|vagon)\b/.exec(Q)||[])[1]||'',gec:0,ger:0,n:0,hata:'',iz:null};
 const TUR={},SIRA=['kafes','coken','zifiri','vagon'];
 const ayar=()=>!(typeof SET!=='undefined'&&SET.ara940===false),on=()=>!off&&ayar();
 const kayit=()=>{let k=P.ara940;if(!k||typeof k!=='object'||Array.isArray(k))k=P.ara940={};return k;};
 /* ---------- yer: kat → olay türü (yoksa '') ---------- */
 function yer(f){if(!(f>2)||f>MAXFLOOR)return '';const p=plan268(f),ff=floorFF(f);if(ff<3)return '';
  const L=[1,2,3,4].filter(k=>k!==p.tk&&(p.d%10===0?k>2:k!==p.sk));if(!L.length||L[h268(p.d,9)%L.length]!==p.k)return '';
  const b=Math.floor(p.d/4),r=b?h268(b,11)%4:0;return SIRA[(p.d%4+r)%4];}
 const yaris=()=>!!(typeof YOL730!=='undefined'&&(YOL730.var||YOL730.S&&YOL730.S.want)||typeof RUN25!=='undefined'&&RUN25&&(RUN25.trial||RUN25.pit)||typeof SFR!=='undefined'&&SFR);
 function secim(f){if(!on()||NET.on||MODE!=='play'||!P||P.dead||!Z||Z.ara940||Z.boss||yaris())return '';
  if(S.zorla&&TUR[S.zorla])return S.zorla;
  if(Z.kind!=='dungeon'||!realFloor(Z)||Z.floor!==f-1)return '';
  const t=yer(f);if(!t||!TUR[t])return '';
  if((P.maxFloor||1)<f||!kayit()[t])return t;return Math.random()<.5?t:'';}
 /* ---------- kur ---------- */
 function kur(k,f,seed,git){const oz=Z,t=TUR[k],a0=floorAct(f),z=newZone('dungeon',{act:ACTS[a0].outdoor?0:a0,alvl:floorAlvl(f),floor:f});
  z.ara940=k;z.act940=a0;z.seed=seed+940;z.ff=floorFF(f);z.depth=Math.pow(1.022,z.ff-1);z.git940=git;z.don940={z:oz,x:P.x,z0:P.z};z.t940=0;
  /* kat süsleyicileri ve kat olayları bu bölgeyi atlar */
  Object.assign(z,{w1:1,ev7:1,k499:{on:0},noVar:1,noScale9:1,noW46:1,p2:1,w5:1,dc152:1,lt154:1,w2p:1,pop25:1,p268:1,p623:1,clrDone:1,layout:'rooms',reg9:null});
  seeded(z.seed,()=>t.kur(z));z.seen=z.seen||new Uint8Array(z.W*z.H);z.netReady=1;z.name=T(t.ad[0],t.ad[1]);
  P.ret=null;switchZone(z,z.start);S.n++;const y=kayit();y[k]=(y[k]||0)+1;try{save();}catch(e){}
  banner(z.name,T(t.alt[0],t.alt[1]));sfx('portal');if(t.gir)t.gir(z);return z;}
 function basla(k,f,seed,git){const t=TUR[k],a=floorAct(f);seed=seed||((Math.random()*1e9)|0);
  const w=()=>{try{kur(k,f,seed,git);}catch(e){S.hata=String(e&&e.stack||e);console.warn('940 '+k,e);git();}};
  const d={id:'floor-'+f,act:a,boss:false,title:T(t.ad[0],t.ad[1]),caption:T('Ara kat · ','Between floors · ')+T(ACTS[a].n,ACTS[a].n)};
  if(typeof HAZIR297.kuy!=='function'||!HAZIR297.kuy(d,w))w();}
 /* olay bitti: asıl kata in */
 function bitir(z){if(!z||z.bit940||Z!==z||P.dead)return;z.bit940=1;hud('');sfx('door');const g=z.git940;S.gec=1;try{g();}finally{S.gec=0;}
  /* kart açılamadıysa oyuncu burada kalmasın */setTimeout(()=>{if(Z===z&&!P.dead&&!(HAZIR297.is&&HAZIR297.is()))z.bit940=0;},1500);}
 {const _ef=enterFloor;enterFloor=function(f,seed){if(S.gec||!on())return _ef.apply(this,arguments);
   if(HAZIR297.is&&HAZIR297.is())return _ef.apply(this,arguments);let k='';const g=clamp(f,1,MAXFLOOR);try{k=secim(g);}catch(e){k='';}if(!k)return _ef.apply(this,arguments);
   const s=this;basla(k,g,seed,()=>{const e=S.gec;S.gec=1;try{return _ef.call(s,g,seed);}finally{S.gec=e;}});};}
 /* bu bölge "gerçek kat" değildir: kat görevleri, bekçi ve derinlik sayaçları işlemez; ölümde kontrol noktası yine o katınkidir */
 {const _rf=realFloor;realFloor=function(z){return z&&z.ara940&&!S.ger?false:_rf(z);};}
 {const _dc=deathCheckpoint470;deathCheckpoint470=function(z,p){if(!(z&&z.ara940))return _dc.apply(this,arguments);S.ger=1;try{return _dc.apply(this,arguments);}finally{S.ger=0;}};}
 {const _sz=switchZone;switchZone=function(z){const o=Z;if(o&&o.ara940&&z!==o){hud('');if(z===TOWN&&P.ret){const d=o.don940;P.ret=d&&d.z===DZ?{x:d.x,z:d.z0}:null;}}const r=_sz.apply(this,arguments);
   if(o&&o.ara940&&Z!==o){const t=TUR[o.ara940];try{t.sil&&t.sil(o);disposeZone(o);}catch(e){}}return r;};}
 {const _wt=w1Title;w1Title=function(n){if(Z&&Z.ara940&&n==='KAT TEMİZLENDİ')return;return _wt.apply(this,arguments);};}
 /* ---------- kare ---------- */
 let dis=0;
 XTICK.push(dt=>{const z=Z;if(!z||!z.ara940||MODE!=='play')return;if(typeof NEFES804!=='undefined'){NEFES804.S.t=99;}
  /* kendi dibi olan bölgede uçurumdaki şehir (692) görünmesin */if(z.yok692){const g=z.group.children.find(o=>o.name==='ucurum692');if(g){g.visible=false;z.yok692=0;}}
  if(z.dipsiz940){if(typeof DIP839!=='undefined')DIP839.S.bek=6;if((z.lt940=(z.lt940||0)-dt)<=0){z.lt940=.3;for(const d of z.decals)if(d.m&&d.m.visible&&cellAt(z,Math.floor(d.m.position.x),Math.floor(d.m.position.z))!==0)d.m.visible=false;}}
  if(P.dead){hud('');return;}/* biri partiye katılırsa olay kapanır, asıl kata inilir */if(NET.on&&NET.peers&&NET.peers.length&&!z.bit940){bitir(z);return;}
  dt=Math.min(dt,.1);z.t940+=dt;
  /* boşlukta kalan oyuncu geri alınır; beceri atlayışı dışarı düşürse bile */
  if(cellAt(z,Math.floor(P.x),Math.floor(P.z))!==0&&!(P.leap||P.dashS||P.roll>0)){if((dis+=dt)>.25){dis=0;const p=freeSpot(z,P.x,P.z),k=cellAt(z,Math.floor(p.x),Math.floor(p.z))===0?p:z.start;P.x=k.x;P.z=k.z;}}else dis=0;
  if(z.bit940)return;const t=TUR[z.ara940];
  try{t.tik(z,dt);}catch(e){if(!z.hata940){z.hata940=1;S.hata=String(e&&e.stack||e);console.warn('940 tik',e);after(1,()=>{z.bit940=0;bitir(z);});}}});
 /* ---------- durum satırı ---------- */
 let H=null,HA='',HB=-2;
 function hud(a,b){a=a||'';if(!a){if(H&&HA){H.classList.remove('on');HA='';HB=-2;}return;}
  if(!H){H=document.createElement('div');H.id='ara940';H.setAttribute('role','status');H.innerHTML='<b></b><i><u></u></i>';document.body.appendChild(H);}
  if(a!==HA){HA=a;H.children[0].textContent=a;H.classList.add('on');}b=b==null?-1:Math.round(clamp(b,0,1)*50);if(b!==HB){HB=b;H.children[1].style.display=b<0?'none':'';if(b>=0)H.children[1].children[0].style.transform='scaleX('+b/50+')';}}
 /* ---------- ortak parçalar ---------- */
 /* kendi dibi olan bölgenin çevresi: en altta kapkara düzlem */
 let KP=null;const cevre=(z,y)=>{z.dipsiz940=z.yok692=1;KP=KP||new THREE.MeshBasicMaterial({color:0x030202,fog:false});const m=new THREE.Mesh(new THREE.PlaneGeometry(400,400),KP);m.rotation.x=-Math.PI/2;m.position.set(z.W/2,y,z.H/2);m.name='kara940';z.group.add(m);};
 /* düşman seçimi: bölgenin kendi türlerinden; süz(ENEMY[t],t) */
 const turler=(z,f)=>{const L=ACTS[z.act940].mobs.filter(t=>ENEMY[t]&&t!=='kulsutu'&&f(ENEMY[t],t));return L.length?L:['zombie'];};
 const say=z=>{let n=0;for(const e of z.enemies)if(!e.dead&&!e.ally&&!e.neutral)n++;return n;};
 /* etkileşim noktası */
 const is=(z,x,q,ad,fn,r,g)=>{if(!g){g=new THREE.Group();g.position.set(x,0,q);z.group.add(g);}const it={kind:'ara940',x,z:q,r:r||1.8,label:ad,g,act(){if(this.used||P.dead)return;fn(this);}};z.inter.push(it);return it;};
 const satir=(tr,en,c)=>msg(`<b style="color:${c||'#e8c890'}">${T(tr,en)}</b>`);
 const odul=(z,x,q,rar,n)=>{for(let i=0;i<(n||1);i++)dropItem(makeGear(z.alvl+1,rar||2),x+(i?R(-.8,.8):0),q+(i?R(-.6,.6):0));dropGold(Math.round(45*(1+z.alvl*.4)),x,q+.5);};
 /* izgara: hepsi duvar; v 0 zemin 2 boşluk */
 function izgara(z,W,H){z.W=W;z.H=H;z.grid=new Uint8Array(W*H).fill(1);z.pil=new Set();const g=z.grid;return{kutu(x,y,w,h,v){for(let a=x;a<x+w;a++)for(let b=y;b<y+h;b++)if(a>0&&b>0&&a<W-1&&b<H-1)g[b*W+a]=v;},disk(cx,cy,r,v,s){for(let a=Math.floor(cx-r);a<=cx+r;a++)for(let b=Math.floor(cy-r);b<=cy+r;b++)if(a>0&&b>0&&a<W-1&&b<H-1&&Math.hypot(a+.5-cx,b+.5-cy)<r&&(s==null||g[b*W+a]===s))g[b*W+a]=v;}};}
 const oda=(x,y,w,h)=>({x,y,w,h,cx:Math.floor(x+w/2),cy:Math.floor(y+h/2)});
 /* ---------- ayar satırı ---------- */
 {const _sh=setHTML;setHTML=function(){const h=_sh.apply(this,arguments);if(off)return h;const a=ayar();return h+`<div class="li"><span>${T('Ara katlar','Floors in between')}<br><small style="opacity:.7">${T('İnerken arada bir yol kesilir: kafes pususu, çöken kat, zifiri kat, maden vagonu.','Now and then the way down is cut: cage ambush, collapsing floor, pitch-dark floor, mine cart.')}</small></span><button class="btn sm${a?' pri':''}" data-b940="1">${a?T('Açık','On'):T('Kapalı','Off')}</button></div>`;};}
 document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('[data-b940]')){SET.ara940=SET.ara940===false;saveSet();renderPanel();}});
 return{S,TUR,on,kap,T,yer,secim,basla,bitir,hud,turler,say,is,satir,odul,izgara,oda,cevre,ekle(k,o,n){if(!kap(n))TUR[k]=o;},/* deneme */ac(k,f){basla(k,f||Math.max(3,(Z&&Z.floor||0)+1),0,()=>{S.gec=1;try{enterFloor(f||Math.max(3,(Z&&Z.floor||0)));}finally{S.gec=0;}});}};
})();
