"""V9-B20 B21 B22 · sonsuz iniş, hız koşusu ve hayalet, haftalık yasa."""
from ad710_ortak import kos
G = "const wait=ms=>new Promise(r=>setTimeout(r,ms));const bek=async(f,n=200)=>{for(let i=0;i<n;i++){if(f())return true;await wait(100)}return false};const temiz=()=>{BOON_OPEN=false;document.querySelectorAll('.modal,#atl7').forEach(x=>x.remove());};const sig=()=>{let h=0;for(const c of Z.grid)h=(h*31+c)|0;return h+'|'+Z.enemies.filter(e=>!e.summon).map(e=>e.t+(e.home?e.home.x|0:Math.round(e.x))+','+e.rar).sort().join(';')};"
async def f(t):
    J = lambda js: t.pg.evaluate("s=>window.__ev(s)", "(async()=>{" + G + js + "})()")
    r = await J("P.lvl=42;P.maxFloor=50;P.acts=0;P.maxFloor=49;const kapali=SON730.acikMi();P.acts=1;P.maxFloor=50;calcStats();P.hp=ST.maxHp;const ok=SON730.basla(1);await bek(()=>Z.yol730);const a=[Z.floor,Z.ff,Z.name,P.son730.d];const L=[];for(let d=1;d<=60;d++)L.push(SON730.kat(d));return [kapali,ok,a,L.every(x=>x>=27&&x<=50),L[9],new Set(L).size]")
    t.ok(not r[0] and r[1] and r[2][3] == 1 and r[3] and r[4] == 50 and r[5] >= 15, f'50 sonrası açılır, zincir 1. bölgede kalır {r}')
    r = await J("""const out=[];for(let i=0;i<4;i++){const z=Z;if(Z.mid)Z.mid.dead=true;if(Z.lord)Z.lord.dead=true;descend();await bek(()=>Z!==z,80);temiz();out.push(P.son730.d);}
      if(Z.mid)Z.mid.dead=true;if(Z.lord)Z.lord.dead=true;descend();await bek(()=>document.querySelector("[data-l730]")&&!document.getElementById('rcO').classList.contains('gwait'));await wait(1000);await bek(()=>!document.getElementById('rcO').classList.contains('gwait'));const b=[...document.querySelectorAll('[data-l730]')];const n=b.length,z5=Z;if(!n)return ['yok',out,Z.name,Z.floor,typeof lordStopsDescent46==='function'&&lordStopsDescent46(Z),!!YOL730.var,document.querySelector('.modal')?.textContent.slice(0,80)];for(let q=0;q<8&&Z===z5;q++){const c=document.querySelector('[data-l730]');if(c)c.click();await bek(()=>Z!==z5,20)}return [out,n,P.son730.l,P.son730.d,P.son730.b,LANET730.z===Z,Z.floor]""")
    if r[0] == 'yok': return t.ok(False, f'lanet seçimi açılmadı {r}')
    t.ok(r[0] == [2, 3, 4, 5] and r[1] == 3 and len(r[2]) == 1 and r[3] == 6 and r[5] and r[4]['y'] > 0, f'5 katta bir lanet seçilir ve kalır {r}')
    r = await J("""temiz();P.dead=false;const o={};const z=Z;const L=k=>{LANET730.kur([k]);LANET730.z=Z;};P.ifr=1e4;P.dead=false;P.hp=ST.maxHp;
      const ana=ON.first?1:1;L('can');P.hp=ST.maxHp;await bek(()=>P.hp<=ST.maxHp*.76,60);o.can=P.hp<=ST.maxHp*.76;
      L('ceset');Z.tele.length=0;const e=spawnEnemy(Z,'zombie',P.x+5,P.z,0,{});killEnemy(e);o.ceset=Z.tele.some(q=>q.own==='e');
      {const top=()=>Z.ground.filter(q=>q.kind==='gold').reduce((a,q)=>a+q.n,0),al=l=>{LANET730.kur(l);LANET730.z=Z;const g=top();dropGold(100,P.x+6,P.z);return top()-g};const a=al([]),b=al(['sizinti']);o.siz=a>0&&b>0&&b<a*.75;o.sz=[a,b];}
      L('av');LANET730.t=95;LANET730.av=0;const m=Z.enemies.length;await bek(()=>Z.enemies.some(q=>q.name==='Avcı'),150);o.av=Z.enemies.some(q=>q.name==='Avcı')||[LANET730.t,LANET730.av,!!Z.boss,Z.enemies.length,P.dead,LANET730.z===Z];
      L('ayak');P.roll=0;P.rollCd=0;P.ail.frozen=0;P.dead=false;doRoll();BOT739.S.think=1e9;BOT739.sim(.1);o.ayak=P.rollCd>.65;
      LANET730.kur([]);const s0=Z.enemies.length;LANET730.kat(Z,['kalabalik','hizli','tas']);o.kal=Z.enemies.length>s0;return o""")
    t.ok(all(v is not False and v != 0 and not (k == 'av' and v is not True) for k, v in r.items()), f'lanetler oyunu değiştiriyor {r}')
    r = await J("""P.son730.l=['deri','tas'];P.son730.d=8;const y=P.son730.b;goTown();await bek(()=>Z===TOWN&&!YOL730.var);const d=SON730.devam(),kal=[P.son730.d,P.son730.l.length,YOL730.var];SON730.basla();await bek(()=>Z.yol730);await wait(200);const x=[P.son730.d,P.son730.l.length];P.ifr=0;P.hp=1;playerDie();await wait(700);return [d,kal,x,P.son730.d,P.son730.l.length,P.son730.son,[{y:5,d:8},{y:3,d:40},{y:5,d:12}].sort((a,b)=>SON730.iyi(b,a)).map(q=>q.y+'/'+q.d)]""")
    t.ok(r[0] == 6 and r[1] == [8, 2, None] and r[2] == [6, 2] and r[3] == 0 and r[4] == 0 and r[5]['y'] == 5 and r[6] == ['5/12', '5/8', '3/40'], f'kaleden sürer, ölüm bitirir, sıra lanet yüküne göre {r}')
    # B21
    r = await J("""let SG='';ON.add('floor',()=>{SG=sig()},-2e6,'t730');respawn();await wait(500);temiz();P.ifr=99;localStorage.removeItem('km_hiz731');for(const k in HIZ731.D)delete HIZ731.D[k];const S1=[],S2=[];const kos=async(S,dx)=>{{const z=Z;HIZ731.basla(1);await bek(()=>Z!==z);}await wait(200);for(let i=0;i<5;i++){temiz();S.push(SG);for(let k=0;k<6;k++){dx=.25*(k+1);P.x+=dx;BOT739.S.think=1e9;BOT739.sim(.4);P.x-=dx;}if(Z.mid)Z.mid.dead=true;if(Z.lord)Z.lord.dead=true;const z=Z;descend();await bek(()=>Z!==z,80);await wait(200);}await wait(300);};
      await kos(S1,.4);const a=HIZ731.S.son;await bek(()=>document.querySelector('[data-h731]'),60);temiz();const izk=HIZ731.D[P.cls+1].iz.map(x=>x.length);
      {const z=Z;HIZ731.basla(1);await bek(()=>Z!==z);}await wait(300);const g=!!HIZ731.S.g,px=g&&HIZ731.S.g.position.x;S2.push(SG);BOT739.S.think=1e9;BOT739.sim(.6);const yurudu=g&&(HIZ731.S.g.position.x!==px);for(let i=0;i<4;i++){temiz();if(Z.mid)Z.mid.dead=true;if(Z.lord)Z.lord.dead=true;const z=Z;descend();await bek(()=>Z!==z,80);await wait(200);temiz();S2.push(SG);}
      goTown();await bek(()=>Z===TOWN&&!HIZ731.S.r);const r0=Math.random(),r1=Math.random();return [S1.map((x,i)=>x===S2[i]),a,izk,g,yurudu,HIZ731.S.r,r0!==r1,HIZ731.tohum(5,3)===HIZ731.tohum(5,3),S1.map((x,i)=>x===S2[i]?'':[x.slice(0,160),(S2[i]||'').slice(0,160)])]""")
    t.ok(all(r[0]) and len(r[0]) == 5, f'aynı tohum aynı kat (harita + düşman) {r[0]} {[x for x in r[8] if x][:1]}')
    t.ok(r[1] and r[1]['yeni'] and len(r[2]) == 5 and r[3] and r[4] and r[5] is None and r[6], f'süre kaydı ve hayalet {r[1:7]}')
    # B22
    r = await J("""temiz();const Y=HAFTA732.yasa(3000),Y2=HAFTA732.yasa(3000),Y3=HAFTA732.yasa(3001);localStorage.removeItem(HAFTA732.LKEY);P.hafta732=null;P.lvl=20;calcStats();const n0=P.inv.length;
      const ist=[];const f0=fetch;window.fetch=async(u,o)=>{ist.push([u,o&&o.body]);return{ok:true,status:200,json:async()=>({})}};const a=accOn,b=accTok;ACC.uid='u1';ACC.rt='x';accTok=async()=>'t';
      const ok=HAFTA732.basla();await bek(()=>Z.yol730);await wait(200);const l=[Z.name,LANET730.z===Z];for(let i=0;i<3;i++){temiz();const z=Z;if(Z.mid)Z.mid.dead=true;if(Z.lord)Z.lord.dead=true;descend();await bek(()=>Z!==z,80);await wait(200);}await bek(()=>P.hafta732.od,60);await wait(1500);window.fetch=f0;accTok=b;ACC.uid=ACC.rt='';
      const ikinci=HAFTA732.basla(),B=ist.filter(x=>/weekly/.test(x[0]));P.hafta732=null;ACC.uid='u1';ACC.rt='x';const baska=!!HAFTA732.deneme();ACC.uid=ACC.rt='';return [JSON.stringify(Y)===JSON.stringify(Y2)&&JSON.stringify(Y)!==JSON.stringify(Y3),ok,l,ikinci,P.inv.length-n0,B.length,B[0]&&B[0][0].slice(-28),baska]""")
    t.ok(r[0] and r[1] and r[2][1] and r[3] is False and r[4] >= 1 and r[5] == 1 and r[7], f'haftalık yasa: tek kural seti, tek deneme, tek ödül, sunucuya bir ekleme {r}')
    r = await J("goTown();await bek(()=>Z===TOWN);await wait(6000);const i=TOWN.inter.find(x=>x.kind==='levha732');if(i){P.x=i.x;P.z=i.z+1.2;i.act();}await wait(600);return [!!i,i&&[i.x,i.z],document.querySelectorAll('[data-v732]').length]")
    await t.foto('b22_levha')
    t.ok(r[0] and r[2] == 4, f'yarış levhası kalede {r}')
kos(f, q='?lang=tr', raf=60)
