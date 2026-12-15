"""593 panel düzeni sondası: 3 görünümde HUD üst kümesi ve panellerin iskeletini, ölçülerini ve dokunma hedeflerini metin olarak yazar.
Kullanım: python3 tools/tests/duzen593.py [ac|kapa|ikisi]  (KM_CHROMIUM ile tarayıcı yolu)."""
import os, sys, json
from pathlib import Path
from playwright.sync_api import sync_playwright
MODE_ARG=sys.argv[1] if len(sys.argv)>1 else 'ikisi'
html=(Path(__file__).resolve().parents[2]/'index.html').read_text()
end=html.rfind('})();');html=html[:end]+"window.qa593=s=>eval(s);"+html[end:]
url='http://127.0.0.1:37593/?lang=tr'
opt={'args':['--no-sandbox','--no-zygote','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}
for k in ('KM_CHROMIUM','KM_CHROME'):
 if os.getenv(k):opt['executable_path']=os.environ[k]
UA='Mozilla/5.0 (Linux; Android 14; Pixel 7) AppleWebKit/537.36 Chrome/130.0.0.0 Mobile Safari/537.36'
VIEWS=[('yatay',851,393,True),('kucuk',740,360,True),('dikey',393,851,True),('masa',1366,768,False)]
PANELS=[('inv',None),('set',None),('pas','tree'),('pas','char'),('net',None),('skills',None)]
SKEL=r"""(sel)=>{const root=document.querySelector(sel);if(!root)return {yok:1};const W=innerWidth,H=innerHeight,lines=[];let small=[],over=[];
const vis=e=>{const s=getComputedStyle(e);return s.display!=='none'&&s.visibility!=='hidden'&&+s.opacity>0.05};
const walk=(e,d)=>{if(lines.length>140||!vis(e))return;const r=e.getBoundingClientRect();if(r.width*r.height<120&&d>1)return;
 const id=e.id?'#'+e.id:'';const c=typeof e.className==='string'&&e.className.trim()?'.'+e.className.trim().split(/\s+/).slice(0,3).join('.'):'';
 const t=(e.children.length?'':(e.textContent||'').trim().slice(0,24));
 lines.push(' '.repeat(d)+e.tagName.toLowerCase()+id+c+` [${r.x|0},${r.y|0},${r.width|0}x${r.height|0}]`+(t?' "'+t+'"':''));
 if(e.scrollWidth>e.clientWidth+2&&getComputedStyle(e).overflowX==='visible')over.push(id+c);
 if(d<7)for(const k of e.children)walk(k,d+1)};
walk(root,0);
for(const b of root.querySelectorAll('button,[data-act],[data-tab],input,select')){if(!vis(b))continue;const r=b.getBoundingClientRect();if(r.width<1)continue;
 if(Math.min(r.width,r.height)<36)small.push((b.id||b.className||b.tagName).toString().slice(0,30)+':'+(r.width|0)+'x'+(r.height|0));
 if(r.right>W+1||r.bottom>H+1||r.x<-1||r.y<-1)over.push('ekran-disi:'+(b.textContent||b.id).trim().slice(0,20))}
return {W,H,lines,small:small.slice(0,40),nSmall:small.length,over:over.slice(0,20)}}"""
def run(flag):
 with sync_playwright() as w, w.chromium.launch(**opt) as b:
  for name,wd,ht,phone in VIEWS:
   ua=UA if phone else 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/130.0.0.0 Safari/537.36'
   with b.new_context(viewport={'width':wd,'height':ht},has_touch=phone,is_mobile=phone,user_agent=ua,service_workers='block') as c:
    c.route('**/*',lambda r:r.fulfill(body=html,content_type='text/html; charset=utf-8') if r.request.url==url else r.abort())
    c.route_web_socket('**/*',lambda _:None)
    p=c.new_page();err=[];p.on('pageerror',lambda e:err.append(str(e)[:200]))
    p.add_init_script("localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km2set',JSON.stringify({q:'low',sound:false,shake:true,duzen593:%s}));const raf=requestAnimationFrame.bind(window);window.requestAnimationFrame=cb=>cb.name==='loop'?0:raf(cb);"%('true' if flag else 'false'))
    if phone:p.add_init_script('window.KMAndroid={setOrientation(){},vibrate(){},systemLocales(){return "tr-TR"}}')
    ev=lambda s:p.evaluate('s=>qa593(s)',s)
    def boot():
     p.goto(url,wait_until='domcontentloaded',timeout=60000);p.wait_for_function("typeof qa593==='function'",timeout=60000)
     ev("""for(const e of document.querySelectorAll(GSEL+',#startO,#slotO,#cmdO,#atl7'))if(e.id!=='panel')e.style.setProperty('display','none','important');
      MODE='play';P=newPlayer('sovalye','QA');for(let i=0;i<14;i++){try{P.bag.push(makeGear(5,i%4))}catch(e){}}Z=TOWN;{const u=document.createElement('div');u.id='kmBrorestRoster';u.style.cssText='position:fixed;z-index:50;top:max(0px,calc(env(safe-area-inset-top) - 16.5px));right:calc(max(8px,env(safe-area-inset-right)) + clamp(68px,17vmin,116px) + 38.7px)';u.innerHTML='<button id=kmBrorestToggle style=width:44px;height:44px>B</button><span id=kmBrorestBadge>3</span>';document.body.append(u)};document.querySelector('#hud').classList.remove('hide');hudLayout();true""")
    boot()
    p.wait_for_timeout(400)
    print(f'\n##### {name} {wd}x{ht} duzen593={flag} body={ev("document.body.className")[:160]}')
    hud=p.evaluate(SKEL,'#hud');print('--- HUD (ust kume) small=',hud.get('nSmall'),hud.get('small')[:12],'over=',hud.get('over'))
    for l in hud.get('lines',[])[:70]:print(l)
    print('body-ek:',ev("JSON.stringify([...document.querySelectorAll('#kmBrorestRoster,#drwb10,#mmw')].map(e=>{const r=e.getBoundingClientRect();return e.id+':'+[r.x,r.y,r.width,r.height].map(Math.round)}))"))
    rr=p.evaluate("""()=>{const r=document.querySelector('#kmRotate87');return r?getComputedStyle(r).display:'-'}""");print('rotate87:',rr)
    for kind,tab in PANELS:
     try:
      ev(f"closePanel();openPanel('{kind}'{','+repr(tab) if tab else ''});true");p.wait_for_timeout(350)
      if kind=='inv':ev("try{const it=P.bag[2];if(it){SEL={from:'bag',i:2};renderPanel()}}catch(e){};true");p.wait_for_timeout(200)
      s=p.evaluate(SKEL,'#panel')
      print('kutular:',ev("JSON.stringify([...document.querySelectorAll('#pBody>*,#pBody .inv5>*,#panel>.ph>*')].filter(e=>e.offsetParent||getComputedStyle(e).position==='fixed').map(e=>{const r=e.getBoundingClientRect();return (e.id||e.className||e.tagName).toString().slice(0,18)+':'+[r.x,r.y,r.width,r.height].map(Math.round)+(e.scrollHeight>e.clientHeight+2?'/k'+e.scrollHeight:'')}))"))
      print('attr:',ev("(()=>{const a=document.querySelector('#panel');return a?[a.dataset.k02,a.dataset.d593,a.className].join('|'):'-'})()"))
      print(f'--- PANEL {kind}/{tab} small={s.get("nSmall")} {s.get("small")[:15]} over={s.get("over")}')
      for l in s.get('lines',[]):print(l)
     except Exception as e:
      print('PANEL HATA',kind,str(e)[:200])
      if 'qa593' in str(e):
       try:boot();p.wait_for_timeout(300);print('  sayfa yeniden kuruldu')
       except Exception as e2:print('  kurulamadi',str(e2)[:120])
    print('pageerror:',err[:5])
if 'duzen593' not in html:MODE_ARG='kapa'
if MODE_ARG in('kapa','ikisi'):run(False)
if MODE_ARG in('ac','ikisi'):run(True)
