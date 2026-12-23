"""sabah830_web.py içinden çalışır: sahneler."""
if SAHNE=='sehir':
    pg.wait_for_timeout(3000);dondur()
    for i,(x,z) in enumerate([(None,None),(30,26),(22,30),(40,30)]):
        if x: ev(f"git({x},{z});1")
        ev("adim(60,()=>temiz());1");tek(f'{i}')
if SAHNE=='kat':
    for kat in katlar:
        kat_git(kat)
        ev("adim(40,()=>temiz());1");tek(f'k{kat}_giris')
        fn("genis();git(orta[0],orta[1]);adim(50,()=>{temiz();tam();for(const e of Z.enemies){e.cd=9;e.spd=0;}});return 1");tek(f'k{kat}_oda')
        fn("const r=Z.rooms[Math.floor(Z.rooms.length*.6)];const q=freeSpot(Z,r.cx??(r.x+r.w/2),r.cy??(r.y+r.h/2));git(q.x,q.z);adim(50,()=>{temiz();tam();for(const e of Z.enemies){e.cd=9;e.spd=0;}});return 1");tek(f'k{kat}_oda2')
        print('BİLGİ',kat,json.dumps(fn("const i=renderer.info;return{ad:Z.name,act:Z.act,biom:Z.biome5&&(Z.biome5.n||Z.biome5.k),duzen:Z.layout,cagri:i.render.calls,ucgen:i.render.triangles,prog:i.programs.length,mod:typeof mode132==='function'&&mode132(),mob:MOBILE,ql:QL,pr:renderer.getPixelRatio(),kl:KL138.ok,comp:!!composer,dusman:Z.enemies.length}")),flush=True)
        coz()
if SAHNE=='savas':
    kat_git(katlar[0])
    fn(f"bos();genis();__tohum(4242);tam();P.load={json.dumps(LOAD)};git(orta[0],orta[1]);adim(45,()=>temiz());const M=[...new Set(ACTS[Z.act].mobs)].slice(0,6);for(let i=0;i<9;i++){{const a=i*.7+.2,d=3.2+(i%3)*1.2,q=freeSpot(Z,P.x+Math.sin(a)*d,P.z+Math.cos(a)*d);const e=dogur(M[i%M.length],q.x-P.x,q.z-P.z,{{ag:1,can:5,rar:i===4?2:i===7?1:0}});if(e)e.cd=.3+i*.15;}}adim(4);return 1")
    ev("window.sira=0;window.dene=()=>{temiz();P.hp=Math.max(P.hp,ST.maxHp*.45);const S=[0,0,1,0,2,0,3,0,4,0];if(P.busy<=0&&!P.whirl&&!P.pend){const i=S[sira%S.length];sira++;P.mp=Math.max(P.mp,ST.maxMp*.6);useSkill(i);}};1")
    G=[]
    for i in range(18): ev('adim(5,dene)');G.append((f'{(i+1)*.165:.2f}',kare()))
    levha('a',G[:9]);levha('b',G[9:])
if SAHNE=='patron':
    kat_git(katlar[0])
    print('ARENA',fn("return JSON.stringify([Z.arena,Z.boss,Z.start,!!Z.bossE,Z.name])"),flush=True)
    fn("P.load=%s;const a=Z.arena;git(a.x,a.z+a.r*.35);return 1"%json.dumps(LOAD));K=[]
    ev("window.dene=()=>{tam();if(P.busy<=0&&!P.whirl&&!P.pend)useSkill(0);};1")
    for i in range(18):
        ev("adim(12,()=>{temiz();tam();if(Z.bossE&&!Z.bossE.aggro)Z.bossE.aggro=1;})");K.append((f'{(i+1)*.4:.1f}',kare()))
    levha('a',K[:9]);levha('b',K[9:])
if SAHNE=='olum':
    kat_git(katlar[0]);fn("genis();git(orta[0],orta[1]);adim(30,()=>temiz());return 1")
    ev("window.__olum=1;P.hp=1;1");print(fn("try{const e=Z.enemies[0];hurtPlayer(9999,'phys',e)}catch(x){return 'hata '+x}return P.hp+' '+P.dead"),flush=True)
    K=[]
    for i in range(9): ev("adim(9);1");pg.wait_for_timeout(250);K.append((f'{(i+1)*.3:.1f}',kare()))
    levha('a',K)

if SAHNE=='hiz':
    kat_git(katlar[0])
    r=fn("bos();genis();__tohum(4242);tam();git(orta[0],orta[1]);adim(40,()=>temiz());const M=[...new Set(ACTS[Z.act].mobs)].slice(0,5);for(let i=0;i<%s;i++){const a=i*.7,d=3+(i%%5)*1.1,q=freeSpot(Z,P.x+Math.sin(a)*d,P.z+Math.cos(a)*d);const e=dogur(M[i%%M.length],q.x-P.x,q.z-P.z,{ag:1,can:60});}adim(10,()=>temiz());const J=[],C=[],D=[],U=[];for(let i=0;i<26;i++){temiz();tam();const t0=performance.now0();adim(1);const t1=performance.now0();render();renderer.getContext().finish();const t2=performance.now0();if(i<4)continue;J.push(t1-t0);C.push(t2-t1);D.push(renderer.info.render.calls);U.push(renderer.info.render.triangles);}const o=(a,q)=>+a.slice().sort((x,y)=>x-y)[Math.floor(a.length*q)].toFixed(2);return{js:[o(J,.5),o(J,.9)],cizim:[o(C,.5),o(C,.9)],cagri:o(D,.5),ucgen:o(U,.5),prog:renderer.info.programs.length,doku:renderer.info.memory.textures}"%A('n','20'))
    print('HIZ',AD,json.dumps(r),flush=True)
