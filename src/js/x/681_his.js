/* 681 · Dövüş hissi (V9-A09, A10, A14, A15, A16) · sarmalama yok: yalnız XTICK ve ON
 kamera: tek düşmanda yaklaşır, sürünün ağırlık merkezine doğru açılır (CAM7 üzerinden, oyuncunun kendi yakınlığı ezilmez).
 patron: 99z_boss11'in girişinde kamera 1,7 sn patrona iner; dokunma/tuş/hareket keser. Bu sürede oyuncu hasar almaz. Çok oyunculuda yok.
 evrim: beceri açıldıktan 10 seviye sonra halka, 20 seviye sonra ikinci halka ve kıvılcım kazanır (hasar değişmez).
 son: dövüşün son düşmanı düşünce kısa ağır çekim. kıyı: can %35 altına inince dünyanın rengi çekilir (678 tablosu).
 Hareket azaltma ve SET.nf12 tercihine uyar. Kapatma: SET.his681=false ya da ?c681=0. */
const HIS681=(()=>{
 const off=/[?&]c681=0\b/.test(location.search),S={b:null,t0:-1e9,dur:1700,cut:0,n:0,cx:0,cz:0,zinc:0,zt:0,k:0,son:0,ev:0,patron:0,scan:0};
 const on=()=>!off&&!(typeof SET!=='undefined'&&SET.his681===false),sakin=()=>SET.nf12||KOR182.reduce.matches||SET.shake===false;
 const sahne=()=>{const u=(performance.now()-S.t0)/S.dur;return u>=0&&u<1&&!S.cut&&S.b&&!S.b.dead?u:-1;};
 const kes=()=>{if(sahne()>.12)S.cut=1;};
 addEventListener('pointerdown',kes,{capture:true,passive:true});addEventListener('keydown',kes,{capture:true,passive:true});
 XTICK.push(dt=>{
  if(!on()||!Z||!P||Z.kind!=='dungeon')return;
  if(typeof BOSS11!=='undefined'&&BOSS11.b&&BOSS11.b!==S.b){S.b=BOSS11.b;S.cut=sakin()||NET.on?1:0;S.t0=performance.now();if(!S.cut)S.patron++;}
  const u=sahne(),c=CAM7;
  if(u>=0&&c.zone===Z){const g=u<.3?u/.3:u<.62?1:1-(u-.62)/.38,e=g*g*(3-2*g),dx=S.b.x-P.x,dz=S.b.z-P.z,l=Math.min(1,13/Math.max(1,Math.hypot(dx,dz)));
   c.x=dx*l*e;c.z=dz*l*e;c.m=1-.24*e;P.ifr=Math.max(P.ifr||0,.12);return;}
  /* sürü ağırlık merkezi: saniyede 5 kez */
  S.scan-=dt;if(S.scan<=0){S.scan=.2;let n=0,x=0,z=0;for(const e of Z.enemies)if(!e.dead&&!e.ally&&e.aggro){const a=e.x-P.x,b=e.z-P.z;if(a*a+b*b<100){n++;x+=a;z+=b;}}S.n=n;S.cx=n?x/n:0;S.cz=n?z/n:0;}
  if(S.n&&!sakin()&&c.zone===Z&&!S.b?.aggro){const k=1-Math.exp(-dt*3),h=S.n<=2?.9:1;c.x+=(S.cx*.2-c.x)*k;c.z+=(S.cz*.2-c.z)*k;/* CAM7 aynı anda 1'e çeker (hız 1,9): denge tam h'de kursun diye fark kadar öteye nişan al */if(h<1)c.m+=(h-(1-h)*.73-c.m)*(1-Math.exp(-dt*2.6));}
  /* ölümün kıyısı */
  const C=CEHRE678;if(C.S.pr&&C.S.z===Z){const q=P.hp/Math.max(1,ST.maxHp),h=P.dead?1:q<.35?1-q/.35:0;S.k+=(h-S.k)*(1-Math.exp(-dt*4));C.D[23]=C.S.pr.d*(1-.72*S.k);}
  if(S.zt>0){S.zt-=dt;if(S.zt<=0)S.zinc=0;}
 });
 ON.add('kill',e=>{if(!on()||!e||e.summon||e.ally||NET.on||!Z||Z.kind!=='dungeon')return;S.zinc++;S.zt=7;
  if(e.boss||e.lord){if(!sakin()){slowmo(.9);zpulse34(.82,.8);}S.son++;return;}
  if(S.zinc<4||sakin())return;for(const q of Z.enemies)if(q!==e&&!q.dead&&!q.ally&&q.aggro&&dist(q.x,q.z,P.x,P.z)<14)return;
  S.zinc=0;S.son++;slowmo(.32);zpulse34(.9,.36);},-5,'his681');
 const RENK={fire:0xff8a3a,cold:0x8ad8ff,light:0xb8b0ff,phys:0xffd9a0};
 ON.add('skill',i=>{if(!on()||LOW)return;const s=SKILLS[P.load&&P.load[i]],L=s?P.lvl-(s.lvl||1):0;if(L<10||typeof FGOV!=='undefined'&&FGOV.lv>=2)return;
  const el=s.el||'phys',c=RENK[el]||RENK.phys;S.ev++;ringFx(P.x,P.z,c,.5,2.4,.4);
  if(L>=20){after(.09,()=>ringFx(P.x,P.z,c,.8,3.6,.5));sparks(P.x,.9,P.z,[hexArr(c),[1,1,1]],12,4.5,.45,.09);}},0,'his681s');
 return {S,on,sahne};
})();
