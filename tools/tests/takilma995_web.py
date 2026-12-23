"""Kasabada tek kareye sığmayan işler: ses imzaları karelere bölünür, kalite kademesi tuvali yeniden kurmaz. Kullanım: takilma995_web.py [mob|pc] · KM_QUALITY=low|mid|high (isteğe bağlı) · KM_CHROME=tarayıcı · KM_KOK=klasör: yayın paketi üzerinde. GPU çizimleri atlanır; FPS ölçümü değildir."""
import functools,http.server,json,os,sys,threading
from playwright.sync_api import sync_playwright
mob=(sys.argv[1] if len(sys.argv)>1 else 'mob')=='mob';kok=os.environ.get('KM_KOK') or os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))));kal=[];quality=os.getenv('KM_QUALITY','')
if quality not in ('','low','mid','high'):raise ValueError('KM_QUALITY: low, mid veya high')
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=kok));srv.handle_error=lambda *a:None;threading.Thread(target=srv.serve_forever,daemon=True).start()
def ok(ad,v,ek=''):
    print('✔' if v else '✗',ad,ek,flush=True)
    if not v:kal.append(ad)
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--autoplay-policy=no-user-gesture-required'],executable_path=os.getenv('KM_CHROME') or None);kw=dict(viewport={'width':851,'height':393} if mob else {'width':1280,'height':720},has_touch=mob,is_mobile=mob,device_scale_factor=2 if mob else 1)
    if mob:kw['user_agent']='Mozilla/5.0 (Linux; Android 14; SM-S911B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Mobile Safari/537.36'
    c=b.new_context(**kw);c.route('**/*',lambda r:r.continue_() if '127.0.0.1' in r.request.url else r.abort());pg=c.new_page();er=[];pg.on('pageerror',lambda e:er.append(str(e)[:200]))
    pg.add_init_script("for(const k of['drawElements','drawArrays','drawElementsInstanced','drawArraysInstanced'])WebGL2RenderingContext.prototype[k]=function(){}")
    if quality:pg.add_init_script('try{localStorage.setItem(\'km2set\',JSON.stringify({q:'+json.dumps(quality)+',lang:\'tr\',sound:true}));}catch(e){}')
    pg.goto(f'http://127.0.0.1:{srv.server_port}/?lang=tr',wait_until='commit');ev=lambda s:pg.evaluate('s=>window.__ev(s)',s)
    pg.wait_for_function("()=>typeof document.querySelector('#bNew')?.onclick==='function'",timeout=60000)
    ev("""window.__u=[];window.__warm=null;
    {const t=SX2.tik;SX2.tik=function(ms){const active=!!AU.ctx&&!!(SX2.is||SX2.sira.length),a=performance.now(),r=t.call(SX2,ms);if(active)__u.push(performance.now()-a);return r;};}
    {const v=VIT964.kur;VIT964.kur=function(){if(AKICI754.S.on&&Z===TOWN&&!AKICI754.S.asama.some(a=>a[0]==='halk'))__warm={expected:null,actual:[],t:performance.now()};return v.apply(this,arguments);};}
    {const r=rig29;rig29=function(o){const S=__warm,track=S&&AKICI754.S.on&&!AKICI754.S.asama.some(a=>a[0]==='halk')&&!o.rig;
      if(track&&!S.expected)S.expected=HK29.list.filter(q=>q.root&&!q.rig).sort((a,b)=>Math.hypot(a.x-P.x,a.z-P.z)-Math.hypot(b.x-P.x,b.z-P.z)).slice(0,LOW?8:HIGH?48:32).map(q=>HK29.list.indexOf(q));
      const ret=r.apply(this,arguments);if(track&&o.rig)S.actual.push(HK29.list.indexOf(o));return ret;};}
    SHIP176.pass=1;intro27Start=d=>{d&&d();return true};startGame(newPlayer('cadi','QA',0),true);try{auInit()}catch(e){}1""")
    pg.wait_for_function("()=>__ev(\"!!P?.rig&&MODE==='play'\")",timeout=45000)
    pg.wait_for_function("()=>__ev('AKICI754.S.asama.some(a=>a[0]===\"halk\")&&!AKICI754.S.on')&&!(document.querySelector('#kmWellLoad297')?.getClientRects().length)",timeout=90000)
    r=json.loads(ev("JSON.stringify({q:QL,cap:LOW?8:HIGH?48:32,kur:HK29.list.filter(o=>o.rig).length,hepsi:HK29.list.length,gor:HK29.list.filter(o=>o.rig&&o.root.visible&&!o.wantVis).length,cam:!!VIT964.G.cam,ms:(AKICI754.S.asama.find(a=>a[0]==='halk')||[])[1],plan:__warm?.expected,gercek:__warm?.actual,yakinda:__warm?.expected?.filter(i=>HK29.list[i].rig)})"))
    # LOW/MID/HIGH plans differ by design. Check actual requested identities in order,
    # not a fixed number of arbitrary NPCs. The only permitted partial prefix is
    # when the production 1500ms card-stage cap was genuinely reached.
    plan=r.get('plan') or [];actual=r.get('gercek') or [];ready=r.get('yakinda') or []
    ordered=0<len(actual)<=len(plan)<=r['cap'] and actual==plan[:len(actual)] and ready[:len(actual)]==actual
    completed=len(actual)==len(plan) or r['ms']>=1500
    ok('kasabalı ve vitray yükleme kartında kuruldu',ordered and completed and r['gor']==0 and r['cam'] and (not quality or r['q']==quality),r)
    ok('ses bağlamı açık',ev("!!AU.ctx"))
    try:pg.wait_for_function("()=>__ev(\"CLS17.warm===P.cls&&!SX2.is&&!SX2.sira.length\")",timeout=40000)
    except Exception:pass
    ok('bütün ses imzaları önceden hazır',ev("Object.keys(SX2.P).every(k=>SX2.buf[k])"),ev("Object.keys(SX2.buf).length"))
    u=sorted(json.loads(ev("JSON.stringify(__u)")));ok('ses üretimi kareyi doldurmaz',bool(u) and u[int(len(u)*.8)]<4,('aktif üretim p80 %.1f · en çok %.1f ms · %d kare'%(u[int(len(u)*.8)],u[-1],len(u))) if u else 'ölçülebilen aktif üretim yok')
    z=ev("(()=>{const b=SX2.gen?0:SX2.buf.crit.getChannelData(0);let m=0;for(const x of b)m=Math.max(m,Math.abs(x));return m})()");ok('ses dolu',z>.05,z)
    # Inject the same pressure from a known top rung even if wall-clock startup
    # already reached the bottom governor rung on this host. Restore test state.
    r=json.loads(ev("""(()=>{const n=performance.now()+1e7,S=AKICI706.S,k={...S},t={...T63},g={...FGOV},comp=composer,and=AND474.step,stored=localStorage.getItem('km_t63'),fixed=!!(window.sabit706&&sabit706());
       try{Object.assign(T63,{i:0,s:1,bad:0,good:0,hold:0});FGOV.lv=0;AND474.step=AND474.budget.length-1;fgApply();
        const i=T63.i,l=FGOV.lv,w=renderer.domElement.width;Object.assign(S,{gpu:40,cpu:4,ema:40,h:1,uyku:0});
        for(let q=0;q<(fixed?6:1);q++)T63.tik(n+q*2000,25);
        const a=T63.i,b=FGOV.lv;S.h=.1;for(let q=0;q<6;q++)T63.tik(n+20000+q*2000,25);
        const c=FGOV.lv;fgApply();return JSON.stringify([i,a,l,b,c,w,renderer.domElement.width,fixed]);
       }finally{Object.assign(T63,t);Object.assign(FGOV,g);composer=comp;AND474.step=and;fgApply();Object.assign(S,k);if(stored===null)localStorage.removeItem('km_t63');else localStorage.setItem('km_t63',stored);}
    })()"""))
    if r[7]:ok('kart yetişmeyince önce 706 küçülür, sonra efektler; tuval aynı',r[1]==r[0]==0 and r[3]==r[2] and r[4]>r[3] and r[5]==r[6],r)
    else:ok('706 sabit tabanı yok: eski kalite ve tuval basamağı işler',r[1]>r[0] and r[3]==r[2] and r[4]>r[3] and 0<r[6]<r[5],r)
    r=json.loads(ev("(()=>{const o=[],l=FGOV.lv;for(const v of[0,1,2]){FGOV.lv=v;fgApply();o.push(renderer.domElement.width)}FGOV.lv=l;fgApply();return JSON.stringify([o,!!(window.sabit706&&sabit706())])})()"))
    if r[1]:ok('kalite kademesi tuvali yeniden kurmaz',len(set(r[0]))==1,r)
    else:ok('eski kalite kademesi tuval bütçesini artırmaz',all(x>0 for x in r[0]) and all(a>=b for a,b in zip(r[0],r[0][1:])),r)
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
