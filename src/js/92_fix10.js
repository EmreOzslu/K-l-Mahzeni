/* ================= 1.0.6+ · Düzeltmeler: panel açıkken mobil düğme kilidi (pırpır), Safari/iOS müzik kilidi ve kesinti sonrası ses ================= */
/* --- panel kilidi: #panel ya da #slotO açıkken body.pnlo10 → mobil aksiyon düğmeleri gizli ve hareketsiz (style.css) --- */
function pnlSync10(){const p=$('#panel'),s=$('#slotO');const o=!!(p&&!p.classList.contains('hide'))||!!(s&&!s.classList.contains('hide'));if(document.body.classList.contains('pnlo10')!==o)document.body.classList.toggle('pnlo10',o);}
try{const mo=new MutationObserver(pnlSync10);for(const id of['#panel','#slotO']){const el=$(id);if(el)mo.observe(el,{attributes:true,attributeFilter:['class']});}pnlSync10();}catch(e){}

/* --- iOS Safari: <audio> öğesi yalnız dokunuş içinde play() çağrılırsa açılır. Müzik setInterval'dan başlatıldığı için
       reddediliyordu (hata sessizce yutuluyordu). İlk dokunuşta iki müzik öğesini de sessiz kazançla bir kez çalıp kilidini aç. --- */
const MUL10={d:false,b:false};
function musUnlock10(){const c=AU.ctx;if(!c)return;
 if(c.state!=='running'){try{const p=c.resume();if(p&&p.catch)p.catch(()=>{});}catch(e){}}
 if(!SET.sound)return;
 try{if(!MU6.d&&typeof DMUS64!=='undefined'){MU6.d=mel6(DMUS64);MU6.dn=c.createMediaElementSource(MU6.d);DMG=c.createGain();DMG.gain.value=0;DMF=c.createBiquadFilter();DMF.type='lowpass';DMF.frequency.value=18000;MU6.dn.connect(DMF);DMF.connect(DMG);DMG.connect(AU.m);}}catch(e){}
 try{if(!MU6.b&&typeof BMUS64!=='undefined'){MU6.b=mel6(BMUS64);MU6.bn=c.createMediaElementSource(MU6.b);MU6.bg=c.createGain();MU6.bg.gain.value=0;MU6.bn.connect(MU6.bg);MU6.bg.connect(AU.m);}}catch(e){}
 const tryEl=(el,k,keep)=>{if(!el||MUL10[k])return;if(!el.paused){MUL10[k]=true;return;}try{const p=el.play();if(p&&p.then)p.then(()=>{MUL10[k]=true;if(!keep())el.pause();}).catch(()=>{});}catch(e){}};
 tryEl(MU6.d,'d',()=>typeof dmusWant==='function'&&dmusWant()&&!MU6.bOn);
 tryEl(MU6.b,'b',()=>MU6.bOn);}
{const h=()=>{try{musUnlock10();}catch(e){}if(MUL10.d&&MUL10.b&&AU.ctx&&AU.ctx.state==='running')for(const t of['pointerup','touchend','click','keydown']){removeEventListener(t,h,true);removeEventListener(t,h,false);}};
 for(const t of['pointerup','touchend','click','keydown']){addEventListener(t,h,true);addEventListener(t,h,false);}}
/* --- iOS arama/kilit/uygulama değişimi sonrası AudioContext 'interrupted' kalır ('suspended' değil): dönüşte ve ilk dokunuşta yeniden başlat --- */
document.addEventListener('visibilitychange',()=>{try{if(!document.hidden&&AU.ctx&&AU.ctx.state!=='running'&&SET.sound){const p=AU.ctx.resume();if(p&&p.catch)p.catch(()=>{});setTimeout(()=>{try{dmusSync();}catch(e){}},300);}}catch(e){}});
