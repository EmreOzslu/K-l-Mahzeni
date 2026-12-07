/* ===== DEFTER61 · Kapalı Beta 1 · Kale Defteri: menü kompakt ve hızlı =====
   Menü 30 giriş; telefonda bir ekrana 7 kart sığıyordu ve "Sezon 1" ile "Sezon" iki ayrı, ayırt edilemeyen girişti.
   • Son açtıkların: en çok 4 giriş, aramada gizlenir (yerel tercih km_rec61; oyun kaydına girmez).
   • Telefonda kartlar tek satır (simge + ad, açıklama yalnız aramada) → 30 giriş yaklaşık iki ekranda.
   • Sezon girişleri adlandırıldı: "Sezon rehberi" (kural ve hikâye) · "Sezon yolu" (adımlar ve kırıntı tüccarı).
   Mekanik, kayıt alanı, panel içi akış değişmez; yalnız menü sunumu. Karede iş yok. CSS: src/css/61_defter.css */
const REC61={k:'km_rec61',n:4};
function recGet61(){try{const a=JSON.parse(localStorage.getItem(REC61.k)||'[]');return Array.isArray(a)?a.filter(x=>typeof x==='string').slice(0,REC61.n):[];}catch(e){return[];}}
function recPush61(id){try{const a=recGet61().filter(x=>x!==id);a.unshift(id);localStorage.setItem(REC61.k,JSON.stringify(a.slice(0,REC61.n)));}catch(e){}}
function hubItem61(id){for(const c of HUB26)for(const it of c[2])if(it[0]===id)return it;return null;}
try{for(const c of HUB26)for(const it of c[2]){if(it[0]==='x:s1'){it[2]='Sezon rehberi';it[3]='Kül Yağmurları: kural, fırtına, hikâye';}if(it[0]==='s:seas'){it[2]='Sezon yolu';it[3]='Sezon adımları ve kırıntı tüccarı';}}}catch(e){}
{const _o=hubOpen26;hubOpen26=function(id){try{if(id&&hubItem61(id))recPush61(id);}catch(e){}return _o.apply(this,arguments);};}
if(XP.hub26){const _h=XP.hub26.html;XP.hub26.html=function(){let h=_h.apply(this,arguments);try{if(HB26.q)return h;
  const B=badges26();const L=recGet61().map(hubItem61).filter(it=>it&&hubOk26(it[0]));if(!L.length)return h;
  const row=`<div class="hc26 rec61"><div class="ht26">Son açtıkların</div><div class="hg26">`+L.map(([id,ic,n,d])=>{const lock=id.startsWith('s:')&&Z!==TOWN,b=B[id]||0;
   return `<button type="button" class="hk26${lock?' lk':''}" data-hub26="${id}"><i>${ic}</i><b>${n}${b?`<em>${b}</em>`:''}</b><small>${d}${lock?' · <u>Kalede</u>':''}</small></button>`;}).join('')+'</div></div>';
  const i=h.indexOf('>');if(h.startsWith('<input')&&i>0)h=h.slice(0,i+1)+row+h.slice(i+1);}catch(e){}return h;};}
