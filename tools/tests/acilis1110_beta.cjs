#!/usr/bin/env node
/* Açılış, YAYINLANAN web betası paketinde uçtan uca: gerçek paket + gerçek kayıt sunucusu kodu (saves.mjs), bellekte veritabanı.
   Çalıştır: node tools/tests/acilis1110_beta.cjs [resim klasörü]   (paket: KM_BETA_PACKAGE ya da kendisi kurar) */
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path'),os=require('os'),assert=require('assert/strict'),crypto=require('crypto'),{execFileSync}=require('child_process');
const KOK=path.resolve(__dirname,'../..'),CF=path.join(KOK,'ops/cloudflare'),HESAP='fixture-owner',resim=process.argv[2];
const TIP={'.html':'text/html','.js':'text/javascript','.mjs':'text/javascript','.css':'text/css','.json':'application/json','.svg':'image/svg+xml','.webp':'image/webp','.woff2':'font/woff2'};
(async()=>{
 let paket=process.env.KM_BETA_PACKAGE,gecici=null;
 if(!paket){const o=path.join(CF,'out-beta');assert(!fs.existsSync(o),'ops/cloudflare/out-beta zaten var');
  execFileSync(process.execPath,[path.join(CF,'assemble.mjs'),KOK,path.join(CF,'account'),'0'.repeat(40)],{stdio:['ignore','ignore','inherit']});
  gecici=fs.mkdtempSync(path.join(os.tmpdir(),'km-beta-'));paket=path.join(gecici,'p');fs.cpSync(o,paket,{recursive:true});fs.rmSync(o,{recursive:true});}
 const {createSavesWorker}=await import(path.join(CF,'account/saves.mjs')),satir=new Map(),yaz=[];
 const DB={prepare:q=>({bind:(...a)=>({first:async()=>satir.get(a[1])||null,run:async()=>{const y=q.startsWith('INSERT'),n=y?a[1]:a[2],e=satir.get(n);
  if(y?e:!e||e.rev!==a[3])return{success:true,meta:{changes:0}};satir.set(n,y?{rev:1,data:a[2]}:{rev:e.rev+1,data:a[0]});return{success:true,meta:{changes:1}};}})})};
 const isci=createSavesWorker(async()=>({sub:HESAP,email:'owner@example.test',isAdmin:false}));
 const kapsam=crypto.createHash('sha256').update(HESAP).digest('hex');
 const sayfa=fs.readFileSync(path.join(paket,'index.html'),'utf8').replace('<!--KM_PRIVATE_SAVE_BOOTSTRAP-->',`<meta name="km-beta-save-scope" content="${kapsam}"><meta name="km-beta-save-mode" content="cloud"><script src="/save-scope.js"></script>`);
 const yok=new Set(),srv=http.createServer(async(q,r)=>{const u=new URL(q.url,'http://x'),p=decodeURIComponent(u.pathname);
  if(p==='/'){r.writeHead(200,{'Content-Type':'text/html'});return r.end(sayfa);}
  if(p.startsWith('/api/')){const g=[];for await(const c of q)g.push(c);const kok='http://'+q.headers.host,b=Buffer.concat(g);
   const c=await isci.fetch(new Request(kok+q.url,{method:q.method,headers:q.headers,...(b.length?{body:b}:{})}),{SAVES:DB,ASSETS:{fetch:()=>new Response('',{status:404})}});
   if(q.method==='PUT')yaz.push([c.status,JSON.parse(JSON.parse(b).data||'{}')]);r.writeHead(c.status,Object.fromEntries(c.headers));return r.end(Buffer.from(await c.arrayBuffer()));}
  const f=path.join(paket,p);if(f.startsWith(paket+path.sep)&&fs.existsSync(f)&&fs.statSync(f).isFile()){r.writeHead(200,{'Content-Type':TIP[path.extname(f)]||'application/octet-stream'});return fs.createReadStream(f).pipe(r);}
  yok.add(p);r.writeHead(404);r.end();});
 await new Promise(r=>srv.listen(0,'127.0.0.1',r));const adres='http://127.0.0.1:'+srv.address().port+'/?giris=1';
 const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
 try{
  const s=await(await b.newContext({viewport:{width:480,height:270}})).newPage(),hata=[];s.setDefaultTimeout(150000);
  s.on('pageerror',e=>hata.push(String(e).slice(0,300)));s.on('console',m=>{if(/1110/.test(m.text())&&/warn|error/.test(m.type()))hata.push(m.text().slice(0,300));});
  const cek=n=>resim?s.screenshot({path:path.join(resim,n+'.png')}):0;
  const son=()=>yaz.at(-1),bek=async(f,ne,sn=150)=>{const t=Date.now();for(;;){try{if(await f())return;}catch{}if(Date.now()-t>sn*1000)throw Error('süre doldu: '+ne+' | '+hata.slice(-4)+' | 404: '+[...yok].slice(0,6)+' | yazılan '+JSON.stringify(yaz.map(x=>[x[0],x[1].name,x[1].s1110])));await s.waitForTimeout(300);}};
  await s.goto(adres);await bek(()=>s.locator('#bNew').isEnabled(),'ana ekran');
  await bek(async()=>{if(await s.locator('#createO').isVisible())return true;await s.locator('#bNew').click({timeout:2000});},'karakter ekranı');
  assert.equal(await s.locator('#cName').evaluate(e=>getComputedStyle(e).opacity),'0','ad alanı görünüyor');await cek('1_secim');
  /* 68_guard yeni açılan ekranda ilk dokunuşu yutar: oyuncu gibi geçene dek bas */
  await bek(async()=>{if(yaz.length)return true;await s.locator('#cGo').click({timeout:2000});},'karakterin buluta yazılması');
  assert.equal(yaz[0][0],200);assert.deepEqual(yaz[0][1].s1110,{st:'gemi'},'açılışsız karakter oluştu');assert.equal(yaz[0][1].gold,0);
  await bek(()=>s.evaluate(()=>document.body.classList.contains('shipTake176')),'gemi sahnesi');
  await bek(()=>s.locator('#ac1110 .gec').isVisible(),'Geç düğmesi');if(resim){await s.waitForTimeout(4000);await cek('2_gemi');}
  await bek(async()=>{if(await s.locator('#senet1110.on').count())return true;const g=s.locator('#ac1110 .gec');if(await g.isVisible())await g.evaluate(e=>e.click());},'senet');
  await s.waitForTimeout(700);await cek('3_senet');await s.fill('#senetAd1110','Emre');await s.press('#senetAd1110','Enter');
  await bek(()=>son()[1].name==='Emre','adın buluta yazılması',60);const [kod,k]=son(),imza=yaz.length;
  assert.deepEqual([kod,k.gold,k.s1110.st,!!k.eq.weapon],[200,5,'yol',true]);await cek('4_yol');
  await s.reload();await bek(()=>s.locator('#bCont').isEnabled(),'dönüş');
  await bek(async()=>{if(await s.evaluate(()=>!!document.querySelector('#ac1110')&&getComputedStyle(document.querySelector('#ac1110')).display!=='none'))return true;await s.locator('#bCont').click({timeout:2000});},'yürüyüşün sürmesi');
  /* 409: yenileme, onay sayfaya varmadan geldiyse kapanış kopyası ikinci kez gider; sunucu bilerek almaz. Başka ret hatadır, kayıt sağlam kalmalıdır. */
  assert(!yaz.some((x,i)=>x[0]!==200&&!(x[0]===409&&i>=imza)),'sunucu kayıt reddetti: '+yaz.map(x=>x[0]));
  {const d=JSON.parse(satir.get(0).data);assert.deepEqual([d.name,d.gold,d.s1110.st],['Emre',5,'yol'],'buluttaki kayıt bozuldu');}
  assert.deepEqual([...yok].filter(p=>/kisi|\/tex\//.test(p)),[],'pakette olmayan açılış dosyası istendi');assert.deepEqual(hata,[]);
  console.log('1110 web betası: gemi, senet, buluta ad + 5 altın + silah, sürdürme tamam · '+yaz.length+' kayıt, 404: '+([...yok].join(', ')||'yok'));
 }finally{await b.close();srv.close();if(gecici)fs.rmSync(gecici,{recursive:true});}
})().catch(e=>{console.error(e);process.exit(1);});
