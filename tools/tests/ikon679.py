#!/usr/bin/env python3
"""679: eşya resmi kutusunun içinde, tek katman ve ortalı mı; bildirimler ekrana sığıyor mu?
Kullanım: ikon679.py [çıktı ön eki]"""
import functools,http.server,json,os,sys,threading
from playwright.sync_api import sync_playwright
OUT=sys.argv[1] if len(sys.argv)>1 else '';KOK=os.path.abspath(os.path.join(os.path.dirname(__file__),'../..'));hata=[]
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
def ok(ad,v,ek=''):
    print('✔' if v else '✘',ad,ek if not v else '',flush=True)
    if not v: hata.append(ad)
# Her eşya resmi: kutudan taşma, iki katmanın birden görünmesi, merkezden kayma
OLC="""()=>{const v=e=>{const s=getComputedStyle(e),r=e.getBoundingClientRect();return s.display!=='none'&&s.visibility!=='hidden'&&r.width>2&&r.height>2&&r.bottom>0&&r.top<innerHeight},O=[];
for(const w of document.querySelectorAll('.km548,.km550-jewel,.km552,.km554,.km556')){if(w.parentElement.closest('.km548,.km550-jewel,.km552,.km554,.km556'))continue;const h=w.parentElement;if(!v(h))continue;const H=h.getBoundingClientRect();
 const L=[...w.querySelectorAll('svg,[class*=portrait],[class*=picture],[class*=model],.km550-crop,.gear541')].filter(e=>v(e)&&!e.parentElement.closest('svg'));const R=L.map(e=>e.getBoundingClientRect());const d=(h.id||h.className||h.tagName)+'<'+(h.parentElement.id||h.parentElement.className);
 if(L.length!==1)O.push(d+' katman '+L.length+' '+L.map(e=>e.getAttribute('class')||e.tagName));
 for(const r of R){if(r.left<H.left-1||r.right>H.right+1||r.top<H.top-1||r.bottom>H.bottom+1)O.push(d+' tasma '+[r.width|0,r.height|0,H.width|0,H.height|0]);
  else if(H.width<90&&h.children.length===1&&!h.textContent.trim()&&(Math.abs(r.left+r.width/2-H.left-H.width/2)>2.5||Math.abs(r.top+r.height/2-H.top-H.height/2)>2.5))O.push(d+' kaymis')}}
return [...new Set(O)].slice(0,8)}"""
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=KOK));srv.handle_error=lambda *a:None;threading.Thread(target=srv.serve_forever,daemon=True).start()
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader']);c=b.new_context(viewport={'width':915,'height':422},is_mobile=True,has_touch=True,service_workers='block')
    c.route('**/*',lambda r:r.continue_() if '127.0.0.1' in r.request.url else r.abort())
    pg=c.new_page();js=[];pg.on('pageerror',lambda e:js.append(str(e)[:200]))
    pg.add_init_script("try{localStorage.setItem('km2set',JSON.stringify({q:'low',sound:false,k21cin:false,lang:'tr'}));localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km_exp77','3')}catch(e){}")
    pg.goto(f'http://127.0.0.1:{srv.server_port}/index.html?lang=tr');ev=lambda s:pg.evaluate('s=>window.__ev(s)',s);W="!(document.querySelector('#kmWellLoad297')?.getClientRects().length)"
    pg.wait_for_function("()=>typeof document.querySelector('#bNew')?.onclick==='function'",timeout=60000)
    ev("SHIP176.pass=1;intro27Start=d=>{d&&d();return true};1");ev("startGame(newPlayer('sovalye','QA',0),false);1");pg.wait_for_function("()=>__ev(\"!!P?.rig&&MODE==='play'\")&&"+W,timeout=60000)
    ev("ON.add('die',()=>true,9999,'qa');enterFloor(1,1);1");pg.wait_for_function("()=>__ev(\"Z?.kind==='dungeon'&&Z.floor===1\")&&"+W,timeout=60000);pg.wait_for_timeout(1200)
    ev("for(const e of Z.enemies)e.x+=900;1")
    def cek(ad):
        if OUT: pg.screenshot(path=f'{OUT}_{ad}.png')
    ev("window.IT=['gloves','helm','armor','boots','weapon','ring','amulet','belt','offhand'].map((s,i)=>{try{const it=makeGear(3,i%4,s);it.unid=false;return it}catch(e){return null}}).filter(Boolean);1")
    n=ev("IT.length")
    for i in range(n):
        ev(f"upToast(IT[{i}]);1");pg.wait_for_timeout(700 if i==0 else 450);r=pg.evaluate(OLC);sl=ev(f"IT[{i}].slot");ok(f'yükseltme bildirimi {sl}',not r,str(r))
        if i==0:
            pg.evaluate("()=>{const e=document.querySelector('#upq');e.querySelector('small').textContent='Ezici Mahzen Sargı Eldiveni';e.querySelector('u').textContent='Dokun: kuşan'}");pg.wait_for_timeout(200)
            cek('bildirim');t=pg.evaluate("""()=>{const e=document.querySelector('#upq'),r=e.getBoundingClientRect(),u=e.querySelector('u'),U=u.getBoundingClientRect(),g=document.createRange();g.selectNodeContents(u);const q=e.querySelector('small');return{sigar:r.left>=0&&r.right<=innerWidth,satir:new Set([...g.getClientRects()].map(x=>Math.round(x.top))).size,ad:q.scrollWidth<=q.clientWidth+1,ort:Math.abs((r.left+r.right)/2-innerWidth/2),w:r.width|0,h:r.height|0}}""")
            ok('bildirim ekrana sığıyor, düğme tek satır, ad kırpılmıyor',t['sigar'] and t['satir']==1 and t['ad'] and t['ort']<4,json.dumps(t))
    ev("document.querySelector('#upq').classList.remove('on');1")
    ev("dropItem(Object.assign({},IT[2],{rar:2}),P.x,P.z);1");pg.wait_for_timeout(600);r=pg.evaluate(OLC);ok('ganimet kartı',not r,str(r));cek('ganimet')
    ev("P.gold=9e5;for(const it of IT)addItem?addItem(it):0;1") if ev("typeof addItem")=='function' else ev("(P.inv||P.bag).push(...IT);1")
    ev("openPanel('inv');1");pg.wait_for_timeout(900);r=pg.evaluate(OLC);ok('çanta',not r,str(r));cek('canta')
    pg.evaluate("()=>{const e=document.querySelector('#pBody button.ic5');e&&e.click()}");pg.wait_for_timeout(600);r=pg.evaluate(OLC);ok('eşya ayrıntısı',not r,str(r));cek('ayrinti')
    ev("closePanel();1")
    for k in ('smith','gam','shop','alch','stash','ench'):
        try: ev(f"openNpc?openNpc('{k}'):0;1") if ev("typeof openNpc")=='function' else ev(f"NPCK='{k}';openPanel('npc');1")
        except Exception as x: print('-',k,str(x)[:120]);continue
        pg.wait_for_timeout(600);r=pg.evaluate(OLC);ok('panel '+k,not r,str(r));cek('npc_'+k);ev("closePanel();1")
    if OUT: print(pg.evaluate("()=>[...document.querySelectorAll('#s0,#s1,#s2,#sR')].map(e=>e.outerHTML.slice(0,300)).join('\\n')"));print(pg.evaluate("()=>[[837,185],[860,200],[888,260]].map(([x,y])=>document.elementsFromPoint(x,y).slice(0,3).map(e=>e.tagName+'#'+e.id+'.'+(e.className.baseVal??e.className)).join(' < ')).join('\\n')"))
    ok('JS hatası yok',not js,str(js[:2]));b.close()
print('ikon679:','SORUN '+', '.join(hata) if hata else 'temiz');sys.exit(1 if hata else 0)
