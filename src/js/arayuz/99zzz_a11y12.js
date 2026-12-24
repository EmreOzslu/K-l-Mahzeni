/* ================= Alfa 1.2 · Erişilebilirlik, tuş atama, dokunmatik ergonomi, bölüm kontrol noktası, kayıt şeması göçü, destekçi düşman rolü ================= */
/* ---- ayarlar ---- */
const A12={fs:[.9,1,1.15,1.3],tb:[.85,1,1.15,1.3]};
// Keep valid presets (including 590's 125% touch size); reject broken legacy storage.
function a11yScale12(a,v){const n=typeof v==='number'||typeof v==='string'&&v.trim()?Number(v):NaN;return Number.isFinite(n)&&n>=a[0]&&n<=a[a.length-1]?n:1;}
function a11yNext12(a,v){const n=a11yScale12(a,v);return a.find(x=>x>n)||a[0];}
if(SET.fs12!=null)SET.fs12=a11yScale12(A12.fs,SET.fs12);
if(SET.tb12!=null)SET.tb12=a11yScale12(A12.tb,SET.tb12);
if(SET.nf12!=null)SET.nf12=SET.nf12===true||SET.nf12===1||SET.nf12==='true'||SET.nf12==='1';
function a11yApply12(){const b=document.body;if(!b)return;const fs=a11yScale12(A12.fs,SET.fs12),tb=a11yScale12(A12.tb,SET.tb12);b.style.setProperty('--fs12',fs);b.style.setProperty('--tb12',tb);
 b.classList.toggle('fs12',fs!==1);b.classList.toggle('tb12',tb!==1);b.classList.toggle('cb12',!!(SET.cb12||(typeof P!=='undefined'&&P&&P.opt&&P.opt.cb)));b.classList.toggle('nf12',!!SET.nf12);}
(function(){const st=document.createElement('style');st.textContent=`
body.fs12 #panel,body.fs12 #rcO>div,body.fs12 #msgs,body.fs12 #banner,body.fs12 #deadO>div,body.fs12 .lbl,body.fs12 #tsk,body.fs12 #ntm10,body.fs12 #ntc10{zoom:var(--fs12)}
body.tb12.mob #slots,body.tb12.mob #hR{transform:scale(var(--tb12));transform-origin:100% 100%}
body.tb12.mob #hL{transform:scale(var(--tb12));transform-origin:0 100%}
/* renk körlüğü (Okabe–Ito): nadirlikler ton + parlaklıkla ayrışır; kırmızı/yeşil çifti yok */
body.cb12{--r0:#e8e8e8;--r1:#56b4e9;--r2:#f0e442;--r3:#e69f00;--r4:#cc79a7;--r5:#00d0b0}
body.cb12 .r1::before{content:'◆ '}body.cb12 .r2::before{content:'▲ '}body.cb12 .r3::before{content:'★ '}body.cb12 .r4::before{content:'✦ '}body.cb12 .r5::before{content:'❖ '}
body.cb12 .ic5 .r1::before,body.cb12 .ic5 .r2::before,body.cb12 .ic5 .r3::before,body.cb12 .ic5 .r4::before,body.cb12 .ic5 .r5::before{content:none}
body.nf12 #critfx,body.nf12 #lvlfx,body.nf12 #mythfx,body.nf12 #cmbfx{display:none!important}`;document.head.appendChild(st);})();
{const _cf=critFlash;critFlash=function(){if(SET.nf12)return;return _cf.apply(this,arguments);};}
{const _ff=flashFx;flashFx=function(x,y,z,col,r,life){if(SET.nf12)r=(r||1)*.45;return _ff.call(this,x,y,z,col,r,life);};}
setTimeout(a11yApply12,0);
/* eski "Renk körlüğü filtresi" (P.opt.cb) tek ayar: açılınca nadirlik paleti + şekil önekleri de gelir */
{const _oa=optApply;optApply=function(){const r=_oa.apply(this,arguments);try{a11yApply12();}catch(e){}return r;};}
/* ---- tuş atama: kullanıcının tuşu, oyunun varsayılan koduna çevrilir (yakalama aşamasında); yeniden atanan varsayılan tuş susar ---- */
const KB12=[['Yukarı','KeyW'],['Sol','KeyA'],['Aşağı','KeyS'],['Sağ','KeyD'],['Temel saldırı','Space'],['Beceri 1','Digit1'],['Beceri 2','Digit2'],['Beceri 3','Digit3'],['Beceri 4','Digit4'],
 ['Takla','ShiftLeft'],['Can iksiri','KeyQ'],['Mana iksiri','KeyE'],['Etkileşim','KeyF'],['Kasaba portalı','KeyT'],['Akıllı kuşan','KeyG'],['Öfke','KeyR'],['Binek','KeyH'],['Toplanma işareti','KeyV'],
 ['Hepsini topla','KeyZ'],['Çöpü sat','KeyJ'],['Çanta','KeyI'],['Beceriler','KeyK'],['Pasifler','KeyP']];
function kbMap12(){const m=SET.kb12||{};const fwd={},dead=new Set();for(const[,d]of KB12){const u=m[d];if(u&&u!==d){fwd[u]=d;dead.add(d);}}for(const u in fwd)dead.delete(u);return{fwd,dead};}
let KBM12=kbMap12(),KBCAP12=null;
function kbCaptureLive12(){
 if(!KBCAP12)return false;const o=$('#rcO');
 if(!o||o.classList.contains('hide')||!o.querySelector('button.pri[data-kb12]')){KBCAP12=null;return false;}
 return true;
}
function kbRefresh12(){KBM12=kbMap12();if(P?.load&&MODE==='play')try{refreshSkillBtns();}catch(_){}}
function kbRe12(e,type){if(e.__kb12||kbCaptureLive12())return;const t=e.target;if(t&&/INPUT|TEXTAREA/.test(t.tagName||''))return;const to=KBM12.fwd[e.code];
 // Native browser/editor shortcuts must not become movement/casts. For a
 // keyup, still release an already-active remapped key even with a modifier.
 if(type==='keydown'&&(e.ctrlKey||e.metaKey||e.altKey||e.isComposing)&&(to||KBM12.dead.has(e.code))){e.stopImmediatePropagation();return;}
 if(to){e.stopImmediatePropagation();e.preventDefault();const n=new KeyboardEvent(type,{code:to,key:e.key,repeat:e.repeat,shiftKey:e.shiftKey,bubbles:true,cancelable:true});n.__kb12=1;window.dispatchEvent(n);return;}
 if(KBM12.dead.has(e.code)){e.stopImmediatePropagation();}}
addEventListener('keydown',e=>kbRe12(e,'keydown'),true);addEventListener('keyup',e=>kbRe12(e,'keyup'),true);
addEventListener('keydown',e=>{if(!kbCaptureLive12())return;e.stopImmediatePropagation();
 if(e.ctrlKey||e.metaKey||e.altKey||e.isComposing||/^(Control|Alt|Meta)/.test(e.code))return;
 e.preventDefault();if(e.repeat)return;
 if(e.code!=='Escape'){SET.kb12=SET.kb12||{};for(const d in SET.kb12)if(SET.kb12[d]===e.code)delete SET.kb12[d];SET.kb12[KBCAP12]=e.code;saveSet();kbRefresh12();}KBCAP12=null;kbOpen12();},true);
const kn12=c=>String(c||'').replace(/^Key/,'').replace(/^Digit/,'').replace('ShiftLeft','Shift').replace('Space','Boşluk');
function kbOpen12(){const m=SET.kb12||{};modal(`<div class="rcw" style="max-width:560px;width:94vw;max-height:84vh;overflow:auto;text-align:left"><small>AYARLAR</small><h3>Tuş atamaları</h3>
 <div style="display:grid;grid-template-columns:1fr auto;gap:4px 10px;font-size:13px">${KB12.map(([n,d])=>`<span>${n}</span><button class="btn sm${KBCAP12===d?' pri':''}" data-kb12="${d}">${KBCAP12===d?'Bir tuşa bas… (Esc vazgeç)':kn12(m[d]||d)}</button>`).join('')}</div>
 <div class="row" style="gap:8px;margin-top:10px"><button class="btn sm" data-kb12r>Varsayılana dön</button><button class="btn sm" data-kb12x>Kapat</button></div><small style="opacity:.7">Yön okları ve kumanda her zaman çalışır.</small></div>`,o=>{
 o.querySelectorAll('[data-kb12]').forEach(b=>b.onclick=()=>{KBCAP12=b.dataset.kb12;kbOpen12();});o.querySelector('[data-kb12r]').onclick=()=>{KBCAP12=null;SET.kb12={};saveSet();kbRefresh12();kbOpen12();};o.querySelector('[data-kb12x]').onclick=()=>{KBCAP12=null;modalClose();};});}
/* ---- ayarlar paneli satırları ---- */
{const _sh=setHTML;setHTML=function(){const pct=(a,v)=>Math.round(a11yScale12(a,v)*100)+'%';
 return _sh.apply(this,arguments)+`<div class="clw"><div class="sub">Erişilebilirlik</div>
 <div class="row">Yazı boyutu <button class="btn sm" data-a1="fs">${pct(A12.fs,SET.fs12)}</button></div>
 <div class="row">Dokunmatik düğme boyutu <button class="btn sm" data-a1="tb">${pct(A12.tb,SET.tb12)}</button></div>
 <div class="row">Parlama/flaş azalt <button class="btn sm" data-a1="nf">${SET.nf12?'Açık':'Kapalı'}</button></div>
 <div class="row">Tuş atamaları <button class="btn sm" data-a1="kb">Düzenle</button></div></div>`;};}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-a1]');if(!b)return;const k=b.dataset.a1;
 if(k==='fs'){SET.fs12=a11yNext12(A12.fs,SET.fs12);b.textContent=Math.round(SET.fs12*100)+'%';}else if(k==='tb'){SET.tb12=a11yNext12(A12.tb,SET.tb12);b.textContent=Math.round(SET.tb12*100)+'%';}
 else if(k==='cb'){SET.cb12=!SET.cb12;b.textContent=SET.cb12?'Açık':'Kapalı';}else if(k==='nf'){SET.nf12=!SET.nf12;b.textContent=SET.nf12?'Açık':'Kapalı';}else if(k==='kb'){kbOpen12();return;}saveSet();a11yApply12();});
/* ---- devasa katlarda bölüm kontrol noktası: geçilen son bölüm geçidinde, aynı katta diril (cezası: altının %3'ü) ---- */
XTICK.push(()=>{if(!Z||!Z.gates9||!Z.gates9.length||P.dead)return;for(const g of Z.gates9){if(Math.hypot(P.x-(g.x+.5),P.z-(g.y+.5))<2.6&&Z.cp12!==g){Z.cp12=g;try{ntfMid10('⚑ Bölüm kontrol noktası','#ffd080');}catch(e){}}}});

setInterval(()=>{try{const o=$('#deadO');if(!o||o.classList.contains('hide'))return;const row=o.querySelector('.row');if(!row||row.querySelector('#bCp12'))return;if(!(Z&&Z.cp12&&Z===DZ))return;
 const b=document.createElement('button');b.className='btn';b.id='bCp12';b.textContent='Bölüm başında diril';b.onclick=()=>{const g=Z.cp12;P.gold=Math.floor(P.gold*.97);P.dead=false;P.rig.root.visible=true;calcStats();P.hp=ST.maxHp;P.mp=ST.rage?0:ST.maxMp;P.es=ST.maxEs;
  P.ail={chill:0,frozen:0,ign:0,ignD:0,shock:0};o.classList.add('hide');const fp=freeSpot(Z,g.x+.5,g.y+.5);P.x=fp.x;P.z=fp.z;P.ifr=2;updateCamera(0,true);banner('Bölüm başı','Kontrol noktasından devam · altının %3\'ü');};row.insertBefore(b,row.firstChild);}catch(e){}},300);
/* ---- kayıt şeması göçü: her kayıt sürüm numarası taşır; eski kayıtlar sırayla yükseltilir ---- */
const SAVEV12=4;PERSIST.push('sv12');
const MIG12=[
 p=>{p.mats=p.mats||{};for(const k of['demir','ruh','kor','sir','keh','odun','tas'])if(typeof p.mats[k]!=='number'||!isFinite(p.mats[k]))p.mats[k]=Math.max(0,+p.mats[k]||0);},
 p=>{if(p.base11){const b=p.base11;b.st=Array.isArray(b.st)?b.st.filter(Boolean):[];b.t=clamp(b.t|0,0,3);for(const k of['srv','gd','wk'])b[k]=clamp(b[k]|0,0,6);b.ms=b.ms||{};}},
 p=>{if(typeof p.gold!=='number'||!isFinite(p.gold)||p.gold<0)p.gold=0;p.inv=(p.inv||[]).filter(Boolean);p.stash=(p.stash||[]).filter(Boolean);if(p.wk12&&typeof p.wk12!=='object')p.wk12={};},
 p=>{if(!p.kills12||typeof p.kills12!=='object'||Array.isArray(p.kills12))p.kills12={};}];
function migrate12(p){if(!p||typeof p!=='object')return p;let v=p.sv12|0;for(;v<SAVEV12;v++){try{MIG12[v](p);}catch(e){console.warn('göç',v,e);}}p.sv12=SAVEV12;return p;}
{const _sg=startGame;startGame=function(p,fresh){try{migrate12(p);}catch(e){}return _sg.apply(this,arguments);};}
/* ---- destekçi rol: 20. kattan itibaren menzilli/çağırıcıların bir kısmı "Kül Şifacısı": 5 sn'de bir yakındaki dostlarını %10 iyileştirir ---- */
{const _se=spawnEnemy;spawnEnemy=function(z,t,x,y,rar,o){const e=_se.apply(this,arguments);try{if(e&&!e.boss&&z&&z.kind==='dungeon'&&(z.floor||0)>=20&&e.d&&(e.d.ai==='ranged'||e.d.ai==='summoner')&&hash2(Math.floor(x*7),Math.floor(y*7),(z.floor|0)+((z.seed|0)&4095))<.25){e.sup12=1;e.name='Şifacı '+(e.name||e.d.n||'');}}catch(x){}return e;};}
XTICK.push(dt=>{if(!Z||!Z.enemies||(NET.on&&!NET.host))return;for(const e of Z.enemies){if(!e.sup12||e.dead||!e.aggro)continue;e.sc12=(e.sc12||0)-dt;if(e.sc12>0)continue;e.sc12=5;let n=0;
 for(const a of Z.enemies){if(a===e||a.dead||a.hp>=a.max)continue;if(Math.hypot(a.x-e.x,a.z-e.z)<6){a.hp=Math.min(a.max,a.hp+a.max*.1*DAY1081.sifa(a));n++;}}if(n){try{ringFx(e.x,e.z,0x7fff9a,.3,6,.6,.06,.7);}catch(x){}}}});
