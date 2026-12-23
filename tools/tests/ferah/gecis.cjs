// 1000 · Hata avı: kat ortasında kaleye dön, öl, yeniden doğ, karakteri kaydet-yükle; oyuncu hep yürüyebilmeli, ekran kilitli kalmamalı.
//   node tools/tests/ferah/gecis.cjs sinif kat,kat [klasör]
const path=require('path');const [,,SN='sovalye',K='3',KOK]=process.argv;const kok=KOK||path.resolve(__dirname,'../../..');
(async()=>{const S=await require(path.join(kok,'tools/tests/sahne766.cjs')).bas(kok);let bad=0;const kac=x=>{const e=S.err.splice(0).map(q=>q.slice(0,300));if(e.length){bad=1;console.log(x,'HATA',e.slice(0,3));}};kac('açılış');
 const yuru=async ad=>{S.clean();S.ev("INP.mv={x:0,y:0};globalThis.__y=[P.x,P.z,0];1");for(const [x,y] of [[1,0],[0,1],[-1,0],[0,-1]]){S.ev(`INP.pad={x:${x},y:${y}};1`);for(let i=0;i<20;i++){S.adim(33);S.ev("__y[2]=Math.max(__y[2],Math.hypot(P.x-__y[0],P.z-__y[1]));if(P.hp<ST.maxHp*.5&&!P.dead)P.hp=ST.maxHp;1");}}S.ev('INP.pad=null;1');
  const r=JSON.parse(S.ev("JSON.stringify([+__y[2].toFixed(2),MODE,!!BOON_OPEN,PANEL,!!P.dead,Z.kind,Z.floor||0,isFinite(P.x+P.hp),P.hid||0,document.body.className.split(' ').filter(c=>/(9[4-9]\\d|86\\d|97\\d)$/.test(c)).join(' ')])"));const ok=r[0]>.8&&r[1]==='play'&&!r[2]&&!r[4]&&r[7];if(!ok)bad=1;console.log(ok?'✔':'✘',ad,JSON.stringify(r));kac(ad);};
 for(const f of K.split(',').map(Number)){S.ev(`SHIP176.pass=1;setSlot(0);startGame(newPlayer('${SN}','Bot',0),true);P.lvl=${Math.max(2,f)};calcStats();P.hp=ST.maxHp;P.maxFloor=${f};1`);await S.kos(1500);S.clean();
  S.ev(`enterFloor(${f});1`);for(let i=0;i<50&&!S.ev(`Z.kind==='dungeon'&&MODE==='play'`);i++)await S.kos(300);await S.kos(2500);await yuru(f+' kat');
  S.ev("{const L=Z.enemies.filter(e=>!e.dead).slice(0,6);for(const e of L){e.aggro=true;const q=freeSpot(Z,P.x+2,P.z+1);e.x=q.x;e.z=q.z;}INP.hold[0]=true;}1");await S.kos(2500);S.ev("INP.hold[0]=false;goTown();1");for(let i=0;i<50&&!S.ev("Z.kind==='town'&&MODE==='play'");i++)await S.kos(300);await S.kos(1500);await yuru(f+' kale');
  S.ev(`enterFloor(${f});1`);for(let i=0;i<50&&!S.ev(`Z.kind==='dungeon'&&MODE==='play'`);i++)await S.kos(300);await S.kos(1500);
  S.ev("playerDie();1");await S.kos(12000,50);const ruh=S.ev("!P.dead");for(let i=0;i<3&&!S.ev("P.dead");i++){S.ev("playerDie();1");await S.kos(4000,50);}const o=S.ev("!!P.dead"),b=S.document.getElementById(f%2?'bRes':'bCk');if(o&&b)b.click();for(let i=0;i<40&&S.ev("P.dead||MODE!=='play'");i++)await S.kos(300);await S.kos(1500);await yuru(f+' ölüm sonrası (ruh '+ruh+', öldü '+o+')');
  S.ev("save();1");await S.kos(500);const n=S.ev("JSON.stringify([P.lvl,P.gold,P.inv.length])");const M=S.ev("Object.keys(localStorage).filter(k=>/km/.test(k)).length");console.log("  kayıt",n,M);
 }
 process.exit(bad);})().catch(e=>{console.log('KOŞU '+(e.stack||e));process.exit(2);});
