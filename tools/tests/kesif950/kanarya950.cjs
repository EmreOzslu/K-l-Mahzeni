// 950 · Kanarya: gizli oda tohumla kurulur, açılmadan ulaşılmaz, açılınca ulaşılır; ötüş, susma, pusu bozma, kapatma. node tools/tests/kesif950/kanarya950.cjs [oda|kus]
const path=require('path'),K=path.resolve(__dirname,'../../..');let n=0,kt=0;const ok=(a,b,c)=>{n++;if(!b){kt++;console.log('✘',a,c===undefined?'':c);}else console.log('✔',a);};
const KIS=process.argv[2]||'';
(async()=>{const S=await require('../sahne766.cjs').bas(K,{}),J=s=>JSON.parse(S.ev('JSON.stringify((()=>{'+s+'})())'));
S.ev("ON.add('die',()=>true,9999,'t');P.lvl=30;calcStats();1");
await S.kat(4,41);const yer=J("return Z.inter.filter(i=>i.kind==='kus950').map(i=>[i.x,i.z,KSF950.alan(Z,i.x,i.z)[(Z.start.z|0)*Z.W+(Z.start.x|0)]])");ok('kuş girişin yanında, yürüyerek ulaşılır',yer.length===1&&yer[0][2]>0,yer);
S.ev("Z.inter.find(i=>i.kind==='kus950').act();1");await S.kos(400);S.clean();S.ev("DLG.q.length=0;DLG.on=false;MODE='play';1");ok('kuş alındı',J('return !!P.kan950'));
let oda=0,iyi=0,ac=0,kap=0,ayni=0;const F=KIS==='kus'?[6,7,8]:[4,6,7,8,11,16,21,33,57];let son=null;
for(const f of F){await S.kat(f,f*13+1);const r=J("const o=Z.oda950;if(!o)return null;const g=Z.grid,W=Z.W,d=KSF950.alan(Z,Z.start.x,Z.start.z);return{dolu:o.K.every(k=>g[k]===1),on:d[(o.on[1]|0)*W+(o.on[0]|0)],b:JSON.stringify(o.K),it:Z.inter.some(i=>i.kind==='oda950')}");
 if(!r)continue;oda++;if(r.dolu&&r.it)kap++;if(r.on>0)iyi++;
 S.ev("P.x=Z.oda950.on[0];P.z=Z.oda950.on[1];KAN950.ac(Z,Z.oda950);1");const a=J("const o=Z.oda950,W=Z.W,d=KSF950.alan(Z,Z.start.x,Z.start.z);return o.K.every(k=>Z.grid[k]===0&&d[k]>0)&&Z.enemies.every(e=>e.dead||true)&&[o.yem,o.kose,o.orta].every(p=>d[(p[1]|0)*W+(p[0]|0)]>0)");if(a)ac++;await S.kos(1400);
 if(!son)son=[f,r.b];}
ok('özel oda sıklığı',oda>=(KIS==='kus'?1:4),oda);ok('kapalıyken duvar',kap===oda);ok('kapı önü ulaşılır',iyi===oda);ok('açılınca tüm oda ulaşılır',ac===oda,[ac,oda]);
await S.kat(son[0],son[0]*13+1);ok('aynı tohum aynı oda',J('return JSON.stringify(Z.oda950.K)')===son[1]);
if(KIS!=='kus')for(const f of [2,5,50])  {await S.kat(f,7);ok('elle kurulu / dönüm katında oda yok '+f,J('return !Z.oda950'));}
if(KIS==='oda'){console.log(kt?kt+' HATA':'temiz',n);process.exit(kt?1:0);}
// ötüş
await S.kat(son[0],son[0]*13+1);S.ev("Z.enemies.length=0;Z.p499&&(Z.p499.amb=[],Z.p499.wave=null,Z.p499.col=null);P.kan950={y:0,o:0};const[a,b]=Z.oda950.on;P.x=a-Z.oda950.n[0]*3;P.z=b-Z.oda950.n[1]*3;1");await S.kos(1500);
let h=J("return [KAN950.S.hal,KAN950.S.h&&KAN950.S.h.kind,KAN950.S.d,KSF950.I.length,KAN950.S.ox*Z.oda950.n[0]+KAN950.S.oz*Z.oda950.n[1]]");ok('gizli odaya öter, notalar oraya uçar',h[0]==='ot'&&h[3]>0&&h[4]>.3,h);
ok('HUD yazısı ok gösterir',/ötüyor [↑↗→↘↓↙←↖]/.test(J("const c=document.getElementById('xhud').querySelector('.x950');return c&&c.textContent||''")),J("const c=document.getElementById('xhud').querySelector('.x950');return c&&c.textContent"));
// susma + pusu
S.ev("window.E1=spawnEnemy(Z,pick(ACTS[Z.act].mobs),P.x-Z.oda950.n[0]*5,P.z-Z.oda950.n[1]*5,0,{});E1.amb623=1;E1.rise=1;E1.rig.root.position.y=-2.2;const q=freeSpot(Z,E1.x,E1.z);E1.x=q.x;E1.z=q.z;E1.max=E1.hp=1e6;for(let i=0;i<5;i++)Z.enemies.push(Object.assign({},E1,{dead:0,amb623:0,x:-90,z:-90,rig:E1.rig}));1");await S.kos(700);h=J("return [KAN950.S.hal,dist(E1.x,E1.z,P.x,P.z),E1.amb623]");ok('gömülü pusuda susar',h[0]==='sus',h);
const vur=s=>J(`const h0=E1.hp;dealHit(E1,skillInst(P.load[0]||CLASSES[P.cls].load[0]),1,{call:1});return h0-E1.hp`);const v1=vur();ok('susmuşken ilk vuruş pusuyu bozar',J('return E1.boz950===1')&&v1>0,v1);
// kayıt ve kapatma
ok('kayıt alanı',J("save();return PERSIST.includes('kan950')"));
S.ev("SET.k950=false;1");await S.kat(son[0],son[0]*13+1);ok('kapatınca oda ve kuş yok',J("return !Z.oda950&&!KAN950.tasir()"));S.ev("SET.k950=true;1");
S.ev("P.kan950=null;1");const w=S.warn.filter(x=>/^95\d /.test(x));ok('950 uyarısı yok',!w.length,w.slice(0,3));ok('hata yok',!S.err.length,S.err.slice(0,3));
console.log(kt?kt+' HATA':'temiz',n);process.exit(kt?1:0);})();
