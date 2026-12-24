/* 1031 · V10-B5: 50. kat patronunun dövüş saati. node tools/tests/ad1031.cjs [kök] */
(async()=>{const S=await require('./sahne766.cjs').bas(process.argv[2]);let bad=0;
 const ok=(a,b,n)=>{if(!b)bad++;console.log((b?'✔ ':'✘ ')+a+(n!==undefined?' · '+n:''));},ev=s=>JSON.parse(S.ev('JSON.stringify((()=>{'+s+'})())')),bekle=async ms=>{for(let t=0;t<ms;t+=300){ev('P.ifr=9;return 1');await S.kos(Math.min(300,ms-t));}};/* oyuncu ölürse patron saati durur; ölçülen oyuncunun dayanması değil */
 const gir=async f=>{ev("P.lvl=43;calcStats();P.hp=ST.maxHp;return 1");await S.kat(f,5);ev("const p=Z.arena||Z.start;P.x=p.x+3;P.z=p.z;return 1");await bekle(4000);},PT="const e=Z.enemies.find(e=>e.boss);",
  VUR="P.x=e.x+3;P.z=e.z;P.hp=ST.maxHp;const s=skillInst(P.load[0]);";
 ok('saat açık',ev('return PAT1031.AK'));
 const k=ev('return [PAT1031.carpan(.5,18),PAT1031.carpan(.9,2),PAT1031.carpan(.1,30)]');
 ok('takvimde ×1, önde kırılır, geride artar',k[0]===1&&k[1]<=.1&&k[2]>1.5&&k[2]<=3,k.join(' / '));
 await gir(50);
 let r=ev(PT+"if(!e)return null;"+VUR+"e.phT=0;e.shieldT=0;const m=e.max;dealHit(e,s,1e6,{});return [e.name,e.hp/e.max,e.dead,!!e.diz971,PAT1031.S.e===e]");
 ok('dev vuruş patronu tek seferde bitiremez',r&&r[1]>.8&&!r[2]&&!r[3]&&r[4],JSON.stringify(r));
 r=ev(PT+"const a=e.hp;e.hp-=e.max*.9;return [a/e.max,e.hp/e.max]");ok('yanık ve zehir takvimin önüne geçemez',r[1]>.8,r.join(' → '));
 /* mühür: hiç vurulmasa da 12–13 sn'de yıkılır */
 r=ev(PT+"PAT1031.S.t=14;e.hp=e.max*.65;return 1");await bekle(1500);r=ev(PT+"return [!!(e.bm&&e.bm.pil),e.bm&&e.bm.pil&&e.bm.pil.filter(p=>!p.dead).length]");ok('mühür sütunları çıktı',r[0]&&r[1]===3,r.join());
 let t=0;for(;t<30;t++){await bekle(700);if(ev(PT+"P.hp=ST.maxHp;P.x=e.x+12;return !!e.bm.pd"))break;}
 const sm=ev('return PAT1031.S.m');ok('sütun kırılmasa da mühür çözülür',t<30&&sm>10&&sm<14,sm.toFixed(1)+' sn');
 /* süre dolunca diz çöker, sonraki iki vuruş bitirir */
 r=ev(PT+VUR+"PAT1031.S.t=40;e.phT=0;e.shieldT=0;e.hp=5;dealHit(e,s,50,{});return [e.hp,!!e.diz971,e.dead]");ok('vakti gelince diz çöker (971)',r[1]&&!r[2],JSON.stringify(r));
 for(let i=0;i<6;i++){await bekle(700);ev(PT+"if(!e||e.dead)return 1;"+VUR+"dealHit(e,s,1,{});return 1");}ok('iki vuruşla biter',ev(PT+"return !e||!!e.dead"));
 /* öteki patronlara dokunmaz */
 await gir(25);r=ev("const e=Z.enemies.find(e=>e.boss||e.mid||e.lord);if(!e)return [1];return [PAT1031.bizim(e)?0:1,e.name]");ok('25. kat muhafızı etkilenmez',r[0]===1,r[1]||'patron yok');
 console.log(bad?`✘ ${bad} hata`:'✔ ad1031 geçti');process.exit(bad?1:0);})().catch(e=>{console.error(e);process.exit(1);});
