/* ===== x155 · Beceri destek yuvası (V2-04): Sv1-19:2 · 20-39:3 · 40-59:4 · 60+:5; tek kaynak supN155 ===== */
const SUPLV155=[0,20,40,60];
function supNLv155(l){let n=2;for(let i=0;i<SUPLV155.length;i++)if(l>=SUPLV155[i])n=2+i;return n;}
function supN155(k){return supNLv155(typeof P!=='undefined'&&P?P.lvl|0:1);}
/* göç: dizi değilse [], yuva aşan dolu taş çantaya (dolu ise dizide kalır, stat'a girmez) */
function supMig155(p){if(!p)return;p.sup=p.sup&&typeof p.sup==='object'?p.sup:{};const n=supNLv155(p.lvl|0);
 for(const k in p.sup){let a=p.sup[k];if(!Array.isArray(a)){p.sup[k]=[];continue;}
  for(let j=n;j<a.length;j++){const it=a[j];if(!it)continue;if(Array.isArray(p.inv)&&p.inv.length<INV_MAX){p.inv.push(it);a[j]=null;}}
  while(a.length>n&&!a[a.length-1])a.pop();}}
{const _sg=startGame;startGame=function(p){try{supMig155(p);}catch(e){}return _sg.apply(this,arguments);};}
{const _gx=gainXp;gainXp=function(){const l0=P&&P.lvl|0,r=_gx.apply(this,arguments);try{if(P){const a=supNLv155(l0),b=supNLv155(P.lvl|0);if(b>a)msg('<b>Yeni destek yuvası</b> · her beceri artık '+b+' yuva');}}catch(e){}return r;};}
