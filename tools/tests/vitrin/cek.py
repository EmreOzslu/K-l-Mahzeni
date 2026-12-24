#!/usr/bin/env python3
"""Vitrin çekimi (README görselleri). ara940/goz.py ile aynı sürücü; ek işler: klip ad n k js [en] (n adım, her k adımda bir kare, mp4) · temizkare ad (yalnız sahne tuvali)."""
import base64,subprocess,shutil,functools,http.server,io,json,os,sys,threading,time
from playwright.sync_api import sync_playwright
from PIL import Image
KOK=os.path.abspath(os.path.join(os.path.dirname(__file__),'../../..'));S=json.load(open(sys.argv[1]))[sys.argv[2]];AD=sys.argv[2];OUT=sys.argv[3] if len(sys.argv)>3 else 'qa_out';os.makedirs(OUT,exist_ok=True)
HTML=open(os.path.join(KOK,S.get('html','index.html')),'rb').read();hata=[]
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=KOK));srv.handle_error=lambda *a:None;threading.Thread(target=srv.serve_forever,daemon=True).start()
E={'tel':(915,422,1.6,1),'kucuk':(667,375,1.6,1),'ipad':(1180,820,1,1),'masa':(1440,810,1,0),'genis':(1600,900,1,0),'klip':(1120,630,1,0),'afis':(1920,960,1,0)}[S.get('ekran','tel')]
INIT="""{let s=77;window.__tohum=v=>{s=v};if(%T%)Math.random=()=>{s=Math.imul(s,48271)>>>0;s^=s>>>15;return(s>>>0)/4294967296};}
if(!localStorage.getItem('km_s1_seen')&&%K%){localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km_exp77','3');}
if(!localStorage.getItem('km2set'))localStorage.setItem('km2set',JSON.stringify(Object.assign({q:'%Q%',sound:false,k21cin:false,lang:'%L%'},%S%)));
{const n=performance.now.bind(performance);window.__vt=null;performance.now0=n;performance.now=()=>window.__vt==null?n():window.__vt;const r=window.requestAnimationFrame.bind(window);window.__dur=0;window.__cb=[];window.requestAnimationFrame=c=>window.__dur?(window.__cb.push(c),0):r(c);}"""
for k,v in {'%T%':'1' if S.get('tohum',1) else '0','%K%':'1' if not S.get('ilk') else '0','%Q%':S.get('q','high' if E[3]==0 else 'mid'),'%L%':S.get('dil','tr'),'%S%':json.dumps(S.get('ayar',{}))}.items(): INIT=INIT.replace(k,v)
KUR="""(()=>{const G=window;
G.adim=(n,f)=>{const R0=render;render=()=>{};try{for(let i=0;i<n;i++){f&&f(i);__vt+=33;const c=__cb.splice(0);loop(__vt);__cb.length=0;}}finally{render=R0;}return 1;};
G.temiz=()=>{document.querySelectorAll('#kmnew,#s1intro,#dly5,.modal,#w4intro,#atl7,.xdoor').forEach(x=>x.remove());try{modalClose()}catch(e){}BOON_OPEN=false;MODE='play';};
G.tam=()=>{P.dead=false;P.hp=ST.maxHp;P.mp=ST.maxMp;P.ail={ign:0,ignD:0,shock:0,chill:0,frozen:0};P.cds={};P.busy=0;P.act=null;P.pend=null;P.roll=0;P.whirl=null;P.leap=null;P.dashS=null;P.orbits=[];P.buff={};P.shield=0;};
G.bos=()=>{for(const e of Z.enemies){e.dead=9;if(e.rig){e.rig.root.visible=false;e.rig.root.parent&&e.rig.root.parent.remove(e.rig.root);}}Z.enemies.length=0;PROJ.length&&PROJ.slice().forEach(p=>scene.remove(p.m));PROJ.length=0;};
G.git=(x,z)=>{const q=freeSpot(Z,x,z);P.x=q.x;P.z=q.z;return q;};
G.dogur=(t,dx,dz,o)=>{o=o||{};const e=spawnEnemy(Z,t,P.x+dx,P.z+dz,o.rar||0,{aggro:!!o.ag});if(!e)return null;e.rise=e.rise35=0;e.rise10=null;e.max*=o.can||1;e.hp=e.max;if(o.don){e.spd=0;e.cd=99;}return e;};
return 1})()"""
LIB=r"""(()=>{const G=window;
const st=document.createElement('style');st.id='vtr';st.textContent='#reh96,#dlg,.tst5,#banner,#msgs,#lootlog,#ntf10,.ntf{visibility:hidden!important}body.vtr>*:not([data-vcv]),body.vtr [data-vgz],body.vtr [data-vgz] *{visibility:hidden!important}';document.head.appendChild(st);
G.gz=0;G.gizle9=v=>{G.gz=!v;const cv=renderer.domElement;let e=cv;while(e.parentElement&&e.parentElement!==document.body)e=e.parentElement;const L=[...document.body.children].filter(q=>q!==e&&!/^(SCRIPT|STYLE|LINK)$/.test(q.tagName));if(e!==cv)L.push(...[...e.children].filter(q=>!q.contains(cv)));for(const q of L)v?q.style.removeProperty('opacity'):q.style.setProperty('opacity','0','important');return 1;};
/* oyunun kendi fotoğraf kamerası (727), oyunu durdurmadan */
G.KM=null;G.kam=(yaw,pit,d,dx,y,dz)=>{G.KM=yaw==null?null:{yaw,pit,d,dx:dx||0,y:y==null?1:y,dz:dz||0,ox:P.x,oz:P.z,sabit:0};FOTO727.S.on=G.KM?1:0;G.kamT(0);return 1;};
G.kamT=()=>{if(!G.KM)return;const S=FOTO727.S,k=G.KM;S.yaw=k.yaw;S.pit=k.pit;S.d=k.d;S.y=k.y;const X=k.sabit?k.ox:P.x,Zz=k.sabit?k.oz:P.z;S.x=X+k.dx;S.z=Zz+k.dz;};
G.kamZ=()=>{if(!G.KM)return;kamT();const S=FOTO727.S,c=Math.cos(S.pit);camera.position.set(S.x+Math.sin(S.yaw)*c*S.d,Math.max(.35,S.y+Math.sin(S.pit)*S.d),S.z+Math.cos(S.yaw)*c*S.d);camera.lookAt(S.x,S.y,S.z);};
G.yerSil=()=>{for(const o of Z.ground.slice()){o.g&&o.g.parent&&o.g.parent.remove(o.g);o.el&&o.el.remove&&o.el.remove();}Z.ground.length=0;};
G.ada=(n,f)=>{const r=adim(n,i=>{temiz();P.ifr=1e6;P.ail={ign:0,ignD:0,shock:0,chill:0,frozen:0};P.hp=ST.maxHp;f&&f(i);kamT();});temiz();if(G.gz)gizle9(0);return r;};
G.giy=(rar,il)=>{for(const s of ['armor','helm','gloves','boots','belt','weapon']){let g=null;for(let i=0;i<60&&!g;i++){const q=makeGear(il||60,rar,s);if(q&&q.slot===s&&(s!=='weapon'||!q.cls||q.cls===P.cls))g=q;}if(g){g.unid=false;P.eq[s]=g;}}calcStats();P.hp=ST.maxHp;try{setAppearance&&setAppearance(P);}catch(e){}return Object.keys(P.eq).map(k=>P.eq[k]&&P.eq[k].name);};
G.dur0=a=>{P.face=a||0;if(P.rig&&P.rig.yaw)P.rig.yaw.rotation.y=a||0;INP.lockE=null;INP.mv.x=INP.mv.z=0;};
G.kamB=(e,yaw,pit,d,y)=>{const w=e.rig&&e.rig.root?e.rig.root.position:e;kam(yaw,pit,d,w.x-P.x,y,w.z-P.z);KM.sabit=1;return 1;};
G.genisyer=()=>{let q=null,en=-1;for(let y=4;y<Z.H-4;y++)for(let x=7;x<Z.W-7;x++){let n=0;for(let i=-6;i<=6;i++)for(let j=-5;j<=5;j++)if(cellAt(Z,x+i,y+j)===0&&!blocked(x+i+.5,y+j+.5,.45))n+=Math.abs(i)<5?2:1;if(n>en){en=n;q=[x+.5,y+.5];}}P.x=q[0];P.z=q[1];return [q,en];};
G.suru=(n,r0,o)=>{const M=[...new Set(ACTS[Z.act].mobs)];const L=[];for(let i=0;i<n;i++){const a=i*2.399+.3,r=(r0||2.4)+Math.sqrt(i)*.8;const e=dogur(M[i%M.length],Math.sin(a)*r,Math.cos(a)*r,Object.assign({ag:1,can:2},o||{}));if(e)L.push(e);}return L;};
G.si=0;G.dovus=(dz,vh)=>{P.hp=ST.maxHp;P.mp=ST.maxMp;const e=Z.enemies.filter(e=>!e.dead&&!e.hidden).sort((a,b)=>Math.hypot(a.x-P.x,a.z-P.z)-Math.hypot(b.x-P.x,b.z-P.z))[0];if(!e){INP.mv.x=INP.mv.z=0;return;}const d=Math.hypot(e.x-P.x,e.z-P.z);INP.lockE=e;P.face=Math.atan2(e.x-P.x,e.z-P.z);const M=vh||1.7;if(d>M&&P.busy<=0)moveEnt(P,(e.x-P.x)/d*.14,(e.z-P.z)/d*.14,.3);else if(P.busy<=0&&!P.whirl&&!P.pend){const s=dz||[0,0,1,0,2,0,3,0,4];useSkill(s[G.si++%s.length]);}};
return 1})()"""

W="!(document.querySelector('#kmWellLoad297')?.getClientRects().length)"
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--autoplay-policy=no-user-gesture-required'],executable_path=os.getenv('KM_CHROME') or None)
    c=b.new_context(viewport={'width':E[0],'height':E[1]} if E[3] else {'width':960,'height':540},device_scale_factor=E[2],is_mobile=bool(E[3]),has_touch=bool(E[3]),service_workers='block')
    eks=set()
    def yol(r):
        u=r.request.url
        if '127.0.0.1' not in u: return r.abort()
        if u.split('?')[0].endswith('/index.html'): return r.fulfill(body=HTML,content_type='text/html; charset=utf-8')
        r.continue_()
    c.route('**/*',yol);pg=c.new_page();js=[];pg.on('pageerror',lambda e:js.append('HATA '+str(e)[:400]))
    pg.on('console',lambda m:js.append(('HATA GL ' if 'WebGLProgram' in m.text else m.type+': ')+' ¦ '.join(x for x in m.text.split('\n') if 'WebGLProgram' not in m.text or 'ERROR' in x or x.startswith('>'))[:700]) if m.type=='error' and 'net::' not in m.text and '404' not in m.text else (None))
    pg.on('response',lambda r:eks.add(r.url.split('/',3)[-1][:120]) if r.status==404 else None)
    pg.add_init_script(INIT);pg.goto(f"http://127.0.0.1:{srv.server_port}/index.html?lang={S.get('dil','tr')}{S.get('url','')}",wait_until='domcontentloaded',timeout=120000)
    ev=lambda s:pg.evaluate('s=>window.__ev(s)',s);fn=lambda s:ev('(()=>{'+s+'})()')
    pg.wait_for_function("()=>typeof document.querySelector('#bNew')?.onclick==='function'",timeout=120000)
    n=0
    def tuval(js2='1'):
        u=ev("(()=>{"+js2+";kamZ();render();return renderer.domElement.toDataURL('image/jpeg',.95)})()")
        return base64.b64decode(u.split(',',1)[1])
    def boy(w,h):
        if E[3]: return
        pg.set_viewport_size({'width':w,'height':h});ev('try{resize()}catch(e){}1')
        for _ in range(40):
            if ev('renderer.domElement.clientWidth')==w and ev('renderer.domElement.width')>=w*.99: break
            pg.wait_for_timeout(250);ev('try{resize();renderer.setPixelRatio(1);renderer.setSize(innerWidth,innerHeight);composer&&composer.setPixelRatio&&composer.setPixelRatio(1);composer&&composer.setSize(innerWidth,innerHeight)}catch(e){}1')
        else: print('BOY',w,h,ev('[renderer.domElement.width,renderer.domElement.clientWidth]'),flush=True)
    def sanal():
        boy(E[0],E[1]);pg.wait_for_timeout(600)
        ev('window.__dur=1,1');pg.wait_for_timeout(400);ev(KUR);ev(LIB);ev('__vt=Math.max(performance.now0(),last||0)+50;last=__vt;try{HS=0;SLOW=0}catch(e){}1')
    def canli(): ev('window.gz=0;window.__dur=0;window.__vt=null;requestAnimationFrame(loop);1');boy(960,540)
    def bekleKat(s):
        pg.wait_for_function("()=>__ev(%s)&&%s"%(json.dumps(s),W),timeout=150000);pg.wait_for_timeout(S.get('dur',2500))
    for a in S['adimlar']:
        t=time.time();i=a[0]
        try:
            if i=='basla':
                CL=S.get('sinif','sovalye');ev(f"SHIP176.pass=1;intro27Start=d=>{{d&&d();return true}};auInit();startGame(newPlayer('{CL}','{S.get("ad","Kor")}',0),true);1");bekleKat("!!P?.rig&&MODE==='play'")
                ev(f"FGOV.grace=Infinity;ON.add('die',()=>true,9999,'qa');P.lvl={S.get('sv',12)};calcStats();P.atl7={{}};for(let i=0;i<20;i++)P.atl7[i]='katedral';1");ev(KUR);ev(LIB)
            elif i=='kat': ev(f"enterFloor({a[1]},{a[2] if len(a)>2 else 7});1");bekleKat(f"Z?.kind==='dungeon'&&Z.floor==={a[1]}")
            elif i=='olay': ev(f"ARA940.S.zorla='{a[1]}';enterFloor({a[2]},{a[3] if len(a)>3 else 4242});1");bekleKat(f"Z?.ara940==='{a[1]}'")
            elif i=='kasaba': ev("goTown();1");bekleKat("Z?.kind==='town'")
            elif i=='ev': r=fn(a[1]);r is not None and r!=1 and print('EV',json.dumps(r,ensure_ascii=False)[:1500],flush=True)
            elif i=='olc': print("OLC",a[1],json.dumps(fn(a[2]),ensure_ascii=False)[:9000],flush=True)
            elif i=='bak':
                r=fn(a[2]);print('✔' if r else '✘',a[1],r if r is not True else '',flush=True)
                if not r: hata.append(a[1])
            elif i=='sayfa': r=pg.evaluate(a[1]);print('SAYFA',json.dumps(r,ensure_ascii=False)[:1500],flush=True)
            elif i=='adim': ev(f"adim({a[1]},i=>{{{a[2] if len(a)>2 else 'temiz()'}}});1")
            elif i=='yeniden': pg.goto(f"http://127.0.0.1:{srv.server_port}/index.html?lang={S.get('dil','tr')}{a[1]}",wait_until='domcontentloaded',timeout=120000);pg.wait_for_function("()=>typeof document.querySelector('#bNew')?.onclick==='function'",timeout=120000)
            elif i=='boy': boy(*(a[1:] or E[:2]))
            elif i=='bekle': pg.wait_for_timeout(a[1])
            elif i=='sanal': sanal()
            elif i=='canli': canli()
            elif i=='tikla': pg.locator(a[1]).first.click(timeout=8000,force=True)
            elif i=='dokun': pg.mouse.click(a[1],a[2])
            elif i=='tus': pg.keyboard.press(a[1])
            elif i=='yaz': pg.keyboard.type(a[1])
            elif i=='klip':
                ad,nn,kk,js2=a[1],a[2],a[3],a[4];gen=a[5] if len(a)>5 else 960;kd=f'{OUT}/kl_{ad}';shutil.rmtree(kd,ignore_errors=True);os.makedirs(kd)
                for q in range(nn//kk):
                    kod=f"ada({kk},i=>{{{js2}}})"
                    if ev('window.gz'): veri=tuval(kod)
                    else: ev(kod+";render();1");veri=pg.screenshot(type='jpeg',quality=94,timeout=120000)
                    open(f'{kd}/{q:04d}.jpg','wb').write(veri)
                f=f'{OUT}/{AD}_{ad}.mp4';subprocess.run(['ffmpeg','-y','-loglevel','error','-framerate',f'{1000/33/kk:.4f}','-i',kd+'/%04d.jpg','-vf',f'scale={gen}:-2:flags=lanczos','-c:v','libx264','-crf','14','-preset','slow','-pix_fmt','yuv420p',f],check=True)
                v=base64.b64encode(open(f,'rb').read()).decode();print('clip',ad,len(v)//1365,'KB',flush=True)
                for k in range(0,len(v),6000): print(f'@@{AD}_{ad}.mp4@@{v[k:k+6000]}',flush=True)
            elif i=='kare':
                tz=ev('window.gz?1:0')
                if ev('window.__dur') and not tz: ev('render();1')
                im=Image.open(io.BytesIO(tuval() if tz else pg.screenshot(type='png',timeout=120000))).convert('RGB');g=a[2] if len(a)>2 else S.get('en',1100)
                if im.width>g: im=im.resize((g,int(im.height*g/im.width)),Image.LANCZOS)
                n+=1;f=f'{OUT}/{AD}_{n:02d}_{a[1]}.jpg';im.save(f,quality=S.get('kal',74));v=base64.b64encode(open(f,'rb').read()).decode()
                for k in range(0,len(v),6000): print(f'@@{AD}_{n:02d}_{a[1]}@@{v[k:k+6000]}',flush=True)
        except Exception as e:
            print('✘ ADIM',a[:2],str(e)[:500],flush=True);hata.append(str(a[:2]))
            try: pg.screenshot(path=f'{OUT}/{AD}_hata.jpg',type='jpeg',quality=50);v=base64.b64encode(open(f'{OUT}/{AD}_hata.jpg','rb').read()).decode();[print(f'@@{AD}_hata@@{v[k:k+6000]}',flush=True) for k in range(0,len(v),6000)]
            except Exception: pass
            if i in('basla','kat','kasaba','olay','sanal'): break
        print('·',i,str(a[1])[:40] if len(a)>1 else '',f'{time.time()-t:.1f}s',flush=True)
    for x in dict.fromkeys(js): print('JS',x,flush=True)
    if eks: print('404',sorted(eks)[:20],flush=True)
    if any(x.startswith('HATA') for x in js): hata.append('js')
    b.close()
print('gece800',AD,'SORUN '+', '.join(hata) if hata else 'temiz');sys.exit(1 if hata else 0)
