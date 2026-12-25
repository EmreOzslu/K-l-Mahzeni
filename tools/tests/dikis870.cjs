// parca: 4
/* 870 Dikişli Beceri: 8 sınıfın bütün çiftleri atılır; öz açılır, hasar verir, yuva ve soluk doğru döner, kayıt bozulmaz (DOM'suz sahne) */
const assert=require('node:assert/strict'),yol=process.env.KOK||require('path').resolve(__dirname,'../..');
const SINIF=(process.argv.slice(2).find(a=>/^[a-z]+(,[a-z]+)*$/.test(a))||'sovalye,cadi,avci,rahip,arbalet,rahibe,bekci,dansci').split(','),DOK=process.argv.includes('--dok'),[PI,PN]=(process.argv.find(a=>/^\d+\/\d+$/.test(a))||'0/1').split('/').map(Number);/* 0/4: çiftlerin dörtte biri */
(async()=>{const S=await require('./sahne766.cjs').bas(yol,{query:'?c703=0'}),j=s=>JSON.parse(S.ev('JSON.stringify((()=>{'+s+'})())'));
 {const g=S.document.getElementById,yok=new Set();S.document.getElementById=i=>{if(S.byId[i])return S.byId[i];if(yok.has(i))return null;const e=g(i);if(!e)yok.add(i);return e;};}/* olmayan kimlik her karede 10 MB'ı taramasın */
 if(PI===0){/* kayıt, ocak, eski kayıt: sınıftan bağımsız */
  S.ev("try{classPlayable406=()=>true}catch(e){};SHIP176.pass=1;startGame(newPlayer('cadi','QA',0),true);1");await S.kos(1500);S.clean();S.ev("MODE='play';P.lvl=16;P.gold=9e4;P.mats.demir=99;P.mats.ruh=40;P.mats.kor=9;P.load=['c_kivilcim','c_atestopu','c_buzhalka',null,null];calcStats();1");
  let r=j("const o=OCAK871;o.html();o.S.a='c_atestopu';o.S.b='c_buzhalka';const g=P.gold,k=o.dik();return[k,P.load.indexOf(k),P.load[2],P.gold<g,P.dikis870.length]");assert.deepEqual(r,['dk_c_atestopu__c_buzhalka',1,'c_buzhalka',true,1],'ocakta dikiş');
  r=j("const o=OCAK871;o.html();o.S.a='c_buzhalka';o.S.b='c_atestopu';const k=o.dik();o.S.a='c_zincir';o.S.b='c_buzmizrak';o.dik();o.S.a='c_zincir';o.S.b='c_atestopu';return[k,P.dikis870.length,o.dik(),SKILLS[k].n!==SKILLS['dk_c_atestopu__c_buzhalka'].n]");assert.deepEqual(r,['dk_c_buzhalka__c_atestopu',3,false,true],'sıra ayrı beceri, en çok üç');
  r=j("save();const L=P.load.slice(),p=loadSave();P=Object.assign(p,{rig:P.rig,x:P.x,z:P.z});autoLoad();return[JSON.stringify(P.load)===JSON.stringify(L),P.dikis870.length,P.load.filter(k=>DIKIS870.mi(k)).length]");assert.equal(r[0],true,'kayıt dönüşü');assert.equal(r[1],3);assert(r[2]>=2);
  r=j("const h=skillsHTML(),x=XP.dikis870.html();return[/data-sock=\"dk_|data-rune=\"dk_/.test(h),/data-sock=\"c_atestopu/.test(h),/undefined|NaN/.test(x),P.load.length,Object.keys(P.sup).some(DIKIS870.mi)]");assert.deepEqual(r,[false,true,false,5,false],'beceri paneli');
  r=j("const q='dk_c_atestopu__c_buzhalka';const c=skillInst(q),a=skillInst('c_atestopu'),t=c.total;P.sup.c_atestopu=[{kind:'support',sk:'brutal',id:1}];const d=skillInst(q).total;P.sup.c_atestopu=[];return[c.cost<a.cost+skillInst('c_buzhalka').cost,t>a.total,d>t*1.05]");assert.deepEqual(r,[true,true,true],'taş dikişe işler, bedel toplamdan az');
  r=j("const q='dk_c_atestopu__c_buzhalka';OCAK871.sok(q);const v=P.load.includes(q)||CLASSES.cadi.sk.includes(q);P.dikis870=[['c_atestopu','yok_boyle'],['c_kivilcim','c_kar'],'bozuk',null];P.load[1]='dk_yok__yok2';autoLoad();return[v,DIKIS870.benim().length,P.load.some(k=>DIKIS870.mi(k)),P.load.length]");assert.deepEqual(r,[false,0,false,5],'sökme ve bozuk kayıt');
  r=j("const p0=P,q=newPlayer('bekci','B',0);q.lvl=20;q.dikis870=[['z_cek','z_cakma']];q.load=['z_savur','dk_z_cek__z_cakma',null,null,null];const o={};for(const k of PERSIST)o[k]=q[k];const eski=localStorage.getItem(SAVEK);localStorage.setItem(SAVEK,JSON.stringify(o));const p=loadSave();localStorage.setItem(SAVEK,eski);return[p.load[1],Object.keys(SKILLS).some(DIKIS870.mi)]");assert.deepEqual(r,['dk_z_cek__z_cakma',false],'eski sınıf göçü dikişi silmez');
  r=j("P.dikis870=[['c_atestopu','c_buzhalka']];DIKIS870.benim();P.load=['c_kivilcim','dk_c_atestopu__c_buzhalka',null,null,null];P.mp=0;P.busy=0;P.cds={c_atestopu:0};const z=useSkill(1);return[z,P.load.join(),DIKIS870.at,P.cds.c_atestopu]");assert.deepEqual([r[0],r[2]],[false,null],'kale ve boş mana yuvayı bozmaz');
  console.log('kayıt ve ocak geçti');}
 let toplam=0;
 for(const c of SINIF.filter((_,i)=>i%PN===PI)){/* dilim sınıf bazında: kurulum her dilimde tekrarlanmasın */
  S.ev(`try{classPlayable406=()=>true}catch(e){};SHIP176.pass=1;startGame(newPlayer('${c}','QA',0),true);1`);await S.kos(1500);S.clean();if(S.ev('P.cls')!==c)S.ev(`P.cls='${c}';P.load=CLASSES.${c}.load.slice();1`);/* 'çok yakında' sınıfları da denensin */S.ev("P.lvl=40;calcStats();1");await S.kat(3,7);await S.kos(200);S.ev('render=()=>{};1');const h0=S.err.length,w0=S.warn.length;
  S.ev(`window.kur8=()=>{for(const e of Z.enemies){e.dead=9;if(e.rig)e.rig.root.visible=false;}Z.enemies.length=0;Z.allies.length=0;Z.hazards.length=0;PROJ.length=0;TIMERS.length=0;P.orbits=[];P.cds={};P.busy=0;P.pend=null;P.whirl=null;P.leap=null;P.dashS=null;P.act=null;P.roll=0;P.dead=false;P.riding=false;P.ail={ign:0,ignD:0,shock:0,chill:0,frozen:0};P.buff={};
    P.x=yer8[0];P.z=yer8[1];P.face=0;P.hp=ST.maxHp;P.mp=ST.maxMp=9e3;for(let i=0;i<4;i++){const e=spawnEnemy(Z,'zombie',P.x+[0,.9,-.9,.2][i],P.z+[1.9,2.7,2.9,3.8][i],0,{aggro:true})||spawnEnemy(Z,ACTS[0].mobs[0],P.x+[0,.9,-.9,.2][i],P.z+[1.9,2.7,2.9,3.8][i],0,{});if(!e)continue;e.max=e.hp=window.can8||1e7;e.spd=0;e.cd=99;e.kd8=1;e.rig.root.visible=true;}};
   {let q=null,en=-1;for(let y=6;y<Z.H-6;y++)for(let x=6;x<Z.W-6;x++){let n=0;for(let i=-5;i<=5;i++)for(let k=-5;k<=5;k++)if(cellAt(Z,x+i,y+k)===0)n++;if(n>en){en=n;q=[x+.5,y+.5];}}window.yer8=q;}1`);
  const L=j("return CLASSES[P.cls].sk.filter(k=>DIKIS870.uygun(k))");assert(L.length>=8,c+' dikilebilir '+L.length);
  if(process.argv.includes('--denge')){await denge(S,j,L,c);continue;}
 const R=[];
  for(const a of L)for(const b of L){if(a===b)continue;toplam++;
   const k=j(`const k=DIKIS870.ac('${a}','${b}',P.cls);P.dikis870=[['${a}','${b}']];P.load=[CLASSES[P.cls].load[0],k,null,null,null];P.skLock=1;DIKIS870.benim();kur8();window.oz0=DIKIS870.S.oz;const s=skillInst(k);const r=useSkill(1);return{k,r,yuva:P.load[1]===k,n:P.load.length,cd:P.cds[k],cdt:SKILLS[k].cd,bed:Math.round(9e3-P.mp),c:s.cost,ad:SKILLS[k].n,at:DIKIS870.at}`);
   assert(k.r===true&&k.yuva&&k.n===5&&k.at===null,'atış '+k.k+' '+JSON.stringify(k));assert(k.cd>0&&k.cd<=k.cdt+.01,'soluk '+k.k+' '+k.cd);
   for(let i=0;i<34||i<150&&S.ev('DIKIS870.S.oz-oz0<1');i++)S.adim(50);/* vuruş duraklaması oyun saatini yavaşlatır: kare değil sonuç beklenir */
   const r=j("let h=0;for(const e of Z.enemies)h+=e.max-e.hp;return{oz:DIKIS870.S.oz-oz0,h,err:DIKIS870.S.err,x:Number.isFinite(P.x+P.z),yk:P.load.length}");
   if(r.oz<1)console.log('boş',k.k,j('return[P.dead,P.hp,MODE,PANEL,Z.kind,P.cds,TIMERS.length,!!P.pend]'));assert(r.oz>=1,'öz açılmadı '+k.k);assert(r.oz<=5,'öz sınırı '+k.k+' '+r.oz);assert(r.err===0&&r.x&&r.yk===5,'hata '+k.k+' '+JSON.stringify(r)+S.warn.slice(-2));
   R.push([k.ad,SKILLSn(S,a),SKILLSn(S,b),r.oz,Math.round(r.h)]);await new Promise(q=>setImmediate(q));}
  const sifir=R.filter(r=>!(r[4]>0));console.log(c,L.length,'beceri',R.length,'çift · hasarsız',sifir.length,sifir.slice(0,6).map(r=>r[1]+'+'+r[2]).join(', '));
  if(DOK)R.forEach(r=>console.log('  ',r.join(' | ')));
  const ad=new Set(R.map(r=>r[0]));assert.equal(ad.size,R.length,'ad tekrarı '+c);
  const hy=[...new Set(S.err.slice(h0))];assert.deepEqual(hy.slice(0,3),[],'sayfa hatası '+c);const u=[...new Set(S.warn.slice(w0))].filter(x=>/dikis|870|beceri773|ON /.test(x));assert.deepEqual(u.slice(0,3),[],'uyarı '+c);}
 console.log('Dikiş 870:',toplam,'çift geçti.');process.exit(0);
})().catch(e=>{console.error(e);process.exit(1);});
function SKILLSn(S,k){return S.ev(`SKILLS['${k}'].n`);}
/* --denge: dikişin bir atışı, iki kaynağın aynı düşmanlara art arda (iki sırayla, iyisi; biri ötekini kesiyorsa tek başına olanı) atılmasına oranla ne vurur.
   Taban art arda atıştır, çünkü 751'in element birleşimleri (aşırı yük, plazma…) iki kaynak yan yana gelince de patlar; ayrı ayrı ölçüm bunu dikişe yazıyordu.
   Yarısı önde küme, yarısı çevrede halka; süren beceri bitene dek beklenir; kritik kapalı. Sütunlar: oran, taşıyan, öz, dikiş, a→b, b→a, özün payı, dikişte birleşim payı.
   --tekrar=4, --json=dosya, --cift=a+b,c+d, --kritik (kritikler açık); KOK=başka derleme klasörü */
async function denge(S,j,L,c){
 if(!process.argv.includes('--kritik'))S.ev("{const f=skillInst;skillInst=function(){const s=f.apply(this,arguments);if(s)s.crit=-1e3;return s;};}ST.luckyChain=0;1");S.ev("window.can8=Math.round(ENEMY.zombie.hp*zoneMul({...Z,floor:38,alvl:40}).hp);window.v8=0;window.o8=0;window.c8=0;window.k8={};ON.add('hit',(e,s,d)=>{if(!k8[s.key])return;v8+=d;if(s.oz870)o8+=d;if(s.call)c8+=d;},0,'qa8');1");
 const arg=(a,v)=>(process.argv.find(x=>x.startsWith('--'+a+'='))||'='+v).replace(/^.*?=/,''),TEK=+arg('tekrar',4);
 const at=async(...K)=>{const R=[0,0,0];for(let n=0;n<TEK;n++){
   j(`P.load=[null,'${K[0]}',${K[1]?`'${K[1]}'`:'null'},null,null];P.skLock=1;kur8();if(${n%2})Z.enemies.forEach((e,i)=>{const r=[1.9,2.7,2.9,3.8][i],a=i*1.571;e.x=P.x+Math.sin(a)*r;e.z=P.z+Math.cos(a)*r;});for(const e of Z.enemies){e.ux=e.x;e.uz=e.z;}try{TER.length=0;}catch(e){}for(const e of Z.enemies){e.max=can8;e.hp=1e9;}v8=o8=c8=0;k8={'${K[0]}':1,'${K[1]||''}':1};window.ik8=${K[1]?1:0};return useSkill(1)`);
   let son=0,sessiz=0;for(let i=0;i<300;i++){S.ev('for(const e of Z.enemies){e.x=e.ux;e.z=e.uz;e.hp=1e9;}if(ik8&&!(P.busy>0||P.pend||P.whirl||P.leap||P.dashS)&&useSkill(2))ik8=0;1');S.adim(50);if(i%10===9){const v=S.ev('v8');sessiz=v>son||S.ev('ik8')?0:sessiz+1;son=v;if(i>=39&&sessiz>=3)break;}}
   const v=j('return[v8,o8,c8,ik8]');if(v[3])console.log('   ikinci atılamadı',K.join('+'));R[0]+=v[0];R[1]+=v[1];R[2]+=v[2];await new Promise(q=>setImmediate(q));}return R.map(x=>x/TEK);};
 const TC=arg('cift','').split(',').filter(Boolean).map(x=>x.split('+')),tek={};
 const cift=TC.length?TC.filter(([a,b])=>L.includes(a)&&L.includes(b)):L.flatMap((a,i)=>L.slice(i+1).map(b=>[a,b])).filter((_,n)=>(Math.imul(n+1,2654435761)>>>0)%PN===PI).flatMap(([a,b])=>[[a,b],[b,a]]);
 const O=[],yaz=()=>{if(arg('json',''))require('fs').writeFileSync(arg('json',''),JSON.stringify(O));};
 for(const[a,b]of cift){for(const[x,y]of[[a,b],[b,a]])tek[x+y]=tek[x+y]||(await at(x,y))[0];for(const x of[a,b])tek['|'+x]=tek['|'+x]??(await at(x))[0];const k=j(`const k=DIKIS870.ac('${a}','${b}',P.cls);P.dikis870=[['${a}','${b}']];DIKIS870.benim();return k`),h=await at(k),t=Math.max(tek[a+b],tek[b+a],tek['|'+a],tek['|'+b]);O.push([+(h[0]/(t||1)).toFixed(2),a,b,Math.round(h[0]),Math.round(tek[a+b]),Math.round(tek[b+a]),Math.round(h[1]),Math.round(h[2])]);yaz();}
 if(!O.length)return;O.sort((p,q)=>p[0]-q[0]);
 console.log(c,O.length,'çift · oran ortanca',O[O.length>>1][0],'%10',O[Math.floor(O.length*.1)][0],'%90',O[Math.floor(O.length*.9)][0]);O.forEach(o=>console.log('  ',o.join(' ')));}
