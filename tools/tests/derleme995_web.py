#!/usr/bin/env python3
"""754/995: oyun sırasında gölgelendirici derlemesi beklenmez. Atılan efektin programı silinmez, yeni tür malzeme arka planda derlenip doğru renkle belirir; panel açılınca
portre beklemeden okunur, donmuş dünya yeniden çizilmez; kuyu 3. kattan sonra taştır. Kullanım: derleme995_web.py [mob|pc]"""
import functools,http.server,json,os,sys,threading
from playwright.sync_api import sync_playwright
mob=(sys.argv[1] if len(sys.argv)>1 else 'mob')=='mob';kok=os.environ.get('KM_KOK') or os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))));kal=[]
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=kok));srv.handle_error=lambda *a:None;threading.Thread(target=srv.serve_forever,daemon=True).start()
def ok(ad,v,ek=''):
    print('✔' if v else '✗',ad,ek,flush=True)
    if not v:kal.append(ad)
INI="""window.__bos=1;{const C=WebGL2RenderingContext.prototype;for(const k of['drawElements','drawArrays','drawElementsInstanced','drawArraysInstanced']){const o=C[k];C[k]=function(){if(!window.__bos)return o.apply(this,arguments)}}
/* sürücü uzantısı benzetimi: derleme 3 sorgu sonra biter */const g=C.getExtension,q=C.getProgramParameter,W=new WeakMap();C.getExtension=function(n){return n==='KHR_parallel_shader_compile'?{COMPLETION_STATUS_KHR:0x91B1}:g.call(this,n)};C.getProgramParameter=function(p,k){if(k===0x91B1){const n=(W.get(p)||0)+1;W.set(p,n);return n>3}return q.call(this,p,k)}}"""
KART="()=>!(document.querySelector('#kmWellLoad297')?.getClientRects().length)"
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader']);c=b.new_context(viewport={'width':640,'height':300} if mob else {'width':960,'height':540},has_touch=mob,is_mobile=mob,service_workers='block')
    c.route('**/*',lambda r:r.continue_() if '127.0.0.1' in r.request.url else r.abort());pg=c.new_page();js=[];pg.on('pageerror',lambda e:js.append(str(e)[:260]));pg.add_init_script(INI)
    pg.goto(f'http://127.0.0.1:{srv.server_port}/?lang=tr',wait_until='commit');ev=lambda s:pg.evaluate('s=>window.__ev(s)',s);J=lambda s:json.loads(ev('JSON.stringify(%s)'%s))
    pg.wait_for_function("()=>typeof document.querySelector('#bNew')?.onclick==='function'",timeout=60000)
    ev("SHIP176.pass=1;intro27Start=d=>{d&&d();return true};startGame(newPlayer('sovalye','QA',0),true);1");pg.wait_for_function("()=>__ev(\"!!P?.rig&&MODE==='play'&&AKICI754.S.toplam>0\")",timeout=60000);pg.wait_for_function(KART,timeout=30000);pg.wait_for_timeout(900)
    r=J("{d:AKICI754.S.derle,h:AKICI754.S.hata||null,p:__p995()}");ok('kart altında iki aşamalı derleme tamam',r['d'] and r['d']['tam'] and r['d']['yeni']>5 and not r['h'],r['d'])
    ok('portre ve paneller kart altında ısındı',r['p']['rig'] and r['p']['panel']==1 and r['p']['okuma']>=1 and J("[PANEL,document.body.classList.contains('isi995')]")==[None,False],r['p'])
    ok('listesi boş kalan malzeme yok',ev("(()=>{let n=0;scene.traverse(o=>{for(const m of [].concat(o.material||[])){const q=renderer.properties.get(m);/* null: ilk çizimde kurulur (1014); hata olan, boş kurulmuş liste ya da çizildiği hâlde listesiz kalan malzeme */if(q.currentProgram&&!m.isShaderMaterial&&(q.uniformsList?!q.uniformsList.length:q.uniformsList!==null))n++}});return n})()")==0)
    # yeni tür malzeme: önce gizli, sonra doğru renk
    ev("loop=()=>{};window.__s=async()=>{const k=()=>new Promise(r=>requestAnimationFrame(r)),gr=new THREE.Group(),geo=new THREE.PlaneGeometry(1,1),out={};const m=new THREE.ShaderMaterial({uniforms:{renk:{value:new THREE.Color(.2,.9,.4)}},vertexShader:'void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform vec3 renk;void main(){gl_FragColor=vec4(renk,1.);}/*995 test*/',depthTest:false,side:2});const h=new THREE.Mesh(geo,m);h.frustumCulled=false;h.position.copy(P.rig.root.position);gr.add(h);scene.add(gr);const n0=renderer.info.programs.length;out.say=[];render();out.ilk=m.visible;for(let i=0;i<6;i++){await k();render();out.say.push(m.visible)}out.liste=renderer.properties.get(m).uniformsList.length;"
       "const rt=new THREE.WebGLRenderTarget(8,8),s=new THREE.Scene(),cam=new THREE.OrthographicCamera(-.4,.4,.4,-.4,.1,10);cam.position.z=2;h.position.set(0,0,0);s.add(h);window.__bos=0;renderer.setRenderTarget(rt);renderer.render(s,cam);const px=new Uint8Array(4);renderer.readRenderTargetPixels(rt,4,4,1,1,px);renderer.setRenderTarget(null);window.__bos=1;out.px=[...px];"
       "scene.remove(gr);m.dispose();const m2=m.clone();const h2=new THREE.Mesh(geo,m2);h2.frustumCulled=false;const s2=new THREE.Scene();s2.add(h2);renderer.setRenderTarget(rt);renderer.render(s2,cam);const n2=renderer.info.programs.length;m2.dispose();const m3=m.clone();h2.material=m3;renderer.render(s2,cam);renderer.setRenderTarget(null);out.prog=[n0,n2,renderer.info.programs.length];window.__o=out;};__s().catch(e=>window.__o={hata:String(e.stack)});1")
    pg.wait_for_function("()=>window.__o",timeout=20000);o=pg.evaluate("()=>__o");ok('yeni efekt derlenirken çizilmez, bitince belirir',not o.get('hata') and o['ilk'] is False and o['say'][-1] is True and o['liste']>0,o)
    ok('rengi doğru',o.get('px') and abs(o['px'][0]-51)<14 and abs(o['px'][1]-230)<14 and abs(o['px'][2]-102)<14,o.get('px'));ok('atılan efektin programı silinmez, yeniden derlenmez',o.get('prog') and o['prog'][2]==o['prog'][1],o.get('prog'))
    # panel: dünya durur, portre gelir (gerçek döngü yok, elle kare)
    ev("window.__o=null;(async()=>{const k=()=>new Promise(r=>requestAnimationFrame(r)),q=async n=>{for(let i=0;i<n;i++){await k();render()}};openPanel('inv');await q(60);const a=PANEL995.S.atla,z=PANEL995.S.ciz;await q(30);const d=[PANEL995.S.atla-a,PANEL995.S.ciz-z];const cv=document.querySelector('.hero673'),okm=PANEL995.S.okuma,R=cv&&cv.getBoundingClientRect(),yer=R&&[R.width*devicePixelRatio,R.height*devicePixelRatio];dispatchEvent(new Event('resize'));await q(6);const e=PANEL995.S.ciz-z;closePanel();const a2=PANEL995.S.atla;await q(5);window.__o={d,e,son:PANEL995.S.atla-a2,okuma:okm,boy:cv&&[cv.width,cv.height],yer}})();1")
    pg.wait_for_function("()=>window.__o",timeout=30000);o=pg.evaluate("()=>__o");ok('panel açıkken donmuş dünya çizilmez, boyut değişince çizilir, kapanınca sürer',o['d'][0]>=28 and o['e']>=1 and o['son']==0,o);B,Y=o['boy'],o['yer'];ok('portre yerine geldi: oranı doğru, ekrandaki boyunda',B and Y and abs(B[0]/B[1]-Y[0]/Y[1])<.02 and B[1]<=880 and (B[1] in(480,640,880) or abs(max(Y[0]/B[0],Y[1]/B[1])-1)<.08),(B,Y))  # 688 görüntüyü ekrandaki boyuna indirir
    # kuyu
    r={}
    for f in (2,3,15,40):
        ev("(()=>{const k=document.getElementById('kmWellLoad297');k.hidden=true;return 1})()");pg.wait_for_timeout(60);ev("(()=>{const k=document.getElementById('kmWellLoad297');k.dataset.start='0';k.dataset.destination='floor-%d';k.hidden=false;return 1})()"%f);pg.wait_for_timeout(120)
        r[f]=pg.evaluate("()=>{const e=document.querySelector('.inis810 .ark810>i');const b=getComputedStyle(e).backgroundImage.match(/inis_\\w+/g);/* mühür taşla aynı katmanda, üstte yazılır (iniş pırpırı düzeltmesi) */return [b[b.length-1],b.length>1?b[0]:'',e.querySelectorAll('span').length]}")
    ok('kuyu: 2. kata dek pencereli, sonra taş; derinde mühür ve söz',r[2][0]=='inis_duvar' and r[3]==['inis_tas1','',0] and r[15]==['inis_tas2','inis_iz2',4] and r[40]==['inis_tas3','inis_iz3',4],r)
    ev("document.getElementById('kmWellLoad297').hidden=true;1");
    # kart açıkken bölge değişirse hazırlık ve ölçüm yeni bölge için baştan yapılır
    pg.reload(wait_until='commit');pg.wait_for_function("()=>typeof document.querySelector('#bNew')?.onclick==='function'",timeout=60000)
    ev("SHIP176.pass=1;intro27Start=d=>{d&&d();return true};startGame(newPlayer('sovalye','QB',1),true);1");pg.wait_for_function("()=>__ev(\"!!P?.rig&&MODE==='play'&&AKICI754.S.on===1\")",timeout=60000)
    ev("enterFloor(3);1");pg.wait_for_function("()=>__ev(\"AKICI754.S.on===0&&Z?.kind==='dungeon'\")",timeout=60000);pg.wait_for_function(KART,timeout=30000)
    r=J("{kat:AKICI754.S.kat,asama:AKICI754.S.asama.map(x=>x[0]),olcum:KAL995.S.n,basamak:KAL995.S.i}");ok('kart altında bölge değişince yeni bölge hazırlanır ve ölçülür',r['kat'] and 'ayar' in r['asama'] and r['olcum']>=1 and r['basamak']>=0,r)
    ok('sayfa hatası yok',not js,js[:3]);b.close()
print('SONUÇ:','GEÇTİ' if not kal else 'KALDI '+', '.join(kal));sys.exit(bool(kal))
