/* Özgün 25 · patron: güç kalpleri (970), bağışla ya da bitir (971), Derindekinin sırtı (972). DOM'suz sahne; bölümler ayrı süreçte aynı anda koşar. */
const assert=require('node:assert/strict'),yol=require('path').resolve(__dirname,'../..');
const B={
kalp:async(S,j)=>{let r;
 await S.kat(3,7);await S.kos(400);
 r=j("const k=GUC970.S.k;return [!!k,k&&k.i,P.guc970,GUC970.S.err,!!k&&Z.grid[(k.b.z|0)*Z.W+(k.b.x|0)],!!k&&k.da.geometry.attributes.position.count>60]");
 assert.deepEqual(r,[true,1,{k:'0:1',g:2,b:0},0,0,true],'3. katta Yer Yaran kalbi kurulur');
 r=j("const b=GUC970.S.k.b;for(let i=0;i<7;i++){b.son=-9;breakProp(b);}return [b.dead,P.guc970.b,Z.brk.includes(b)]");assert.deepEqual(r,[1,2,false],'yedi darbede kırılır');await S.kos(2500);
 await S.kat(4,9);await S.kos(300);assert.deepEqual(j("return [GUC970.S.k.i,P.guc970.g,P.guc970.b]"),[2,6,2],'4. kat Son Öfke');
 await S.kat(1,9);await S.kos(300);assert.equal(j("return GUC970.S.k"),null,'1. katta kalp yok');},
bagis:async(S,j)=>{let r;const lord=LORD(S);
 await lord(5,7);r=j("const e=Z.lord.e;return [!!GUC970.S.bs,GUC970.S.bs.H.length,e.bm.p,e.bm.en,e.lenr,e.kur971,GUC970.S.err]");assert.deepEqual(r,[true,1,1,1,1,1,0],'iki güç kırık, bir kalp sağlam');
 S.ev("const e=Z.lord.e;e.inv11=0;e.shieldT=0;e.hp=-5;1");await S.kos(1800);
 r=j("const e=Z.lord.e;return [e.diz971,e.hp,e.dead,!!BAG971.S.d,Z.inter.some(i=>i.kind==='bag971'),BAG971.S.err]");assert.deepEqual(r,[1,1,0,true,true,0],'diz çöker');
 const g0=S.ev("Z.ground.length");S.ev("window.g9=Z.ground.slice();Z.inter.find(i=>i.kind==='bag971').act();1");await S.kos(8000);
 r=j("return [!!P.bag971,P.bag971&&P.bag971.t,Z.lord.dead,Z.ground.filter(o=>!g9.includes(o)&&o.kind!=='orb').map(o=>o.kind+(o.it&&o.it.kind||'')).join(),Z.inter.some(i=>i.kind==='portal'),BAG971.S.v,BAG971.S.err]");assert.deepEqual([r[0],r[2],r[3],r[4],r[5],r[6]],[true,true,'',true,null,0],'bağış: ganimet yok, çıkış açık');
 /* borç: can azalınca iner, sürüyü ezer, sonra gider */
 S.ev("clearInterval(window.__h);1");await S.kat(6,4);await S.kos(300);S.ev("const p=freeSpot(Z,P.x+1.5,P.z);for(let i=0;i<4;i++)spawnEnemy(Z,'zombie',p.x+i*.2,p.z,0,{aggro:1});P.hp=ST.maxHp*.1;1");await S.kos(1500);
 r=j("return [!!BAG971.S.a,P.bag971,P.hp>ST.maxHp*.3,P.dead||false,BAG971.S.err]");assert.deepEqual(r,[true,null,true,false,0],'borçlu yardıma iner');S.ev("window.__h=setInterval(()=>{P.hp=ST.maxHp},100);1");S.ev("if(BAG971.S.a)BAG971.S.a.t=Math.max(BAG971.S.a.t,14);1");await S.kos(6500);assert.equal(j("return BAG971.S.a?[BAG971.S.a.t,BAG971.S.a.son,BAG971.S.a.bos]:null"),null,'borçlu gider');S.ev("clearInterval(window.__h);1");},
bitir:async(S,j)=>{let r;const lord=LORD(S);
 await lord(0,7);S.ev("const e=Z.lord.e;e.inv11=0;e.shieldT=0;e.hp=-5;1");await S.kos(2200);S.ev("window.s9=skillInst(P.load[0]);dealHit(Z.lord.e,s9,1);1");assert.equal(j("return Z.lord.e.dead"),0,'ilk darbe uyarır');await S.kos(700);S.ev("dealHit(Z.lord.e,s9,50);1");await S.kos(4000);
 r=j("return [Z.lord.dead,Z.ground.length>6,P.guc970,P.bag971,GUC970.S.err,BAG971.S.err]");assert.deepEqual(r,[true,true,null,null,0,0],'bitirince ganimet');},
sirt:async(S,j)=>{let r;
 await S.kat(6,4);await S.kos(300);r=j("const k=SIRT972.S.kapi;return [!!k,SIRT972.S.err,k&&Z.grid[(k.y|0)*Z.W+(k.x|0)]]");assert.deepEqual(r,[true,0,0],'6. katta yarık');
 S.ev("for(const e of Z.enemies)e.aggro=false;window.__h=setInterval(()=>{P.hp=ST.maxHp},100);SIRT972.gir(Z);1");await S.kos(1500);r=j("return [!!Z.sirt972,SIRT972.S.ev,SIRT972.S.err,Z.brk.length,Z.grid[(P.z|0)*Z.W+(P.x|0)],UCURUM692.S.err]");assert.deepEqual(r,[true,1,0,3,0,0],'sırta inilir');
 await S.kos(5000);S.ev("SIRT972.yat(1,.16,3);1");await S.kos(1500);assert.ok(j("return SIRT972.S.e>.1&&Z.enemies.length>0"),'yatış ve sürü');await S.kos(2500);
 for(let i=0;i<3;i++){S.ev("{const b=Z.brk.find(b=>b.kind==='civi972');for(let k=0;k<6;k++){b.son=-9;breakProp(b);}}1");await S.kos(900);}
 for(let i=0;i<20&&!S.ev("!!Z.lord.e");i++)await S.kos(500);r=j("const e=Z.lord.e;return [SIRT972.S.kir,e&&e.t,e&&e.name,SIRT972.S.err,!!Z.sealed,Z.grid[(e.z|0)*Z.W+(e.x|0)]]");assert.deepEqual(r,[3,'smith','Çivici Ulgar',0,false,0],'çivici gelir');
 S.ev("window.m9=0;{const o=LD_LMECH.sirt972;LD_LMECH.sirt972=(e,L,d)=>{o(e,L,d);if(e.u972.tut>0)m9=1;}};{const e=Z.lord.e,b=SIRT972.S.civ[1];e.x=b.x;e.z=b.z;e.u972={t:9,s:9,tut:0,kay:2};}1");await S.kos(300);assert.equal(j("return m9"),1,'yuvaya sıkışır');
 S.ev("window.d9=0;{const o=dropItem;dropItem=function(){d9++;return o.apply(this,arguments);};}const e=Z.lord.e;e.inv11=0;e.shieldT=0;killEnemy(e,null,{dx:1,dz:0,over:.1,el:'phys'});1");await S.kos(6000);r=j("return [Z.lord.dead,window.d9>3,Z.inter.some(i=>i.kind==='portal'),SIRT972.S.err]");assert.deepEqual(r,[true,true,true,0],'ganimet ve çıkış');
 /* perde bu sahnede ilerlemez: kapının çağırdığı iniş doğrudan */S.ev("descend();1");await S.kos(2500);assert.equal(S.ev("Z.floor"),7,'alt kata iner');S.ev("clearInterval(window.__h);1");},
};
const LORD=S=>async(b,g)=>{await S.kat(5,9);S.ev("P.bag971=null;P.guc970={k:'0:1',g:"+g+",b:"+b+"};bossRoomEnter(Z);1");await S.kos(1500);S.ev("P.x=Z.arena.x;P.z=Z.arena.z+4;P.hp=ST.maxHp;1");for(let i=0;i<12&&!S.ev("!!(Z.lord&&Z.lord.e)");i++)await S.kos(400);S.ev("window.__h=setInterval(()=>{P.hp=ST.maxHp},100);1");await S.kos(4500);};
const ad=process.argv[2];
if(!ad){const{spawn}=require('child_process');Promise.all(Object.keys(B).map(k=>new Promise(r=>{let o='';const c=spawn(process.execPath,[__filename,k]);c.stdout.on('data',d=>o+=d);c.stderr.on('data',d=>o+=d);c.on('close',x=>{console.log(o.trim());r(x);});}))).then(L=>process.exit(L.some(x=>x)?1:0));}
else(async()=>{const S=await require('./sahne766.cjs').bas(yol,{query:''}),j=s=>JSON.parse(S.ev('JSON.stringify((()=>{'+s+'})())')),h0=S.err.length;global.S9=S;await B[ad](S,j);assert.deepEqual([...new Set(S.err.slice(h0))],[],'sayfa hatası yok');console.log('Özgün 25 patron · '+ad+': geçti.');process.exit(0);})().catch(e=>{console.error(ad,e.message,/call stack/.test(e.message)?String(e.stack).split("\n").slice(0,14).join("\n").slice(0,1800):"",(global.S9&&S9.warn||[]).filter(x=>/^97|^ON/.test(x)).slice(-3));process.exit(1);});
