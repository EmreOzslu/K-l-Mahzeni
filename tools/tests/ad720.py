"""V9-B11 B12 · kale inşaatı ve yaşayan halk."""
from ad710_ortak import kos
G = "const wait=ms=>new Promise(r=>setTimeout(r,ms));const git=async f=>{enterFloor(f,77);for(let i=0;i<220&&!(Z.floor===f&&Z.kind==='dungeon');i++)await wait(120);BOON_OPEN=false;P.dead=false;P.hp=ST.maxHp;document.querySelectorAll('.modal,#atl7').forEach(x=>x.remove());};const tk=n=>{for(let i=0;i<n;i++)XTICK.forEach(x=>{try{x(.05)}catch(e){console.warn('720 tick',e)}})};"
async def f(t):
    J = lambda js: t.pg.evaluate("s=>window.__ev(s)", "(async()=>{" + G + js + "})()")
    r = await J("""P.insa720=null;P.halk721=null;if(Z!==TOWN)goTown();await wait(2500);INS720.sync();tk(30);const r=INS720.rec();r.isci=99;P.gold=1e6;const bfs=()=>{const W=TOWN.W,H=TOWN.H,s=new Uint8Array(W*H),q=[Math.floor(TOWN.start.z)*W+Math.floor(TOWN.start.x)];s[q[0]]=1;let n=0;while(q.length){const c=q.pop();n++;for(const d of [1,-1,W,-W]){const k=c+d;if(!s[k]&&TOWN.grid[k]===0){s[k]=1;q.push(k)}}}return [n,s]};
const a=bfs()[0];const top=[];for(const k of INS720.KY)for(let l=0;l<3;l++){const ok=INS720.raise(k);const g=INS720.MESH[k].geometry;g.computeBoundingBox();top.push([k,l+1,ok,+g.boundingBox.max.y.toFixed(1)])}const [b,S]=bfs();const alan=INS720.KY.reduce((q,k)=>q+INS720.Y[k].w*INS720.Y[k].h,0);
const P0=[];const add=p=>p&&p.length>=2&&P0.push(p);[PATROL29.flat(),SWEEP29.flat(),RIM29,FISH29,DOCK29,WASH29,STALL29].forEach(L=>L.forEach(add));for(const k in SPOT29)SPOT29[k].forEach(add);const ins=P0.filter(p=>TOWN.ins720.has(Math.floor(p[1])*TOWN.W+Math.floor(p[0]))).length;const it=TOWN.inter.filter(i=>TOWN.ins720.has(Math.floor(i.z)*TOWN.W+Math.floor(i.x))).map(i=>i.kind+' '+(i.label||''));
return {ok:top.every(x=>x[2]),yuk:top,a,b,alan,ins,it,isci:99-r.isci}""")
    t.ok(r['ok'] and r['isci'] == 36, f"6 yapı 3 kat: {r['isci']} işçi")
    y = r['yuk']; t.ok(all(y[i][3] < y[i+1][3] for i in range(18) if i % 3 < 2), f"her katta yükseliyor {[x[3] for x in y]}")
    t.ok(r['a'] - r['b'] <= r['alan'] + 4, f"kale yolu kapanmadı: yürünür alan {r['a']} → {r['b']} (yapı {r['alan']})")
    t.ok(r['ins'] == 0 and not r['it'], f"yapılar iş noktasına ve istasyona denk gelmiyor {r['ins']} {r['it']}")
    r = await J("const L=[];const o0=P.fl.slice();P.fl[0]=1;P.maxIn720=0;await git(6);const f=P.fl[0];tk(2);const e=Z.enemies.find(e=>!e.dead);P.ifr=0;const v=ON.first?ON.first('hurt',100,e,'phys','attack'):null;return [f,KIR718?INS720.tasMul():0,itemValue(makeGear(10,2))>0]")
    t.ok(r[0] >= 3 and r[1] == 2 and r[2], f'yapı etkileri: iksir {r[0]}, taş çarpanı {r[1]}')
    r = await J("P.halk721=null;P.insa720={isci:0,toplam:0,y:{}};let n=0;for(const f of [3,4,6,7,8,9]){await git(f);const i=Z.inter.find(i=>i.kind==='esir720');if(i){n++;Z.enemies.length=0;const k=P.insa720.isci;i.act();if(P.insa720.isci!==k+1)return 'sayılmadı'}}return [n,P.insa720.isci]")
    t.ok(r != 'sayılmadı' and r[0] >= 1, f'esir işçi bulundu ve kurtarıldı {r}')
    r = await J("""P.halk721=null;if(Z!==TOWN)goTown();await wait(2500);tk(30);const n=HK29.list.find(o=>o.job==='derin').n,N=HK29.list.length,d=HALK721.friends(n);const c1=HK29.list.slice(0,20).map(o=>JSON.stringify(plan29(o,5).map(s=>[s[0],s[1]])).length);const c2=HK29.list.slice(0,20).map(o=>JSON.stringify(plan29(o,5).map(s=>[s[0],s[1]])).length);
HALK721.die(n,12);tk(30);const N2=HK29.list.length,an=d.map(x=>HALK721.greet(x)).filter(x=>x&&x.includes(n)).length;const s=JSON.parse(JSON.stringify(P.halk721));HALK721.saved('Eirik');const g=HALK721.greet('Eirik');P.halk721=null;tk(1);HALK721.hide();const N3=HK29.list.length;return [N,N2,an,d.length,g,N3,Object.keys(HALK721.OZ).length,Object.keys(HALK721.OZ).filter(k=>!HALK29.some(h=>h[0]===k)),JSON.stringify(c1)===JSON.stringify(c2),TOWN.inter.some(i=>i.kind==='anma721'),s.olu.length]""")
    t.ok(r[1] == r[0] - 1 and r[2] == r[3] and r[5] == r[0] and r[8] and r[10] == 1, f'ölü programdan çıktı, {r[2]} dostu andı, kayıt değişince döndü {r}')
    t.ok(r[6] == 20 and not r[7], f'yirmi sakinin kendi cümlesi var {r[7]}')
kos(f, q='?lang=tr', raf=150)
