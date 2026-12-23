/* V10 C1: opt-in privacy/unit + real Chromium game UI, no device attestation. */
const fs=require('fs'),path=require('path'),assert=require('node:assert/strict'),http=require('http');
const root=path.resolve(__dirname,'../..'),source=fs.readFileSync(path.join(root,'src/js/x/1050_cihaz_raporu.js'),'utf8');
const unit=Function('document','T16','setHTML','openPanel','renderPanel',source.replace('return true;\n})();','return {category,clean};\n})();')+'\nreturn CIHAZ1050;')({},(a,b)=>a,()=>'',()=>{},()=>{});
const caps=[['Mozilla Macintosh Safari',5,'ipad','safari'],['Mozilla Android Mobile Chrome',1,'phone-android','chromium'],['Mozilla Windows Chrome',0,'pc','chromium'],['Mozilla Android Chrome KulMahzeniAndroid',1,'tablet-android','android-app']];
for(const [ua,touch,d,b] of caps)assert.deepEqual(unit.category({userAgent:ua,maxTouchPoints:touch}),{device:d,browser:b,hardwareVerified:false});
const bad={surum:'private@example.com',etiket:'private@example.com',gpu:{cizici:'DEVICE-SECRET',yazilim:true,olculdu:false},asamalar:[{asama:'secret',aralik:{n:2,mean:20,p95:30},islemci:{mean:NaN}}],girdi:{ornek:[{cls:'SECRET',pointer:123}],kabul:{mean:5}},toplamCizimKaresi:3};
const sanitized=unit.clean(bad,{device:'pc',browser:'chromium',scene:'town',quality:'low',elapsedMs:15000});
assert.equal(sanitized.release,null);assert.equal(sanitized.gameVersion,null);assert.equal(unit.clean({surum:'b1'},{release:'a'.repeat(40)}).release,'a'.repeat(40));assert.equal(unit.clean({surum:'b1'},{}).gameVersion,'b1');assert.equal(sanitized.sampleStatus,'sparse');const empty=unit.clean({toplamCizimKaresi:0,asamalar:[{aralik:{n:0,mean:20}}]},{elapsedMs:15000});assert.equal(empty.sampleStatus,'sparse');assert.equal(empty.renderedFrames,0);assert.equal(empty.averageFps,null);assert.equal(unit.clean(bad,{elapsedMs:24742}).sampleStatus,'sparse-delayed');assert.equal(unit.clean({asamalar:[{aralik:{n:60,mean:20}}]},{elapsedMs:19000}).sampleStatus,'delayed');assert.equal(unit.clean({asamalar:[{aralik:{n:60,mean:20}}]},{elapsedMs:15000}).sampleStatus,'normal');assert.equal(sanitized.averageFps,50);assert.equal(sanitized.inputAcceptedMs.mean,5);assert.equal(sanitized.cpuMs.mean,null);assert.equal(sanitized.gpuMs,null);assert(!/SECRET|private|pointer|cizici|etiket/.test(JSON.stringify(sanitized)));
console.log('PASS category inference incl iPad desktop UA; strict report allowlist; finite stats; no raw input/device data');
if(!process.argv.includes('--browser'))process.exit(0);
const {chromium}=require('playwright');
const html=fs.readFileSync(process.env.KM_C1_HTML||path.join(root,'index.html'),'utf8'),idx=html.lastIndexOf('})();');assert(idx>0);
const injected=(html.slice(0,idx)+'window.qaC1=s=>eval(s);'+html.slice(idx)).replace('</head>','<meta name="km-release" content="'+'a'.repeat(40)+'"></head>');
const mime={'.js':'text/javascript','.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.glb':'model/gltf-binary','.mp3':'audio/mpeg','.json':'application/json','.woff2':'font/woff2'};
const server=http.createServer((req,res)=>{const u=new URL(req.url,'http://localhost');if(u.pathname==='/'){res.setHeader('Content-Type','text/html;charset=utf-8');res.end(injected);return;}const p=path.resolve(root,'.'+u.pathname);if(!p.startsWith(root+'/')||!fs.existsSync(p)||!fs.statSync(p).isFile()){res.statusCode=404;res.end();return;}res.setHeader('Content-Type',mime[path.extname(p)]||'application/octet-stream');fs.createReadStream(p).pipe(res);});
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));const base='http://127.0.0.1:'+server.address().port;
 const browser=await chromium.launch({executablePath:process.env.KM_CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 try{
  const profiles=[{name:'PC',viewport:{width:1152,height:700},userAgent:'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/159.0.0.0 Safari/537.36',expected:'pc'},
   {name:'Android',viewport:{width:851,height:393},isMobile:true,hasTouch:true,userAgent:'Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 Chrome/159.0.0.0 Mobile Safari/537.36',expected:'phone-android'},
   {name:'iPad',viewport:{width:1180,height:820},isMobile:true,hasTouch:true,userAgent:'Mozilla/5.0 (iPad; CPU OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Version/18.0 Mobile/15E148 Safari/604.1',expected:'ipad'}];
  for(const {name,expected,...opts} of profiles){
   if(process.env.KM_C1_PROFILE&&name!==process.env.KM_C1_PROFILE)continue;
   const ctx=await browser.newContext({...opts,deviceScaleFactor:1,acceptDownloads:true,serviceWorkers:'block'});let outbound=[];
   try{await ctx.route('**/*',r=>{if(r.request().url().startsWith(base+'/'))return r.continue();outbound.push(r.request().url());return r.abort();});await ctx.routeWebSocket('**/*',ws=>ws.close());
    const page=await ctx.newPage();const errors=[];page.on('pageerror',e=>errors.push(String(e)));
    await page.addInitScript(()=>{localStorage.setItem('km_ver_seen','b1');localStorage.setItem('km_s1_seen','1');localStorage.setItem('km2set',JSON.stringify({q:'low',sound:false,tut25:false,startLoad473:false}));});
    await page.goto(base+'/?lang=tr',{waitUntil:'domcontentloaded',timeout:90000});await page.waitForFunction(()=>typeof window.qaC1==='function',{timeout:90000});
    const ev=s=>page.evaluate(s=>window.qaC1(s),s);
    await ev(`SET.startLoad473=false;SET.tut25=false;SET.k21cin=false;SHIP176.pass=1;intro27Start=d=>{d?.();return true};startGame(newPlayer('sovalye','PRIVATE_TEST_NAME',0),true);for(const e of document.querySelectorAll(GSEL+',#startO,#slotO,#cmdO,#atl7,#dly5,#s1intro,#kmnew'))if(e.id!=='panel')e.style.setProperty('display','none','important');openPanel('set');window.beforeC1=[loop,render,updateEnemies,enterFloor];true`);
    await page.locator('.ashSettingsNav input').fill('cihaz performans raporu');
    const entry=page.locator('#cihazStart1050');await entry.waitFor({timeout:30000});const box=await entry.boundingBox();assert(box.height>=43,name+' actual target '+box.height);
    assert.equal(await ev('window.KO632.on'),false);assert(await ev('window.beforeC1.every((f,i)=>f===[loop,render,updateEnemies,enterFloor][i])'));
    const gesture=async button=>opts.hasTouch?button.tap():button.click();
    await gesture(entry);await page.locator('#cihazCard1050').waitFor();assert(await ev("PANEL===null&&window.KO632.on&&!!loop.__ko632"));
    // Actual 15s full source render loop on a synthetic local character.
    await page.locator('#cihazCard1050 button',{hasText:'JSON indir'}).waitFor({timeout:90000});assert(!(await ev('window.KO632.on')));assert(await ev('window.beforeC1.every((f,i)=>f===[loop,render,updateEnemies,enterFloor][i])'));
    const [download]=await Promise.all([page.waitForEvent('download'),gesture(page.locator('#cihazCard1050 button',{hasText:'JSON indir'}))]);
    const raw=fs.readFileSync(await download.path(),'utf8'),r=JSON.parse(raw);assert.equal(r.device,expected);assert.equal(r.hardwareVerified,false);assert.equal(r.release,'a'.repeat(40));assert.equal(r.gameVersion,'b1');assert(r.elapsedMs>=14900&&(r.intervalSamples>0?r.averageFps>0:r.averageFps===null),JSON.stringify(r));if(!r.intervalSamples)assert((await page.locator('#cihazCard1050').innerText()).includes('FPS hesaplanmadı'));
    assert.equal(r.sampleStatus,(r.intervalSamples<30?(r.elapsedMs>18000?'sparse-delayed':'sparse'):(r.elapsedMs>18000?'delayed':'normal')));if(r.sampleStatus!=='normal')assert((await page.locator('#cihazCard1050').innerText()).includes('Tanısal rapor'));
    assert(!/PRIVATE_TEST_NAME|Mozilla\/|Windows NT|AppleWebKit|SwiftShader|127\.0\.0\.1/.test(raw));
    assert(!outbound.some(x=>/device.report|cihaz.raporu/i.test(x)));
    if(opts.hasTouch){await page.evaluate(()=>Object.defineProperty(navigator,'clipboard',{configurable:true,value:undefined}));await gesture(page.locator('#cihazCard1050 button',{hasText:'JSON kopyala'}));assert.equal(await page.locator('#cihazCard1050 textarea').inputValue(),raw);}
    console.log('PASS emulated '+name,JSON.stringify({frames:r.renderedFrames,intervals:r.intervalSamples,category:r.device,elapsed:r.elapsedMs,software:r.gpuSoftware,buttonHeight:box.height}));
    // No sample survives opening another panel or cancelling.
    await gesture(page.locator('#cihazCard1050 button',{hasText:'Kapat'}));await ev("openPanel('set')");await page.locator('.ashSettingsNav input').fill('cihaz performans raporu');await gesture(entry);
    await ev("openPanel('inv')");assert(!(await ev('window.KO632.on')));assert(await ev('window.beforeC1.every((f,i)=>f===[loop,render,updateEnemies,enterFloor][i])'));assert.equal(await page.locator('#cihazCard1050 button',{hasText:'JSON indir'}).count(),0);
    assert(!errors.some(x=>/1050|koStart632|koStop632|KO632/.test(x)),errors.join('\n'));
   }finally{await ctx.close();}
  }
 }finally{await browser.close();server.close();}
})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
