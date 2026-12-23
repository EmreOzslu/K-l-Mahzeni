/* 994 · Ferah ekran: bekleyen duyuru ve laf, ilk katın sadeliği, kalede açılanlar, kumanda L3 tek iş. DOM'suz sahne. */
const assert=require('node:assert/strict'),yol=require('path').resolve(__dirname,'../..');
(async()=>{const S=await require('./sahne766.cjs').bas(yol,{query:''}),j=s=>JSON.parse(S.ev('JSON.stringify((()=>{'+s+'})())')),h0=S.err.length;
 await S.kat(3,7);await S.kos(600);
 S.ev("window.B9=[];window.L9=[];{const b=Q142,o=DLG;}window.dv9=v=>{HUD682.S.dv=v;HUD682.S.bb=0;HUD682.S.bos=0;};for(const e of Z.enemies){e.dead=9;}Z.enemies.length=0;1");
 let r=j("return ['Build Kimliği: Yıkım Ustası','Yeni Ustalık: Bitirici Darbe','Açıldı'].map(t=>FERAH994.bilgi(t,''))");assert.deepEqual(r,[true,true,true],'bilgi duyuruları tanınır');
 r=j("return ['Kül Fırtınası','Pusu!','Diyar Bekçisi düştü','⚠ DÜNYA PATRONU','Tavan çöküyor!','Kapı Bekçisi Hask'].map(t=>FERAH994.bilgi(t,''))");assert.deepEqual(r,[false,false,false,false,false,false],'uyarılar bekletilmez');
 r=j("dv9(1);const n=FERAH994.S.d.length;banner('Yeni Ustalık: Deneme','x');banner('Yeni Ustalık: Deneme2','x');banner('Pusu!','x');return [n,FERAH994.S.d.length,FERAH994.S.d.at(-1).a[0]]");assert.deepEqual(r,[0,1,'Yeni Ustalık: Deneme2'],'dövüşte tek kopya bekler');
 r=j("dv9(1);DLG.on=false;DLG.q.length=0;say('Kalekâhya Maren',['a']);return [FERAH994.S.l.length,DLG.on,DLG.q.length]");assert.deepEqual(r,[1,false,0],'laf bekler');
 r=j("dv9(0);FERAH994.S.sus=0;FERAH994.bosalt();return [FERAH994.S.d.length,FERAH994.S.l.length,!!DLG.on]");assert.deepEqual(r,[0,0,true],'dövüş bitince ikisi de gelir');
 r=j("dv9(1);HUD682.S.bos=1;DLG.on=false;DLG.q.length=0;say('Kapı Bekçisi Hask',['a','b']);const o=[FERAH994.S.l.length,!!DLG.on];HUD682.S.bos=0;return o");assert.deepEqual(r,[0,true],'patron konuşması beklemez');
 r=j("GQ27.length=0;GQ27.push('x:gam');gateShow27();const a=GQ27.length;GQ27.length=0;return a");assert.equal(r,1,'zindanda kutu açılmaz');
 r=j("dv9(0);const o=FEN952.S.on;PAD.rel10=false;const g={axes:[0,0,0,0],buttons:[]};VC.h[10]=performance.now()/1000-.1;vcurStep(g,()=>false,.016,0,0,0,0);const a=[FEN952.S.on!==o,PAD.rel10];FEN952.gec(o);return a");assert.deepEqual(r,[true,false],'L3 yalnız feneri kısar');
 r=j("SET.ferah994=false;dv9(1);const n=FERAH994.S.d.length;banner('Yeni Ustalık: K','x');const o=FERAH994.S.d.length-n;delete SET.ferah994;return o");assert.equal(r,0,'kapatılınca eski davranış');
 assert.equal(j("return FERAH994.S.err"),0);assert.deepEqual([...new Set(S.err.slice(h0))],[],'sayfa hatası yok');console.log('Ferah 994: geçti.');process.exit(0);
})().catch(e=>{console.error(e.message);process.exit(1);});
