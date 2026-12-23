/* 1034 · yönetici sınama kahramanları. node tools/tests/ad1034.cjs [kök] */
(async()=>{const S=await require('./sahne766.cjs').bas(process.argv[2]);let bad=0;
 const ok=(a,b,n)=>{if(!b)bad++;console.log((b?'✔ ':'✘ ')+a+(n!==undefined?' · '+n:''));},ev=s=>JSON.parse(S.ev('JSON.stringify((()=>{'+s+'})()??null)'));
 ok('yönetici olmayana kapalı',ev('return YON1034.S.ok')===false);
 let r=ev("MODE='title';const n=YON1034.dogur(),D=[];for(let i=0;i<NSLOT;i++){const d=JSON.parse(localStorage.getItem(slotKey(i))||'null');if(d&&d.yon1034)D.push([i,d.name,d.cls,d.lvl,d.maxFloor,d.xp,d.createdAt>0]);}return [n,D,YON1034.dogur()]");
 ok('iki kahraman 1. seviye doğar, ikinci basış çoğaltmaz',r[0]===2&&r[1].length===2&&r[1].every(d=>d[1].length<=16&&d[3]===1&&d[4]===1&&d[5]===0&&d[6])&&r[2]===0,JSON.stringify(r[1]));
 for(const d of r[1]){ev(`SHIP176.pass=1;setSlot(${d[0]});startGame(Object.assign(newPlayer('${d[2]}','${d[1]}',0),JSON.parse(localStorage.getItem(slotKey(${d[0]})))),false);return 1`);await S.kos(1200);
  const q=ev("YON1034.donat();const K=Object.values(P.eq).filter(Boolean);return [P.lvl,P.gold,K.length,Math.max(...K.map(i=>i.rar)),P.inv.map(i=>[i.rar,i.up,i.cls||P.cls]),ST.maxHp,P.acts,P.load,YON1034.liste().length,YON1034.liste().every(x=>{const i=YON1034.yap(x);return i.rar===6&&i.up===9&&i.base===x[1].n;}),JSON.stringify(P.inv).length]");
  ok(d[1]+': 60. seviye, sıradan takım giyili',q[0]===60&&q[2]===9&&q[3]===2&&q[5]>0&&q[5]<1e5,'can '+Math.round(q[5])+' '+q[7]);ok('çantada 8 İlahi +9',q[4].filter(i=>i[0]===6&&i[1]===9&&i[2]===d[2]).length===8,q[10]+' bayt');ok('hazinedeki her eşya üretilir',q[9],q[8]+' çeşit');
  ok('harcanan yerine gelir',ev('P.gold=0;P.mats.kor=0;YON1034.doldur();return P.gold>1e6&&P.mats.kor===9999'));
  ok('kayıtta kalır',ev(`save();const x=JSON.parse(localStorage.getItem(slotKey(${d[0]})));return x.yon1034===1&&x.yonK1034===1&&x.lvl===60`));
  ev('const it=P.inv.find(i=>i.slot==="armor");P.eq.armor=it;calcStats();return 1');ok('İlahi zırh giyilir',ev('return ST.maxHp>0&&Number.isFinite(ST.maxHp)'));}
 console.log(bad?`✘ ${bad} hata`:'✔ ad1034 geçti');process.exit(bad?1:0);})().catch(e=>{console.error(e);process.exit(1);});
