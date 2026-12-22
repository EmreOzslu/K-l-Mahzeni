#!/usr/bin/env python3
"""V9 A dalgası: gerçek oyunda görüntü, patron girişi, kıyı, HUD çakışması ve mini harita.
Kullanım: v9a.py KAT [sovalye|cadi] [ekran görüntüsü ön eki]"""
import functools,http.server,json,os,sys,threading
from playwright.sync_api import sync_playwright
kat=int(sys.argv[1]) if len(sys.argv)>1 else 1;cls=sys.argv[2] if len(sys.argv)>2 else 'sovalye';OUT=sys.argv[3] if len(sys.argv)>3 else ''
KOK=os.path.abspath(os.path.join(os.path.dirname(__file__),'../..'));hata=[]
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
def ok(ad,v,ek=''):
    print('✔' if v else '✘',kat,ad,ek,flush=True)
    if not v: hata.append(ad)
CAK="""()=>{const v=e=>{const r=e.getBoundingClientRect(),s=getComputedStyle(e);return r.width>4&&r.height>3&&s.visibility!='hidden'&&s.display!='none'&&+s.opacity>.15&&!e.closest('[hidden]')?r:null},A=['#bb','#reh96','#plate','#mm','#banner','#bark602','#s0','#f0','#f1','#joy'],L=[];for(const a of A){const e=document.querySelector(a),r=e&&v(e);if(r)L.push([a,r])}
const O=[];for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){const a=L[i][1],b=L[j][1],w=Math.min(a.right,b.right)-Math.max(a.left,b.left),h=Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top);if(w>2&&h>2)O.push(L[i][0]+'×'+L[j][0]+' '+Math.round(w)+'×'+Math.round(h))}return [L.map(x=>x[0]+':'+[x[1].left,x[1].top,x[1].width,x[1].height].map(Math.round)),O]}"""
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=KOK));srv.handle_error=lambda *a:None;threading.Thread(target=srv.serve_forever,daemon=True).start()
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader']);c=b.new_context(viewport={'width':915,'height':422},is_mobile=True,has_touch=True,service_workers='block')
    c.route('**/*',lambda r:r.continue_() if '127.0.0.1' in r.request.url else r.abort());pg=c.new_page();js=[];pg.on('pageerror',lambda e:js.append(str(e)[:200]));pg.on('console',lambda m:js.append(m.text[:300]) if 'WebGLProgram' in m.text or m.text.startswith('680') else None)
    pg.add_init_script("try{localStorage.setItem('km2set',JSON.stringify({q:'high',sound:false,k21cin:false,lang:'tr'}));localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa')}catch(e){}")
    pg.goto(f'http://127.0.0.1:{srv.server_port}/index.html?lang=tr');ev=lambda s:pg.evaluate('s=>window.__ev(s)',s);W="!(document.querySelector('#kmWellLoad297')?.getClientRects().length)"
    sh=lambda n:OUT and pg.screenshot(path=f'{OUT}_{kat}{n}.png',timeout=60000)
    def bek(s,sn=20):
        try: pg.wait_for_function("s=>window.__ev(s)",arg=s,timeout=sn*1000);return True
        except Exception: return False
    def kasa(): # 5'in katlarında çıkan kasa sorusu
        try: pg.get_by_text('Güvende kalır').first.click(timeout=2500)
        except Exception: pass
    pg.wait_for_function("()=>typeof document.querySelector('#bNew')?.onclick==='function'",timeout=60000)
    ev(f"SHIP176.pass=1;intro27Start=d=>{{d&&d();return true}};startGame(newPlayer('{cls}','QA',0),true);1");pg.wait_for_function("()=>__ev(\"!!P?.rig&&MODE==='play'\")&&"+W,timeout=60000)
    ev(f"FGOV.grace=Infinity;ON.add('die',()=>true,9999,'qa');P.lvl={kat};calcStats();P.hp=ST.maxHp;P.atl7={{}};for(let i=0;i<20;i++)P.atl7[i]='katedral';enterFloor({kat},{kat+3});1")
    pg.wait_for_function(f"()=>__ev(\"Z?.kind==='dungeon'&&Z.floor==={kat}\")&&"+W,timeout=60000)
    ok('kıyı ve ot kuruldu',bek("DIYAR680.S.z===Z&&DIYAR680.S.t<0&&!DIYAR680.S.err"),ev("JSON.stringify(DIYAR680.S.n)"))
    kasa();ok('oda alanı dokusu',bek("G671.ao.value.z===1&&G671.scan===0"),ev("'imza '+G671.ao.value.w"));ok('oda haritada açık',bek("HUD682.S.n>0"));pg.wait_for_timeout(700);sh('a')
    r=pg.evaluate(CAK);ok('HUD çakışması yok (sakin)',not r[1],str(r[1]))
    ev("P.hp=ST.maxHp*.12;1");ok('can azalınca renk çekilir',bek(sn=35,s="(P.hp=ST.maxHp*.12,CEHRE678.D[23]<CEHRE678.S.pr.d*.62)"));sh('k');ev("P.hp=ST.maxHp;1")
    ev("HIS681.S.dur=9000;(()=>{const q0=freeSpot(Z,P.x+7,P.z+1),e=bossOf11()||spawnEnemy(Z,ACTS[Z.act].boss,q0.x,q0.z,3,{boss:true,aggro:1});if(!e)return 0;e.boss=true;Z.bossE=e;window.__b=e;e.max=e.hp=1e7;let q=null;for(let a=0;a<6.3&&!q;a+=.3){const x=e.x+Math.cos(a)*8,z=e.z+Math.sin(a)*8;if(cellAt(Z,Math.floor(x),Math.floor(z))===0)q={x,z}}q=q||freeSpot(Z,e.x+5,e.z+3);P.x=q.x;P.z=q.z;for(const o of Z.enemies)if(o!==e&&dist(o.x,o.z,P.x,P.z)<14){o.dead=true;o.rig&&(o.rig.root.visible=false)}aggro(e);return 1})()")
    if ev("!!window.__b"):
        ok('patron girişinde kamera iner',bek("HIS681.sahne()>=.3&&CAM7.m<.85"),ev("CAM7.m.toFixed(2)+' '+CAM7.x.toFixed(1)+','+CAM7.z.toFixed(1)"));sh('p')
        ok('kamera geri döner',bek("HIS681.sahne()<0&&CAM7.m>.88"));ok('evre çentikleri',bek("document.body.classList.contains('evre682')"));pg.wait_for_timeout(900);sh('b')
        r=pg.evaluate(CAK);ok('HUD çakışması yok (patron)',not r[1],str(r[1])+' '+str(r[0][:5]))
        ev("__b.hp=1;dealHit(__b,{pk:{phys:9e9},sk:{el:'phys',tags:[]},crit:0},9,{});__b.dead||killEnemy(__b);1");ok('patron ölümü ağır çekim',bek("HIS681.S.son>0"))
    else: print("– bu katta patron yok",ev("JSON.stringify(Z.enemies.filter(e=>e.rar>=2).map(e=>[e.name,e.rar,!!e.boss,!!e.lord]).slice(0,9))+Z.floor"))
    ok('js hatası yok',not js,str(js[:3]));b.close()
sys.exit(1 if hata else 0)
