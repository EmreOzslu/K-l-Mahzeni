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
 await bol('vitray',async()=>{
  assert.deepEqual(j("P.acts=0;P.lords={};delete P.vit964;return VIT964.acik()"),[],'yeni kayıtta cam yanmaz');
  assert.deepEqual(j("P.acts=2;P.lords={'0:5':{t:0},'1:10':{t:1}};return VIT964.acik()"),['b0','b1','l0:5','l1:10'],'eski kayıttaki patronlar camda');await S.kos(2600);
  assert.equal(j("return P.vit964.g.length"),4,'eskiler sessizce görülmüş sayılır');assert.equal(j("return !!(VIT964.G.g&&VIT964.G.g.parent)&&TOWN.inter.some(i=>i.kind==='vit964')"),true);
  j("const e={lord:LD_LORDS.find(l=>l.id==='0:15'),x:0,z:0};VIT964.kayit('l0:15');P.lords['0:15']={t:0}");assert.equal(j("return P.vit964.d['l0:15'][1]"),20);
  j("P.x=5;P.z=45");await S.kos(1500);assert.equal(j("return P.vit964.g.length"),4,'yeni cam görülene dek bekler');j("P.x=50;P.z=21");await S.kos(1800);assert.equal(j("return P.vit964.g.length"),5);
  const r=j("const a=ST.maxHp;const no=VIT964.al(4),ok=VIT964.al(0);return [no,ok,ST.maxHp>a]");assert.deepEqual(r,[false,true,true],'yalnız yanan camın ışığı alınır');
  await S.kat(3,9);assert.equal(j("return P.vit964.isik.n"),3);await S.kat(4,9);await S.kat(5,9);assert.equal(j("return P.vit964.isik.n"),1);await S.kat(6,9);assert.equal(j("return P.vit964.isik"),null,'ışık üç kat sürer');await S.kasaba();});
 await bol('silah',async()=>{await S.kat(7,9);await S.kos(600);
  const r=j(`const H=HUY965,it=P.eq.weapon;it.rar=1;delete it.hz965;const ol=n=>{for(let i=0;i<n;i++)ON.emit('kill',{x:P.x,z:P.z,t:'zombie',rar:0});};ol(29);const a=!!it.hz965;ol(1);const b=!!it.hz965&&H.AD.includes(it.hz965.n)&&[...Array(400)].every((_,i)=>{const o={id:'g'+i*7919};H.uyan(o);return H.AD.includes(o.hz965.n)&&H.HY[o.hz965.h];}),h=it.hz965;const m=()=>{calcStats();return ST.dmgMul||1;};
   h.h='kan';H.S.it=it;H.S.id=it.id;H.dile('yakin');ol(9);const c=[h.w.c,h.y];ol(1);const d=[h.w,h.y,h.s];H.kus();const k=[h.kus,h.y];ol(20);const f=h.kus;
   const son={};for(const i in H.DL){h.h=H.DL[i].h;h.w=null;h.son=null;h.kus=0;H.dile(i);son[i]=!!h.w&&h.w.g>0&&H.DL[i].t(h.w).length>8;}h.w=null;
   h.h='kib';H.dile('temiz');ol(4);const t0=h.w.c;ON.reduce('hurt',5,{});const t1=h.w.c;h.w=null;H.dile('iksirsiz');H.ilerle(H.DL.iksirsiz.tick(.2,h.w));ol(3);P.fl[0]--;H.ilerle(H.DL.iksirsiz.tick(.2,h.w));const x=h.w.c;h.w=null;h.h='kor';H.dile('mola');H.ilerle(3);const y=h.w.c;h.w=null;
   return{a,b,c,d,k,f,son,t0,t1,x,y,ip:tipHTML(it).includes('hz965t')}`);
  assert.deepEqual([r.a,r.b],[false,true],'30 düşmanda uyanır');assert.deepEqual(r.c,[9,0]);assert.deepEqual(r.d,[null,1,1],'dilek yapılınca bağ artar');assert.deepEqual(r.k,[20,0],'küsünce bağ düşer');assert.equal(r.f,0,'20 düşman sonra affeder');for(const k in r.son)assert.ok(r.son[k],k+' dileği kurulur');assert.deepEqual([r.t0,r.t1,r.x],[4,0,0],'hasar ve iksir baştan saydırır');assert.ok(r.ip);
  j("const h=P.eq.weapon.hz965;h.h='obu';h.w=null;h.kus=0;h.y=3;HUY965.dile('tabak')");await S.kat(8,9);assert.equal(j("return P.eq.weapon.hz965.w.k"),1);await S.kat(9,9);assert.deepEqual(j("const h=P.eq.weapon.hz965;return [h.w,h.kus,h.y]"),[null,20,2],'iki katta yapılmazsa küser');
  assert.equal(j("const h=P.eq.weapon.hz965;h.kus=0;h.y=5;calcStats();const f=XSTAT.length;let s=0;for(const g of XSTAT)try{g((k,v)=>{if(k==='allMore'&&v===10)s=1;});}catch(e){}return s"),1,'beş bağ %10');await S.kasaba();});
 await bol('dilek',async()=>{
  assert.deepEqual(j("return [YDK966.fisilda('altin'),YDK966.fisilda('hiz'),P.dilek966.w.n]"),[true,false,3],'tek dilek');
  await S.kat(3,9);await S.kat(4,9);assert.equal(j("return P.dilek966.w.n"),1);await S.kat(5,9);assert.equal(j("return P.dilek966.w.n"),0);const n=S.ev('Z.enemies.length');j("window.pAc=0");await S.kos(9500);
  assert.deepEqual(j("return [P.dilek966.w,P.dilek966.g.altin,YDK966.S.ne,Z.enemies.filter(e=>e.wk966!=null).length>=5]"),[null,1,'altin',true],'üç kat sonra yanlış duyar');
  const sum=j("return [Z.enemies.reduce((a,e)=>a+(e.wk966||0),0),PARA728.gelir(5)]");assert.ok(sum[0]<=sum[1]*.34,'alttan gelen para sınırlı');
  for(const k of ['kilic','guc','isik','dost','sifa','hiz','ev']){j(`P.hp=ST.maxHp;YDK966.gercek('${k}',true)`);await S.kos(2800);assert.equal(j('return YDK966.S.ne'),k,k+' çalışır');}
  assert.equal(j("return Z.enemies.some(e=>e.dev966)"),true,'dev gelir');j("P.dilek966.g.guc=1;YDK966.gercek('guc')");assert.equal(j("return P.dilek966.iz.id"),'guc','ikinci kez doğru duyar');
  assert.equal(j("YDK966.temiz();return YDK966.S.L.length"),0);await S.kasaba();});
 await bol('duyu',async()=>{
  assert.equal(j("SET.sound=false;return DUYU967.ver('ses')"),false,'kapalı ses takas edilmez');
  const r=j("const a=ST.cdr;const ok=DUYU967.ver('harita');const b=document.body.classList.contains('duyu-harita');DUYU967.geri(false);const c=document.body.classList.contains('duyu-harita');SET.sound=true;SET.sfxVol=.8;const s=DUYU967.ver('ses'),d=ON.reduce('hurt',100,{});DUYU967.geri(false);const e=ON.reduce('hurt',100,{});const k=DUYU967.ver('renk');return{ok,b,c,s,d,e,k,pal:UYR265.pal.fire,iki:DUYU967.ver('harita')}");
  assert.deepEqual([r.ok,r.b,r.c,r.s,r.k,r.iki],[true,true,false,true,true,false]);assert.ok(Math.abs(r.d-r.e*.75)<.01,'sessizken az yara');assert.equal(r.pal,0xffffff,'uyarılar bembeyaz');
  for(let f=3;f<8;f++)await S.kat(f,9);assert.equal(j("return P.duyu967.n"),1);await S.kat(8,9);assert.deepEqual(j("return [P.duyu967,document.body.classList.contains('duyu-renk'),UYR265.pal.fire!==0xffffff]"),[null,false,true],'beş kat sonra duyu döner');await S.kasaba();});
 await bol('tezgah',async()=>{
  const e=j(`const Q=TEZ968,out={};P.tez968={h:1};const it=makeGear(20,2);it.unid=false;const say=(f,tipler)=>{let s=0,n=0;for(let i=0;i<4000;i++){const K=Object.keys(Q.TI),w=K.reduce((a,k)=>a+Q.TI[k].w,0);let x=Math.random()*w,t=K[0];for(const k of K)if((x-=Q.TI[k].w)<0){t=k;break;}const r=f(Q.musteri(t,it));if(r!=null){s+=r;n++;}}return s/n;};
   const akil=k=>{if(k.tip==='kalp')return null;Q.ovgu(k,1);while(k.s>=1&&k.o<k.m*.97)if(Q.diren(k)==='git')return null;return Q.fiyat(k)/k.v;};
   out.akil=say(akil);out.saf=say(k=>k.tip==='kalp'?.3:Q.fiyat(k)/k.v);let mx=0;for(let i=0;i<4000;i++){const k=Q.musteri('acele',it);k.s=9;Q.ovgu(k,1);for(let q=0;q<9;q++)Q.diren(k);mx=Math.max(mx,Q.fiyat(k)/k.v);}out.tavan=mx;out.id=Q.iddia(it).filter(q=>q[1]).length;return out;`);
  assert.ok(e.akil>.98&&e.akil<1.13,'akıllı pazarlık '+e.akil);assert.ok(e.saf>.6&&e.saf<.85,'ilk teklif '+e.saf);assert.ok(e.tavan<=1.26,'tavan '+e.tavan);assert.equal(e.id,1,'üç sözün biri doğru');
  j("P.inv=[];for(let i=0;i<3;i++){const g=makeGear(20,1);g.unid=false;P.inv.push(g);}P.tez968={h:1};window.gA=P.gold");assert.equal(j("return TEZ968.ac(TEZ968.uygun())"),true);assert.equal(j("return TEZ968.ac(TEZ968.uygun())"),false);await S.kos(5200);assert.equal(j("return TEZ968.S.st"),'pz','müşteri tezgâha varır');
  assert.deepEqual(j("const k=TEZ968.S.k;k.tip='cimri';const f=TEZ968.fiyat(k);TEZ968.hamle('sat');return [P.gold-gA===f,P.inv.length,TEZ968.S.raf.length,TEZ968.S.st]"),[true,2,2,'son']);await S.kos(300);
  assert.deepEqual(j("TEZ968.bitir();BOON_OPEN=false;modalClose();return [P.inv.length,TEZ968.S.on,P.tez968.h,TEZ968.S.rig,TEZ968.ac(TEZ968.uygun())]"),[2,0,0,null,false],'satılmayan çantada kalır, günde bir');
  await S.kat(3,9);assert.equal(j("return P.tez968.h"),1,'inişten sonra yeniden açılır');await S.kasaba();});
 await bol('demirci',async()=>{assert.deepEqual(j("P.gold=5e4;P.mats.demir=99;P.mats.ruh=99;P.mats.kor=99;const r=[pay({gold:100,demir:1}),P.gold,P.mats.demir,pay({g:50}),P.gold,pay({gold:1e9}),P.gold];return r"),[true,49900,98,true,49850,false,49850],'demirci altınla ödenir');});
 assert.deepEqual([...new Set(S.err.slice(h0))],[],'sayfa hatası yok');console.log('961 kale paketi geçti.');process.exit(0);
})().catch(e=>{console.error(e);process.exit(1);});
