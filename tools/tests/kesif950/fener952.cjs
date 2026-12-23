// 952 · Feneri kıs: görüş daralır, arkadan tek vuruş, yanındaki uyanmaz, seçkin yarılanır, parlama, kapatma. node tools/tests/kesif950/fener952.cjs
const path=require('path'),K=path.resolve(__dirname,'../../..');let n=0,kt=0;const ok=(a,b,c)=>{n++;if(!b){kt++;console.log('✘',a,c===undefined?'':JSON.stringify(c));}else console.log('✔',a);};
(async()=>{const S=await require('../sahne766.cjs').bas(K,{}),J=s=>JSON.parse(S.ev('JSON.stringify((()=>{'+s+'})())')||'null');
S.ev("ON.add('die',()=>true,9999,'t');P.lvl=30;P.pet=false;P.merc=null;calcStats();1");await S.kat(7,41);
const kur=`P.hp=ST.maxHp;P.busy=0;P.act=null;P.roll=0;Z.enemies.length=0;if(Z.p499){Z.p499.amb=[];Z.p499.wave=null;Z.p499.col=null;}const r=Z.rooms.filter(q=>q!==Z.rooms[0]).sort((a,b)=>b.w*b.h-a.w*a.h)[0];let c=null;for(let x=r.x+2;x<r.x+r.w-2&&!c;x++)for(let y=r.y+5;y<r.y+r.h-5&&!c;y++){let o=1;for(let a=-2;a<=2&&o;a++)for(let b=-5;b<=5;b++)if(cellAt(Z,x+a,y+b)!==0){o=0;break;}if(o)c=[x+.5,y+.5];}window.C=c;const m=ACTS[Z.act].mobs.find(t=>ENEMY[t].ai==='melee')||ACTS[Z.act].mobs[0];window.D1=(x,z,rar)=>{const e=spawnEnemy(Z,m,x,z,rar||0,{});e.tm.w=1e9;e.tm.wa=null;e.rise=0;return e;};`;
ok('yer bulundu',J(kur+'return !!c'));
S.ev("P.x=C[0];P.z=C[1]+4.6;window.E1=D1(C[0],C[1]);E1.face=0;1");ok('açık fenerde 4,6 adımda görülür',J('return YZ623.sees(E1)'));
S.ev("FEN952.gec(true);1");ok('kısılınca aynı yerde görülmez',J('return FEN952.S.on&&!YZ623.sees(E1)'));ok('önünde 3 adımda görülür',J('P.z=C[1]+3;return YZ623.sees(E1)'));ok('arkasında 1 adımda görülmez',J('P.z=C[1]-1.1;return !YZ623.sees(E1)'));
S.ev("P.z=C[1]-1.3;window.E2=D1(C[0]+1.6,C[1]+1.2);E2.face=0;1");await S.kos(900);const h=J("return [!!FEN952.S.hd,E1.aggro,E2.aggro,ST.move]");ok('hançer hedefi seçildi, kimse uyanmadı',h[0]&&!h[1]&&!h[2],h);
S.ev("useSkill(0);1");await S.kos(500);const d=J("return [E1.dead>0,E2.dead||0,E2.aggro,FEN952.S.n]");ok('vuruş tuşu tek darbede indirir',d[0],d);ok('yanındaki uyanmaz',!d[2]&&d[3]===1,d);
S.ev("Z.enemies.length=0;Z.hazards.length=0;PROJ.length=0;P.busy=0;P.x=C[0];P.z=C[1]-1.3;window.E3=D1(C[0],C[1],2);E3.face=0;1");await S.kos(500);S.ev("useSkill(0);1");await S.kos(300);const e3=J("return [E3.hp/E3.max,E3.dead||0,E3.ail.stunned]");ok('seçkin yarılanır, ölmez',e3[0]>.3&&e3[0]<.62&&!e3[1],e3);
S.ev("Z.enemies.length=0;window.B=D1(C[0],C[1]);B.guard=1;1");ok('bekçi hedef olmaz',J("P.x=C[0];P.z=C[1]-1.2;B.face=0;return !FEN952.hedef()"));
S.ev("Z.enemies.length=0;P.busy=0;window.E4=D1(C[0],C[1]);E4.face=3.14;P.x=C[0];P.z=C[1]+2.5;FEN952.S.t=2;FEN952.S.cd=0;FEN952.gec(true);FEN952.S.t=2;FEN952.gec(false);1");ok('fener parlayınca sersemler',J("return !FEN952.S.on&&E4.ail.stunned>1&&E4.aggro"));
S.ev("P.hp=ST.maxHp;P.ifr=0;FEN952.gec(true);enemyHitPlayer(E4,5,'phys','attack');1");ok('hasar yiyince fener açılır',J("return !FEN952.S.on"));
const mv=J("FEN952.gec(false);calcStats();const a=ST.move;FEN952.gec(true);const b=ST.move;FEN952.gec(false,1);return [a,b,ST.move]");ok('kısıkken yavaş, sonra eski hız',mv[1]<mv[0]&&Math.abs(mv[2]-mv[0])<1e-6,mv);
S.ev("SET.k952=false;1");ok('kapatınca kısılmaz',J("FEN952.gec(true);return !FEN952.S.on"));S.ev("SET.k952=true;1");
const w=S.warn.filter(x=>/^95\d |^ON \w+ (fener|kanarya)/.test(x));ok('uyarı yok',!w.length,w.slice(0,3));ok('hata yok',!S.err.length,S.err.slice(0,3));console.log(kt?kt+' HATA':'temiz',n);process.exit(kt?1:0);})();
