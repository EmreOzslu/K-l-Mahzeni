#!/usr/bin/env python3
"""1094 · Kaledeki katil: her vaka tek çözümlü kurulur, kanıt ve ifade doğru çıkar, asılan masum da olsa oyun aynı şeyi söyler, katil geri döner; ?c1094=0 kapatır.
Kullanım: python3 tools/tests/katil1094_web.py [ÇIKTI_KLASÖRÜ]"""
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
    pg=c.new_page();js=[];pg.on('pageerror',lambda e:js.append(str(e)[:200]));pg.on('console',lambda m:js.append(m.text[:200]) if 'WebGLProgram' in m.text or '1094' in m.text else None)
    pg.add_init_script("localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km2set',JSON.stringify({q:'high',sound:false,k21cin:false,lang:'tr'}));")
    pg.goto(f'http://127.0.0.1:{srv.server_port}/index.html?lang=tr'+q,wait_until='domcontentloaded',timeout=120000);ev=lambda s:pg.evaluate('s=>window.__ev(s)',s)
    pg.wait_for_function("()=>typeof document.querySelector('#bNew')?.onclick==='function'",timeout=120000)
    ev("SHIP176.pass=1;intro27Start=d=>{d&&d();return true};startGame(newPlayer('sovalye','QA',0),true);1")
    pg.wait_for_function("()=>__ev(\"!!P?.rig&&MODE==='play'\")&&"+YUK,timeout=240000)
    ev("FGOV.grace=Infinity;document.querySelectorAll('#kmnew,#s1intro,#dly5,.modal,#w4intro,#atl7,.xdoor').forEach(x=>x.remove());1");return c,pg,js,ev
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'],executable_path=os.getenv('KM_CHROME') or None)
    c,pg,js,ev=ac(b);J=lambda s:json.loads(ev('JSON.stringify((()=>{'+s+'})())'))
    # --- kurucu: her vakada çözüm tek, kanıta uyan en az iki kişi, yalancı iki kişi
    r=J("P.maxFloor=30;P.lvl=20;const V=KATIL1094,O=[];let ayn=new Set();for(let i=0;i<2000;i++){const v=V.kur(Math.imul(i+1,2654435761)>>>0),c=v&&V.coz(v);if(!v||c.tek.length!==1||c.tek[0]!==v.k||c.yalan.length!==2||!c.yalan.includes(v.e)||c.uyan.length<2||v.s[v.k].gos===v.k||new Set([v.kt,v.w,...v.s.map(q=>q.n)]).size!==8)O.push(i);if(v)ayn.add(v.kt+v.s[v.k].n);}return [O.slice(0,4),ayn.size]")
    ok('2000 vakanın hepsi tek çözümlü ve birbirinden ayrı',r[0]==[] and r[1]>900,r)
    r=J("const V=KATIL1094,E=V.ek;return [E('Siv','i'),E('Gyda','in'),E('Torge','e'),E('Koll','le'),E('Runa','le'),E('Hauk','den')]");ok('ad ekleri doğru',r==['Siv’i','Gyda’nın','Torge’ye','Koll’la','Runa’yla','Hauk’tan'],r)
    r=J("const V=KATIL1094,O=[];let en=0;for(let t=0;t<60;t++){const v=V.kur(t*77773+5);for(const k of ['yara','boy','iz'])O.push(...V.bulgu(v,k));for(let i=0;i<6;i++)for(const k of ['nerede','ilgi','kim','yuz'])O.push(...V.yanit(v,i,k));}return [O.length,O.filter(x=>typeof x!=='string'||/undefined|null|NaN|[$][{]|  |[\u2013\u2014]/.test(x)).slice(0,4)]");ok('bütün sözler dolu',r[0]>3000 and r[1]==[],r)
    # --- gerçek gün yolu
    r=J("const V=KATIL1094;CK1078.rec();P.k1094=null;P.halk721=null;const n0=HK29.list.length;let g=0;while(!V.rec().d&&g++<60)CK1078.tik();YER1094.kur();const v=V.rec().d;return [!!v,g,!!YER1094.S.ceset,P.halk721.olu.some(o=>o.n===v.kt&&o.k94===1),HK29.list.some(o=>o.n===v.kt),YER1094.S.err,v.t]");ok('gün işleyince vaka açılır, kurban kaleden eksilir',r[0] and r[2] and r[3] and not r[4] and r[5] is None and r[6]==6,r)
    # --- soruşturma: pencere ve gerçek tıklama
    ev("(()=>{const p=YER1094.S.p;P.x=p.x+1;P.z=p.z+1.8;P.tx=null;YER1094.S.im.act();})();1");pg.wait_for_timeout(900);pg.click('[data-kt="bak"]',timeout=60000);pg.wait_for_timeout(300);pg.click('[data-kti="2"]',timeout=60000);pg.wait_for_timeout(300);pg.click('[data-ktsor="nerede"]',timeout=60000);pg.wait_for_timeout(300);pg.click('[data-kt="isaret"]',timeout=60000);pg.wait_for_timeout(300)
    r=J("const v=KATIL1094.rec().d;return [v.gor,v.sor[2],v.not[2],document.querySelectorAll('.kt94k dd').length]");ok('pencere: incele, sor, işaretle',r==[1,['nerede'],1,1],r)
    if OUT:os.makedirs(OUT,exist_ok=True);pg.screenshot(path=f'{OUT}/defter.png')
    r=J("const V=KATIL1094,v=V.rec().d,m=[0,1,2,3,4,5].find(i=>i!==v.k&&i!==v.e);V.sor(m,'nerede');V.sor(m,'yuz');const t0=V.tanik();V.sor(v.e,'nerede');V.sor(v.e,'yuz');const y=V.sor(v.k,'yuz');return [v.s[m].b,V.sor(m,'kim')[1],t0,!!V.tanikSor(),v.s[v.k].b,/kanıtlayamam/i.test(y[0]),v.s[v.e].b]");ok('boş suçlama küstürür, yalancı çözülür, tanık ancak o zaman konuşur',r[0]==1 and 'nothing left' in r[1] and r[2] is None and r[3] and r[4]==0 and r[5] and r[6]==0,r)
    r=J("closePanel();const V=KATIL1094,v=V.rec().d,o={n:v.s[v.k].n,title:'x',k:1,kind:'work',job:'avci',trait:'yorgun'};show29(o,'a');const b=document.querySelector('[data-kt94]'),a=!!b;b&&b.click();return [a,PANEL,XK,DEFTER1094.S.i===v.k]");ok('konuşma kartından deftere geçilir',r==[True,'x','katil1094',True],r)
    # --- karar: masum da olsa söz aynı, ödül aynı; katil geri gelir
    r=J("const V=KATIL1094,r=V.rec(),v=r.d,m=[0,1,2,3,4,5].find(i=>i!==v.k),K=v.s[v.k].n,A=v.s[m].n;closePanel();V.ver(m);YER1094.kur();const d=!!YER1094.S.dar;V.geri();YER1094.kur();const d2=!!YER1094.S.dar;V.ver(m);const g=P.gold;CK1078.tik();YER1094.kur();const od=P.gold-g;window.K94=K;return [d,d2,!!YER1094.S.dar,r.d,r.eski.length,r.eski[0].as===A,r.kac.n===K,P.halk721.olu.some(o=>o.n===A&&o.k94===2),od]");ok('isim verilir, geri alınır, asılır; darağacı kurulup kalkar',r[:2]==[True,False] and r[2] is False and r[3] is None and r[4]==1 and r[5] and r[6] and r[7] and r[8]>0,r)
    r=J("const V=KATIL1094,f=h=>{const v=V.kur(909);V.rec().d=v;v.g=1;const y=[];const _m=msg,_y=CK1078.yaz;const g=P.gold;V.as(h?v.k:[0,1,2,3,4,5].find(i=>i!==v.k));const G=P.gold-g;P.halk721.olu.pop();return G;};const kc=V.rec().kac;const a=f(1),b=f(0);V.rec().kac=kc;V.rec().eski.length=1;return [a,b,JSON.stringify(V.rec().eski)]");ok('doğru ile yanlışın ödülü aynı, kayıt doğruyu yazmaz',r[0]==r[1]>0 and not re.search('hak|dogru|yanl',r[2]),r)
    r=J("const V=KATIL1094,r=V.rec();r.d=null;let g=0;while(!r.d&&g++<200)CK1078.tik();const v=r.d;return [!!v,v&&v.s[v.k].n===window.K94,r.no]");ok('yanlış asılınca gerçek katil bir daha vurur',r==[True,True,2],r)
    r=J("const V=KATIL1094,r=V.rec(),v=r.d,h=v.s[v.s[v.k].gos].n;for(let i=0;i<6;i++)CK1078.tik();return [r.d,r.eski[r.eski.length-1].as===h]");ok('süre dolunca Konsey dedikodunun adamını asar',r==[None,True],r)
    # --- kalıcılık
    ev("KATIL1094.basla(9,Math.random);KATIL1094.sor(3,'ilgi');window.K94V=KATIL1094.rec().d.kt;save();1");kt=ev("window.K94V");pg.wait_for_timeout(700);ok('sayfa hatası yok',not js,js[:3])
    pg.reload(wait_until='domcontentloaded',timeout=120000);pg.wait_for_function("()=>typeof document.querySelector('#bNew')?.onclick==='function'",timeout=120000)
    r=J("SHIP176.pass=1;const d=loadSave()||P;return d&&d.k1094||null");ok('yenileyince dosya durur',bool(r) and r['d']['kt']==kt and r['d']['sor'].get('3')==['ilgi'],r and [r['d'] and (r['d']['kt'],r['d']['sor']),kt,r['no'],len(r['eski'])]);c.close()
    c,pg,js,ev=ac(b,'&c1094=0');ev("P.maxFloor=30;CK1078.rec();for(let i=0;i<30;i++)CK1078.tik();1");pg.wait_for_timeout(1200)
    ok('kapalıyken iz yok',ev("!P.k1094?.d&&!YER1094.S.ceset&&!XP.katil1094") and not js,js[:3]);b.close()
print('katil1094:','TEMİZ' if not hata else 'KIRMIZI '+', '.join(hata));sys.exit(1 if hata else 0)
