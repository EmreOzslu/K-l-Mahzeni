"""V9-B07 · üç düşman soyu."""
from ad710_ortak import kos
G = "const git=async f=>{enterFloor(f,77);for(let i=0;i<220&&!(Z.floor===f&&Z.kind==='dungeon');i++)await new Promise(r=>setTimeout(r,120));BOON_OPEN=false;P.lvl=30;P.dead=false;calcStats();P.hp=ST.maxHp;document.querySelectorAll('.modal,#atl7').forEach(x=>x.remove());};const tk=(n,fn)=>{for(let i=0;i<n;i++){fn&&fn(i);XTICK.forEach(x=>{try{x(.05)}catch(e){console.warn('715 tick',e)}})}};const full=()=>{MODE='play';P.dead=false;P.hp=ST.maxHp;};"
async def f(t):
    J = lambda js: t.pg.evaluate("s=>window.__ev(s)", "(async()=>{" + G + js + "})()")
    r = await J("await git(22);Z.enemies.length=0;Z.soy716L=[];Z.kv717=null;const e=SOY716.mk('kulucka716',P.x+4,P.z,{aggro:1});const hp6=()=>{full();for(const o of Z.enemies)if(o.k716==='yumurta716')o.hp=o.max=1e6};tk(50,hp6);const eg=Z.enemies.filter(o=>o.k716==='yumurta716').length;let y=0;tk(190,()=>{full();hp6();y=Math.max(y,Z.enemies.filter(o=>o.k716==='yavru716').length)});return [!!e,eg,y,Z.soy716L.map(a=>[a.k716,a.tm.hat,a.dead,a.hp,+dist(a.x,a.z,P.x,P.z).toFixed(1)])]")
    t.ok(r[0] and r[1] >= 1 and r[2] >= 2, f'kuluçka: yumurta ve yavru {r}')
    r = await J("Z.enemies.length=0;Z.soy716L=[];const e=SOY716.mk('ayna716',P.x,P.z+3,{aggro:1});e.max=e.hp=1e6;const s=skillInst(P.load[0]);const v=face=>{e.face=face;const h=e.hp;for(let i=0;i<20;i++){e.mt716=performance.now()/1000;e.ail.frozen=0;e.ail.stunned=0;dealHit(e,s,1,{})}return h-e.hp};const a=Math.atan2(P.x-e.x,P.z-e.z);const on=v(a),ar=v(a+3.14);SOY716.crack(e);const c=SOY716.mk('cilaci716',P.x+2,P.z+5,{aggro:1});c.tm.cl=0;tk(2,full);for(let i=0;i<40&&!(e.mh716===1);i++)await new Promise(r=>setTimeout(r,120));return [Math.round(on),Math.round(ar),e.mh716]")
    t.ok(r[0] * 4 < r[1] and r[2] == 1, f'ayna: önden {r[0]}, arkadan {r[1]}; cilacı onardı {r[2]}')
    r = await J("Z.enemies.length=0;Z.soy716L=[];Z.dead716=[[P.x+2,P.z],[P.x+3,P.z],[P.x+2,P.z+1]];const e=SOY716.mk('dikici716',P.x+4,P.z,{aggro:1});e.tm.st=0;tk(2,full);let y;for(let i=0;i<60&&!y;i++){full();await new Promise(r=>setTimeout(r,120));y=Z.enemies.find(o=>o.k716==='yamali716')}return [!!y,y&&y.n716,Z.dead716.length,Object.keys(ENEMY).filter(k=>ENEMY[k].soy716).length]")
    t.ok(r == [True, 3, 0, 9], f'dikici üç ölüyü birleştirdi {r}')
    r = await J("let n=0;for(let s=1;s<200;s++)if(SOY716.pickF(25,s*7919))n++;return n/199")
    t.ok(.3 < r < .6, f'soy sıklığı %{r*100:.0f}')
kos(f, q='?lang=tr', raf=150)
