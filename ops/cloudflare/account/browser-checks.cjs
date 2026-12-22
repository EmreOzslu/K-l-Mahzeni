const { chromium }=require('playwright');
const assert=require('node:assert/strict');
const {createServer}=require('node:http');
const fs=require('node:fs');
(async()=>{
 const a='a'.repeat(64),b='b'.repeat(64), src=fs.readFileSync(__dirname+'/save-scope.js');
 const s=createServer((req,res)=>{
  if(req.url==='/save-scope.js'){res.writeHead(200,{'Content-Type':'text/javascript'});return res.end(src);}
  if(req.url==='/old'||req.url.startsWith('/signin.html')){res.writeHead(200,{'Content-Type':'text/html'});return res.end('<title>legacy</title>');}
  const scope=req.url==='/a'?a:req.url==='/b'?b:'bad';
  res.writeHead(200,{'Content-Type':'text/html'});
  res.end('<meta name="km-beta-save-scope" content="'+scope+'"><script src="/save-scope.js"></script><script>window.booted=!!window.__kmVerifiedSaveScope;if(window.booted)window.initial=localStorage.getItem("kulmahzeni_e20261213_s0")</script>');
 });
 await new Promise(r=>s.listen(0,'127.0.0.1',r));
 const browser=await chromium.launch({...process.env.KM_CHROME?{executablePath:process.env.KM_CHROME}:{},args:['--no-sandbox']});
 try{
  const p=await browser.newPage(),base='http://127.0.0.1:'+s.address().port,k='kulmahzeni_e20261213_s0';
  await p.goto(base+'/old');await p.evaluate(k=>localStorage.setItem(k,'old-record'),k);
  await p.goto(base+'/a');assert.equal(await p.evaluate(()=>window.booted),true);
  assert.equal(await p.evaluate(()=>window.initial),null);
  await p.evaluate(k=>{const S=localStorage,prior=S.setItem;S.setItem=function(k,v){return prior.apply(this,arguments);};S.setItem(k,'account-a');localStorage['testing']='allowed';},k);
  assert.equal(await p.evaluate(()=>localStorage.length),2);
  assert.equal(await p.evaluate(()=>localStorage.testing),'allowed');
  await p.goto(base+'/b');assert.equal(await p.evaluate(()=>window.initial),null);
  await p.evaluate(k=>localStorage.setItem(k,'account-b'),k);
  await p.goto(base+'/a');assert.equal(await p.evaluate(()=>window.initial),'account-a');
  await p.evaluate(()=>localStorage.clear());
  await p.goto(base+'/b');assert.equal(await p.evaluate(()=>window.initial),'account-b');
  await p.goto(base+'/old');assert.equal(await p.evaluate(k=>localStorage.getItem(k),k),'old-record');
  await p.goto(base+'/bad');await p.waitForURL(base+'/signin.html?session=storage');assert.equal(await p.evaluate(()=>window.booted),undefined);
  console.log('10 real Chromium scope checks passed');
 }finally{await browser.close();s.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
