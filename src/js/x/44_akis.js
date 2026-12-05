/* ================= AKIŞ44 · Gelişim akışı: dünya kademesi süresi, ganimet ekonomisi, mitik/ilahi, rütbe + itibar =================
 HEDEF (ortalama oyuncu, toplam aktif oynama süresi, o kademede son mahzenin son patronunu ilk öldürüş):
   I 5 sa · II 10 · III 15 · IV 20 · sonra artan adımlarla (V ≈26 … XXIV 350 sa). Tablo: AK44.H.
 NASIL:
  1) Aktif oynama süresi ölçülür (oyun açık, sekme görünür, son 45 sn'de hareket/vuruş var). Kayıt P.ak44 {s, c:{kademe:saat}}.
  2) Kademe kapısı: son patron (250. kat) doğarken "etkin süre" hedefle kıyaslanır. Etkin süre = süre × (1 + mitik/ilahi kredisi):
     kuşanılı her mitik +%8, her ilahi +%20 (en çok +%60) → mitikler oyunu hızlandırır. Erken gelen için patron canı ×(hedef/etkin)^0,9
     (en çok ×4) ve hasarı ^0,35 (en çok ×1,8); çok geç kalan için can en çok ×0,7'ye iner. Mesajla açıkça söylenir.
  3) V. kademe ve sonrası artık "herhangi bir patron" ile değil, bir alt kademenin son patronunu yenince açılır (18_km2 düzeltmesi).
     İlk 4 kademe eskisi gibi baştan açık. Fethedilen her kademe kalıcı Kademe Mührü: +%2 tüm hasar, +1 tüm direnç, +%1 can.
  4) Ganimet: I–III cimri (×0,70/0,75/0,80 düşüş), IV ×1, sonra her kademe +%5 (XXIV ×2); derinlik ×0,9→×1,1 (1.→250. kat).
     Kademe I–III'te düşen mitiklerin yarısı, IV'te dörtte biri efsaneviye döner (ganimet içinden düşenler; görev/sefer ödülü değil).
  5) Mitik kalitesi %40 seviyeye bağlı: değerler × (0,6 + 0,4 × seviye/100). Sv 100'de tam güç.
  6) İlahi: her ilahi üretimi kademeye göre yalnız %5 (I–III) / %10 (IV) / %20 (V+) ihtimalle ilahi kalır, kalanı mitiğe döner.
  7) Rütbe (rk17) ve itibar (rk18) 24 kademeye yayılır: DP = kat × 10 × 1,3^kademe; Kül Lordu artık IV'ün dibinde, en üst unvanlar XXIV'te.
     Eski kayıtlar bir kez yeni ölçeğe çevrilir (en iyi kat/kademe kayıtlı).
 Kare başına iş yok: süre sayacı birkaç atama, gerisi olaylarda. Kapatma: SET.akis44=false. Hedefler oyun testiyle doğrulanmadı (model). */
PERSIST.push('ak44');
const AK44={on:()=>!(typeof SET!=='undefined'&&SET.akis44===false),la:0,lx:0,lz:0,ctx:0,
 H:(()=>{const H=[5,10,15,20],d=[];let s=0;for(let i=0;i<20;i++){d.push(Math.pow(1.096,i));s+=d[i];}let c=20;for(let i=0;i<20;i++){c+=d[i]*330/s;H.push(Math.round(c*10)/10);}H[23]=350;return H;})()};
function ak44(){if(!P)return null;if(!P.ak44||typeof P.ak44!=='object')P.ak44={s:0,c:{}};if(!isFinite(P.ak44.s))P.ak44.s=0;P.ak44.c=P.ak44.c||{};return P.ak44;}
function hrs44(){const A=ak44();return A?A.s/3600:0;}
function hT44(t){return AK44.H[Math.max(0,Math.min(AK44.H.length-1,t|0))];}
function cred44(){if(typeof gCount!=='function')return 0;return Math.min(.6,.08*gCount(5)+.2*gCount(6));}
/* ---------- 1) aktif oynama süresi ---------- */
XTICK.push(dt=>{if(!P||MODE!=='play'||document.hidden||!(dt>0)||dt>1)return;const now=performance.now();
 if(Math.abs(P.x-AK44.lx)+Math.abs(P.z-AK44.lz)>.05){AK44.lx=P.x;AK44.lz=P.z;AK44.la=now;}
 if(now-AK44.la<45000){const A=ak44();if(A)A.s+=dt;}});
ON.add('hit',()=>{AK44.la=performance.now();},0,'akis44');
/* ---------- 2) son patron kapısı ---------- */
function final44(z,e){return !!(e&&e.boss&&!e.mid&&z&&z.kind==='dungeon'&&z.floor===MAXFLOOR);}
{const _se=spawnEnemy;spawnEnemy=function(z,t,x,y,rar,o){const e=_se.apply(this,arguments);try{if(AK44.on()&&final44(z,e)&&!(typeof guestNet==='function'&&guestNet())&&!e.ak44){
  const t0=P.tier||0,H=hT44(t0),h=hrs44()*(1+cred44()),a=Math.max(.05,h/H);let hp=1,dm=1;
  if(a<1){hp=Math.min(4,Math.pow(1/a,.9));dm=Math.min(1.8,Math.pow(1/a,.35));}else if(a>1.5)hp=Math.max(.7,Math.sqrt(1.5/a));
  e.ak44=hp;if(Math.abs(hp-1)>.02){e.max*=hp;e.hp=e.max;e.dmg*=dm;
   after(2.2,()=>msg(`Kademe akışı · ${TIERS[t0].n.split('·')[0].trim()} hedefi ~${H} sa, sen ${(hrs44()).toFixed(1)} sa${cred44()?` (+%${Math.round(cred44()*100)} mitik kredisi)`:''} → patron ×${hp.toFixed(2)} can${dm>1.01?`, ×${dm.toFixed(2)} hasar`:''}`));}}}catch(_){}return e;};}
/* fetih: kademe mührü */
ON.add('kill',e=>{try{if(!AK44.on()||!final44(Z,e)||(typeof guestNet==='function'&&guestNet()))return;const A=ak44(),t=P.tier||0;if(A.c[t]!=null)return;A.c[t]=Math.round(hrs44()*10)/10;
  after(1.5,()=>{banner('KADEME FETHEDİLDİ',`${TIERS[t].n} · ${A.c[t]} saatte · Kademe Mührü ${Object.keys(A.c).length}/${TIERS.length}`);try{sfx('myth');}catch(x){}});calcStats();save();}catch(_){}},0,'akis44');
XSTAT.push(add=>{if(!AK44.on()||!P||!P.ak44)return;const n=Object.keys(P.ak44.c||{}).length;if(n){add('allMore',2*n);add('allRes',n);add('lifeP',n);}});
/* ---------- 4) ganimet ekonomisi ---------- */
function loot44(){const t=P.tier||0,bt=t<=2?[.7,.75,.8][t]:t===3?1:1+.05*(t-3);const f=(Z&&Z.kind==='dungeon'&&Z.floor)?Math.min(1,Z.floor/MAXFLOOR):.3;return bt*(.9+.2*f);}
{const _dl=dropLoot;dropLoot=function(x,z,rar,boss){if(!AK44.on()||!P||(typeof guestNet==='function'&&guestNet()))return _dl.apply(this,arguments);
  const f=loot44();AK44.ctx++;try{if(!boss&&f<1&&Math.random()>f)return;const r=_dl.apply(this,arguments);if(!boss&&f>1&&chance(f-1))_dl.apply(this,arguments);return r;}finally{AK44.ctx--;}};}
{const _di=dropItem;dropItem=function(it,x,z){try{if(AK44.ctx>0&&it&&it.rar===5&&AK44.on()){const t=P.tier||0,k=t<=2?.5:t===3?.25:0;if(k&&chance(k))arguments[0]=makeGear((Z&&Z.alvl)||P.lvl,4,it.slot);}}catch(_){}return _di.apply(this,arguments);};}
/* ---------- 5) mitik kalitesi: %40 seviyeye bağlı ---------- */
{const _mm=makeMythic;makeMythic=function(){const it=_mm.apply(this,arguments);try{if(AK44.on()&&it&&P){const q=.6+.4*Math.min(1,(P.lvl||1)/100);it.mq44=Math.round(q*100);
  if(q<.999){for(const m of it.mods||[])if(typeof m.v==='number')m.v=Math.round(m.v*q*10)/10;for(const k in it.imp||{})if(k!=='charm'&&typeof it.imp[k]==='number')it.imp[k]=k==='crit'?Math.round(it.imp[k]*q*10)/10:Math.round(it.imp[k]*q);}}}catch(_){}return it;};}
/* ---------- 6) ilahi daha da nadir ---------- */
{const _md=makeDivine;makeDivine=function(il,slot){try{if(AK44.on()&&P){const t=P.tier||0,k=t<=2?.05:t===3?.1:.2;if(!chance(k))return makeMythic(il,slot||pick(GSLOTS));}}catch(_){}return _md.apply(this,arguments);};}
/* ---------- 7) rütbe ve itibar 24 kademeye yayılır ---------- */
const dp44=t=>Math.round(MAXFLOOR*10*Math.pow(1.3,t));
(function(){if(typeof RK17==='undefined')return;RK17.mult=t=>Math.pow(1.3,t||0);
 RK17.ranks=[[0,'Bakır','#b87a4a'],[100,'Tunç','#c8945a'],[300,'Gümüş','#d8dce8'],[700,'Altın','#ffd070'],[1500,'Elmas','#8fe8ff'],[dp44(3),'Kül Lordu','#ff7040'],
  [dp44(7),'Kor Hükümdarı','#ff4a2a'],[dp44(11),'Dip Kralı','#c070ff'],[dp44(15),'Işıksız','#6a8aff'],[dp44(19),'Kükürt Tanrısı','#3fe6c8'],[dp44(23),'Son Kademe','#fff2c0']];
 if(typeof RK18==='undefined')return;const M=[[2500,0],[3000,3],[3700,8],[4500,13],[5500,18],[7000,23]];
 const mp=v=>{if(v<=2500)return v;for(let i=1;i<M.length;i++)if(v<=M[i][0]){const a=M[i-1],b=M[i],u=a[1]+(b[1]-a[1])*(v-a[0])/(b[0]-a[0]);return dp44(u);}return dp44(23);};
 RK18.ti.forEach(x=>x[0]=mp(x[0]));RK18.em.forEach(x=>x[1]=mp(x[1]));RK18.th.forEach(x=>x[2]=mp(x[2]));
 RK18.th.push(['Kor','#ff4a2a',dp44(8)],['Işıksız','#6a8aff',dp44(15)],['Son Kademe','#fff2c0',dp44(23)]);})();
/* eski DP kaydını bir kez yeni ölçeğe çevir */
XTICK.push(()=>{if(!P||!P.dp17||P.dp17.v44)return;const D=P.dp17;D.v44=1;if(D.f&&D.t!=null)D.all=Math.max(0,Math.round(D.f*10*Math.pow(1.3,D.t||0)));});
/* ---------- arayüz: kademe kartlarında hedef süre, karakter sekmesinde akış kartı ---------- */
function ui44(){try{if(!AK44.on()||!P)return;const A=ak44();document.querySelectorAll('[data-tier]').forEach(b=>{if(b.querySelector('.ak44'))return;const i=+b.dataset.tier,c=A.c[i];
  b.insertAdjacentHTML('beforeend',`<small class="ak44">${c!=null?`✓ fethedildi · ${c} sa`:`hedef ~${hT44(i)} sa`}</small>`);});
 if(typeof PANEL!=='undefined'&&PANEL==='pas'&&typeof PTAB!=='undefined'&&PTAB==='char'){const b=$('#pBody');if(b&&!b.querySelector('.ak44c')){const t=P.tier||0,n=Object.keys(A.c).length,cr=cred44();
  b.insertAdjacentHTML('beforeend',`<div class="card ak44c"><b>Kademe akışı</b><small>Oynama ${hrs44().toFixed(1)} sa · ${TIERS[t].n} hedefi ~${hT44(t)} sa${cr?` · mitik kredisi +%${Math.round(cr*100)}`:''} · Kademe Mührü ${n}/${TIERS.length}${n?` (+%${2*n} hasar, +${n} direnç)`:''}. Ganimet ×${loot44().toFixed(2)}.</small></div>`);}}}catch(e){}}
{const _rp=renderPanel;renderPanel=function(){const r=_rp.apply(this,arguments);ui44();return r;};}
