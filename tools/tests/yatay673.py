"""673 yatay telefon arayüzü: panel kapat-aç oyundan çıkarmaz; çanta/beceri/ayar ve HUD üst bandında çakışma, taşma, küçük düğme yok. Argüman: EN BOY (varsayılan 844 390)"""
import functools,http.server,json,sys,threading
from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[2]
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
OLC="""(sec)=>{const kirp=e=>{let r=e.getBoundingClientRect(),q={l:Math.max(0,r.left),t:Math.max(0,r.top),r:Math.min(innerWidth,r.right),b:Math.min(innerHeight,r.bottom)};
for(let p=e.parentElement;p;p=p.parentElement){const c=getComputedStyle(p);if(+c.opacity<.15)return null;if(c.overflowX!='visible'||c.overflowY!='visible'){const k=p.getBoundingClientRect();q.l=Math.max(q.l,k.left);q.t=Math.max(q.t,k.top);q.r=Math.min(q.r,k.right);q.b=Math.min(q.b,k.bottom);}}return q.r-q.l>3&&q.b-q.t>3?q:null};
const L=[];for(const e of document.querySelectorAll(sec)){if(!e.checkVisibility({checkOpacity:true,checkVisibilityCSS:true,contentVisibilityAuto:true}))continue;const k=kirp(e);if(k)L.push([e,k]);}
const ad=e=>(e.id||String(e.className)||e.tagName).slice(0,24)+' '+(e.textContent||'').trim().slice(0,14),X=[],K=[],D=[];
L.forEach(([a,A],i)=>{const r=a.getBoundingClientRect();if((r.right>innerWidth+2||r.left<-2)&&!a.closest('#pTabs'))D.push(ad(a));if(a.matches('button,summary')&&Math.min(r.width,r.height)<38)K.push(ad(a)+Math.round(r.width)+'x'+Math.round(r.height));
for(const [b,B] of L.slice(i+1)){if(a.contains(b)||b.contains(a))continue;if(Math.min(A.r,B.r)-Math.max(A.l,B.l)>3&&Math.min(A.b,B.b)-Math.max(A.t,B.t)>3)X.push(ad(a)+' × '+ad(b));}});return {cakisma:X,kucuk:K,disari:D}}"""
P_='#panel button,#panel input,#panel summary,#panel h2,#panel h4,#pGold'
HUD='#plate,#mmw,#gold,#social609,#drwb10,#banner.show,#ash522,#clk584,#dlg.on,.tst5,#hgm,#f0,#f1,#s0,#s1,#s2,#s3,#s4,#sR,#sT,#xact button'
def main():
    w,h=(int(x) for x in (sys.argv[1:3] or (844,390)));bad=[]
    srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=str(ROOT)));threading.Thread(target=srv.serve_forever,daemon=True).start()
    with sync_playwright() as p:
        b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader']);c=b.new_context(viewport={'width':w,'height':h},is_mobile=True,has_touch=True,service_workers='block');c.route_web_socket('**/*',lambda x:None);pg=c.new_page();pg.on('pageerror',lambda e:bad.append('HATA '+str(e)[:160]))
        pg.add_init_script("try{localStorage.setItem('km2set',JSON.stringify({q:'low',sound:false,k21cin:false,lang:'tr'}));localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km_exp77','3')}catch(e){}")
        url=f'http://127.0.0.1:{srv.server_port}/index.html?lang=tr';pg.goto(url);ev=lambda s:pg.evaluate('s=>window.__ev(s)',s);W="!(document.querySelector('#kmWellLoad297')?.getClientRects().length)"
        pg.wait_for_function("()=>typeof document.querySelector('#bNew')?.onclick==='function'",timeout=60000)
        ev("SHIP176.pass=1;intro27Start=d=>{d&&d();return true};1");ev("startGame(newPlayer('sovalye','QA',0),false);1");pg.wait_for_function("()=>__ev(\"!!P?.rig&&MODE==='play'\")&&"+W,timeout=60000)
        ev("(()=>{FGOV.grace=Infinity;ON.add('die',()=>0,9999,'qa');const s=['weapon','armor','gloves','boots','belt'];for(const k of s){const it=makeGear(20,2,k);it.unid=false;P.eq[k]=it}for(let i=0;i<30;i++){const it=makeGear(28,i%5,s[i%5]);it.unid=false;P.inv[i]=it}calcStats();return 1})()")
        ev("enterFloor(4,55);1");pg.wait_for_function("()=>__ev(\"Z?.kind==='dungeon'\")&&"+W,timeout=60000);pg.wait_for_timeout(3500)
        def bak(n,s):
            r=pg.evaluate(OLC,s);print(n,json.dumps(r,ensure_ascii=False)[:700],flush=True)
            for k,v in r.items():
                if v:bad.append(f'{n} {k}: {v[:4]}')
        bak('hud',HUD)
        for i in range(14): ev("closePanel();openPanel('%s');1"%('inv','skills','set')[i%3]);pg.wait_for_timeout(40 if i%2 else 130)
        ev("closePanel();1");pg.wait_for_timeout(900)
        for i in range(3): ev("openPanel('inv');1");pg.wait_for_timeout(60);ev("closePanel();1");pg.wait_for_timeout(500)
        assert pg.url.startswith(url[:30]) and pg.evaluate("()=>!!window.__ev"),'panel kapat-aç oyundan çıkardı'
        for n,s in [('inv',"openPanel('inv');1"),('esya',"document.querySelectorAll('#pBody .bag5 button.ic5')[7].click();1"),('beceri',"closePanel();openPanel('skills');1"),('menu',"closePanel();openPanel('inv');document.querySelector('.more615 summary').click();1"),('demirci',"closePanel();NPCK='smith';PTAB=null;openPanel('npc');1"),('ağaç',"closePanel();PTAB=null;openPanel('pas');1"),('parti',"closePanel();PTAB=null;openPanel('net');1"),('ayar',"closePanel();openPanel('set');1")]:
            ev(s);pg.wait_for_timeout(1100);bak(n,'.more615 .row button,.more615 summary' if n=='menu' else P_)
            if n=='inv':
                sira=pg.evaluate("()=>{const b=document.querySelector('#pBody .bag5').getBoundingClientRect(),c=document.querySelector('#pBody .bag5 .ic5').getBoundingClientRect();return [(b.height/(c.height+4)),c.width]}");print('sıra',sira,'karakter ms',ev('Y673.ms'),ev('Y673.err'))
                if sira[0]<4: bad.append('çantada 4 sıra yok')
                if ev('Y673.err') or not ev('Y673.cizim'): bad.append('karakter çizilmedi')
            if n=='esya' and not pg.evaluate("()=>{const r=document.querySelector('#tip .acts .btn').getBoundingClientRect();return r.bottom<=innerHeight&&r.top>0}"): bad.append('eşya düğmesi ekranda değil')
        # Android geri tuşu paneli kapatır, oyunda kalır
        pg.evaluate("()=>history.back()");pg.wait_for_timeout(700)
        if not pg.evaluate("()=>!!window.__ev") or ev("!!PANEL"): bad.append('geri tuşu paneli kapatmadı')
        # dikey: gerçek telefonda yalnız "yatay çevir" ekranı
        c2=b.new_context(viewport={'width':390,'height':844},is_mobile=True,has_touch=True,user_agent='Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Mobile Safari/537.36',service_workers='block');c2.route_web_socket('**/*',lambda x:None);p2=c2.new_page();p2.add_init_script("try{localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa')}catch(e){}")
        p2.goto(url);p2.wait_for_function("()=>typeof document.querySelector('#bNew')?.onclick==='function'",timeout=60000);p2.evaluate("()=>document.querySelector('#bNew').click()");p2.wait_for_timeout(2500)
        if p2.evaluate("()=>document.querySelector('#kmRotate87').hidden"): bad.append('dikeyde çevir ekranı çıkmadı')
        b.close()
    print('✘ '+'\n✘ '.join(bad) if bad else f'PASS yatay673 {w}x{h}');sys.exit(bool(bad))
main()
