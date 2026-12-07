/* ================= DENGE36 · Güç ölçekleme (oyuncu "OP" olmasın) + tecrübe donması onarımı =================
 HATA (tecrübe donuyordu): 5 bölge patronunun (king, nun, kok, smith, bishop) BOSS tanımında xp yoktu; killEnemy
   e.d.xp*… = NaN → P.xp NaN → "P.xp >= gerekli" hiç doğru olmaz, çubuk oturum boyunca donar (yeniden yüklemede null→0 ile düzelirdi).
   Onarım: patronlara xp (40…80, ×20 patron çarpanı), gainXp'ye en dışta sayı koruması, bozuk P.xp/P.ixp her saniye onarılır.
 SİSTEM · iki katman, ikisi de Sv 1–10'da KAPALI, Sv 11→20 arasında yavaşça devreye girer:
  A) Stat yumuşak tavanı: hasar %, "more", kritik, saldırı/büyü hızı, alan, ek mermi, yassı hasar, can/kalkan/zırh % gibi
     güç statlarına seviyeye bağlı bir bütçe; bütçeyi aşan kısım azalan getiriyle sıkıştırılır: v' = B + e/(1 + k·e/B).
     Mitik (rar 5) eşyalardan gelen pay %15 daha az sıkıştırılır.
  B) Uyarlamalı dayanıklılık: normal/seçkin düşmanların ilk vuruştan ölüme süresi (TTK) izlenir; hedefin çok altında
     temizleniyorsa yeni doğan düşmanların canı (en çok ×3,2) ve biraz hasarı artar, tecrübesi de canla orantılı artar
     (seviye hızı düşmesin). Yavaşlayınca geri iner; asla kolaylaştırmaz (taban ×1). Mitik payı kadar %15 hafifler.
  Güç: yükselişin 1. seçimi (Sv 50 yolu) sonrası %20 zayıf (×0,8), ilah olunca (Sv 100 ilahlık ya da İlah I+) %40 zayıf (×0,6).
  Kayıt: P.ds36 {m, ema} (PERSIST). Çevrimiçi misafirde B uygulanmaz (düşmanı ev sahibi doğurur). Kapatma: SET.denge36=false.
  Kare başına iş yok: A yalnız calcStats'ta, B öldürme/doğuşta; 1 sn'lik onarım tıkı. */
PERSIST.push('ds36');
const DS36={on:()=>!(typeof SET!=='undefined'&&SET.denge36===false),k:1.6,last:null,tk:0,
 /* [anahtarlar, bütçe(L)] */
 CAP:[[['physP','fireP','coldP','lightP','spellP','minionP'],L=>40+L*3],[['physMore','fireMore','coldMore','lightMore','allMore'],L=>10+L*.6],
  [['crit'],L=>10+L*.25],[['critM'],L=>30+L*1.5],[['aspd','cspd'],L=>15+L*.6],[['areaP'],L=>20+L*1.2],[['extraProj'],L=>1+L/40],
  [['physFlat','fireFlat','coldFlat','lightFlat'],L=>5+L*1.6],[['lifeP','esP','armP','evaP'],L=>30+L*2],[['leech'],L=>3+L*.06],[['physRed'],L=>10+L*.3]]};
/* ---------- tecrübe donması ---------- */
(function(){const X={king:40,nun:50,kok:60,smith:70,bishop:80};if(typeof BOSS!=='undefined')for(const k in BOSS)if(typeof BOSS[k].xp!=='number'||!isFinite(BOSS[k].xp))BOSS[k].xp=X[k]||60;})();
{const _gx=gainXp;gainXp=function(n){if(typeof n!=='number'||!isFinite(n)||n<=0)return;fixXp36();return _gx.apply(this,arguments);};}
function fixXp36(){if(!P)return;if(typeof P.xp!=='number'||!isFinite(P.xp)||P.xp<0)P.xp=0;if(P.ixp!=null&&(typeof P.ixp!=='number'||!isFinite(P.ixp)||P.ixp<0))P.ixp=0;}
XTICK.push(dt=>{if((DS36.tk+=dt)<1)return;DS36.tk=0;fixXp36();});
/* ---------- ortak güç çarpanı ---------- */
function asc36(){const Y=P&&P.yol18;if(Y&&Y.g>=0||(P&&(P.ilah||0)>=1))return .6;if(Y&&Y.a>=0)return .8;return 1;}
function str36(){if(!P||!DS36.on())return 0;const L=P.lvl||1;if(L<=10)return 0;return Math.min(1,(L-10)/10)*asc36();}
function myth36(){/* mitik eşyaların stat payları + kuşanılı eşyada mitik oranı */const M={};let n=0,m=0;if(!P||!P.eq)return{M,sh:0};
 for(const sl of EQS){const it=P.eq[sl];if(!it||it.unid)continue;n++;if(it.rar!==5)continue;m++;const a=(k,v)=>{if(typeof v==='number')M[k]=(M[k]||0)+v;};
  for(const k in it.imp||{})a(k,it.imp[k]);for(const x of it.mods||[])a(x.k,x.v);if(it.vi)a(it.vi.k,it.vi.v);if(it.tmp)a(it.tmp.k,it.tmp.v);}
 return{M,sh:n?m/n:0};}
/* ---------- A) stat yumuşak tavanı ---------- */
{const _gs=gatherStats;gatherStats=function(){const s=_gs.apply(this,arguments);try{const S=str36();DS36.last=null;if(S<=0)return s;const L=P.lvl,{M}=myth36(),k=DS36.k*S,rep={};
  for(const [keys,bf] of DS36.CAP){const B=bf(L);for(const key of keys){const v=s[key];if(!(v>B))continue;const e=v-B,v2=B+e/(1+k*e/B);let loss=v-v2;
    const mv=Math.max(0,Math.min(v,M[key]||0));if(mv>0)loss*=(v-mv)/v+(mv/v)*.85;/* mitik payı %15 daha az */
    s[key]=v-loss;rep[key]=[Math.round(v),Math.round(v-loss)];}}
  DS36.last=rep;}catch(e){}return s;};}
/* ---------- B) uyarlamalı dayanıklılık ---------- */
function ds36(){if(!P.ds36||typeof P.ds36!=='object'||!isFinite(P.ds36.m))P.ds36={m:1,ema:0};return P.ds36;}
function ttkT36(){const L=P.lvl||1;return L<30?.8:L<60?1:1.2;}/* normal düşman için hedef süre (sn) */
ON.add('hit',e=>{if(e&&e.fh36==null&&!e.dead)e.fh36=performance.now();},0,'denge36');
ON.add('kill',e=>{try{if(!e||e.summon||e.ally||e.owner||e.boss||e.practice10||!DS36.on())return;const D=ds36();
  /* tek vuruşta ölen (hit olayı ölümden sonra gelir): süre 0 = en güçlü "OP" sinyali */const w=e.rar>=2?4.5:e.rar===1?1.8:1,t=e.fh36==null?0:Math.max(0,(performance.now()-e.fh36)/1000)/w;D.ema=D.ema?D.ema*.94+t*.06:t;
  const S=str36();if(S<=0){D.m+=(1-D.m)*.05;return;}const sh=myth36().sh,r=ttkT36()/Math.max(.05,D.ema);
  const tgt=1+(Math.min(3.2,Math.max(1,Math.pow(r,.8)))-1)*S*(1-.15*sh);D.m+=(tgt-D.m)*(tgt>D.m?.04:.08);D.m=Math.max(1,Math.min(3.2,D.m));}catch(_){}},0,'denge36');
{const _se=spawnEnemy;spawnEnemy=function(z,t,x,y,rar,o){const e=_se.apply(this,arguments);try{if(e&&!e.boss&&!e.summon&&!e.ally&&!(o&&(o.summon||o.boss))&&DS36.on()&&!(typeof NET!=='undefined'&&NET.on&&!NET.host)&&str36()>0){
  const m=ds36().m;if(m>1.01){e.max*=m;e.hp=e.max;e.dmg*=1+(m-1)*.35;e.xpm=(e.xpm==null?1:e.xpm)*(1+(m-1)*.5);e.ds36=m;}}}catch(_){}return e;};}
/* ---------- Karakter sekmesi: şeffaflık ---------- */
{const _rp=renderPanel;renderPanel=function(){const r=_rp.apply(this,arguments);try{if(PANEL==='pas'&&PTAB==='char'&&DS36.on()){const b=$('#pBody');if(b&&!b.querySelector('.ds36')){
  const S=str36(),m=P.ds36?P.ds36.m:1,rep=DS36.last||{},ks=Object.keys(rep);const a=asc36();
  const txt=S<=0?(P.lvl<=10?'Sv 10\'a kadar kapalı.':'Kapalı.'):`Güç ${Math.round(S*100)}%${a<1?` (yükseliş: ×${a})`:''} · düşman dayanıklılığı ×${m.toFixed(2)}`+(ks.length?` · tavana takılan: ${ks.slice(0,4).map(k=>k+' '+rep[k][0]+'→'+rep[k][1]).join(', ')}`:'');
  b.insertAdjacentHTML('beforeend',`<div class="card ds36"><b>Denge</b><small>${txt}. Mitik eşyalar %15 daha az etkilenir.</small></div>`);}}}catch(e){}return r;};}
