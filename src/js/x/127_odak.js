/* ===== 127 · Girdi katmanı: diyalog / seçim / modal / panel açıkken dövüş tuşları girdiyi bırakır (body.km-odak) ===== */
const OD127={on:0,t:0};
function odak127(){const on=!!((typeof DLG!=='undefined'&&DLG.on&&!(document.getElementById('dlg')||{classList:{contains:()=>0}}).classList.contains('thin146'))||PANEL||document.querySelector('#rcO:not(.hide),#boonO:not(.hide),.modal'));
 if(on!==!!OD127.on){OD127.on=on?1:0;document.body.classList.toggle('km-odak',on);}}
{const st=document.createElement('style');st.textContent=`
#s0,#s1,#s2,#s3,#s4,#sR,#sT,#f0,#f1,#f2,#f3,#oH,#oM,#ofk5,#sabar,#bSk,#bPas,#bInv,#ctx{transition:opacity .18s ease}
body.km-odak #s0,body.km-odak #s1,body.km-odak #s2,body.km-odak #s3,body.km-odak #s4,body.km-odak #sR,body.km-odak #sT,body.km-odak #f0,body.km-odak #f1,body.km-odak #f2,body.km-odak #f3,body.km-odak #oH,body.km-odak #oM,body.km-odak #ofk5,body.km-odak #sabar{opacity:.22!important;pointer-events:none!important}
body.km-odak #ctx{opacity:0!important;pointer-events:none!important}
body.tch68.km-odak #joy{opacity:.35}`;document.head.appendChild(st);}
{const _dn=dlgNext;dlgNext=function(){const r=_dn.apply(this,arguments);odak127();return r;};}
{const _m=modal;modal=function(){const r=_m.apply(this,arguments);odak127();return r;};}
{const _mc=modalClose;modalClose=function(){const r=_mc.apply(this,arguments);odak127();return r;};}
{const _op=openPanel;openPanel=function(){const r=_op.apply(this,arguments);odak127();return r;};}
{const _cp=closePanel;closePanel=function(){const r=_cp.apply(this,arguments);odak127();return r;};}
/* dokunma: katman açıkken sağ yarıdaki dokunuş saldırıya gitmez */
addEventListener('pointerdown',e=>{if(!OD127.on||e.pointerType==='mouse')return;const t=e.target;if(t&&t.id==='touch'&&e.clientX>=innerWidth*.4){e.stopImmediatePropagation();}},true);
/* güvenlik ağı: başka yoldan açılan/kapanan katmanlar (0,25 sn'de bir okuma; yazma yalnız durum değişince) */
XTICK.push(dt=>{OD127.t-=dt;if(OD127.t>0)return;OD127.t=.25;odak127();});
