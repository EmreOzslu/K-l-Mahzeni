/* ================= Alfa 1.1 · 60 FPS korumaları: mobilde etiket güncellemesi 30 Hz; patron kül yağmurunda en fazla 14 uyarı halkası; co-op dalgaları eşzamanlı düşman tavanını aşmaz ================= */
{let fr=0;const _ul=updateLabels;updateLabels=function(){if(document.body.classList.contains('mob')&&MODE==='play'&&(++fr&1))return;return _ul.apply(this,arguments);};}
{const _ar=ashRain11;ashRain11=function(b,n){const live=Z&&Z.tele?Z.tele.length:0;if(live>=14)return;return _ar.call(this,b,Math.min(n,14-live));};}
{const _cm=coopMob10;coopMob10=function(z,x,y,list){let live=0;for(const e of z.enemies)if(!e.dead)live++;const cap=typeof cap10==='function'?cap10():120;if(live>=cap)return null;return _cm.apply(this,arguments);};}
