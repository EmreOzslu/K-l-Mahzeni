/* 1032 · V10-B4: komşu kat zorluğu. node tools/tests/ad1032.cjs [kök] */
(async()=>{const S=await require('./sahne766.cjs').bas(process.argv[2]);let bad=0;
 const ok=(a,b,n)=>{if(!b)bad++;console.log((b?'✔ ':'✘ ')+a+(n!==undefined?' · '+n:''));},ev=s=>JSON.parse(S.ev('JSON.stringify((()=>{'+s+'})())'));
 ok('açık',ev('return EGRI1032.AK'));
 let r=ev('return [EGRI1032.kat(23,80),EGRI1032.kat(36,39),EGRI1032.kat(3,37),EGRI1032.kat(20,46)]');
 ok('kalabalıkta düşer, tenhada artar, 3. kat yumuşar, sınır içinde',r[0]<.8&&r[0]>=.72&&r[1]>1&&r[1]<=1.18&&r[2]<.85&&Math.abs(r[3]-1)<.02,r.map(x=>x.toFixed(2)).join(' / '));
 r=ev('return [1,2,3,4,9].map(EGRI1032.yum)');ok('kötü şans payı iki candan sonra başlar, ×0,55 altına inmez',r[0]===1&&r[1]===1&&r[2]<1&&r[3]<r[2]&&r[4]===.55,r.join(' / '));
 await S.kat(23,5);r=ev('return [Z.k1032,EGRI1032.S.n,EGRI1032.kat(23,EGRI1032.S.n)]');ok('kata girince bir kez uygulanır',r[0]>0&&r[0]===r[2],r.join(' / '));
 await S.kat(50,5);ok('patron katına dokunmaz',ev('return Z.k1032?0:1'));
 console.log(bad?`✘ ${bad} hata`:'✔ ad1032 geçti');process.exit(bad?1:0);})().catch(e=>{console.error(e);process.exit(1);});
