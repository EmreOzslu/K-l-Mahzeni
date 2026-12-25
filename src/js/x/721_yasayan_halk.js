/* 721 · V9-B12 · Yaşayan halk: 29'un kadrosu (71 sakin, günlük program) hatırlamaya başlar.
     Mahzene inen avcı ve derin işçilerinden biri esir düşebilir. Kurtarırsan adını anar. Gördüğün halde bırakırsan ölür: programdan çıkar, kuyu başında mumu yanar, dostları onu anar.
     Selam işine göre: kurtardıkların, ölüler, düşürdüğün patronlar, yükselttiğin yapılar, kendi ölümlerin. Yirmi sakinin kendi cümlesi vardır.
   Program saatten hesaplanır; ölü, kurtarılan ve son selam kayıttadır: P.halk721. Kapatma: ?c721=0 */
const HALK721=(()=>{
 const T=(a,b)=>T16(a,b),AK=acik710(721);
 PERSIST.push('halk721');
 const R0=()=>{const r=P.halk721||(P.halk721={});r.olu=r.olu||[];r.kur=r.kur||[];r.sel=r.sel||{};return r;};
 const risk=()=>HALK29.filter(h=>(h[4]==='derin'||h[4]==='avci')&&!R0().olu.some(o=>o.n===h[0]));
 function pickLost(h){if(!AK)return null;const r=R0(),L=risk().filter(x=>!r.kur.includes(x[0]));if(!L.length||r.olu.filter(o=>!o.s).length>=5||(h>>>13)%100>=45)return null;const x=L[(h>>>5)%L.length];return{n:x[0],t:x[1]};}
 function saved(n){const r=R0();if(!r.kur.includes(n))r.kur.push(n);save();}
 /* gördün ve bıraktın */
 let zs=null,seen=null;
 XTICK.push(()=>{if(!AK||!P)return;if(Z!==zs){if(zs&&seen&&zs.esir720===seen&&P===own&&!P.dead)die(seen.n,zs.floor);zs=Z;seen=null;own=P;return;}
  const w=Z&&Z.esir720;if(w&&w.n&&!seen){const it=Z.inter.find(i=>i.kind==='esir720');if(it&&dist(it.x,it.z,P.x,P.z)<5.5){seen=w;msg(`<b style="color:#e8c8a0">${w.n}</b> · ${T('kaleden biri. Seni tanıdı.','is from the keep. They know you.')}`);}}});
 let own=null;
 function friends(n){const a=HALK29.find(h=>h[0]===n);return a?HALK29.filter(h=>h[0]!==n&&h[2]!=='kid'&&(h[3]===a[3]||h[4]===a[4])).slice(0,5).map(h=>h[0]):[];}
 function die(n,f){const r=R0();if(r.olu.some(o=>o.n===n))return;r.olu.push({n,f,d:friends(n)});hide();grave();save();after(3,()=>msg(`<i style="color:#b0a090">${n} ${T('yukarı dönmedi.','did not come back up.')}</i>`));}
 function hide(){if(typeof HK29==='undefined'||!HK29.list)return;const D=new Set(R0().olu.map(o=>o.n));for(let i=HK29.list.length-1;i>=0;i--){const o=HK29.list[i];if(!D.has(o.n))continue;if(o.root)o.root.visible=false;if(o.inter){const q=TOWN.inter.indexOf(o.inter);if(q>=0)TOWN.inter.splice(q,1);}o.vis=false;HK29.list.splice(i,1);HK29.kay721=(HK29.kay721||[]).concat(o);}
  /* başka kayda geçildiyse geri getir */
  const K=HK29.kay721;if(K)for(let i=K.length-1;i>=0;i--)if(!D.has(K[i].n)){const o=K[i];if(o.root)o.root.visible=true;if(o.inter)TOWN.inter.push(o.inter);HK29.list.push(o);K.splice(i,1);}}
 let gm=null;
 function grave(){if(!TOWN||!TOWN.group||typeof KIR718==='undefined')return;if(gm){TOWN.group.remove(gm);gm.geometry.dispose();gm=null;const i=TOWN.inter.findIndex(q=>q.kind==='anma721');if(i>=0)TOWN.inter.splice(i,1);}const L=R0().olu;if(!L.length)return;
  const b=new THREE.BoxGeometry(1,1,1),c=new THREE.CylinderGeometry(1,1,1,8),s=new THREE.SphereGeometry(1,7,5),A=[[b,0,.12,0,3.2,.24,.9,0x4a4640]];L.forEach((o,i)=>{const x=(i-(L.length-1)/2)*.56;A.push([c,x,.42,0,.08,.36+i%2*.12,.08,0xd8cba8],[s,x,.72+i%2*.06,0,.05,.09,.05,0xffb050],[b,x,.55,-.3,.36,.62,.1,0x6a645a]);});
  const p=freeSpot(TOWN,36.5,33.5);gm=KIR718.ob(TOWN,KIR718.paint(A),p.x,0,p.z);TOWN.inter.push({kind:'anma721',x:p.x,z:p.z+.6,r:1.6,label:T('Dönmeyenler','Those who did not return'),g:null,act(){say(T('Dönmeyenler','Those who did not return'),L.map(o=>o.k97?`${o.n}, ${T(...[['kavgada öldü','killed in a fight'],['bir gece gitti','left one night'],['sürüldü','exiled'],['Divan kararıyla asıldı','hanged by the Divan']][o.k97-1])}`:o.k94?`${o.n}, ${o.k94===1?T('öldürüldü','murdered'):T('asıldı','hanged')}`:o.s?`${o.n}, ${T('kül öksürüğü','the ash cough')}`:`${o.n}, ${o.f}. ${T('kat','floor')}`),'#c8b898');}});}
 /* ---------- selam ---------- */
 const boss=()=>P.kills721||0;
 const OZ={Bodil:[T('Tencereye bir tabak fazla koydum. Senin tabağın.','I put one more plate by the pot. It is yours.')],Gunna:[T('Masan boş. Kimseyi oturtmuyorum.','Your table is empty. I let no one sit there.')],Eirik:[T('Aşağıda benim adımı duyarsan inanma, borç meselesi.','If you hear my name below, do not believe it. It is about a debt.')],Hauk:[T('Eserleri değil, ayak izlerini say. Fazla çıkan sensindir.','Count footprints, not relics. The extra pair is yours.')],Torge:[T('Usta kılıcına baktı, bir şey demedi. Beğendi yani.','The master looked at your blade and said nothing. That means he likes it.')],Hrefna:[T('İksirin kokusu değişmiş. Ya da sen.','Your potion smells different. Or you do.')],Isolf:[T('Adını deftere üçüncü kez yazıyorum. İki kez silmiştim.','I am writing your name in the ledger a third time. I had crossed it out twice.')],Haldor:[T('Kapı senin için açık. Ama önce botlarını sil.','The gate is open to you. Wipe your boots first.')],Hollis:[T('Eskiden ben de inerdim. Dizim hâlâ orada.','I used to go down too. My knee is still there.')],Sabeth:[T('Senin için dua etmedim, sayı tuttum.','I did not pray for you. I kept count.')],Mira:[T('Çocuklar senin yürüyüşünü taklit ediyor. Topallamasan iyi olur.','The children copy your walk. Try not to limp.')],Elke:[T('Dün gece kuyudan sesin geldi. Sen buradaydın.','I heard your voice from the well last night. You were here.')],Rolf:[T('Kılıcını değil, uykunu bile.','Sharpen your sleep, not your sword.')],Sander:[T('Sana bir şarkı yazdım. Sonunu bekliyorum.','I wrote you a song. I am waiting for the ending.')],Hedda:[T('Yaran iyileşmiş. Öbürü duruyor.','Your wound has healed. The other one has not.')],Nils:[T('Kazmanın ucu kırıldı. Taş değil, dişmiş.','The tip of my pick broke. It was not stone, it was tooth.')],Nessa:[T('Bana bak. Tamam, hâlâ sensin.','Look at me. Good, it is still you.')],Tobin:[T('Nöbeti sana göre ayarlıyorum artık.','I set my watch by you now.')],Bram:[T('Senin sandığın en ağırı. İçinde ne var, sormuyorum.','Your chest is the heaviest. I do not ask what is in it.')],Corvin:[T('Kargalar sen inince susuyor.','The crows go quiet when you descend.')]};
 function greet(n){const r=R0(),k=(r.sel[n]=(r.sel[n]||0)+1),A=[];
  if(r.kur.includes(n))A.push([T('Beni oradan sen çıkardın. Bunu her sabah hatırlıyorum.','You got me out of there. I remember it every morning.'),T('Hayatımı borçluyum. Bir de içki.','I owe you my life. And a drink.')][k%2]);
  for(const o of r.olu)if(o.d&&o.d.includes(n))A.push([`${o.n} ${T('için bir mum yaktım. Sen de oradaymışsın.','has a candle from me. They say you were there.')}`,`${T('Handa','At the inn')} ${o.n} ${T('için bir bardak ayırıyoruz hâlâ.','still has a cup set aside.')}`,`${o.n} ${T('seni severdi. Bunu bil yeter.','was fond of you. Just know that.')}`][k%3]);
  if(k%3===1&&OZ[n])A.push(OZ[n][0]);
  const y=typeof INS720!=='undefined'&&P.insa720?INS720.KY.filter(q=>INS720.lv(q)>0):[];if(y.length&&k%3===2)A.push(`${INS720.Y[y[k%y.length]].n} ${T('yükseliyor. Kale yıllardır küçülüyordu.','is rising. The keep has only ever shrunk.')}`);
  if(boss()>0&&k%4===0)A.push(T('Patronu devirdiğini duyduk. Çan iki kez çaldı.','We heard you felled the master of the deep. The bell rang twice.'));
  if((P.deaths||0)>2&&k%5===3)A.push(T('Kaç kez öldün? Yok, söyleme.','How many times have you died? No, do not tell me.'));
  return A[0]||null;}
 if(AK){if(typeof talk29==='function'){const _t=talk29;let g=null;talk29=function(o){g=o&&o.kind!=='kid'?greet(o.n):null;try{return _t.apply(this,arguments);}finally{g=null;}};const _s=show29;show29=function(o,t){return g?_s.call(this,o,g):_s.apply(this,arguments);};}
  ON.add('kill',e=>{if(e&&e.boss&&!e.lord)P.kills721=(P.kills721||0)+1;},0,'halk721');PERSIST.push('kills721');}
 let last=null,t=0;XTICK.push(dt=>{if(!AK||Z!==TOWN||(t-=dt)>0)return;t=1;if(last!==P||HK29.n721!==HK29.list.length){last=P;hide();HK29.n721=HK29.list.length;grave();}});
 return{pickLost,saved,die,greet,friends,rec:R0,OZ,hide,grave};
})();
