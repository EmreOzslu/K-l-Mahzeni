/* ================= TASARIM YÖNERGELERİ: ganimet, eşya, build derinliği, akış ================= */
/* 1) Yerdeki ganimet: gürültü %70 azalır, ortalama kalite yükselir; boss ganimeti halka halka saçılır */
{const _di=dropItem;let burst=0,bt=0;dropItem=function(it,x,z){try{if(it&&it.kind==='gear'&&Z&&Z.kind!=='town'&&!it._k){
  if(it.rar===0&&!(it.il>=30&&it.bt>=3&&chance(.25))){if(chance(.8))return;}
  else if(it.rar===1){if(chance(.5))return;if(chance(.22)){const n=makeGear(it.il,2,it.slot);n._k=1;it=n;}}
  const now=performance.now();if(now-bt<40){burst++;}else burst=0;bt=now;
  if(!lootKeep415(it))return; // terfi, bütçe ve sıra belli; gecikmeli saçılmadan önce.
  if(burst>0){const k=burst,a=k*2.4,r=1+k*.18,ii=it;ii._k=1;after(k*.12,CAD418.later(_di,ii,x+Math.cos(a)*r,z+Math.sin(a)*r));return;}}}catch(e){}return CAD418.emit(_di,it,x,z);};}
/* 2) Akıllı zar: büyülü ve üstü eşyalarda her özellik iki kez atılır, iyisi kalır (çöp kademeler düşmez).
      Büyülü (mavi) eşyalar az özelliğine karşılık nadirde çıkmayan yüksek tavanlı değerler alır (×1,3) */
{const _ar=addRandMod;addRandMod=function(it){if(!it||it.kind!=='gear'||!it.rar)return _ar.apply(this,arguments);const o=rollAff;
 rollAff=function(a,il){const v=o(a,il),w=o(a,il);let x=(typeof v==='number'&&typeof w==='number')?(Math.abs(w)>Math.abs(v)?w:v):v;if(it.rar===1&&typeof x==='number'){x=x*1.3;x=Number.isInteger(v)?Math.round(x):Math.round(x*10)/10;}return x;};
 try{return _ar.apply(this,arguments);}finally{rollAff=o;}};}
/* 3) Tanımlama angaryası kalktı: çantaya giren her eşya anında tanımlanır */
setInterval(()=>{try{if(!P||!P.inv)return;for(const it of P.inv.concat(Object.values(P.eq||{})))if(it&&it.unid){it.unid=false;if(it.rar===4)sfx("unique");}}catch(e){}},400);
/* 4) Kaynak: boş ekrana bakıp mana beklemek yok (taban yenilenme %5/sn); azalan verim: saldırı hızı ve hareket */
{const _cs=calcStats;calcStats=function(){const r=_cs.apply(this,arguments);try{if(!ST.rage&&ST.maxMp)ST.mregen=Math.max(ST.mregen||0,ST.maxMp*.05);
 if(ST.aspd>1.8)ST.aspd=1.8+(ST.aspd-1.8)*.5;const mc=6.4;if(ST.move>mc)ST.move=mc+(ST.move-mc)*.5;}catch(e){}return r;};}
/* 5) Temel saldırı artık dolgu değil: düşman zırhını parçalar (yığın başı +%6 alınan hasar, 3 yığın, 4 sn), her şey bundan yararlanır */
{const _dh2=dealHit;dealHit=function(e,s,mult,o){try{if(e&&!e.dead){const now=performance.now();if(e.shT&&now>e.shT)e.sh=0;if(e.sh)mult=(mult||1)*(1+.06*e.sh);
  if(s&&s.key&&s.key===P.load[0]){e.sh=Math.min(3,(e.sh||0)+1);e.shT=now+4000;if(e.sh===3&&!e.shFx){e.shFx=1;sparks(e.x,1.2,e.z,[[1,.7,.3]],8,2,.4,.06);}}}}catch(x){}return _dh2.call(this,e,s,mult,o);};}
/* 6) Karakter ekranı: Efektif Can (EHP) ve kırılma noktaları */
function ehpCalc(){const pool=(ST.maxHp||0)+(ST.maxEs||0);const a=20+((Z&&Z.alvl)||P.lvl)*6;const arm=ST.armor||0;const red=Math.min(.85,arm/(arm+7*a+30));const pr=1-(ST.physRed||0);
 const r=ST.res||{};const ph=pool/Math.max(.05,(1-red)*pr);const el={};for(const k of['fire','cold','light'])el[k]=pool/Math.max(.05,1-(r[k]||0)/100);return{pool,red,ph,el,a};}
function ehpHTML(){const E=ehpCalc(),r=ST.res||{};const N={fire:'Ateş',cold:'Soğuk',light:'Yıldırım'};const mn=Math.min(E.ph,...Object.values(E.el));
 const bp=[];for(const k in N){const v=r[k]||0;if(v<75)bp.push(`${N[k]} direnci %75 tavanına <b>${75-Math.round(v)}</b> puan`);}
 const arm=ST.armor||0;const need=Math.max(0,Math.ceil((.5*(7*E.a+30))/(1-.5)-arm));if(E.red<.5)bp.push(`Zırhla %50 fiziksel azaltma için <b>${need}</b> zırh daha (alan seviyesi vuruşuna göre)`);
 if(!ST.rage&&ST.maxMp){const sec=ST.maxMp/Math.max(.1,ST.mregen);bp.push(`Kaynak havuzu ${sec.toFixed(1)} sn’de dolar`);}
 return`<div class="ehp"><div class="sub">Efektif Can (EHP)</div><div class="ehg"><div><small>Fiziksel</small><b>${Math.round(E.ph)}</b><i>zırh %${Math.round(E.red*100)}</i></div>${Object.keys(N).map(k=>`<div><small>${N[k]}</small><b>${Math.round(E.el[k])}</b><i>direnç %${Math.round(r[k]||0)}</i></div>`).join('')}<div class="weak"><small>En zayıf halka</small><b>${Math.round(mn)}</b><i>${mn===E.ph?'fiziksel':N[Object.keys(E.el).find(k=>E.el[k]===mn)]}</i></div></div>${bp.length?`<div class="bpl">${bp.map(x=>'<span>◆ '+x+'</span>').join('')}</div>`:''}</div>`;}
{const _rp=renderPanel;renderPanel=function(){const r=_rp.apply(this,arguments);try{if(PANEL==='pas'&&PTAB==='char'){const b=$('#pBody');if(b&&!b.querySelector('.ehp'))b.insertAdjacentHTML('afterbegin',ehpHTML());}}catch(e){}return r;};}
