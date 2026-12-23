#!/usr/bin/env python3
"""770 · Dövüş okunuyor mu? Gerçek oyunda aynı tohumla kalabalık dövüş ve tek tek beceri kare dizileri, ölçümler.
Kullanım: dovus770_web.py oyun.html çıktı --sinif=cadi --mod=kalabalik|beceri|kural|menzil|hiz [--parca=1/2] [--eski] [--q=mid] [--log]
Oyun saati sanaldır (adım 33 ms). --eski: ?d770=0 ile yeni modüller kapalı. --log: levhaları günlüğe base64 yazar."""
import base64,functools,glob,http.server,io,json,os,sys,threading,time
from playwright.sync_api import sync_playwright
from PIL import Image,ImageDraw
KOK=os.path.abspath(os.path.join(os.path.dirname(__file__),'../..'));HTML=open(sys.argv[1],'rb').read();OUT=sys.argv[2];os.makedirs(OUT,exist_ok=True)
A=lambda k,v='':next((a.split('=',1)[1] for a in sys.argv if a.startswith('--'+k+'=')),v)
CLS,MOD,Q,PC=A('sinif','cadi'),A('mod','kalabalik'),A('q','mid'),[int(x) for x in A('parca','1/1').split('/')]
ESKI,LOG='--eski' in sys.argv,'--log' in sys.argv;hata=[]
AD=f"{'eski' if ESKI else 'yeni'}_{CLS}"
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
def ok(ad,v,ek=''):
    print('✔' if v else ('·' if ESKI else '✘'),ad,ek,flush=True)
    if not v and not ESKI: hata.append(ad)
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=KOK));srv.handle_error=lambda *a:None;threading.Thread(target=srv.serve_forever,daemon=True).start()
INIT="""{let s=77;window.__tohum=v=>{s=v};Math.random=()=>{s=Math.imul(s,48271)>>>0;s^=s>>>15;return(s>>>0)/4294967296};}
localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km_exp77','3');localStorage.setItem('km2set',JSON.stringify({q:'%Q%',sound:%S%,k21cin:false,lang:'tr'}));
{const n=performance.now.bind(performance);window.__vt=null;performance.now0=n;performance.now=()=>window.__vt==null?n():window.__vt;const r=window.requestAnimationFrame.bind(window);window.__dur=0;window.__cb=[];window.requestAnimationFrame=c=>window.__dur?(window.__cb.push(c),0):r(c);}""".replace('%Q%',Q).replace('%S%','true' if MOD=='ses' else 'false')
KUR="""(()=>{const G=window;
{const u=useSkill;useSkill=function(i){const c=CHG10.fire;CHG10.fire=c||P.load[i]==='c_atestopu';try{return u.apply(this,arguments);}finally{CHG10.fire=c;}};}/* 999: Ateş Topu şarjdan çıkmış gibi atılır */
G.adim=(n,f)=>{const R0=render;render=()=>{};try{for(let i=0;i<n;i++){f&&f(i);__vt+=33;__cb.length=0;loop(__vt);}}finally{render=R0;}__cb.length=0;return 1;};
G.temiz=()=>{document.querySelectorAll('#kmnew,#s1intro,#dly5,.modal,#w4intro,#atl7,.xdoor').forEach(x=>x.remove());try{modalClose()}catch(e){}BOON_OPEN=false;MODE='play';};
G.tam=()=>{P.dead=false;P.hp=ST.maxHp;P.mp=ST.maxMp;P.ail={ign:0,ignD:0,shock:0,chill:0,frozen:0};P.cds={};P.busy=0;P.act=null;P.pend=null;P.roll=0;P.whirl=null;P.leap=null;P.dashS=null;P.orbits=[];P.buff={};P.shield=0;};
G.bos=()=>{for(const e of Z.enemies){e.dead=9;if(e.rig){e.rig.root.visible=false;e.rig.root.parent&&e.rig.root.parent.remove(e.rig.root);}}Z.enemies.length=0;PROJ.length&&PROJ.slice().forEach(p=>scene.remove(p.m));PROJ.length=0;};
G.dogur=(t,dx,dz,o)=>{o=o||{};const e=spawnEnemy(Z,t,P.x+dx,P.z+dz,o.rar||0,{aggro:!!o.ag});if(!e)return null;e.rise=e.rise35=0;e.rise10=null;e.rig.root.position.y=0;e.max*=o.can||1;e.hp=e.max;if(o.don){e.spd=0;e.cd=99;e.k770don=1;}return e;};
G.tut=()=>{for(const e of Z.enemies)if(e.k770don){e.cd=99;e.act=null;}};
return 1})()"""
with sync_playwright() as p:
    ex=os.getenv('KM_CHROME') or None
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--autoplay-policy=no-user-gesture-required'],executable_path=ex)
    c=b.new_context(viewport={'width':915,'height':422},is_mobile=True,has_touch=True,service_workers='block')
    c.route('**/*',lambda r:r.abort() if '127.0.0.1' not in r.request.url else (r.fulfill(body=HTML,content_type='text/html; charset=utf-8') if r.request.url.split('?')[0].endswith('/index.html') else r.continue_()))
    pg=c.new_page();js=[];pg.on('pageerror',lambda e:js.append(str(e)[:300]));pg.on('console',lambda m:js.append(m.type+': '+m.text[:500]) if (m.type in('error','warning') and any(k in m.text for k in ('77','WebGLProgram','shader','ON '))) else None)
    pg.add_init_script(INIT);pg.goto(f"http://127.0.0.1:{srv.server_port}/index.html?lang=tr{'&d770=0' if ESKI else ''}",wait_until='domcontentloaded',timeout=120000);ev=lambda s:pg.evaluate('s=>window.__ev(s)',s)
    fn=lambda s:ev('(()=>{'+s+'})()')
    pg.wait_for_function("()=>typeof document.querySelector('#bNew')?.onclick==='function'",timeout=120000)
    ev(f"SHIP176.pass=1;intro27Start=d=>{{d&&d();return true}};auInit();startGame(newPlayer('{CLS}','QA',0),true);1")
    W="!(document.querySelector('#kmWellLoad297')?.getClientRects().length)"
    pg.wait_for_function("()=>__ev(\"!!P?.rig&&MODE==='play'\")&&"+W,timeout=120000)
    LV=30 if MOD in ('beceri','iz') else 12;KAT=int(A('kat','3'))
    ev(f"FGOV.grace=Infinity;ON.add('die',()=>true,9999,'qa');P.lvl={LV};calcStats();P.atl7={{}};for(let i=0;i<20;i++)P.atl7[i]='katedral';enterFloor({KAT},7);1")
    pg.wait_for_function(f"()=>__ev(\"Z?.kind==='dungeon'&&Z.floor==={KAT}\")&&"+W,timeout=120000);pg.wait_for_timeout(3000)
    ev('window.__dur=1,1');pg.wait_for_timeout(800);ev(KUR)
    ev("__vt=performance.now();temiz();tam();bos();adim(3);{let q=null,en=-1;for(let y=4;y<Z.H-4;y++)for(let x=7;x<Z.W-7;x++){let n=0;for(let i=-6;i<=6;i++)for(let j=-4;j<=4;j++)if(cellAt(Z,x+i,y+j)===0&&!blocked(x+i+.5,y+j+.5,.45))n+=Math.abs(i)<5?2:1;if(n>en){en=n;q=[x+.5,y+.5];}}window.orta=q;P.x=q[0];P.z=q[1];}adim(45);temiz();1")
    def kare():
        ev('render();1');return Image.open(io.BytesIO(pg.screenshot(type='jpeg',quality=88,timeout=90000))).convert('RGB')
    def levha(ad,kareler,sut=3,gen=600,kal=62):
        if not kareler: return
        w,h=kareler[0][1].size;y=int(h*gen/w);sat=(len(kareler)+sut-1)//sut;L=Image.new('RGB',(sut*gen,sat*y));d=ImageDraw.Draw(L)
        for i,(t,k) in enumerate(kareler):
            x0,y0=(i%sut)*gen,(i//sut)*y;L.paste(k.resize((gen,y),Image.LANCZOS),(x0,y0));d.rectangle((x0,y0,x0+8*len(t)+8,y0+14),fill=(0,0,0));d.text((x0+4,y0+1),t,fill=(255,255,255))
        f=f'{OUT}/{AD}_{ad}.jpg';L.save(f,quality=kal)
        if LOG:
            v=base64.b64encode(open(f,'rb').read()).decode()
            for i in range(0,len(v),6000): print(f'@@{AD}_{ad}@@{v[i:i+6000]}',flush=True)
    LOAD={'cadi':['c_kivilcim','c_atestopu','c_buzhalka','c_zincir','c_kar'],'sovalye':['s_yarma','s_ezici','s_alev','s_kasirga','s_deprem']}[CLS]
    # düşman görünürlüğü: aynı anda düşmanlı ve düşmansız iki çizim; efektler açık ve kapalı. L farkı = seçilebilirlik
    ev("""window.gor=()=>{const gl=renderer.getContext(),w=gl.drawingBufferWidth,h=gl.drawingBufferHeight;const al=()=>{render();const a=new Uint8Array(w*h*4);gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,a);return a;};
     const E=Z.enemies.filter(e=>!e.dead&&e.rig.root.visible),fx=fxl.map(f=>f.mesh).filter(Boolean),v0=fx.map(m=>m.visible),pt=[PA,PN].map(q=>q.m||q.points||q.mesh||q.pts||q.o||null);
     const dus=v=>E.forEach(e=>{e.rig.root.visible=v;});const ef=v=>{fx.forEach((m,i)=>m.visible=v&&v0[i]);pt.forEach(q=>q&&(q.visible=v));};
     ef(false);const a=al();dus(false);const b=al();ef(true);const d=al();dus(true);const c=al();const L=(q,i)=>.2126*q[i]+.7152*q[i+1]+.0722*q[i+2],F=(q,r,i)=>Math.abs(q[i]-r[i])+Math.abs(q[i+1]-r[i+1])+Math.abs(q[i+2]-r[i+2]);
     let n=0,k=0,kl=0,e2=0,yan=0,le=0,lb=0;for(let i=0;i<a.length;i+=4){if(c[i]+c[i+1]+c[i+2]>720)yan++;if(F(a,b,i)<24)continue;n++;k+=F(a,b,i)/3;le+=L(a,i);lb+=L(b,i);if(F(c,d,i)>=24)e2++;}
     return{px:n,fark:+(k/Math.max(1,n)).toFixed(1),dusL:+(le/Math.max(1,n)).toFixed(0),zemL:+(lb/Math.max(1,n)).toFixed(0),ortulen:+(1-e2/Math.max(1,n)).toFixed(2),beyaz:+(yan/(w*h)).toFixed(4),fx:fxl.length};};1""")
    if MOD=='kalabalik':
        r=fn(f"__tohum(4242);tam();P.load={json.dumps(LOAD)};P.x=orta[0];P.z=orta[1];const M=[...new Set(ACTS[Z.act].mobs)].slice(0,5);window.tur=M;for(let i=0;i<11;i++){{const a=i*.571+.2,d=3+(i%3)*1.3,q=freeSpot(Z,P.x+Math.sin(a)*d,P.z+Math.cos(a)*d);const e=dogur(M[i%M.length],q.x-P.x,q.z-P.z,{{ag:1,can:7,rar:i===4?2:i===8?1:0}});if(e)e.cd=.3+i*.15;}}adim(4);return M")
        print('düşman türleri',r,flush=True)
        K=[('0.00',kare())];olc=[];G=[]
        ev("window.sira=0;window.dene=()=>{temiz();P.hp=Math.max(P.hp,ST.maxHp*.3);const S=[0,0,1,0,2,0,3,0,4,0];if(P.busy<=0&&!P.whirl&&!P.pend){const i=S[sira%S.length];sira++;P.mp=Math.max(P.mp,ST.maxMp*.6);useSkill(i);}};1")
        for i in range(30):
            ev('adim(4,dene)');t=(i+1)*.132
            G.append((f'{t:.2f}',kare()))
            if i%5==2: olc.append(ev('gor()'))
        levha('kalabalik_a',G[:15]);levha('kalabalik_b',G[15:])
        print('ölçüm',json.dumps(olc),flush=True)
        o=lambda k:sorted(x[k] for x in olc)[len(olc)//2]
        print('ORTANCA',AD,{k:o(k) for k in('fark','dusL','zemL','ortulen','beyaz','fx')},flush=True)
    if MOD=='gorunur':
        for kat in [int(x) for x in A('katlar','2,7,12,22').split(',')]:
            ev(f"window.__dur=0;__vt=null;temiz();requestAnimationFrame(loop);enterFloor({kat},{kat*7});1")
            pg.wait_for_function(f"()=>__ev(\"Z?.kind==='dungeon'&&Z.floor==={kat}\")&&"+W,timeout=90000);pg.wait_for_timeout(1500);ev('window.__dur=1,1');pg.wait_for_timeout(400);ev('__vt=performance.now();1')
            fn("__tohum(9);temiz();tam();let b=null,m=-1;for(const e of Z.enemies){let n=0;for(const f of Z.enemies)if(Math.hypot(e.x-f.x,e.z-f.z)<5)n++;if(n>m){m=n;b=e;}}const q=freeSpot(Z,b.x,b.z+3);P.x=q.x;P.z=q.z;for(const e of Z.enemies){e.k770don=1;e.spd=0;}adim(24,()=>{tut();temiz();});return 1")
            k=kare();levha(f'gorunur_kat{kat}',[(f'kat {kat}',k)],1,915,72);print('GÖRÜNÜR',AD,kat,json.dumps(ev('gor()')),ev("(()=>{const c={};for(const e of Z.enemies)e.rig.root.traverse(o=>{if(o.material)for(const m of [].concat(o.material)){const k=m.type+(KR628.set.has(m)?'+':'-')+(m.onBeforeCompile&&m.onBeforeCompile.kr628?'k':'');c[k]=(c[k]||0)+1;}});return c})()"),flush=True)
    if MOD=='beceri':
        SK=ev(f"CLASSES['{CLS}'].sk");SK=[s for i,s in enumerate(SK) if i%PC[1]==PC[0]-1]
        if A('yalniz'): SK=A('yalniz').split(',')
        for s in SK:
            try:
                fn(f"__tohum(31);bos();tam();for(let i=fxl.length-1;i>=0;i--)fxl[i].t=fxl[i].life=0;Z.ground&&(Z.ground.length=0);P.load=['{LOAD[0]}','{s}',null,null,null];P.x=orta[0];P.z=orta[1];P.face=Math.PI/2;adim(40,()=>temiz());const M=[...new Set(ACTS[Z.act].mobs)];[[3,0],[4.2,-1.2],[4.4,1.3],[2.2,-1.9],[1.9,2],[-2.2,.6]].forEach(([x,z],i)=>dogur(M[i%3],x,z,{{don:1,can:12}}));adim(6,()=>{{tut();temiz();}});P.face=Math.PI/2;return 1")
                K=[];t=0;ev("tam();useSkill(1);1")
                for n in (1,2,3,4,6,8,12,20,24):
                    ev(f"adim({n},()=>{{tut();temiz();}})");t+=n;K.append((f'{s} {t*.033:.2f}',kare()))
                levha('beceri_'+s,K,3,600,60);print('beceri',s,'fx',ev('fxl.length'),flush=True)
            except Exception as e: ok('beceri '+s,False,str(e)[:300])
    KAL=f"""__tohum(4242);tam();P.load={json.dumps(LOAD)};P.x=orta[0];P.z=orta[1];const M=[...new Set(ACTS[Z.act].mobs)].slice(0,5);for(let i=0;i<11;i++){{const a=i*.571+.2,d=3+(i%3)*1.3,q=freeSpot(Z,P.x+Math.sin(a)*d,P.z+Math.cos(a)*d);const e=dogur(M[i%M.length],q.x-P.x,q.z-P.z,{{ag:1,can:60,rar:i===4?2:i===8?1:0}});if(e)e.cd=.3+i*.15;}}adim(4);"""
    if MOD=='kural':
        ev("SET.autoPot=false;window.k770yok=1;ON.add('hurt',()=>window.k770yok?0:undefined,9999,'qa');1");pg.wait_for_timeout(2200)
        r=fn("bos();tam();P.x=orta[0];P.z=orta[1];const e=dogur([...new Set(ACTS[Z.act].mobs)][0],3,0,{ag:1,don:1,can:500});adim(24,()=>{tut();temiz();});P.hp=ST.maxHp*.5;P.mp=ST.maxMp*.2;const h0=P.hp,m0=P.mp;adim(606,()=>{tut();temiz();});const h1=P.hp,m1=P.mp;bos();const T0=T;let th=0,tm=0,g=P.hp,m=P.mp,o9=P.hp;window.izle770=[];adim(400,()=>{temiz();if(Math.abs(P.hp-o9)>.3)izle770.push([+(T-T0).toFixed(2),+(P.hp-o9).toFixed(2)]);o9=P.hp;if(!th&&P.hp>g+.01)th=T-T0;if(!tm&&P.mp>m+.01)tm=T-T0;});return{maks:[ST.maxHp,ST.maxMp],can20sn:+(h1-h0).toFixed(2),mana20sn:+(m1-m0).toFixed(2),canBasla:+th.toFixed(2),manaBasla:+tm.toFixed(2),can13:+((P.hp-h1)/ST.maxHp).toFixed(3),mana13:+((P.mp-m1)/ST.maxMp).toFixed(3)}")
        print('DOLMA',AD,json.dumps(r),'sıçrama',ev('izle770'),flush=True);ok('dövüşte dolmuyor',r['can20sn']<r['maks'][0]*.005 and r['mana20sn']<.01);ok('5 sn sonra başlıyor',4.7<=r['canBasla']<=5.6 and (CLS=='sovalye' or 4.7<=r['manaBasla']<=5.6),str((r['canBasla'],r['manaBasla'])))
        r=fn("bos();tam();const e=dogur([...new Set(ACTS[Z.act].mobs)][0],2,0,{ag:1,don:1,can:500});P.hp=ST.maxHp*.5;adim(30,()=>{tut();temiz();});const a=P.hp;ST.leech=(ST.leech||0)+10;P.load=['%s',null,null,null,null];P.face=Math.PI/2;adim(60,()=>{tut();temiz();if(P.busy<=0)useSkill(0);});const b=P.hp;calcStats();P.mp=10;const m=P.mp;adim(60,()=>{tut();temiz();if(P.busy<=0)useSkill(0);});return{emme:+(b-a).toFixed(2),temelMana:+(P.mp-m).toFixed(1),dovuste:DVS770.dovuste()}"%LOAD[0])
        print('EMME',AD,json.dumps(r),flush=True);ok('özellikler dövüşte çalışıyor',(r['emme']>0 or CLS=='cadi') and r['temelMana']>0,str(r))
        lv=[];
        for f0 in (.61,.59,.40,.21,.19):
            q=fn(f"bos();tam();dogur([...new Set(ACTS[Z.act].mobs)][0],3,0,{{ag:1,don:1,can:500}});adim(4,()=>{{tut();temiz();}});P.hp=ST.maxHp*{f0};adim(12,()=>{{tut();temiz();}});return[document.documentElement.dataset.can||'0',+(P.hp/ST.maxHp).toFixed(3)]")
            lv.append(q[0]);pg.wait_for_timeout(500);K=kare();levha(f'can_{int(f0*100)}',[(f'can %{int(f0*100)}',K)],1,915,72)
        print('KADEME',AD,lv,flush=True);ok('kademeler',lv==['0','1','1','1','2'],str(lv))
        # nereden çıkıyor: uç ile göğüs arası, ilk çizilen kare
        if CLS=='cadi':
            q=fn("bos();tam();P.load=['c_kivilcim','c_atestopu',null,null,null];P.face=Math.PI/2;const L=[];for(const i of[0,1]){P.mp=ST.maxMp;P.busy=0;useSkill(i);for(let k=0;k<24;k++){adim(1,()=>temiz());render();const p=PROJ.find(p=>p.own==='p');if(p){const u=UC771.al();L.push({b:P.load[i],mermi:[p.m.position.x-P.x,p.m.position.y,p.m.position.z-P.z].map(x=>+x.toFixed(2)),uc:u&&[u.x-P.x,u.y,u.z-P.z].map(x=>+x.toFixed(2))});break;}}adim(40,()=>temiz());}return L")
            print('ÇIKIŞ',AD,json.dumps(q),flush=True)
        # mana kilidi: 60 sn hiç iksirsiz, gerçek bedelle dönüşümlü beceri
        r=fn(KAL+"let kilit=0,n=0,ucuz=Math.min(...P.load.slice(1).filter(Boolean).map(k=>SKILLS[k].cost)),c=[0,0,0,0,0],say=0,h=0;SKILLS&&1;const oh=P.hp;let sif=0;adim(1818,i=>{temiz();P.hp=ST.maxHp;n++;if(P.mp<ucuz)kilit++;if(P.busy<=0&&!P.whirl&&!P.pend){let ok=false;for(let k=1;k<5&&!ok;k++){const j=1+(say+k)%4;const m=P.mp;if(P.mp>=SKILLS[P.load[j]].cost&&useSkill(j)){ok=true;c[j]++;say=j;}}if(!ok&&useSkill(0))c[0]++;}for(const e of Z.enemies)if(e.hp<e.max*.3)e.hp=e.max;});return{kilitOran:+(kilit/n).toFixed(3),atis:c,ucuz,maksMana:ST.maxMp,sonMana:+P.mp.toFixed(0),dolma:+ST.mregen.toFixed(2)}")
        print('MANA60',AD,json.dumps(r),flush=True)
    if MOD=='iz':
        fn(f"__tohum(31);bos();tam();P.load=['{LOAD[0]}','{LOAD[3]}',null,null,null];P.x=orta[0];P.z=orta[1];adim(40,()=>temiz());window.k0=new Set();scene.traverse(o=>k0.add(o));window.izL=[];const a=addFx;addFx=function(m){{const r=a.apply(this,arguments);izL.push([m.geometry?.type||m.type,m.visible,(new Error().stack||'').split('\\n').slice(2,8).map(x=>x.trim().split(' ')[1]+':'+(x.match(/:(\\d+):\\d+/)||[])[1]).join(' < ')]);return r;}};dogur(ACTS[Z.act].mobs[0],2,1,{{don:1,can:20}});adim(4,()=>{{tut();temiz();}});useSkill(1);adim(7,()=>{{tut();temiz();}});return 1")
        for x in ev('izL'): print('IZL',json.dumps(x),flush=True)
        for x in fn("const L=[];scene.traverse(o=>{if(k0.has(o)||!o.isMesh||!o.visible)return;const v=new THREE.Vector3();o.getWorldPosition(v);const s=new THREE.Vector3();o.getWorldScale(s);if(Math.hypot(v.x-P.x,v.z-P.z)<3)L.push([o.name,o.geometry.type,o.geometry.attributes.position?.count,o.material.type,o.material.opacity,+s.x.toFixed(2),+(v.x-P.x).toFixed(1),+v.y.toFixed(2),+(v.z-P.z).toFixed(1),o.parent?.name||'']);});return L.slice(0,60)"): print('SAHNE',json.dumps(x),flush=True)
        levha('iz',[('iz',kare())],1,915,80)
    if MOD=='hiz':
        r=fn(KAL+"""window.sira=0;const J=[],C=[],D=[],K=[];for(let i=0;i<40;i++){temiz();P.hp=ST.maxHp;P.mp=ST.maxMp;const t0=performance.now0();adim(1,()=>{if(P.busy<=0&&!P.whirl&&!P.pend){useSkill([0,1,2,3,4][sira++%5]);}});const t1=performance.now0();render();renderer.getContext().finish();const t2=performance.now0();J.push(t1-t0);C.push(t2-t1);D.push(renderer.info.render.calls);K.push(typeof DIL773!=='undefined'?DIL773.CANLI.length:0);}
         const o=(a,q)=>+a.slice().sort((x,y)=>x-y)[Math.floor(a.length*q)].toFixed(2);return{js:[o(J,.5),o(J,.95)],cizim:[o(C,.5),o(C,.95)],cagri:[o(D,.5),o(D,.95)],isaret:[o(K,.5),o(K,.95)],prog:renderer.info.programs.length,geo:renderer.info.memory.geometries}""")
        print('HIZ',AD,json.dumps(r),flush=True)
    ok('JS hatası yok',not js,str(js[:4]));b.close()
print('dovus770:','SORUN '+', '.join(hata) if hata else 'temiz');sys.exit(1 if hata else 0)
