/* V2-09 Seçerek yeniden at: tek özelliği yeniler, sıra ve kilitliler korunur */
(function(){
function why163(it){if(!it)return'';if(TZ.m==null||!it.mods[TZ.m])return T16('Önce bir özellik seç','Pick a modifier first');const m=it.mods[TZ.m];if(m.lock)return T16('Kilitli özellik yenilenemez','Locked modifier cannot be rerolled');if(m.bench)return T16('İşlenmiş özellik yenilenemez','Worked modifier cannot be rerolled');return'';}
TZA.pick={n:T16('Seçerek Yeniden At','Targeted Reroll'),d:T16('Seçili özelliği siler, etiketle ağırlıklı yenisini aynı sıraya atar. Kilitliler ve diğerleri değişmez. 5 Parıltıda etiket garanti.','Replaces only the selected modifier in place, weighted by tag. Others and locks stay. 5 Glint guarantees the tag.'),fp:4,c:it=>({demir:6,ruh:2}),
 ok:it=>!why163(it),
 go(it){const i=TZ.m,old=it.mods[i],ot=modText(old.k,old.v);it.mods.splice(i,1);P.par=P.par||0;const force=P.par>=5;const m=addWeighted(it,TZ.tag,force);if(force)P.par=0;
  if(m){it.mods.pop();it.mods.splice(i,0,m);TZ.keep=i;}else{it.mods.splice(i,0,old);TZ.keep=i;return T16('Uygun özellik yok','No valid modifier');}
  const hit=TAGS[TZ.tag][1].includes(m.k);if(!hit)P.par++;
  return ot+' → '+modText(m.k,m.v)+' · '+(hit?T16('Etiket tuttu','Tag hit'):T16('Tutmadı','Missed')+' · '+T16('Parıltı ','Glint ')+P.par+'/5');}};
{const _d=tzDone;tzDone=function(){if(TZ.keep!=null){TZ.m=TZ.keep;TZ.keep=null;}return _d.apply(this,arguments);};}
{const _h=XP.tezgah.html;XP.tezgah.html=function(){let h=_h.apply(this,arguments);try{const it=tzCur(),w=it&&why163(it);if(w)h=h.replace('<small class="tzd">','<small class="tzw163">'+esc(w)+' ('+TZA.pick.n+')</small><small class="tzd">');}catch(e){}return h;};}
})();
