/* ================= FERAH EKRAN: tüm bildirimler sağdaki günlük şeridine · küçük kare etkinlik simgeleri · daha küçük büyük yazılar · katlanır günlük görevler · kare hızı koruması ================= */
/* 1) msg(): alt ortadaki bildirimler yerine sağdaki şerit (mana üstü) */
{const _msg0=msg;msg=function(h){try{if(typeof llPush==='function'&&MODE==='play'){llPush(h);return;}}catch(e){}return _msg0.apply(this,arguments);};}
/* 2) çözünürlük düşürme kapalı: görüntü kalitesi asla kendiliğinden düşmez */
try{if(typeof W2DR!=='undefined'){W2DR.f=1;W2DR.low=-1e9;}}catch(e){}
XTICK.push(()=>{try{if(typeof W2DR!=='undefined'&&W2DR.base&&W2DR.f!==1){W2DR.f=1;renderer.setPixelRatio(W2DR.base);renderer.setSize(innerWidth,innerHeight,false);}if(typeof W2DR!=='undefined')W2DR.low=-1e9;}catch(e){}});
/* 3) etkinlik çipleri → Diablo tarzı küçük kare simgeler; üstüne gelince açıklama */
const XKW=[[/Muhafız/,'skull'],[/Lordu?/,'crown'],[/Sır/,'star'],[/Temizlik/,'target'],[/Kül Yağmuru|Yağmur|Sis|Kar|Fırtına|hava/i,'weather'],[/Zorluk/,'warn'],[/[0-9]+:[0-9]{2}/,'clock'],[/Anahtar|⚷|\/3$/,'key'],[/Mühür/,'rune'],[/Görev|◆|✓/,'scroll'],[/➤/,'pin'],[/Ganimet|Altın/,'coin'],[/Katliam|Seri/,'fire']];
let XH2=null,XHS='';
function xh2(){const src=document.getElementById('xhud');if(!src)return;if(!XH2){XH2=document.createElement('div');XH2.id='xhud2';document.body.appendChild(XH2);}
 src.classList.add('xsrc');const chips=[...src.querySelectorAll('.xc')].filter(c=>c.offsetParent!==null||c.textContent.trim());
 const items=chips.map(c=>{const full=(c.textContent||'').replace(/\s+/g,' ').trim();if(!full)return null;let ic=null;const sv=c.querySelector('svg.kg');for(const[re,k]of XKW)if(re.test(full)){ic=k;break;}
  const nums=full.match(/[×x]?[0-9]+(?:[.,:][0-9]+)?(?:\s*\/\s*[0-9]+)?%?|%[0-9]+/g);const cap=nums?nums[nums.length-1].replace(/\s/g,''):'';
  const col=getComputedStyle(c).color;return{full,cap,ic,sv:sv?sv.innerHTML:null,col};}).filter(Boolean);
 const sig=JSON.stringify(items);if(sig===XHS)return;XHS=sig;
 XH2.innerHTML=items.map(it=>`<div class="xs" title="${esc(it.full)}" data-tt="${esc(it.full)}" style="--c:${it.col}"><svg viewBox="0 0 24 24">${it.ic&&KG[it.ic]?KG[it.ic]:(it.sv||KG.rune)}</svg>${it.cap?`<small>${esc(it.cap)}</small>`:''}</div>`).join('');}
setInterval(()=>{try{xh2();}catch(e){}},350);
document.addEventListener('pointerover',e=>{const x=e.target.closest&&e.target.closest('#xhud2 .xs');let tt=document.getElementById('xstt');if(!x){if(tt)tt.style.opacity=0;return;}if(!tt){tt=document.createElement('div');tt.id='xstt';document.body.appendChild(tt);}const r=x.getBoundingClientRect();tt.textContent=x.dataset.tt;tt.style.left=(r.left+r.width/2)+'px';tt.style.top=(r.bottom+6)+'px';tt.style.opacity=1;});
document.addEventListener('pointerdown',e=>{const x=e.target.closest&&e.target.closest('#xhud2 .xs');if(x){let tt=document.getElementById('xstt');if(!tt){tt=document.createElement('div');tt.id='xstt';document.body.appendChild(tt);}const r=x.getBoundingClientRect();tt.textContent=x.dataset.tt;tt.style.left=(r.left+r.width/2)+'px';tt.style.top=(r.bottom+6)+'px';tt.style.opacity=1;clearTimeout(tt._t);tt._t=setTimeout(()=>tt.style.opacity=0,2200);}},true);
/* hareket halindeyken simgeler %40 saydam */
{let lx=0,lz=0,mv=0;XTICK.push(dt=>{if(!P)return;const d=Math.hypot(P.x-lx,P.z-lz);lx=P.x;lz=P.z;mv=d>0.01?.25:Math.max(0,mv-dt);document.body.classList.toggle('pmove',mv>0);});}
/* 4) günlük görevler: sağa katlanır sekme, varsayılan kapalı */
{let first=1;XTICK.push(()=>{const el=document.getElementById('xqt');if(!el)return;if(first&&P){first=0;if(P.qtrack==null){P.qtrack=false;try{qTracker();}catch(e){}}}el.classList.toggle('closed',P&&P.qtrack===false);});}
/* 5) elit/düşman can barları daha ince */
try{barGeo.scale(1,.55,1);}catch(e){}
/* 6) alt bar: boyut aynı, parçalar iki yana açılır (%5 genişlik) ve biraz aşağı (%3) */
{const _hl=hudLayout;hudLayout=function(){const r=_hl.apply(this,arguments);try{if(HMODE==='bar'){const vw=innerWidth,vh=innerHeight,dx=vw*.025,dy=vh*.01;
 const L=$('#hL'),C=$('#hC'),R=$('#hR');const mv=(el,x)=>{el.style.left=(parseFloat(el.style.left)+x)+'px';el.style.bottom=(parseFloat(el.style.bottom)-dy)+'px';};mv(L,-dx);mv(R,dx);mv(C,0);
 document.documentElement.style.setProperty('--hudH',Math.max(0,parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--hudH'))-dy).toFixed(0)+'px');}}catch(e){}return r;};}
try{hudLayout();}catch(e){}
