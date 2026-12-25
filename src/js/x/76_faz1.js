/* ===== x76 · FAZ 1 · Sanat dili ve temizlik =====
   1) Font önayarları (Kadim Yazıt varsayılan · Karanlık Parşömen · Kale Kronikleri · Saf Okunurluk), kalıcı (SET.font76)
   2) Dev patlama yazıları (Katliam/Parçalandı/K.O./Kusursuz…) gösterilmez, yan etkileri (puan, ses) korunur; şok halkaları ve parlamalar küçük
   3) Neon renkler kül/pirinç paletine çekilir (etkileşim nesneleri, mabetler); rastgele fıçı yığınları seyreltilir; Gizli İn kaldırıldı
   4) Etkileşimli nesne / NPC: yakındaki en fazla 2 nesneye nefes alan altın-bakır dış hat (rgb 200,150,90); tek paylaşılan malzeme, kare başına yalnız 1 uniform yazımı
   5) Günlük mühür: hesap+karakter bazlı yerel kilit, ödül anında kaydedilir (yeniden tetiklenmez)
   6) Ekonomi: zor → nefes → zor ritmi (her 5. kat "nefes" katı: +%20 TP, az kesinti); diğer katlarda %20 daha az TP, sıradan düşmandan eşya düşüşü seyrek
   Merkezi sözlük: T76(k) → LANG12'ye göre EN/TR. */
const T76D={
 font:['Yazı stili','Type style'],kadim:['Kadim Yazıt','Ancient Inscription'],parsomen:['Karanlık Parşömen','Dark Parchment'],kronik:['Kale Kronikleri','Keep Chronicles'],saf:['Saf Okunurluk','Pure Legibility'],
 fontd:['Cinzel sabit; ön ayarlar yalnızca boyu, ağırlığı ve aralığı değiştirir.','Cinzel stays the same; presets change size, weight and spacing only.'],
 relief:['Nefes katı','Breather floor'],reliefd:['Bu katta daha çok deneyim ve ganimet.','More experience and loot on this floor.']};
function T76(k){const r=T76D[k];if(!r)return k;return (typeof LANG12!=='undefined'&&LANG12==='en')?r[1]:r[0];}
/* ---------- 1) font önayarları ---------- */
const FONT76={kadim:1,parsomen:1,kronik:1,saf:1};
function fontApply76(){try{const k=FONT76[SET.font76]?SET.font76:'kadim';const c=document.body.classList;for(const f in FONT76)c.toggle('f76-'+f,f===k);}catch(e){}}
if(document.body)fontApply76();else addEventListener('DOMContentLoaded',fontApply76);
{const _sh=setHTML;setHTML=function(){const k=FONT76[SET.font76]?SET.font76:'kadim';
 return _sh.apply(this,arguments)+`<div class="clw f76row"><div class="row">${T76('font')} ${Object.keys(FONT76).map(f=>`<button class="btn sm${f===k?' pri':''}" data-font76="${f}">${T76(f)}</button>`).join('')}</div><small>${T76('fontd')}</small></div>`;};}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-font76]');if(!b)return;SET.font76=b.dataset.font76;try{saveSet();}catch(x){}fontApply76();
 try{b.parentNode.querySelectorAll('[data-font76]').forEach(x=>x.classList.toggle('pri',x===b));sfx('ui_tab');}catch(x){}});
/* ---------- 2) dev yazılar ve büyük halkalar ---------- */
const HYPE76=/KATL[İI]AM|KIYIM|KAN GÖLÜ|MEZBAHA|KIYAME|PARÇALANDI|YOK ED[İI]LD[İI]|K\.O\.|MÜKEMMEL|KUSURSUZ|YIKILDI|ÇILGIN|EFSANE SER[İI]/i;
{const _bm=bigMsg;bigMsg=function(t){const r=_bm.apply(this,arguments);try{if(HYPE76.test(String(t))){const el=$('#cmbfx');if(el)el.classList.remove('on');}}catch(e){}return r;};}
{const _dn=dmgNum;dmgNum=function(x,z,v){if(typeof v==='string'&&HYPE76.test(v))return;return _dn.apply(this,arguments);};}
{const _rf=ringFx;ringFx=function(x,z,col,r0,r1,life,y,op){if(r1>2.6)r1=2.6+(r1-2.6)*.35;if(r0>2)r0=2+(r0-2)*.35;return _rf.call(this,x,z,tone76(col),r0,r1,life,y,op==null?.6:op*.75);};}
{const _ff=flashFx;flashFx=function(x,y,z,col,r,life){if(r>1.8)r=1.8+(r-1.8)*.3;return _ff.call(this,x,y,z,tone76(col),r,life);};}
/* ---------- 3) palet: neon → kül/pirinç (turkuaz yalnız ruh/mühür tonlarında kalır) ---------- */
function tone76(c){if(typeof c!=='number')return c;let r=(c>>16&255)/255,g=(c>>8&255)/255,b=(c&255)/255;const mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2;let s=mx===mn?0:(l>.5?(mx-mn)/(2-mx-mn):(mx-mn)/(mx+mn));
 if(s<.5&&l<.78)return c;let h=0;if(mx!==mn){const d=mx-mn;h=mx===r?((g-b)/d+(g<b?6:0)):mx===g?((b-r)/d+2):((r-g)/d+4);h/=6;}
 const teal=h>.42&&h<.58;/* mor/pembe → bakır, yeşil → pirinç */if(h>.72&&h<.97)h=.06;else if(h>.2&&h<=.42)h=.11;
 s=Math.min(s,teal?.45:.55);const L=Math.min(l,.6);const q=L<.5?L*(1+s):L+s-L*s,p=2*L-q;const f=t=>{t=(t+1)%1;return t<1/6?p+(q-p)*6*t:t<.5?q:t<2/3?p+(q-p)*(2/3-t)*6:p;};
 return (Math.round(f(h+1/3)*255)<<16)|(Math.round(f(h)*255)<<8)|Math.round(f(h-1/3)*255);}
{const _in=inter;inter=function(z,x,y,kind,label,col){const a=Array.prototype.slice.call(arguments);a[5]=tone76(col);return _in.apply(this,a);};}
{const _sm=shrineMesh;shrineMesh=function(sh){try{if(sh&&typeof sh.c==='number')sh=Object.assign({},sh,{c:tone76(sh.c)});}catch(e){}return _sm.call(this,sh);};}
/* rastgele fıçı yığını: kat başına en çok 3 fıçı, fazlası sandık/çömlek/kemik */
{const _pm=propMesh;propMesh=function(kind,z){if(kind==='barrel'&&z&&z.kind==='dungeon'){z.brl76=(z.brl76||0)+1;if(z.brl76>3){const a=Array.prototype.slice.call(arguments);a[0]=['crate','urn','bones'][z.brl76%3];return _pm.apply(this,a);}}return _pm.apply(this,arguments);};}
/* Gizli İn kaldırıldı */
if(typeof lairPlace15==='function'){const _lp=lairPlace15;lairPlace15=function(){return;};}
/* ---------- 4) nefes alan altın-bakır dış hat ---------- */
const GL76={mat:null,list:[],t:0,on:[]};
function glMat76(){if(GL76.mat)return GL76.mat;GL76.mat=new THREE.ShaderMaterial({uniforms:{op:{value:.5},col:{value:new THREE.Color(200/255,150/255,90/255)}},
 vertexShader:'void main(){vec4 mv=modelViewMatrix*vec4(position,1.);vec3 n=normalize(normalMatrix*normal);mv.xyz+=n*(.028+.012*(-mv.z)*.02);gl_Position=projectionMatrix*mv;}',
 fragmentShader:'uniform float op;uniform vec3 col;void main(){gl_FragColor=vec4(col,op);}',side:THREE.BackSide,transparent:true,depthWrite:false});return GL76.mat;}
function glObj76(it,z){if(it._g76!==undefined)return it._g76;let o=it.g||null;
 if(!o&&it.kind==='npc'&&z.anim){for(const a of z.anim){if(a.t==='npc'&&a.r&&a.r.root){const p=a.r.root.position;if(Math.abs(p.x-it.x)<.2&&Math.abs(p.z-it.z)<.2){o=a.r.root;break;}}}}
 if(!o){it._g76=null;return null;}const H=[],ms=[];o.traverse(m=>{if(m.isMesh&&!m.isSkinnedMesh&&!m.userData.h76&&m.geometry&&m.geometry.attributes.normal&&m.visible)ms.push(m);});
 for(const m of ms.slice(0,48)){const h=new THREE.Mesh(m.geometry,glMat76());h.userData.h76=1;h.renderOrder=-1;h.frustumCulled=m.frustumCulled;h.visible=false;m.add(h);H.push(h);}
 it._g76=H;return H;}
function glSet76(H,v){for(const h of H)h.visible=v;}
XTICK.push(()=>{if(!P||!Z||MODE!=='play')return;const now=performance.now();
 if(GL76.mat)GL76.mat.uniforms.op.value=1.2*(.22+.2*(.5+.5*Math.sin(now*.0028)));
 if(now<GL76.t)return;GL76.t=now+250;const L=Z.inter||[];const near=[];
 for(const it of L){if(!it||it.used||it.hidden)continue;const d=(it.x-P.x)*(it.x-P.x)+(it.z-P.z)*(it.z-P.z);if(d<36)near.push([d,it]);}
 near.sort((a,b)=>a[0]-b[0]);const want=near.slice(0,2).map(n=>n[1]);
 for(const it of GL76.on)if(want.indexOf(it)<0&&it._g76)glSet76(it._g76,false);
 const on=[];for(const it of want){const H=glObj76(it,Z);if(H){glSet76(H,true);on.push(it);}}GL76.on=on;});
{const _sz=switchZone;switchZone=function(){for(const it of GL76.on)if(it._g76)glSet76(it._g76,false);GL76.on=[];return _sz.apply(this,arguments);};}
/* ---------- 5) günlük mühür kilidi ---------- */
const DLY76={k:()=>'km_dly76_'+((P&&P.name)||'')+'_'+((P&&P.cls)||''),done:0};
XTICK.push(()=>{if(!P||MODE!=='play'||typeof dayKey!=='function')return;const today=dayKey();
 if(!DLY76.done){DLY76.done=1;try{if(localStorage.getItem(DLY76.k())===today){P.daily=P.daily||{last:'',st:0};if(P.daily.last!==today)P.daily.last=today;}}catch(e){}}
 if(P.daily&&P.daily.last===today&&DLY76.saved!==today){DLY76.saved=today;try{if(localStorage.getItem(DLY76.k())!==today){localStorage.setItem(DLY76.k(),today);save();}}catch(e){}}});
/* ---------- 6) ekonomi ritmi ---------- */
function pace76(){try{if(!Z||Z.kind!=='dungeon'||!Z.floor)return 1;return Z.floor%5===0?1.2:.95;/* denge-15 · 13: önce .8 (ortalama ×0,88) */}catch(e){return 1;}}
{const _gx=gainXp;gainXp=function(n){if(typeof n==='number'&&n>0)n=Math.max(1,Math.round(n*pace76()));return _gx.call(this,n);};}
const DROP76={on:0,boss:0,rar:0};
{const _dl=dropLoot;dropLoot=function(x,z,rar,boss){DROP76.on=1;DROP76.boss=!!boss;DROP76.rar=rar||0;try{return _dl.apply(this,arguments);}finally{DROP76.on=0;}};}
{const _di=dropItem;dropItem=function(it){if(DROP76.on&&!DROP76.boss&&DROP76.rar<2&&it&&(it.rar||0)<3){const skip=pace76()>1?.1:.4;if(chance(skip))return;}return _di.apply(this,arguments);};}
{const _sz=switchZone;switchZone=function(z){const r=_sz.apply(this,arguments);try{if(z&&z.kind==='dungeon'&&z.floor&&z.floor%5===0)setTimeout(()=>{try{msg(`<b style="color:#d4ba8a">${T76('relief')}</b> · ${T76('reliefd')}`);}catch(e){}},2200);}catch(e){}return r;};}
/* ---------- 7) kat listesi gizli: yalnız ulaşılan kontrol noktaları; sonrası "?"; hedef 37. Singvar ---------- */
Object.assign(T76D,{deep:['Kuyunun dibinde biri bekliyor: <b>37 Singvar</b>. Kat sayıları indikçe açılır.','Someone waits at the bottom of the well: <b>the 37th Singvar</b>. Floors reveal themselves as you descend.'],
 sealed:['Mühürlü','Sealed']});
{const _rp=renderPanel;renderPanel=function(){const r=_rp.apply(this,arguments);try{if(PANEL==='npc'&&NPCK==='wp'&&(!PTAB||PTAB==='g')){const B=$('#pBody');if(B){
 B.querySelectorAll('.wpl').forEach(l=>{let first=true;l.querySelectorAll('.wpn.lk').forEach(b=>{if(first){first=false;const s=b.querySelector('span');if(s)s.textContent='?';}else b.style.display='none';});});
 B.querySelectorAll('.wpa.lk').forEach(a=>{const h=a.querySelector('.wph b');if(h)h.textContent='· · ·';const sm=a.querySelector('.wph small');if(sm)sm.textContent=T76('sealed');const l=a.querySelector('.wpl');if(l)l.style.display='none';});
 if((P.maxFloor||0)<37&&!B.querySelector('.deep76')){const d=document.createElement('div');d.className='sub deep76';d.innerHTML=T76('deep');B.insertBefore(d,B.firstChild.nextSibling);}}}}catch(e){}return r;};}
