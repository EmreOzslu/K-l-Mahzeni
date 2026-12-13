/* ================= 1.0.6+ · VFX disiplini (anti-"Çin pavyonu"): erken seviyede az, sade, koyu efekt; güç arttıkça görkem. Telgraf halkaları/uyarılar ölçeklenmez ================= */
/* Lv 1–15 → 0,45 · Lv 16–35 → 0,75 · Lv 36+ → 1,0 · Mitik 1,15 · İlah 1,3. Ayarlar: SET.vfx10='full' ile kapatılabilir */
function vfxLv10(){if(!P||SET.vfx10==='full')return 1;if(P.ilah)return 1.3;if(P.mythic)return 1.15;const l=P.lvl||1;return l<=15?.45:l<=35?lerp(.45,.75,(l-15)/20):Math.min(1,.75+(l-35)*.025);}
/* doygunluk: erken oyunda kıvılcım renkleri sıcak çelik/kor tonuna çekilir (neon ve gökkuşağı yok) */
function vfxCols10(cols,k){if(k>=.99||!cols||!cols.length)return cols;const w=.45*(1-k)/.55;const out=new Array(cols.length);
 for(let i=0;i<cols.length;i++){const c=cols[i];if(!c||c.length<3){out[i]=c;continue;}const l=c[0]*.3+c[1]*.55+c[2]*.15;out[i]=[lerp(c[0],l*1.05,w),lerp(c[1],l*.88,w),lerp(c[2],l*.7,w)];}return out;}
{const _sp=sparks;sparks=function(x,y,z,cols,n,spd,life,size,grav){const k=vfxLv10();if(k>=.99)return _sp.apply(this,arguments);
  return _sp.call(this,x,y,z,vfxCols10(cols,k),Math.max(1,Math.round((n||1)*k)),(spd||1)*(.55+.45*k),life,size!=null?size*(.8+.2*k):size,grav);};}
{const _sm=smoke;smoke=function(x,y,z,n,col,size,life,opacity){const k=vfxLv10();if(k>=.99)return _sm.apply(this,arguments);return _sm.call(this,x,y,z,Math.max(1,Math.round((n||1)*(.6+.4*k))),col,size,life,y<=.22&&opacity===SURFACE_HAZE276?opacity:undefined);};}
/* büyük beyaz patlama flaşları erken oyunda küçük ve kısa */
{const _fl=flashFx;flashFx=function(x,y,z,col,r,life){const k=vfxLv10();if(k>=.99)return _fl.apply(this,arguments);return _fl.call(this,x,y,z,col,(r||1)*(.6+.4*k),life);};}
{const _sh=setHTML;setHTML=function(){return _sh.apply(this,arguments)+`<div class="clw"><div class="row">Efekt yoğunluğu <button class="btn sm${SET.vfx10==='full'?'':' pri'}" data-vfx10="1">${SET.vfx10==='full'?'Tam':'Seviyeye göre'}</button></div><small style="opacity:.7">Seviyeye göre: erken oyunda sade efekt, güç arttıkça görkem.</small></div>`;};}
document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('[data-vfx10]');if(!a)return;SET.vfx10=SET.vfx10==='full'?'auto':'full';saveSet();try{renderPanel();}catch(x){}});
