/* Gece 800 paketi: nefes, kesik, son darbe, kül hatırası, böcekler, devrilen sütun, kor yay, yere yazılan ad, külden heykel (DOM'suz sahne) */
const assert=require('node:assert/strict'),yol=require('path').resolve(__dirname,'../..');
(async()=>{const S=await require('./sahne766.cjs').bas(yol,{query:''});await S.kat(2,7);await S.kos(200);const h0=S.err.length,j=s=>JSON.parse(S.ev('JSON.stringify((()=>{'+s+'})())'));
 S.ev("window.F8=XTICK.find(f=>String(f).includes('of ISI)'));window.git8=n=>{for(let i=0;i<n;i++)F8(.03)};1");
 /* mezar: altın kuralı aynı, heykel kurulur ve dokununca çözülür */
 let r=j("P.grave={f:Z.floor,x:P.x+1,z:P.z-1,g:120};placeGrave();git8(60);const v=!!KULUN816.S.f,g=P.gold;Z.inter.find(i=>i.kind==='grave').act();git8(120);return [v,P.gold-g,P.grave,!!KULUN816.S.f]");
 assert.deepEqual(r,[true,120,null,false],'külden heykel ve altın');
 /* sütun: üç vuruşta devrilir, ızgara değişmez */
 r=j("const b=SUTUN813.S.L[0],i=(b.z|0)*Z.W+(b.x|0),g=Z.grid[i];window.b8=b;P.x=b.x-1;P.z=b.z;for(let k=0;k<3;k++){b.son=-9;breakProp(b);}return [g,Z.grid[i],b.dead,SUTUN813.S.D.length,Z.brk.includes(b)]");
 assert.deepEqual(r,[1,1,1,1,false],'sütun devrilir, hücre kapalı kalır');await S.kos(2500);
 /* hatıra: her sahne baştan sona oynar ve bedenleri havuza döner */
 r=j("const o=[];for(const s of [HATIRA811.SAH[0],HATIRA811.SAH[7]]){for(const e of Z.enemies){e.x=3;e.z=3;e.aggro=false;}HATIRA811.basla(s,{x:P.x,z:P.z-4});const n=HATIRA811.S.F.length;git8(420);o.push([n,HATIRA811.S.t,HATIRA811.S.F.length]);}return o");
 assert.deepEqual(r,[[4,-1,0],[5,-1,0]],'hatıra sahneleri biter');
 /* patron adı ve kor yay */
 r=j("const e=Z.enemies.find(e=>e.guard);e.hidden=false;e.aggro=1;P.x=e.x+2;P.z=e.z+2;git8(20);const a=ADI815.S.ad;YAY814.yay(P.x,P.z,0,2,2,.5,1);git8(5);return [!!a&&a.length>2,YAY814.S.n>0,KG800.S.err]");
 assert.deepEqual(r,[true,true,{}],'ad damgası ve yay');
 /* kesik: ceset listesi dolar, gövde kapanır; nefes döngüsü tamamlanır */
 r=j("const n=KESIK806.S.n;let k=0;for(const e of Z.enemies){if(e.dead||e.guard||!e.rig||e.d.rig==='wraith')continue;e.x=P.x+1;e.z=P.z;e.rig.root.visible=true;e.rig.root.position.set(e.x,0,e.z);if(KESIK806.bol(e,{dx:1,dz:0,over:1,crit:1})){k=1;break;}}return [k,KESIK806.S.n-n,KESIK806.S.err||0,SON807.S.err||0]");
 assert.deepEqual(r,[1,1,0,0],'gövde ikiye bölünür');
 r=j("for(const e of Z.enemies){e.x=3;e.z=3;e.aggro=false;}ADI815.S.t=-1;NEFES804.basla();git8(420);return [NEFES804.S.ev,NEFES804.k(),KG800.S.err]");assert.deepEqual(r,[0,1,{}],'nefes biter, ışık geri gelir');
 /* geçersiz konum: oyuncu ve düşman yerine döner, kamera boşa kilitlenmez */
 await S.kos(200);const q0=j("const e=Z.enemies.find(e=>!e.dead);window.e8=e;const o=[P.x,P.z];P.x=NaN;P.face=NaN;e.x=NaN;return o");await S.kos(400);
 r=j("return [Number.isFinite(P.x+P.z+P.face),Math.hypot(P.x-"+q0[0]+",P.z-"+q0[1]+")<4,Number.isFinite(e8.x+e8.z),Number.isFinite(camera.position.x+camera.position.z+cam.x),KONUM817.S.n>1]");assert.deepEqual(r,[true,true,true,true,true],'geçersiz konum onarılır');
 assert.deepEqual([...new Set(S.err.slice(h0))],[],'sayfa hatası yok');console.log('Gece 800: heykel, sütun, hatıra, ad, yay, kesik ve nefes geçti.');process.exit(0);
})().catch(e=>{console.error(e);process.exit(1);});
