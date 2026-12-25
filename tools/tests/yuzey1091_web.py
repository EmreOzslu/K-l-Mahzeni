#!/usr/bin/env python3
"""1091 · Yüzeyin bedeli: köyler sırayla gömülür, haber önce gelir, boşaltma üç gün ister ve zanaat bırakır; kül örtüsü kasabada görünür, içeriye ve zindana girmez; ?c1091=0 hepsini kapatır.
Kullanım: python3 tools/tests/yuzey1091_web.py [ÇIKTI_KLASÖRÜ]"""
import sys,os,io,json,functools,http.server,threading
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
    pg=c.new_page();js=[];pg.on('pageerror',lambda e:js.append(str(e)[:200]));pg.on('console',lambda m:js.append(m.text[:200]) if 'WebGLProgram' in m.text or '1091' in m.text or '1078' in m.text else None)
    pg.add_init_script("localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km2set',JSON.stringify({q:'high',sound:false,k21cin:false,lang:'tr'}));")
    pg.goto(f'http://127.0.0.1:{srv.server_port}/index.html?lang=tr'+q+'&c1078=1&c1100=1&c1105=1',wait_until='domcontentloaded',timeout=120000);ev=lambda s:pg.evaluate('s=>window.__ev(s)',s)
    pg.wait_for_function("()=>typeof document.querySelector('#bNew')?.onclick==='function'",timeout=120000)
    ev("SHIP176.pass=1;intro27Start=d=>{d&&d();return true};startGame(newPlayer('sovalye','QA',0),true);1")
    pg.wait_for_function("()=>__ev(\"!!P?.rig&&MODE==='play'\")&&"+YUK,timeout=240000)
    ev("FGOV.grace=Infinity;document.querySelectorAll('#kmnew,#s1intro,#dly5,.modal,#w4intro,#atl7,.xdoor').forEach(x=>x.remove());1");return c,pg,js,ev
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'],executable_path=os.getenv('KM_CHROME') or None)
    c,pg,js,ev=ac(b);J=lambda s:json.loads(ev('JSON.stringify((()=>{'+s+'})())'))
    # --- köyler: kare döngüsünden bağımsız gün
    SIF="const r=P.k1078={v:1,g:0,s:7,sk:0,ol:[],ok:0};P.maxFloor=1;P.floor=1;const in_=f=>{P.floor=f;P.maxFloor=Math.max(P.maxFloor,f);CK1078.tik();};"
    r=J(SIF+"const L=[];for(let f=2;f<=12;f++){in_(f);L.push(YUZ1091.rec().k[0].d);}return [L,YUZ1091.rec().o,P.k1078.ofk,EKO1078.rec().b[1][2],YUZ1091.rec().k[1].d]")
    ok('haber önce gelir, sonra köy gömülür',r[0][0]==0 and 1 in r[0] and r[0].index(1)<r[0].index(4) and r[0].index(4)-r[0].index(1)>=3 and r[0][-1]==4,r)
    r=J(SIF+"for(let f=2;f<=6;f++)in_(f);P.gold=1e9;const Z0=Z;const o=YUZ1091.yap('bosalt',0),a=YUZ1091.rec().k[0].d;for(let i=0;i<4;i++)in_(3+i%2);const q=YUZ1091.rec().k[0];return [o,a,q.d,P.k1078.ol.some(e=>/Kırk bir anahtar/.test(e[1]))]")
    ok('boşaltılan köy üç günde varır',r==[True,2,3,True],r)
    r=J(SIF+"for(let f=2;f<=8;f++)in_(f);P.gold=1e9;YUZ1091.yap('bosalt',0);for(let f=9;f<=11;f++)in_(f);const q=YUZ1091.rec().k[0];return [q.d,q.olu]")
    ok('yoldayken inilirse yarısı kalır',r[0]==5 and r[1]>0,r)
    r=J(SIF+"P.gold=1e9;YUZ1091.yap('perde',0);const t=YUZ1091.yap('perde',0);for(let f=2;f<=14;f++)in_(f);return [t,YUZ1091.rec().k[0].d,YUZ1091.esik(0)]")
    ok('perde on kat kazandırır, bir kez örülür',r[0] is False and r[1]<4 and r[2]==19,r)
    r=J(SIF+"P.gold=0;return YUZ1091.yap('bosalt',0)");ok('parasız olmaz',r is False)
    r=J("P.k1078={v:1,g:0,s:7,sk:0,ol:[],ok:0};P.maxFloor=60;P.floor=60;const y=YUZ1091.rec();return y.k.map(q=>[q.d,q.es||0])")
    ok('eski kayıt suçlanmadan başlar',r[0]==[4,1] and r[3]==[0,0],r)
    # yüz gün: hiçbir gidişte kale tek başına bu yüzden çökmesin
    r=J("const O=[];for(const s of [3,11,29,57]){P.k1078={v:1,g:0,s,sk:0,ol:[],ok:0};P.maxFloor=1;P.floor=1;let kit=0;for(let i=0;i<150;i++){if(i%2===0){P.floor=P.maxFloor=1+i/2|0;}else P.floor=Math.max(1,P.maxFloor-3);CK1078.tik();if(P.k1078.amb<20)kit++;}O.push([kit,Math.round(P.k1078.amb),Math.round(P.k1078.kul),YUZ1091.rec().k.map(q=>q.d).join('')]);}return O")
    ok('75 kat ilgisiz oyunda da kıtlık sürekli değil',all(x[0]<120 for x in r),r)
    # --- örtü
    K={}
    for ad,k in (('az',6),('cok',94)):
        ev(f"P.k1078={{v:1,g:0,s:7,sk:0,ol:[],ok:0}};P.maxFloor=P.floor=1;KAL1078.rec();P.k1078.kul={k};P.k1078.mev=1;P.x=30;P.z=44;ORTU1091.S.z=null;1");pg.wait_for_timeout(3500);im=Image.open(io.BytesIO(pg.screenshot())).convert('RGB').crop((150,280,750,410))
        if OUT:os.makedirs(OUT,exist_ok=True);im.save(f'{OUT}/{ad}.png')
        K[ad]=im
        if ad=='az':ok('kül azken örtü yok',ev("ORTU1091.U.value.x")==0);pg.wait_for_timeout(1500);K['az2']=Image.open(io.BytesIO(pg.screenshot())).convert('RGB').crop((150,280,750,410))
    # ortalama parlaklık fenerin titremesiyle oynar: açılan pikselin payı, aynı durumun iki karesindeki payla karşılaştırılır
    pay=lambda a,b:sum(1 for x,y in zip(a.convert('L').tobytes(),b.convert('L').tobytes()) if y-x>9)/(600*130)
    n0,n1=pay(K['az'],K['az2']),pay(K['az'],K['cok']);ok('külde zemin ağarır',n1>.15 and n1>n0*2,[round(n0,3),round(n1,3)])
    ok('gökten kül iner',ev("GOK902.S.k")in('kul','') and ev("ORTU1091.S.kis")is True,ev("GOK902.S.k"))
    r=J("const d=ORTU1091.S;return [d.n,d.err,KB21.filter(b=>b.r).length]");ok('malzemeler yamalı',r[0]>40 and r[1] is None and r[2]>5,r)
    ev("DEF1078.ac('yuzey');1");pg.wait_for_timeout(600);ok('panel: altı köy ve ufuk',ev("document.querySelectorAll('.ck8yz article').length")==6 and ev("!!document.querySelector('.yz9u svg')"))
    if OUT:pg.screenshot(path=f'{OUT}/panel.png')
    ev("closePanel&&closePanel();enterFloor(3);1")
    pg.wait_for_function("()=>__ev(\"Z&&Z.kind==='dungeon'&&MODE==='play'\")&&"+YUK,timeout=240000);pg.wait_for_timeout(1500);ok('zindana sızmaz',ev("ORTU1091.U.value.x")==0 and ev("ORTU1091.U.value.y")==0)
    ok('sayfa hatası yok',not js,js[:3]);c.close()
    c,pg,js,ev=ac(b,'&c1091=0');ev("CK1078.rec();KAL1078.rec();P.k1078.kul=90;P.maxFloor=P.floor=12;CK1078.tik();DEF1078.ac('kale');1");pg.wait_for_timeout(1500)
    ok('kapalıyken iz yok',ev("ORTU1091.S.n===0&&!P.k1078.yz&&!document.querySelector('[data-ck8=yuzey]')") and not js,js[:3]);b.close()
print('yuzey1091:','TEMİZ' if not hata else 'KIRMIZI '+', '.join(hata));sys.exit(1 if hata else 0)
