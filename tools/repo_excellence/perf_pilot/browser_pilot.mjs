// Loopback only: Lighthouse navigation + Web Vitals title/menu interaction.
// No live URL, user data, persistent profile or source write. Host timings only.
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
import {chromium} from 'playwright-core';
import lighthouse from 'lighthouse';
import {launch} from 'chrome-launcher';
const root=fs.realpathSync(process.argv[2]||'');
const chrome=process.env.KM_CHROMIUM||process.env.CHROME_PATH;
assert(chrome&&fs.statSync(chrome).isFile(),'Set KM_CHROMIUM to a local Chrome executable');
assert(fs.statSync(path.join(root,'index.html')).isFile(),'Supply local repository/build folder');
const modes=process.argv.slice(3);
assert(modes.every(x=>['--lighthouse-only','--vitals-only'].includes(x))&&modes.length<=1,'Unknown mode');
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json','.png':'image/png','.webp':'image/webp','.jpg':'image/jpeg','.jpeg':'image/jpeg','.svg':'image/svg+xml','.woff2':'font/woff2','.mp3':'audio/mpeg','.ogg':'audio/ogg','.wav':'audio/wav','.glb':'model/gltf-binary','.wasm':'application/wasm','.webmanifest':'application/manifest+json'};
const allow=p=>p==='index.html'||p==='sw.js'||p==='manifest.webmanifest'||/^icon-\d+\.png$/.test(p)||/^(assets|vendor|s1)\//.test(p);
const server=http.createServer((req,res)=>{
 try{
  if(!['GET','HEAD'].includes(req.method)){res.writeHead(405).end();return;}
  const raw=decodeURIComponent(new URL(req.url,'http://127.0.0.1').pathname).replace(/^\/+/, '')||'index.html';
  if(!allow(raw)||raw.split('/').includes('..')){res.writeHead(404).end();return;}
  const file=fs.realpathSync(path.resolve(root,raw)),st=fs.statSync(file);
  if(!file.startsWith(root+path.sep)||!st.isFile()){res.writeHead(404).end();return;}
  res.writeHead(200,{'content-type':types[path.extname(file).toLowerCase()]||'application/octet-stream','content-length':st.size,'cache-control':'no-store'});
  if(req.method==='HEAD')res.end();else{const read=fs.createReadStream(file);read.on('error',()=>res.destroy());read.pipe(res);}
 }catch{res.writeHead(404).end();}
});
await new Promise((resolve,reject)=>{server.once('error',reject);server.listen(0,'127.0.0.1',resolve)});
const origin='http://127.0.0.1:'+server.address().port;
const flags=['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-background-networking','--disable-component-update',
  '--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE localhost, EXCLUDE 127.0.0.1','--proxy-server=http://127.0.0.1:9','--proxy-bypass-list=localhost;127.0.0.1'];
const round=v=>typeof v==='number'&&Number.isFinite(v)?Math.round(v*100)/100:null;
const out={schema:'ashbelow-local-browser-pilot-v1',hostOnly:true,presentationFpsVerified:false,physicalDeviceVerified:false,viewport:[851,393],lighthouse:null,webVitals:null};
async function audit(){
 const instance=await launch({chromePath:chrome,chromeFlags:[...flags,'--headless','--hide-scrollbars'],logLevel:'error'});
 try{
  const result=await lighthouse(origin+'/index.html',{port:instance.port,output:'json',logLevel:'error',onlyCategories:['performance'],formFactor:'desktop',
    screenEmulation:{mobile:false,width:851,height:393,deviceScaleFactor:1,disabled:false},throttlingMethod:'provided',maxWaitForLoad:45000});
  assert(result?.lhr&&!result.lhr.runtimeError,'Lighthouse navigation incomplete');
  const lhr=result.lhr;const keys=['first-contentful-paint','largest-contentful-paint','total-blocking-time','cumulative-layout-shift','speed-index'];
  const metrics=Object.fromEntries(keys.map(k=>[k,{value:round(lhr.audits[k]?.numericValue),unit:lhr.audits[k]?.numericUnit??null}]));
  assert(metrics['first-contentful-paint'].value!==null,'FCP missing');
  return {version:lhr.lighthouseVersion,score:round(lhr.categories.performance.score),complete:Number.isFinite(lhr.categories.performance.score)&&Object.values(metrics).every(m=>m.value!==null),metrics,missingMetrics:keys.filter(k=>metrics[k].value===null),warningCount:lhr.runWarnings?.length||0,throttling:'provided',caveat:'Navigation only; software renderer and host CPU, not a game FPS score.'};
 }finally{await instance.kill();}
}
async function vitals(){
 const browser=await chromium.launch({executablePath:chrome,args:flags});
 try{
  const context=await browser.newContext({viewport:{width:851,height:393},deviceScaleFactor:1,serviceWorkers:'block'});
  let blocked=0;await context.route('**/*',route=>{if(route.request().url().startsWith(origin+'/')&&['GET','HEAD'].includes(route.request().method()))return route.continue();blocked++;return route.abort()});
  await context.routeWebSocket('**/*',()=>{blocked++;});
  const page=await context.newPage(),errs=[];page.on('pageerror',()=>errs.push('pageerror'));
  const require=createRequire(import.meta.url);
  const moduleDir=path.dirname(require.resolve('web-vitals'));
  const iife=fs.readFileSync(path.join(moduleDir,'web-vitals.iife.js'),'utf8');
  await page.addInitScript({content:iife+`
    window.__pilotVitals={}; window.__pilotClicks=0;
    document.addEventListener('click',e=>{if(e.isTrusted)window.__pilotClicks++},true);
    for(const n of ['LCP','INP','CLS','FCP','TTFB'])webVitals['on'+n](m=>{
      if(Number.isFinite(m.value))window.__pilotVitals[n]={value:m.value,rating:m.rating};
    },{reportAllChanges:true});
    localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');
  `});
  await page.goto(origin+'/index.html',{waitUntil:'domcontentloaded',timeout:120000});
  const newButton=page.locator('#bNew'),back=page.locator('#cBack'),panel=page.locator('#createO');
  await newButton.waitFor({state:'visible',timeout:60000});
  for(let i=0;i<2;i++){
    await newButton.click({timeout:30000});
    await panel.waitFor({state:'visible',timeout:30000});
    await back.click({timeout:30000});
    await panel.waitFor({state:'hidden',timeout:30000});
  }
  await page.waitForTimeout(1000); // allow EventTiming observer delivery; never synthesize metrics.
  const result=await page.evaluate(()=>({metrics:window.__pilotVitals,trustedClicks:window.__pilotClicks,gameErrors:window.__errs?.length??0}));
  assert(result.trustedClicks>=4&&!errs.length&&!result.gameErrors,'Interaction flow or game error');
  const metrics=Object.fromEntries(Object.entries(result.metrics).map(([k,v])=>[k,{value:round(v.value),rating:v.rating}]));
  assert(metrics.FCP&&metrics.TTFB,'Navigation vitals absent');
  return {metrics,trustedClicks:result.trustedClicks,blockedExternalRequests:blocked,gameErrors:result.gameErrors,
   missingMetrics:['LCP','INP','CLS','FCP','TTFB'].filter(k=>!metrics[k]),caveat:'Trusted local title/character menu clicks; absent metrics remain absent; not user RUM or FPS.'};
 }finally{await browser.close();}
}
try{
 if(!modes.includes('--vitals-only'))out.lighthouse=await audit();
 if(!modes.includes('--lighthouse-only'))out.webVitals=await vitals();
 out.decision=(out.lighthouse&&!out.lighthouse.complete)||(out.webVitals&&out.webVitals.missingMetrics.length)?'INCONCLUSIVE':'DIAGNOSTIC_ONLY';
 console.log(JSON.stringify(out,null,2));
 if(out.decision==='INCONCLUSIVE')process.exitCode=2;
}finally{server.closeAllConnections?.();await new Promise(resolve=>server.close(resolve));}
