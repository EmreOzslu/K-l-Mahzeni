"""V9-B04 · on elle kurulmuş kat: plan ulaşılabilir, sahneler çalışır, tuzak kalmaz. ?c713=0 kapatır."""
from ad710_ortak import kos
SIM = "const git=async f=>{enterFloor(f,77);for(let i=0;i<220&&!(Z.floor===f&&Z.kind==='dungeon'&&Z.el713===f);i++)await new Promise(r=>setTimeout(r,120));BOON_OPEN=false;P.lvl=30;P.dead=false;P.hp=ST.maxHp;};const sim=(s,fn)=>{for(let i=0;i<s*20;i++){T+=.05;if(fn)fn();KAT713&&XTICK.forEach(x=>{try{x(.05)}catch(e){}});updTele&&updTele(.05);}};"
TARA = """(from)=>{const W=Z.W,s=new Uint8Array(W*Z.H),q=[Math.floor(from.z)*W+Math.floor(from.x)];s[q[0]]=1;while(q.length){const c=q.pop();for(const d of [1,-1,W,-W]){const n=c+d;if(!s[n]&&Z.grid[n]===0){s[n]=1;q.push(n)}}}return s;}"""
async def f(t):
    J = lambda js: t.pg.evaluate("s=>window.__ev(s)", "(async()=>{" + SIM.replace("updTele&&updTele(.05);", "") + "const tara=" + TARA + ";" + js + "})()")
    r = await J("""const o=[];for(const f of [5,10,15,20,25,30,35,40,45,50]){await git(f);const s=tara(Z.start),bad=Z.rooms.filter(r=>{for(let y=r.y;y<r.y+r.h;y++)for(let x=r.x;x<r.x+r.w;x++)if(s[y*Z.W+x])return false;return true}).map(r=>r.k713);
     o.push([f,Z.el713,bad.join(''),Z.enemies.filter(e=>!s[Math.floor(e.z)*Z.W+Math.floor(e.x)]).length,Z.enemies.length,Z.boss?1:Z.mid?2:Z.lord?3:0])}return o""")
    print(r)
    t.ok(all(x[1] == x[0] for x in r), 'on kat elle kuruldu')
    t.ok(all(x[2] == ('v' if x[0] == 30 else '') for x in r), 'her oda ulaşılır (30: kilitli bölme hariç)')
    t.ok(all(x[3] == 0 for x in r), 'duvar arkasında düşman yok')
    t.ok([x[5] for x in r] == [3, 3, 3, 3, 2, 3, 3, 3, 3, 1], 'lord, muhafız ve patron yerinde')
    # 5: çan
    r = await J("await git(5);const _a=after;after=(t,f)=>f();for(const e of Z.enemies){e.x=Z.start.x;e.z=Z.start.z}P.x=36.5;P.z=46.5;const w=()=>Z.grid.filter(c=>c===2).length,a=w(),c0=Z.inter.length;Z.inter.find(i=>i.kind==='sahne713').act();after=_a;return [a,w(),Z.inter.length-c0]")
    t.ok(r[0] > 50 and r[1] == 0 and r[2] == 2, f'5: çan suyu çekti, iki sandık çıktı {r}')
    # 10: köprü düşer ve geri gelir, oyuncu kıyıya çekilir
    r = await J("await git(10);Z.enemies.forEach(e=>{e.x=Z.start.x;e.z=Z.start.z});P.x=39.5;P.z=50.5;P.ifr=0;P.hp=ST.maxHp;for(let i=0;i<30;i++)Z.tk713(.05);const a=[P.z,cellAt(Z,39,50),P.hp<ST.maxHp];for(let i=0;i<300;i++)Z.tk713(.05);return a.concat(cellAt(Z,39,50))")
    t.ok(r[0] > 57 and r[1] == 2 and r[2] and r[3] == 0, f'10: tahta düştü, kıyıya çekti, sonra döndü {r}')
    r = await J("await git(10);P.x=39.5;P.z=57.4;let n=0;for(;n<200&&P.z>33;n++){P.z-=.05*ST.move;Z.tk713(.05);if(P.z>58)return -1}return n*.05")
    t.ok(0 < r < 10, f'10: durmadan koşan geçer ({r:.1f} sn)')
    # 15: heykeller
    r = await J("await git(15);const L=Z.brk.filter(b=>b.kind==='heykel713'),e0=Z.enemies.length;L.forEach(b=>breakProp(b));return [L.length,Z.enemies.length-e0,Z.ice713]")
    t.ok(r == [8, 3, 8], f'15: 8 heykel, 3 pusu {r}')
    # 20: pota düşmanı da yakar
    r = await J("await git(20);const e=Z.enemies.find(e=>!e.guard&&e.rar<2);e.x=27.5;e.z=54;P.x=38.5;P.z=53;P.hp=ST.maxHp;const h=e.hp;Z.inter.find(i=>i.kind==='sahne713').act();for(let i=0;i<3;i++)Z.tk713(.05);const k=Z.tele.length;const t0=Z.tele[Z.tele.length-1];e.x=27.5;e.z=54;t0.onRes();return [k>0,e.hp<h||!!e.dead]")
    t.ok(r == [True, True], f'20: pota aktı, düşman yandı {r}')
    # 25: ışık yakar, sütun saklar
    r = await J("await git(25);Z.enemies.forEach(e=>{e.x=Z.start.x;e.z=Z.start.z});P.ifr=0;P.x=40.5;P.z=62;let n=0;for(let i=0;i<320;i++){P.hp=ST.maxHp;Z.tk713(.05);if(P.hp<ST.maxHp)n++}P.x=39.5;P.z=58.2;let m=0;for(let i=0;i<320;i++){P.hp=ST.maxHp;Z.tk713(.05);if(P.hp<ST.maxHp)m++}return [n,m]")
    t.ok(r[0] > 0 and r[1] < r[0], f'25: ışık yakıyor, sütun arkası korunaklı {r}')
    # 30: defter sırası
    r = await J("await git(30);const B=()=>Z.inter.filter(i=>i.kind==='sahne713');const ad=s=>B().find(i=>i.label.startsWith(s));const g=()=>cellAt(Z,25,15);const a=g(),e0=Z.enemies.length;ad('Borçlar').act();const w=Z.enemies.length-e0;B().forEach(b=>b.used=0);ad('Doğumlar').act();ad('Borçlar').act();ad('Ölümler').act();return [a,w,g()]")
    t.ok(r == [1, 5, 0], f'30: yanlış sıra uyandırdı, doğru sıra açtı {r}')
    # 35: kök yürekleri
    r = await J("await git(35);const a=cellAt(Z,39,28),L=Z.brk.filter(b=>b.kind==='yurek713');for(const b of L){b.hp=1;breakProp(b)}return [a,L.length,cellAt(Z,39,28)]")
    t.ok(r == [1, 3, 0], f'35: üç yürek, dikenler kurudu {r}')
    # 40: top
    r = await J("await git(40);const it=Z.inter.find(i=>i.kind==='sahne713');const e=Z.enemies.find(e=>!e.guard&&e.rar<2);P.x=36;P.z=57;it.act();const t0=Z.tele[Z.tele.length-1];e.x=33;e.z=60;t0.onRes();return !!e.dead")
    t.ok(r is True, '40: top hattaki düşmanı öldürdü')
    # 45: körük
    r = await J("await git(45);P.x=39;P.z=49;const n0=Z.tele.length;for(let i=0;i<70;i++)Z.tk713(.05);const a=Z.tele.length-n0;Z.brk.filter(b=>b.kind==='koruk713').forEach(b=>{b.hp=1;breakProp(b)});const n1=Z.tele.length;for(let i=0;i<200;i++)Z.tk713(.05);return [a>0,Z.tele.length-n1]")
    t.ok(r[0] and r[1] <= 0, f'45: ızgaralar üfledi, körük kırılınca sustu {r}')
    r = await J("await git(50);return [!!Z.arena,typeof Z.tk713,cellAt(Z,Math.floor(Z.arena.x),Math.floor(Z.arena.z))]")
    t.ok(r == [True, 'function', 0], f'50: taht çanağı {r}')
kos(f, q='?lang=tr', raf=150)
