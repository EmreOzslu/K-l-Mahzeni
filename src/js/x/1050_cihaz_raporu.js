/* V10 C1 — opt-in 15 s device report. X632 is the sole sampler; no frame hook,
   timer, network request or device inspection before the player presses Start. */
const CIHAZ1050=(()=>{
 const D=document, duration=15000, tr=(a,b)=>T16(a,b);
 let active=null,card=null,report=null;
 const finite=(v,lo=0,hi=1e9)=>typeof v==='number'&&Number.isFinite(v)&&v>=lo&&v<=hi?+v.toFixed(3):null;
 const stats=v=>{const n=finite(v?.n,0,36000);return {n:n||0,p50:finite(v?.p50),p95:finite(v?.p95),p99:finite(v?.p99),max:finite(v?.max),mean:finite(v?.mean)};};
 const missed=v=>({missed:finite(v?.missed),maxRun:finite(v?.maxRun)});
 // Browser family/category is an inference, not hardware attestation. The raw
 // UA is NEVER included (nor screen pixels, hardware/GPU name, ID or timestamp).
 function category(n){
  const ua=String(n.userAgent||''),ipad=/iPad/i.test(ua)||(/Macintosh/i.test(ua)&&n.maxTouchPoints>1);
  const device=ipad?'ipad':/iPhone|iPod/i.test(ua)?'phone-ios':/Android/i.test(ua)?(/Mobile/i.test(ua)?'phone-android':'tablet-android'):/Windows|Macintosh|Linux|CrOS/i.test(ua)&&!/Mobile/i.test(ua)?'pc':'unknown';
  const browser=/KulMahzeniAndroid/i.test(ua)?'android-app':/EdgA?|EdgiOS/i.test(ua)?'edge':/CriOS|Chrome|Chromium/i.test(ua)?'chromium':/FxiOS|Firefox/i.test(ua)?'firefox':/Safari/i.test(ua)?'safari':'other';
  return {device,browser,hardwareVerified:false};
 }
 // Strict output schema, no spread of X632 or environment objects. All text
 // fields are constant enums; arbitrary tag/renderer/character/URL stays local.
 function clean(raw,env){
  const a=raw?.asamalar?.[0]||{},frame=stats(a.aralik),q=a.kalite||{},g=raw?.gpu||{},sparse=frame.n<30,delayed=env.elapsedMs>18000;
  return {schema:'ashbelow-device-report-v1',source:'browser-render-timing',release:/^[a-f0-9]{40}$/.test(env.release||'')?env.release:null,gameVersion:/^b[0-9]{1,4}$/.test(raw?.surum||'')?raw.surum:null,device:env.device,browser:env.browser,hardwareVerified:false,
   scene:env.scene,quality:env.quality,sampleStatus:sparse?(delayed?'sparse-delayed':'sparse'):(delayed?'delayed':'normal'),elapsedMs:finite(env.elapsedMs,0,1e9),refreshIntervalMs:finite(raw?.ekranAraligi,1,1000),
   renderedFrames:finite(raw?.toplamCizimKaresi,0,36000)||0,intervalSamples:frame.n,averageFps:frame.n>0&&frame.mean>0?finite(1000/frame.mean,0,10000):null,
   frameIntervalMs:frame,cpuMs:stats(a.islemci),gameLogicMs:stats(a.mantik),preparationMs:stats(a.hazirlik),domMs:stats(a.dom),renderCpuMs:stats(a.cizim),
   gpuMs:g.olculdu===true?stats(a.gpu):null,gpuSoftware:g.yazilim===true,gpuSamples:finite(g.ornek,0,36000)||0,
   above33ms:finite(a.ust33,0,36000),above50ms:finite(a.ust50,0,36000),missedRefresh:missed(a.kacan),missed60Hz:missed(a.hedef60Kacan),
   canvasDpr:stats(q.tamponDpr),estimatedSceneDpr:stats(q.sahneYaklasikDpr),targetHz:stats(q.hedefHz),sampleCostMs:finite(raw?.olcumMaliyeti?.kareBasiMs),
   inputAcceptedMs:stats(raw?.girdi?.kabul),inputToFirstDrawMs:stats(raw?.girdi?.sunum),audioDecodeMs:stats(raw?.ses?.ms)};
 }
 const el=(tag,text)=>{const e=D.createElement(tag);if(text)e.textContent=text;return e;};
 const button=(label,action)=>{const b=el('button',label);b.type='button';b.className='btn';b.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();action();});return b;};
 function remove(){card?.remove();card=null;report=null;}
 function notice(text){
  card?.remove();card=el('aside');card.id='cihazCard1050';card.setAttribute('aria-label',tr('Cihaz performans raporu','Device performance report'));
  const status=el('p',text);status.setAttribute('role','status');status.setAttribute('aria-live','polite');card.append(status);D.body.append(card);return card;
 }
 function valid(){return MODE==='play'&&!!P&&!P.dead&&!!Z&&!D.hidden&&!PANEL&&!BOON_OPEN&&!D.getElementById('kmWellLoad297')?.getClientRects().length;}
 function finish(s,ok,reason){
  if(active!==s)return;active=null;clearTimeout(s.end);clearInterval(s.check);D.removeEventListener('visibilitychange',s.visibility);window.removeEventListener('pagehide',s.hide);
  let raw=null;try{if(window.KO632.on&&window.KO632.run===s.run)raw=window.KO632.stop({run:s.run,discard:!ok});}catch(e){}
  if(!ok||!raw){notice(reason||tr('Ölçüm tamamlanamadı. Tekrar deneyebilirsin.','Measurement did not complete. Try again.')).append(button(tr('Kapat','Close'),remove));return;}
  const env={...s.env,elapsedMs:performance.now()-s.started};report=clean(raw,env);
  const p=notice(tr('Ölçüm hazır · ','Measurement ready · ')+report.renderedFrames+tr(' çizilen kare · ',' rendered frames · ')+(report.averageFps==null?'—':report.averageFps.toFixed(1)+' FPS')+(report.elapsedMs==null?'':' · '+(report.elapsedMs/1000).toFixed(1)+tr(' sn',' s')));
  if(!report.intervalSamples)p.append(el('small',tr('Kullanılabilir kare aralığı yok; FPS hesaplanmadı.','No usable frame interval; FPS was not calculated.')));
  if(report.sampleStatus!=='normal')p.append(el('small',tr('Tanısal rapor: kare örneği az veya zamanlayıcı gecikti. Bu ölçüm normal 15 saniyelik sonuçla karşılaştırılamaz.','Diagnostic report: few frame samples or delayed timer. Not comparable with a normal 15-second result.')));
  p.append(el('small',tr('Yalnız tarayıcıdaki çizim aralıkları; ekran sunumu ve fiziksel cihaz doğrulaması değildir. Rapor kimliksizdir ve gönderilmedi.','Browser render intervals only; not display presentation or physical-device attestation. Anonymous, not sent.')));
  const data=JSON.stringify(report,null,2),name='ashbelow-device-report.json';let reportFile;
  // One immutable file per result; do not include a device clock timestamp
  // in the transferable File metadata either (JSON already omits it).
  const file=()=>reportFile??=new File([data],name,{type:'application/json',lastModified:0});
  function manual(){let area=p.querySelector('textarea');if(!area){area=el('textarea');area.readOnly=true;area.value=data;area.setAttribute('aria-label',tr('Rapor JSON metni','Report JSON text'));p.append(area);}area.focus();area.select();}
  const actions=el('div');actions.className='cihazActions1050';
  actions.append(button(tr('JSON indir','Download JSON'),()=>{
   let a=null,url=null,scheduled=false;
   try{a=el('a');url=URL.createObjectURL(file());a.href=url;a.download=name;D.body.append(a);a.click();setTimeout(()=>URL.revokeObjectURL(url),10000);scheduled=true;}
   catch(e){manual();}
   finally{try{a?.remove();}catch{}if(url!==null&&!scheduled)try{URL.revokeObjectURL(url);}catch{}}
  }),button(tr('JSON kopyala','Copy JSON'),async()=>{try{if(!navigator.clipboard?.writeText)throw Error();await navigator.clipboard.writeText(data);p.querySelector('[role=status]').textContent=tr('Rapor kopyalandı.','Report copied.');}catch(e){if(p.isConnected)manual();}}));
  try{if(navigator.share&&navigator.canShare?.({files:[file()]}))actions.append(button(tr('Paylaş…','Share…'),async()=>{try{await navigator.share({files:[file()]});}catch(e){if(e?.name!=='AbortError'&&p.isConnected)manual();}}));}catch(e){}
  actions.append(button(tr('Kapat','Close'),remove));p.append(actions);
 }
 function start(e){
  if(active||window.KO632?.on){if(e)e.textContent=tr('Ölçüm zaten sürüyor','Measurement already running');return;}
  if(MODE!=='play'||!P||P.dead||!Z||D.hidden||BOON_OPEN){if(e)e.textContent=tr('Önce oyuna gir','Enter the game first');return;}
  remove();closePanel();
  if(!valid()){notice(tr('Önce yükleme veya açık paneli kapat.','Close the loading screen or open panel first.')).append(button(tr('Kapat','Close'),remove));return;}
  const scene=Z.kind==='dungeon'?'dungeon':Z.kind==='town'?'town':'other',quality=['low','mid','high','ultra','auto'].includes(SET.q)?SET.q:'other';
  const env={...category(navigator),scene,quality,release:D.querySelector('meta[name="km-release"]')?.content},zone=Z,player=P;
  try{if(!window.KO632?.start({stage:'device',tag:'c1'}))throw Error();}catch(x){notice(tr('Ölçüm başlatılamadı.','Could not start measurement.')).append(button(tr('Kapat','Close'),remove));return;}
  const s={env,zone,player,run:window.KO632.run,started:performance.now(),end:0,check:0};active=s;
  const interrupted=()=>finish(s,false,tr('Ölçüm iptal edildi: oyuna dönüp tekrar başlat.','Measurement interrupted: return to play and retry.'));
  s.interrupted=interrupted;s.visibility=()=>{if(D.hidden)interrupted();};s.hide=interrupted;D.addEventListener('visibilitychange',s.visibility);window.addEventListener('pagehide',s.hide);
  notice(tr('15 saniye normal oyna · Ölçüm sürüyor','Play normally for 15 seconds · Measuring')).append(button(tr('İptal','Cancel'),()=>finish(s,false,tr('Ölçüm iptal edildi.','Measurement cancelled.'))));
  s.check=setInterval(()=>{if(!valid()||Z!==zone||P!==player||!window.KO632.on||window.KO632.run!==s.run)interrupted();},250);
  s.end=setTimeout(()=>{if(!valid()||Z!==zone||P!==player||!window.KO632.on||window.KO632.run!==s.run)interrupted();else finish(s,true);},duration);
 }
 const old=setHTML;
 setHTML=function(){return old.apply(this,arguments)+`<div class="li cihazRow1050" data-t14="gorsel"><span>${tr('Cihaz performans raporu · FPS','Device performance report · FPS')}<small>${tr('15 sn oyna; kimliksiz JSON yalnız sende kalır.','Play for 15 s; anonymous JSON stays with you.')}</small></span><button type="button" class="btn" id="cihazStart1050">${tr('Ölçümü başlat','Start measurement')}</button></div>`;};
 const open=openPanel;openPanel=function(){if(active)active.interrupted();return open.apply(this,arguments);};
 const draw=renderPanel;
 renderPanel=function(){const r=draw.apply(this,arguments);if(PANEL==='set'){const b=D.getElementById('cihazStart1050');if(b)b.onclick=()=>start(b);}return r;};
 return true;
})();
