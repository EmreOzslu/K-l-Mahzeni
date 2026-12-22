"""V9-B05 · üç gizli patron: iz, koşul, dövüş mekaniği, yalnız oradan düşen ödül. ?c714=0 kapatır."""
from ad710_ortak import kos
G = "const git=async f=>{enterFloor(f,77);for(let i=0;i<220&&!(Z.floor===f&&Z.kind==='dungeon');i++)await new Promise(r=>setTimeout(r,120));BOON_OPEN=false;P.lvl=30;P.dead=false;calcStats();P.hp=ST.maxHp;document.querySelectorAll('.modal,#atl7').forEach(x=>x.remove());};const bek=async(f,n)=>{for(let i=0;i<(n||120)&&!f();i++)await new Promise(r=>setTimeout(r,120));return !!f()};const tk=(n,fn)=>{for(let i=0;i<n;i++){fn&&fn();XTICK.forEach(x=>{try{x(.05)}catch(e){}})}};"
async def f(t):
    J = lambda js: t.pg.evaluate("s=>window.__ev(s)", "(async()=>{" + G + js + "})()")
    r = await J("P.sir714=null;let n=0,L=0;for(const f of [4,6,8,9,11,12,13,14,16,18]){await git(f);const i=Z.inter.find(i=>i.kind==='iz714');if(i){L++;i.act();}}return [L,Object.values(P.sir714.iz).reduce((a,b)=>a+b,0)]")
    t.ok(r[0] >= 2 and r[0] == r[1], f'izler bulunuyor ve sayılıyor {r}')
    # Umbar: düşman yakındayken olmaz, sessizlikte olur
    r = await J("await git(13);MODE='play';P.act=null;tk(700,()=>{MODE='play';P.act=null;});const a=!!Z.umb714;Z.enemies.forEach(e=>{e.dead=9;});P.hp=ST.maxHp;tk(640,()=>{MODE='play';P.act=null;P.moving=0;});const b=!!Z.umb714;const c=await bek(()=>Z.sir714==='umbar');return [b,c,Z.name]")
    t.ok(r[0] and r[1], f'Umbar otuz nefeste geldi {r}')
    DOV = "P.x=Z.arena.x;P.z=Z.arena.z+4;const ok=await bek(()=>{MODE='play';P.dead=false;P.x=Z.arena.x;P.z=Z.arena.z+4;P.hp=ST.maxHp;tk(1);return Z.lord&&Z.lord.e},200);if(!ok)return ['yok',MODE,Z.lordWait,Z.lordAt57,Z.lordArena,PANEL,!!P.dead];const e=Z.lord.e;"
    r = await J(DOV + "const L=Z.lord.L;e.u7=null;let g=LD_LMECH[L.k];const n0=Z.tele.length;g(e,L,.05);e.u7.t=0;e.u7.s=99;g(e,L,.05);P.act=null;P.roll=0;for(let i=0;i<50;i++){P.act=null;g(e,L,.05)}const s=e.ail.stunned;e.u7.t=0;e.u7.s=99;g(e,L,.05);const n1=Z.tele.length;for(let i=0;i<20;i++){P.x+=.1;g(e,L,.05)}return [ok,e.name,s>1,Z.tele.length>n1]")
    t.ok(r[0] and r[2] and r[3], f'Umbar: duranı bulamadı, kıpırdayanı buldu {r}')
    r = await J("const e=Z.lord.e;P.eq.boots=null;killEnemy(e,skillInst(P.load[0]));const ok=await bek(()=>Z.ground.map(o=>o.it&&o.it.uid).concat(P.inv.map(i=>i.uid),Object.values(P.eq).map(i=>i&&i.uid)).includes('s714_umbar'),160);return [ok,P.sir714.yen]")
    t.ok(r[0] and r[1].get('umbar') == 1, f'ödül düştü {r}')
    # Morwe
    r = await J("await git(17);P.sir714.iz.morwe=1;await git(27);P.gold=4000;const it=Z.inter.find(i=>i.kind==='adak714');const h=it&&it.hidden;Z.exitIt.hidden=false;const g=P.gold;it.act();const ok=await bek(()=>Z.sir714==='morwe');return [!!it,h,g-P.gold,ok]")
    t.ok(r == [True, True, 1000, True], f'Morwe: adak çağırdı {r}')
    r = await J(DOV + "const L=Z.lord.L,g=LD_LMECH[L.k];e.u7=null;g(e,L,.05);const c=e.u7;c.t=0;g(e,L,.05);Z.tele.slice().forEach(q=>q.onRes&&q.onRes());const n=c.g.length;P.x=c.g[0].x;P.z=c.g[0].z;g(e,L,.05);const b=P.b714;e.hp=e.max*.6;const h=e.hp;const q=c.g[0];e.x=q.x;e.z=q.z;q.t=3;P.x+=9;g(e,L,.05);return [ok,n>0,b,e.hp>h]")
    t.ok(r == [True, True, 1, True], f'Morwe: altını alan güçlenir {r}')
    # Gölge
    r = await J("const e=Z.lord.e;e.lord=Object.assign({},e.lord);e.sir714=null;P.hp=ST.maxHp*.2;const iv=setInterval(()=>{if(Z.sir714==='morwe')P.hp=Math.min(P.hp,ST.maxHp*.2)},20);killEnemy(e,skillInst(P.load[0]));clearInterval(iv);const ok=await bek(()=>Z.sir714==='golge',200);return ok")
    t.ok(r, 'Gölge: az canla lord düşürünce ayağa kalktı')
    r = await J(DOV + "const L=Z.lord.L;LD_LMECH[L.k](e,L,.05);const n=Z.tele.length;e.u7.q=0;ON.emit('skill',1);return [ok,Z.tele.length-n]")
    t.ok(r[0] and r[1] >= 1, f'Gölge: beceri geri döndü {r}')
    r = await J("const all=[];for(let i=0;i<400;i++){const u=makeUnique(40);all.push(u.uid)}return all.filter(u=>/^s714/.test(u)).length")
    t.ok(r == 0, 'ödüller başka yerden düşmüyor (400 eşsizde 0)')
    r = await J("const o=[];for(const id of ['s714_umbar','s714_morwe','s714_golge']){const u=makeUnique(30,null,id);u.unid=false;P.eq[u.slot]=u;o.push(!!UEFF[uEffOf(u)]&&UEFF[uEffOf(u)].d.length>30)}calcStats();tk(60,()=>{P.act=null});return o.concat(uList().length>=3)")
    t.ok(all(r), f'üç eşyanın kuralı çalışıyor {r}')
kos(f, q='?lang=tr', raf=150)
