#!/usr/bin/env python3
"""1095 · Zırhın hafızası: sert vuruş eşyada iz açar, iz bedenin yüzeyinde durur ve çizilir, yama sağlamlaştırır, temizlik kanı alır, kayıt korur; ?c1095=0 kapatır.
Kullanım: python3 tools/tests/hafiza1095_web.py [ÇIKTI_KLASÖRÜ]"""
import sys,os,io,re,json,functools,http.server,threading
from playwright.sync_api import sync_playwright
from PIL import Image
KOK=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../..');OUT=sys.argv[1] if len(sys.argv)>1 else None;hata=[]
def ok(ad,v,ek=''):
    print('✔' if v else '✘',ad,ek,flush=True)
    if not v:hata.append(ad)
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=KOK));srv.handle_error=lambda *a:None;threading.Thread(target=srv.serve_forever,daemon=True).start()
YUK="!(document.querySelector('#kmWellLoad297')?.getClientRects().length)"
def ac(b,q=''):
    c=b.new_context(viewport={'width':900,'height':500},service_workers='block');c.route('**/*',lambda r:r.continue_() if '127.0.0.1' in r.request.url else r.abort())
    pg=c.new_page();js=[];pg.on('pageerror',lambda e:js.append(str(e)[:200]));pg.on('console',lambda m:js.append(m.text[:200]) if 'WebGLProgram' in m.text or '1095' in m.text else None)
    pg.add_init_script("localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km2set',JSON.stringify({q:'high',sound:false,k21cin:false,lang:'tr'}));")
    pg.goto(f'http://127.0.0.1:{srv.server_port}/index.html?lang=tr'+q,wait_until='domcontentloaded',timeout=120000);ev=lambda s:pg.evaluate('s=>window.__ev(s)',s)
    pg.wait_for_function("()=>typeof document.querySelector('#bNew')?.onclick==='function'",timeout=120000)
    ev("SHIP176.pass=1;intro27Start=d=>{d&&d();return true};startGame(newPlayer('sovalye','QA',0),true);1")
    pg.wait_for_function("()=>__ev(\"!!P?.rig&&MODE==='play'\")&&"+YUK,timeout=240000)
    ev("FGOV.grace=Infinity;document.querySelectorAll('#kmnew,#s1intro,#dly5,.modal,#w4intro,#atl7,.xdoor').forEach(x=>x.remove());1");return c,pg,js,ev
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'],executable_path=os.getenv('KM_CHROME') or None)
    c,pg,js,ev=ac(b);J=lambda s:json.loads(ev('JSON.stringify((()=>{'+s+'})())'))
    ev("P.lvl=30;P.gold=1e7;P.maxFloor=30;P.eq.helm=null;calcStats();1")
    # --- gölgelendirici: malzeme eklentiyi gerçekten taşır, hata yok
    pg.wait_for_timeout(1500);r=J("let n=0,k=0;const gl=renderer.getContext();P.rig.kg170.s.traverse(m=>{if(m.isSkinnedMesh&&m.visible&&m.layers.mask&&/^yg_(govde|eldiven|cizme|etek|base)/.test(m.name)){n++;const p=renderer.properties.get(m.material),g=p.currentProgram;if(g&&(gl.getShaderSource(g.fragmentShader)||'').includes('iz95();')&&p.uniforms.uN95===YUZEY1095.U.uN95&&gl.getProgramParameter(g.program,gl.LINK_STATUS))k++;}});return [n,k,YUZEY1095.S.err]")
    ok('kahramanın malzemesi izleri okuyor',r[0]>=4 and r[0]==r[1] and r[2] is None,r)
    # --- nokta: 200 izin hepsi giyili parçada, yüzeyde ve vurana dönük
    r=J("let s=5;const rn=()=>(s=(s*16807)%2147483647)/2147483647,O=[];let n=0,o0=0,o1=0;for(let i=0;i<200;i++){const a=i%2?0:Math.PI,p=IZ1095.nokta(a,rn);if(!p)continue;n++;if(!P.eq[p[3]])O.push(p);if(a===0)o0+=p[2]/100;else o1+=p[2]/100;}return [n,O.length,+(o0-o1).toFixed(3)]");ok('iz yeri giyili parçanın yüzeyinde ve vurana dönük',r[0]>150 and r[1]==0 and r[2]>.10,r)
    # --- zindanda gerçek vuruş
    ev("enterFloor(4);1");pg.wait_for_function("()=>__ev(\"Z&&Z.kind==='dungeon'&&MODE==='play'\")&&"+YUK,timeout=240000);pg.wait_for_timeout(1500)
    r=J("const I=IZ1095,A=P.eq.armor;A.iz95=null;A.def={armor:20};const e=Z.enemies.find(e=>!e.dead&&!e.boss);e.x=P.x+1.2;e.z=P.z;const v=(el,uz)=>{e.x=P.x+uz;for(let i=0;i<60;i++){I.S.t=-99;P.ifr=0;P.roll=0;P.buff={};P.dead=false;P.hp=ST.maxHp;const n=(A.iz95||[]).length;enemyHitPlayer(e,ST.maxHp*.6,el,'attack');if((A.iz95||[]).length>n)return A.iz95[A.iz95.length-1];}return null;};const a=v('phys',1.2),b=v('fire',1.2),c=v('phys',6);return [a,b,c,e.name,I.S.err]")
    ok('yakın kesik ya da göçük, ateş is, uzak delik açar; kimden kaldığı yazılır',r[0] and r[0][0] in(0,1) and r[1] and r[1][0]==2 and r[2] and r[2][0]==3 and r[0][6]==r[3] and r[0][7]==4 and r[4] is None,r)
    r=J("const I=IZ1095,A=P.eq.armor,n=(A.iz95||[]).length;I.S.t=-99;P.hp=ST.maxHp;P.ifr=0;for(let i=0;i<40;i++){P.ifr=0;P.hp=ST.maxHp;I.S.t=-99;const e=Z.enemies.find(e=>!e.dead);enemyHitPlayer(e,ST.maxHp*.02,'phys','attack');}return (A.iz95||[]).length-n");ok('hafif vuruş iz bırakmaz',r==0,r)
    r=J("const A=P.eq.armor;A.kan95=[0,0];for(const e of Z.enemies.filter(e=>!e.dead&&!e.boss).slice(0,4)){e.x=P.x+1;e.z=P.z;e.hp=1;dealHit(e,skillInst(P.load[0]),50,{});}return A.kan95");ok('öldürdükçe kan birikir',r[0]>=.09,r)
    r=J("const I=IZ1095,A=P.eq.armor,L=[];A.iz95=[];let s=3;const rn=()=>(s=(s*16807)%2147483647)/2147483647;for(let i=0;i<6;i++)I.ac(1,.5,null,[0,1.3,.15,'armor'],rn);A.iz95[0][8]=1;const z=I.ac(1,.1,null,[0,1.3,.15,'armor'],rn),b=I.ac(3,.9,null,[0,1.2,.15,'armor'],rn);return [A.iz95.length,z,!!b,A.iz95.filter(q=>q[8]).length,I.zirh()]");ok('yer dolunca hafif iz gider, yama kalır',r==[6,None,True,1,-4],r)
    # --- kale: pencere, yama, temizlik
    ev("P.x=P.x;goTown?.();1") if ev("typeof goTown==='function'") else ev("enterTown();1");pg.wait_for_function("()=>__ev(\"Z===TOWN&&MODE==='play'\")&&"+YUK,timeout=240000);pg.wait_for_timeout(1500)
    ev("P.gold=1e7;P.eq.armor.iz95[1][0]=2;P.eq.armor.kan95=[.6,.3];P.eq.armor.pas95=.7;openPanel('inv');1");pg.wait_for_timeout(1200);pg.click('[data-hf95]',timeout=60000);pg.wait_for_timeout(2500)
    if OUT:os.makedirs(OUT,exist_ok=True);pg.screenshot(path=f'{OUT}/hafiza.png')
    a=J("return [document.querySelectorAll('.hf95 li').length,ST.armor,IZ1095.zirh(),P.gold]");pg.click('[data-hfy]',timeout=60000);pg.wait_for_timeout(900);r=J("return [IZ1095.zirh(),ST.armor,P.gold]");ok('yama tıklamayla yapılır ve zırhı sağlamlaştırır',a[0]==6 and r[0]==a[2]+2 and r[1]>a[1] and r[2]<a[3],[a,r])
    pg.click('[data-hft]',timeout=60000);pg.wait_for_timeout(700);r=J("const A=P.eq.armor;return [A.kan95,A.pas95,A.iz95.filter(z=>z[0]===2).length,A.iz95.length]");ok('temizlik kanı, pası ve isi alır, ötekiler kalır',r==[[0,0],0,0,5],r)
    r=J("return [tipHTML(P.eq.armor).includes('hf95p'),YUZEY1095.U.uN95.value]");ok('eşya ayrıntısında yazar, beden 5 iz çizer',r==[True,5],r)
    # --- kalıcılık
    ev("closePanel();save();1");pg.wait_for_timeout(700);ok('sayfa hatası yok',not js,js[:3])
    pg.reload(wait_until='domcontentloaded',timeout=120000);pg.wait_for_function("()=>typeof document.querySelector('#bNew')?.onclick==='function'",timeout=120000)
    r=J("SHIP176.pass=1;const d=loadSave()||P;const a=d&&d.eq&&d.eq.armor;return a&&a.iz95||null");ok('yenileyince izler durur',bool(r) and len(r)==5 and sum(z[8] for z in r)==2,r);c.close()
    c,pg,js,ev=ac(b,'&c1095=0');ev("P.eq.armor.iz95=[[1,0,1.3,.15,0,1,null,1,0]];openPanel('inv');1");pg.wait_for_timeout(1200)
    ok('kapalıyken iz yok',ev("!document.querySelector('[data-hf95]')&&!YUZEY1095.U.uN95.value&&!YUZEY1095.S.say") and not js,js[:3]);b.close()
print('hafiza1095:','TEMİZ' if not hata else 'KIRMIZI '+', '.join(hata));sys.exit(1 if hata else 0)
