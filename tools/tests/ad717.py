"""V9-B08 · birbirine düşman gruplar."""
from ad710_ortak import kos
G = "const git=async f=>{enterFloor(f,77);for(let i=0;i<220&&!(Z.floor===f&&Z.kind==='dungeon');i++)await new Promise(r=>setTimeout(r,120));BOON_OPEN=false;P.lvl=30;P.dead=false;calcStats();P.hp=ST.maxHp;document.querySelectorAll('.modal,#atl7').forEach(x=>x.remove());};const tk=(n,fn)=>{for(let i=0;i<n;i++){fn&&fn(i);XTICK.forEach(x=>{try{x(.05)}catch(e){console.warn('715 tick',e)}})}};const full=()=>{MODE='play';P.dead=false;P.hp=ST.maxHp;};"
async def f(t):
    J = lambda js: t.pg.evaluate("s=>window.__ev(s)", "(async()=>{" + G + js + "})()")
    r = await J("const o=[];for(let a=0;a<5;a++)for(let b=11;b<=47;b+=3){let n=0;for(let i=0;i<3;i++)if(KVG717.isF(b+i,a))n++;o.push(n)}return Math.min(...o)")
    t.ok(r >= 1, 'her üç katta en az bir kavga')
    r = await J("""let f=11;while(!KVG717.isF(f,0))f++;await git(f);const K=Z.kv717;if(!K)return ['kurulmadı',f];const n=K.S.map(s=>s.length);P.x=K.x;P.z=K.q;const it=Z.inter.find(i=>i.kind==='tas717');P.x=it.x;P.z=it.z;it.act();const st=K.st;
for(let i=0;i<900&&K.st===1;i++){full();P.ifr=1;updateEnemies(.05);updateTele(.05);updateTimers(.05);tk(1)}return [n,st,K.st,K.S.map(s=>s.filter(e=>!e.dead).length),f]""")
    t.ok(r[0] != 'kurulmadı' and r[1] == 1 and r[2] == 2 and min(r[3]) == 0, f'kavga kışkırtıldı ve bitti {r}')
    r = await J("await git(14+(KVG717.isF(14,0)?0:KVG717.isF(16,0)?2:3));const K=Z.kv717;if(!K)return 'yok';dealHit(K.S[0][0],skillInst(P.load[0]),.1,{});return [K.st,K.S[0].every(e=>e.an717),K.S[1].some(e=>e.an717)]")
    t.ok(r == [1, True, False], f'vurduğun taraf sana döndü, öbürü dönmedi {r}')
kos(f, q='?lang=tr', raf=150)
