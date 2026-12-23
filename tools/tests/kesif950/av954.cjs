// 954 · Büyük av: iz yatağa çıkar, eşikte kaçar, üç kat sürer, ölünce kupa; tek vuruş avı bitirmez; ölüp dönen avı kaybetmez. node tools/tests/kesif950/av954.cjs
const path=require('path'),K=path.resolve(__dirname,'../../..');let n=0,kt=0;const ok=(a,b,c)=>{n++;if(!b){kt++;console.log('✘',a,c===undefined?'':JSON.stringify(c));}else console.log('✔',a);};
(async()=>{const S=await require('../sahne766.cjs').bas(K,{}),J=s=>JSON.parse(S.ev('JSON.stringify((()=>{'+s+'})())')||'null');
S.ev("ON.add('die',()=>true,9999,'t');P.lvl=40;calcStats();P.kan950={y:0,o:0};1");
const bil="const e=AV954.S.e,z=Z;return{ev:e&&e.av954,ad:e&&e.name,h:e&&+(e.hp/e.max).toFixed(3),yol:AV954.S.yol&&AV954.S.yol.length,acik:AV954.S.yol&&AV954.S.yol.every(p=>cellAt(z,p[0]|0,p[1]|0)===0),yurur:e&&KSF950.alan(z,z.start.x,z.start.z)[(e.z|0)*z.W+(e.x|0)],iz:z.inter.filter(i=>i.kind==='iz954').length,r:P.av954}";
await S.kat(6,9);ok('x av yok',!J('return AV954.S.e'));
await S.kat(8,9);const a=J(bil);ok('ilk uygun katta av başlar',a.ev===1&&a.h===1&&a.yol>10&&a.acik&&a.yurur>14&&a.iz>=2,a);
S.ev("Z.inter.filter(i=>i.kind==='iz954').forEach(i=>i.act());1");ok('işaret okumak hasarı artırır',J('return P.av954.b>=2'));
await S.kat(8,9);ok('ölüp aynı kata dönünce dev yerinde',J(bil).ev===1);
S.ev("window.E=AV954.S.e;P.x=E.x+3;P.z=E.z;const q=freeSpot(Z,P.x,P.z);P.x=q.x;P.z=q.z;E.max;dealHit(E,skillInst(P.load[0]||CLASSES[P.cls].load[0]),1e7,{});1");const b=J('return [E.hp/E.max,E.dead||0,!!E.don954]');ok('dev tek vuruşta ölmez, eşikte durur',Math.abs(b[0]-.67)<.01&&!b[1]&&b[2],b);
await S.kos(600);const c=J('return [!!E.kac954,E.x,E.z]');S.ev("dealHit(E,skillInst(P.load[0]||CLASSES[P.cls].load[0]),1e7,{});1");ok('kaçarken ölmez',c[0]&&!J('return E.dead||0'));let t=0;while(J('return !!AV954.S.e')&&t++<34)await S.kos(500,50);ok('çıkışa varıp gider',!J('return !!AV954.S.e')&&J('return P.av954.ev===2&&P.av954.g===8&&Z.enemies.indexOf(E)<0'),[t,J('return P.av954')]);
await S.kat(10,5);ok('dönüm katında beklemede',!J('return !!AV954.S.e')&&J('return P.av954.ev===2'));ok('aradaki katta kanlı iz çıkışa gider',J('return !!AV954.S.m&&AV954.S.gecen===1'));
await S.kat(11,5);const d=J(bil);if(!d.ev){console.log('✘ durdu',d);process.exit(1);}ok('ikinci katta yaralı dev, kanlı iz',d.ev===2&&d.h===.67&&d.yol>10,d);S.ev("window.E=AV954.S.e;AV954.git(E);1");
await S.kat(13,5);const e=J(bil);ok('üçüncü katta son yatak',e.ev===3&&e.h===.34,e);const m0=J('calcStats();return ST.allMore||0');
S.ev("window.E=AV954.S.e;E.aggro=true;const q=freeSpot(Z,E.x+4,E.z);P.x=q.x;P.z=q.z;for(let i=0;i<4;i++)AV954.ozel(E),E.act=null;1");await S.kos(1800);ok('özel vuruşlar uyarı halkasıyla iner',S.err.length===0);
S.ev("P.hp=ST.maxHp;dealHit(E,skillInst(P.load[0]||CLASSES[P.cls].load[0]),1e7,{});1");await S.kos(1200);ok('üçüncüde ölür, kupa kalır',J("return E.dead>0&&!P.av954&&P.avk954[Z.act]===1"),J('return [E.dead,P.av954,P.avk954]'));
await S.kat(16,5);ok('hemen ardından yeni av yok',!J('return !!AV954.S.e'));
S.ev("P.avs954=null;SET.k954=false;1");await S.kat(18,5);ok('kapatınca av yok',!J('return !!AV954.S.e'));S.ev("SET.k954=true;1");
const w=S.warn.filter(x=>/^95\d |^ON \w+ av954/.test(x));ok('uyarı yok',!w.length,w.slice(0,3));ok('hata yok',!S.err.length,S.err.slice(0,3));console.log(kt?kt+' HATA':'temiz',n);process.exit(kt?1:0);})();
