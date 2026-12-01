/* ================= 1.0.7+ · Hata düzeltmeleri: arenada rakibin üstüne yapışık görünen "Rakip" vekil zombisi; görünmez pencere yüzünden takılı kalan oyun duraklatması ================= */
/* PvP vuruş vekili (ENEMY.pvpd) yalnız konum/çarpışma içindir; 07_combat her karede düşman görünürlüğünü mesafeye göre yeniden açtığı için
   gizli modeli rakibin üstünde zombi olarak çiziliyordu. Modeli ve can çubuğunu sahneden tamamen ayır. */
function pvpProxyHide10(){if(!Z||!Z.pvp||!Z.enemies)return;for(const e of Z.enemies){if(e.pvp==null)continue;if(e.rig&&e.rig.root.parent)e.rig.root.parent.remove(e.rig.root);if(e.bar&&e.bar.parent)e.bar.parent.remove(e.bar);if(e.lbl)e.lbl=null;}}
XTICK.push(pvpProxyHide10);
{const _rn=render;render=function(){try{pvpProxyHide10();}catch(e){}return _rn.apply(this,arguments);};}
/* "İki Kapı"/ruh kartı oyunu BOON_OPEN ile durdurur; penceresi başka bir şeyle kapanır ya da üstüne başka pencere gelirse bayrak açık kalıp oyun donuyordu */
setInterval(()=>{try{if(!BOON_OPEN||MODE!=='play')return;const b=$('#boonO');const boonVis=b&&!b.classList.contains('hide')&&getComputedStyle(b).display!=='none';const door=document.querySelector('[data-door]');
 if(!boonVis&&!door){BOON_OPEN=false;}}catch(e){}},1000);
