/* ================= DI · Diablo Immortal esinli özellikler (docs/arsiv/fikir/DI50.md) =================
   DI1 · hızlı yaşam kalitesi: #7 iksir uyarısı/dolum halkası · #14 tek tıkla toplu söküm · #17 akıllı otomatik toplama · #20 yerde ▲ yükseltme oku · #44 akıllı ölüm ekranı
   Mevcut sistemler korunur: iksir dolumu (07_combat flp), otomatik toplama modları (SET.pick), envanter ▲ (09_ui cellHTML), rariteye göre söküm (09_ui). */
const DI15={lowHp:.3,pickR:3.5,pickMs:200,upMs:1000,salvSfx:'craft',resLow:25,oldWpn:5};
/* --- #7 · düşük canda tek titreşim (nabız: mevcut #oH.low); iksir simgesinde dolum çizgisi (P.flp kesri) --- */
const FK15={low:false,fp:[-1,-1],t:0};
XTICK.push(()=>{const now=performance.now();if(now<FK15.t||!P||!P.fl||!ST.maxHp)return;FK15.t=now+200;
 const low=P.hp<ST.maxHp*DI15.lowHp&&!P.dead;if(low&&!FK15.low){try{rumble(.45,.2,90);}catch(e){}}FK15.low=low;
 for(let i=0;i<2;i++){const f=P.fl[i]>=P.flMax?0:Math.min(1,(P.flp&&P.flp[i])||0);const r=Math.round(f*20)/20;
  if(r!==FK15.fp[i]){FK15.fp[i]=r;const e=document.getElementById('f'+i);if(e)e.style.setProperty('--fp',r);}}});
/* --- #14 · toplu söküm: tek özet bildirimi + tek ses (eşya başına ses yok), kilitli ve yükseltme olanlar atlanır --- */
function salvBulk15(L){if(!L.length){msg('Sökülecek eşya yok');return 0;}const before={};for(const k in P.mats)before[k]=P.mats[k]||0;
 const sv=sfx;sfx=()=>{};try{for(const it of L)salvage(it);}finally{sfx=sv;}
 const gain=Object.keys(P.mats).filter(k=>(P.mats[k]||0)>(before[k]||0)).map(k=>`<span style="color:${MATS[k]?MATS[k].c:'#ddd'}">+${P.mats[k]-(before[k]||0)} ${MATS[k]?MATS[k].n:k}</span>`).join(' · ');
 try{sfx(DI15.salvSfx);rumble(.3,.2,80);}catch(e){}msg(`<b>${L.length} eşya söküldü</b>${gain?' · '+gain:''}`);SEL=null;renderPanel();return L.length;}
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('[data-salvr],[data-bx="salv"]');if(!t||!P)return;e.stopImmediatePropagation();e.preventDefault();
 const ok=it=>it.kind==='gear'&&!it.unid&&!it.lock,keep=it=>ok(it)&&!(isUpgrade(it)>0);const r=t.dataset.salvr!=null?+t.dataset.salvr:-1,inR=it=>r>=0?it.rar===r:it.rar<=1;
 const sk=P.inv.filter(it=>ok(it)&&inR(it)&&isUpgrade(it)>0).length;salvBulk15(P.inv.filter(it=>keep(it)&&inR(it)));if(sk)setTimeout(()=>msg(`▲ ${sk} yükseltme eşyası korundu (tek tek sökebilirsin)`),400);},true);
/* --- #17 · otomatik toplama 3,5 birim içinden (SET.pick kuralı aynen: wantAuto); çanta dolunca bir kez uyarı; tarama 200 ms --- */
const PK15={t:0,warn:0};
XTICK.push(()=>{const now=performance.now();if(now<PK15.t)return;PK15.t=now+DI15.pickMs;if(!Z||!Z.ground||!P||P.dead||!SET.pick)return;
 const R2=DI15.pickR*DI15.pickR;let full=false;
 for(let i=Z.ground.length-1;i>=0;i--){const o=Z.ground[i];if(!o||o.kind!=='item'||o.vy!=null||(o.t!=null&&o.t<.5))continue;const dx=o.x-P.x,dz=o.z-P.z;if(dx*dx+dz*dz>R2)continue;if(!wantAuto(o.it))continue;
  if(o.it.kind!=='charm'&&invCnt()>=INV_MAX){full=true;continue;}pickup(o);}
 if(full&&!PK15.warn){PK15.warn=1;msg('<b style="color:#ffb060">Çanta dolu</b> · otomatik toplama durdu');}else if(!full&&PK15.warn&&invCnt()<INV_MAX-2)PK15.warn=0;});
/* --- #20 · yerdeki ganimet etiketinde ▲ (kuşanılandan iyi); kuşanım değişince yeniden hesaplanır, saniyede bir --- */
const UP15={t:0,sig:''};function eqSig15(){let s='';for(const k in P.eq){const it=P.eq[k];s+=k+(it?it.id:'-')+',';}return s;}
XTICK.push(()=>{const now=performance.now();if(now<UP15.t)return;UP15.t=now+DI15.upMs;if(!Z||!Z.ground||!P||!P.eq)return;const sig=eqSig15(),re=sig!==UP15.sig;UP15.sig=sig;
 for(const o of Z.ground){if(o.kind!=='item'||!o.el||!o.it||o.it.kind!=='gear'||o.it.unid)continue;if(o.up15!==undefined&&!re)continue;
  let u=false;try{u=isUpgrade(o.it)>0;}catch(e){}if(u===o.up15)continue;o.up15=u;let b=o.el.querySelector('.up15');
  if(u&&!b){b=document.createElement('b');b.className='up15';b.textContent='▲ ';o.el.prepend(b);}else if(!u&&b)b.remove();}});
/* --- #44 · akıllı ölüm ekranı: en fazla 2 yerel öneri (pasif puan, direnç, eski silah, çantadaki yükseltme, zayıf iksir) --- */
function dthHints15(){const H=[];if(P.treePts>0)H.push(`<b>${P.treePts}</b> harcanmamış pasif puanın var · Pasif ağacı`);
 const up=P.inv.filter(it=>it.kind==='gear'&&!it.unid&&isUpgrade(it)>0).length;if(up)H.push(`Çantanda <b>${up}</b> daha iyi eşya var · Envanter → Akıllı kuşan`);
 const R=ST.res||{},N={fire:'Ateş',cold:'Soğuk',light:'Yıldırım'};let lo=null;for(const k in N)if(R[k]!=null&&(lo==null||R[k]<R[lo]))lo=k;
 if(lo&&R[lo]<DI15.resLow)H.push(`${N[lo]} direncin düşük (%${Math.round(R[lo])}) · yüzük, kolye ya da efsunla artır`);
 const w=P.eq&&P.eq.weapon;if(w&&w.il!=null&&w.il<P.lvl-DI15.oldWpn)H.push(`Silahın eski (eşya sv. ${w.il}, sen ${P.lvl}) · demircide yeni silah dövdür`);
 if(P.flaskLv<5&&P.lvl>=8&&P.flaskLv<1+Math.floor(P.lvl/10))H.push('İksirin zayıf · kalede simyacıdan güçlendir');
 let e=document.getElementById('dth15');if(!e){const t=document.getElementById('deadT');if(!t)return;e=document.createElement('div');e.id='dth15';t.after(e);}
 e.innerHTML=H.slice(0,2).map(h=>`<div>☼ ${h}</div>`).join('');}
/* ölüm ekranı görünür olduğunda (İkinci Nefes hayaleti önce gelebilir) */
{const d=document.getElementById('deadO');if(d)new MutationObserver(()=>{try{if(!d.classList.contains('hide')&&P&&P.dead)dthHints15();}catch(e){}}).observe(d,{attributes:true,attributeFilter:['class']});}
