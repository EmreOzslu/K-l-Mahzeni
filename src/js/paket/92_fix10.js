/* ================= 1.0.6+ · Düzeltmeler: panel açıkken mobil düğme kilidi (pırpır), Safari/iOS müzik kilidi ve kesinti sonrası ses ================= */
/* --- panel kilidi: #panel ya da #slotO açıkken body.pnlo10 → mobil aksiyon düğmeleri gizli ve hareketsiz (style.css) --- */
function pnlSync10(){const p=$('#panel'),s=$('#slotO');const o=!!(p&&!p.classList.contains('hide'))||!!(s&&!s.classList.contains('hide'));if(document.body.classList.contains('pnlo10')!==o)document.body.classList.toggle('pnlo10',o);}
try{const mo=new MutationObserver(pnlSync10);for(const id of['#panel','#slotO']){const el=$(id);if(el)mo.observe(el,{attributes:true,attributeFilter:['class']});}pnlSync10();}catch(e){}

/* --- iOS arama/kilit/uygulama değişimi sonrası AudioContext 'interrupted' kalır ('suspended' değil): dönüşte ve ilk dokunuşta yeniden başlat --- */
document.addEventListener('visibilitychange',()=>{try{if(!document.hidden&&AU.ctx&&AU.ctx.state!=='running'&&SET.sound){const p=AU.ctx.resume();if(p&&p.catch)p.catch(()=>{});setTimeout(()=>{try{dmusSync();}catch(e){}},300);}}catch(e){}});
