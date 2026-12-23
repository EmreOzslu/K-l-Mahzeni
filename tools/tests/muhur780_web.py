#!/usr/bin/env python3
"""780 · Mühür dili kabul testi. Kullanım: muhur780_web.py [cikti] [--sinif=cadi] [--ekran=851x393] [--dil=en] [--masa] [--onc=onceki.html]
Bakılan: 32+ panel hatasız ve MUHUR780 hatasız açılıyor; başlık düğmeleri dokunulur, ekranda ve birbirine binmiyor; etkileşim düğmesi 154 ms (eski 220),
beceri düğmelerine binmiyor, adı ekranda; açıklaması saklanan panel boş kalmıyor; ?m780=0 eski arayüzü geri getiriyor."""
import sys,json,threading,functools,http.server,socketserver,glob,os,time
from pathlib import Path
from playwright.sync_api import sync_playwright
R=Path(__file__).resolve().parents[2];A=[a for a in sys.argv[1:] if not a.startswith('--')];O=dict((a[2:].split('=')+['1'])[:2] for a in sys.argv[1:] if a.startswith('--'))
OUT=Path(A[0] if A else R/'qa_out');OUT.mkdir(exist_ok=True,parents=True)
CLS=O.get('sinif','sovalye');W,H=map(int,O.get('ekran','1366x768' if 'masa' in O else '851x393').split('x'));DIL=O.get('dil','tr');TEL='masa' not in O
UA='Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Mobile Safari/537.36'
PAN=[(n,f"openPanel('{n}')") for n in('inv','skills','set','net')]+[('agac',"openPanel('pas','tree')"),('char',"openPanel('pas','char')")]+[(n,f"openNpc('{n}')") for n in('smith','alch','occ','gam','stash','wp','tier','stab')]+[('x_'+x,f"PTAB=null;XK='{x}';openPanel('x')") for x in 'town board ward wheel codex rune tav seas ench mirror atlas filt clan forge tree kahya s1 tezgah oath armory ach5 ch25 on25 hub26 yk42 rv74 kg518 pazar734'.split()]
class S(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
class T(socketserver.ThreadingTCPServer):allow_reuse_address=True;daemon_threads=True
sv=T(('127.0.0.1',0),functools.partial(S,directory=str(R)));threading.Thread(target=sv.serve_forever,daemon=True).start();U=f'http://127.0.0.1:{sv.server_address[1]}/'
src=(R/'index.html').read_text();e=src.rfind('})();');HTML=src[:e]+'window.Q=s=>eval(s);'+src[e:]
kusur=[]
def bak(ok,ad):
    if not ok:kusur.append(ad);print('✘',ad,flush=True)
BASLIK="""(()=>{const p=document.querySelector('#panel'),o=[];const E=[...p.querySelectorAll('.ph>button,.ph .px,#pTabs>.tab,#pHome149')].filter(e=>e.offsetParent&&getComputedStyle(e).visibility!=='hidden');
 const z=E.map(e=>{const r=e.getBoundingClientRect();return{n:e.id||e.title||e.textContent.trim().slice(0,18),l:r.left,r:r.right,t:r.top,b:r.bottom}});
 for(const q of z){if(q.r-q.l<%d||q.b-q.t<%d)o.push(q.n+' küçük '+Math.round(q.r-q.l)+'x'+Math.round(q.b-q.t));}
 for(let i=0;i<z.length;i++)for(let j=i+1;j<z.length;j++){const a=z[i],b=z[j];if(Math.min(a.r,b.r)-Math.max(a.l,b.l)>6&&Math.min(a.b,b.b)-Math.max(a.t,b.t)>6)o.push(a.n+' × '+b.n);}
 const c=[...p.querySelectorAll('.ph .px,#pX,.ph [aria-label="Kapat"],.ph [aria-label="Close"]')].find(e=>e.offsetParent);if(c){const r=c.getBoundingClientRect();if(r.right>innerWidth+1||r.top<-1||r.left<innerWidth*.6)o.push('kapat yerinde değil');}
 const B=document.querySelector('#pBody');let g=0;for(const n of B.querySelectorAll('*'))if(n.offsetParent&&!n.children.length&&(n.textContent.trim()||n.tagName==='CANVAS'))g++;if(!g&&!B.querySelector('canvas'))o.push('boş gövde');
 return JSON.stringify(o)})()"""%((34,30) if TEL else (24,24))
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=os.environ.get('KM_CHROME') or next(iter(sorted(glob.glob('/opt/pw-browsers/chromium-*/chrome-linux64/chrome'))),None),args=['--use-angle=swiftshader','--enable-unsafe-swiftshader'])
    def ac(ek=''):
        c=b.new_context(viewport={'width':W,'height':H},service_workers='block',**({'has_touch':True,'is_mobile':True,'user_agent':UA,'device_scale_factor':1} if TEL else {}))
        c.route('**/*',lambda r:r.continue_() if r.request.url.startswith(U) else r.abort());p=c.new_page();p.set_default_timeout(150000);err=[];p.on('pageerror',lambda x:err.append(str(x)[:200]))
        yol=U+f'?lang={DIL}{ek}';p.route(yol,lambda r:r.fulfill(body=HTML,content_type='text/html; charset=utf-8'))
        p.add_init_script("localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');Element.prototype.requestFullscreen=()=>Promise.reject('t')")
        p.goto(yol,wait_until='domcontentloaded',timeout=180000);p.wait_for_function("()=>typeof Q==='function'")
        Q=lambda s:p.evaluate('s=>Q(s)',s)
        Q("window.__r=render;render=()=>{};1");Q(f"SHIP176.pass=1;intro27Start=d=>{{d&&d();return true}};startGame(newPlayer('{CLS}','QA',0),true);1")
        p.wait_for_function("()=>Q(\"MODE==='play'&&Z===TOWN\")");p.wait_for_timeout(4000)
        Q("""(()=>{document.querySelectorAll('.modal,#dly5,#s1intro,#kmnew').forEach(x=>x.remove());try{rehEnd96()}catch(e){};P.lvl=14;P.treePts=3;P.gold=18450;P.ifr=1e9;for(let i=0;i<14;i++)try{const g=makeGear(10+i%5,i%5);if(g){g.unid=false;P.inv.push(g)}}catch(e){};calcStats();return 1})()""")
        return p,Q,err,c
    p,Q,err,c=ac()
    if TEL:bak(Q("document.body.classList.contains('hud-mob')"),'telefon düzeni')
    bak(Q("document.body.classList.contains('mh780')"),'dil açık')
    bak(Q("document.querySelectorAll('#damga781 symbol').length")==Q("Object.keys(DAMGA781).length"),'bütün damgalar basılı')
    p.add_style_tag(content='#panel,#panel *{animation:none!important;transition:none!important}')
    t0=time.time();enk=0
    for tur in(0,1):  # ikinci tur: açıklamalar saklı
        for n,js in PAN:
            if tur and n[:2]!='x_' and n not in('smith','tier','occ','stab'):continue
            Q(f"closePanel();{js};1");p.wait_for_timeout(180)
            d=json.loads(Q(BASLIK));enk=max(enk,Q('MUHUR780.S.ms'))
            for x in d:bak(False,f'{n}{"·2" if tur else ""}: {x}')
            if not tur and n in('inv','skills','smith','tier','x_yk42','x_atlas'):p.screenshot(path=str(OUT/f'{CLS}-{W}-{DIL}-{n}.jpg'),type='jpeg',quality=80)
    Q('closePanel();1');bak(Q('MUHUR780.S.err')==0,'MUHUR780 hata sayısı 0');bak(enk<16,f'panel işleme {enk:.1f} ms')
    # etkileşim düğmesi
    r=json.loads(p.evaluate("""s=>Q(s)""","""new Promise(async ok=>{const g=ms=>new Promise(r=>setTimeout(r,ms)),el=document.querySelector('#ctx');const far=()=>{const w=Z.inter.find(i=>/^npc/.test(i.kind));P.x=w.x;P.z=w.z+9;};
      for(const i of Z.inter)i.__h=i.hidden;const D=Z.inter.find(q=>q.kind==='npc');for(const i of Z.inter)i.hidden=i!==D;P.x=D.x;P.z=D.z+20;await g(900);const gizli=el.style.display!=='block';
      const oku=()=>el.getAnimations().filter(a=>!(a instanceof CSSAnimation)&&!(a instanceof CSSTransition));let A=[];
      const ob=new MutationObserver(()=>{if(el.style.display==='block'&&!A.length)setTimeout(()=>{const L=oku();if(!A.length&&L.length)A=L.map(a=>a.effect.getTiming().duration)},0)});ob.observe(el,{attributes:true,attributeFilter:['style']});
      P.x=D.x;P.z=D.z+1.2;for(let i=0;i<200&&el.style.display!=='block';i++)await g(50);await g(300);await Promise.race([Promise.all(oku().map(a=>a.finished.catch(()=>0))),g(8000)]);await g(200);ob.disconnect();
      const R=e=>{const r=e.getBoundingClientRect();return{l:r.left,r:r.right,t:r.top,b:r.bottom}},c=R(el),a=el.querySelector('.an780'),ar=a&&R(a),bin=[];
      for(const id of ['s0','s1','s2','s3','s4','sR','sT','f0','f1','mmw','drwb10']){const e=document.getElementById(id);if(!e||!e.offsetParent&&getComputedStyle(e).position!=='fixed')continue;const q=R(e);if(q.r-q.l<4)continue;for(const [n,k] of [['düğme',c],['ad',ar]])if(k&&Math.min(k.r,q.r)-Math.max(k.l,q.l)>3&&Math.min(k.b,q.b)-Math.max(k.t,q.t)>3)bin.push(n+' × '+id);}
      for(const i of Z.inter)i.hidden=i.__h;ok(JSON.stringify({gizli,A,c,ar,bin,ad:a&&a.textContent,ik:el.querySelector('.dm781')?.dataset.dm,W:innerWidth}))})"""))
    print('etkileşim',json.dumps(r,ensure_ascii=False),flush=True)
    bak(r['gizli'],'uzakta düğme gizli');bak(r['A']==[154],f"belirme süresi 154 ms (ölçülen {r['A']})");bak(r['ad'] and r['ik'],'damga ve ad var')
    if TEL:
        bak(not r['bin'],'binme yok '+str(r['bin']));bak(min(r['c']['r']-r['c']['l'],r['c']['b']-r['c']['t'])>=44,'düğme ≥44 px')
        bak(r['ar'] and r['ar']['r']<=r['W']+1 and r['ar']['l']>=0 and r['ar']['t']>=0,'ad ekranda')
    p.screenshot(path=str(OUT/f'{CLS}-{W}-{DIL}-hud.jpg'),type='jpeg',quality=80)
    bak(not err,'sayfa hatası yok '+str(err[:3]));c.close()
    p,Q,err,c=ac('&m780=0');Q("openPanel('skills');1");p.wait_for_timeout(400)
    bak(not Q("document.body.classList.contains('mh780')") and not Q("document.querySelectorAll('#panel .dm781,#hud .dm781').length"),'?m780=0 eski arayüz');bak(not err,'kapalıyken hata yok '+str(err[:3]));b.close()
print(f'{"✘ %d kusur"%len(kusur) if kusur else "✔ temiz"} · {CLS} {W}x{H} {DIL} · en uzun işleme {enk:.1f} ms · {time.time()-t0:.0f} sn');sys.exit(bool(kusur))
