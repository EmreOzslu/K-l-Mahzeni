/* ROTA260 · V8-01 · Sabit ölçüm rotası ve kare süresi yüzdelikleri
 Profil (PRF25) raporuna p50/p95/p99 kare süresi eklenir (ölçüm açıkken kare başına tek dizi yazımı; kapalıyken iş yok).
 "Ölçüm rotası": kale 10 sn → zindan kat 2 (tohum 55) 10 sn → +40 düşmanlı savaş 10 sn → kaleye dönüş. Rota boyunca oyuncu hasar almaz.
 Her aşama ayrı KMJSON satırı olarak tek dosyada iner; repoya almak: python3 tools/olcum.py dosya.txt "Cihaz" · karşılaştırma: olcum.py --karsilastir a.txt b.txt
 Online oturumda çalışmaz (misafiri/partiyi etkilemesin). Ayarlar → "Ölçüm rotası" ya da adres çubuğunda ?rota */
const ROTA260={buf:new Float32Array(4096),n:0,on:false,st:[],koru:false,spawned:0,sorted:null,timer:null,run:0,profile:null};
function rotaSorted260(){return ROTA260.sorted||(ROTA260.sorted=Array.from(ROTA260.buf.subarray(0,Math.min(ROTA260.n,ROTA260.buf.length))).sort((x,y)=>x-y));}
function rotaPct260(p,a=rotaSorted260()){return a.length?+a[Math.min(a.length-1,Math.floor(p*(a.length-1)))].toFixed(1):0;}
{const _pf=prfFrame25;prfFrame25=function(){const d=_pf.apply(this,arguments);if(typeof d==='number'&&Number.isFinite(d)&&d>=0){if(ROTA260.n<ROTA260.buf.length){ROTA260.buf[ROTA260.n]=d;ROTA260.sorted=null;}ROTA260.n++;}return d;};}
{const _st=prfStart25;prfStart25=function(){const ok=_st.apply(this,arguments);if(ok){ROTA260.n=0;ROTA260.sorted=null;}return ok;};}
{const _sh=prfShow25;prfShow25=function(R){try{if(R&&R.p50==null){const a=rotaSorted260();R.p50=rotaPct260(.5,a);R.p95=rotaPct260(.95,a);R.p99=rotaPct260(.99,a);R.nfr=ROTA260.n;R.sampledFrames=a.length;}}catch(e){}
 if(ROTA260.on){if(ROTA260.profile!==PRF25.run){rotaAbort260(false);return _sh.apply(this,arguments);}if(!rotaValid260()||Z!==ROTA260.zone){rotaAbort260(false);return;}ROTA260.profile=null;ROTA260.st.push(R);rotaLater260(rotaNext260,400);return;}return _sh.apply(this,arguments);};}
{const _pt=prfText25;prfText25=function(R){const s=_pt.apply(this,arguments);if(!R||R.p50==null)return s;const i=s.indexOf('\n',s.indexOf('FPS '));
 const l=`kare süresi p50 ${R.p50} ms · p95 ${R.p95} ms · p99 ${R.p99} ms (${R.sampledFrames??R.nfr}/${R.nfr} kare)`+(R.stage?` · aşama ${R.stage}`:'');return i<0?s+l+'\n':s.slice(0,i+1)+l+'\n'+s.slice(i+1);};}
/* rota sırasında oyuncu hasar almaz; savaşın ölçümü ölümle bölünmesin */
ON.add('hurt',()=>ROTA260.koru&&rotaValid260()&&Z===ROTA260.zone?0:undefined,1000,'rota260');
const ROTA260_ST=[
 {k:'kale',pre:()=>{if(Z!==TOWN)goTown();},wait:3000},
 {k:'zindan',pre:()=>{enterFloor(2,55);},wait:6000},
 {k:'savas',pre:()=>{const ks=Object.keys(ENEMY).filter(k=>!ENEMY[k].boss).slice(0,6);let c=0;for(let i=0;i<40;i++){const a=i*2.4,r=4+(i%6);try{if(spawnEnemy(Z,ks[i%ks.length],P.x+Math.cos(a)*r,P.z+Math.sin(a)*r,i%9===0?2:0))c++;}catch(e){}}ROTA260.spawned=c;},wait:2500}];
function rotaValid260(){return ROTA260.on&&MODE==='play'&&!!P&&P===ROTA260.player&&!P.dead&&!NET.on&&!document.hidden;}
function rotaLater260(f,ms){clearTimeout(ROTA260.timer);const run=ROTA260.run;ROTA260.timer=setTimeout(()=>{if(!ROTA260.on||run!==ROTA260.run)return;ROTA260.timer=null;if(!rotaValid260()){rotaAbort260();return;}f();},ms);}
function rotaAbort260(stop=true){const active=ROTA260.profile===PRF25.run&&PRF25.on;clearTimeout(ROTA260.timer);ROTA260.timer=null;ROTA260.on=false;ROTA260.koru=false;ROTA260.profile=null;ROTA260.zone=null;ROTA260.player=null;ROTA260.run++;if(stop&&active)prfStop25(true);}
function rotaStart260(){if(ROTA260.on||PRF25.on)return false;if(typeof MODE==='undefined'||MODE!=='play'||!P||P.dead||document.hidden)return false;
 if(NET.on){msg(T16('Ölçüm rotası online oturumda çalışmaz','The measurement route does not run online'));return false;}
 ROTA260.on=true;ROTA260.koru=true;ROTA260.player=P;ROTA260.run++;ROTA260.st=[];ROTA260.i=-1;ROTA260.profile=null;msg(T16('Ölçüm rotası: ~45 sn, dokunma','Measurement route: ~45 s, hands off'));rotaNext260();return true;}
function rotaNext260(){if(!rotaValid260()||(ROTA260.i>=0&&Z!==ROTA260.zone)){rotaAbort260();return;}ROTA260.i++;const s=ROTA260_ST[ROTA260.i];
 if(!s){rotaAbort260(false);try{if(Z!==TOWN)goTown();}catch(e){}rotaShow260();return;}
 try{s.pre();}catch(e){rotaAbort260();return;}
 ROTA260.zone=Z;ROTA260.cur=s.k;
 rotaLater260(()=>{if(Z!==ROTA260.zone){rotaAbort260();return;}if(!prfStart25(10)){rotaAbort260();msg(T16('Rota durdu','Route stopped'));return;}ROTA260.profile=PRF25.run;},s.wait);}
document.addEventListener('visibilitychange',()=>{if(ROTA260.on&&document.hidden)rotaAbort260();});
{const _sh2=prfShow25;prfShow25=function(R){if(R&&ROTA260.on&&ROTA260.profile===PRF25.run&&ROTA260.cur)R.stage=ROTA260.cur;return _sh2.apply(this,arguments);};}
function rotaText260(){const S=ROTA260.st,ver=typeof KMVER!=='undefined'?KMVER:'?',t=new Date().toISOString();
 let s=`Ashbelow ölçüm rotası · ${t.slice(0,16)} · KMVER ${ver}\n${navigator.userAgent.slice(0,120)}\n`;
 for(const R of S)s+=`\n== ${R.stage} ==\n`+prfText25(R);
 for(const R of S)s+='KMJSON '+JSON.stringify(Object.assign({},R,{rows:undefined,ver,w:innerWidth,h:innerHeight,t,rota:1}))+'\n';return s;}
function rotaShow260(){const S=ROTA260.st;if(!S.length)return;const txt=rotaText260();
 const li=S.map(R=>`<div class="li"><span>${esc(R.stage||'?')}</span><span>${R.fps} FPS · p95 ${R.p95} ms · p99 ${R.p99} ms · ${R.calls} çağrı</span></div>`).join('');
 modal(`<div class="rcw prf25"><small>${T16('ÖLÇÜM ROTASI','MEASUREMENT ROUTE')}</small><h3>${S.map(R=>R.fps).join(' · ')} FPS</h3>${li}<pre>${esc(txt)}</pre><div class="row"><button class="btn pri" data-r260="dl">${T16('İndir','Download')}</button><button class="btn" data-r260="cp">${T16('Kopyala','Copy')}</button><button class="btn" data-r260="x">${T16('Kapat','Close')}</button></div></div>`,
 o=>{o.querySelectorAll('[data-r260]').forEach(b=>b.onclick=()=>{const a=b.dataset.r260;
  if(a==='dl'){try{const u=URL.createObjectURL(new Blob([txt],{type:'text/plain'})),e=document.createElement('a');e.href=u;e.download='km-rota-'+new Date().toISOString().slice(0,16).replace(/[:T]/g,'-')+'.txt';document.body.appendChild(e);e.click();setTimeout(()=>{URL.revokeObjectURL(u);e.remove();},500);msg(T16('İndirildi · tools/olcum.py ile repoya al','Downloaded'));}catch(e){msg(T16('İndirilemedi','Download failed'));}}
  else if(a==='cp'){try{navigator.clipboard.writeText(txt).then(()=>msg(T16('Panoya kopyalandı','Copied')),()=>msg(T16('Kopyalanamadı','Copy failed')));}catch(e){}}
  else modalClose();});});}
{const _sh=setHTML;setHTML=function(){return _sh.apply(this,arguments)+`<div class="li"><span>${T16('Ölçüm rotası (kale → zindan → savaş, ~45 sn)','Measurement route (town → dungeon → battle, ~45 s)')}</span><button class="btn sm" data-rota260="1">${T16('Koş','Run')}</button></div>`;};}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-rota260]');if(!b)return;try{closePanel();}catch(x){}setTimeout(rotaStart260,350);});
try{if(/[?&]rota\b/.test(location.search)){const w=setInterval(()=>{if(typeof MODE!=='undefined'&&MODE==='play'&&P){clearInterval(w);setTimeout(rotaStart260,3000);}},500);}}catch(e){}
