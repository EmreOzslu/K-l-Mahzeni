/* ===== 632 · Kare süresi tezgâhı (P101, P103, P108, P113, P119, P123, P124, P144) =====
 Varsayılan KAPALI: kapalıyken kare başına iş yok, sarmalayıcı yok, dinleyici yok. Açmak: adres ?kare (oyuna girince 15 sn ölçer, CSV indirir)
 ya da tools/perf101/tezgah.py (CI/yerel Chromium). Ölçüm yalnız bu sekmede kalır: ağ yok, kayıt yok, kişi verisi yok (P124/P144).
 Kare = ham rAF aralığı (sunum) + loop içi işlemci süresi; aşamalar: mantık (oyun güncellemeleri), hazırlık (efekt/ışık/kamera/görsel),
 DOM (etiket, HUD, gün-gece, minimap), çizim (render: matris + GL gönderimi). Kaçan yenileme = aralık > 1,5 × ekran aralığı; ardışık en uzun dizi raporlanır.
 GPU (P103): EXT_disjoint_timer_query_webgl2 varsa render başına sorgu; disjoint olan ölçüm atılır, yoksa "ölçülemedi" yazılır (tahmin üretilmez).
 Bölge (P108): enterFloor/goTown/switchZone çağrısı, eşzamanlı kurulum süresi, ilk çizilen kare ve sonraki 10 kare. Bellek (P113): renderer.info.
 Girdi (P119): tuş/dokunma → kabul edilen beceri (ON 'skill') → ilk çizim. Mana/bekleme reddi örneğe girmez, ayrı sayılır.
 Ses (P123): decodeAudioData süresi ve eşzamanlı çözme tepe sayısı. Kendi maliyeti (P124) rapora girer. */
const KO632={on:false,v:1,N:36000,i:0,t0:0,last:0,refresh:1000/60,stage:'',tag:'',
 dt:null,cpu:null,lg:null,pr:null,dm:null,rd:null,gp:null,st:null,cur:null,
 own:0,orig:null,zones:[],zoneOpen:null,inp:[],inpPend:[],inpRej:0,inpCancel:0,inpOverflow:0,acc:null,aud:{n:0,ms:[],live:0,peak:0},gpu:{ok:false,why:'',q:[],ext:null,gl:null,drop:0},
 mem:[],heap:{n:0,max:0,prev:0,drops:0},stages:[],last10:null,last:null};
const KO632_GRP={lg:['updatePlayer','updateFlow','updateEnemies','updateAllies','updateOrbits','updateProj','updateTele','updateHaz','updateEvents','updateTimers','updatePickups','updateDebris','updateDecals','ambTick'],
 pr:['updateZoneAnim','updateFx','updateLights','updateCamera','updatePlayerVisual'],
 dm:['updateLabels','updateDN','hud','drawMap'],rd:['render']};
function koNow632(){return performance.now();}
/* yüzdelik: sıralı kopyada en yakın sıra (perf_compare60 ile aynı tanım: ceil(n*p)-1) */
function koPct632(a,p){const n=a.length;if(!n)return null;const s=Array.from(a).sort((x,y)=>x-y);return +s[Math.max(0,Math.ceil(n*p)-1)].toFixed(3);}
function koStats632(a){const n=a.length;if(!n)return{n:0};let sum=0,mx=0;for(const v of a){sum+=v;if(v>mx)mx=v;}
 const sorted=Array.from(a).sort((x,y)=>x-y),q=p=>+sorted[Math.ceil(n*p)-1].toFixed(3);
 return{n,p50:q(.5),p95:q(.95),p99:q(.99),max:+mx.toFixed(3),mean:+(sum/n).toFixed(3)};}
/* ardışık kaçan yenileme: aralık/ekran aralığı - 1 kare kaçtı sayılır; en uzun kesintisiz dizi */
function koMiss632(a,ref){let run=0,best=0,miss=0;for(const v of a){const k=Math.max(0,Math.round(v/ref)-1);if(v>ref*1.5){miss+=k;run+=k;if(run>best)best=run;}else run=0;}return{missed:miss,maxRun:best};}
/* P144: rapora giren her yazı süzülür; e-posta, uzun anahtar/jeton, adres ve yol parçası kalmaz */
function koRedact632(s){s=String(s==null?'':s);return s.replace(/[\w.+-]+@[\w-]+(\.[\w-]+)+/g,'[e-posta]').replace(/\b(?:eyJ[\w-]{8,}\.[\w-]{8,}\.[\w-]*|[A-Za-z0-9_-]{32,})\b/g,'[anahtar]')
 .replace(/https?:\/\/\S+/g,'[adres]').replace(/(?:\/[\w.-]+){3,}/g,'[yol]').slice(0,120);}
function koAlloc632(){const N=KO632.N;for(const k of ['dt','cpu','lg','pr','dm','rd','gp'])KO632[k]=new Float32Array(N);KO632.st=new Uint16Array(N);}
function koWrapGroup632(key){const names=KO632_GRP[key];for(const n of names){let f;try{f=eval(n);}catch(e){continue;}if(typeof f!=='function'||f.__ko632)continue;
 const g=function(){const t=koNow632();try{return f.apply(this,arguments);}finally{KO632.cur[key]+=koNow632()-t;if(key==='rd')KO632.cur.r=1;}};g.__ko632=1;KO632.orig.push([n,f,g]);try{eval(n+'=g');}catch(e){}}}
/* PA/PN (parçacık havuzları) nesne yöntemi: hazırlık grubuna */
function koWrapObj632(o,m,key){if(!o||typeof o[m]!=='function'||o[m].__ko632)return;const f=o[m];const g=function(){const t=koNow632();try{return f.apply(this,arguments);}finally{KO632.cur[key]+=koNow632()-t;}};g.__ko632=1;o[m]=g;KO632.orig.push([o,m,f,g]);}
function koGpuInit632(){const G=KO632.gpu;G.q=[];G.drop=0;try{const gl=renderer.getContext();G.gl=gl;const x=gl.getExtension&&gl.getExtension('EXT_disjoint_timer_query_webgl2');
 if(!x||typeof gl.createQuery!=='function'){G.ok=false;G.why='EXT_disjoint_timer_query_webgl2 yok';return;}G.ext=x;G.ok=true;G.why='';}catch(e){G.ok=false;G.why='bağlam okunamadı';}}
/* bekleyen GPU sorgularını oku; disjoint (saat kayması, güç durumu) olursa tüm bekleyenler atılır */
function koGpuPoll632(){const G=KO632.gpu;if(!G.ok||!G.q.length)return;const gl=G.gl,x=G.ext;let dis=false;try{dis=!!gl.getParameter(x.GPU_DISJOINT_EXT);}catch(e){}
 if(dis){for(const q of G.q)try{gl.deleteQuery(q.q);}catch(e){}G.drop+=G.q.length;G.q=[];return;}
 while(G.q.length){const q=G.q[0];let ready=false;try{ready=gl.getQueryParameter(q.q,gl.QUERY_RESULT_AVAILABLE);}catch(e){}if(!ready)break;G.q.shift();
  try{const ns=gl.getQueryParameter(q.q,gl.QUERY_RESULT);if(!Number.isFinite(ns)||ns<=0)G.drop++;else if(q.i<KO632.N)KO632.gp[q.i]+=ns/1e6;}catch(e){G.drop++;}finally{try{gl.deleteQuery(q.q);}catch(e){}}}}
function koExpireInput632(K,now){while(K.inpPend.length&&now-K.inpPend[0].ts>500){K.inpPend.shift();K.inpRej++;}}
function koStart632(o){o=o||{};if(KO632.on)return false;if(typeof MODE==='undefined')return false;const K=KO632;
 if(!K.dt)koAlloc632();K.on=true;K.i=0;K.t0=koNow632();K.last=0;K.own=0;K.orig=[];K.zones=[];K.zoneOpen=null;K.zoneDepth=0;K.inp=[];K.inpPend=[];K.inpRej=0;K.inpCancel=0;K.inpOverflow=0;K.acc=null;
 K.visDoc=typeof document!=='undefined'?document:null;K.onVisibility=()=>{K.last=0;};K.visDoc?.addEventListener('visibilitychange',K.onVisibility);
 K.aud={n:0,ms:[],live:0,peak:0};K.mem=[];K.heap={n:0,max:0,prev:0,drops:0};K.stages=o.stage?[{name:koRedact632(o.stage),i:0}]:[];K.stage=o.stage||'';K.tag=koRedact632(o.tag||'');K.last10=null;
 const hz=typeof HZ64!=='undefined'?HZ64.disp:0;K.refresh=Number.isFinite(o.refresh)&&o.refresh>0?o.refresh:Number.isFinite(hz)&&hz>0?1000/hz:1000/60;K.cur={lg:0,pr:0,dm:0,rd:0,r:0};K.skip=0;K.inFrame=false;K.gp.fill(0);
 for(const k of Object.keys(KO632_GRP))koWrapGroup632(k);try{koWrapObj632(PA,'update','pr');koWrapObj632(PN,'update','pr');}catch(e){}
 /* çizim: GPU sorgusu render çevresinde */
 koGpuInit632();if(K.gpu.ok){const f=render;const g=function(){const G=K.gpu,gl=G.gl;let q=null;if(K.inFrame&&K.i<K.N&&G.q.length>=48)G.drop++;else if(K.inFrame&&K.i<K.N)try{q=gl.createQuery();gl.beginQuery(G.ext.TIME_ELAPSED_EXT,q);}catch(e){if(q)try{gl.deleteQuery(q);}catch(_){}q=null;G.drop++;}
   try{return f.apply(this,arguments);}finally{if(q){try{gl.endQuery(G.ext.TIME_ELAPSED_EXT);G.q.push({q,i:K.i});}catch(e){G.drop++;try{gl.deleteQuery(q);}catch(_){} }}}};g.__ko632=1;K.orig.push(['render',f,g]);try{eval('render=g');}catch(e){}}
 /* kare: en dış sarmalayıcı (tüm diğer loop katmanlarından sonra kurulur, ölçüm bitince söküler) */
 {const f=loop;const g=function(now){const C=K.cur;C.lg=C.pr=C.dm=C.rd=C.r=0;const a=koNow632();let r;const visible=!K.visDoc?.hidden;K.inFrame=visible;try{r=f.apply(this,arguments);}finally{K.inFrame=false;}const b=koNow632();if(visible)koFrame632(now,a,b);return r;};g.__ko632=1;K.orig.push(['loop',f,g]);try{eval('loop=g');}catch(e){}}
 /* bölge kurulumları (P108) */
 for(const n of ['enterFloor','goTown','switchZone']){let f;try{f=eval(n);}catch(e){continue;}if(typeof f!=='function')continue;
  const g=function(){const outer=K.zoneDepth++===0;let ok=false;
   if(outer){koZoneEnd632('yeni-gecis');K.zoneOpen={fn:n,t:koNow632(),setup:0,first:null,ten:[],arg:typeof arguments[0]==='number'?arguments[0]:null};}
   try{const r=f.apply(this,arguments);ok=true;return r;}finally{K.zoneDepth--;if(outer&&K.zoneOpen){K.zoneOpen.setup=koNow632()-K.zoneOpen.t;K.zoneOpen.wait=1;if(!ok)koZoneEnd632('kurulum-hatasi');}}};g.__ko632=1;K.orig.push([n,f,g]);try{eval(n+'=g');}catch(e){}}
 /* girdi (P119): olay alındı → kabul (ON skill) → ilk çizim */
 K.onKey=e=>{if(e.repeat)return;K.inpPend.push({ts:e.timeStamp||koNow632(),kind:e.type==='keydown'?'tus':'dokunma',pointer:e.type==='pointerdown'?e.pointerId:null});if(K.inpPend.length>8){K.inpPend.shift();K.inpOverflow++;}};
 K.onCancel=e=>{if(!Number.isInteger(e.pointerId))return;for(let i=K.inpPend.length-1;i>=0;i--)if(K.inpPend[i].pointer===e.pointerId){K.inpPend.splice(i,1);K.inpCancel++;}};
 K.onBlur=()=>{K.inpCancel+=K.inpPend.length;K.inpPend.length=0;};
 addEventListener('pointercancel',K.onCancel,true);addEventListener('blur',K.onBlur);
 addEventListener('keydown',K.onKey,true);addEventListener('pointerdown',K.onKey,true);
 try{ON.add('skill',idx=>{const now=koNow632();koExpireInput632(K,now);const p=K.inpPend.shift();if(p&&!K.acc)K.acc={ts:p.ts,kind:p.kind,acc:now,idx,cls:typeof P!=='undefined'&&P?P.cls:null};},-1000,'ko632');}catch(e){}
 /* ses (P123) */
 try{const C=(window.BaseAudioContext||window.AudioContext);if(C&&C.prototype.decodeAudioData&&!C.prototype.decodeAudioData.__ko632){const f=C.prototype.decodeAudioData;
  const g=function(buf,ok,bad){const t=koNow632(),aud=K.aud;let pending=true;aud.live++;if(aud.live>aud.peak)aud.peak=aud.live;const done=()=>{if(!pending)return;pending=false;aud.live=Math.max(0,aud.live-1);aud.n++;if(aud.ms.length<500)aud.ms.push(koNow632()-t);};
   try{return f.call(this,buf,b=>{done();ok&&ok(b);},err=>{done();bad&&bad(err);});}catch(e){if(pending){pending=false;aud.live=Math.max(0,aud.live-1);}throw e;}};g.__ko632=1;C.prototype.decodeAudioData=g;K.orig.push([C.prototype,'decodeAudioData',f,g]);}}catch(e){}
 koMem632('basla');return true;}
function koFrame632(now,a,b){const K=KO632;if(!K.on)return;const o0=koNow632();
 /* kare sınırlayıcının atladığı rAF turları (çizim yok) kare sayılmaz; aralık bir önceki çizilen kareden ölçülür */
 if(!K.cur.r){K.skip=(K.skip||0)+1;K.own+=koNow632()-o0;return;}const i=K.i;
 if(i<K.N){K.dt[i]=K.last?now-K.last:0;K.cpu[i]=b-a;K.lg[i]=K.cur.lg;K.pr[i]=K.cur.pr;K.dm[i]=K.cur.dm;K.rd[i]=K.cur.rd;K.st[i]=K.stages.length;}
 const gap=K.last?now-K.last:0;K.cur.lg=K.cur.pr=K.cur.dm=K.cur.rd=K.cur.r=0;K.last=now;K.i++;
 const Z0=K.zoneOpen;if(Z0&&Z0.wait){if(Z0.first==null){Z0.first=b-Z0.t;Z0.fi=i;}else if(gap>0){Z0.ten.push(+gap.toFixed(2));if(Z0.ten.length>=10){koZoneEnd632('tamam');koMem632('bolge');}}}
 if(K.acc){const s=K.acc;K.acc=null;K.inp.push({kind:s.kind,cls:s.cls,idx:s.idx,kabul:+(s.acc-s.ts).toFixed(2),sunum:+(b-s.ts).toFixed(2)});}
 koExpireInput632(K,a);
 if(!(i%30)){koGpuPoll632();try{const m=performance.memory;if(m){const h=K.heap,v=m.usedJSHeapSize;if(h.n&&v<h.prev-1048576)h.drops++;h.max=h.n?Math.max(h.max,v):v;h.prev=v;h.n++;}}catch(e){}}
 K.own+=koNow632()-o0;}
function koZoneEnd632(reason){const K=KO632,z=K.zoneOpen;if(z){z.reason=reason;K.zones.push(z);K.zoneOpen=null;}}
function koMem632(why){try{const m=renderer.info.memory,pg=renderer.info.programs;let buffer=null;
 try{const gl=renderer.getContext(),w=gl?.drawingBufferWidth,h=gl?.drawingBufferHeight;if(!gl?.isContextLost?.()&&Number.isInteger(w)&&Number.isInteger(h)&&w>0&&h>0)buffer={w,h};}catch(e){}
 KO632.mem.push({why,t:+(koNow632()-KO632.t0).toFixed(0),geo:m.geometries,tex:m.textures,prog:pg?pg.length:null,cizimTamponu:buffer,zone:typeof Z!=='undefined'&&Z?(Z.kind+(Z.floor!=null?':'+Z.floor:'')):''});}catch(e){}}
/* aşama etiketi: tezgâh rota adımlarını ayırır (kale/mahzen1/mahzen5) */
function koStage632(name){const K=KO632;if(!K.on)return;K.stages.push({name:koRedact632(name),i:K.i});K.stage=name;}
/* Ölçüm biterken henüz hazır olmayan GPU sorguları sahte süreye çevrilmez. */
function koGpuStop632(){
 koGpuPoll632();const G=KO632.gpu,gl=G.gl,pending=G.q.splice(0);
 for(const entry of pending)try{gl?.deleteQuery(entry.q);}catch(e){}
 G.drop+=pending.length;
}
function koStop632(){const K=KO632;if(!K.on)return null;koGpuStop632();koZoneEnd632('olcum-bitti');
 for(let j=K.orig.length-1;j>=0;j--){const r=K.orig[j];try{if(r.length===3){const [n,f,g]=r;if(eval(n)===g)eval(n+'=f');}else{const [o,m,f,g]=r;if(o[m]===g)o[m]=f;}}catch(e){}}
 K.visDoc?.removeEventListener('visibilitychange',K.onVisibility);K.visDoc=null;
 removeEventListener('pointercancel',K.onCancel,true);removeEventListener('blur',K.onBlur);
 removeEventListener('keydown',K.onKey,true);removeEventListener('pointerdown',K.onKey,true);try{ON.off('skill','ko632');}catch(e){}
 koMem632('bitis');K.on=false;const R=koReport632();K.lastR=R;return R;}
/* rapor: aşama başına özet; ilk kare (her aşamanın 0. karesi geçiş karesidir) ayrı tutulur */
function koReport632(){const K=KO632,n=Math.min(K.i,K.N),bounds=K.stages.length?K.stages.map((s,j)=>({name:s.name,a:Math.min(n,s.i),b:j+1<K.stages.length?Math.min(n,K.stages[j+1].i):n})):[{name:K.stage||'tum',a:0,b:n}];
 if(bounds.length&&bounds[0].a>0)bounds.unshift({name:'',a:0,b:bounds[0].a});
 const sec=(arr,a,b)=>Array.from(arr.subarray(Math.min(a+1,b),b));
 const stages=bounds.map(B=>{const dt=sec(K.dt,B.a,B.b).filter(v=>v>0),gp=sec(K.gp,B.a,B.b).filter(v=>v>0);
  return{asama:B.name,kare:dt.length,aralik:koStats632(dt),islemci:koStats632(sec(K.cpu,B.a,B.b)),mantik:koStats632(sec(K.lg,B.a,B.b)),hazirlik:koStats632(sec(K.pr,B.a,B.b)),
   dom:koStats632(sec(K.dm,B.a,B.b)),cizim:koStats632(sec(K.rd,B.a,B.b)),gpu:gp.length?koStats632(gp):null,
   ust16:dt.filter(v=>v>16.67).length,ust33:dt.filter(v=>v>33.3).length,ust50:dt.filter(v=>v>50).length,kacan:koMiss632(dt,K.refresh),gecisKaresi:B.a<B.b?+(K.dt[B.a]||0).toFixed(2):null};});
 const ownPer=K.i?K.own/K.i:0,hs=K.heap;
 let gpuCount=0;for(let i=0;i<n;i++)if(K.gp[i]>0)gpuCount++;
 let gpuName='';try{gpuName=typeof HZ64!=='undefined'?HZ64.gpu:'';}catch(e){}
 return{surum:typeof KMVER!=='undefined'?KMVER:'',etiket:K.tag,ekranAraligi:+K.refresh.toFixed(3),kareSayisi:n,toplamCizimKaresi:K.i,atlananTur:K.skip||0,
  olcumMaliyeti:{toplamMs:+K.own.toFixed(2),kareBasiMs:+ownPer.toFixed(4)},
  gpu:{olculdu:gpuCount>0,ornek:gpuCount,neden:gpuCount?'':K.gpu.why||'Geçerli GPU örneği yok',atilan:K.gpu.drop,cizici:koRedact632(gpuName).slice(0,80),yazilim:/SwiftShader|llvmpipe|Software/i.test(gpuName)},
  asamalar:stages,bolgeler:K.zones.map(z=>({fn:z.fn,arg:z.arg,kurulumMs:+z.setup.toFixed(1),ilkKareMs:z.first==null?null:+z.first.toFixed(1),onKare:z.ten.slice(),durum:z.reason})),
  bellek:K.mem.map(m=>({...m,cizimTamponu:m.cizimTamponu?{...m.cizimTamponu}:null})),yigin:{ornek:hs.n,tepeMB:hs.n?+(hs.max/1048576).toFixed(1):null,gcTahmini:hs.drops,not:'yığın düşüşü >1 MB = tahmini GC'},
  girdi:{ornek:K.inp.map(x=>({...x})),reddedilen:K.inpRej,iptal:K.inpCancel,kuyrukTasma:K.inpOverflow,kabul:koStats632(K.inp.map(x=>x.kabul)),sunum:koStats632(K.inp.map(x=>x.sunum))},
  ses:{cozulen:K.aud.n,ms:koStats632(K.aud.ms),eszamanliTepe:K.aud.peak}};}
function koCsv632(){const K=KO632,n=Math.min(K.i,K.N),names=K.stages.map(({name})=>/[",\r\n]/.test(name)?'"'+name.replace(/"/g,'""')+'"':name);const L=['kare,asama,aralik_ms,islemci_ms,mantik_ms,hazirlik_ms,dom_ms,cizim_ms,gpu_ms'];
 for(let i=0;i<n;i++){const s=K.st[i]?(names[K.st[i]-1]||''):'';L.push([i,s,K.dt[i].toFixed(3),K.cpu[i].toFixed(3),K.lg[i].toFixed(3),K.pr[i].toFixed(3),K.dm[i].toFixed(3),K.rd[i].toFixed(3),K.gp[i]?K.gp[i].toFixed(3):''].join(','));}
 return L.join('\n');}
window.KO632={get on(){return KO632.on;},start:koStart632,stop:koStop632,stage:koStage632,csv:koCsv632,report:koReport632,pct:koPct632,stats:koStats632,miss:koMiss632,redact:koRedact632};
/* ?kare: oyuna girince 15 sn ölç, CSV + JSON indir (yalnız bu cihazda, gönderim yok) */
try{if(/[?&]kare\b/.test(location.search)){const w=setInterval(()=>{if(typeof MODE==='undefined'||MODE!=='play')return;clearInterval(w);
 setTimeout(()=>{koStart632({stage:typeof Z!=='undefined'&&Z?Z.kind:'oyun',tag:'?kare'});setTimeout(()=>{const R=koStop632();if(!R)return;
  const dl=(name,txt,type)=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([txt],{type}));a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove();},2000);};
  const stamp=new Date().toISOString().replace(/[:.]/g,'-');dl('km-kare-'+stamp+'.csv',koCsv632(),'text/csv');dl('km-kare-'+stamp+'.json',JSON.stringify(R,null,1),'application/json');console.log('KO632',R);},15000);},2500);},500);}}catch(e){}
