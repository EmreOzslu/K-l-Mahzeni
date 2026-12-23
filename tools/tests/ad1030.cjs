// V10-B1 · ganimetin değeri: node tools/tests/ad1030.cjs [kat,kat] [derleme klasörü]
const path=require('path');let k=0;const ok=(c,m)=>{console.log(c?'  ✔':'  ✘',m);if(!c)k++;};
(async()=>{const S=await require('./sahne766.cjs').bas(process.argv[3]||path.join(__dirname,'../..'));const ev=s=>S.ev('(()=>{'+s+'})()');
 ev("globalThis.L9=[];const a=dropItem;dropItem=function(it){if(it&&it.kind==='gear')L9.push([it.rar,itemValue(it),it.kt||0]);return a.apply(this,arguments)};return 1");
 for(const f of (process.argv[2]||'10,30,49').split(',').map(Number)){
  await S.kat(f,107);const g=ev(`P.lvl=${Math.max(3,Math.round(f*.85))};P.maxFloor=${f};calcStats();L9.length=0;return PARA728.gelir(${f})`);
  const n=ev('return Z.enemies.length');for(let i=0;i<n;i+=8){ev("P.hp=ST.maxHp;for(const e of Z.enemies.filter(e=>!e.dead&&!e.ally).slice(0,8)){e.shieldT=0;e.hp=1;try{killEnemy(e,null,{dx:0,dz:1,over:.1,el:'phys'})}catch(x){}}return 1");await S.kos(200);}await S.kos(1500);
  const top=ev('return L9.filter(x=>x[0]<5).reduce((a,x)=>a+x[1],0)'),iz=ev('return L9.filter(x=>x[2]!==Z.floor).length+"/"+L9.length');
  const [r3,r4,r5]=[3,4,5].map(r=>ev(`const it=${r===5?'makeMythic(20)':`makeGear(lootIl08(Z),${r})`};return itemValue(it)`));
  ok(r3>=g*.05&&r3<=g*.12,f+'. kat efsanevi '+r3+' / gelir '+g);ok(r4>=g*.12&&r4<=g*.25,f+'. kat eşsiz '+r4);ok(r5>=g*.7&&r5<=Math.max(g*1.5,2400),/* taban: sv 40 mitik zaten 2376 */f+'. kat mitik '+r5);
  ok(top<=g*.9,/* tek katın şansı; ortalama %19–45 */ f+'. kat eşya satışı toplam '+top+' (%'+Math.round(top/g*100)+')');ok(iz.startsWith('0/'),f+'. kat damgasız düşen '+iz);
  const y=JSON.parse(ev(`for(const s of DOLL)P.eq[s]=null;calcStats();const il=lootIl08(Z);for(let i=0;i<70;i++){const it=makeGear(il,2);it.unid=false;if(it.cls&&it.cls!==P.cls)continue;if(isUpgrade(it)>0){P.eq[slotFor(it)]=it;calcStats();}}
   return JSON.stringify([2,3,4].map(r=>{let u=0,n=0;for(let i=0;i<200;i++){const it=makeGear(il,r);it.unid=false;if(it.cls&&it.cls!==P.cls)continue;n++;if(isUpgrade(it)>0)u++;}return Math.round(u/n*100)}))`));
  console.log('   yükseltme olasılığı % nadir, efsanevi, eşsiz:',y.join(', '));}
 // döngü: parayla alınan eşya kârla satılamaz
 const d=JSON.parse(ev("PANEL='npc';const q=[];try{q.push(makeGear(43,4).kt||0);}finally{PANEL=null}CIM47.buy++;q.push(makeGear(43,3).kt||0);CIM47.buy--;return JSON.stringify(q)"));ok(d.every(x=>x===0),'panelden ve tüccardan alınan damgasız '+d);
 ok(ev("P.maxFloor=5;const it=makeGear(20,3);return itemValue(it)<PARA728.gelir(5)*.6"),'derin kattan taşınan eşya oyuncunun kendi derinliğini aşmaz');
 ok(ev("const it=makeGear(20,3);it.rar=6;return Number.isFinite(itemValue(it))"),'ilahi eşyanın fiyatı sayı');
 ok(ev("P.maxFloor=50;const it=makeGear(20,3);it.unid=false;return /Satarsan|Sells for/.test(tipFull({src:'inv',it}))"),'çanta metni satış değerini söyler');
 console.log(k?k+' hata':'V10-B1 geçti');process.exit(k?1:0);
})().catch(e=>{console.error(e);process.exit(1)});
