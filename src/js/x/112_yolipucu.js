/* ===== x112 · N04 · Yol & Uyanış ekranında iç içe ipuçları =====
   Her kartın altında kısa "sonraki adım" şeridi (Sv 50 · 12 kaldı / Görev 1/3 / Seç / ✓ Yolun / Kapalı).
   Karta dokununca (ya da kumandayla ✕) ağacın altındaki ayrıntı kutusu o kartın adım listesini açar:
   ✓ biten · ▸ sıradaki · · bekleyen; sıradaki adımın altında ne yapılacağı (iç içe ikinci katman).
   Kodeks'teki Uyanış kartlarına da aynı kısa şerit eklenir. Panel kurulurken bir kez çalışır (kare maliyeti yok). */
const YP112={sel:-1}
function yolSteps112(i){const p=yolP18(P.cls,i),Y=yolS18(),lv=P.lvl||1,T=t18
if(!p)return{s:'',L:[]}
 const L=[],add=(ok,cur,t,sub)=>L.push({ok,cur,t,sub})
 const qs=god=>{const Q=yolQ18(god)
if(Q.i>=Q.L.length)return null
 const s=Q.L[Q.i]
return {t:s.t,c:Math.min(Q.c,s.n),n:s.n,d:s.d,i:Q.i,L:Q.L.length}}
if(!p.god){const mine=Y.a===i,other=Y.a>=0&&!mine
add(lv>=50,lv<50,T('50. seviyeye ulaş','Reach level 50'),lv<50?T(`Şu an Sv ${lv} · ${50-lv} seviye kaldı. Kat in, görev bitir, patron yen.`,`Now Lv ${lv} · ${50-lv} levels to go. Descend floors, finish quests, defeat bosses.`):'')
add(Y.a>=0,lv>=50&&Y.a<0,T('İki yoldan birini seç','Choose one of the two paths'),lv>=50&&Y.a<0?T('Kartın altındaki "Seç" düğmesine dokun. Seçim kalıcıdır, yol sıfırlaması ücretlidir.','Tap "Choose" under the card. The choice is lasting; resetting the path costs.'):'')
if(other)return{s:T('Kapalı','Closed'),st:'off',L:[{ok:0,cur:1,t:T('Diğer yolu seçtin','You chose the other path'),sub:T('Bu yola geçmek için Yol görev kartındaki sıfırlama düğmesini kullan.','To switch, use the reset button on the path quest card.')}]}
 const q=mine?qs(0):null
add(mine&&(Y.q||0)>=3,mine&&!!q,T('Yol görev zincirini bitir','Finish the path quest chain'),q?`${q.i+1}/${q.L} · ${q.t}: ${q.c}/${q.n} ${q.d}`:'')
 const cur=L.find(x=>x.cur)
 const s=!cur?(mine?'✓ '+T('Yolun','Your path'):''):lv<50?T(`Sv 50 · ${50-lv} kaldı`,`Lv 50 · ${50-lv} to go`):Y.a<0?T('Seç','Choose'):q?T(`Görev ${q.i+1}/${q.L}`,`Quest ${q.i+1}/${q.L}`):''
return{s,st:cur?'nx':'ok',L}}
/* ilahlık kartı */
 const mine=Y.g===i
if(Y.g>=0&&!mine)return{s:T('Kapalı','Closed'),st:'off',L:[{ok:0,cur:1,t:T('Başka bir ilahlık seçtin','You chose another godhood'),sub:''}]}
if(Y.a>=0&&p.par!==Y.a)return{s:T('Öbür yolun','Other path'),st:'off',L:[{ok:0,cur:1,t:T('Bu ilahlık öbür yola bağlı','This godhood belongs to the other path'),sub:T('Seçtiğin yolun altındaki iki ilahlıktan birini alabilirsin.','You can take one of the two godhoods under your path.')}]}
add(Y.a>=0,Y.a<0,T('Önce Sv 50\'de İlk Yol\'u seç','First choose your Path at Lv 50'),Y.a<0?T('Bu ilahlık, üstündeki yolu seçersen açılır.','This godhood opens if you choose the path above it.'):'')
add(lv>=100,Y.a>=0&&lv<100,T('100. seviyeye ulaş','Reach level 100'),lv<100?T(`Şu an Sv ${lv} · ${100-lv} seviye kaldı.`,`Now Lv ${lv} · ${100-lv} levels to go.`):'')
 const q0=Y.a>=0&&(Y.q||0)<3?qs(0):null
add((Y.q||0)>=3,Y.a>=0&&lv>=100&&(Y.q||0)<3,T('Yol görev zincirini bitir','Finish the path quest chain'),q0?`${q0.i+1}/${q0.L} · ${q0.t}: ${q0.c}/${q0.n} ${q0.d}`:'')
add(Y.g>=0,Y.a>=0&&lv>=100&&(Y.q||0)>=3&&Y.g<0,T('İlahlığı seç','Choose the godhood'),T('Kartın altındaki "Seç" düğmesine dokun.','Tap "Choose" under the card.'))
 const q1=mine?qs(1):null
if(mine)add(!q1,!!q1,T('İlahi görev zincirini bitir','Finish the divine quest chain'),q1?`${q1.i+1}/${q1.L} · ${q1.t}: ${q1.c}/${q1.n} ${q1.d}`:'')
 const cur=L.find(x=>x.cur)
 const s=!cur?(mine?'✓ '+T('İlahlığın','Your godhood'):''):Y.a<0?T('Önce yol','Path first'):lv<100?T(`Sv 100 · ${100-lv} kaldı`,`Lv 100 · ${100-lv} to go`):(Y.q||0)<3?T(`Yol görevi ${(Y.q||0)+1}/3`,`Path quest ${(Y.q||0)+1}/3`):Y.g<0?T('Seç','Choose'):q1?T(`Görev ${q1.i+1}/${q1.L}`,`Quest ${q1.i+1}/${q1.L}`):''
return{s,st:cur?'nx':'ok',L}}
function yolDet112(i){const p=yolP18(P.cls,i),R=yolSteps112(i)
if(!p)return''
return `<b style="color:${hexC18(p.c)}">${esc(p.n)}</b> · <small>${p.god?t18('İlahlık · Sv 100','Godhood · Lv 100'):t18('İlk Yol · Sv 50','First Path · Lv 50')}</small>
 <ol>${R.L.map(x=>`<li class="${x.ok?'ok':x.cur?'cur':''}">${x.ok?'✓':x.cur?'▸':'·'} ${x.t}${x.cur&&x.sub?`<div class="nx112s">${x.sub}</div>`:''}</li>`).join('')}</ol>`
}
function own112(){return (!YOL18.view||YOL18.view===P.cls)}
{const _yc=yolCard18
yolCard18=function(p,o){try{if(p&&p.cls===P.cls&&own112()&&o&&/data-y18i=/.test(o.attr||'')){const R=yolSteps112(p.i)
if(R.s)o=Object.assign({},o,{body:(o.body||'')+`<small class="nx112 ${R.st||''}">${R.s}</small>`})
}}catch(e){}return _yc.call(this,p,o)
}}
{const _yi=yolInfo18
yolInfo18=function(){let h=''
try{if(own112()){const Y=yolS18()
 let i=YP112.sel
if(i<0)i=Y.a<0?0:Y.g>=0?Y.g:(Y.a===0?2:4)
YP112.sel=i
h=`<div class="card nx112d" data-nx112="${i}">${yolDet112(i)}<small class="nx112h">${t18('İpucu: başka bir karta dokun, onun adımlarını gör.','Tip: tap another card to see its steps.')}</small></div>`
}}catch(e){}return h+_yi.apply(this,arguments)
}}
document.addEventListener('click',e=>{if(typeof PANEL==='undefined'||PANEL!=='pas'||PTAB!=='asc'||!own112())return
 const c=e.target.closest&&e.target.closest('[data-y18i]')
if(!c||e.target.closest('[data-y18ok]'))return
 const i=+c.dataset.y18i,d=document.querySelector('#pBody .nx112d')
if(!d)return
YP112.sel=i
d.dataset.nx112=i
d.innerHTML=yolDet112(i)
document.querySelectorAll('#pBody .y18c.sel112').forEach(x=>x.classList.remove('sel112'))
c.classList.add('sel112')
try{sfx('ui_tab')
}catch(x){}})
/* Kodeks Uyanış kartları: aynı kısa şerit (kartlar L[0..5] sırasıyla basılır) */
if(typeof kdxUy19==='function'){const _ku=kdxUy19
kdxUy19=function(){let h=_ku.apply(this,arguments)
try{let n=0
h=h.replace(/<em>([^<]*)<\/em>/g,(m)=>{const R=yolSteps112(n++)
return R.s?m+`<small class="nx112 ${R.st||''}">▸ ${R.s}</small>`:m})
}catch(e){}return h
}}
