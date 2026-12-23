#!/usr/bin/env python3
"""800 · Gece paketi: gerçek oyunda sahne turu. Kullanım: sabah830_web.py oyun.html çıktı --sahne=AD [--sinif=] [--kat=] [--eski] [--log]
Sahne: baslik, sehir, kat, savas, patron, olum, panel, hiz. Telefon kimliğiyle açılır (oyunun gerçek mobil çizim yolu). Saat sanaldır (33 ms)."""
import base64,functools,http.server,io,json,os,sys,threading
from playwright.sync_api import sync_playwright
from PIL import Image,ImageDraw
KOK=os.path.abspath(os.path.join(os.path.dirname(__file__),'../..'));HTML=open(sys.argv[1],'rb').read();OUT=sys.argv[2];os.makedirs(OUT,exist_ok=True)
A=lambda k,v='':next((a.split('=',1)[1] for a in sys.argv if a.startswith('--'+k+'=')),v)
CLS,SAHNE,Q=A('sinif','sovalye'),A('sahne','kat'),A('q','auto');ESKI,LOG='--eski' in sys.argv,'--log' in sys.argv;DSF=float(A('dsf','1.5'));hata=[]
PRM=A('prm','')
UA='Mozilla/5.0 (Linux; Android 15; SM-A166B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Mobile Safari/537.36'
if SAHNE=='ab':# aynı makinede sırayla yeni/eski: koşucu farkı ölçümü bozmasın
    import subprocess
    kal=[x for x in sys.argv[3:] if not x.startswith('--sahne=') and x!='--log']
    for tur in range(2):
        for ek in ([],['--eski']): r=subprocess.run([sys.executable,'-u',sys.argv[0],sys.argv[1],OUT,'--sahne=hiz',*kal,*ek],capture_output=True,text=True);print('\n'.join(l for l in r.stdout.splitlines() if l.startswith(('HIZ','✘'))) or r.stdout[-600:]+r.stderr[-600:],flush=True)
    print('sabah830: temiz');sys.exit(0)
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
def ok(ad,v,ek=''):
    print('✔' if v else '✘',ad,ek,flush=True)
    if not v: hata.append(ad)
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=KOK));srv.handle_error=lambda *a:None;threading.Thread(target=srv.serve_forever,daemon=True).start()
INIT="""{let s=77;window.__tohum=v=>{s=v};Math.random=()=>{s=Math.imul(s,48271)>>>0;s^=s>>>15;return(s>>>0)/4294967296};}
localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km_exp77','3');if(!localStorage.getItem('km2set'))localStorage.setItem('km2set',JSON.stringify({q:'%Q%',sound:false,k21cin:false,lang:'tr'}));
{const n=performance.now.bind(performance);window.__vt=null;performance.now0=n;performance.now=()=>window.__vt==null?n():window.__vt;const r=window.requestAnimationFrame.bind(window);window.__dur=0;window.__cb=[];window.requestAnimationFrame=c=>window.__dur?(window.__cb.push(c),0):r(c);}""".replace('%Q%',Q)
KUR="""(()=>{const G=window;
G.adim=(n,f,ciz)=>{const R0=render;if(!ciz)render=()=>{};try{for(let i=0;i<n;i++){f&&f(i);__vt+=33;__cb.length=0;loop(__vt);}}finally{render=R0;}__cb.length=0;return 1;};
G.temiz=()=>{document.querySelectorAll('#kmnew,#s1intro,#dly5,.modal,#w4intro,#atl7,.xdoor,#boonO').forEach(x=>x.remove());renderer.domElement.dataset.sb=1;if(!document.querySelector('#sbqa'))document.head.insertAdjacentHTML('beforeend','<style id=sbqa>#can770,#kat750,#vur770{display:none!important}'+(window.__hudsuz?'body *{visibility:hidden!important}canvas[data-sb]{visibility:visible!important}':'')+'</style>');try{modalClose()}catch(e){}BOON_OPEN=false;MODE='play';};
G.tam=()=>{P.dead=false;P.hp=ST.maxHp;P.mp=ST.maxMp;P.ail={ign:0,ignD:0,shock:0,chill:0,frozen:0};P.cds={};P.busy=0;P.act=null;P.pend=null;P.roll=0;P.whirl=null;P.leap=null;P.dashS=null;P.orbits=[];P.buff={};P.shield=0;};
G.bos=()=>{for(const e of Z.enemies){e.dead=9;if(e.rig){e.rig.root.visible=false;e.rig.root.parent&&e.rig.root.parent.remove(e.rig.root);}}Z.enemies.length=0;PROJ.length&&PROJ.slice().forEach(p=>scene.remove(p.m));PROJ.length=0;};
G.dogur=(t,dx,dz,o)=>{o=o||{};const e=spawnEnemy(Z,t,P.x+dx,P.z+dz,o.rar||0,{aggro:!!o.ag});if(!e)return null;e.rise=e.rise35=0;e.rise10=null;e.rig.root.position.y=0;e.max*=o.can||1;e.hp=e.max;if(o.don){e.spd=0;e.cd=99;e.kdon=1;}return e;};
G.tut=()=>{for(const e of Z.enemies)if(e.kdon){e.cd=99;e.act=null;}};
G.genis=()=>{let q=null,en=-1;for(let y=4;y<Z.H-4;y++)for(let x=7;x<Z.W-7;x++){let n=0;for(let i=-6;i<=6;i++)for(let j=-4;j<=4;j++)if(cellAt(Z,x+i,y+j)===0&&!blocked(x+i+.5,y+j+.5,.45))n+=Math.abs(i)<5?2:1;if(n>en){en=n;q=[x+.5,y+.5];}}window.orta=q;return q;};
G.git=(x,z)=>{P.x=x;P.z=z;P.tx=x;P.tz=z;};
return 1})()"""
W="!(document.querySelector('#kmWellLoad297')?.getClientRects().length)"
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--autoplay-policy=no-user-gesture-required'],executable_path=os.getenv('KM_CHROME') or None)
    c=b.new_context(viewport={'width':1280,'height':720},device_scale_factor=1,service_workers='block') if '--masa' in sys.argv else b.new_context(viewport={'width':915,'height':412},user_agent=UA,device_scale_factor=DSF,is_mobile=True,has_touch=True,service_workers='block')
    c.route('**/*',lambda r:r.abort() if '127.0.0.1' not in r.request.url else (r.fulfill(body=HTML,content_type='text/html; charset=utf-8') if r.request.url.split('?')[0].endswith('/index.html') else r.continue_()))
    pg=c.new_page();js=[];pg.on('pageerror',lambda e:js.append(str(e)[:400]));pg.on('console',lambda m:js.append(m.type+': '+m.text[:600]) if (m.type=='error' and 'net::' not in m.text and '404' not in m.text) or (m.type=='warning' and any(k in m.text for k in ('83','84','WebGLProgram','shader','ON '))) else None)
    pg.add_init_script(INIT);pg.goto(f"http://127.0.0.1:{srv.server_port}/index.html?lang=tr{'&s830=0' if ESKI else ''}{'&'+PRM if PRM else ''}",wait_until='domcontentloaded',timeout=120000);ev=lambda s:pg.evaluate('s=>window.__ev(s)',s)
    fn=lambda s:ev('(()=>{'+s+'})()')
    AD=f"{'eski' if ESKI else 'yeni'}_{SAHNE}_{CLS}";no=[0]
    def yolla(ad,im,kal=72):
        f=f'{OUT}/{AD}_{ad}.jpg';im.save(f,quality=kal)
        if LOG:
            v=base64.b64encode(open(f,'rb').read()).decode()
            for i in range(0,len(v),6000): print(f'@@{AD}_{ad}@@{v[i:i+6000]}',flush=True)
    def ham(): return Image.open(io.BytesIO(pg.screenshot(type='jpeg',quality=90,timeout=90000))).convert('RGB')
    def kare(ciz=True):
        if ciz: ev('render();1')
        return ham()
    def tek(ad,gen=1280,kal=74):
        k=kare();yolla(ad,k.resize((gen,int(k.height*gen/k.width)),Image.LANCZOS),kal)
    def levha(ad,L,sut=3,gen=640,kal=66):
        if not L: return
        w,h=L[0][1].size;y=int(h*gen/w);sat=(len(L)+sut-1)//sut;S=Image.new('RGB',(sut*gen,sat*y));d=ImageDraw.Draw(S)
        for i,(t,k) in enumerate(L):
            x0,y0=(i%sut)*gen,(i//sut)*y;S.paste(k.resize((gen,y),Image.LANCZOS),(x0,y0));d.rectangle((x0,y0,x0+7*len(t)+8,y0+13),fill=(0,0,0));d.text((x0+4,y0+1),t,fill=(255,255,255))
        yolla(ad,S,kal)
    pg.wait_for_function("()=>typeof document.querySelector('#bNew')?.onclick==='function'",timeout=120000)
    if SAHNE=='baslik':
        pg.wait_for_timeout(5000);k=ham();yolla('1',k.resize((1280,int(k.height*1280/k.width))));pg.wait_for_timeout(3000)
    ev(f"SHIP176.pass=1;intro27Start=d=>{{d&&d();return true}};auInit();startGame(newPlayer('{CLS}','Emre',0),true);1")
    pg.wait_for_function("()=>__ev(\"!!P?.rig&&MODE==='play'\")&&"+W,timeout=120000)
    LV=int(A('sv','30'))
    ev('window.__hudsuz=%d,1'%('--hudsuz' in sys.argv))
    ev(f"FGOV.grace=Infinity;ON.add('die',()=>window.__olum?undefined:true,9999,'qa');P.lvl={LV};P.maxFloor=60;calcStats();P.atl7={{}};for(let i=0;i<20;i++)P.atl7[i]='katedral';1")
    def dondur():
        ev('window.__dur=1,1');pg.wait_for_timeout(500);ev(KUR);ev('__vt=performance.now();temiz();tam();1')
    def coz(): ev('window.__dur=0;__vt=null;temiz();requestAnimationFrame(loop);1')
    def kat_git(kat,tohum=7):
        ev(f"enterFloor({kat},{tohum});1")
        pg.wait_for_function(f"()=>__ev(\"Z?.kind==='dungeon'&&Z.floor==={kat}\")&&"+W,timeout=120000);pg.wait_for_timeout(int(A('bekle','2500')));dondur()
    LOAD={'cadi':['c_kivilcim','c_atestopu','c_buzhalka','c_zincir','c_kar'],'sovalye':['s_yarma','s_ezici','s_alev','s_kasirga','s_deprem']}[CLS]
    katlar=[int(x) for x in A('kat','3').split(',')]
    exec(compile(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'sabah830_sahne.py')).read(),'sabah830_sahne.py','exec'))
    ok('JS hatası yok',not js,str(js[:5]));b.close()
print('sabah830:','SORUN '+', '.join(hata) if hata else 'temiz');sys.exit(1 if hata else 0)
