"""Kasabada tek kareye sığmayan işler: ses imzaları karelere bölünür, kalite kademesi tuvali yeniden kurmaz. Kullanım: takilma995_web.py [mob|pc] · KM_KOK=klasör: yayın paketi üzerinde"""
import functools,http.server,json,os,sys,threading
from playwright.sync_api import sync_playwright
mob=(sys.argv[1] if len(sys.argv)>1 else 'mob')=='mob';kok=os.environ.get('KM_KOK') or os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))));kal=[]
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=kok));srv.handle_error=lambda *a:None;threading.Thread(target=srv.serve_forever,daemon=True).start()
def ok(ad,v,ek=''):
    print('✔' if v else '✗',ad,ek,flush=True)
    if not v:kal.append(ad)
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--autoplay-policy=no-user-gesture-required']);kw=dict(viewport={'width':851,'height':393} if mob else {'width':1280,'height':720},has_touch=mob,is_mobile=mob,device_scale_factor=2 if mob else 1)
    if mob:kw['user_agent']='Mozilla/5.0 (Linux; Android 14; SM-S911B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Mobile Safari/537.36'
    c=b.new_context(**kw);c.route('**/*',lambda r:r.continue_() if '127.0.0.1' in r.request.url else r.abort());pg=c.new_page();er=[];pg.on('pageerror',lambda e:er.append(str(e)[:200]))
    pg.add_init_script("for(const k of['drawElements','drawArrays','drawElementsInstanced','drawArraysInstanced'])WebGL2RenderingContext.prototype[k]=function(){}")
    pg.goto(f'http://127.0.0.1:{srv.server_port}/?lang=tr',wait_until='commit');ev=lambda s:pg.evaluate('s=>window.__ev(s)',s)
    pg.wait_for_function("()=>typeof document.querySelector('#bNew')?.onclick==='function'",timeout=60000)
    ev("window.__u=[];{const t=SX2.tik;SX2.tik=function(ms){const a=performance.now(),r=t.call(SX2,ms);__u.push(performance.now()-a);return r}}SHIP176.pass=1;intro27Start=d=>{d&&d();return true};startGame(newPlayer('cadi','QA',0),true);try{auInit()}catch(e){}1")
    pg.wait_for_function("()=>__ev(\"!!P?.rig&&MODE==='play'\")",timeout=45000)
    pg.wait_for_function("()=>!(document.querySelector('#kmWellLoad297')?.getClientRects().length)",timeout=60000)
    r=json.loads(ev("JSON.stringify({kur:HK29.list.filter(o=>o.rig).length,hepsi:HK29.list.length,gor:HK29.list.filter(o=>o.rig&&o.root.visible&&!o.wantVis).length,cam:!!VIT964.G.cam,ms:(AKICI754.S.asama.find(a=>a[0]==='halk')||[])[1]})"))
    ok('kasabalı ve vitray yükleme kartında kuruldu',r['kur']>=min(20,r['hepsi']) and r['gor']==0 and r['cam'],r)
    ok('ses bağlamı açık',ev("!!AU.ctx"))
    try:pg.wait_for_function("()=>__ev(\"CLS17.warm===P.cls&&!SX2.is&&!SX2.sira.length\")",timeout=40000)
    except Exception:pass
    ok('bütün ses imzaları önceden hazır',ev("Object.keys(SX2.P).every(k=>SX2.buf[k])"),ev("Object.keys(SX2.buf).length"))
    u=sorted(json.loads(ev("JSON.stringify(__u)")));ok('ses üretimi kareyi doldurmaz',len(u)>20 and u[int(len(u)*.8)]<4,'p80 %.1f · en çok %.1f ms · %d kare'%(u[int(len(u)*.8)],u[-1],len(u)))
    z=ev("(()=>{const b=SX2.gen?0:SX2.buf.crit.getChannelData(0);let m=0;for(const x of b)m=Math.max(m,Math.abs(x));return m})()");ok('ses dolu',z>.05,z)
    r=json.loads(ev("(()=>{const n=performance.now()+1e7,S=AKICI706.S,k=Object.assign({},S),i=T63.i,w=renderer.domElement.width,l0=FGOV.lv,l=0;FGOV.lv=0;Object.assign(S,{gpu:40,cpu:4,ema:40,h:1,uyku:0});for(let q=0;q<6;q++)T63.tik(n+q*2000,25);const a=T63.i,b=FGOV.lv;S.h=.1;for(let q=0;q<6;q++)T63.tik(n+20000+q*2000,25);const c=FGOV.lv;fgApply();const w2=renderer.domElement.width;FGOV.lv=l0;fgApply();Object.assign(S,k);T63.hold=0;FGOV.lockUp=0;return JSON.stringify([i,a,l,b,c,w,w2])})()"))
    ok('kart yetişmeyince önce 706 küçülür, sonra efektler; tuval aynı',r[1]==r[0]==0 and r[3]==r[2] and r[4]>r[3] and r[5]==r[6],r)
    r=json.loads(ev("(()=>{const o=[],l=FGOV.lv;for(const v of[0,1,2]){FGOV.lv=v;fgApply();o.push(renderer.domElement.width)}FGOV.lv=l;fgApply();return JSON.stringify([o,!!(window.sabit706&&sabit706())])})()"))
    ok('kalite kademesi tuvali yeniden kurmaz',not r[1] or len(set(r[0]))==1,r)
    ok('harita yazısı bir kez boyanır',ev("(()=>{P.x=K21.cx+6;P.z=K21.cz+6;drawMap();const a=ETK11.c;drawMap();return !!a&&a===ETK11.c&&a.width>30})()"))
    # dekor birleştirme: sahneye eklenen parçalar karelere bölünerek birleşir, dünya yeri birebir korunur
    ev("(()=>{window.__o=[];const g=new THREE.BoxGeometry(1,1,1),M=new THREE.MeshLambertMaterial({color:0x886644});for(let i=0;i<60;i++){const G=new THREE.Group(),m=new THREE.Mesh(g,M);G.position.set(P.x+(i%4)*.5,0,P.z+(i>>2)*.4);m.position.y=1+i*.01;G.rotation.y=i;G.add(m);Z.group.add(G);__o.push(m)}AKICI754.S.inen++;dec17(Z);window.__ilk=__o.filter(m=>m.layers.mask===1).length;return 1})()")
    try:pg.wait_for_function("()=>__ev('__o.every(m=>m.layers.mask!==1)')",timeout=30000)
    except Exception:pass
    r=json.loads(ev("(()=>{const b=new THREE.Box3(),t=new THREE.Box3(),e=new THREE.Box3();for(const m of __o){m.updateWorldMatrix(true,false);b.setFromBufferAttribute(m.geometry.attributes.position).applyMatrix4(m.matrixWorld);t.union(b)}const C=new Set();for(const s of DEC17.S)if(__o.includes(s.m))C.add(s.c);for(const c of C){c.mesh.geometry.computeBoundingBox();e.union(b.copy(c.mesh.geometry.boundingBox).applyMatrix4(c.root.matrixWorld))}return JSON.stringify({ilk:__ilk,kalan:__o.filter(m=>m.layers.mask===1).length,kume:C.size,min:e.min.distanceTo(t.min),max:e.max.distanceTo(t.max),d:__km702()})})()"))
    ok('dekor birleştirme karelere bölünür ve yeri bozmaz',r['kalan']==0 and r['kume']>0 and r['min']<.35 and r['max']<.35 and not r['d']['hata'],r)
    ok('birleştirme çağrıldığı karede yapılmaz',r['ilk']==60,r['ilk'])
    ok('sayfa hatası yok',not er,er[:2]);b.close()
print('SONUÇ:','GEÇTİ' if not kal else 'KALDI '+', '.join(kal));sys.exit(1 if kal else 0)
