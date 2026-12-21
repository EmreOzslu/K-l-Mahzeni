"""Android APK dengesi = web beta: android/denge.mjs çıktısı Android taklidinde açılır, iki sınıfla kata inilir, vurulur; ham sürümle karşılaştırılır."""
import functools,http.server,json,subprocess,sys,tempfile,threading
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[2]
UA='Mozilla/5.0 (Linux; Android 14; SM-S721B) AppleWebKit/537.36 Chrome/124.0 Mobile Safari/537.36'
# Aynı düşmana aynı hasar paketi; ortanca, saçılmayı ve kritiği eler. Ölümsüz tutulur.
PROBE="""(()=>{const base=P.cls==='cadi'?'c_kivilcim':'s_yarma',big=P.cls==='cadi'?'c_atestopu':'s_ezici',o={sk:{},hit:{}};
 for(const k of [base,big])o.sk[k]={cost:SKILLS[k].cost,cd:SKILLS[k].cd||0,mult:+SKILLS[k].mult.toFixed(3)};
 ON.add('die',()=>0,9999,'qa');P.lvl=30;calcStats();ST.crit=0;P.mp=ST.maxMp;
 const e=Z.enemies.find(e=>!e.dead&&!e.boss&&e.rar===0&&!(Z.ashBasicPool642&&Z.ashBasicPool642.has(e)));
 const med=(k,rar,boss)=>{const a=[];e.rar=rar;e.boss=boss;for(let i=0;i<41;i++){e.max=e.hp=1e7;e.dead=false;for(const x in e.ail)if(typeof e.ail[x]==='number')e.ail[x]=0;const s=skillInst(k);s.crit=0;dealHit(e,s,1,{});a.push(1e7-e.hp);}a.sort((x,y)=>x-y);return a[20];};
 for(const [n,r,b] of [['siradan',0,false],['buyulu',1,false],['elit',2,false]])o.hit[n]=med(base,r,b)/med(big,r,b);
 o.zayif=Z.ashBasicPool642?Z.ashBasicPool642.size:-1;o.n=Z.enemies.length;return JSON.stringify(o)})()"""
class H(http.server.SimpleHTTPRequestHandler):
    alt={}
    def log_message(self,*a): pass
    def do_GET(self):
        p=self.path.split('?')[0]
        if p in self.alt:
            b=self.alt[p];self.send_response(200);self.send_header('content-type','text/html; charset=utf-8');self.send_header('content-length',str(len(b)));self.end_headers();self.wfile.write(b)
        else: super().do_GET()
def run(job):
    page_name,cls,port=job
    with sync_playwright() as p:
        b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader'])
        c=b.new_context(viewport={'width':851,'height':393},is_mobile=True,has_touch=True,user_agent=UA,service_workers='block');c.route_web_socket('**/*',lambda w:None)
        pg=c.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:200]))
        pg.add_init_script("localStorage.setItem('km2set',JSON.stringify({q:'low',sound:false,k21cin:false}));localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km_exp77','3');")
        pg.goto(f'http://127.0.0.1:{port}{page_name}');ev=lambda s:pg.evaluate('s=>window.__ev(s)',s)
        pg.wait_for_function("()=>typeof document.querySelector('#bNew')?.onclick==='function'",timeout=60000)
        ev(f"startGame(newPlayer('{cls}','QA',0),false);1")
        pg.wait_for_function("()=>__ev(\"!!P?.rig&&MODE==='play'\")",timeout=60000)
        ev("(()=>{enterFloor(4,55);return 1})()")
        pg.wait_for_function("()=>__ev(\"Z?.kind==='dungeon'&&Z.enemies.length>5\")&&!(document.querySelector('#kmWellLoad297')?.getClientRects().length)",timeout=60000)
        r=json.loads(ev(PROBE));pg.wait_for_timeout(1500);b.close();return page_name,cls,r,errs
def main():
    with tempfile.TemporaryDirectory() as d:
        out=Path(d)/'a.html';subprocess.run(['node','android/denge.mjs','index.html',str(out)],cwd=ROOT,check=True)
        H.alt={'/yeni.html':out.read_bytes()}
    srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=str(ROOT)));threading.Thread(target=srv.serve_forever,daemon=True).start()
    jobs=[(n,c,srv.server_port) for c in ('sovalye','cadi') for n in ('/index.html','/yeni.html')]
    with ThreadPoolExecutor(2) as x: rs={(n,c):(r,e) for n,c,r,e in x.map(run,jobs)}
    for k,(r,e) in rs.items(): print(k,json.dumps(r,ensure_ascii=False),'HATA' if e else '',e[:2],flush=True)
    for c in ('sovalye','cadi'):
        old,eo=rs['/index.html',c];new,en=rs['/yeni.html',c]
        assert set(en)<=set(eo),en
        a,b=new['sk'];assert new['sk'][b]['cd']>old['sk'][b]['cd'] and new['sk'][b]['cost']>old['sk'][b]['cost']
        assert new['sk'][a]['cost']==old['sk'][a]['cost'];assert new['zayif']>=1 and old['zayif']==-1
        # temel vuruş / büyük beceri oranı, ham sürüme göre: beceri gücü ×1,42, temel saldırı ×(1-direnç)
        for n,keep in (('siradan',.76),('buyulu',.68),('elit',.50)):
            got=new['hit'][n]/old['hit'][n]*1.42;assert abs(got-keep)<.05,(c,n,got)
    print('PASS Android dengesi: beceri bedeli/bekleme/güç, temel saldırı direnci (%24/%32/%50), en zayıf %10 ayrıcalığı, yeni sayfa hatası yok')
if __name__=='__main__': main()
