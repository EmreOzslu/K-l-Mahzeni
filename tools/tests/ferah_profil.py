#!/usr/bin/env python3
"""Ferah · kare ve yükleme çözümleyicisi. Kullanım: ferah_profil.py KAT[,KAT] (0 = kale). Tarayıcı yazılım çizicidir: süreler yalnız aynı makinede göreli.
Her kat: giriş süresi ve en pahalı dosyalar · boş ve kalabalık karede betik süresi · çizim sayısı · nesne grubu gizlenince çizim süresi · geometri/doku sayısı."""
import base64,functools,http.server,io,json,os,sys,threading,time
from playwright.sync_api import sync_playwright
from PIL import Image
KOK=os.path.abspath(os.path.join(os.path.dirname(__file__),'../..'));AD=sys.argv[1];S={'ekran':'tel','url':os.getenv('KM_EK','')};OUT='qa_out';os.makedirs(OUT,exist_ok=True)
HTML=open(os.path.join(KOK,os.getenv('KM_HTML','index.html')),'rb').read();hata=[]
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=KOK));srv.handle_error=lambda *a:None;threading.Thread(target=srv.serve_forever,daemon=True).start()
E={'tel':(915,422,1.6,1),'kucuk':(667,375,1.6,1),'ipad':(1180,820,1,1),'masa':(1440,810,1,0)}[S.get('ekran','tel')]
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
W="!(document.querySelector('#kmWellLoad297')?.getClientRects().length)"
if os.getenv('KM_DOKU'):
    # ekran kartında duran her doku: kim, hangi satırda, kaçıncı bölgede yarattı (satır numarası kaymasın diye tek satır)
    _t=HTML.decode('utf8');sys.path.insert(0,os.path.join(KOK,'tools'));import srcmap as _s
    _b=_t.rfind('<script',0,_t.index(open(_s.js_modules(KOK)[0],encoding='utf8').read()[:400]))
    _k="<script>(()=>{const T=THREE,M=window.__canli=new Map();window.__yas=0;const yer=()=>(new Error().stack||'').split('\\n').slice(3,9).map(x=>{const m=/index\\.html[^:]*:(\\d+):(\\d+)/.exec(x);return m?+m[1]:0}).filter(x=>x).slice(0,4).join(',');const A=T.EventDispatcher.prototype,P=T.Texture.prototype;P.addEventListener=function(t){if(t==='dispose'&&!M.has(this))M.set(this,window.__yas);return A.addEventListener.apply(this,arguments)};P.removeEventListener=function(t){if(t==='dispose')M.delete(this);return A.removeEventListener.apply(this,arguments)};for(const a of ['Texture','CanvasTexture','DataTexture']){const C=T[a],p=new Proxy(C,{construct(t,b,n){const o=Reflect.construct(t,b,n===p?t:n);o.__yer=yer();return o}});T[a]=p}const c=P.clone;P.clone=function(){const o=c.apply(this,arguments);o.__yer=yer()+',';o.__kop=1;return o};const l=T.TextureLoader.prototype.load;T.TextureLoader.prototype.load=function(){const o=l.apply(this,arguments);o.__yer=yer();return o}})()</script>"
    HTML=(_t[:_b]+_k+_t[_b:]).encode('utf8')
with sync_playwright() as p:
    b=p.chromium.launch(headless=not os.getenv('KM_GL'),args=(['--use-gl=angle','--use-angle=gl'] if os.getenv('KM_GL') else ['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])+['--ignore-gpu-blocklist','--autoplay-policy=no-user-gesture-required'],executable_path=os.getenv('KM_CHROME') or None)
    c=b.new_context(viewport={'width':E[0],'height':E[1]},device_scale_factor=E[2],is_mobile=bool(E[3]),has_touch=bool(E[3]),service_workers='block')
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
    DUR="""(()=>{const g=renderer.getContext();return {bolge:Z&&Z.kind,kat:Z&&Z.floor,olu:P.dead,hp:P.hp,mod:MODE,sec:typeof BOON_OPEN!=='undefined'&&BOON_OPEN,panel:typeof PANEL!=='undefined'&&PANEL,acik:[...document.querySelectorAll('.modal,[role=dialog]')].filter(x=>x.getClientRects().length).map(x=>x.id+'.'+x.className+':'+x.innerText.slice(0,90)),kart:document.querySelector('#kmWellLoad297')?.innerText.slice(0,120),S:[AKICI754.S.on,AKICI754.S.pct,AKICI754.S.hata,AKICI754.S.asama],kayip:g.isContextLost()}})()"""
    def gl():
        print('GL',json.dumps(ev("(()=>{const g=renderer.getContext(),x=g.getExtension('WEBGL_debug_renderer_info');return [x&&g.getParameter(x.UNMASKED_RENDERER_WEBGL),!!g.getExtension('KHR_parallel_shader_compile')]})()")),flush=True)
    def sanal():
        ev('window.__dur=1,1');pg.wait_for_timeout(500);ev(KUR);ev('__vt=performance.now0();1')
    def canli(): ev('window.__dur=0;window.__vt=null;requestAnimationFrame(loop);1')
    def bekleKat(s):
        pg.wait_for_function("()=>__ev(%s)&&%s"%(json.dumps(s),W),timeout=150000);pg.wait_for_timeout(S.get('dur',2500))
    import collections
    sys.path.insert(0,os.path.join(KOK,'tools'));import srcmap
    H8=HTML.decode('utf8');ilk=open(srcmap.js_modules(KOK)[0],encoding='utf8').read();ofs=H8.index(ilk[:400]);sat=H8.count('\n',0,ofs);blk=H8.rfind('<script',0,ofs);HAR=[]
    for m in srcmap.js_modules(KOK):
        HAR.append((sat,os.path.basename(m)));sat+=open(m,encoding='utf8').read().count('\n')+1
    import bisect
    ks=[h[0] for h in HAR]
    def dosya(cf):
        if 'index.html' not in cf['url']: return cf['functionName'] or cf['url'][-20:] or '?'
        i=bisect.bisect_right(ks,cf['lineNumber'])-1
        return HAR[i][1][:-3] if i>=0 and cf['lineNumber']>=ks[0] else 'three/kok'
    cdp=c.new_cdp_session(pg);cdp.send('Profiler.enable');cdp.send('Profiler.setSamplingInterval',{'interval':500})
    def profil(is_,ad,bol=1,ust=26):
        cdp.send('Profiler.start');t=time.time();is_();sure=time.time()-t;pr=cdp.send('Profiler.stop')['profile']
        N={n['id']:n for n in pr['nodes']};self_=collections.Counter()
        for sid,dt in zip(pr['samples'],pr['timeDeltas']): self_[sid]+=dt/1000
        ana={ch:n['id'] for n in pr['nodes'] for ch in n.get('children',[])}
        F=collections.Counter();D=collections.Counter();DT=collections.Counter()
        for sid,ms in self_.items():
            cf=N[sid]['callFrame'];D[dosya(cf)]+=ms;gor=set();gd=set();x=sid
            while x is not None:
                k=N[x]['callFrame'];q=dosya(k);a=q+':'+(k['functionName'] or '~')+':'+str(k['lineNumber']-(ks[bisect.bisect_right(ks,k['lineNumber'])-1] if k['lineNumber']>=ks[0] else 0)+1)+'@'+str(k['columnNumber'])
                if a not in gor: gor.add(a);F[a]+=ms
                if q not in gd: gd.add(q);DT[q]+=ms
                x=ana.get(x)
        print(f'PROFIL {ad} toplam {sure*1000/bol:.2f} ms',flush=True)
        print(' öz   ',' · '.join(f'{k} {v/bol:.2f}' for k,v in D.most_common(ust) if v/bol>=.02),flush=True)
        print(' içeri',' · '.join(f'{k} {v/bol:.2f}' for k,v in DT.most_common(ust*2) if v/bol>=.02),flush=True)
        print(' işlev',' · '.join(f'{k} {v/bol:.2f}' for k,v in F.most_common(ust*3) if v/bol>=.03),flush=True)
        return sure*1000/bol
    CL='sovalye';ev(f"SHIP176.pass=1;intro27Start=d=>{{d&&d();return true}};auInit();startGame(newPlayer('{CL}','QA',0),true);1");bekleKat("!!P?.rig&&MODE==='play'")
    ev("FGOV.grace=Infinity;ON.add('die',()=>true,9999,'qa');P.lvl=12;calcStats();P.atl7={};for(let i=0;i<20;i++)P.atl7[i]='katedral';1")
    ev('renderer.debug.checkShaderErrors=false;1')#oyunda da kapalı; yalnız otomasyonda açıktı, ölçümü şişiriyordu
    GRUP="""window.__grup=()=>{const G={},ad=o=>{let x=o;while(x){if(x.name&&!/^(Scene|scene|mesh|Mesh|Object|RootNode|node)/.test(x.name))return x.name.slice(0,22);x=x.parent;}return (o.isInstancedMesh?'inst:':'')+(o.material?.type||'')+':'+(o.geometry?.type||'')+(o.material?.transparent?':saydam':'');};
     scene.traverseVisible(o=>{if((o.isMesh||o.isPoints||o.isSprite||o.isLine)&&o.layers.test(camera.layers))(G[ad(o)]=G[ad(o)]||[]).push(o);});return G;};
    window.__ren=n=>{const g=renderer.getContext(),b=new Uint8Array(4),t=[];for(let i=0;i<n;i++){const a=performance.now0();render();g.readPixels(0,0,1,1,g.RGBA,g.UNSIGNED_BYTE,b);t.push(performance.now0()-a);}t.sort((a,b)=>a-b);return t[n>>1];};1"""
    if os.getenv('KM_DOKU'):
        KT=[int(x) for x in AD.split(',')];N=int(os.getenv('KM_DOKU'))
        def gir2(k):
            try: pg.wait_for_function(f"()=>__ev(\"Z?.kind==='dungeon'&&Z.floor==={k}\")&&{W}",timeout=80000)
            except Exception as e: print('✘ GİRİLEMEDİ',k,json.dumps(ev(DUR),ensure_ascii=False)[:1500],flush=True)
        def yaz(ad,mn,mx):
            r=ev("""(()=>{const o={},t=[0,0];for(const [x,y] of __canli){if(y<%d||y>%d)continue;const im=x.image||{},w=im.width||0,h=im.height||0;const k=(x.__yer||'0')+'|'+(x.isDataTexture?'veri':x.isCanvasTexture?'tuval':'resim')+(x.__kop?' kopya':'')+' '+w+'x'+h+' t'+x.type+(x.userData&&x.userData.cache12?' önbellek':'')+(im.src?' '+String(im.src).split('/').pop().slice(0,30):'');o[k]=(o[k]||0)+1;t[0]++;t[1]+=w*h*4*(x.generateMipmaps?1.33:1);}return [t,Object.entries(o).sort((a,b)=>b[1]-a[1]).slice(0,40)]})()"""%(mn,mx))
            print('DOKU',ad,r[0][0],'adet',round(r[0][1]/1e6,1),'MB',flush=True)
            for k,n in r[1]:
                y,_,z=k.partition('|');L=[]
                for q in y.split(','):
                    if not q.strip() or q=='0': continue
                    q=int(q)-1;L.append(HAR[bisect.bisect_right(ks,q)-1][1][:-3]+':'+str(q-ks[bisect.bisect_right(ks,q)-1]+1) if q>=ks[0] else 'three')
                print('   ',n,z,' < '.join(L),flush=True)
        for i in range(N):
            k=KT[i%len(KT)];print('ÖNCE',json.dumps(ev(DUR),ensure_ascii=False)[:900],flush=True);ev(f'window.__yas={i+1};1');ev(f"enterFloor({k},{40+i%len(KT)});1");pg.wait_for_function(f"()=>__ev(\"Z?.kind==='dungeon'&&Z.floor==={k}\")&&{W}",timeout=70000) if i<0 else gir2(k);pg.wait_for_timeout(3500)
            print('ADIM',i+1,k,json.dumps(ev("[renderer.info.memory.geometries,renderer.info.memory.textures,__canli.size,renderer.info.programs.length,PF12.stats,AKICI754.S.toplam]")),flush=True)
        yaz(f'2 bölge önceden kalan',3,N-2);yaz('baştan',0,2);yaz('son bölge',N-1,N)
        for x in dict.fromkeys(js): print('JS',x,flush=True)
        b.close();sys.exit()
    if os.getenv('KM_KISA'):
        gl()
        for k in AD.split(','):
            k=int(k);ev('window.__lk=0;1');t=time.time();ev(f"enterFloor({k},7);1");pg.wait_for_function(f"()=>__ev(\"Z?.kind==='dungeon'&&Z.floor==={k}\")&&{W}",timeout=170000)
            print('YUKLEME',os.getenv('KM_HTML','sonra'),k,round(time.time()-t,1),'sn',json.dumps(ev("(()=>{const S=AKICI754.S;return [S.toplam,S.asama,S.prog||0,renderer.info.programs.length,S.hata||0]})()")),flush=True)
        if os.getenv('KM_SIRA'):
            pg.wait_for_timeout(1500);sanal();ev("adim(20,()=>{temiz();tam()});1");ev(GRUP)
            print('SIRA [eski sıra, yeni sıra] ms',json.dumps(ev("""(()=>{const F=Z.group.children.filter(o=>o.isInstancedMesh&&o.geometry.type==='BoxGeometry'&&o.geometry.parameters.height===.6),C=Z.group.children.filter(o=>o.isInstancedMesh&&o.userData.ch12);
              const ters=()=>{for(const o of C){const a=o.instanceMatrix.array,n=o.count,b=a.slice(0,n*16);for(let i=0;i<n;i++)a.set(b.subarray((n-1-i)*16,(n-i)*16),i*16);o.instanceMatrix.needsUpdate=true;}};
              const R=[];for(let i=0;i<4;i++){for(const o of F)o.renderOrder=0;ters();__ren(1);const a=__ren(5);for(const o of F)o.renderOrder=30;ters();__ren(1);R.push([Math.round(a),Math.round(__ren(5))]);}return [F.length,C.length,R]})()""")),flush=True)
        b.close();sys.exit()
    if os.getenv('KM_TANI'):
        k=int(AD.split(',')[0]);STK="const yer=()=>{const L=(new Error().stack||'').split('\\n').slice(3,7).map(x=>{const m=/:(\\d+):(\\d+)\\)?$/.exec(x);return m?+m[1]:0});return L.join(',')};"
        def cev(o):
            r={}
            for a,n in o.items():
                L=[]
                for q in a.split(','):
                    q=int(q)-1;i=bisect.bisect_right(ks,q)-1;L.append(HAR[i][1][:-3]+':'+str(q-ks[i]+1) if q>=ks[0] else '-')
                r[' < '.join(L)]=n
            return sorted(r.items(),key=lambda a:-(a[1] if not isinstance(a[1],list) else a[1][0]))[:30]
        pg.evaluate("()=>{"+STK+"window.__gid={};const g=CanvasRenderingContext2D.prototype.getImageData;CanvasRenderingContext2D.prototype.getImageData=function(x,y,w,h){const t=performance.now0(),r=g.apply(this,arguments),k=yer();const a=__gid[k]=__gid[k]||[0,0,''];a[0]+=performance.now0()-t;a[1]++;a[2]=w+'x'+h;return r;};window.__sh={};const L=WebGL2RenderingContext.prototype.linkProgram;window.__lk=0;WebGL2RenderingContext.prototype.linkProgram=function(p){window.__lk++;return L.apply(this,arguments)};}")
        ev(f"enterFloor({k},7);1");pg.wait_for_function(f"()=>__ev(\"Z?.kind==='dungeon'&&Z.floor==={k}\")&&{W}",timeout=170000);pg.wait_for_timeout(1500)
        print('EVRE',k,json.dumps(ev("(()=>{const S=AKICI754.S;return [S.toplam,S.asama]})()")),'link',ev('__lk'),flush=True)
        print('GID',json.dumps(cev(pg.evaluate('()=>__gid'))),flush=True)
        print('PROG',json.dumps(ev("""(()=>{const P={},L=renderer.info.programs;for(const p of L){const n=p.name;P[n]=(P[n]||0)+1}
          const F={};const C=L.filter(p=>p.cacheKey).map(p=>p.cacheKey.split(','));const es={};for(const p of L){const c=p.cacheKey.split(',');const son=c.slice(-3).join(',');const k=p.name+'#'+c.slice(-1)[0].slice(0,90);es[k]=(es[k]||0)+1}
          return [L.length,P,Object.entries(es).sort((a,b)=>b[1]-a[1]).slice(0,45)]})()"""),ensure_ascii=False)[:9000],flush=True)
        print('ANAHTAR',json.dumps(ev("""(()=>{const L=renderer.info.programs,m={};for(const p of L){const c=p.cacheKey;(m[p.name]=m[p.name]||[]).push(c.length>900?c.slice(0,60)+'…'+c.slice(-700):c)}const o={};for(const k in m)o[k]=m[k].slice(0,14);return [o.MeshLambertMaterial,o.MeshStandardMaterial,o.MeshBasicMaterial,o.MeshPhongMaterial]})()"""),ensure_ascii=False)[:30000],flush=True)
        sanal();ev("adim(20,()=>{temiz();tam()});1")
        pg.evaluate("()=>{"+STK+"window.__qs={};for(const [o,f] of [[Document.prototype,'querySelector'],[Element.prototype,'querySelector'],[Document.prototype,'querySelectorAll'],[Element.prototype,'querySelectorAll'],[Element.prototype,'getClientRects'],[Element.prototype,'getBoundingClientRect']]){const g=o[f];o[f]=function(){const k=yer();__qs[k]=(__qs[k]||0)+1;return g.apply(this,arguments)}}const D=Object.getOwnPropertyDescriptor(HTMLElement.prototype,'offsetWidth');Object.defineProperty(HTMLElement.prototype,'offsetWidth',{get(){const k=yer();__qs[k]=(__qs[k]||0)+1;return D.get.call(this)}});}")
        ev("adim(120,()=>{P.hp=ST.maxHp});1");print('QS/120 kare',json.dumps(cev(pg.evaluate('()=>__qs')),ensure_ascii=False),flush=True);canli()
        for i in range(5):
            f2=[2,k][i%2];ev(f"enterFloor({f2},{40+i%2});1");bekleKat(f"Z?.kind==='dungeon'&&Z.floor==={f2}");print('LINK',i,ev('__lk'),ev("AKICI754.S.toplam"),flush=True)
        print('SAHNE',json.dumps(ev("(()=>{const c={};for(const o of scene.children){const g=o.geometry,m=o.material;const k=[o.type,o.name,g&&g.type,g&&g.attributes.position&&g.attributes.position.count,m&&m.type,m&&m.color&&m.color.getHexString(),o.visible,Object.keys(o.userData).join('/'),o.renderOrder,o.children.length].join('|');c[k]=(c[k]||0)+1}return Object.entries(c).sort((a,b)=>b[1]-a[1]).slice(0,60)})()"),ensure_ascii=False),flush=True)
        b.close();sys.exit()
    for kat in AD.split(','):
        kat=int(kat);R=[]
        def gir():
            if kat: ev(f"enterFloor({kat},7);1");pg.wait_for_function(f"()=>__ev(\"Z?.kind==='dungeon'&&Z.floor==={kat}\")&&{W}",timeout=170000)
            else: ev("goTown();1");pg.wait_for_function(f"()=>__ev(\"Z?.kind==='town'\")&&{W}",timeout=170000)
        try:
            profil(gir,f'K{kat} GİRİŞ',ust=40);print('EVRE',kat,json.dumps(ev("(()=>{const S=AKICI754.S;return [S.toplam,S.asama,S.inen,S.istek]})()")),flush=True);pg.wait_for_timeout(1500);sanal();ev("adim(20,()=>{temiz();tam()});1")
            for d in ('boş','savaş'):
                if d=='savaş':
                    if not kat: break
                    ev("{const ks=Object.keys(ENEMY).filter(k=>!ENEMY[k].boss).slice(0,8);for(let i=0;i<24;i++){const a=i*2.4,r=4+i%5;try{const e=dogur(ks[i%8],Math.cos(a)*r,Math.sin(a)*r,{ag:1,can:50});}catch(e){}}};adim(30,()=>{temiz();tam()});1")
                ev("adim(60,()=>{temiz();tam()});1")
                profil(lambda:ev("adim(150,()=>{if(!(__vt%5|0)){}P.hp=ST.maxHp;});1"),f'K{kat} KARE {d}',150)
                ev("temiz();1")
                print('CIZIM',kat,d,json.dumps(ev("(()=>{let c=0,t=0;const r=renderer.render,I=renderer.info,a=I.autoReset;I.autoReset=false;I.reset();render();const o=[I.render.calls,I.render.triangles,I.memory.geometries,I.memory.textures,I.programs.length,scene.children.length,XTICK.length,Z.enemies.length];I.autoReset=a;return o})()")),flush=True)
                if os.getenv('KM_HIZ'): print('RENDER ms',kat,d,ev(GRUP) and ev('__ren(5)'),flush=True);continue
                profil(lambda:ev("for(let i=0;i<4;i++)render();1"),f'K{kat} ÇİZ {d}',4,16)
                ev(GRUP);print('RENDER ms',kat,d,ev("__ren(3)"),ev("__ren(3)"),flush=True)
                print('GRUP',kat,d,json.dumps(ev("""(()=>{const G=__grup(),K=Object.entries(G).map(([k,L])=>[k,L.length,L.reduce((s,o)=>s+(o.geometry?((o.geometry.index?.count||o.geometry.attributes.position?.count||0)/3*(o.isInstancedMesh?o.count:o.geometry.isInstancedBufferGeometry?Math.min(o.geometry.instanceCount,1e4):1)):0),0)|0]);
                  const B=__ren(3),A=K.sort((a,b)=>b[1]*400+b[2]-a[1]*400-a[2]).slice(0,22).map(k=>{for(const o of G[k[0]]){o.__v=o.layers.mask;o.layers.mask=0;}const t=__ren(1);for(const o of G[k[0]])o.layers.mask=o.__v;return [k[0],k[1],k[2],+(B-t).toFixed(1)]});return [B,A.sort((a,b)=>b[3]-a[3])]})()"""),ensure_ascii=False),flush=True)
            canli();pg.wait_for_timeout(300)
        except Exception as e: print('✘',kat,str(e)[:900],flush=True);canli()
    # sızıntı: aynı iki kat arasında gidip gel
    if os.getenv('KM_SIZ'):
        for i in range(6):
            ev(f"enterFloor({[2,7][i%2]},{40+i%2});1");bekleKat(f"Z?.kind==='dungeon'&&Z.floor==={[2,7][i%2]}")
            print('SIZ',i,json.dumps(ev("[renderer.info.memory.geometries,renderer.info.memory.textures,renderer.info.programs.length,scene.children.length,XTICK.length,PROJ.length,performance.memory?performance.memory.usedJSHeapSize>>20:0]")),json.dumps(ev("(()=>{const c={};for(const o of scene.children){const k=o.name||o.type;c[k]=(c[k]||0)+1}return Object.entries(c).filter(a=>a[1]>2)})()")),flush=True)
    for x in dict.fromkeys(js): print('JS',x,flush=True)
    b.close()
