#!/usr/bin/env python3
"""800 · Gece turu gözü. Oyunu gerçek tarayıcıda (yazılım çizici) adım adım sürer, kareleri günlüğe base64 yazar.
Kullanım: gece800_web.py senaryo.json AD [çıktı]. Senaryo: {AD:{ekran,url,sinif,sv,adimlar:[[iş,...]]}}
İşler: basla · kasaba · kat n tohum · ev js · adim n · kare ad · bekle ms · canli · sanal · olc ad (js sonucu yazar) · bak ad js (doğru değilse hata) · boyut en boy · ust ad"""
import base64,functools,http.server,io,json,os,sys,threading,time
from playwright.sync_api import sync_playwright
from PIL import Image
KOK=os.path.abspath(os.path.join(os.path.dirname(__file__),'../..'));S=json.load(open(sys.argv[1]))[sys.argv[2]];AD=sys.argv[2];OUT=sys.argv[3] if len(sys.argv)>3 else 'qa_out';os.makedirs(OUT,exist_ok=True)
HTML=open(os.path.join(KOK,S.get('html','index.html')),'rb').read();hata=[]
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=KOK));srv.handle_error=lambda *a:None;threading.Thread(target=srv.serve_forever,daemon=True).start()
E={'tel':(915,422,1.6,1),'kucuk':(667,375,1.6,1),'ipad':(1180,820,1,1),'masa':(1440,810,1,0)}[S.get('ekran','tel')]
UA=['Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Mobile Safari/537.36','Mozilla/5.0 (iPad; CPU OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1']  # 'ua':1 gerçek telefon/iPad kimliği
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
UST=r"""()=>{const W=innerWidth,H=innerHeight,vis=e=>{for(let p=e;p&&p!==document.documentElement;p=p.parentElement){const q=getComputedStyle(p);if(q.display==='none'||q.visibility==='hidden'||+q.opacity<.06)return false}return true};
const A=[...document.querySelectorAll('body *')].filter(e=>{if(/CANVAS|SCRIPT|STYLE/.test(e.tagName))return false;const s=getComputedStyle(e),P=e.parentElement;if(s.position!=='fixed'&&!(s.position==='absolute'&&P&&(P===document.body||['hud','slots','labels','ui'].includes(P.id))))return false;
 if(s.pointerEvents==='none'&&!e.textContent.trim())return false;const r=e.getBoundingClientRect();return r.width>5&&r.height>5&&r.width*r.height<W*H*.45&&r.right>0&&r.bottom>0&&r.left<W&&r.top<H&&vis(e)});
const T=A.filter(e=>!A.some(o=>o!==e&&o.contains(e))),B=T.map(e=>{const r=e.getBoundingClientRect();return{n:e.id||'.'+[...e.classList].slice(0,3).join('.'),k:[r.left,r.top,r.right,r.bottom].map(Math.round),x:e.textContent.replace(/\s+/g,' ').trim().slice(0,48),o:+(+getComputedStyle(e).opacity).toFixed(2),f:parseFloat(getComputedStyle(e).fontSize)}}),C=[];
for(let i=0;i<B.length;i++)for(let j=i+1;j<B.length;j++){const a=B[i].k,b=B[j].k,x=Math.min(a[2],b[2])-Math.max(a[0],b[0]),y=Math.min(a[3],b[3])-Math.max(a[1],b[1]);if(x>3&&y>3)C.push(B[i].n+'×'+B[j].n+' '+x+'x'+y)}
return{W,H,n:B.length,cak:C,B:B.map(b=>b.n+' '+b.k.join(',')+' o'+b.o+' f'+b.f+(b.x?' «'+b.x+'»':''))}}"""
W="!(document.querySelector('#kmWellLoad297')?.getClientRects().length)"
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--autoplay-policy=no-user-gesture-required'],executable_path=os.getenv('KM_CHROME') or None)
    c=b.new_context(viewport={'width':E[0],'height':E[1]},device_scale_factor=E[2],is_mobile=bool(E[3]),has_touch=bool(E[3]),service_workers='block',**({} if not E[3] or not S.get('ua') else {'user_agent':UA[S.get('ekran')=='ipad']}))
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
    def sanal():
        ev('window.__dur=1,1');pg.wait_for_timeout(500);ev(KUR);ev('__vt=performance.now0();1')
    def canli(): ev('window.__dur=0;window.__vt=null;requestAnimationFrame(loop);1')
    def bekleKat(s):
        pg.wait_for_function("()=>__ev(%s)&&%s"%(json.dumps(s),W),timeout=150000);pg.wait_for_timeout(S.get('dur',2500))
    for a in S['adimlar']:
        t=time.time();i=a[0]
        try:
            if i=='basla':
                CL=S.get('sinif','sovalye');ev(f"SHIP176.pass=1;intro27Start=d=>{{d&&d();return true}};auInit();startGame(newPlayer('{CL}','QA',0),true);1");bekleKat("!!P?.rig&&MODE==='play'")
                ev(f"FGOV.grace=Infinity;ON.add('die',()=>true,9999,'qa');P.lvl={S.get('sv',12)};calcStats();P.atl7={{}};for(let i=0;i<20;i++)P.atl7[i]='katedral';1")
            elif i=='kat': ev(f"enterFloor({a[1]},{a[2] if len(a)>2 else 7});1");bekleKat(f"Z?.kind==='dungeon'&&Z.floor==={a[1]}")
            elif i=='kasaba': ev("goTown();1");bekleKat("Z?.kind==='town'")
            elif i=='ev': r=fn(a[1]);r is not None and r!=1 and print('EV',json.dumps(r,ensure_ascii=False)[:1500],flush=True)
            elif i=='olc': print("OLC",a[1],json.dumps(fn(a[2]),ensure_ascii=False)[:9000],flush=True)
            elif i=='bak':
                r=fn(a[2]);print('✔' if r else '✘',a[1],r if r is not True else '',flush=True)
                if not r: hata.append(a[1])
            elif i=='sayfa': r=pg.evaluate(a[1]);print('SAYFA',json.dumps(r,ensure_ascii=False)[:1500],flush=True)
            elif i=='adim': ev(f"adim({a[1]},()=>{{{a[2] if len(a)>2 else 'temiz()'}}});1")
            elif i=='yeniden': pg.goto(f"http://127.0.0.1:{srv.server_port}/index.html?lang={S.get('dil','tr')}{a[1]}",wait_until='domcontentloaded',timeout=120000);pg.wait_for_function("()=>typeof document.querySelector('#bNew')?.onclick==='function'",timeout=120000)
            elif i=='bekle': pg.wait_for_timeout(a[1])
            elif i=='sanal': sanal()
            elif i=='canli': canli()
            elif i=='boyut':  # telefonu döndür: [boyut,en,boy]
                try: pg.set_viewport_size({'width':a[1],'height':a[2]})
                except Exception: c.new_cdp_session(pg).send('Emulation.setDeviceMetricsOverride',{'width':a[1],'height':a[2],'deviceScaleFactor':E[2],'mobile':bool(E[3]),'screenOrientation':{'type':'landscapePrimary' if a[1]>a[2] else 'portraitPrimary','angle':90 if a[1]>a[2] else 0}})
                pg.wait_for_timeout(1500)
            elif i=='ust': print('UST',a[1],json.dumps(pg.evaluate(UST),ensure_ascii=False)[:7000],flush=True)  # görünen HUD kutuları ve çakışanlar
            elif i=='tikla': pg.locator(a[1]).first.click(timeout=8000,force=True)
            elif i=='dokun': pg.mouse.click(a[1],a[2])
            elif i=='tus': pg.keyboard.press(a[1])
            elif i=='yaz': pg.keyboard.type(a[1])
            elif i=='kare':
                if ev('window.__dur'): ev('render();1')
                im=Image.open(io.BytesIO(pg.screenshot(type='png',timeout=120000))).convert('RGB');g=a[2] if len(a)>2 else 1100
                if im.width>g: im=im.resize((g,int(im.height*g/im.width)),Image.LANCZOS)
                n+=1;f=f'{OUT}/{AD}_{n:02d}_{a[1]}.jpg';im.save(f,quality=S.get('kal',74));v=base64.b64encode(open(f,'rb').read()).decode()
                for k in range(0,len(v),6000): print(f'@@{AD}_{n:02d}_{a[1]}@@{v[k:k+6000]}',flush=True)
        except Exception as e:
            print('✘ ADIM',a[:2],str(e)[:500],flush=True);hata.append(str(a[:2]))
            try: pg.screenshot(path=f'{OUT}/{AD}_hata.jpg',type='jpeg',quality=50);v=base64.b64encode(open(f'{OUT}/{AD}_hata.jpg','rb').read()).decode();[print(f'@@{AD}_hata@@{v[k:k+6000]}',flush=True) for k in range(0,len(v),6000)]
            except Exception: pass
            if i in('basla','kat','kasaba'): break
        print('·',i,str(a[1])[:40] if len(a)>1 else '',f'{time.time()-t:.1f}s',flush=True)
    for x in dict.fromkeys(js): print('JS',x,flush=True)
    if eks: print('404',sorted(eks)[:20],flush=True)
    if any(x.startswith('HATA') for x in js): hata.append('js')
    b.close()
print('gece800',AD,'SORUN '+', '.join(hata) if hata else 'temiz');sys.exit(1 if hata else 0)
