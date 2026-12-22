/* ================= V9-A30 · KENDİNİ ONARAN DÖNGÜ: bir adım hata verirse kare devam eder, bozuk düşman ayıklanır ================= */
/* Ana döngüde bütün adımlar tek try içinde: biri hata verince arkasındakiler (mermi, tehlike, ganimet, sayaç) her karede atlanıyor, oyun donmuş görünüyordu.
   Her adım burada tek başına korunur. Düşman adımı art arda 12 kare hata verirse suçlu tek tek denenip ödülsüz kaldırılır; patron ve bey asla kaldırılmaz. */
const ONAR685=(()=>{
 const O={n:{},ust:{},ayik:0,kur:0};
 function ayikla(f){const L=Z.enemies;
  for(let i=L.length-1;i>=0;i--){const e=L[i];if(e&&(e.boss||e.lord||e.champ))continue;let bozuk=!e;
   if(e){Z.enemies=[e];try{f(.0001);}catch(_){bozuk=true;}finally{Z.enemies=L;}}
   if(!bozuk)continue;
   L.splice(i,1);O.ayik++;if(e)try{e.dead=true;const r=e.rig&&e.rig.root;if(r&&r.parent)r.parent.remove(r);}catch(_){}}}
 function koru(ad,f){return function(a){
  try{const r=f.apply(this,arguments);if(O.ust[ad])O.ust[ad]=0;return r;}
  catch(e){O.ust[ad]=(O.ust[ad]||0)+1;if((O.n[ad]=(O.n[ad]||0)+1)===1)console.error('onarım: '+ad,e);
   if(ad==='düşman'&&O.ust[ad]>=12&&Z&&Z.enemies){O.ust[ad]=0;ayikla(f);}}};}
 /* bütün modüller yüklendikten sonra kurulur: sonradan sarılan katmanlar da korunsun */
 setTimeout(()=>{if(O.kur)return;O.kur=1;
  updatePlayer=koru('oyuncu',updatePlayer);updateFlow=koru('akış',updateFlow);updateEnemies=koru('düşman',updateEnemies);updateAllies=koru('yoldaş',updateAllies);
  updateOrbits=koru('yörünge',updateOrbits);updateProj=koru('mermi',updateProj);updateTele=koru('uyarı',updateTele);updateHaz=koru('tehlike',updateHaz);
  updateEvents=koru('olay',updateEvents);updateTimers=koru('sayaç',updateTimers);updatePickups=koru('ganimet',updatePickups);updateDebris=koru('kırıntı',updateDebris);
  updateDecals=koru('iz',updateDecals);ambTick=koru('ortam',ambTick);updateLabels=koru('etiket',updateLabels);updateDN=koru('sayı',updateDN);hud=koru('gösterge',hud);drawMap=koru('harita',drawMap);
 },0);
 return O;
})();
