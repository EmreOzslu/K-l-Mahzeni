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
        print('BİLGİ',kat,json.dumps(fn("const i=renderer.info;return{ad:Z.name,act:Z.act,biom:Z.biome5&&(Z.biome5.n||Z.biome5.k),duzen:Z.layout,cagri:i.render.calls,ucgen:i.render.triangles,prog:i.programs.length,mod:typeof mode132==='function'&&mode132(),mob:MOBILE,ql:QL,pr:renderer.getPixelRatio(),kl:KL138.ok,comp:!!composer,dusman:Z.enemies.length,yer:[P.x,P.z,cam.x,cam.z,camera.position.x,camera.position.y,camera.position.z,Z.id,P.dead]}")),flush=True)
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
    ev("window.__olum=1;P.hp=1;Z.sw=1;1");print('ÖLÜM',fn("try{const e=Z.enemies[0];P.ifr=0;P.lastKiller=e.name;playerDie();}catch(x){return 'hata '+x}return P.hp+' '+P.dead"),flush=True)
    K=[]
    for i in range(9): ev("adim(9);1");K.append((f'{(i+1)*.3:.1f}',kare()))
    levha('a',K);pg.wait_for_timeout(3500);tek('kart');print('KART',fn("const c=document.querySelector('#deadO>div').getBoundingClientRect();return[c.left,c.top,c.width,c.height,innerWidth,innerHeight,document.querySelector('#deadO>div').scrollHeight,[...document.querySelectorAll('#deadO button')].map(b=>[b.textContent.slice(0,30),b.getBoundingClientRect().bottom|0])]"),flush=True)
    ev("document.querySelector('#bRes').click();1");K=[]
    for i in range(9): ev("adim(5);1");K.append((f'{(i+1)*.17:.1f}',kare()))
    levha('dogus',K);print('DOĞUŞ',fn("return[P.dead,P.rig.root.visible,Z.kind,P.hp]"),flush=True)

if SAHNE=='hiz':
    kat_git(katlar[0])
    r=fn("bos();genis();__tohum(4242);tam();git(orta[0],orta[1]);adim(40,()=>temiz());const M=[...new Set(ACTS[Z.act].mobs)].slice(0,5);for(let i=0;i<%s;i++){const a=i*.7,d=3+(i%%5)*1.1,q=freeSpot(Z,P.x+Math.sin(a)*d,P.z+Math.cos(a)*d);const e=dogur(M[i%%M.length],q.x-P.x,q.z-P.z,{ag:1,can:60});}adim(10,()=>temiz());const J=[],C=[],D=[],U=[];for(let i=0;i<26;i++){temiz();tam();const t0=performance.now0();adim(1);const t1=performance.now0();render();const gl=renderer.getContext();gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(4));const t2=performance.now0();if(i<4)continue;J.push(t1-t0);C.push(t2-t1);D.push(renderer.info.render.calls);U.push(renderer.info.render.triangles);}const o=(a,q)=>+a.slice().sort((x,y)=>x-y)[Math.floor(a.length*q)].toFixed(2);const top=a=>+(a.reduce((x,y)=>x+y,0)/a.length).toFixed(1);return{js:[o(J,.5),o(J,.9)],cizim:[o(C,.5),o(C,.9)],ort:top(C),cagri:o(D,.5),ucgen:o(U,.5),prog:renderer.info.programs.length,doku:renderer.info.memory.textures}"%A('n','20'))
    print('HIZ',AD,json.dumps(r),flush=True)

if SAHNE=='kenar':
    for kat in katlar:
        kat_git(kat)
        yer=fn("const L=[];for(let y=3;y<Z.H-3;y++)for(let x=3;x<Z.W-3;x++){if(cellAt(Z,x,y)!==0||blocked(x+.5,y+.5,.4))continue;const b=(a,c)=>{let n=0;for(let i=1;i<=7;i++)for(let j=-3;j<=3;j++){const u=a?x+a*i:x+j,v=c?y+c*i:y+j;if(cellAt(Z,u,v)!==1)return 0;n++;}return n;};const w=(a,c)=>{for(let j=-3;j<=3;j++){const u=a?x+a*2:x+j,v=c?y+c*2:y+j;let k=0;for(const q of[-1,0,1])for(const p of[-1,0,1])if(cellAt(Z,u+p+a,v+q+c)!==1)k=1;if(k)return 0;}return 1;};for(const[a,c,s]of[[0,-1,3],[1,0,2],[-1,0,2],[0,1,1]])if(cellAt(Z,x+a,y+c)===1&&w(a,c)&&!L.some(o=>o[3]===s&&Math.hypot(o[0]-x,o[1]-y)<9))L.push([x+.5,y+.5,0,s]);}L.sort((a,b)=>b[3]-a[3]);const o=[];for(const s of[3,2,1]){const k=L.filter(q=>q[3]===s);if(k.length)o.push(k[k.length>>1]);}return o")
        for i,(x,z,_,yon) in enumerate(yer):
            fn(f"git({x},{z});adim(30,()=>{{temiz();tam();for(const e of Z.enemies){{e.cd=9;e.spd=0;}}}});return 1");tek(f'k{kat}_yon{yon}')
        coz()
if SAHNE=='teshis':
    kat_git(katlar[0]);ev("genis();git(orta[0],orta[1]);adim(40,()=>temiz());1")
    print('TEŞHİS',json.dumps(fn("const o=[],v=new THREE.Vector3();scene.traverseVisible(m=>{if(!m.isMesh&&!m.isPoints&&!m.isSprite)return;m.getWorldPosition(v);if(Math.hypot(v.x-P.x,v.z-P.z)>2.2)return;let pr=[],q=m.parent;while(q&&pr.length<4){pr.push(q.name||q.type);q=q.parent;}o.push([m.name,m.geometry&&m.geometry.type,m.material&&m.material.color&&m.material.color.getHexString(),+v.x.toFixed(1)-P.x,+v.y.toFixed(2),+v.z.toFixed(1)-P.z,pr.join('<')]);});return o.slice(0,90)"),ensure_ascii=False),flush=True)
if SAHNE=='kuyu':
    pg.wait_for_timeout(3000);dondur();print('KUYU',fn("return[K21.cx,K21.cz,!!K21.cage]"),flush=True)
    for i,(x,z) in enumerate([(0,6.6),(-5.5,4.6),(6.4,1.5)]):
        fn(f"git(K21.cx+{x},K21.cz+{z});adim(60,()=>temiz());return 1");tek(f'{i}')
if SAHNE=='ucurma':
    kat_git(katlar[0]);print('PENCERE',json.dumps(fn("return[Z.mim834||0,(Z.pen834||[]).slice(0,40).map(p=>[p.x,p.z,p.dx,p.dz,p.i])]")),flush=True)
    # 1: pencereye takla, 2: güney kenardan ağır vuruş
    for ad,sec in(('cam',"(Z.pen834||[]).find(p=>p.dz===-1&&p.i>=0)||(Z.pen834||[]).find(p=>p.i>=0)"),('kenar',"(()=>{for(let y=3;y<Z.H-3;y++)for(let x=3;x<Z.W-3;x++){if(cellAt(Z,x,y)!==0||cellAt(Z,x,y-2)!==0||blocked(x+.5,y+.5,.4))continue;const q=UCM836.yol(Z,x+.5,y+.5,0,1,1.4);if(q&&!q.p)return{x:x+.5,z:y+2,dx:0,dz:1};}return null})()"),('cukur',"Z.dip767?(()=>{for(let y=5;y<Z.H-5;y++)for(let x=4;x<Z.W-4;x++){let k=1;for(let a=-1;a<=1&&k;a++){for(let b=0;b<5;b++)if(cellAt(Z,x+a,y-b)!==0||blocked(x+a+.5,y-b+.5,.4))k=0;for(let b=1;b<4;b++)if(cellAt(Z,x+a,y+b)!==2)k=0;}if(k)return{x:x+.5,z:y+1.5,dx:0,dz:1};}return null})():null")):
        r=fn(f"const p={sec};if(!p)return null;bos();window.pp=p;git(p.x-p.dx*3.6,p.z-p.dz*3.6);tam();adim(25,()=>temiz());for(const k of[-.7,0,.7]){{const e=dogur(ACTS[Z.act].mobs[0],0,0,{{can:3,don:1}});if(e){{e.x=p.x-p.dx*1.7+(p.dz?k:0);e.z=p.z-p.dz*1.7+(p.dx?k:0);e.rig.root.position.set(e.x,0,e.z);}}}}adim(3,()=>temiz());return[p.x,p.z,Z.enemies.length]")
        print('UÇURMA',ad,r,flush=True)
        if not r: continue
        K=[('0',kare())];ev("P.rdx=pp.dx;P.rdz=pp.dz;P.roll=.34;P.ifr=.3;P.face=Math.atan2(pp.dx,pp.dz);1")
        for i in range(8): ev("adim(3,()=>temiz());1");K.append((f'{(i+1)*.1:.1f}',kare()))
        levha(ad,K);print('SONUÇ',ad,fn("return[UCM836.S.n,UCM836.S.cam,Z.enemies.map(e=>[e.dead,!!e.uc836])]"),flush=True)
        ev("adim(60,()=>temiz());1")
if SAHNE=='arena':
    kat_git(katlar[0]);fn("P.load=%s;const a=Z.arena;git(a.x,a.z+3);return 1"%json.dumps(LOAD))
    ev("adim(110,()=>{temiz();tam();if(Z.bossE&&!Z.bossE.aggro)Z.bossE.aggro=1;});1");tek('0')
    print('ARENA',fn("return[Z.arena.r,!!Z.bossE,Z.bossE&&Z.bossE.hp/Z.bossE.max,!!ARN838.patron(Z),Z.sealed&&Z.sealed.length]"),flush=True)
    for ad,k in(('1',.6),('2',.3)):
        ev(f"Z.bossE.hp=Z.bossE.max*{k};1");K=[]
        for i in range(9):
            ev("adim(14,()=>{temiz();tam();if(Z.bossE)Z.bossE.cd=2;});1");K.append((f'{(i+1)*.46:.1f}',kare()))
            if i==1: print('IŞIN çöküş',json.dumps(fn("render();const A=Z.arena,rc=new THREE.Raycaster(),o={};rc.camera=camera;for(const[x,y]of[[-11.5,-3],[11.5,-3],[8.5,-8.5]]){rc.set(new THREE.Vector3(A.x+x,6,A.z+y),new THREE.Vector3(0,-1,0));const h=[];try{for(const q of rc.intersectObjects(scene.children,true)){let v=q.object,g=1;while(v){if(!v.visible)g=0;v=v.parent;}if(g)h.push([q.object.name||q.object.geometry.type,q.object.material.type,q.object.material.color?q.object.material.color.getHexString():'',+q.point.y.toFixed(3),q.object.material.transparent?1:0,q.object.renderOrder,q.instanceId]);}}catch(e){h.push(String(e))}o[x+','+y]=h.slice(0,14);}return o"),ensure_ascii=False),flush=True)
        levha('c'+ad,K);tek('s'+ad);print('ARENA',fn("return[Z.arena.r,ARN838.S.katman.map(k=>[k.s,k.H.length,k.M.length,k.P.length,+k.t.toFixed(1)]),blocked(P.x,P.z,.3),Z.bossE&&blocked(Z.bossE.x,Z.bossE.z,.3)]"),flush=True)
    fn("const e=Z.bossE;e.hp=0;killEnemy(e,null,{dx:0,dz:1,over:0,el:'phys'});return 1");K=[]
    for i in range(9): ev("adim(24,()=>{temiz();tam();});1");K.append((f'{(i+1)*.8:.1f}',kare()))
    levha('son',K);print('SON',fn("return[Z.arena.r,ARN838.S.katman.length,Z.grid[Math.floor(Z.arena.z)*Z.W+Math.floor(Z.arena.x+Z.arena.r-1.5)],Z.inter.map(i=>[i.kind,i.pk,i.x|0,i.z|0])]"),flush=True)
if SAHNE=='kirilim':
    # aynı işte katman katman: kapatılan parçanın çizim süresine etkisi
    kat_git(katlar[0]);fn("bos();genis();__tohum(4242);tam();git(orta[0],orta[1]);adim(40,()=>temiz());const M=[...new Set(ACTS[Z.act].mobs)].slice(0,5);for(let i=0;i<20;i++){const a=i*.7,d=3+(i%5)*1.1,q=freeSpot(Z,P.x+Math.sin(a)*d,P.z+Math.cos(a)*d);dogur(M[i%M.length],q.x-P.x,q.z-P.z,{ag:1,can:60});}adim(10,()=>temiz());window.OL=(n)=>{const gl=renderer.getContext(),b=new Uint8Array(4),T=[];for(let i=0;i<n;i++){const t=performance.now0();render();gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,b);T.push(performance.now0()-t);}T.sort((x,y)=>x-y);return +T[n>>1].toFixed(0);};window.GIZ=(re,v)=>{for(const o of Z.group.children)if(re.test(o.name||''))o.visible=v;};OL(3);return 1")
    R={}
    R['tam']=fn("return OL(5)")
    for ad,a,b_ in(('831 gölge',"GLG831.dur=1","GLG831.dur=0"),('832 uçurum',"GIZ(/832/,false)","GIZ(/832/,true)"),('833 ateş',"GIZ(/833/,false)","GIZ(/833/,true)"),('834 mimari',"GIZ(/834/,false)","GIZ(/834/,true)"),('835 iz',"IZ835.dur=1","IZ835.dur=0"),('payanda',"GIZ(/pay834/,false)","GIZ(/pay834/,true)"),('cephe',"GIZ(/(pen|kir|nis)834/,false)","GIZ(/(pen|kir|nis)834/,true)"),('cam huzme',"GIZ(/(cam|huz)834/,false)","GIZ(/(cam|huz)834/,true)"),('dip',"GIZ(/(dip|sis)832/,false)","GIZ(/(dip|sis)832/,true)")):
        R[ad+' yok']=fn(a+";OL(1);const r=OL(5);"+b_+";return r")
    R['tam2']=fn("return OL(5)");R['hepsi yok']=fn("GLG831.dur=IZ835.dur=1;GIZ(/83[234]/,false);OL(1);return OL(5)");print('KIRILIM',json.dumps(R,ensure_ascii=False),flush=True)
if SAHNE=='isin':
    # ekrandaki noktalarda ne çizili: yukarıdan ışın + ekran ışını
    kat_git(katlar[0]);fn("P.load=%s;const a=Z.arena;if(a)git(a.x,a.z+3);return 1"%json.dumps(LOAD));ev("adim(110,()=>{temiz();tam();if(Z.bossE&&!Z.bossE.aggro)Z.bossE.aggro=1;});1")
    if fn("return !!Z.bossE"):
        ev("Z.bossE.hp=Z.bossE.max*.6;1");ev("adim(130,()=>{temiz();tam();if(Z.bossE)Z.bossE.cd=2;});1")
    tek('0')
    print('IŞIN',json.dumps(fn("render();const rc=new THREE.Raycaster(),o={};for(const[a,b]of[[-.95,-.9],[.95,-.9],[-.95,.2],[.95,.2],[0,.97],[0,.1],[0,-.15],[.35,-.3],[-.3,0],[-.6,.97],[-.5,-.7],[.6,.6]]){rc.setFromCamera(new THREE.Vector2(a,b),camera);const h=[];try{for(const x of rc.intersectObjects(scene.children,true)){let v=x.object,g=1;while(v){if(!v.visible)g=0;v=v.parent;}h.push([x.object.name||x.object.geometry.type,x.object.material.type,x.object.material.color?x.object.material.color.getHexString():'',+x.distance.toFixed(1),+x.point.y.toFixed(1),g,x.object.material.transparent?+(x.object.material.opacity).toFixed(2):1,x.instanceId]);if(h.length>9)break;}}catch(e){h.push(String(e))}o[a+','+b]=h;}return o"),ensure_ascii=False),flush=True)
    print('DOM',json.dumps(fn("return[...document.body.children].filter(e=>{const s=getComputedStyle(e);return s.display!=='none'&&s.visibility!=='hidden'&&+s.opacity>.02&&e.getBoundingClientRect().width>600}).map(e=>[e.tagName,e.id,e.className&&String(e.className).slice(0,40),getComputedStyle(e).opacity,getComputedStyle(e).backgroundImage.slice(0,120),getComputedStyle(e).boxShadow.slice(0,80)])"),ensure_ascii=False),flush=True)
if SAHNE=='dipteki':
    for kat in katlar:
        kat_git(kat);pg.wait_for_timeout(3000)
        print('HAZIR',kat,fn("return[DIP839.hazir,DIP839.S.ank.length]"),flush=True)
        ev("adim(60,()=>{temiz();tam();});1")
        r=fn("let b=null,k=1e9;const o=[];for(let y=3;y<Z.H-3;y+=1)for(let x=3;x<Z.W-3;x+=1){if(cellAt(Z,x,y)!==0||blocked(x+.5,y+.5,.45))continue;P.x=x+.5;P.z=y+.5;const a=DIP839.sec();if(!a)continue;const q=Math.abs(Math.abs(a[0]-P.x)-6)+Math.abs(a[1]-P.z+11);if(q<k){k=q;b=[x+.5,y+.5,a];}}if(!b)return null;bos();git(b[0],b[1]);tam();adim(40,()=>temiz());DIP839.S.bek=0;adim(3,()=>temiz());return b")
        print('YER',r,flush=True)
        if not r: coz();continue
        K=[]
        for i in range(9): ev("adim(24,()=>{temiz();tam();});1");K.append((f'{(i+1)*.8:.1f}',kare()))
        levha(f'k{kat}_a',K);print('DEV',kat,fn("const S=DIP839.S,b=DIP839.bas,v=new THREE.Vector3();if(!S.a)return[null,DIP839.sec(),+S.bek.toFixed(1)];v.setFromMatrixPosition(b.matrixWorld).project(camera);return[S.a,+S.t.toFixed(1),+v.x.toFixed(2),+v.y.toFixed(2),+(P.x-S.a[0]).toFixed(1),+(P.z-S.a[1]).toFixed(1)]"),flush=True);tek(f'k{kat}_yakin')
        print('IŞIN',kat,json.dumps(fn("render();const rc=new THREE.Raycaster(),o={};for(const[a,b]of[[0,.5],[0,.2],[0,-.3],[-.3,-.4],[.4,-.4]]){rc.setFromCamera(new THREE.Vector2(a,b),camera);const h=[];try{for(const x of rc.intersectObjects(scene.children,true)){let v=x.object,g=1;while(v){if(!v.visible)g=0;v=v.parent;}if(g)h.push([x.object.name||x.object.geometry.type,x.object.material.type,x.object.material.color?x.object.material.color.getHexString():'',+x.distance.toFixed(1),+x.point.y.toFixed(1),x.object.material.transparent?+(x.object.material.opacity).toFixed(2):1,x.instanceId]);if(h.length>5)break;}}catch(e){h.push(String(e))}o[a+','+b]=h;}return o"),ensure_ascii=False),flush=True)
        if kat!=katlar[0]: coz();continue
        ev("DIP839.S.el=null;if(!DIP839.S.a)DIP839.S.a=DIP839.S.ank[0];DIP839.S.t=6;DIP839.S.vur=9;DIP839.uzat(0,P.x+1.5,P.z);for(let i=0;i<4;i++)dogur(ACTS[Z.act].mobs[0],1.5+Math.sin(i*1.6)*1.2,Math.cos(i*1.6)*1.2,{don:1});1");K=[]
        for i in range(9): ev("adim(9,()=>{temiz();tam();});1");K.append((f'{(i+1)*.3:.1f}',kare()))
        levha(f'k{kat}_el',K);coz()
if SAHNE=='vorhyakin':
    # Vorh'a yakın çekim: taç, kalkan, gövde. Kamera elle konur.
    kat_git(katlar[0]);fn("P.load=%s;const a=Z.arena;git(a.x,a.z+6);return 1"%json.dumps(LOAD))
    ev("adim(70,()=>{temiz();tam();if(Z.bossE)Z.bossE.cd=9;});1")
    print('VORH',json.dumps(fn("const b=Z.bossE,h=b.rig.head,o=[],v=new THREE.Vector3();h.getWorldPosition(v);const t=m=>{let g=1,q=m;while(q){if(!q.visible)g=0;q=q.parent;}return g;};b.rig.root.traverse(m=>{if(m.isMesh)o.push([m.name,m.isSkinnedMesh?1:0,t(m),m.geometry.type,m.geometry.attributes.position.count,m.material.type,m.material.color&&m.material.color.getHexString(),m.parent===h?'bas':m.parent.name||'',m.position.toArray().map(x=>+x.toFixed(2)),m.scale.toArray().map(x=>+x.toFixed(2))]);});return{t:b.t,p760:b.rig.p760,bas:v.toArray().map(x=>+x.toFixed(2)),b:[b.x,b.z],bs:h.getWorldScale(new THREE.Vector3()).x,o}"),ensure_ascii=False),flush=True)
    print('YARI SAYDAM',json.dumps(fn("const b=Z.bossE,o=[],v=new THREE.Vector3(),s=new THREE.Vector3();scene.traverseVisible(m=>{if(!(m.isMesh||m.isSprite)||m.isInstancedMesh||!m.material||!m.material.transparent)return;m.getWorldPosition(v);if(Math.hypot(v.x-b.x,v.z-b.z)>4)return;m.getWorldScale(s);const A=[];let q=m.parent;while(q&&A.length<3){A.push(q===P.rig.root?'OYUNCU':q===b.rig.root?'PATRON':q.name||q.type);q=q.parent;}o.push([m.name,m.type,m.geometry&&m.geometry.type,m.material.type,m.material.color&&m.material.color.getHexString(),+(m.material.opacity).toFixed(2),v.toArray().map(x=>+x.toFixed(1)),s.toArray().map(x=>+x.toFixed(2)),A.join('<')]);});return[[P.x,P.z],[b.x,b.z],o.slice(0,40)]"),ensure_ascii=False),flush=True)
    for i,(a,y,d) in enumerate([(0,.6,3.2),(1.57,.6,3.2),(3.14,.6,3.2),(0,2.6,2.6)]):
        fn("const b=Z.bossE,v=new THREE.Vector3();b.rig.head.getWorldPosition(v);const f=(b.rig.yaw?b.rig.yaw.rotation.y:0)+%s;camera.position.set(v.x+Math.sin(f)*%s,v.y+%s,v.z+Math.cos(f)*%s);camera.lookAt(v.x,v.y-.2,v.z);camera.updateMatrixWorld();return 1"%(a,d,y,d));tek(f'y{i}')

if SAHNE=='vorh':
    if A('patron'): ev("ACTS[0].boss='%s';1"%A('patron'))
    # gerçek dövüş akışı: oyuncu patronun çevresinde yürür ve vurur; dört evre, HUD açık
    kat_git(katlar[0]);fn("P.load=%s;const a=Z.arena;git(a.x,a.z+4.5);window.aci=0;return 1"%json.dumps(LOAD))
    ev("""window.dov=()=>{temiz();P.hp=Math.max(P.hp,ST.maxHp*.6);P.mp=ST.maxMp;const b=Z.bossE,A=Z.arena;if(!b||b.dead)return;if(!b.aggro)b.aggro=1;b.hp=Math.max(b.hp,b.max*window.tabanhp);aci+=.012;
      const R=Math.min(3.4,A.r-1.4);let x=b.x+Math.sin(aci)*R,z=b.z+Math.cos(aci)*R;const d=Math.hypot(x-A.x,z-A.z);if(d>A.r-1){x=A.x+(x-A.x)*(A.r-1)/d;z=A.z+(z-A.z)*(A.r-1)/d;}
      const ux=x-P.x,uz=z-P.z,l=Math.hypot(ux,uz);if(l>.05&&P.busy<=0){const k=Math.min(l,.17)/l;const nx=P.x+ux*k,nz=P.z+uz*k;if(!blocked(nx,nz,.3))git(nx,nz);P.face=Math.atan2(b.x-P.x,b.z-P.z);}
      if(P.busy<=0&&!P.whirl&&!P.pend&&(window.sn=(window.sn||0)+1)%14===0)useSkill(0);};window.tabanhp=.97;1""")
    ev("adim(75,dov);1");tek('0_sakin')
    BOY="const r=Z.bossE.rig,o={};for(const k of['root','yaw','body','hips','chest','head'])if(r[k])o[k]=r[k].scale.toArray().map(x=>+x.toFixed(2));o.bs=Z.bossE.bs;o.sc=r.sc;o.p760=r.p760;return o"
    print('YASSI',json.dumps(fn("const A=Z.arena,o=[],b=new THREE.Box3();const g=[...Z.group.children,...scene.children];for(const m of g){if(!m.visible||m===Z.group||!(m.isMesh||m.isLine||m.isGroup))continue;b.setFromObject(m);const w=b.max.x-b.min.x,h=b.max.y-b.min.y;if(h>.6||w<8||w>60)continue;o.push([m.name,m.type,m.geometry&&m.geometry.type,m.material&&m.material.type,m.material&&m.material.color&&m.material.color.getHexString(),+w.toFixed(1),+b.min.y.toFixed(2),[+(m.position.x-A.x).toFixed(1),+(m.position.z-A.z).toFixed(1)],m.userData.dec17?1:0]);}return o"),ensure_ascii=False),flush=True)
    print('BOY',json.dumps(fn(BOY)),flush=True)
    TOP=[]
    for ad,k,kad in (('1',.97,0),('2',.6,0),('3',.3,0),('4',.12,3)):
        ev(f"window.tabanhp={k};P.tier={kad};Z.bossE.hp=Z.bossE.max*{k};aci={'2.6' if ad=='3' else '.4'};1");K=[]
        for i in range(12):
            ev("adim(18,dov);1");K.append((f'evre {ad} · {(i+1)*.6:.1f}',kare()))
            if ad=='3' and i in (3,5): print('HALKA',json.dumps(fn("const A=Z.arena,o=[],v=new THREE.Vector3(),s=new THREE.Vector3();const w9=m=>/dec17/.test(Object.keys(m.userData).join());scene.traverseVisible(m=>{if(!m.isMesh||!m.geometry||m.isInstancedMesh)return;const t=m.geometry.type;if(!/Ring|Circle|Plane|Buffer/.test(t))return;m.getWorldScale(s);if(!m.geometry.boundingSphere)m.geometry.computeBoundingSphere();const r=m.geometry.boundingSphere.radius*Math.max(s.x,s.y,s.z);if(r<3||r>24||w9(m))return;m.getWorldPosition(v);const P0=m.geometry.parameters||{};let q=m.parent,ad=[];while(q&&ad.length<3){ad.push(q===Z.group?'KAT':q.name||q.type);q=q.parent;}const w=m.material;o.push([m.name,t,P0.innerRadius,P0.outerRadius,+r.toFixed(1),[+(v.x-A.x).toFixed(1),+v.y.toFixed(2),+(v.z-A.z).toFixed(1)],w.type,w.color&&w.color.getHexString(),+(w.opacity).toFixed(2),!!w.map,Object.keys(m.userData).join(),ad.join('<')]);});return o.slice(0,40)"),ensure_ascii=False),flush=True)
            TOP.append(fn("return[Z.tele.filter(o=>o.own==='e').length,OKU842.S.ort]"))
            if i in (7,11): yolla(f'{ad}_{i}',K[-1][1].resize((1280,int(K[-1][1].height*1280/K[-1][1].width)),Image.LANCZOS),76)
        levha('e'+ad,K);print('EVRE',ad,json.dumps(fn("const b=Z.bossE;return[BOSS11.ph,+(b.hp/b.max).toFixed(2),Z.arena.r,ARN838.S.katman.map(q=>q.s),blocked(P.x,P.z,.3),!!(b.bm&&b.bm.sh&&b.bm.sh.visible),OKU842.S.L.length,OKU842.S.n]")),flush=True)
    print('YÜK',TOP,flush=True);print('BOY son',json.dumps(fn(BOY)),flush=True)
if SAHNE=='arenayuk':
    # patron arenasında parça parça çizim süresi (çöküş bitmiş, 2. evre)
    kat_git(katlar[0]);fn("P.load=%s;const a=Z.arena;git(a.x,a.z+4.5);return 1"%json.dumps(LOAD))
    ev("adim(60,()=>{temiz();tam();if(Z.bossE&&!Z.bossE.aggro)Z.bossE.aggro=1;});Z.bossE&&(Z.bossE.hp=Z.bossE.max*.6);adim(290,()=>{temiz();tam();if(Z.bossE)Z.bossE.hp=Math.max(Z.bossE.hp,Z.bossE.max*.55);});1")
    fn("window.OL=(n)=>{const gl=renderer.getContext(),b=new Uint8Array(4),T=[];for(let i=0;i<n;i++){const t=performance.now0();render();gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,b);T.push(performance.now0()-t);}T.sort((x,y)=>x-y);return +T[n>>1].toFixed(0);};window.GIZ=(re,v)=>{for(const o of Z.group.children)if(re.test(o.name||'')){if(!v){o.g9=o.visible;o.visible=false;}else if(o.g9!=null){o.visible=o.g9;o.g9=null;}}};OL(2);return 1")
    R={'tam':fn("return OL(5)"),'bilgi':fn("render();const i=renderer.info.render;return[i.calls,i.triangles]")}
    for ad,a,b_ in (('831',"GLG831.dur=1","GLG831.dur=0"),('832',"GIZ(/832/,false)","GIZ(/832/,true)"),('834',"GIZ(/834/,false)","GIZ(/834/,true)"),('835',"IZ835.dur=1","IZ835.dur=0"),('çit',"GIZ(/muhur838/,false)","GIZ(/muhur838/,true)"),('etek838',"GIZ(/etek838/,false)","GIZ(/etek838/,true)"),('taş',"GIZ(/kopan838/,false)","GIZ(/kopan838/,true)")):
        R[ad+' yok']=fn(a+";OL(1);const r=OL(4);"+b_+";return r")
    R['hepsi yok']=fn("GLG831.dur=IZ835.dur=1;GIZ(/83[2348]/,false);OL(1);return OL(4)");print('ARENAYÜK',json.dumps(R,ensure_ascii=False),flush=True)
if SAHNE=='yonetici':
    # telefon kimliği, yeni kayıt, hiçbir ayara dokunulmadan: 45 ms'lik karelerde hafifletme ne zaman devreye giriyor, 16 ms'de geri geliyor mu
    kat_git(katlar[0]);fn("bos();genis();git(orta[0],orta[1]);FGOV.grace=performance.now()+200;FGOV.last=0;FGOV.ema=16.7;return 1")
    ev("window.yur=(n,ms)=>{const R0=render;render=()=>{};try{for(let i=0;i<n;i++){__vt+=ms;__cb.length=0;loop(__vt);}}finally{render=R0;}__cb.length=0;};1")
    durum="const g=/^(sis832|kivilcim832|huz834)$/,K=Z.group.children.filter(o=>g.test(o.name));return[+(1000/FGOV.ema).toFixed(0),FGOV.lv,AND474.step,T63.i,+renderer.getPixelRatio().toFixed(2),K.filter(o=>o.visible).length+'/'+K.length,IZ835.dur|0,GLG831.dur|0]"
    print('YÖNETİCİ alan: sn, fps, kademe, android basamağı, taban63, pr, açık katman, iz kapalı, gölge kapalı',fn("return[mode132(),auto474(),MOBILE,LOW,QL]"),flush=True)
    t=0
    for ms,n in ((16.6,8),(45,30),(16.6,90)):
        print('KARE',ms,flush=True)
        for i in range(n):
            ev(f"yur({int(round(410/ms))},{ms});1");t+=.41;pg.wait_for_timeout(430)
            if i<14 or i%6==5: print(f'  {t:.1f}',json.dumps(fn(durum)),flush=True)

if SAHNE=='tara':
    # hangi katman ne kadar çizim süresi yiyor: ad ya da geometri+malzeme kümeleri tek tek gizlenir
    kat_git(katlar[0])
    if katlar[0]==50: ev("git(Z.arena.x,Z.arena.z+4.5);adim(60,()=>{temiz();tam();if(Z.bossE&&!Z.bossE.aggro)Z.bossE.aggro=1;});Z.bossE&&(Z.bossE.hp=Z.bossE.max*.6);adim(290,()=>{temiz();tam();if(Z.bossE)Z.bossE.hp=Math.max(Z.bossE.hp,Z.bossE.max*.55);});1")
    else: fn("bos();genis();git(orta[0],orta[1]);adim(40,()=>temiz());return 1")
    fn("""window.OL=(n)=>{const gl=renderer.getContext(),b=new Uint8Array(4);let m=1e9;for(let i=0;i<n;i++){const t=performance.now0();render();gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,b);m=Math.min(m,performance.now0()-t);}return Math.round(m);};
     window.KUM=new Map();const M=actMats(Z.act),ad=o=>{const m=Array.isArray(o.material)?o.material[0]:o.material;if(!m)return null;const k=M.floor.includes(m)?'zemin':m===M.wall?'duvar':m===M.cap?'duvarüstü':'';return (o.name||k||(o.geometry&&o.geometry.type)+'/'+m.type)+(m.transparent?' s':'')+(o.isInstancedMesh?' i':'');};
     scene.traverseVisible(o=>{if(!(o.isMesh||o.isPoints||o.isSprite))return;let q=o,r='';while(q){if(q===P.rig.root)r='oyuncu';for(const e of Z.enemies)if(e.rig&&q===e.rig.root)r='düşmanlar';q=q.parent;}const k=r||ad(o);if(!KUM.has(k))KUM.set(k,[]);KUM.get(k).push(o);});OL(2);return 1""")
    T0=fn("return OL(3)");L=fn("return [...KUM.keys()]");O=[]
    for i,k in enumerate(L):
        O.append((T0-fn(f"const L=KUM.get({json.dumps(k)});for(const o of L)o.layers.disableAll();const t=OL(2);for(const o of L)o.layers.enable(0);return t"),k,fn(f"return KUM.get({json.dumps(k)}).length")))
    print('TARA',katlar[0],'toplam',T0,'son',fn("return OL(2)"),json.dumps(sorted(O,reverse=True)[:22],ensure_ascii=False),flush=True)
