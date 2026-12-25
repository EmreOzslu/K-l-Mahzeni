/* ===== x80 · FAZ 5 · Kefaret Kuyusu, 37. Singvar, Kül İvmesi, Kül Kasası, paylaşım kartı =====
   1) 35. kattan sonra kuyu "Eski Kuyu" değil "Kefaret Kuyusu" diye anılır (kale etiketi + iniş afişi)
   2) 37. kat: 37. Singvar karşılaşması. %66 ve %33 canda kırılma/çöküş pencereleri (4 sn sersem, +%35 alınan hasar).
      Ölünce iki gri seçim: Yükü üstlen (+%12 verilen hasar, +%8 alınan hasar) · Zinciri kır (+%15 deneyim, kuyu mühürlenir). Kalıcı, unvan verir.
   3) İniş İvmesi: bir katı 150 sn içinde geçip inmek yığın verir (en çok 5; yığın başı +%4 hasar), kaleye dönünce söner
   4) Kuyu Kasası: her 5. katta seçim: altını kilitle (güvende) ya da %20'sini riske at (sonraki 5. kata ölmeden ulaşırsan 2 katı, ölürsen gider)
   5) Dinlenme ocağı: her katta bir kez, canın %30'unu doldurur
   6) Rekabet sekmesine paylaşım kartı (görsel: ad, sınıf, rütbe, DP, en derin kat)
   60 FPS: hepsi olay tabanlı; kare başına iş yok (patron pencereleri 4 Hz). */
Object.assign(T76D,{
 kef:['Kefaret Kuyusu','Well of Atonement'],old:['Eski Kuyu','Old Well'],
 sv:['37 Singvar','The 37th Singvar'],svd:['Kuyuya ilk inen. Seni bekliyordu.','The first to descend. He was waiting for you.'],
 brk:['Kırılma penceresi','Break window'],brkd:['Zırhı çatladı · şimdi vur','His armour cracked · strike now'],
 col:['Çöküş','Collapse'],cold:['Diz çöktü · son pencere','He kneels · last window'],
 choice:['Singvar düştü. Zincir hâlâ kuyuya bağlı.','Singvar has fallen. The chain is still bound to the well.'],
 c1:['Yükü üstlen','Take on the burden'],c1d:['Zinciri sen taşırsın: +%12 verilen hasar, +%8 alınan hasar. Kuyu açık kalır.','You carry the chain: +12% damage dealt, +8% damage taken. The well stays open.'],
 c2:['Zinciri kır','Break the chain'],c2d:['Kuyu mühürlenir: +%15 deneyim. Aşağıdakiler bir daha kimseyi beklemez.','The well is sealed: +15% experience. Nothing below waits for anyone again.'],
 iv:['İniş İvmesi','Descent Momentum'],ivd:['hızlı iniş · yığın','fast descent · stack'],
 vault:['Kuyu Kasası','Well Vault'],vq:['Altının ne olacak?','What of your gold?'],lock:['Kilitle','Lock it'],lockd:['Güvende kalır.','It stays safe.'],
 risk:['Riske at','Risk it'],riskd:['%20 kasaya; sonraki kontrol noktasına ölmeden inersen 2 katı.','20% into the vault; reach the next checkpoint alive for double.'],
 won:['Kasa açıldı','Vault opened'],lost:['Kasa kayboldu','Vault lost'],
 hearth:['Dinlenme Ocağı','Resting Hearth'],hearthd:['bir kez · can %30','once · 30% life'],
 share:['Paylaşım kartı','Share card']});
PERSIST.push('sv80','vlt80');
/* ---------- 1) Kefaret Kuyusu ---------- */
function kef80(){return ((P&&P.maxFloor)||0)>=35;}
{const _bn=banner;banner=function(t,s){try{if(kef80()&&/KÜL KUYUSU|ASH WELL/.test(String(t)))t=T76('kef').toUpperCase();}catch(e){}return _bn.apply(this,arguments);};}
{const _sz=switchZone;switchZone=function(z){const r=_sz.apply(this,arguments);try{if(z&&z.kind==='town'){for(const l of z.labels)if(l&&/Kuyu|Well/.test(l.t||'')&&!/Singvar/.test(l.t))l.t=kef80()?T76('kef'):(/Kül Kuyusu|Ash Well/.test(l.t)?l.t:T76('old'));}}catch(e){}return r;};}
/* ---------- 2) 37. Singvar ---------- */
const SV80={e:null,w:0,t:0};
function svDef80(){if(BOSS.singvar80)return'singvar80';const b=BOSS.king||BOSS[Object.keys(BOSS)[0]];BOSS.singvar80=Object.assign({},b,{n:T76('sv'),col:0x4e4a44,eye:0x4A9BA1,hp:Math.round((b.hp||2000)*1.4),crown:0});return'singvar80';}
{const _sz=switchZone;switchZone=function(z){const r=_sz.apply(this,arguments);try{if(z&&z.kind==='dungeon'&&z.floor===37&&!z.sv80&&!(NET&&NET.on&&!NET.host)){z.sv80=1;
 setTimeout(()=>{try{if(Z!==z)return;const k=svDef80();const p=(z.rooms&&z.rooms.length)?randIn(z,z.rooms[z.rooms.length-1]):{x:P.x+6,z:P.z};const e=spawnEnemy(z,k,p.x,p.z,3,{boss:true});
  if(e){SV80.e=e;SV80.w=0;banner(T76('sv'),T76('svd'));try{sfx('b_seal');}catch(x){}}}catch(x){console.warn('sv80',x);}},2600);}}catch(e){}return r;};}
XTICK.push(()=>{const e=SV80.e;if(!e)return;const n=performance.now();if(n<SV80.t)return;SV80.t=n+250;
 if(e.dead||Z.enemies.indexOf(e)<0){if(e.dead&&!(P.sv80&&P.sv80.c))svChoice80();SV80.e=null;return;}
 const k=e.hp/(e.max||e.hp);if(SV80.w===0&&k<.66){SV80.w=1;svWin80(e,T76('brk'),T76('brkd'));}else if(SV80.w===1&&k<.33){SV80.w=2;svWin80(e,T76('col'),T76('cold'));}
 if(e.vul80&&n>e.vul80)e.vul80=0;});
function svWin80(e,t,s){e.vul80=performance.now()+4000;try{if(e.ail)e.ail.stunned=Math.max(e.ail.stunned||0,3);}catch(x){}banner(t,s);try{sfx('shatter');shake(.3);}catch(x){}}
ON.add('preHit',(e,s,C)=>{if(e&&e.vul80)C.m*=1.35;if(P.sv80&&P.sv80.c===1)C.m*=1.12;if(IV80.n)C.m*=1+.04*IV80.n;},0,'faz5ph');
ON.add('hurt',d=>{if(P.sv80&&P.sv80.c===1&&d>0)return d*1.08;},0,'faz5hu');
{const _gx=gainXp;gainXp=function(n){if(P&&P.sv80&&P.sv80.c===2&&typeof n==='number'&&n>0)n=Math.round(n*1.15);return _gx.call(this,n);};}
function svChoice80(){if(document.getElementById('sv80c'))return;setTimeout(()=>{modal(`<div class="sv80" id="sv80c"><h3>${T76('choice')}</h3>
 <button type="button" data-sv80="1"><b>${T76('c1')}</b><small>${T76('c1d')}</small></button><button type="button" data-sv80="2"><b>${T76('c2')}</b><small>${T76('c2d')}</small></button></div>`,
 o=>{o.querySelectorAll('[data-sv80]').forEach(b=>b.onclick=()=>{P.sv80={c:+b.dataset.sv80,t:Date.now()};try{P.title5=P.sv80.c===1?T76('c1'):T76('c2');}catch(x){}try{save();sfx('ui_ok');}catch(x){}modalClose();
  banner(P.sv80.c===1?T76('c1'):T76('c2'),'');});});},1800);}
/* ---------- 3) Kül İvmesi ---------- */
const IV80={n:0,t0:0,f:0};
{const _sz=switchZone;switchZone=function(z){const prev=Z;const r=_sz.apply(this,arguments);try{const now=performance.now();
 if(z&&z.kind==='town'){if(IV80.n)msg(`${T76('iv')} · 0`);IV80.n=0;IV80.t0=0;}
 else if(z&&z.kind==='dungeon'&&prev&&prev.kind==='dungeon'&&z.floor===prev.floor+1){if(IV80.t0&&now-IV80.t0<150000){IV80.n=Math.min(5,IV80.n+1);msg(`<b style="color:#d4ba8a">${T76('iv')} ${IV80.n}/5</b> · ${T76('ivd')} +%${IV80.n*4}`);}else IV80.n=Math.max(0,IV80.n-1);}
 if(z&&z.kind==='dungeon')IV80.t0=now;}catch(e){}return r;};}
/* ---------- 4) Kül Kasası ---------- */
function vlt80(){P.vlt80=P.vlt80||{s:0,f:0};return P.vlt80;}
{const _sz=switchZone;switchZone=function(z){const e9=Z,r=_sz.apply(this,arguments);try{kasa996(e9,z);if(z&&z.kind==='dungeon'&&z.floor&&z.floor%5===0&&!(NET&&NET.on)){const V=vlt80();
 if(V.s&&z.floor>=V.f&&!(V.y<3)){const w=V.s*2;P.gold+=w;V.s=0;V.f=0;setTimeout(()=>{banner(T76('won'),`+${w}`);try{sfx('coins');}catch(x){}},1500);}
 else if(!V.s&&P.gold>=200&&!z.vq80&&!ilkGece1093()){z.vq80=1;setTimeout(()=>{if(Z!==z)return;const st=bahis996(.2,1,z.floor);modal(`<div class="sv80"><h3>${T76('vault')}</h3><p>${T76('vq')}</p>
   <button type="button" data-v80="l"><b>${T76('lock')}</b><small>${T76('lockd')}</small></button><button type="button" data-v80="r"><b>${T76('risk')} · ${st}</b><small>${T76('riskd')}</small></button></div>`,
   o=>{o.querySelectorAll('[data-v80]').forEach(b=>b.onclick=()=>{if(b.dataset.v80==='r'&&P.gold>=st){P.gold-=st;V.s=st;V.f=z.floor+5;V.y=0;V.l=z.floor;}try{sfx('ui_ok');save();}catch(x){}modalClose();});});},2400);}}}catch(e){}return r;};}
ON.add('die',()=>{try{const V=vlt80();if(V.s){msg(`<b style="color:#A8382F">${T76('lost')}</b> · −${V.s}`);V.s=0;V.f=0;}}catch(e){}},0,'faz5die');
/* ---------- 5) dinlenme ocağı ---------- */
{const _sz=switchZone;switchZone=function(z){const r=_sz.apply(this,arguments);try{if(z&&z.kind==='dungeon'&&!z.h80&&z.rooms&&z.rooms.length>2){z.h80=1;const rm=z.rooms[Math.floor(z.rooms.length/2)];const p=randIn(z,rm);
 if(p)inter(z,p.x,p.z,'hearth80',T76('hearth')+' · '+T76('hearthd'),0xc8803a,function(){if(this.used)return;this.used=true;try{P.hp=Math.min(ST.maxHp,P.hp+ST.maxHp*.3);sfx('heal');}catch(e){}try{this.g.visible=false;}catch(e){}});}}catch(e){}return r;};}
/* ---------- 6) paylaşım kartı ---------- */
function shareCard80(){try{const D=dpX17(),rk=rank17(D.all);const c=document.createElement('canvas');c.width=1080;c.height=608;const g=c.getContext('2d');
 const gr=g.createLinearGradient(0,0,0,608);gr.addColorStop(0,'#1C1815');gr.addColorStop(1,'#0D0B09');g.fillStyle=gr;g.fillRect(0,0,1080,608);
 g.strokeStyle='#3D3731';g.lineWidth=2;g.strokeRect(24,24,1032,560);g.fillStyle='#8C734B';g.fillRect(24,96,1032,1);
 g.fillStyle='#D4BA8A';g.font='600 34px Cinzel, Georgia, serif';g.fillText('KÜL MAHZENİ',56,74);
 g.fillStyle='#D9D2CA';g.font='600 64px Cinzel, Georgia, serif';g.fillText(P.name||'?',56,200);
 g.fillStyle='#A7A096';g.font='500 28px Inter, sans-serif';g.fillText(`${(CLASSES[P.cls]||{}).n||''} · Lv ${P.lvl}`,56,248);
 g.fillStyle=rk[2];g.font='600 44px Cinzel, Georgia, serif';g.fillText('◆ '+rk[1],56,340);
 g.fillStyle='#D9D2CA';g.font='600 40px Inter, sans-serif';g.fillText(`${D.all} DP`,56,410);
 g.fillStyle='#A7A096';g.font='500 26px Inter, sans-serif';g.fillText(`${P.maxFloor||0} · ${P.sv80?(P.sv80.c===1?T76('c1'):T76('c2')):''}`,56,456);
 g.fillStyle='#4A9BA1';g.font='500 22px Inter, sans-serif';g.fillText('emreozslu.github.io/K-l-Mahzeni',56,556);
 c.toBlob(b=>{if(!b)return;const f=new File([b],'kul-mahzeni.png',{type:'image/png'});
  if(navigator.canShare&&navigator.canShare({files:[f]}))navigator.share({files:[f],title:'Ashbelow'}).catch(()=>{});
  else{const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='kul-mahzeni.png';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000);}});}catch(e){console.warn(e);}}
{const _rp=renderPanel;renderPanel=function(){const r=_rp.apply(this,arguments);try{if(PANEL==='npc'&&NPCK==='wp'&&PTAB==='rk'){const row=$('#pBody .rk17 .row');if(row&&!row.querySelector('[data-sh80]')){const b=document.createElement('button');b.className='btn';b.dataset.sh80='1';b.textContent=T76('share');b.onclick=shareCard80;row.appendChild(b);}}}catch(e){}return r;};}
