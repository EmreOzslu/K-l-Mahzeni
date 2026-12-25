#!/usr/bin/env python3
"""1135 · Kül Soyu gerçek oyunda. Kullanım: kulsoy1135_web.py index.html çıktı --sahne=levha|kural|olum|lord|kat [--tur=a,b] [--log]
levha: tür başına duruş, yürüyüş, saldırı, darbe kareleri. olum: ceset fiziği kareleri. kural: gövde, kemik, kopma, uyku, bütçe denetimi (✔/✘). lord: dokuz patron, 860 kol koparma.
Taşıyıcı sabah830_web.py'nindir."""
import os,sys  # playwright: taşıyıcı açar
if len(sys.argv)<2 or sys.argv[1].startswith('--'):sys.argv[1:1]=['index.html','/tmp/kulsoy1135']
if not any(x.startswith('--prm=') for x in sys.argv): sys.argv.append('--prm=c940=0&c971=0')
D=os.path.dirname(os.path.abspath(__file__));src=open(os.path.join(D,'sabah830_web.py'),encoding='utf-8').read()
ESKI_="exec(compile(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'sabah830_sahne.py')).read(),'sabah830_sahne.py','exec'))"
assert ESKI_ in src,'taşıyıcı değişmiş'
SAHNE_=r'''
    KT=int(A('kat','3'));kat_git(KT);ev("__vt=Math.max(__vt,performance.now0())+50;last=__vt;1")
    TUM=json.loads(ev("JSON.stringify(Object.keys(KEM1135.YAR))"));PATR=json.loads(ev("JSON.stringify(Object.keys(KEM1135.PAT||{}))"));TR=[x for x in A('tur','').split(',') if x] or (PATR if SAHNE in('lord','kat') else TUM)
    def yukle(L):
        ev("[...KEM1135.TARIF].filter(([t])=>%s.includes(t)).forEach(([t,o])=>KEM1135.yukle(o.kod));1"%json.dumps(L))
        pg.wait_for_function("()=>__ev(\"%s.every(t=>YONTU760.TAR.has(t))\")"%json.dumps(L).replace('"',"'"),timeout=60000,polling=250)
    if SAHNE!='kat': yukle(TR)
    ev("document.head.insertAdjacentHTML('beforeend','<style>body>*:not(canvas):not(#c){visibility:hidden!important}canvas{visibility:visible!important}</style>');1")
    fn("bos();const q=genis();git(q[0],q[1]);P.face=0;P.rig.root.visible=true;return 1");ev("adim(30,()=>{temiz();tam();});1")
    JS="""window.koy=(t,o)=>{o=o||{};bos();const p=!!(BOSS[t]&&!ENEMY[t]),e=spawnEnemy(Z,t,orta[0]+(o.x==null?2.6:o.x),orta[1]+(o.z==null?-1.2:o.z),0,{boss:p});e.rise=e.rise35=0;e.rise10=null;e.rig.root.position.y=0;e.spd=0;e.cd=99;e.kdon=1;e.max*=o.can||1;e.hp=e.max;e.face=o.yuz==null?.55:o.yuz;e.rig.yaw.rotation.y=e.face;window.B=e;return e.rig.p760;};
      window.poz=(n,s)=>{const e=B;for(let i=0;i<n;i++)animRig(e.rig,.033,Object.assign({spd:0,act:null,actT:0,actDur:1,hurt:0,T:(window.pt=(window.pt||0)+.033)},s));};
      window.kutu=(b)=>{const e=B,h=(e.rig.T760&&e.rig.T760.D?e.rig.T760.D.M.boy:2)*(b||1),v=new THREE.Vector3(),L=[[0,0],[0,h*1.05]].map(q=>{v.set(e.x,q[1],e.z).project(camera);return[(v.x+1)/2,(1-v.y)/2];});return[L[0][0],L[0][1],L[1][1]];};1"""
    ev(JS)
    def kes(k=None,pay=1.25):
        """Kamera yalnız gövdenin çevresini tam çözünürlükte çizer: küçük kareden büyütme yok."""
        x,y0,y1=ev("(()=>{const c=camera;c.clearViewOffset&&c.clearViewOffset();c.updateProjectionMatrix();return kutu()})()");vw,vh=pg.viewport_size['width'],pg.viewport_size['height'];h=abs(y0-y1)*vh*pay+18;cx=x*vw;cy=(y0+y1)/2*vh;w=h*vw/vh
        ev(f"camera.setViewOffset({vw},{vh},{cx-w/2},{cy-h/2},{w},{h});camera.updateProjectionMatrix();render();1");k=ham();ev("camera.clearViewOffset();camera.updateProjectionMatrix();1");W_,H_=k.size;return k.crop(((W_-H_)//2,0,(W_+H_)//2,H_)).resize((420,420),Image.LANCZOS)
    SAK="const e=B;e.cd=99;temiz();tam();P.cds={};"
    if SAHNE in('levha','olum'): ev("dealHit=()=>0;1")
    if SAHNE=='bak':
        t=TR[0];ev(f"koy('{t}')");ev(f"adim(16,()=>{{{SAK}}});1")
        print(ev("(()=>{const r=B.rig,m=r.y760.material,L=[];r.root.traverse(o=>{if(o.isMesh)L.push([o.name,o.visible,o.material.name||o.material.type,o.material.opacity,o.material.transparent,o.layers.mask])});return JSON.stringify([m.type,m.opacity,m.transparent,m.customProgramCacheKey&&m.customProgramCacheKey(),!!m.map,m.map&&m.map.image&&m.map.image.width,m.color&&m.color.getHexString(),B.t,B.x,P.x,B.dead,B.gone,L.slice(0,12)])})()"),flush=True)
        ev("B.hp=0;killFX(B,{dx:1,dz:.3,force:1.3,over:.5,crit:true,big:true});B.dead=.01;1")
        for i in range(6):
            print(ev("(()=>{const R=B.rig.ceset35;return JSON.stringify([KEM1135.L.length,R&&[R.t,R.uyu,R.C.map(c=>[c.ad,+c.x.y.toFixed(2),+(c.x.x-B.x).toFixed(2),+c.v.length().toFixed(1)])],B.dead,B.rig.root.parent&&1,KEM1135.S.err,typeof HS!='undefined'&&HS,Z.enemies.includes(B)])})()"),flush=True);ev("adim(6,()=>{temiz();tam();});1")
    if SAHNE=='levha':
        for g in range(0,len(TR),6):
            L=[]
            for t in TR[g:g+6]:
                ok(t+' giydi',ev(f"koy('{t}')")==t);ev(f"adim(24,()=>{{{SAK}}});1")
                for ad,s in [('durus','{}'),('yuru',"{spd:2.2}"),('saldiri',"{spd:0,act:ENEMY[B.t]&&ENEMY[B.t].ai==='ranged'?'cast':ENEMY[B.t]&&ENEMY[B.t].ai==='slammer'?'slam':'claw',actT:.42,actDur:.8}"),('arka','{}')]:
                    if ad=='arka':ev("B.face=3.6;B.rig.yaw.rotation.y=3.6;1")
                    ev(f"adim(1,()=>{{{SAK}}});if('{ad}'==='yuru')B.rig.ph=(B.rig.ph||0)+.6;poz(12,{s});1");L.append((t[:9]+' '+ad,kes()))
            levha(str(g//6),L,8,300,80)
    if SAHNE=='olum':
        AN=[4,10,20,45]
        for g in range(0,len(TR),6):
            L=[]
            for t in TR[g:g+6]:
                ev(f"koy('{t}')");ev(f"adim(16,()=>{{{SAK}}});1")
                ev("B.hp=0;const i={dx:%s,dz:.35,force:1.3,over:%s,crit:true,big:true};killFX(B,i);B.dead=.01;1"%(1,A('over','.5')));s=0
                r=ev("[!!B.rig.ceset35,KEM1135.S.err,B.rig.ceset35&&B.rig.ceset35.C.length,B.rig.ceset35&&B.rig.ceset35.kes]");ok(t+' ceset',r[0] and not r[1],str(r))
                for a in AN:
                    ev(f"adim({a-s},()=>{{temiz();tam();}});1");s=a;L.append((t[:9]+f' {a*33/1000:.2f}s',kes(None,1.7)))
            levha(str(g//6),L,8,300,80)
    if SAHNE=='kural':
        for t in TR:
            ok(t+' giydi',ev(f"koy('{t}',{{can:50}})")==t);ev(f"adim(12,()=>{{{SAK}}});1")
            r=ev("(()=>{const r=B.rig,K=YONTU760.GEO.get(B.t+'|1'),k=YONTU760.GEO.get(B.t+'|0');let nn=0;r.y760.skeleton.bones.forEach(b=>{for(const x of b.matrixWorld.elements)if(!isFinite(x))nn++;});return[K.tri,k.tri,r.y760.skeleton.bones.length,nn,YONTU760.S.err]})()")
            ok(t+' bütçe ve kemik',r[0]<=(15500 if t in PATR else 6800) and r[2]<=110 and r[3]==0 and not r[4],str(r))
            r=ev("(()=>{const M=B.rig.T760.D.M,n0=B.rig.y760.geometry.index.count;let i=M.par.findIndex(p=>/^(arm|elb|kok|kanat|zincir|kuyruk)/.test(p[0]));if(i<1)i=1;const v=KEM1135.kopar(B,i,1,0);return[v,n0-B.rig.y760.geometry.index.count,KEM1135.L.length,KEM1135.S.err]})()")
            ok(t+' yaşarken uzuv kopar',r[0] and r[1]>30 and not r[3],str(r))
            ev(f"adim(30,()=>{{{SAK}}});1")
            ev("killFX(B,{dx:1,dz:0,force:1.2,over:.5,crit:true});B.dead=.01;1");ev("adim(110,()=>{temiz();tam();});1")
            r=ev("(()=>{const c=B.rig.ceset35;if(!c)return null;let mn=9,mx=0,ek=0;for(const b of c.C){mn=Math.min(mn,b.x.y);mx=Math.max(mx,Math.hypot(b.x.x-B.x,b.x.z-B.z));if(b.us>=0){const o=c.C[b.us],a=b.jc.clone().applyQuaternion(b.q).add(b.x),d=b.jp.clone().applyQuaternion(o.q).add(o.x);ek=Math.max(ek,a.distanceTo(d));}}return[+mn.toFixed(2),+mx.toFixed(1),+ek.toFixed(3),c.uyu,KEM1135.S.err]})()")
            ok(t+' ceset: yerde, bağlı, uyudu',bool(r) and r[0]>-.4 and r[1]<16 and r[2]<.16 and r[3]==1 and not r[4],str(r))
        ev("bos();1");ev("adim(4);1");ok('cesetler temizlendi',ev("KEM1135.L.filter(r=>!r.tek).length")==0)
    if SAHNE=='kat':# gerçek akış: katına in, Mühürlü Kapı'dan salona gir, lord kendi gövdesiyle doğsun. Bölgesi kapalı patron yenilmiş lordun katına konuk gelir (485)
        KAT={'hadran1135':20,'selmeth1135':40,'nauthar1135':90,'ismere1135':55,'vargrim1135':60,'rothgar1135':65,'serafel1135':70,'ovidar1135':80,'azmerith1135':85}
        ev("offerBoons=()=>{};P.maxFloor=Math.max(P.maxFloor||1,99);P.lords=P.lords||{};for(const f of [5,10,15,20,30,35])P.lords['1:'+f]={t:0,n:1};1")
        for t in TR:
            f=KAT[t];coz();kat_git(f);r=ev("(()=>{const l=Z.lord;return[Z.floor,l&&l.L.n]})()");ok(t+f' {f}. katta lord',r[0]==f and r[1]==ev(f"BOSS['{t}'].n"),str(r))
            r=ev("(()=>{const k=KEM1135.konuk(Z.floor),n=Z.enemies.filter(e=>KEM1135.YAR[e.t]).length;return[k,n,!k||!KEM1135.kapali||KEM1135.kapali(KEM1135.YAR[k][1])]})()");ok(t+' katında Kül Soyu yaratıkları',r[1]>0 and r[2],str(r))
            pg.wait_for_timeout(1500);coz();ev("bossRoomEnter(Z);1");pg.wait_for_function("()=>__ev(\"!!(Z&&Z.lordArena)\")",timeout=40000,polling=250);pg.wait_for_timeout(1200);dondur()
            ev("(()=>{const a=Z.arena,q=freeSpot(Z,a.x+1.5,a.z+1.5);git(q.x,q.z);})();1");e=None
            for i in range(14):
                ev("adim(30,()=>{temiz();tam();});1");pg.wait_for_timeout(120);e=ev("(()=>{const e=Z.lord&&Z.lord.e;return e?[e.t,e.rig.p760,!!(e.rig.T760&&e.rig.T760.D),e.d.n,(e.d.pat||[]).length,Math.round(e.max),Math.round(e.dmg)]:null})()")
                if e and e[2]:break
            ok(t+' salonunda kendi gövdesiyle doğdu',bool(e) and e[0]==t and e[1]==t and e[2] and e[4]>3,str(e))
    if SAHNE=='lord':
        L=[]
        for t in TR:
            kod=ev(f"KEM1135.PAT['{t}'][0]");a,ff=ev(f"[KEM1135.PAT['{t}'][1],KEM1135.PAT['{t}'][2]]")
            r=ev(f"(()=>{{const L=lordOf({a},{ff});return[L&&L.n===BOSS['{t}'].n,!!(L&&L.pw&&L.pw.n),KEM1135.GV[L.id]==='{t}',!!G518.line(L.n,0),!!G518.line(L.n,1)]}})()");ok(t+' lord kaydı, gücü, sözü',all(r),str(r))
            ok(t+' giydi',ev(f"koy('{t}',{{can:50}})")==t);ev(f"adim(16,()=>{{{SAK}}});1")
            r=ev("(()=>{const r=B.rig,K=YONTU760.GEO.get(B.t+'|1');let nn=0;r.y760.skeleton.bones.forEach(b=>{for(const x of b.matrixWorld.elements)if(!isFinite(x))nn++;});return[K.tri,r.y760.skeleton.bones.length,nn,YONTU760.S.err]})()");ok(t+' bütçe ve kemik',r[0]<=15500 and r[1]<=110 and r[2]==0 and not r[3],str(r))
            for ad,s in [('durus','{}'),('yuru','{spd:2.2}'),('vur',"{spd:0,act:'slam',actT:.42,actDur:.8}"),('arka','{}')]:
                if ad=='arka':ev("B.face=3.6;B.rig.yaw.rotation.y=3.6;1")
                ev(f"adim(1,()=>{{{SAK}}});if('{ad}'==='yuru')B.rig.ph=(B.rig.ph||0)+.6;poz(12,{s});1");L.append((t[:9]+' '+ad,kes()))
            r=ev("(()=>{const U=UZUV860,u=U.kur(B),p0=(B.d.pat||[]).length,n0=B.rig.y760.geometry.index.count;let h=null;try{U.kopar(B,u.L[0]);}catch(e){h=String(e).slice(0,200);}return[p0,(B.d.pat||[]).length,n0-B.rig.y760.geometry.index.count,U.S.err||null,h,u&&u.L.length]})()");ok(t+' kolu koptu, hamlesi bitti',r[1]<r[0] and r[2]>60 and not r[3] and not r[4],str(r))
            ev(f"adim(20,()=>{{{SAK}}});1");L.append((t[:9]+' kolsuz',kes()))
            ev("B.hp=0;killFX(B,{dx:1,dz:.2,force:1.3,over:.5,crit:true,big:true});B.dead=.01;1");ev("adim(12,()=>{temiz();tam();});1");L.append((t[:9]+' düşüş',kes(None,1.6)));ev("adim(100,()=>{temiz();tam();});1");L.append((t[:9]+' ceset',kes(None,1.6)))
            r=ev("(()=>{const c=B.rig.ceset35;if(!c)return null;let mn=9,mx=0;for(const b of c.C){mn=Math.min(mn,b.x.y);mx=Math.max(mx,Math.hypot(b.x.x-B.x,b.x.z-B.z));}return[+mn.toFixed(2),+mx.toFixed(1),c.uyu,KEM1135.S.err]})()");ok(t+' ceset yerde',bool(r) and r[0]>-.5 and r[1]<16 and not r[3],str(r));ev("bos();1")
        levha('lord',L,7,300,85)
'''
src=src.replace("pg.on('console',lambda m:","pg.on('console',lambda m:None if 'WebSocket' in m.text or 'GL Driver' in m.text else ")
exec(compile(src.replace(ESKI_,SAHNE_.strip('\n').lstrip()),'kulsoy1135_web','exec'))
