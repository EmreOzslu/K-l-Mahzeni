/* 1021 · Her odaya tek baş ışık (V10-GORSEL2 14): odalarda birbirinin aynı 2–9 ateş yanıyordu, her köşe eşit aydınlıktı. Artık odanın bir baş ışığı var, gerisi loş:
   ocak   en iyi ateş büyür ve parlar, öbürleri köze iner
   vitray 834'ün penceresi olan odada içeri süzülen cam ışığı baş olur
   fener  bütün ateşler sönmeye yüz tutmuş; odayı senin fenerin taşır (en çok dört odada bir, başlangıç ve çıkış hariç)
   Bölge açılırken bir kez Z.lights'ın gücü ve erimi yazılır; havuz (904), alev (833), çehre (678) ve gölge (1017) aynı listeyi okur. Yeni ışık yuvası, çizim ve kare başına iş yok.
   Sandık, sunak gibi etkileşimlilerin ışığı ve koridorlar değişmez; patron arenası değişmez. LOW'da kapalı. Kapatma: ?c1021=0 ya da SET.basisik1021=false (yeni katta) · __km1021() */
const BASISIK1021=(()=>{
 const S={off:/[?&]c1021=0\b/.test(location.search)||LOW,z:null,a:null,o:[],err:null};if(S.off)return S;
 const G={ocak:[1.5,1.25,.30,.62],vitray:[1,1,.30,.62],fener:[.24,.55,.24,.55]};/* baş güç, baş erim, öbür güç, öbür erim */
 const h01=(a,b,c)=>{const v=Math.sin(a*127.1+b*311.7+c*74.7)*43758.5453;return v-Math.floor(v);};
 function kur(z){S.z=z;S.a=null;S.o=[];if(z.b1021||z.kind!=='dungeon'||!z.rooms||z.lordArena||z.wave||SET.basisik1021===false)return;z.b1021=1;
  const L=z.lights||[],ic=(r,x,y,p)=>x>=r.x-p&&x<=r.x+r.w+p&&y>=r.y-p&&y<=r.y+r.h+p,tohum=(z.seed||z.floor||1)%997;let son=-9;
  z.rooms.forEach((r,i)=>{if(z.arena&&ic(r,z.arena.x,z.arena.z,0))return;const A=L.filter(l=>!l.o1021&&!l.kem&&isFinite(l.x)&&isFinite(l.z)&&ic(r,l.x,l.z,1.2)&&!(z.inter||[]).some(q=>Math.hypot(q.x-l.x,q.z-l.z)<1.3));
   const bas=z.start&&ic(r,z.start.x,z.start.z,1),cik=r===z.exitRoom||(z.inter||[]).some(q=>q.kind==='portal'&&ic(r,q.x,q.z,0)),pen=(z.pen834||[]).filter(q=>ic(r,q.x,q.z,2.2)),k=h01(tohum,i,3);
   let t='ocak';if(pen.length&&k<.45)t='vitray';else if(!bas&&!cik&&A.length&&k>.7&&i-son>3){t='fener';son=i;}
   if(!A.length&&t!=='vitray')return;const g=G[t];let b=null,en=-1;
   for(const l of A){const v=(l.i||1)*(l.r||6)*(l.fl?1.3:1)*(.75+.5*h01(l.x,l.z,tohum));if(v>en){en=v;b=l;}}
   if(t==='vitray'){b=null;const q=pen[(h01(i,tohum,9)*pen.length)|0],cx=r.x+r.w/2-q.x,cz=r.y+r.h/2-q.z,d=Math.hypot(cx,cz)||1,m=Math.min(2.8,d*.7);
    const l=/* alev833 yalnız emit'ten çizer: camın altında alev olmaz, yerde 904'ün havuzu olur */{x:q.x+cx/d*m,y:3,z:q.z+cz/d*m,c:0xffc27a,i:2.9,r:12,o1021:2,oda:i};L.push(l);}
   for(const l of A){const e=l===b;l.o1021=e?2:1;l.i0=l.i||1;l.r0=l.r||6;l.i=Math.min(e?3.6:1.1,l.i0*g[e?0:2]);l.r=Math.max(2.8,Math.min(11.5,l.r0*g[e?1:3]));l.oda=i;}
   S.o.push([i,t,A.length]);});
  if(typeof HAVUZ904!=='undefined'&&HAVUZ904.S){HAVUZ904.S.n=-1;HAVUZ904.S.t=0;}}
 /* 833 alevleri kendi listesinden kurar (yer: x y z boy · rk: renk, güç); bölge kurulunca bir kez aynı oranla kısılır */
 function alev(z){S.a=z.at833;if(!z.b1021||!z.at833)return;let ana=null;for(const o of z.at833){const Y=o.geometry.attributes.yer,R=o.geometry.attributes.rk;if(!Y||!R)continue;
   if(ana!==Y.array){ana=Y.array;for(let i=0;i<Y.count;i++){const x=Y.array[i*4],q=Y.array[i*4+2];let l=null,d=.8;for(const k of z.lights){if(!k.o1021)continue;const e=Math.hypot(k.x-x,k.z-q);if(e<d){d=e;l=k;}}if(!l)continue;const b=l.o1021===2&&l.i>l.i0;Y.array[i*4+3]*=b?1.28:.66;R.array[i*4+3]*=b?1:.62;}}
   Y.needsUpdate=R.needsUpdate=true;}}
 XTICK.push(()=>{if(S.err)return;try{const z=Z;if(!z||!z.group)return;if(S.z!==z)kur(z);if(z.at833!==S.a)alev(z);}catch(e){S.err=String(e&&e.stack||e);console.warn('1021',e);}});
 window.__km1021=()=>({oda:S.o,err:S.err});
 return S;
})();
