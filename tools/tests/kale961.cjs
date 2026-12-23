/* 961–968 · Eşya ve kale: DOM'suz sahnede kurallar ve kayıt. node tools/tests/kale961.cjs [bölüm] */
const assert=require('node:assert/strict'),yol=require('path').resolve(__dirname,'../..'),B=process.argv[2];
(async()=>{const S=await require('./sahne766.cjs').bas(yol,{query:''}),j=s=>JSON.parse(S.ev('JSON.stringify((()=>{'+s+'})()??null)')),h0=S.err.length,bol=(n,f)=>!B||B===n?f().then(()=>console.log('  geçti:',n)):0;
 S.ev('P.maxFloor=24;P.lvl=20;calcStats();P.hp=ST.maxHp;1');S.kasaba=async()=>{S.ev('goTown();1');for(let i=0;i<40&&S.ev("Z.kind")!=='town';i++)await S.kos(300);await S.kos(1500);S.clean();};await S.kasaba();
 await bol('olta',async()=>{
  assert.deepEqual(j("OLTA962.basla();return [OLTA962.S.st,OLTA962.R0().ip,Z.kind]"),[1,2,'town'],'ip harcanır');
  S.ev("KB961.K.bas=true;1");await S.kos(1500);assert.ok(S.ev('OLTA962.S.d')>4,'basılı tutunca iner');S.ev("KB961.K.bas=false;1");
  j("OLTA962.S.v={k:'mektup',p:.2,sure:3,bosta:1};OLTA962.tut();OLTA962.S.d=.1");S.ev("KB961.K.bas=true;1");await S.kos(3000);S.ev("KB961.K.bas=false;1");
  assert.deepEqual(j("const r=[OLTA962.S.st,OLTA962.R0().mk];BOON_OPEN=false;modalClose();return r"),[0,1],'mektup gelir ve sayılır');
  j("OLTA962.basla();OLTA962.S.v={k:'eser',p:0,sure:3,bosta:1};OLTA962.tut();OLTA962.S.d=9;OLTA962.S.ger=.97;OLTA962.S.di=true;OLTA962.S.dt=3");S.ev("KB961.K.bas=true;1");await S.kos(900);S.ev("KB961.K.bas=false;1");assert.equal(S.ev('OLTA962.S.st'),0,'gerilen ip kopar');
  const g=j("const g=P.gold;OLTA962.eser({x:P.x,z:P.z},.5);const r=[P.gold-g,OLTA962.R0().es.length];BOON_OPEN=false;modalClose();return r");assert.equal(g[1],1);assert.ok(g[0]>0&&g[0]<=S.ev('PARA728.gelir(24)')*.3,'eser payı kat gelirinin üçte birini geçmez');
  j("window.e9=OLTA962.yaratik('ghoul')");await S.kos(3600);assert.deepEqual(j("return [TOWN.kind,!!OLTA962.S.yar,e9.rise,TOWN.enemies.length,TOWN.alvl>1]"),['town',true,0,1,true],'yaratık çıkar, kale kale kalır');
  assert.equal(j("P.busy=0;P.pend=null;P.act=null;P.roll=0;P.mp=999;useSkill(0);return P.act!=null"),true,'dövüş sürerken kalede vurulur');
  assert.deepEqual(j("P.ifr=0;P.hp=1;playerDie();return [P.dead,P.hp>1,!!OLTA962.S.yar,TOWN.enemies.length,TOWN.alvl]"),[false,true,false,0,1],'kalede ölünmez, yaratık döner');
  await S.kos(300);assert.equal(j("P.busy=0;P.pend=null;P.act=null;useSkill(0);return P.act"),null,'dövüş bitince kalede vurulmaz');
  j("OLTA962.yaratik('ghoul')");await S.kos(300);const ip=S.ev('OLTA962.R0().ip');await S.kat(3,9);assert.deepEqual(j("return [!!OLTA962.S.yar,TOWN.alvl,TOWN.enemies.length,OLTA962.R0().ip]"),[false,1,0,ip+1],'kaleden çıkınca olay kapanır, inişte bir ip döner');await S.kasaba();});
 assert.deepEqual([...new Set(S.err.slice(h0))],[],'sayfa hatası yok');console.log('961 kale paketi geçti.');process.exit(0);
})().catch(e=>{console.error(e);process.exit(1);});
