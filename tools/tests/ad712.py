"""V9-B03 · Diyar yasaları: beş kuralın her biri ölçülür; 3–50. katlarda beş diyar da geçer. ?c712=0 kapatır."""
from ad710_ortak import kos
SET = "const S=LAW712.S;const r=Z.rooms.reduce((a,b)=>a.w*a.h>b.w*b.h?a:b);for(const e of Z.enemies)if(!e.dead){e.x=1.5;e.z=1.5;e.aggro=false;}P.x=r.x+r.w/2;P.z=r.y+r.h/2;P.ifr=0;P.hp=ST.maxHp;P.dead=false;const kur=k=>{S.k=null;LAW712.enter();S.k=k;S.z=Z;S.px=P.x;S.pz=P.z;S.v=0;};"
async def f(t):
    dag = await t.fn("const o={};for(let f=3;f<=50;f++){const z=newZone('dungeon',{act:0,alvl:1,floor:f});z.ff=f;z.seed=f*7+1;seeded(z.seed,()=>genDungeon(z));const k=LAW712.realm(z);o[k]=(o[k]||0)+1;}return o")
    print('  dağılım', dag); t.ok(all(dag.get(k, 0) >= 4 for k in ('buz', 'mahzen', 'kor', 'bahce', 'bosluk')), 'beş diyarın hepsi 3–50 arasında var')
    await t.kat(7)
    r = await t.fn(SET + "kur('buz');S.vx=5;S.vz=0;const x=P.x;for(let i=0;i<30;i++){INP.mv.x=INP.mv.z=0;LAW712.tick(1/30);}const d=P.x-x;S.vx=0;return d"); t.ok(r > 1, f'buz: bırakınca {r:.2f} birim kaydı')
    r = await t.fn(SET + "kur('kor');S.v=99;for(let i=0;i<60;i++)LAW712.tick(1/30);const yan=P.hp<ST.maxHp;P.rollCd=0;P.roll=0;doRoll();return [yan,S.v]"); t.ok(r[0] and r[1] < 65, f'kor: 100\'de yandı, takla ısıyı attı {r}')
    r = await t.fn(SET + "kur('mahzen');S.v=100;Z.lights.length=0;for(let i=0;i<300;i++)LAW712.tick(1/30);const a=S.v;P.ifr=0;P.roll=0;return [a,S.far]"); t.ok(r[0] < 95, f'mahzen: yağ azaldı {r}')
    r = await t.fn(SET + "S.k=null;kur('bahce');S.pods.length=0;S.k='bahce';P.roll=0;P.ifr=0;const o=LAW712.pod(P.x+.6,P.z,1);o.t=.1;for(let i=0;i<60;i++)LAW712.tick(1/30);const n=S.pods.length,h=P.hp<ST.maxHp;breakAt(o.x,o.z,.2);return [n,h,o.dead,S.pods.length]"); t.ok(r[0] >= 2 and r[1] and r[2] == 1 and r[3] == r[0] - 1, f'bahçe: çoğaldı, eritti, kesesi kırıldı {r}')
    r = await t.fn(SET + "kur('bosluk');S.echo=0;Z.tele.length=0;P.busy=0;P.pend=null;const e=spawnEnemy(Z,'zombie',P.x+.8,P.z,0);e.hp=e.max=1e6;P.cds={};ON.emit('skill',0);const n=Z.tele.length;for(let i=0;i<60;i++)updateTele(1/30);return [n,e.hp<1e6,P.hp<ST.maxHp]"); t.ok(r == [1, True, True], f'boşluk: yankı düşmanı ve oyuncuyu vurdu {r}')
    t.ok(await t.fn("return LAW712.realm({kind:'dungeon',floor:1,ff:1,hand557:1})===null"), 'elle kurulan ilk katlarda yasa yok')
kos(f, raf=120)
