/* Safari'de "Promise: Decoding failed" kutusu. node --test tools/tests/ses_coz.cjs
   Safari'nin decodeAudioData'sı hatada hem geri çağrıyı çalıştırır hem döndürdüğü sözü düşürür; söz sahipsiz kalırsa hata kutusu açılır. */
const assert=require('node:assert/strict'),{readFileSync,readdirSync}=require('node:fs'),{join}=require('node:path'),vm=require('node:vm'),{test}=require('node:test');
const KOK=join(__dirname,'../..'),oku=p=>readFileSync(join(KOK,p),'utf8');
const satir=(p,ad)=>{const s=oku(p),i=s.indexOf('function '+ad+'(');assert(i>=0,ad);let n=0,j=s.indexOf('{',i);for(;j<s.length;j++){if(s[j]==='{')n++;if(s[j]==='}'&&!--n)break;}return s.slice(i,j+1);};
function ortam(yanit){
 const c={Promise,Error,ASSET_BASE:'assets/',VOV:'v2',VOB:{},VO:{hask:{f:'hask738'}},istek:[],coz:0,SMP:{},SND10:{t0:1},SN12:{ok:false,b:'s/',map:{hit:'punchM'}}};
 c.fetch=u=>{c.istek.push(u);return Promise.resolve(yanit(c.istek.length));};
 c.AU={ctx:{decodeAudioData(b,ok,no){c.coz++;if(b==='ses'){ok('pcm');return Promise.resolve('pcm');}const e=Error('Decoding failed');no&&no(e);return Promise.reject(e);}}};
 c.queueBackgroundAudio45=job=>job();/* 1005: sırayla indirir; burada sıra yok */
 vm.createContext(c);vm.runInContext([satir('src/js/ses/42_vo.js','sesCoz10'),satir('src/js/ses/42_vo.js','voBuf'),satir('src/js/ses/99zzz_snd12.js','snd12Load')].join('\n'),c);return c;
}
const kacak=async f=>{const L=[],h=e=>L.push(e);process.on('unhandledRejection',h);try{await f();await new Promise(r=>setTimeout(r,20));}finally{process.off('unhandledRejection',h);}return L.map(String);};
const bozuk=()=>({ok:true,arrayBuffer:async()=>'bozuk'}),yok=()=>({ok:false,status:404,arrayBuffer:async()=>'bozuk'}),iyi=()=>({ok:true,arrayBuffer:async()=>'ses'});
test('bozuk kayıt sahipsiz söz bırakmaz, çağırana hata döner',async()=>{
 const c=ortam(bozuk);assert.deepEqual(await kacak(()=>assert.rejects(c.voBuf('hask'),/Decoding failed/)),[]);
 const d=ortam(bozuk);assert.deepEqual(await kacak(async()=>d.snd12Load()),[]);assert.equal(d.coz,1);assert.deepEqual(d.SMP,{});
});
test('bulunamayan kayıt sese çevrilmeye çalışılmaz; sonraki istek yeniden dener ve gelen ses akılda kalır',async()=>{
 const c=ortam(n=>n===1?yok():iyi());assert.deepEqual(await kacak(()=>assert.rejects(c.voBuf('hask'),/404/)),[]);assert.equal(c.coz,0);
 assert.equal(await c.voBuf('hask'),'pcm');assert.equal(await c.voBuf('hask'),'pcm');assert.equal(c.istek.length,2);
});
test('kaynakta döndürdüğü söz karşılanmayan geri çağrılı ses çözümü yok',()=>{
 const gez=d=>readdirSync(join(KOK,d),{withFileTypes:true}).flatMap(e=>e.isDirectory()?gez(d+'/'+e.name):e.name.endsWith('.js')?[d+'/'+e.name]:[]),kotu=[];
 // src/js/veri içindeki üç eski yükleyici (loadBgm, dmusLoad, bmusLoad) açılışta 99e_fix10 ve 76_r1 tarafından değiştirilir, hiç çalışmaz
 for(const f of gez('src/js').filter(f=>!f.startsWith('src/js/veri/')))for(const m of oku(f).matchAll(/(.{0,12})\b\w*(?:\.\w+)*\.decodeAudioData\(([^()]*),/g))if(!/\w=$/.test(m[1])&&!/^\s*$/.test(m[2]))kotu.push(f+': '+m[0]);
 assert.deepEqual(kotu,[]);
});
test('oyunun çaldığı her seslendirme ve müzik web beta paketinde',()=>{
 const L=new Set(oku('ops/cloudflare/beta.assets').split('\n')),ad=new Set();
 for(const m of oku('src/js/ses/42_vo.js').matchAll(/\bf:'(\w+)'/g))ad.add(m[1]);
 for(const m of oku('src/js/x/738_ses_ve_dil.js').matchAll(/VO\.\w+\.f='(\w+)'/g))ad.add(m[1]);
 assert(ad.has('hask738')&&ad.size>=11);
 const dosya=[...[...ad].map(a=>'assets/vo/'+a+'_v2.mp3'),...readdirSync(join(KOK,'assets/muzik')).filter(f=>f.endsWith('.mp3')).map(f=>'assets/muzik/'+f)];
 assert.deepEqual(dosya.filter(f=>!L.has(f)),[]);
});
