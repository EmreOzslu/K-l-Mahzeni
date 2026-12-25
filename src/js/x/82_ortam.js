/* ===== x82 · Ortam etkileşimi + kurulum→sonuç becerileri + Hades tarzı ruh kartları =====
   1) Zindan katlarında yağ ve su birikintileri (kalıcı çıkartma, yeni nesne/ışık yok):
      ateş vuruşu yağın yanında → tutuşur (3 tik alan hasarı); soğuk vuruşu suyun yanında → içindekiler donar; şimşek suda → içindeki herkese sıçrar.
   2) Kor İzi (kurulum→sonuç): bir beceri düşmana iz bırakır (en çok 3); FARKLI bir beceri izi tüketir, iz başına +%15 hasar.
   3) Ruh seçimi kartları tasarım diline uygun (taş kart, pirinç çerçeve, aile rengi yalnız ince şeritte).
   60 FPS: olay tabanlı; kare başına iş yok, birikinti listesi katta en çok 5. */
Object.assign(T76D,{oil:['Yağ birikintisi','Oil pool'],water:['Su birikintisi','Water pool'],ign:['Tutuştu','Ignited'],frz:['Dondu','Frozen'],izi:['Kor İzi','Ember Mark']});
const HZ82={};
function hzBuild82(z){if(!z||z.hz82||z.kind!=='dungeon'||!z.rooms||z.rooms.length<3)return;z.hz82=[];
 const rooms=z.rooms.slice(1);const n=Math.min(5,2+Math.floor(rooms.length/3));
 for(let i=0;i<n;i++){const r=rooms[(i*7+3)%rooms.length];const p=randIn(z,r,1.5);if(!p)continue;const k=i%3===2?'water':'oil';const sz=k==='oil'?2.6:3;
  try{decal(k==='oil'?TEX.scorch:(TEX.dot||TEX.water),p.x,p.z,sz,k==='oil'?0x2a2018:0x4a565c,k==='oil'?.85:.55,1e9,false,z);}catch(e){}
  z.hz82.push({x:p.x,z:p.z,r:sz*.5,k,used:0});}}
{const _sz=switchZone;switchZone=function(z){const r=_sz.apply(this,arguments);try{hzBuild82(z);}catch(e){}return r;};}
function hzNear82(x,z,k){const L=Z&&Z.hz82;if(!L)return null;for(const h of L)if(h.k===k&&!h.used&&(h.x-x)*(h.x-x)+(h.z-z)*(h.z-z)<(h.r+1.2)*(h.r+1.2))return h;return null;}
function hzHurt82(e,amt){if(!e||e.dead)return;e.hp-=amt;try{dmgNum(e.x,e.z,Math.round(amt),'fire');}catch(x){}if(e.hp<=0){try{killEnemy(e);}catch(x){}}}
function hzIn82(h,f){for(const e of Z.enemies.slice())if(!e.dead&&(e.x-h.x)*(e.x-h.x)+(e.z-h.z)*(e.z-h.z)<(h.r+.6)*(h.r+.6))f(e);}
ON.add('hit',(e,s,dmg)=>{try{if(!s||!Z||!Z.hz82||!e)return;const el=s.el;
 if(el==='fire'){const h=hzNear82(e.x,e.z,'oil');if(h){h.used=1;try{flashFx(h.x,.4,h.z,0xc8803a,1.4,.35);ringFx(h.x,h.z,0xA8382F,.3,h.r+.6,.5);decal(TEX.scorch,h.x,h.z,h.r*2.2,0x0e0b09,.9,1e9);sfx('fire');}catch(x){}
  const base=Math.max(6,(dmg||10)*.6);for(let t=0;t<3;t++)setTimeout(()=>{if(Z&&Z.hz82&&Z.hz82.indexOf(h)>=0)hzIn82(h,x=>hzHurt82(x,base));},t*700);msg(`<b style="color:#c8803a">${T76('ign')}</b>`);}}
 else if(el==='cold'){const h=hzNear82(e.x,e.z,'water');if(h){h.used=1;try{ringFx(h.x,h.z,0xa9bac2,.3,h.r+.5,.5);sfx('freeze');}catch(x){}hzIn82(h,x=>{if(x.ail){x.ail.frozen=Math.max(x.ail.frozen||0,2);x.ail.stunned=Math.max(x.ail.stunned||0,1.5);}});setTimeout(()=>{h.used=0;},6000);}}
 else if(el==='light'){const h=hzNear82(e.x,e.z,'water');if(h&&!h.zap){h.zap=1;setTimeout(()=>{h.zap=0;},1500);hzIn82(h,x=>{if(x!==e)hzHurt82(x,Math.max(4,(dmg||8)*.4));});try{ringFx(h.x,h.z,0xD4BA8A,.2,h.r+.3,.25);}catch(x){}}}}catch(x){}},0,'ortam82');
/* ---------- 2) Kül İzi ---------- */
const IZ82={max:3,per:.15};
ON.add('preHit',(e,s,C)=>{try{if(!e||!s||e.dead)return;const k=s.n||s.id||'';if(e.iz82&&e.iz82By&&e.iz82By!==k){C.m*=1+IZ82.per*e.iz82;e.iz82p=1;
  try{flashFx(e.x,1,e.z,0xD4BA8A,.5+.15*e.iz82,.18);}catch(x){}e.iz82=0;e.iz82By='';}else e.iz82p=0;}catch(x){}},0,'izi82p');
ON.add('hit',(e,s)=>{try{if(!e||!s||e.dead||e.iz82p)return;const k=s.n||s.id||'';e.iz82=Math.min(IZ82.max,(e.iz82||0)+1);e.iz82By=k;}catch(x){}},0,'izi82h');
