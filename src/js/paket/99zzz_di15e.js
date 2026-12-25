/* ================= DI5 · beceri ve build gücü (docs/arsiv/fikir/DI50.md) =================
   #1 Nihai şarj (ULT15): temel saldırı vuruşlarıyla dolar, %100'de temel saldırı düğmesi parlar; sonraki temel saldırı 8 sn süper formu açar (+%20 hasar, +%20 saldırı hızı, havuzlu aura halkası)
   #4 sürükle-bırak nişan + iptal: MEVCUT (60_final AIMO) · #5 öz çıkar/aktar: MEVCUT (Efsun Masası → Öz Aktarma)
   #6 beceri rütbesi: kullanım sayısıyla Rütbe 1→3 (+%3 hasar/rütbe, dökümde rütbe renginde halka; ölçek büyür, parçacık sayısı değil)
   #13 efsanevi mücevherler (LGEM15): 6 tetikleyici mücevher, 3 yuva, patron/elitten düşer, Mücevher Tozu ile yükselir (Efsun Masası → Efsanevi)
   #18 öz ustalığı: aynı öz tekrar çıkarıldıkça 1→4; o özü taşıyan kuşanılı eşya başına +%2/ustalık hasar. Kalıcı: P.lg15, P.sku15, P.essM15. */
const DI15E={ult:{hit:.025,kill:.06,dur:8,dmg:1.2,spd:.8},rank:[0,150,600,1800],rankDmg:.03,rankCol:[0,0xc8b090,0x7fe0ff,0xffb040],
 lg:{slots:3,max:5,dust:[0,3,6,10,15],bossP:.35,eliteP:.04},essM:[0,1,2,4,7]};
PERSIST.push('lg15','sku15','essM15');
/* --- ortak: havuzlu halka (aura + rütbe dökümü), açılışta bir kez --- */
const RG15={a:null,f:null,ft:0};
function rg15(){if(RG15.a)return;const mk=(r0,r1,c,o)=>{const m=new THREE.Mesh(new THREE.RingGeometry(r0,r1,40),new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:o,depthWrite:false,blending:THREE.AdditiveBlending,fog:false}));m.rotation.x=-Math.PI/2;m.visible=false;scene.add(m);return m;};
 RG15.a=mk(.75,.95,0xff9a40,.5);RG15.f=mk(.5,.62,0xffffff,.7);}
/* --- #1 Nihai şarj --- */
const ULT15={v:0,on:0,glow:-1,t:0};
function ultAdd15(x){if(ULT15.on>0||!P||P.dead)return;ULT15.v=Math.min(1,ULT15.v+x);}
{const _us=useSkill;useSkill=function(i){const go=i===0&&ULT15.v>=1&&!(ULT15.on>0)&&P&&!P.dead&&Z&&Z.kind!=='town';
 const r=_us.apply(this,arguments);try{if(go&&r!==false){ULT15.on=DI15E.ult.dur;ULT15.v=0;try{sfx('b_seal');shake(.35);banner('Ocak Öfkesi','8 saniye');}catch(e){}}if(r!==false&&ULT15.on>0&&P.busy>0)P.busy*=DI15E.ult.spd;if(r!==false&&P.load&&P.load[i]){const k=P.load[i];P.sku15=P.sku15||{};P.sku15[k]=(P.sku15[k]||0)+1;rankFx15(k);}}catch(e){}return r;};}
XTICK.push(dt=>{if(!P)return;if(ULT15.on>0){ULT15.on-=dt;if(ULT15.on<=0){ULT15.on=0;}}
 rg15();const a=RG15.a,on=ULT15.on>0&&!P.dead&&MODE==='play';a.visible=on;if(on){a.position.set(P.x,.06,P.z);a.rotation.z+=dt*2;const s=1+.08*Math.sin(T*8);a.scale.set(s,s,s);a.material.opacity=Math.min(.5,ULT15.on*.5);}
 const f=RG15.f;if(RG15.ft>0){RG15.ft-=dt;const k=1-RG15.ft/.45;f.visible=true;f.position.set(P.x,.07,P.z);const s=(.8+k*1.6)*f.userData.sc;f.scale.set(s,s,s);f.material.opacity=.7*(1-k);if(RG15.ft<=0)f.visible=false;}
 const now=performance.now();if(now<ULT15.t)return;ULT15.t=now+200;const g=ULT15.on>0?2:ULT15.v>=1?1:0;
 if(g!==ULT15.glow){ULT15.glow=g;const b=document.getElementById('s0');if(b){b.classList.toggle('ult15',g===1);b.classList.toggle('ulton15',g===2);}}
 const b=document.getElementById('s0');if(b){const p=Math.round(ULT15.v*20)/20;if(b._u15!==p){b._u15=p;b.style.setProperty('--u15',p);}}});
/* --- #6 beceri rütbesi --- */
function rank15(k){const n=(P&&P.sku15&&P.sku15[k])||0,R=DI15E.rank;let r=0;for(let i=1;i<R.length;i++)if(n>=R[i])r=i;return r;}
function rankFx15(k){const r=rank15(k);if(!r)return;rg15();const f=RG15.f;f.material.color.setHex(DI15E.rankCol[r]);f.userData.sc=1+.25*(r-1);RG15.ft=.45;
 const n=P.sku15[k];if(DI15E.rank.indexOf(n)>0){msg(`<b>${SKILLS[k]?SKILLS[k].n:k}</b> · Rütbe ${r} (+%${Math.round(r*DI15E.rankDmg*100)} hasar)`);try{sfx('ui_tab');}catch(e){}}}
/* --- #13 efsanevi mücevherler --- */
const LGEM15={
 zincir:{n:'Fırtına Zinciri',c:'#9fd8ff',d:l=>`6 sn'de bir sonraki vuruş en çok 3 düşmana sıçrar (%${30+l*10} hasar)`},
 zehir:{n:'Kül Sisi',c:'#9fef7a',d:l=>`Takla attığın yerde zehir bulutu: 1,5 sn boyunca %${15+l*5} hasar ×3`},
 kalkan:{n:'Kristal Nabız',c:'#cfe8ff',d:l=>`Kritik vuruşta canının %${1+l*.5}'i yenilenir (2 sn bekleme)`},
 ofke:{n:'Kanlı Öfke',c:'#ff6a5a',d:l=>`Her öldürme 3 sn +%${2+l} hasar (5 yığın)`},
 patla:{n:'Kor Kalbi',c:'#ffa050',d:l=>`Elit öldürünce 3 birimde patlama (%${80+l*30} hasar)`},
 hiz:{n:'Rüzgâr Taşı',c:'#d8f0a0',d:l=>`Seri 10+ iken +%${4+l*2} hareket hızı`}};
function lgX15(){if(!P)return null;if(!P.lg15||typeof P.lg15!=='object')P.lg15={own:{},eq:[],dust:0};const L=P.lg15;L.own=L.own||{};L.eq=Array.isArray(L.eq)?L.eq:[];L.dust=L.dust||0;return L;}
function lgLv15(k){const L=lgX15();return L&&L.eq.includes(k)?(L.own[k]||0):0;}
function lgGive15(k){const L=lgX15();k=k||pick(Object.keys(LGEM15));if(L.own[k]){L.dust+=2;msg(`<b style="color:${LGEM15[k].c}">◆ ${LGEM15[k].n}</b> tekrar · +2 Mücevher Tozu`);}else{L.own[k]=1;msg(`<b style="color:${LGEM15[k].c}">◆ Efsanevi mücevher: ${LGEM15[k].n}</b> · Efsun Masası → Efsanevi`);try{sfx('curr_x');}catch(e){}}}
{const _bd=bossDefeated;bossDefeated=function(){const r=_bd.apply(this,arguments);try{if(!guestNet()&&chance(DI15E.lg.bossP))setTimeout(()=>lgGive15(),1800);}catch(e){}return r;};}
const LG15={cz:0,cr:0,st:[],sk:0};
{const _ke=killEnemy;killEnemy=function(e){const r=_ke.apply(this,arguments);try{if(e){ultAdd15(DI15E.ult.kill);
  if(lgLv15('ofke')){const now=performance.now();LG15.st.push(now+3000);if(LG15.st.length>5)LG15.st.shift();}
  const lp=lgLv15('patla');if(lp&&e.rar>=2&&!e.boss&&Z){const s=skillInst(P.load[0]);LG15.sk=1;try{for(const o of Z.enemies)if(!o.dead&&o!==e&&dist(o.x,o.z,e.x,e.z)<3)dealHit(o,s,.8+lp*.3,{});}finally{LG15.sk=0;}fireBurst(e.x,1,e.z,1.4);}
  if(e.rar>=2&&!e.boss&&!guestNet()&&chance(DI15E.lg.eliteP))setTimeout(()=>lgGive15(),600);}}catch(x){}return r;};}
{const _dh=dealHit;dealHit=function(e,s,m,o){if(!e||e.dead||LG15.sk)return _dh.apply(this,arguments);try{if(s&&typeof m==='number'){let k=1;if(ULT15.on>0)k*=DI15E.ult.dmg;if(s.key){const r=rank15(s.key);if(r)k*=1+r*DI15E.rankDmg;}
   const now=performance.now();if(LG15.st.length){LG15.st=LG15.st.filter(t=>t>now);k*=1+LG15.st.length*(2+lgLv15('ofke'))/100;}k*=1+essBon15();if(k!==1)arguments[2]=m*k;}}catch(x){}
 const r=_dh.apply(this,arguments);
 try{if(r>0&&s){if(s.atk)ultAdd15(DI15E.ult.hit);const lz=lgLv15('zincir'),now=performance.now();if(lz&&now>LG15.cz){LG15.cz=now+6000;LG15.sk=1;try{let n=0;for(const o of Z.enemies){if(n>=3)break;if(o.dead||o===e||dist(o.x,o.z,e.x,e.z)>5)continue;n++;dealHit(o,s,(.3+lz*.1)*(m||1),{});sparks(o.x,1,o.z,[[.6,.85,1]],5,4,.25,.05);}}finally{LG15.sk=0;}}}}catch(x){}
 return r;};}
{const _dn=dmgNum;dmgNum=function(x,z,v,type,crit){try{const lk=lgLv15('kalkan');if(lk&&crit&&type!=='hurt'&&type!=='player'&&type!=='heal'){const now=performance.now();if(now>LG15.cr){LG15.cr=now+2000;P.hp=Math.min(ST.maxHp,P.hp+ST.maxHp*(1+lk*.5)/100);}}}catch(e){}return _dn.apply(this,arguments);};}
{const _dr=doRoll;doRoll=function(){const x0=P&&P.x,z0=P&&P.z;const r=_dr.apply(this,arguments);try{const lz=lgLv15('zehir');if(lz&&Z&&Z.kind!=='town'){const s=skillInst(P.load[0]);for(let i=1;i<=3;i++)after(i*.5,()=>{if(!Z)return;LG15.sk=1;try{for(const o of Z.enemies)if(!o.dead&&dist(o.x,o.z,x0,z0)<2.4)dealHit(o,s,.15+lz*.05,{});}finally{LG15.sk=0;}smoke(x0,.2,z0,4,[.4,.8,.3],.6,.6);});}}catch(e){}return r;};}
{const _ms=mSpeed;mSpeed=function(){const v=_ms.apply(this,arguments);const l=lgLv15('hiz');return l&&P&&P.streak>=10?v*(1+(4+l*2)/100):v;};}
/* Efsun Masası'na "Efsanevi" sekmesi */
function lgHTML15(){const L=lgX15();const ks=Object.keys(LGEM15);
 return `<div class="lg15"><p><b>Efsanevi mücevherler</b> stat değil tetik verir. ${DI15E.lg.slots} yuva · takma/çıkarma ücretsiz · yükseltme yalnız Mücevher Tozu ile (tekrar düşen mücevher = 2 toz). Toz: <b>${L.dust}</b></p>`+
 ks.map(k=>{const G=LGEM15[k],l=L.own[k]||0,on=L.eq.includes(k),cost=DI15E.lg.dust[l]||0;return `<div class="lgr"><span style="color:${l?G.c:'#666'}">◆ <b>${G.n}</b>${l?' · Sv '+l:' · bulunmadı'}</span><small>${G.d(Math.max(1,l))}</small>${l?`<button class="btn sm${on?' on':''}" data-lg15="e:${k}">${on?'Çıkar':'Tak'}</button>${l<DI15E.lg.max?`<button class="btn sm" data-lg15="u:${k}" ${L.dust>=cost?'':'disabled'}>Yükselt (${cost} toz)</button>`:''}`:''}</div>`;}).join('')+'</div>';}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-lg15]');if(!b||!P)return;e.stopPropagation();const[a,k]=b.dataset.lg15.split(':');const L=lgX15();
 if(a==='e'){const i=L.eq.indexOf(k);if(i>=0)L.eq.splice(i,1);else{if(L.eq.length>=DI15E.lg.slots){msg('Yuvalar dolu · önce birini çıkar');return;}L.eq.push(k);}sfx('lockK');}
 else if(a==='u'){const l=L.own[k]||0,c=DI15E.lg.dust[l];if(l>=DI15E.lg.max||L.dust<c)return;L.dust-=c;L.own[k]=l+1;sfx('curr_x');}try{save();}catch(x){}renderPanel();},true);
try{if(typeof XP!=='undefined'&&XP.ench){XP.ench.tabs.push(['lg','Efsanevi']);const _h=XP.ench.html;XP.ench.html=function(){if(PTAB==='lg')return lgHTML15();return _h.apply(this,arguments);};}}catch(e){}
/* --- #18 öz ustalığı --- */
function essBon15(){let b=0;if(!P||!P.essM15||!P.eq)return 0;for(const s in P.eq){const it=P.eq[s];if(it&&it.essU&&P.essM15[it.essU])b+=.02*Math.max(0,essLv15(it.essU)-1);}return b;}
function essLv15(u){const n=(P.essM15&&P.essM15[u])||0,M=DI15E.essM;let l=0;for(let i=1;i<M.length;i++)if(n>=M[i])l=i;return l;}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-ext]');if(!b||!P)return;const n0=(P.ess||[]).length;
 setTimeout(()=>{try{const L=P.ess||[];if(L.length>n0){const u=L[L.length-1];P.essM15=P.essM15||{};P.essM15[u]=(P.essM15[u]||0)+1;const l=essLv15(u);if(l>1)msg(`Öz ustalığı <b>${l}/4</b> · bu özü taşıyan eşya +%${(l-1)*2} hasar`);save();}}catch(x){}},0);},true);
{const _rp=renderPanel;renderPanel=function(){const r=_rp.apply(this,arguments);try{if(PANEL==='x'&&XK==='ench'&&PTAB==='o'&&P.essM15){document.querySelectorAll('#pBody [data-ess]').forEach(b=>{const u=(P.ess||[])[+b.dataset.ess];const l=u?essLv15(u):0;if(l&&!b.parentNode.querySelector('.em15')){const s=document.createElement('small');s.className='em15';s.textContent=` Ustalık ${l}/4`;b.before(s);}});}}catch(e){}return r;};}
