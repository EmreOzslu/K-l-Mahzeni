#!/usr/bin/env python3
"""671 · Aynı türden ikinci düşmanın gövdesi çiziliyor mu? Her düşman ve patron türünden üç tane doğurur, gövdelerini savaştaki gibi
yeniden birleştirtir ve derlenmeyen malzemeyi arar.
Kullanım: kaplama671_web.py oyun.html çıktı_klasörü [--onc]   --onc: eski sürümde yalnız ölçer ve görüntü alır (kıyas)."""
import functools,http.server,json,os,sys,threading
from playwright.sync_api import sync_playwright
KOK=os.path.abspath(os.path.join(os.path.dirname(__file__),'../..'));HTML=open(sys.argv[1],'rb').read();OUT=sys.argv[2];ONC='--onc' in sys.argv;Q=os.getenv('KALITE','mid');os.makedirs(OUT,exist_ok=True)
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=KOK));srv.handle_error=lambda *a:None;threading.Thread(target=srv.serve_forever,daemon=True).start()
# derlenmeyen malzemeli parçalar: [parça adı, üçgen]; toplam görünür üçgen
OLC="""window.OLC671=e=>{const gl=renderer.getContext(),R={kotu:0,top:0,hata:[]};e.rig.root.traverse(o=>{if(!o.isMesh||!o.visible||!(o.layers.mask&1)||o.userData.ol||o.userData.ol17&&1)if(!(o.userData&&o.userData.sk17))return;
 const g=o.geometry,n=(g.index?g.index.count:g.attributes.position.count)/3;for(const m of [].concat(o.material)){const p=renderer.properties.get(m).currentProgram;if(!p)continue;R.top+=n;if(!gl.getProgramParameter(p.program,gl.LINK_STATUS)){R.kotu+=n;const v=gl.getShaderInfoLog(p.vertexShader)||'',f=gl.getShaderInfoLog(p.fragmentShader)||'';const h=(v+f).match(/'(\\w+)' : redefinition/g);R.hata.push(h?h.join():(v+f).slice(0,80));}}});return R};
window.UC671=(t,boss)=>{const L=[];for(let i=0;i<3;i++){const e=spawnEnemy(Z,t,P.x+(i-1)*1.7,P.z-2.4,0,{boss:!!boss});if(!e)return null;e.rise10=null;e.rig.root.position.y=0;e.act=null;e.spd=0;e.dmg=0;e.rig.root.traverse(o=>{if(o.isMesh)o.frustumCulled=false;});e.rig.z674=1;dusman671(e);if(!e.rig.sk17&&!e.rig.gm)birles674(e.rig);L.push(e);}
 /* savaştaki sıra: yaralanan ya da parçası oynayan düşmanın birleşik gövdesi yeniden kurulur (fps17, 604), 754 yeni gövdeyi 671'e bir daha gösterir */
 for(const e of L){const r=e.rig;if(!r.s17)continue;const B=new Map();for(const q of r.s17)if(!B.has(q.m.material))B.set(q.m.material,q.m);unsk17(r);for(const m of B.values())m.userData.dyn17=1;sk17(r);}
 isit674(1);renderer.compile(scene,camera);return L};
window.SIL671T=L=>{for(const e of L){Z.group.remove(e.rig.root);const i=Z.enemies.indexOf(e);if(i>=0)Z.enemies.splice(i,1);if(e.bar&&e.bar.parent)e.bar.parent.remove(e.bar);}};1"""
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'],executable_path=os.getenv('KM_CHROME') or None)
    c=b.new_context(viewport={'width':760,'height':430},service_workers='block');js=[]
    c.route('**/*',lambda r:r.abort() if '127.0.0.1' not in r.request.url else r.fulfill(body=HTML,content_type='text/html; charset=utf-8') if r.request.url.split('?')[0].endswith('/index.html') else r.continue_())
    pg=c.new_page();pg.on('pageerror',lambda e:js.append(str(e)[:200]))
    pg.add_init_script("localStorage.setItem('km2set',JSON.stringify({q:'%s',sound:false,k21cin:false,startLoad473:false,lang:'tr'}));localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km_exp77','3')"%Q)
    pg.goto(f'http://127.0.0.1:{srv.server_port}/index.html?lang=tr',wait_until='domcontentloaded',timeout=90000);ev=lambda s:pg.evaluate('s=>window.__ev(s)',s)
    pg.wait_for_function("()=>typeof document.querySelector('#bNew')?.onclick==='function'",timeout=90000)
    ev("SHIP176.pass=1;intro27Start=d=>{d&&d();return true};1");ev("startGame(newPlayer('sovalye','QA',0),false);1");pg.wait_for_function("()=>__ev(\"!!P?.rig&&MODE==='play'\")",timeout=90000)
    ev("ON.add('die',()=>0,9999,'qa');enterFloor(1,7);1");pg.wait_for_function("()=>__ev(\"Z?.kind==='dungeon'&&Z.enemies.length>3\")",timeout=90000);pg.wait_for_timeout(4000)
    ev(OLC)
    print('kalite',ev('QL'),'671 açık',ev('on671()'))
    ev("render();1");d=json.loads(ev("JSON.stringify(Z.enemies.filter(e=>e.rig).map(e=>[e.t,OLC671(e)]))"));k=[x for x in d if x[1]['kotu']]
    print('Mahzen 1 olağan oyun: düşman',len(d),'· gövdesi eksik',len(k),json.dumps([[x[0],round(x[1]['kotu']/max(1,x[1]['top']),2)] for x in k],ensure_ascii=False))
    ev("(()=>{SIL671T(Z.enemies.slice());window.__r=render;document.querySelectorAll('.modal,#kmnew').forEach(x=>x.remove());render=()=>{};return 1})()")
    T=json.loads(ev("JSON.stringify([...Object.keys(ENEMY).map(t=>[t,0,ENEMY[t].n]),...Object.keys(BOSS).map(t=>[t,1,BOSS[t].n])])"));kotu=[];say=0
    for t,boss,ad in T:
        r=ev("(()=>{const L=UC671(%s,%d);if(!L)return null;__r();const o=L.map(OLC671);window.SON=L;return JSON.stringify(o)})()"%(json.dumps(t),boss))
        if not r: continue
        say+=1;o=json.loads(r);oran=[round(x['kotu']/max(1,x['top']),2) for x in o]
        if any(oran): kotu.append(t);print('✘' if not ONC else '·',t,ad,'patron' if boss else '','eksik gövde oranı',oran,sorted({h for x in o for h in x['hata']}),flush=True)
        ev("SIL671T(SON);1")
    open(OUT+'/kotu.txt','w').write(','.join(kotu[:6]));print('tür',say,'· gövdesi eksik kalan tür',len(kotu),kotu)
    for t in (os.getenv('FOTO') or ','.join(kotu[:6]) or 'ters_omur,zombie').split(','):
        boss=ev("+!ENEMY[%s]"%json.dumps(t))
        if ev("(()=>{const L=UC671(%s,%d);window.SON=L||[];if(!L)return 0;render=window.__r;return 1})()"%(json.dumps(t),boss)):
            pg.wait_for_timeout(1200);pg.screenshot(path=f'{OUT}/{t}.png');ev("render=()=>{};SIL671T(SON);1")
    print('JS hatası',js[:3]);b.close()
if not ONC and (kotu or js): sys.exit(1)
