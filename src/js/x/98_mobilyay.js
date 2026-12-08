/* ===== MY98 · Mobil başparmak yayı (Emre, 2026-12-07) =====
   Eski yay (87_portrait layoutMobileHud10) dar yarıçap yüzünden beceri tuşlarını ~12 px üst üste bindiriyordu.
   Tuşlar kare olduğu için daire yayı yerine kutu geometrisi: sağ alt köşeye yaslı 3×2 yelpaze, tuşlar arası her yönde ≥10 px.
   Alt sıra: s2 s1 [ana saldırı]; üst sıra: s4 s3 [Kaçış]. Sol sütun 14 px yukarıda (başparmak yayını izler).
   Öfke s3'ün üstünde; kasaba portalı haritanın altında kalır (80_mobile sT9); iksirler yelpazenin solunda, altta.
   Sarmalayıcı: önce eski düzen çalışır (harita koridoru vb.), sonra konumlar bunla değişir. Faz 2'nin sürükleme ofsetleri
   (style.translate) üstüne eklenmeye devam eder. Kare başına iş yok: yalnız eski düzen yeniden kurulunca (HTH nesnesi değişince) çalışır. */
const MY98={h:null};
function layMob98(){try{if(HMODE!=='touch'||!document.body.classList.contains('mob'))return;
 const vw=innerWidth,vh=innerHeight,cs=getComputedStyle(document.documentElement);
 const sr=parseFloat(cs.getPropertyValue('--sr'))||0,sb=Math.max(parseFloat(cs.getPropertyValue('--sbp'))||0,0),port=typeof isPort10==='function'&&isPort10();
 const u=Math.max(.9,Math.min(1.15,Math.min(vw,vh)/400))*((typeof SET!=='undefined'&&SET.tb12)||1);
 const big=Math.round(76*u),sm=Math.max(48,Math.round(54*u)),util=Math.max(44,Math.round(46*u)),g=Math.round(10*u),pz=Math.max(36,Math.round(38*u));
 const bx=vw-big/2-18-sr,by=vh-big/2-(port?26:16)-sb;
 const B=big/2,S=sm/2,U=util/2,c1=-(B+g+S),c2=c1-(2*S+g),y1=B-S,lift=Math.round(14*u);
 /* kare tuşlar için kutu geometrisi: alt sıra s2 s1 s0 (s0'a dipten hizalı), üst sıra s4 s3 Kaçış; sol sütun hafif yukarıda → yelpaze */
 const pos={s0:[0,0,big],s1:[c1,y1,sm],s2:[c2,y1-lift,sm],s3:[c1,y1-2*S-g,sm],s4:[c2,y1-lift-2*S-g,sm],sR:[B-U,-(B+g+U),util]};
 const set=(b,l,t,w)=>{const st=b.style;st.setProperty('left',l.toFixed(1)+'px','important');st.setProperty('top',t.toFixed(1)+'px','important');st.setProperty('right','auto','important');st.setProperty('bottom','auto','important');st.setProperty('width',w+'px','important');st.setProperty('height',w+'px','important');};
 for(const id in pos){const b=$('#'+id);if(!b)continue;const[dx,dy,z]=pos[id];set(b,bx+dx-z/2,by+dy-z/2,z);}
 const mh9=document.body.classList.contains('mh9'),left=bx+c2-S;
 /* kasaba portalı: mh9'da haritanın altında kalır (80_mobile sT9); değilse yelpazenin solunda, altta */
 if(!mh9){const b=$('#sT');if(b)set(b,left-g-util,vh-util-14-sb,util-4);}
 /* iksirler: yelpazenin solunda, en altta, yan yana */
 const px0=left-g-pz-(mh9?0:util+g),py0=vh-pz-14-sb;[['mpot',px0],['mpot2',px0-pz-10]].forEach(([id,x])=>{const b=$('#'+id);if(b)set(b,x,py0,pz);});
 const R1=-c2,R2=R1+S+g+U;HTH=MY98.h={bx,by,R1,R2,big,sm,util,u};
 /* Öfke (32. seviye): s3'ün üstünde (65_combat2 aynı değeri yeniden yazmasın diye önbelleği eşitlenir) */
 try{if(typeof OFK!=='undefined'&&OFK.btn){const Bt=OFK.btn,c=Bt._c||(Bt._c={}),z=Math.max(40,Math.round(42*u));
  c.l=(innerWidth-52)+'px';c.t=(by-R2-util-44+innerHeight*.2)+'px';Bt._my98=1;const oy=y1-2*S-g-S-g-z/2;set(Bt,bx+c1-z/2,by+oy-z/2,z);if(Bt.style.display!=='none')MY98.oy=oy-z/2;else MY98.oy=0;}}catch(e){}
 /* harita ile yayın tepesi arasında en az 12 px koridor */
 if(mm){const r=mm.getBoundingClientRect(),st=$('#sT'),sth=mh9&&st&&st.offsetWidth?st.offsetHeight+4:0,top=by+Math.min(-(B+g+util),y1-lift-3*S-g,MY98.oy||0);if(r.height&&r.bottom+sth>top-12){const k=Math.max(.45,(top-12-sth-r.top)/r.height);const cur=parseFloat((mm.style.transform.match(/scale\(([\d.]+)/)||[])[1]||1),t=`scale(${Math.max(cur*k,(mm._bs||cur)*.45).toFixed(3)})`;if(mm.style.transform!==t)mm.style.transform=t;}}
 }catch(e){console.warn('my98',e);}}
{const _lm=layoutMobileHud10;layoutMobileHud10=function(){const r=_lm.apply(this,arguments);if(HTH!==MY98.h||(typeof OFK!=='undefined'&&OFK.btn&&!OFK.btn._my98))layMob98();return r;};}
/* Konsey senedi: kaledeki sözleşme çipinde yalnız simge kalır (yazı kalktı); adı dokunmatik dışı ipucu ve ekran okuyucu için */
{const _cb=ctBtn63;ctBtn63=function(force){const r=_cb.apply(this,arguments);try{const b=IN63.btn;if(force&&b){const t=CT63[ct63().k].n;b.title=t;b.setAttribute('aria-label',t);}}catch(e){}return r;};}
