/* ===== x77 · FAZ 2 · HUD, panel, mobil kontroller =====
   1) Sağ üst: küçük SVG pil · saat SS:DD · gün döngüsü (15 sn'de bir, yalnız değişince yazılır); çekmece düğmesi yazısız ve %15 daha saydam
   2) Parti: tek başına açık oda 300 sn sonra kendiliğinden kapanır; yeniden bağlanma 3 denemeyle sınırlı (portal "Bağlanamadı" yağmuru biter)
   3) Kafes asansör: inişte/çıkışta kafesin içinde sıkışan oyuncu 2,5 sn sonra kapı önüne alınır
   4) Savaş tuşları sürüklenebilir (Ayarlar → Tuşları düzenle), konum kalıcı (SET.btn77), Sıfırla
   5) Mobil diyalog paneli altta; giriş: Yeni / ARPG deneyimli / Daha önce oynadım
   6) Prolog: "Prologu atla" sağ altta, basılı tutarak (0,8 sn, doğrusal ilerleme)
   7) Kodeks: Bestiyer tek sayfa (iki alt sekme birleşir); Koleksiyon Yükseliş paneline taşındı
   8) Her düğmede kısa ses + basış geri bildirimi (UI20 ışığıyla birlikte)
   60 FPS: kare başına DOM yazımı yok; tüm işler olay ya da 0,25–15 sn aralıklı. */
Object.assign(T76D,{
 edit:['Tuşları düzenle','Edit buttons'],reset:['Sıfırla','Reset'],done:['Bitti','Done'],btnd:['Savaş tuşlarını sürükleyip bırak; konum kaydedilir.','Drag combat buttons; positions are saved.'],
 solo:['Partide tek kaldın · oda 300 sn sonra kapandı','Alone in the party · room closed after 300 s'],
 rcfail:['Odaya bağlanılamadı · tek başına devam ediyorsun','Could not reach the room · continuing solo'],
 cage:['Kafesten çıkarıldın','You were let out of the cage'],
 hold:['Basılı tut: atla','Hold to skip'],
 exq:['Bu karanlığa ne kadar alışkınsın?','How familiar is this dark to you?'],
 ex1:['Yeniyim','I am new'],ex1d:['Adım adım öğretici ve prolog.','Step-by-step tutorial and prologue.'],
 ex2:['ARPG deneyimliyim','Experienced with ARPGs'],ex2d:['Kısa ipuçları, prolog atlanabilir.','Short tips, prologue skippable.'],
 ex3:['Daha önce oynadım','I have played before'],ex3d:['Doğrudan kaleye.','Straight to the keep.'],
 coll:['Koleksiyon','Collection']});
/* ---------- 1) telemetri hapı ---------- */
const TL77={el:null,t:0,h:-1,m:-1,w:-1,charging:false,low:false,bat:null};
try{if(navigator.getBattery)navigator.getBattery().then(b=>{TL77.bat=b;}).catch(()=>{});}catch(e){}
function batSvg77(w,ch,low){const c=low?'#A8382F':'#A7A096';return `<svg width="18" height="10" viewBox="0 0 18 10" aria-hidden="true"><rect x=".5" y=".5" width="14" height="9" rx="1.5" fill="none" stroke="${c}"/><rect x="15" y="3" width="2" height="4" fill="${c}"/><rect x="2" y="2" width="${w}" height="6" fill="${c}"/>${ch?'<path d="M8 1L5 5.5h3L7 9l4-5H8z" fill="#D4BA8A"/>':''}</svg>`;}
function daySvg77(h){const day=h>=6&&h<19;return day?'<svg width="11" height="11" viewBox="0 0 12 12" aria-hidden="true"><circle cx="6" cy="6" r="2.6" fill="#B89B6A"/><g stroke="#8C734B" stroke-width="1"><path d="M6 .5v1.6M6 9.9v1.6M.5 6h1.6M9.9 6h1.6M2.1 2.1l1.1 1.1M8.8 8.8l1.1 1.1M2.1 9.9l1.1-1.1M8.8 3.2l1.1-1.1"/></g></svg>'
 :'<svg width="11" height="11" viewBox="0 0 12 12" aria-hidden="true"><path d="M8.5 9.6A4.6 4.6 0 0 1 4.2 1.4a4.6 4.6 0 1 0 4.3 8.2z" fill="#4A9BA1"/></svg>';}
XTICK.push(()=>{const now=performance.now();if(now<TL77.t||MODE!=='play')return;TL77.t=now+1000;
 if(!TL77.el){TL77.el=document.createElement('div');TL77.el.id='tl77';document.body.appendChild(TL77.el);}
 const d=new Date(),h=d.getHours(),m=d.getMinutes(),B=TL77.bat,l=B?B.level:0,ch=!!B?.charging;
 const w=B?Math.max(1,Math.round(10*l)):-1,low=!!B&&l<.2&&!ch;
 if(h===TL77.h&&m===TL77.m&&Object.is(w,TL77.w)&&ch===TL77.charging&&low===TL77.low)return;
 TL77.h=h;TL77.m=m;TL77.w=w;TL77.charging=ch;TL77.low=low;
 const hm=String(h).padStart(2,'0')+':'+String(m).padStart(2,'0');
 TL77.el.innerHTML=(B?batSvg77(w,ch,low):'')+`<span>${hm}</span>`+daySvg77(h);
});
/* ---------- 2) parti: tek kişilik oda ve yeniden bağlanma ---------- */
const PT77={solo:0,t:0};
const peerOpen77=p=>p&&p.open;
XTICK.push(()=>{const now=performance.now();if(now<PT77.t)return;PT77.t=now+2000;
 try{if(!NET||!NET.on){PT77.solo=0;return;}if(NET.peers?.some(peerOpen77)){PT77.solo=0;return;}
  if(!PT77.solo){PT77.solo=now;return;}if(now-PT77.solo>300000){PT77.solo=0;try{RM9.userLeave=true;rm9Clear();rm9Unpub();}catch(e){}try{netLeave();}catch(e){}try{msg(T76('solo'));renderPanelIf&&renderPanelIf('net');}catch(e){}}}catch(e){}});
if(typeof rm9Reconnect==='function'){const _rc=rm9Reconnect;rm9Reconnect=async function(){try{if(RM9.retry>=3){RM9.userLeave=true;try{rm9Clear();}catch(e){}clearTimeout(RM9.timer);llPush('⏚ '+T76('rcfail'));return;}}catch(e){}return _rc.apply(this,arguments);};}
/* ---------- 3) kafes sıkışması ---------- */
const CG77={t:0,in:0};
XTICK.push(dt=>{try{if(typeof K21==='undefined'||!K21.cage||Z!==TOWN||MODE!=='play'||K21.desc||K21.arr){CG77.in=0;return;}
 if(PANEL||P.dead){CG77.in=0;return;}const d=Math.hypot(P.x-K21.cx,P.z-K21.cz);if(d<1.3){CG77.in+=dt;if(CG77.in>2.5){CG77.in=0;P.x=23.5;P.z=24.6;if(P.rig)P.rig.root.position.y=0;msg(T76('cage'));}}else CG77.in=0;}catch(e){}});
/* ---------- 4) sürüklenebilir savaş tuşları ---------- */
const BT77={ids:['s0','s1','s2','s3','s4','sR','sT','mpot','mpot2','bInv'],on:false,drag:null};
function btApply77(){const M=SET.btn77||{};for(const id of BT77.ids){const e=document.getElementById(id);if(!e)continue;const v=M[id];e.style.translate=v?`${v[0]}px ${v[1]}px`:'';}}
const BTSEL77=BT77.ids.map(i=>'#'+i).join(',');
function btRelease77(d){
 try{if(d.el.hasPointerCapture?.(d.pid))d.el.releasePointerCapture(d.pid);}catch(e){}
}
function btCancel77(){
 const d=BT77.drag;if(!d)return false;
 BT77.drag=null;btRelease77(d);btApply77();return true;
}
function btEdit77(on){if(!on)btCancel77();BT77.on=on;document.body.classList.toggle('drag77',on);let bar=document.getElementById('bt77');
 if(on){try{closePanel();}catch(e){}if(!bar){bar=document.createElement('div');bar.id='bt77';bar.innerHTML=`<small>${T76('btnd')}</small><button class="btn sm" data-bt77="reset">${T76('reset')}</button><button class="btn sm pri" data-bt77="done">${T76('done')}</button>`;document.body.appendChild(bar);}bar.style.display='';}
 else if(bar)bar.style.display='none';}
document.addEventListener('click',e=>{const b=e.target.closest?.('[data-bt77]');if(!b)return;e.stopPropagation();const k=b.dataset.bt77;
 if(k==='edit')btEdit77(true);else if(k==='done'){btEdit77(false);try{saveSet();}catch(x){}}else if(k==='reset'){btCancel77();SET.btn77={};btApply77();try{saveSet();}catch(x){}}},true);
document.addEventListener('pointerdown',e=>{
 if(!BT77.on)return;const t=e.target.closest?.(BTSEL77);if(!t)return;
 e.preventDefault();e.stopPropagation();
 if(BT77.drag||e.button!==0)return;
 const m=mode430(), preset=m==='m'&&t.classList.contains('btnMove607');
 const v=(SET.btn77||{})[t.id]||(preset?[parseFloat(t.style.getPropertyValue('--x607'))||0,parseFloat(t.style.getPropertyValue('--y607'))||0]:[0,0]);
 BT77.drag={pid:e.pointerId,mode:m,id:t.id,x:e.clientX,y:e.clientY,v0:v.slice(),el:t,scale:preset?BTN606.parentScale():1};
 try{t.setPointerCapture(e.pointerId);}catch(e){}
},true);
document.addEventListener('pointermove',e=>{
 const D=BT77.drag;if(!D||e.pointerId!==D.pid)return;
 e.preventDefault();
 if(D.mode!==mode430()||!D.el.isConnected){btCancel77();return;}
 const nx=Math.round(D.v0[0]+(e.clientX-D.x)/D.scale),ny=Math.round(D.v0[1]+(e.clientY-D.y)/D.scale);
 if(D.cur?.[0]===nx&&D.cur[1]===ny)return;
 D.el.classList.remove('btnMove607');
 D.el.style.translate=`${nx}px ${ny}px`;D.cur=[nx,ny];
},true);
document.addEventListener('pointerup',e=>{
 const D=BT77.drag;if(!D||e.pointerId!==D.pid)return;
 if(D.mode!==mode430()||!D.el.isConnected){btCancel77();return;}
 BT77.drag=null;btRelease77(D);
 if(D.cur){SET.btn77=SET.btn77||{};SET.btn77[D.id]=D.cur;btApply77();saveSet();}
 e.stopPropagation();
},true);
const btLost77=e=>{if(BT77.drag?.pid===e.pointerId)btCancel77();};
document.addEventListener('pointercancel',btLost77,true);
document.addEventListener('lostpointercapture',btLost77,true);
addEventListener('blur',btCancel77);
addEventListener('pagehide',btCancel77);
addEventListener('resize',btCancel77);
document.addEventListener('visibilitychange',()=>{if(document.hidden)btCancel77();});
document.addEventListener('click',e=>{if(BT77.on&&e.target.closest?.(BTSEL77)){e.preventDefault();e.stopPropagation();}},true);
setTimeout(btApply77,1500);{const _sz=switchZone;switchZone=function(){const r=_sz.apply(this,arguments);setTimeout(btApply77,300);return r;};}
{const _sh=setHTML;setHTML=function(){return _sh.apply(this,arguments)+`<div class="clw"><div class="row">${T76('edit')} <button class="btn sm pri" data-bt77="edit">${T76('edit')}</button><button class="btn sm" data-bt77="reset">${T76('reset')}</button></div><small>${T76('btnd')}</small></div>`;};}
/* ---------- 5) giriş seçimi ---------- */
function exAsk77(go){const o=document.createElement('div');o.id='ex77';o.innerHTML=`<div class="in"><h3>${T76('exq')}</h3>${[1,2,3].map(i=>`<button type="button" data-ex77="${i}"><b>${T76('ex'+i)}</b><small>${T76('ex'+i+'d')}</small></button>`).join('')}</div>`;
 document.body.appendChild(o);o.addEventListener('click',e=>{const b=e.target.closest('[data-ex77]');if(!b)return;const v=+b.dataset.ex77;try{localStorage.setItem('km_exp77',String(v));if(v>=2)localStorage.setItem('km_s1_seen','1');}catch(x){}try{sfx('ui_ok');}catch(x){}o.remove();go(v);});}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#bNew');if(!b||typeof SHIP176!=='undefined')return;let seen=null;try{seen=localStorage.getItem('km_exp77')||localStorage.getItem('km_s1_seen');}catch(x){seen='1';}
 if(seen||EX77.pass)return;e.preventDefault();e.stopImmediatePropagation();exAsk77(()=>{EX77.pass=1;b.click();});},true);
const EX77={pass:0};
/* deneyimli ve eski oyuncuya prolog kendiliğinden atlanır */
XTICK.push(()=>{if(EX77.pro)return;try{if(typeof PRO10!=='undefined'&&PRO10.on){EX77.pro=1;const v=+(localStorage.getItem('km_exp77')||0);if(v===3)setTimeout(()=>{try{proEnd10(true);}catch(e){}},600);}}catch(e){}});
/* ---------- 6) basılı tutarak atla ---------- */
const HS77={t0:0,id:0,el:null};
document.addEventListener('pointerdown',e=>{const b=e.target.closest&&e.target.closest('#pro10');if(!b)return;e.preventDefault();HS77.el=b;b.classList.add('hold77');HS77.t0=performance.now();
 clearTimeout(HS77.id);HS77.id=setTimeout(()=>{b.classList.remove('hold77');try{proEnd10(true);}catch(x){}},800);},true);
const hsEnd77=()=>{if(!HS77.el)return;clearTimeout(HS77.id);HS77.el.classList.remove('hold77');HS77.el=null;};
document.addEventListener('pointerup',hsEnd77,true);document.addEventListener('pointercancel',hsEnd77,true);
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('#pro10')){e.preventDefault();e.stopImmediatePropagation();}},true);
setInterval(()=>{const b=document.getElementById('pro10');if(b&&!b.dataset.h77){b.dataset.h77=1;b.textContent=T76('hold');}},1000);
/* ---------- 7) kodeks düzeni ---------- */
try{if(typeof CG25!=='undefined'){const bi=CG25.findIndex(g=>g[0]==='best');if(bi>=0)CG25[bi][2]=['b'];const ki=CG25.findIndex(g=>g[0]==='kol');if(ki>=0)CG25.splice(ki,1);}}catch(e){}
{const _rp=renderPanel;renderPanel=function(){
 if(PANEL==='x'&&typeof XK!=='undefined'&&XK==='codex'&&(PTAB==='b'||PTAB==='be12')){PTAB='be12';let h2='';try{_rp.apply(this,arguments);const B=$('#pBody');h2=B?B.innerHTML:'';}catch(e){}PTAB='b';const r=_rp.apply(this,arguments);
  try{const B=$('#pBody');if(B&&h2)B.insertAdjacentHTML('beforeend','<div class="be77">'+h2+'</div>');document.querySelectorAll('#pTabs [data-tab="be12"]').forEach(x=>x.classList.add('hide'));}catch(e){}return r;}
 const r=_rp.apply(this,arguments);
 try{if(PANEL==='x'&&XK==='codex'){document.querySelectorAll('#pTabs [data-tab="be12"],#pTabs [data-tab="run7"]').forEach(x=>x.classList.add('hide'));}
  if(PANEL==='pas'){const T=$('#pTabs');if(T&&!T.querySelector('[data-k77]')){const b=document.createElement('button');b.className='tab';b.type='button';b.dataset.k77='1';b.textContent=T76('coll');
   b.onclick=()=>{try{sfx('ui_tab');}catch(e){}PANEL='x';XK='codex';PTAB='run7';SEL=null;renderPanel();};T.appendChild(b);}}}catch(e){}return r;};}
/* ---------- 8) her düğmede ses ---------- */
const SND77={t:0};
document.addEventListener('pointerdown',e=>{const b=e.target.closest&&e.target.closest('button,.btn,.tab,[data-tab],[role=button]');if(!b||b.disabled)return;const n=performance.now();if(n-SND77.t<70)return;SND77.t=n;try{sfx('ui_tick');}catch(x){}},true);
