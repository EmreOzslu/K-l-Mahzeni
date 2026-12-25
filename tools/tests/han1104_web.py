#!/usr/bin/env python3
"""1104 · Han'da bir gece: her gece kurulur ve çözülür, on iki kişi ayaktadır, notlar çelişir, olaylar saatinde olur, karar kayda geçer ve kasabaya döner; ?c1104=0 kapatır.
Kullanım: python3 tools/tests/han1104_web.py [ÇIKTI_KLASÖRÜ]"""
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
def ac(b,q='',w=844,h=390):
    c=b.new_context(viewport={'width':w,'height':h},service_workers='block');c.route('**/*',lambda r:r.continue_() if '127.0.0.1' in r.request.url else r.abort())
    pg=c.new_page();js=[];pg.on('pageerror',lambda e:js.append(str(e)[:200]));pg.on('console',lambda m:js.append(m.text[:200]) if 'WebGLProgram' in m.text or '1104' in m.text else None)
    pg.add_init_script("localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km2set',JSON.stringify({q:'high',sound:false,k21cin:false,lang:'tr'}));")
    pg.goto(f'http://127.0.0.1:{srv.server_port}/index.html?lang=tr'+q,wait_until='domcontentloaded',timeout=120000);ev=lambda s:pg.evaluate('s=>window.__ev(s)',s)
    pg.wait_for_function("()=>typeof document.querySelector('#bNew')?.onclick==='function'",timeout=120000)
    ev("SHIP176.pass=1;intro27Start=d=>{d&&d();return true};startGame(newPlayer('sovalye','QA',0),true);1")
    pg.wait_for_function("()=>__ev(\"!!P?.rig&&MODE==='play'\")&&"+YUK,timeout=240000)
    ev("FGOV.grace=Infinity;document.querySelectorAll('#kmnew,#s1intro,#dly5,.modal,#w4intro,#atl7,.xdoor').forEach(x=>x.remove());1");return c,pg,js,ev
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'],executable_path=os.getenv('KM_CHROME') or None)
    def jj(ev):return lambda s:json.loads(ev('JSON.stringify((()=>{'+s+'})())'))
    HAZ="P.lvl=30;P.maxFloor=30;calcStats();P.hp=ST.maxHp;YER1097.S.bek=9999;DIVAN1099.S.bek=9999;window.IH=s=>{const z=Z;for(let i=0;i<s*20&&Z===z;i++)SALON1104.tik(z,.05);return 1;};window.COZ=(g,x)=>{const H=HAN1104;for(let i=0;i<H.N;i++)for(const w of['ys','k'])H.sor(g,i,w);const o=[];for(let t=0;t<9&&!g.coz;t++){const n=g.n.filter(q=>!q.e);let p=null;for(const a of n)for(const b of n)if(!p&&a!==b&&a.s===x&&H.celis(g,a,b))p=[a,b];if(!p)break;const r=H.yuz(g,x,p[0],p[1]);if(!r)break;o.push(r.k);}return o;};1"
    c,pg,js,ev=ac(b);J=jj(ev);pg.wait_for_timeout(1500);ev(HAZ)
    r=J("""const H=HAN1104;let bos=0,coz=0,yal=0,ac=0,ust=0;const X=new Set();for(let t=1;t<=300;t++){const g=H.gece(t*7919);if(!g){bos++;continue;}X.add(g.X);yal+=g.yal.length;ac+=g.doga==='ac'?1:0;if(COZ(g,g.X).pop()==='coz')coz++;ust=Math.max(ust,g.dk);}return[bos,coz,yal/300,ac,X.size,ust]""")
    ok('üç yüz gece de kurulur ve notlarla çözülür; herkes kuyudan gelen olabilir',r[0]==0 and r[1]==300 and r[2]==2 and 60<r[3]<240 and r[4]>=9 and r[5]<=480,r)
    r=J("""const H=HAN1104;let bozuk=0,saf=0;for(let t=1;t<=120;t++){const g=H.gece(t*104729);for(let i=0;i<H.N;i++)for(const w of['ys','k'])H.sor(g,i,w);for(let s=0;s<H.N;s++){if(s===g.X||g.yal.includes(s))continue;const a=g.n.filter(q=>q.s===s);if(H.celis(g,a[0],a[1]))bozuk++;saf++;}}return[bozuk,saf]""")
    ok('doğru söyleyenin iki sözü birbirini tutar',r[0]==0 and r[1]>900,r)
    # --- sahne
    ev("KONUS1104.kizak();1");r=J("const i=KONUS1104.S.im;i.act();return[TOWN.inter.includes(i),!!KONUS1104.S.me.parent,PANEL,document.querySelector('#panel [data-hn=bin]').disabled]");ok('kasabada kar kızağı durur, pencere açılır',r==[True,True,'x',False] or (r[0] and r[1] and r[2] and not r[3]),r)
    ev("closePanel();SALON1104.gir(77);1");pg.wait_for_function("()=>__ev(\"Z.ara940==='han1104'&&!!Z.an&&Z.an.t>0\")",timeout=60000);pg.wait_for_timeout(500)
    r=J("IH(2);const a=Z.an;return[a.K.length,a.K.every(q=>q.r.B760&&q.g.parent),Z.enemies.length,a.K.every(q=>[0].includes(Z.grid[(q.z|0)*Z.W+(q.x|0)])||q===a.sg),Z.name,SALON1104.S.err,Z.inter.filter(i=>/ · /.test(i.label||'')).length]")
    ok('on iki kişi kasaba bedeniyle ayakta, düşman yok, kimse eşyanın içinde değil',r[0]==12 and r[1] and r[2]==0 and r[3] and r[4]=='Yol Hanı' and r[5] is None,r)
    if OUT:pg.wait_for_timeout(600);pg.screenshot(path=f'{OUT}/han.png')
    ev("KONUS1104.kisi(4);1");pg.wait_for_timeout(400)
    for k in ('ys','k'):pg.click(f'#panel [data-hn=sor][data-k={k}]');pg.wait_for_timeout(150)
    r=J("const g=Z.an.g;return[g.n.length,g.dk,document.querySelector('#panel blockquote').textContent.length>10]");ok('soru sorulur, not düşer, dakika harcanır',r[0]==2 and r[1]==20 and r[2],r)
    KUT="const p=document.querySelector('#panel .hn'),R=p.getBoundingClientRect(),B=[...p.querySelectorAll('button')].map(b=>b.getBoundingClientRect());return[Math.round(R.left),Math.round(Math.max(R.right,...B.map(q=>q.right))),innerWidth,Math.round(Math.min(...B.map(q=>q.height),99)),[...p.querySelectorAll('*')].filter(e=>e.clientWidth&&e.scrollWidth>e.clientWidth+2).length]"
    ev("for(const i of[5,6,0,7])for(const w of['ys','k'])HAN1104.sor(Z.an.g,i,w);KONUS1104.hamle('yuz');1");pg.wait_for_timeout(300)
    for ad,w,h in (('yatay',844,390),('dik',390,844)):
        pg.set_viewport_size({'width':w,'height':h});pg.wait_for_timeout(900);r=J(KUT);ok(f'not seçme penceresi sığar: {ad} telefon',r[0]>=0 and r[1]<=r[2] and r[3]>=44 and r[4]==0,r)
        if OUT:pg.screenshot(path=f'{OUT}/{ad}.png')
    pg.set_viewport_size({'width':844,'height':390});pg.wait_for_timeout(600)
    r=J("const g=Z.an.g,b=g.n.filter(q=>q.s===0),K=KONUS1104;K.kisi(0);K.hamle('yuz');K.hamle('not',g.n.indexOf(b[0]));K.hamle('not',g.n.indexOf(b[1]));const d=g.dk,y=K.hamle('soyle');return[y,!!g.kus[0],g.dk-d,HAN1104.sor(g,0,'n')]");ok('yanlış yüzleşme o kişiyi susturur',r[0] and r[1] and r[2]==20 and not r[3],r)
    r=J("const g=Z.an.g,o=COZ(g,g.X);return[o,g.coz,!!HAN1104.sonSoz(g)]");ok('ilk çelişkide yolu değiştirir, ikincisinde susar',r[0]==['ikinci','coz'] and r[1]==1 and r[2],r)
    ev("closePanel();Z.an.g.dk=95;IH(1);1");r=J("return[Z.an.iz?Z.an.iz.visible:false,HAN1104.bak(Z.an.g,'i'),Z.inter.includes(Z.an.ii)]");ok('23.30 sonrası izler örtülür',not r[0] and not r[1] and not r[2],r)
    ev("Z.an.g.dk=245;IH(.6);1");r=J("const s=Z.an.sn;IH(6);return[s,Z.an.sn,HAN1104.sor(Z.an.g,3,'c')]");ok('02.00 ışıklar söner ve geri gelir, çizmeler kurur',r[0]<.2 and r[1] is None and not r[2],r)
    ev("Z.an.g.dk=480;1")
    for _ in range(20):
        if J("IH(4);return !!PANEL"):break
        pg.wait_for_timeout(120)
    r=J("return[Z.an.ol,!!document.querySelector('#panel .hn-ad'),document.querySelector('#panel [data-hn=ver]').disabled]");ok('06.00 karar ister',r==[5,True,True],r)
    r=J("const K=KONUS1104,g=Z.an.g,p=P.gold;K.hamle('k',g.X);K.hamle('e','sus');K.hamle('ver');const n=P.k1104.n;K.hamle('ver');return[P.k1104.d.length,P.k1104.n===n,P.gold>p,HAN1104.kalan(),PERSIST.includes('k1104')]");ok('karar bir kez işlenir, kayda geçer',r==[1,True,True,3,True],r)
    if OUT:pg.wait_for_timeout(300);pg.screenshot(path=f'{OUT}/son.png')
    ev("KONUS1104.hamle('don');1");pg.wait_for_function("()=>__ev('Z===TOWN')",timeout=60000);pg.wait_for_timeout(900);r=J("return[P.hp>0,SALON1104.S.err,SALON1104.S.z,TOWN.inter.filter(i=>/1104 /.test(i.label||'')).length,renderer.info.memory.geometries]");ok('kasabaya temiz döner',r[0] and r[1] is None and r[2] is None and r[3]==0,r);g0=r[4]
    ev("P.k1104=null;SALON1104.gir(1234);1");pg.wait_for_function("()=>__ev(\"Z.ara940==='han1104'&&!!Z.an&&Z.an.t>0\")",timeout=60000)
    r=J("const g=Z.an.g;return[g.doga,HAN1104.bitti(g,-1,'yok').b[0]]");ev("SALON1104.cik(Z);1");pg.wait_for_function("()=>__ev('Z===TOWN')",timeout=60000);pg.wait_for_timeout(900);r+=J("return[renderer.info.memory.geometries]");ok('kimse gösterilmeden de biter, ikinci gece ağ sızdırmaz',r[2]-g0<40,[g0,r])
    ok('konsol temiz',not js,js[:4]);c.close()
    c,pg,js,ev=ac(b,'&c1104=0');J=jj(ev);pg.wait_for_timeout(1500);r=J("KONUS1104.kizak();return[HAN1104.on(),TOWN.inter.some(i=>i.kind==='kizak1104'),SALON1104.gir(5)]");ok('?c1104=0: kızak ve han yok',r==[False,False,False],r);ok('kapalıyken konsol temiz',not js,js[:4]);c.close();b.close()
print('TEMİZ' if not hata else 'HATA: '+', '.join(hata));sys.exit(1 if hata else 0)
