// 996 · Cüzdan Hırsızı tavanı ve Myrwen ödül tavanı (FERAH 5b'nin ayrıca sınanmayan iki parçası)
(async()=>{const S=await require('../sahne766.cjs').bas();const ev=S.ev;let k=0;const A=(o,a)=>{console.log(o?'✔':'✘',a);if(!o)k=1;};
 ev("P.lvl=20;calcStats();1");await S.kat(9,77);ev("P.gold=1e7;1");ev("FEV.hirsiz(Z);1");for(let i=0;i<40&&!ev("Z.enemies.some(e=>e.thief)");i++)await S.kos(300);
 const g=ev('PARA728.gelir(9)'),st=ev("(Z.enemies.find(e=>e.thief)||{}).stolen");A(st===Math.floor(g*.5),`hırsız 10 milyonluk keseden yarım katlık geliri çalar: ${st} (kat geliri ${g})`);
 const g0=ev('P.gold');ev("{const e=Z.enemies.find(e=>e.thief);e.shieldT=0;e.inv11=0;e.hp=1;killEnemy(e,null,{dx:0,dz:1,over:.1,el:'phys'});}1");await S.kos(300);A(ev('P.gold')-g0>=st*2,`öldürünce iki katı döner: +${ev('P.gold')-g0}`);
 const od=n=>ev(`(()=>{tq10().mira={s:1,c:0,n:${n}};const a=P.gold;qgReward10('mira');return P.gold-a;})()`);const a=od(5),b=od(20),c=od(60);A(a<b&&b===c,`Myrwen ödülü 5/20/60. görevde ${a}/${b}/${c}`);
 A(!S.err.length,'hata yok '+S.err.slice(0,2));process.exit(k);})();
