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
 await bol('ors',async()=>{
  const r=j(`const O=ORS963,S=O.S,it=P.eq.weapon;P.gold=5e4;P.mats.demir=50;const cal=(r,f)=>{S.saat=0;SET.ors963=0;const g=P.gold;if(!O.basla(it,r))return null;const L=S.ez.L;for(let i=0;i<L.length;i++){const d=f(i);if(d==null)continue;S.saat=S.t0+L[i]+d;O.kare(L[i]+d-.01);O.vur();}O.kare(L[L.length-1]+1);const q=O.sonuc();O.kapat();return[q.l,q.kus,g-P.gold,it.iz963&&{...it.iz963}];};
   const kotu=cal('agir',i=>i%3?null:.1),orta=cal('agir',i=>i%4?.02:.12),a=ST.inc.phys,eski=JSON.stringify(it.iz963),dusuk=cal('agir',i=>i<8?null:.02),ayni=JSON.stringify(it.iz963)===eski,tam=cal('agir',()=>.01),kos=ST.inc.phys;const cop=JSON.parse(JSON.stringify(it));S.saat=null;
   return{kotu,orta,dusuk,ayni,tam,ucret:O.ucret(it).gold,ip:tipHTML(it).includes('iz963'),kayit:cop.iz963.v,buyur:kos>a,seri:Object.keys(O.EZ).map(k=>O.EZ[k].L.length)}`);
  assert.equal(r.kotu[0],0,'kötü ritim iz bırakmaz');assert.ok(!r.kotu[3]);assert.equal(r.orta[0],2);assert.ok(r.ayni,'daha kötüsü izi bozmaz');assert.deepEqual([r.tam[0],r.tam[1]],[3,true],'hepsi kusursuz');assert.ok(r.tam[3].v>r.orta[3].v&&r.tam[3].a!=null);assert.equal(r.tam[2],r.ucret);assert.ok(r.ip&&r.buyur&&r.kayit===r.tam[3].v);assert.ok(r.seri.every(n=>n>=14),'ezgiler dolu');
  assert.equal(j("P.gold=0;return ORS963.basla(P.eq.weapon,'agir')"),false,'para yoksa örs yanmaz');});
 assert.deepEqual([...new Set(S.err.slice(h0))],[],'sayfa hatası yok');console.log('961 kale paketi geçti.');process.exit(0);
})().catch(e=>{console.error(e);process.exit(1);});
