/* 1118 · Eski sürüm kayıtları bugünkü oyunda açılır mı, eksiksiz mi? Kayıtlar 13, 15, 18, 23 ve 24 Aralık 2026 sürümleri gerçekten oynatılarak alındı
   (tools/tests/kayit/eski). Seviye, altın, tecrübe, kat, çanta, sandık ve kuşanılan eşya birebir karşılaştırılır; sonra kat açılır, yazılır, yeniden okunur.
   Bozuk kayıtlar ve yazılamayan depo da denenir. node tools/tests/eski_kayit1118.cjs */
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),K=path.join(__dirname,'kayit','eski');
const esya=L=>(L||[]).filter(Boolean).map(i=>[i.slot,i.base,i.rar,i.il,i.q,(i.mods||[]).map(m=>m.k+':'+m.v).join()].join('|')).sort();
const oz=d=>({ad:d.name,sinif:d.cls,lvl:d.lvl,xp:d.xp,altin:d.gold,kat:d.maxFloor,oldurme:d.kills,canta:esya(d.inv),sandik:esya(d.stash),kusam:esya(Object.values(d.eq||{})),mal:d.mats&&[d.mats.demir,d.mats.ruh,d.mats.kor,d.mats.sir]});
(async()=>{const F=fs.readdirSync(K).filter(f=>f.endsWith('.json')).sort();assert.ok(F.length>=5,'örnek kayıt sayısı');
 const S=await require('./sahne766.cjs').bas(),j=s=>JSON.parse(S.ev('JSON.stringify((()=>{'+s+'})()??null)'));S.ev("classPlayable406=()=>true;1");
 const yaz=raw=>j(`save=save;MODE='menu';SV5.d=0;for(const x of ['','_bak10','_ham735','_bozuk10'])localStorage.removeItem(SAVEK+x);localStorage.setItem(SAVEK,${JSON.stringify(raw)});return 1`);
 const ac=async()=>{const p=j("const p=window.__yuklu=loadSave();if(!p)return null;window.__ham=JSON.stringify(p);SHIP176.pass=1;startGame(p);return [!!p.kirli735,(p.karantina735||[]).length]");await S.kos(1500);S.clean();return p;};
 const simdi=()=>j("P.x=P.x;window.__saveNow();return JSON.parse(localStorage.getItem(SAVEK))");
 for(const f of F){const o=JSON.parse(fs.readFileSync(path.join(K,f),'utf8')),eski=oz(JSON.parse(o.raw)),h0=S.err.length;assert.equal(o.anahtar,j('return SAVEK').replace(/_s\d+$/,'_s0'),f+' anahtar');
  yaz(o.raw);const r=await ac();assert.deepEqual(r,[false,0],f+' onarılmadan açılır');
  assert.deepEqual(oz(j('return JSON.parse(__ham)')),eski,f+' okunan içerik');
  /* oyuna girince yalnız kazanç eklenebilir (yokken biriken gelir, günlük ödül): eksilen olmamalı */const ilk=oz(simdi());
  for(const k of ['lvl','kat','oldurme','altin'])assert.ok(ilk[k]>=eski[k],f+' '+k+' '+eski[k]+' → '+ilk[k]);for(const k of ['canta','sandik','kusam'])assert.deepEqual(eski[k].filter(x=>!ilk[k].includes(x)),[],f+' eksilen '+k);
  await S.kat(5,55);await S.kos(400);assert.equal(j('return Z.floor'),5,f+' kat açılır');const son=j('window.__saveNow();return localStorage.getItem(SAVEK)');
  assert.ok(son.length<64e3,f+' kayıt boyu '+son.length);yaz(son);assert.deepEqual(await ac(),[false,0],f+' yeni kayıt da açılır');
  assert.deepEqual([...new Set(S.err.slice(h0))].slice(0,2),[],f+' sayfa hatası');console.log('  ✔',f,'· Sv',eski.lvl,'·',eski.canta.length+eski.sandik.length+eski.kusam.length,'eşya ·',o.raw.length,'→',son.length,'bayt');}
 /* bozuk kayıt: yedekten açılır; eksik alanlı kayıt: çökmez; bozuk eşya: karantinaya gider, kalanı durur */
 const ornek=JSON.parse(fs.readFileSync(path.join(K,F.at(-1)),'utf8')).raw;
 yaz(ornek.slice(0,900));j(`localStorage.setItem(SAVEK+'_bak10',${JSON.stringify(ornek)});return 1`);assert.ok(await ac(),'yarım kayıt yedekten açılır');assert.equal(j('return P.gold'),98765);console.log('  ✔ yarım yazılmış kayıt yedekten açıldı');
 yaz(JSON.stringify({cls:'sovalye',name:'Az',lvl:9}));assert.ok(await ac(),'eksik alanlı kayıt açılır');await S.kat(2,55);assert.equal(j('return P.lvl'),9);console.log('  ✔ eksik alanlı kayıt açıldı');
 {const d=JSON.parse(ornek),n=d.inv.length;d.inv[0].rar=99;d.inv[1]=null;d.gold=null;yaz(JSON.stringify(d));const r=await ac();assert.equal(r[1],1,'bozuk eşya ayrılır');assert.equal(j('return P.inv.length'),n-2);assert.equal(j('return P.gold'),0);console.log('  ✔ bozuk eşya ayrıldı, kalan',n-2,'eşya durdu');}
 /* depo dolu: oyuncu görür, açılınca uyarı kalkar */
 j("window.__si=localStorage.setItem;localStorage.setItem=function(k){if(k===SAVEK)return;return __si.apply(this,arguments);};window.__saveNow();return 1");await S.kos(100);
 assert.deepEqual(j("return [SAGLAM1118.art,SAGLAM1118.neden,document.getElementById('kayit1118').hidden]"),[1,'buyuk',false],'yazılamayan kayıt görünür');assert.match(j('return errReport10()'),/yazılamayan kayıt ×1/);
 j("localStorage.setItem=__si;return 1");await S.kos(50);j('window.__saveNow();return 1');assert.deepEqual(j("return [SAGLAM1118.art,document.getElementById('kayit1118').hidden]"),[0,true],'düzelince kalkar');console.log('  ✔ yazılamayan kayıt oyuncuya söylendi, düzelince kalktı');
 j("KH(new TypeError('oz sinama 1118'));return 1");assert.match(j('return errReport10()'),/\[yutulan\] ×1 TypeError: oz sinama 1118/);console.log('  ✔ yutulan hata kopyalanan raporda');
 console.log('eski_kayit1118 geçti');process.exit(0);})().catch(e=>{console.error(e);process.exit(1);});
