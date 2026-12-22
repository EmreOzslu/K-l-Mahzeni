#!/usr/bin/env python3
"""744 · Görseller gelmezken ve geç gelirken oyunda eski tasarım çıkıyor mu? Kullanım: gorsel744_web.py oyun.html çıktı_klasörü [--onc]
--onc: eski sürümde yalnız görüntü alır (kıyas), kural denetlemez."""
import functools,http.server,json,os,sys,threading,time
if sys.argv[1]=='--log':   # görüntüleri küçük JPEG olarak günlüğe yaz (yayın paketi indirilemeyen ortamlar için)
    import base64,glob,io
    from PIL import Image
    for f in sorted(glob.glob(sys.argv[2]+'/*.png'))[:7]:
        i=Image.open(f).convert('RGB');i.thumbnail((915,915));o=io.BytesIO();i.save(o,'JPEG',quality=62);t=base64.b64encode(o.getvalue()).decode()
        for k in range(0,len(t),4000): print('IMG|'+os.path.basename(f)+'|'+t[k:k+4000])
    sys.exit(0)
from playwright.sync_api import sync_playwright
KOK=os.path.abspath(os.path.join(os.path.dirname(__file__),'../..'));HTML=open(sys.argv[1],'rb').read();OUT=sys.argv[2];ONC='--onc' in sys.argv;os.makedirs(OUT,exist_ok=True);hata=[]
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
def ok(ad,v,ek=''):
    print('✔' if v else ('·' if ONC else '✘'),ad,ek,flush=True)
    if not v and not ONC: hata.append(ad)
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=KOK));srv.handle_error=lambda *a:None;threading.Thread(target=srv.serve_forever,daemon=True).start()
GOR="""()=>{const v=e=>{const s=getComputedStyle(e),r=e.getBoundingClientRect();return s.display!=='none'&&s.visibility!=='hidden'&&r.width>2&&r.height>2};
return [...document.querySelectorAll('#pBody button.ic5')].filter(e=>e.children.length&&v(e)).map(b=>[...b.querySelectorAll('svg,.g744-r,[class*=portrait],[class*=picture],[class*=model],.km550-crop')].filter(e=>v(e)&&!e.parentElement.closest('svg')).map(e=>e.tagName==='svg'?(e.closest('.g744-b')?'siluet':'cizim'):'resim').join('+'))}"""
GOVDE="(()=>{const r=P.rig;let eski=0;r.root.traverse(o=>{let p=o,k=0;while(p){if(p.userData?.g744||r.kg170&&(p===r.kg170.s)||p===r.weapon||p===r.shield||p===r.weaponL10||p===r.book2)k=1;if(!p.visible)k=1;p=p.parent;}if(o.isMesh&&!k&&(o.layers.mask&1)&&!/fx|blob|ring|aura/i.test(o.name))eski++;});return{glb:!!r.kg170,siluet:!!r.kgs,eski};})()"
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'],executable_path=os.getenv('KM_CHROMIUM') or None)
    c=b.new_context(viewport={'width':915,'height':422},is_mobile=True,has_touch=True,service_workers='block');kes={'on':True,'n':0}
    def yol(r):
        u=r.request.url
        if '127.0.0.1' not in u: return r.abort()
        if u.split('?')[0].endswith('/index.html'): return r.fulfill(body=HTML,content_type='text/html; charset=utf-8')
        if kes['on'] and any(k in u for k in ('/assets/hero/','/assets/equip547/','/assets/ic12/')): kes['n']+=1;return r.abort()
        return r.continue_()
    c.route('**/*',yol);pg=c.new_page();js=[];pg.on('pageerror',lambda e:js.append(str(e)[:300]))
    pg.add_init_script("try{localStorage.setItem('km2set',JSON.stringify({q:'low',sound:false,k21cin:false,startLoad473:false,lang:'tr'}));localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km_exp77','3')}catch(e){}")
    pg.goto(f'http://127.0.0.1:{srv.server_port}/index.html?lang=tr');ev=lambda s:pg.evaluate('s=>window.__ev(s)',s)
    pg.wait_for_function("()=>typeof document.querySelector('#bNew')?.onclick==='function'",timeout=60000)
    ev("SHIP176.pass=1;intro27Start=d=>{d&&d();return true};1");ev("startGame(newPlayer('sovalye','QA',0),false);1");pg.wait_for_function("()=>__ev(\"!!P?.rig&&MODE==='play'\")",timeout=60000)
    ev("window.IT=['weapon','armor','helm','gloves','boots','ring','amulet','belt'].flatMap((s,i)=>[0,2,4].map(r=>{try{const it=makeGear(9+i*4,r,s);it.unid=false;return it}catch(e){return null}})).filter(Boolean);P.inv.push(...IT);1")
    pg.wait_for_timeout(1500);r=ev(GOVDE);print('ilk',r);ok('model yolda: eski gövde görünmüyor',r['eski']==0,str(r));pg.screenshot(path=OUT+'/1_yolda.png')
    pg.wait_for_timeout(15500);r=ev(GOVDE);ok('model 17 sn gelmedi: siluet duruyor, eski gövde yok',r['eski']==0 and r['siluet'],str(r));pg.screenshot(path=OUT+'/2_gelmedi.png')
    ev("openPanel('inv');1");pg.wait_for_timeout(1200);L=pg.evaluate(GOR);print('çanta',L);ok('resim yok: her gözde yalnız siluet',len(L)>=20 and all(x=='siluet' for x in L),str(set(L)));pg.screenshot(path=OUT+'/3_canta_resimsiz.png')
    kes['on']=False;pg.evaluate("()=>dispatchEvent(new Event('online'))");t=time.time()
    try: pg.wait_for_function("()=>__ev('!!P.rig.kg170')",timeout=50000)
    except Exception: pass
    pg.wait_for_timeout(2500);r=ev(GOVDE);ok('bağlantı döndü: güncel gövde takıldı, siluet kalktı',r['glb'] and not r['siluet'] and r['eski']==0,str(r)+' %.1f sn'%(time.time()-t))
    ev("renderPanel();1") if ONC else None;L=pg.evaluate(GOR);ok('her gözde tek ve güncel resim',len(L)>=20 and all(x=='resim' for x in L),str(L));pg.screenshot(path=OUT+'/4_canta_geldi.png')
    ev("closePanel();1");pg.wait_for_timeout(900);pg.screenshot(path=OUT+'/5_oyun.png')
    B=pg.evaluate("()=>[...document.querySelectorAll('#slots .hs image')].length");print('HUD atlas resmi',B)
    ok('JS hatası yok',not js,str(js[:3]));b.close()
print('gorsel744:','SORUN '+', '.join(hata) if hata else 'temiz');sys.exit(1 if hata else 0)
