"""V9-B06 · beş patronun ikinci perdesi."""
from ad710_ortak import kos
G = "const git=async f=>{enterFloor(f,77);for(let i=0;i<220&&!(Z.floor===f&&Z.kind==='dungeon');i++)await new Promise(r=>setTimeout(r,120));BOON_OPEN=false;P.lvl=30;P.dead=false;calcStats();P.hp=ST.maxHp;document.querySelectorAll('.modal,#atl7').forEach(x=>x.remove());};const tk=(n,fn)=>{for(let i=0;i<n;i++){fn&&fn(i);XTICK.forEach(x=>{try{x(.05)}catch(e){console.warn('715 tick',e)}})}};const full=()=>{MODE='play';P.dead=false;P.hp=ST.maxHp;};"
async def f(t):
    J = lambda js: t.pg.evaluate("s=>window.__ev(s)", "(async()=>{" + G + js + "})()")
    # güvenli alan her turda var, bağlı ve yakın
    r = await J("const o=[];for(let m=0;m<5;m++)for(let s=0;s<6;s++){let n=0,b=0,far=0;for(let x=-1;x<=1;x+=.05)for(let y=-1;y<=1;y+=.05){if(x*x+y*y>1)continue;n++;if(PRD715.rule(m,x,y,s,[.3,.2])){b++;let q=9;for(let a=-1;a<=1;a+=.1)for(let c=-1;c<=1;c+=.1)if(a*a+c*c<.95&&!PRD715.rule(m,a,c,s,[.3,.2]))q=Math.min(q,Math.hypot(a-x,c-y));far=Math.max(far,q)}}o.push([m,s,+(b/n).toFixed(2),+far.toFixed(2)])}return o")
    t.ok(all(x[2] < .9 and x[3] < 1.0 for x in r), f'her turda güvenli yer var; en geniş tehlike %{max(x[2] for x in r)*100:.0f}')
    r = await J("""SET.bolum485=false;const out=[];for(let a=0;a<5;a++){await git(a*50+50);if(!Z.arena){out.push([a,'arena yok',Z.floor]);continue}P.x=Z.arena.x;P.z=Z.arena.z;for(let i=0;i<60&&!Z.bossE;i++){full();await new Promise(r=>setTimeout(r,100));}
const e=Z.bossE;if(e)e.dmg=ST.maxHp*.1;if(!e){out.push([a,'yok']);continue}await new Promise(r=>setTimeout(r,2500));/* 681 tanıtım kamerası oyuncuyu korur */full();e.act=null;e.phT=0;e.spd=0;e.hp=e.max*.45;let w=0;if(a)PRD715.start(Z,e);tk(3,full);const on=!!PRD715.S,warn=PRD715.S&&!PRD715.S.on;tk(70,full);const S=PRD715.S;let hx=0;const say=()=>{P.ifr=0;P.roll=0;P.shield=0;if(P.hp<ST.maxHp-.01)hx++;full()};full();
let q=null;for(let i=0;i<400&&!q;i++){const g=R(0,6.28),r0=R(1,S.R-1),X=Z.arena.x+Math.sin(g)*r0,Y=Z.arena.z+Math.cos(g)*r0;if(PRD715.bad(X,Y))q=[X,Y]}P.ifr=0;P.roll=0;tk(40,()=>{say();if(S.m!==0||!hx){P.x=q[0];P.z=q[1]}});const h1=hx;P.ail.ign=0;hx=0;full();P.ail={ign:0,ignD:0,shock:0,chill:0,frozen:0};tk(8,()=>{say();const s=PRD715.nearSafe(Z.arena.x,Z.arena.z);P.x=s[0];P.z=s[1]});const h2=hx;
out.push([e.t,on,warn,!!S.on,h1>0,h2]);killEnemy(e,skillInst(P.load[0]));tk(2,full);out[out.length-1].push(!PRD715.S);}return out""")
    for x in r: t.ok(len(x) == 7 and x[1] and x[2] and x[3] and x[4] and x[5] <= 1 and x[6], f'ikinci perde {x}')
kos(f, q='?lang=tr', raf=150)
