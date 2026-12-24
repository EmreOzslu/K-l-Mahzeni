/* ================= PRF25 · Part 1 (FPS ve ölçüm) =================
   C1  Oyun içi profil modu: Ayarlar → "Performans profili" ya da adres çubuğunda ?prof → 10 sn ölçer, tablo + panoya kopya.
       Her XTICK kancası, sıcak fonksiyonlar (render, dealHit, killEnemy …), uzun kare (>20/33 ms), DOM değişimi, JS yığını, çizim çağrısı.
   C2  Çalışma anı sarmalayıcı maliyeti: dealHit/killEnemy/spawnProj çağrı başına ms (HOOKS.md sarmalayıcı sayısıyla birlikte okunur).
   #13 Bölge yükleme süresi: switchZone/enterFloor her çağrıda ölçülür (son 8), profil raporuna girer.
   C3  Öğrenilen kalite kademesi: FPS yöneticisinin 45 sn oyundan sonraki kademesi saklanır, sonraki açılış o kademeden başlar
       (açılışta düşüş/takılma yaşanmaz; yönetici iyi giderse yine yükseltir). SET.fgl25=false kapatır.
   Ölçüm kapalıyken kare başına iş: yok (yalnız iki sarmalayıcıda performance.now, bölge değişiminde). */
const PRF25={on:false,T:null,N:null,orig:null,fr:0,long20:0,long33:0,worst:0,last:0,mut:0,mo:null,heap0:0,t0:0,zl:[],dur:10000,mutK:null,run:0,stopSoon:null};
function prfNow25(){return performance.now();}
/* kare = sahnenin bir çizimi (oyun duraklasa da sayılır) */
function prfFrame25(){if(!PRF25.on)return null;const now=performance.now(),d=PRF25.last?now-PRF25.last:null;if(d!==null){PRF25.fr++;if(d>20)PRF25.long20++;if(d>33)PRF25.long33++;if(d>PRF25.worst)PRF25.worst=d;}PRF25.last=now;if(now-PRF25.t0>=PRF25.dur&&PRF25.stopSoon===null){const run=PRF25.run;PRF25.stopSoon=setTimeout(()=>{if(PRF25.on&&PRF25.run===run)prfStop25();},0);}return d;}
/* ---- bölge yükleme süresi (#13) ---- */
for(const fnName of ['switchZone','enterFloor']){try{const f=eval(fnName);if(typeof f!=='function')continue;
 const g=function(){const t=prfNow25();const r=f.apply(this,arguments);try{const d=prfNow25()-t;PRF25.zl.push([fnName,Math.round(d)]);if(PRF25.zl.length>8)PRF25.zl.shift();}catch(e){}return r;};
 eval(fnName+'=g');}catch(e){}}
/* ---- profil ---- */
const PRF25_FN=['render','updateLabels','hud','updateDN','updateCamera','updatePlayerVisual','updateEnemies','updateProj','updateFx','updateRemotes','dealHit','killEnemy','spawnProj','dmgNum','xhud'];
function prfStart25(sec){if(PRF25.on||MODE!=='play')return false;PRF25.on=true;PRF25.run++;PRF25.stopSoon=null;PRF25.dur=(Number.isFinite(sec)&&sec>0&&sec<=2147482?sec:10)*1000;PRF25.T={};PRF25.N={};PRF25.orig={fn:{},x:XTICK.slice()};
 PRF25.fr=0;PRF25.long20=0;PRF25.long33=0;PRF25.worst=0;PRF25.last=0;PRF25.mut=0;PRF25.mutK={};
 const T=PRF25.T,N=PRF25.N,add=(k,d)=>{T[k]=(T[k]||0)+d;N[k]=(N[k]||0)+1;};
 for(const n of PRF25_FN){try{const f=eval(n);if(typeof f!=='function')continue;PRF25.orig.fn[n]=f;const g=function(){const t=performance.now();try{return f.apply(this,arguments);}finally{add(n,performance.now()-t);}};eval(n+'=g');}catch(e){}}
 for(let i=0;i<XTICK.length;i++){const f=XTICK[i];const k='X'+i+' '+String(f).replace(/\s+/g,' ').slice(0,46);XTICK[i]=function(dt){const t=performance.now();try{return f.apply(this,arguments);}finally{add(k,performance.now()-t);}};}
 const mutations=l=>{PRF25.mut+=l.length;for(const r of l){let t=r.target;if(t&&t.nodeType===3)t=t.parentNode;const k=t?(t.id?'#'+t.id:(t.className&&typeof t.className==='string'?'.'+t.className.split(' ')[0]:t.tagName)):'?';PRF25.mutK[k]=(PRF25.mutK[k]||0)+1;}};PRF25.mutations=mutations;PRF25.mo=null;try{PRF25.mo=new MutationObserver(mutations);PRF25.mo.observe(document.body,{subtree:true,childList:true,attributes:true,characterData:true});}catch(e){}
 try{PRF25.heap0=performance.memory?performance.memory.usedJSHeapSize:0;}catch(e){}
 PRF25.t0=performance.now();PRF25.calls=0;PRF25.tris=0;PRF25.rr=renderer.render;const rr=PRF25.rr;renderer.render=function(){const r=rr.apply(this,arguments);if(this===renderer&&arguments[0]===scene)prfFrame25();try{PRF25.calls+=renderer.info.render.calls;PRF25.tris+=renderer.info.render.triangles;}catch(e){}return r;};
 const run=PRF25.run;PRF25.to=setTimeout(()=>{if(PRF25.on&&PRF25.run===run)prfStop25();},PRF25.dur+1500);try{msg('⏱ Profil: '+(PRF25.dur/1000)+' sn ölçülüyor, normal oyna');}catch(e){}return true;}
function prfStop25(silent=false){if(!PRF25.on)return;PRF25.on=false;clearTimeout(PRF25.to);clearTimeout(PRF25.stopSoon);PRF25.stopSoon=null;const el=Math.max(1,performance.now()-PRF25.t0);
 for(const n in PRF25.orig.fn){try{eval(n+'=PRF25.orig.fn[n]');}catch(e){}}
 for(let i=0;i<PRF25.orig.x.length;i++)XTICK[i]=PRF25.orig.x[i];
 try{if(PRF25.mo)PRF25.mutations(PRF25.mo.takeRecords());}catch(e){}try{if(PRF25.mo)PRF25.mo.disconnect();}catch(e){}PRF25.mo=null;PRF25.mutations=null;try{renderer.render=PRF25.rr;}catch(e){}
 let heap=0;try{heap=performance.memory?(performance.memory.usedJSHeapSize-PRF25.heap0):0;}catch(e){}
 const fr=Math.max(1,PRF25.fr),sec=el/1000;
 const rows=Object.entries(PRF25.T).sort((a,b)=>b[1]-a[1]).slice(0,18).map(([k,v])=>[k,v/fr,v/Math.max(1,PRF25.N[k]),PRF25.N[k]]);
 let xt=0;for(const k in PRF25.T)if(k[0]==='X')xt+=PRF25.T[k];
 const ri={calls:Math.round(PRF25.calls/fr),triangles:Math.round(PRF25.tris/fr)};let q='';try{q=(typeof QL!=='undefined'&&QL?'LOW':typeof HIGH!=='undefined'&&HIGH?'HIGH':'MID');}catch(e){}
 const R={ua:navigator.userAgent.slice(0,120),q,lv:FGOV.lv,dpr:+renderer.getPixelRatio().toFixed(2),tx:(typeof TX12!=='undefined'&&TX12.q)?TX12.q.value:null,fx:typeof FX13!=='undefined'?FX13.max:null,
  fps:+(PRF25.fr/sec).toFixed(1),long20:PRF25.long20,long33:PRF25.long33,worst:Math.round(PRF25.worst),xtick:+(xt/fr).toFixed(2),xn:XTICK.length,
  calls:ri.calls,tris:ri.triangles,dom:+(PRF25.mut/sec).toFixed(1),domTop:Object.entries(PRF25.mutK).sort((a,b)=>b[1]-a[1]).slice(0,5).map(([k,v])=>k+'×'+v).join(' '),
  heap:heap?Math.round(heap/1024)+' KB':'—',zone:(Z&&Z.kind)||'?',en:Z&&Z.enemies?Z.enemies.length:0,zl:PRF25.zl.map(z=>z[0]+' '+z[1]+'ms').join(', '),rows};
 if(!silent){PRF25.lastR=R;prfShow25(R);}return R;}
function prfText25(R){let s=`Ashbelow profil · ${new Date().toISOString().slice(0,16)} · KMVER ${typeof KMVER!=='undefined'?KMVER:'?'}\n${R.ua}\nkalite ${R.q} · FGOV.lv ${R.lv} · DPR ${R.dpr} · TX12.q ${R.tx} · FX13.max ${R.fx}\n`+
 `FPS ${R.fps} · >20ms ${R.long20} kare · >33ms ${R.long33} kare · en kötü ${R.worst} ms\nçizim çağrısı ${R.calls} · üçgen ${R.tris} · XTICK ${R.xn} kanca ${R.xtick} ms/kare\n`+
 `DOM değişimi ${R.dom}/sn (${R.domTop}) · yığın artışı ${R.heap} · bölge ${R.zone} · düşman ${R.en}\nbölge yükleme: ${R.zl||'—'}\n`;
 for(const r of R.rows)s+=`${r[1].toFixed(3)} ms/kare  ${r[2].toFixed(3)} ms/çağrı ×${r[3]}  ${r[0]}\n`;return s;}
function prfShow25(R){const t=prfText25(R);
 modal(`<div class="rcw prf25"><small>PERFORMANS PROFİLİ</small><h3>${R.fps} FPS · en kötü kare ${R.worst} ms</h3><span>${R.calls} çizim çağrısı · XTICK ${R.xtick} ms/kare · DOM ${R.dom}/sn</span><pre>${esc(t)}</pre><div class="row"><button class="btn pri" data-prf25="copy">Kopyala</button><button class="btn" data-prf25="again">Yeniden ölç</button><button class="btn" data-prf25="close">Kapat</button></div></div>`,
 o=>{o.querySelectorAll('[data-prf25]').forEach(b=>b.onclick=()=>{const a=b.dataset.prf25;if(a==='copy'){try{navigator.clipboard.writeText(t).then(()=>msg('Panoya kopyalandı'),()=>msg('Kopyalanamadı'));}catch(e){}}
  else if(a==='again'){modalClose();setTimeout(()=>prfStart25(10),400);}else modalClose();});});}
{const st=document.createElement('style');st.textContent='.prf25 pre{max-height:46vh;overflow:auto;text-align:left;font:11px/1.35 ui-monospace,monospace;white-space:pre-wrap;background:#0008;padding:8px;border-radius:6px;color:#e8dcc4;user-select:text;-webkit-user-select:text}';document.head.appendChild(st);}
{const _sh=setHTML;setHTML=function(){return _sh.apply(this,arguments)+`<div class="li"><span>Performans profili (FPS ölçümü, 10 sn)</span><button class="btn sm" data-prf25s="1">Ölç</button></div><div class="li"><span>Öğrenilen kalite kademesi${(()=>{try{const v=localStorage.getItem('km_fg25');return v!=null?' ('+v+')':''}catch(e){return''}})()}</span><button class="btn sm" data-fgl25="1">${SET.fgl25===false?'Kapalı':'Açık'}</button></div>`;};}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-prf25s],[data-fgl25]');if(!b)return;
 if(b.dataset.prf25s){try{closePanel();}catch(x){try{renderPanel();}catch(y){}}setTimeout(()=>prfStart25(10),350);}
 else{SET.fgl25=SET.fgl25===false;if(SET.fgl25===false)try{localStorage.removeItem('km_fg25');}catch(x){}saveSet();renderPanel();}});
try{if(/[?&]prof\b/.test(location.search)){const w=setInterval(()=>{if(typeof MODE!=='undefined'&&MODE==='play'&&P){clearInterval(w);setTimeout(()=>prfStart25(10),3000);}},500);}}catch(e){}
/* ---- C3 öğrenilen kademe ---- */
const FGL25={applied:false,playT:0,saved:false};
XTICK.push(dt=>{if(SET.fgl25===false)return;
 if(!FGL25.applied){FGL25.applied=true;try{const v=+localStorage.getItem('km_fg25');if(v>0&&v<=2&&FGOV.lv<v){FGOV.lv=v;FGOV.lockUp=performance.now()+15000;fgApply();}}catch(e){}}
 if(FGL25.saved||document.hidden)return;FGL25.playT+=dt;if(FGL25.playT>45){FGL25.saved=true;try{localStorage.setItem('km_fg25',String(Math.min(2,FGOV.lv)));}catch(e){}}});
