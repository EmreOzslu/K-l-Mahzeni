/* ================= KDX19 · Kodex'te Uyanış (Sv 50 yol) ve İlahi Uyanış (Sv 100 ilahlık) =================
   Emre'nin kart görselleri (assets/ui/paths, YOL18) Kodex'te %40 saydam; her kartta beceri, kombo, imza, yol eşyası, durum ve görev ilerlemesi.
   Kodex açıldığında bir kez kurulur (kare maliyeti yok); görseller lazy. */
function kdxUy19(){if(typeof yolP18!=='function'||!P||!YOLD18[P.cls])return'';const Y=yolS18(),lv=P.lvl||1,dk={physP:'fiziksel',spellP:'büyü',fireP:'ateş',coldP:'soğuk',lightP:'yıldırım'};
 const st=p=>{if(p.god){if(Y.g===p.i)return['on','İlahlığın'];if(Y.g>=0||(Y.a>=0&&p.par!==Y.a))return['off','Kapalı yol'];if(lv<100)return['lk','Sv 100'];if(Y.a<0)return['lk','Önce yol'];return(Y.q||0)<3?['lk','Görev zinciri']:['rd','Seçilebilir'];}
  if(Y.a===p.i)return['on','Yolun'];if(Y.a>=0)return['off','Seçilmedi'];return lv<50?['lk','Sv 50']:['rd','Seçilebilir'];};
 const card=p=>{const s=st(p);return`<div class="k19c ${s[0]}" style="--c:${hexC18(p.c)}"><img src="${p.img}" alt="" loading="lazy" decoding="async"><div class="k19t"><b>${esc(p.n)}</b><em>${s[1]}</em>
  <small>${esc(p.d)}</small><small>Beceri: <b>${esc(p.sk)}</b> · ${p.cb.length} vuruşluk kombo</small><small>Eşya: <b>${esc(p.it[2])}</b> <i>“${esc(p.it[4]||'')}”</i></small><small>Bonus: %${p.god?60:25} ${dk[p.dk]||''} hasar · aura${p.god?' + taç':''} · imza vuruşu</small></div></div>`;};
 const q=god=>{const Q=yolQ18(god);if(!(god?Y.g>=0:Y.a>=0)||Q.i>=Q.L.length)return'';const s=Q.L[Q.i];return`<div class="k19q">▸ ${s.t}: ${Math.min(Q.c,s.n)}/${s.n} ${s.d}</div>`;};
 const L=[0,1,2,3,4,5].map(i=>yolP18(P.cls,i));
 return`<div class="k19"><div class="k19h">Uyanış · İlk Yol <span>Sv 50 · 2 yoldan biri</span></div>${q(0)}<div class="k19g">${L.slice(0,2).map(card).join('')}</div>
  <div class="k19h">İlahi Uyanış · İlahlık <span>Sv 100 · seçtiğin yola bağlı 2 ilahlık</span></div>${q(1)}<div class="k19g">${L.slice(2).map(card).join('')}</div>
  <button class="btn" data-k19="go">Yükseliş ağacını aç</button></div>`;}
{const _ko=kdxOpen15;kdxOpen15=function(){const r=_ko.apply(this,arguments);try{const e=document.getElementById('kdx15');if(e&&!e.querySelector('.k19'))e.insertAdjacentHTML('beforeend',kdxUy19());}catch(x){}return r;};}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-k19]');if(!b)return;e.stopPropagation();const k=document.getElementById('kdx15');if(k)k.classList.remove('on');try{openPanel('pas');PTAB='asc';renderPanel();}catch(x){}},true);
