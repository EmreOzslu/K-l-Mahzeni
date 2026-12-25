/* C9: production switch wiring, no GPU or browser required. 994 remains owner-locked. */
const fs=require('fs'),path=require('path'),assert=require('node:assert/strict'),vm=require('node:vm');
const root=process.env.KM_C9_ROOT||path.resolve(__dirname,'../..');
const read=p=>fs.readFileSync(path.join(root,p),'utf8');
const kal=read('src/js/x/995_kalibrasyon.js'),tempo=read('src/js/x/995_tempo.js');
const code=read('src/js/x/710_golge_avcisi.js'),line=code.split('\n').find(x=>x.startsWith('const acik710='));
assert(line,'real switch helper must exist');
function fixture(search){
 const events=[],persist=[],intervals=[],location={search};
 const ctx={URLSearchParams,location,AKICI706:{on:()=>true,S:{}},HZ64:{gpu:'QA',disp:60},SET:{},
  renderSafe03:false,MODE:'play',GFX69:{lost:false},HIGH:false,MID:true,localStorage:{getItem:()=>null,setItem(){throw Error('unexpected write')}},
  innerWidth:851,innerHeight:393,devicePixelRatio:2,window:{},performance:{now:()=>0},FGOV:{hz:60},
  hzPick64(){this.picked=true;},clamp:(v,a,b)=>Math.max(a,Math.min(b,v)),setInterval(fn,ms){intervals.push([fn,ms]);},
  PERSIST:persist,ON:{add(...args){events.push(args);}},P:{},NET:{on:false},realFloor:()=>true,
  guestNet:()=>false,FEV:{},KSF950:{},document:{hidden:false},PANEL:null};
 vm.createContext(ctx);vm.runInContext(line+'\n'+kal+'\n'+tempo+'\nglobalThis.r={KAL995,TEMPO995};',ctx);
 const K=ctx.r.KAL995,T=ctx.r.TEMPO995;
 const kinds=['w1altar','altar25','rit910','arena499','bet5','dice','sac','statue25'];
 const z={kind:'dungeon',floor:13,seed:31,inter:kinds.map((kind,i)=>({kind,x:i,z:i}))};
 const before=z.inter.slice();T.kur(z);
 const result={kal:K.acik(),intervals:intervals.length,tempo:events.length===1,persist:persist.includes('tempo995'),remaining:z.inter.length,save:!!ctx.P.tempo995};
 if(!result.tempo){assert.deepEqual(z.inter,before);assert.equal(z.tempo995,undefined);assert.equal(ctx.P.tempo995,undefined);const old={n:6,s:{dice:2},g:{'13:31':['dice']}};ctx.P.tempo995=old;const bytes=JSON.stringify(old);T.kur(z);assert.equal(ctx.P.tempo995,old);assert.equal(JSON.stringify(old),bytes);}
 else {assert.equal(z.inter.length,4);assert.equal(z.tempo995.mey.length,2);assert.equal(z.tempo995.paz.length,2);}
 return result;
}
const on={kal:true,intervals:1,tempo:true,persist:true,remaining:4,save:true},
 kalOff={...on,kal:false,intervals:0},tempoOff={...on,tempo:false,persist:true,remaining:8,save:false},both={...tempoOff,kal:false,intervals:0};
for(const [q,expected] of [['',on],['?c995=1',on],['?c995=0',both],['?c995kal=0',kalOff],['?c995tempo=0',tempoOff],
 ['?c995kal=0&c995tempo=0',both],['?c995=0&c995kal=1&c995tempo=1',both],['?c995=1&c995kal=0',kalOff],
 ['?c995tempo=1&c995kal=1',on],['?c994=0',on],['?other=c995tempo%3D0',on],['?c995tempo=01&c995kal=01',on]]){
 assert.deepEqual(fixture(q),expected,q||'(default)');console.log('PASS',q||'default');
}
console.log('12 native-source switch combinations; independent calibration and gameplay tempo preserved.');
// Optional actual assembled-game smoke. No save creation, no real account data.
if(process.argv.includes('--browser'))(async()=>{
 const http=require('node:http'),{chromium}=require('playwright'),web=path.resolve(process.env.KM_C9_WEB||root);
 const mime={'.html':'text/html','.js':'application/javascript','.css':'text/css','.json':'application/json','.png':'image/png','.webp':'image/webp','.mp3':'audio/mpeg','.woff2':'font/woff2'};
 const server=http.createServer((req,res)=>{try{
  const u=new URL(req.url,'http://localhost'),f=path.resolve(web,'.'+(u.pathname==='/'?'/index.html':u.pathname));
  if(!f.startsWith(web+path.sep)||!fs.statSync(f).isFile())throw Error('not found');
  res.setHeader('Content-Type',mime[path.extname(f)]||'application/octet-stream');fs.createReadStream(f).pipe(res);
 }catch(_){res.statusCode=404;res.end();}});
 await new Promise(r=>server.listen(0,'127.0.0.1',r));const url='http://127.0.0.1:'+server.address().port;
 const opts={args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']};if(process.env.KM_CHROMIUM)opts.executablePath=process.env.KM_CHROMIUM;
 let browser;
 try{browser=await chromium.launch(opts);
  for(const [q,expected] of [['',[true,true,true,true,true,true]],['&c995kal=0',[false,true,true,true,true,true]],['&c995tempo=0',[true,false,true,true,true,true]],['&c995=0',[false,false,true,true,true,true]],['&c994=0',[true,true,false,false,false,true]]]){
   const ctx=await browser.newContext({viewport:{width:851,height:393},serviceWorkers:'block'});await ctx.route('**/*',r=>r.request().url().startsWith(url+'/')?r.continue():r.abort());
   const p=await ctx.newPage(),errors=[];p.on('pageerror',e=>errors.push(String(e)));
   await p.addInitScript(()=>{for(const k of ['drawElements','drawArrays','drawElementsInstanced','drawArraysInstanced'])WebGL2RenderingContext.prototype[k]=function(){};});
   await p.goto(url+'/?lang=tr'+q,{waitUntil:'commit'});await p.waitForFunction(()=>typeof document.querySelector('#bNew')?.onclick==='function',undefined,{timeout:60000});
   const out=await p.evaluate(()=>JSON.parse(window.__ev("JSON.stringify([!KAL995.off,acik710(995)&&acik710('995tempo'),AKIS994.AK,FERAH994.on(),document.body.classList.contains('ipek994'),PERSIST.includes('tempo995')])")));
   assert.deepEqual(out,expected,q||'default');assert.deepEqual(errors,[]);console.log('BROWSER PASS',q||'default',out);
   await ctx.close();
  }
 }finally{if(browser)await browser.close();await new Promise(r=>server.close(r));}
})().catch(e=>{console.error(e);process.exitCode=1;});
