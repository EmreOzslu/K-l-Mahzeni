#!/usr/bin/env python3
"""860/861 · Kopan Uzuv, gerçek oyunda. Kullanım: uzuv860_web.py index.html çıktı --sahne=kural|levha|bekci|hiz [--sinif=] [--patron=king,...] [--log]
kural: çatlak, kopuş, hamle havuzu, uçuş, alma, 8 isabet, temizlik; sonuçlar ✔/✘. levha: aynı akışın kareleri. bekci: Hask ve Gisli (demo katları). hiz: açık/kapalı yan yana.
Taşıyıcı (tarayıcı, sanal saat, kare/levha yardımcıları) sabah830_web.py'nindir; burada yalnız sahneler var."""
import os,sys
# ara kat (940) ve diz çöken patron (971) kural sahnelerini böler; --prm= verilirse o geçer
if not any(x.startswith('--prm=') for x in sys.argv): sys.argv.append('--prm=c940=0&c971=0')
D=os.path.dirname(os.path.abspath(__file__));src=open(os.path.join(D,'sabah830_web.py'),encoding='utf-8').read()
ESKI_="exec(compile(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'sabah830_sahne.py')).read(),'sabah830_sahne.py','exec'))"
assert ESKI_ in src,'taşıyıcı değişmiş'
SAHNE_=r'''
    ORT="""window.dur0=()=>{temiz();tam();for(const e of Z.enemies)if(e!==window.B&&!e.dead&&(e.boss||e.k557?false:true)){e.cd=9;}};
      window.vur=(m,wp)=>{const b=B,s=skillInst(P.load[0]);if(wp){b.wp=3;}else b.wp=0;const t=s.pk.phys+s.pk.fire+s.pk.cold+s.pk.light;b.inv11=0;b.shieldT=0;b.phT=0;const h=b.hp;dealHit(b,s,b.max*m/Math.max(1,t),{});b.hp=Math.max(b.hp,h-b.max*m);return b.uz860&&b.uz860.L.map(u=>[u.d.ad[0],+u.p.toFixed(0),u.st,u.kop]);};
      window.yanas=(q)=>{const b=B,a=q==null?.6:q;git(b.x+Math.sin(a)*2.2,b.z+Math.cos(a)*2.2);P.face=Math.atan2(b.x-P.x,b.z-P.z);};1"""
    def kat_ac(kat):
        kat_ac0(kat);ev("__vt=Math.max(__vt,performance.now0())+50;last=__vt;FGOV.next=0;FGOV.vr=0;HS=0;SLOW=0;1")  # son gerçek kare sanal saatin önündeyse oyun donmasın
    def kat_ac0(kat):
        if not fn('return !!window.__dur'): return kat_git(kat)
        ev("Z._e860=1;1");coz();ev(f"enterFloor({kat},7);1");pg.wait_for_function(f"()=>__ev(\"Z?.kind==='dungeon'&&Z.floor==={kat}&&!Z._e860\")&&"+W,timeout=120000);pg.wait_for_timeout(2500);dondur()
    def patron(t,kat):
        ev(f"for(const a of ACTS)a.boss='{t}';1");kat_ac(kat);ev(ORT);fn("P.load=%s;const a=Z.arena;git(a.x,a.z+4);return 1"%json.dumps(LOAD))
        ev("adim(70,()=>{temiz();tam();if(Z.bossE&&!Z.bossE.aggro)Z.bossE.aggro=1;});window.B=Z.bossE;1")
        ev("adim(20,()=>{temiz();tam();B.act=null;B.tm.pat=3;});1")
    def durum(): return fn("const b=B;return{hp:+(b.hp/b.max).toFixed(2),pat:b.d.pat,bit:b.bit860,uz:b.uz860&&b.uz860.L.map(u=>[u.d.ad[0],+u.p.toFixed(0),u.st,u.kop]),yer:UZUV860.S.L.map(o=>[o.yer,+o.t.toFixed(1),+dist(o.x1,o.z1,P.x,P.z).toFixed(1)]),el:UZSIL861.H&&[UZSIL861.H.n,+UZSIL861.H.t.toFixed(0)],err:[UZUV860.S.err,UZSIL861.S.err]}")
    PT=[x for x in A('patron','king,nun,kok,smith,bishop').split(',') if x];KT=int(A('kat','50'))
    SAKLA="temiz();tam();B.act=null;B.tm.pat=3;B.ail.frozen=0;"
    if SAHNE=='kural':
        for t in PT:
            patron(t,KT);d=durum();print(t,json.dumps(d,ensure_ascii=False),flush=True)
            ok(f'{t}: iki uzuv tanındı',bool(d['uz']) and len(d['uz'])==2,str(d['uz']));p0=list(d['pat'] or [])
            print('  üçgen',fn("const U=B.uz860,K=U.K;return U.L.map(u=>{const q=UZUV860.silah(K,u.d);return[u.d.k,q.say,q.tri,+q.uz.toFixed(2),K.G.index.count/3]})"),flush=True)
            if not d['uz']: continue
            print('  704',fn("return[B.uz860.L.map(u=>[u.d.k,u.nis||0]),B.p704&&B.p704.L.map(x=>x.p.id+(x.kirik?'x':''))]"),flush=True)
            for kez in (1,2):
                if kez==2: u0=fn("const R=B.p704,x=R&&R.L.find(x=>!x.kirik),a=B.rig.y760.geometry.index.count/3;if(!x)return null;x.hp=0;vur(.012,0);return[x.p.id,x.kirik,a,B.rig.y760.geometry.index.count/3,B.uz860.K.G.index.count/3,x.q.I.length/3,B.d.pat]");print('  parça da kırıldı',u0,flush=True);ok(f'{t}: 704 parçası kırılınca kol geri gelmedi',u0 is None or (u0[1]==1 and u0[3]<=u0[2] and u0[3]<u0[4]-u0[5]),str(u0))
                for i in range(6):
                    ev("yanas();1");r=ev("vur(.012,1)");ev(f"adim(3,()=>{{{SAKLA}}});1")
                    if sum(u[3] for u in r)>=kez: break
                d=durum();ok(f'{t}: {kez}. uzuv en çok 5 işaretli vuruşta koptu',sum(u[3] for u in d['uz'])==kez,f'{i+1} vuruş {d["uz"]}')
                ok(f'{t}: hamleler havuzdan çıktı',all(p not in d['pat'] for p in (d['bit'] or [])) and len(d['pat'])>=1,f"{p0} -> {d['pat']}")
                ok(f'{t}: kapı kapalı',fn("return !doPattern(B,B.bit860[0],2,0,1)"))
                n=fn("return[B.rig.y760.geometry.index.count/3,B.rig.y760.geometry===B.uz860.K.G,B.ail.stunned>0]");ok(f'{t}: gövde üçgeni eksildi, sersem',not n[1] and n[2],str(n))
                print('  uçuş izi',fn(f"const L=[],T0=T;let ip=0;for(let i=0;i<16;i++){{adim(6,()=>{{{SAKLA}const o=UZUV860.S.L[0];if(o&&o.yer)o.t=Math.min(o.t,.25);}});if(!ip)L.push([+(T-T0).toFixed(2),+SLOW.toFixed(2),+HS.toFixed(2),!!GFX69.lost,!!wake10.native,+(FGOV.next-performance.now()).toFixed(0),+(last-performance.now()).toFixed(0),MODE,panelOpen(),!!SET.bat14]);if(UZSIL861.H||UZUV860.S.L[0]&&UZUV860.S.L[0].yer)ip=1;}}return L"),flush=True)
                for _ in range(3):
                    if fn('return UZSIL861.H||UZUV860.S.L[0]&&UZUV860.S.L[0].yer?1:0'): break
                    pg.wait_for_timeout(700);ev(f"adim(60,()=>{{{SAKLA}const o=UZUV860.S.L[0];if(o&&o.yer)o.t=Math.min(o.t,.25);}});1")
                d=durum();ok(f'{t}: uzuv yere indi ya da ele geçti',bool(d['el']) or (d['yer'] and d['yer'][0][0]==1),str([d['yer'],d['el']]))
                if not d['el']: ev(f"const o=UZUV860.S.L[0];o.t=1;git(o.x1,o.z1);adim(6,()=>{{{SAKLA}}});1")
                d=durum();ok(f'{t}: ele alındı',bool(d['el']) and d['el'][0]==8,str(d['el']));print('  nişan',fn("return P.ns705&&P.ns705.own"),flush=True)
                g=fn("const H=UZSIL861.H,v=new THREE.Vector3(),w=new THREE.Vector3();H.g.updateWorldMatrix(true,true);v.set(0,0,0).applyMatrix4(H.g.matrixWorld);w.set(0,0,H.q.uz).applyMatrix4(H.g.matrixWorld);return[+v.distanceTo(w).toFixed(2),+Math.hypot(v.x-P.x,v.z-P.z).toFixed(2),+v.y.toFixed(2),H.w===P.rig.weapon]");ok(f'{t}: eldeki boy ve yer doğru',1.1<g[0]<2.7 and g[1]<1.2 and g[3],str(g))
                L=[]
                for i in range(60):
                    ev("yanas();B.hp=Math.max(B.hp,B.max*.6);B.inv11=0;B.shieldT=0;1");h0=fn("return B.hp/B.max");ev(f"useSkill(0);adim(22,()=>{{temiz();B.act=null;B.tm.pat=3;B.inv11=0;B.shieldT=0;B.uz860.a&&(B.uz860.a.p=0);P.hp=ST.maxHp;P.ail.frozen=0;}});1")
                    d=durum();L.append(round(h0-d['hp'],3))
                    if not d['el']: break
                ok(f'{t}: 8 isabet sonra parçalandı',not d['el'] and i<14,f'{i+1} savuruş, pay {L}')
                m=fn("const w=P.rig.weapon;let n=0,g=0;w.traverse(o=>{if(o.isMesh){if(o.layers.mask===(1<<31|0))g++;else n++;}});return[n,g,w.children.length]");ok(f'{t}: kendi silahı geri geldi',m[0]>0,str(m))
                e=d['err'];ok(f'{t}: hata yok',not e[0] and not e[1],str(e))
            fn("B.hp=0;killEnemy(B,null,{dx:0,dz:1,over:0,el:'phys'});return 1");ev("adim(80,()=>{temiz();tam();});1");ok(f'{t}: ölüm temiz',fn("return UZUV860.S.L.length===0&&!UZSIL861.H"))
    if SAHNE=='levha':
        for t in PT:
            patron(t,KT);fn("B.face=0;return 1");K=[]
            HAZ=SAKLA+"B.face=Math.atan2(P.x-B.x,P.z-B.z);"
            for kez,q in ((1,.7),(2,-.7)):
                ev(f"const A=Z.arena;B.x=A.x;B.z=A.z-1;git(A.x+Math.sin({q})*3,A.z+2.2);P.face=Math.atan2(B.x-P.x,B.z-P.z);B.uz860.a=null;B.wp=3;B.wpT=9;adim(8,()=>{{{HAZ}B.wp=3;}});1");K.append((f'{t} {kez} isaret',kare()))
                for i in range(6):
                    r=ev("vur(.012,1)")
                    if sum(u[3] for u in r)>=kez: break
                    ev(f"adim(7,()=>{{{HAZ}B.wp=3;}});1")
                    if i==1: K.append((f'{t} {kez} catlak',kare()))
                for n in (1,5,9,16,45):
                    ev(f"adim({n},()=>{{temiz();P.hp=ST.maxHp;B.act=null;B.tm.pat=3;const o=UZUV860.S.L[0];if(o&&o.yer)o.t=Math.min(o.t,.2);}});1");K.append((f'{t} {kez} kopus +{n}',kare()))
                if kez==1: tek(f'{t}_yerde')
                ev(f"const o=UZUV860.S.L[0];if(o){{o.t=1;git(o.x1,o.z1);}}adim(5,()=>{{{HAZ}}});1");ev("yanas(%s);1"%q);ev(f"adim(6,()=>{{{HAZ}}});1");K.append((f'{t} {kez} elde',kare()))
                if kez==1: tek(f'{t}_elde')
                for n in range(2):
                    ev("yanas(%s);useSkill(0);1"%q)
                    for a in (3,3,3): ev(f"adim({a},()=>{{temiz();P.hp=ST.maxHp;B.act=null;B.tm.pat=3;}});1");K.append((f'{t} {kez} savur{n+1}',kare()));a_=len(K)%3==0 and n==0 and tek(f'{t}_vur{kez}')
                    ev("adim(16,()=>{temiz();P.hp=ST.maxHp;B.act=null;B.tm.pat=3;});1")
                ev("UZSIL861.H&&(UZSIL861.H.n=1);yanas(%s);useSkill(0);1"%q)
                for a in (5,4,3,5): ev(f"adim({a},()=>{{temiz();P.hp=ST.maxHp;B.act=null;B.tm.pat=3;}});1");K.append((f'{t} {kez} son',kare()))
                ev("adim(30,()=>{temiz();tam();B.act=null;B.tm.pat=3;});1")
            print('SON',t,json.dumps(durum(),ensure_ascii=False),flush=True)
            levha(t+'_a',K[:len(K)//2],4,480,66);levha(t+'_b',K[len(K)//2:],4,480,66)
    if SAHNE=='poz':
        # yakın bakış: HUD'suz, uzuv elde; duruş ve savuruş, sonra patronun kopuk hali
        ev("window.__hudsuz=1;1");K=[]
        kes=lambda k,b=.42: k.crop((int(k.width*(.5-b/2)),int(k.height*.28),int(k.width*(.5+b/2)),int(k.height*.28+k.width*b*.42)))
        for t in PT:
            patron(t,KT)
            for no_ in (0,1):
                T_="temiz();tam();B.act=null;B.tm.pat=3;"
                ev("yanas(0);UZUV860.kopar(B,B.uz860.L[%d]);adim(75,()=>{%sconst o=UZUV860.S.L[0];if(o&&o.yer)o.t=Math.min(o.t,.2);});1"%(no_,T_))
                fn("const A=Z.arena;B.x=A.x;B.z=A.z-3;B.ail.stunned=0;const o=UZUV860.S.L[0];if(o){o.t=1;o.x1=A.x;o.z1=A.z+3;o.g.position.x=o.x1;o.g.position.z=o.z1;git(o.x1,o.z1);}return 1");ev("adim(30,()=>{%sgit(Z.arena.x,Z.arena.z+3);P.face=.6;});1"%T_)
                K.append((f'{t} {no_} elde',kes(kare())))
                ev("P.face=.6;UZSIL861.savur();1")
                for a in (5,5,4): ev(f"adim({a},()=>{{temiz();P.hp=ST.maxHp;B.act=null;B.tm.pat=3;}});1");K.append((f'{t} {no_} vurus',kes(kare())))
                ev("UZSIL861.birak();adim(12,()=>{%s});1"%T_)
            fn("git(B.x+.4,B.z+3.4);B.face=0;return 1");ev("adim(20,()=>{%sB.face=0;});1"%T_);K.append((f'{t} kopuk',kes(kare(),.55)));print(durum()['err'],flush=True)
        levha('poz',K,5,384,74)
    if SAHNE=='bekci':
        for kat in (1,2):
            kat_ac(kat);ev(ORT);fn("P.load=%s;const G=Z.g557;window.B=G.e;B.max*=60;B.hp=B.max;git(Z.arena.x,Z.arena.z+2.6);return 1"%json.dumps(LOAD));ev("for(let i=0;i<12&&!B.uz860;i++){yanas();adim(20,()=>{temiz();tam();});}1");d=durum();print(kat,fn("return[B.name,B.aggro,B.rig.p760,!!B.rig.y760,B.uz860===null,Z.g557.st,+dist(P.x,P.z,B.x,B.z).toFixed(1)]"),json.dumps(d,ensure_ascii=False),flush=True);ok(f'kat {kat}: iki uzuv',bool(d['uz']) and len(d['uz'])==2,str(d['uz']))
            K=[]
            for kez in (1,2):
                for i in range(7):
                    ev("yanas();1");r=ev("vur(.012,1)");ev("adim(4,()=>{temiz();tam();});1")
                    if sum(u[3] for u in r)>=kez: break
                K.append((f'{kat} kopus {kez}',kare()));ok(f'kat {kat}: {kez}. uzuv koptu',sum(u[3] for u in r)==kez,str(r))
                ev("adim(75,()=>{temiz();tam();const o=UZUV860.S.L[0];if(o&&o.yer)o.t=Math.min(o.t,.25);});1");K.append((f'{kat} yerde {kez}',kare()));ev("const o=UZUV860.S.L[0];if(o){o.t=1;git(o.x1,o.z1);}adim(8,()=>{temiz();tam();});1")
                for _ in range(3):
                    if durum()['el']: break
                    pg.wait_for_timeout(500);ev("HS=Math.min(HS,.1);const o=UZUV860.S.L[0];if(o){o.t=1;git(o.x1,o.z1);}adim(10,()=>{temiz();tam();});1")  # sanal saat gerçek saatin gerisinde kaldıysa HS şişer
                ok(f'kat {kat}: ele alındı',bool(durum()['el']),str(durum()));K.append((f'{kat} elde {kez}',kare()))
                for a in range(3): ev("yanas();useSkill(0);adim(9,()=>{temiz();P.hp=ST.maxHp;});1");K.append((f'{kat} savur {kez}',kare()));ev("adim(14,()=>{temiz();P.hp=ST.maxHp;});1")
                ev("UZSIL861.birak();1")
            # kalan dövüş 40 sn sürer: biten hamle bir daha gelmemeli
            r=fn("const say={};let son=null;B.hp=B.max*.3;for(let i=0;i<1200;i++){adim(1,()=>{temiz();tam();B.hp=Math.max(B.hp,B.max*.2);B.wp=0;});const H=Z.g557.hask557;const k=H?H.mode+':'+H.kind:B.act;if(k!==son){son=k;say[k]=(say[k]||0)+1;}for(const o of Z.tele)if(o.src===B&&!o.gs){o.gs=1;const ad=o.shape==='circle'?(o.r===2.4&&o.delay===1.6?'agirlik':'circle'+o.r+'/'+o.delay):o.shape;say['t:'+ad]=(say['t:'+ad]||0)+1;}}return say");print('DÖVÜŞ',kat,json.dumps(r),flush=True)
            ok(f'kat {kat}: biten hamle gelmedi',not any(x in k for k in r for x in ('sweep','ash')) if kat==1 else 't:cone' not in r and 't:agirlik' not in r,str(r));ok(f'kat {kat}: patron hâlâ saldırıyor',any(k.startswith('t:') for k in r),str(r));levha(f'bekci{kat}',K,4,480,66);print(durum()['err'],flush=True)
    if SAHNE=='akis':
        # insan gibi: yürür, vurur; hiçbir şey zorlanmaz. İlk kopuş patronun canı kaçken oluyor?
        for t in PT:
            patron(t,KT);ev("""window.aci=0;window.ilk=[];window.ak=()=>{temiz();P.hp=ST.maxHp;P.ail.frozen=0;P.mp=ST.maxMp;const b=B;if(b.dead)return;b.inv11=0;b.shieldT=0;if(b.bm&&b.bm.pil)for(const q of b.bm.pil)q.dead=q.dead||1;const o=UZUV860.S.L[0];let x,z;if(o&&o.yer&&!UZSIL861.H){x=o.x1;z=o.z1;}else{aci+=.01;x=b.x+Math.sin(aci)*(b.r+1.2);z=b.z+Math.cos(aci)*(b.r+1.2);}
              const ux=x-P.x,uz=z-P.z,l=Math.hypot(ux,uz);if(l>.05&&P.busy<=0){const k=Math.min(l,.18)/l,nx=P.x+ux*k,nz=P.z+uz*k;if(!blocked(nx,nz,.3))git(nx,nz);}P.face=Math.atan2(b.x-P.x,b.z-P.z);if(P.busy<=0&&!P.pend)useSkill(0);
              const n=b.uz860?b.uz860.n:0;if(n>ilk.length)ilk.push([+(b.hp/b.max).toFixed(2),window.kn]);};window.kn=0;window.syc=[0,0,0,0,0,0,0];ON.add('skill',()=>{syc[6]++;});ON.add('hit',e=>{if(e===B){syc[0]++;if(e.stun>0)syc[2]++;}},-41,'t860');ON.add('preHit',e=>{if(e===B){if(e.wp>0)syc[1]++;syc[3]++;if(e.shieldT>0)syc[4]++;if(e.inv11>0)syc[5]++;}},-999,'t860p');b0=B.max;1""")
            # canı oyuncunun gücüne göre ayarla: dövüş ~70 sn sürsün
            r=fn("const s=skillInst(P.load[0]);const dps=(s.pk.phys+s.pk.fire+s.pk.cold+s.pk.light)*1.6;B.max=B.hp=dps*280;let i=0;for(;i<3600&&!B.dead;i++){kn=+(i*.033).toFixed(0);adim(1,ak);}return[ilk,B.dead?'öldü':'yaşıyor',+(i*.033).toFixed(0),+(B.hp/B.max).toFixed(2),UZSIL861.S.vur,UZSIL861.S.kir,syc,B.uz860&&B.uz860.L.map(u=>[u.d.k,+u.p.toFixed(0),u.st]),[+dist(B.x,B.z,P.x,P.z).toFixed(1),B.wp,+(B.wpT||0).toFixed(1),B.act,P.busy],[UZUV860.S.err,UZSIL861.S.err]]");print('AKIŞ',t,json.dumps(r,ensure_ascii=False),flush=True)
            ok(f'{t}: olağan dövüşte en az bir uzuv koptu',len(r[0])>=1,str(r[0]));ok(f'{t}: kopan uzuv kullanıldı',r[4]>0,str(r))
            fn("B.dead||(B.hp=0,killEnemy(B,null,{dx:0,dz:1,over:0,el:'phys'}));return 1");ev("adim(80,()=>{temiz();tam();});1")
    if SAHNE=='hiz':
        patron('king',KT);ev("yanas();1")
        ol="const J=[],C=[];let D=0,Ü=0;for(let i=0;i<36;i++){const t0=performance.now0();adim(1,()=>{temiz();tam();B.act=null;B.tm.pat=3;});const t1=performance.now0();render();const gl=renderer.getContext();gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(4));if(i<6)continue;J.push(t1-t0);C.push(performance.now0()-t1);D=renderer.info.render.calls;Ü=renderer.info.render.triangles;}const m=a=>+a.sort((x,y)=>x-y)[a.length>>1].toFixed(2);return[m(J),m(C),D,Ü]"
        for ad,k in (('kapalı','SET.uzuv860=false;1'),('açık','SET.uzuv860=true;1'),('kapalı','SET.uzuv860=false;1'),('açık','SET.uzuv860=true;1')): ev(k);print('HIZ',ad,fn(ol),flush=True)
        t=ev("(()=>{let u=0;for(let i=0;i<5&&!u;i++){const t=performance.now0();const r=vur(.012,1);const s=performance.now0()-t;if(r.some(x=>x[3]))u=s;}return +u.toFixed(1)})()");print('KOPUŞ ANI ms',t,flush=True);ev("adim(45,()=>{temiz();tam();B.act=null;B.tm.pat=3;const o=UZUV860.S.L[0];if(o&&o.yer)git(o.x1,o.z1);});1");print('HIZ elde',fn(ol),durum()['el'],flush=True)
'''
src=src.replace("    "+ESKI_,SAHNE_).replace("print('sabah830:'","print('uzuv860:'")
sys.argv[0]=os.path.join(D,'sabah830_web.py')
exec(compile(src,'uzuv860_web.py','exec'),{'__name__':'__main__','__file__':sys.argv[0]})
