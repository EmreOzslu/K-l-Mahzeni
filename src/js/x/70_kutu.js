/* ===== 70 · FPS kara kutusu =====
   ?prof yalnız 10 sn ölçer: takılma o 10 sn'ye denk gelmezse görünmez. Kara kutu oyun boyunca hep açık, son 5 dakikayı tutar:
   her saniye için çizilen kare sayısı, en uzun kare, 20/33 ms üstü kare sayısı, kalite kademesi, düşman sayısı, çizim çağrısı, shader sayısı;
   ayrıca her 50 ms üstü takılmanın anı ve bağlamı (yeni shader derlendi mi, bölge, düşman). Ayarlar → Oyun → "FPS kara kutusu" → rapor + Kopyala / İndir.
   Kare başına iş: bir performance.now farkı ve birkaç sayaç (çizilen kare başına, render() sarmalayıcısında). Ağ yok, depolama yok. */
const KB70={last:0,n:0,mx:0,j20:0,j33:0,sT:0,sec:[],ev:[],prog:0,hid:0};
function kbCtx70(){let en=0;try{if(Z&&Z.enemies)for(const e of Z.enemies)if(!e.dead)en++;}catch(e){}
 let pg=0;try{pg=renderer.info.programs.length;}catch(e){}
 return {zone:Z?(Z.kind==='town'?'kasaba':(Z.kind||'?')+(Z.floor?' '+Z.floor:'')):'-',en,calls:(renderer.info&&renderer.info.render.calls)||0,pg,lv:(typeof FGOV!=='undefined'&&FGOV.lv)||0};}
{const _rn=render;render=function(){const now=performance.now();const d=now-KB70.last;KB70.last=now;
 if(d>0&&d<1500&&!KB70.hid){KB70.n++;if(d>KB70.mx)KB70.mx=d;if(d>20)KB70.j20++;if(d>33)KB70.j33++;
  if(d>50&&typeof MODE!=='undefined'&&MODE==='play'){const c=kbCtx70();c.ms=Math.round(d);c.t=now;c.newPg=c.pg>KB70.prog;KB70.ev.push(c);if(KB70.ev.length>60)KB70.ev.shift();}}
 KB70.hid=0;
 if(now-KB70.sT>=1000){if(KB70.sT&&typeof MODE!=='undefined'&&MODE==='play'){const c=kbCtx70();c.t=now;c.f=Math.round(KB70.n*1000/(now-KB70.sT));c.mx=Math.round(KB70.mx);c.j20=KB70.j20;c.j33=KB70.j33;c.hz=(typeof FGOV!=='undefined'&&FGOV.hz)||60;
   KB70.sec.push(c);if(KB70.sec.length>300)KB70.sec.shift();KB70.prog=c.pg;}
  KB70.sT=now;KB70.n=0;KB70.mx=0;KB70.j20=0;KB70.j33=0;}
 return _rn.apply(this,arguments);};}
/* sekme arka plandayken geçen süre takılma sayılmaz */
document.addEventListener('visibilitychange',()=>{KB70.hid=1;KB70.sT=0;});
function kbText70(){const S=KB70.sec,now=performance.now();if(!S.length)return 'Henüz veri yok (oyunda birkaç saniye geçir).';
 const fs=S.map(s=>s.f).sort((a,b)=>a-b),avg=fs.reduce((a,b)=>a+b,0)/fs.length,lo=fs[Math.floor(fs.length*.01)],tgt=S[S.length-1].hz;
 const bad=S.filter(s=>s.f<tgt-2).length,j=S.reduce((a,s)=>a+s.j33,0),ago=t=>Math.round((now-t)/1000)+' sn önce';
 let gpu='';try{gpu=(HZ64.gpu||'').replace(/ANGLE \(|\)$/g,'').slice(0,70);}catch(e){}
 const L=[`Kül Mahzeni FPS kara kutusu · sürüm ${typeof KMVER!=='undefined'?KMVER:'?'} · ${new Date().toLocaleString('tr-TR')}`,
  `Cihaz: ${navigator.userAgent.replace(/^Mozilla\/5\.0 /,'').slice(0,110)}`,`GPU: ${gpu||'?'} · ekran ${innerWidth}×${innerHeight} · DPR ${devicePixelRatio} · kalite ${typeof QL!=='undefined'?QL:'?'} · hedef ${tgt}`,
  `Son ${S.length} sn: ortalama ${avg.toFixed(1)} · en düşük %1 ${lo} · en düşük ${fs[0]} · hedefin altında ${bad} sn · 33 ms üstü kare ${j}`,'',
  'Takılmalar (50 ms üstü, en yeniler):'];
 const E=KB70.ev.slice(-15).reverse();if(!E.length)L.push('  yok');
 for(const e of E)L.push(`  ${ago(e.t).padEnd(11)} ${String(e.ms).padStart(4)} ms · ${e.zone} · ${e.en} düşman · ${e.calls} çizim${e.newPg?' · YENİ SHADER DERLENDİ':''}${e.lv?' · kalite kademesi '+e.lv:''}`);
 L.push('','Hedefin altındaki saniyeler (en yeniler):');const B=S.filter(s=>s.f<tgt-2).slice(-15).reverse();if(!B.length)L.push('  yok');
 for(const s of B)L.push(`  ${ago(s.t).padEnd(11)} ${String(s.f).padStart(3)} FPS · en uzun kare ${s.mx} ms · ${s.zone} · ${s.en} düşman · ${s.calls} çizim · kademe ${s.lv}`);
 return L.join('\n');}
function kbShow70(){const t=kbText70();modal(`<div class="kb70" style="max-width:min(94vw,720px)"><h3 style="margin:0 0 8px">FPS kara kutusu</h3>
 <pre style="white-space:pre-wrap;user-select:text;-webkit-user-select:text;-webkit-touch-callout:default;touch-action:pan-y;font:12px/1.45 ui-monospace,monospace;max-height:58vh;overflow:auto;background:#0006;padding:8px;border-radius:6px">${esc(t)}</pre>
 <small data-k70-status role="status"></small><div class="row" style="display:flex;gap:8px;justify-content:flex-end;margin-top:8px"><button class="btn" data-k70="c">Kopyala</button><button class="btn" data-k70="d">İndir</button><button class="btn pri" data-k70="x">Kapat</button></div></div>`,o=>{
 o.querySelector('[data-k70="x"]').onclick=()=>modalClose();
 const status=o.querySelector('[data-k70-status]');
 o.querySelector('[data-k70="c"]').onclick=async()=>{
  status.textContent='';
  try{if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(t);status.textContent='Kopyalandı';return;}}catch(e){}
  if(!status.isConnected||o.classList.contains('hide'))return;
  try{const sel=window.getSelection(),r=document.createRange();r.selectNodeContents(o.querySelector('pre'));sel.removeAllRanges();sel.addRange(r);
   if(document.execCommand?.('copy')){sel.removeAllRanges();status.textContent='Kopyalandı';return;}
  }catch(e){}
  status.textContent='Otomatik kopyalanamadı. Seçili metni kopyala veya İndir’e dokun.';
 };
 o.querySelector('[data-k70="d"]').onclick=()=>{try{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t+'\nKMKUTU '+JSON.stringify({sec:KB70.sec.slice(-120),ev:KB70.ev})+'\n'],{type:'text/plain'}));
  a.download='km-kutu-'+new Date().toISOString().slice(0,16).replace(/[:T]/g,'-')+'.txt';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove();},500);}catch(e){msg('İndirilemedi');}};});}
/* Ayarlar → Oyun */
{const _rp=renderPanel;renderPanel=function(){const r=_rp.apply(this,arguments);try{if(PANEL!=='set')return r;const b=$('#pBody');if(!b||b.querySelector('.kb70r'))return r;
 const d=document.createElement('div');d.className='clw kb70r';d.dataset.t14='oyun';
 d.innerHTML=`FPS kara kutusu <button type="button" class="btn sm">Raporu göster</button><small style="display:block;color:#8a7a5a">Son 5 dakikanın kare hızı ve her takılmanın anı. Takılma olunca buraya gelip Kopyala → bize gönder.</small>`;
 d.querySelector('button').onclick=()=>kbShow70();
 const p=b.querySelector('.hz64');if(p)p.after(d);else{const bar=b.querySelector('.tabs15');(bar?bar.nextSibling:b.firstChild).before(d);}}catch(e){}return r;};}
