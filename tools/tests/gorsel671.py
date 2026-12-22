"""671/672 görsel paketi: gölgelendiriciler derlenir, malzemeler sınıflanır, ekipman parçaları ve adım/fren çalışır, kapatma düğmesi işler."""
import functools,http.server,json,sys,threading
from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[2]
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
BOZUK="renderer.info.programs.filter(p=>p.diagnostics&&!p.diagnostics.runnable&&/671|672/.test(p.cacheKey)).map(p=>(p.diagnostics.vertexShader.log+p.diagnostics.fragmentShader.log).slice(0,200))"
KEMIK="(()=>{const r=P.rig,K=r.kg170,o={};for(const n of['thigh_l','thigh_r','spine_02'])o[n]=K.bones.find(b=>b.n===n).b.quaternion.toArray();return o})()"
def run(cls,kat,off):
    srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=str(ROOT)));threading.Thread(target=srv.serve_forever,daemon=True).start()
    with sync_playwright() as p:
        b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader']);c=b.new_context(viewport={'width':640,'height':360},service_workers='block');c.route_web_socket('**/*',lambda w:None)
        pg=c.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:200]))
        pg.add_init_script("localStorage.setItem('km2set',JSON.stringify({q:'mid',sound:false,k21cin:false}));localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km_exp77','3');")
        pg.goto(f'http://127.0.0.1:{srv.server_port}/index.html?lang=tr'+('&g671=0' if off else ''));ev=lambda s:pg.evaluate('s=>window.__ev(s)',s)
        yuk="!(document.querySelector('#kmWellLoad297')?.getClientRects().length)"
        pg.wait_for_function("()=>typeof document.querySelector('#bNew')?.onclick==='function'",timeout=60000)
        ev("SHIP176.pass=1;intro27Start=d=>{d&&d();return true};1");ev(f"startGame(newPlayer('{cls}','QA',0),false);1")
        pg.wait_for_function("()=>__ev(\"!!P?.rig?.kg170&&MODE==='play'\")&&"+yuk,timeout=60000)
        ev("(()=>{FGOV.grace=Infinity;ON.add('die',()=>0,9999,'qa');for(const s of['weapon','armor','gloves','boots','belt']){const it=makeGear(40,4,s);it.rar=4;it.unid=false;P.eq[s]=it;}calcStats();return 1})()")
        pg.wait_for_timeout(2500)
        if not off: pg.wait_for_function("()=>__ev('!!(G672.ek&&G672.ek.length)')",timeout=30000)
        r={'parca':ev("G672.ek?G672.ek.length:0")}
        r['faz0']=ev("G672.faz");ev("P.face=P.rig.yaw.rotation.y+2.4;1");pg.wait_for_timeout(1500);r['faz1']=ev("G672.faz")
        ev(f"P.atl7={{}};for(let i=0;i<20;i++)P.atl7[i]='katedral';enterFloor({kat},55);1")
        pg.wait_for_function("()=>__ev(\"Z?.kind==='dungeon'&&Z.enemies.length>5\")&&"+yuk,timeout=60000);pg.wait_for_timeout(2500)
        r['iz']=ev("(()=>{const e=Z.enemies.find(e=>!e.dead&&!e.boss),n=G671.n.iz;e.max=e.hp=1e7;P.lvl=30;calcStats();const k=P.cls==='cadi'?'c_atestopu':'s_ezici',s=skillInst(k);s.pk.fire=(s.pk.phys||0)+9;dealHit(e,s,1,{});return G671.n.iz-n})()")
        r.update(json.loads(ev("JSON.stringify({n:G671.n,bosluk:!!Z.group.getObjectByName('bosluk671'),tur:[...new Set((()=>{const a=[];Z.group.traverse(m=>{const M=m.material&&[].concat(m.material)[0],k=M&&G671.seen.get(M);k&&a.push(k)});return a})())],err:[G671.err,G672.err,G672.er2].filter(Boolean),bozuk:"+BOZUK+",nan:Object.values("+KEMIK+").flat().some(v=>!isFinite(v))})")))
        ev("P.atl7={};atlShow7(2);1");r['dal']=ev("(()=>{const d=document.querySelector('.atl7').getBoundingClientRect();return [...document.querySelectorAll('.atl7r button')].every(b=>{const q=b.getBoundingClientRect();return q.left>=d.left&&q.right<=d.right})})()")
        b.close();srv.shutdown();return r,errs
def main():
    cls,kat,off=(sys.argv[1:]+['cadi','23','0'][len(sys.argv)-1:])[:3];off=off=='1'
    r,e=run(cls,int(kat),off);print(cls,kat,'kapalı' if off else 'açık',json.dumps(r,ensure_ascii=False),e[:2])
    assert not e and not r['err'] and not r['bozuk'] and not r['nan'] and r['dal']
    if off: assert r['n']['mat']==0 and not r['bosluk'] and r['parca']==0 and r['iz']==0
    else:
        assert r['parca']==(3 if cls=='cadi' else 5) and r['faz1']-r['faz0']>1 and r['iz']==1 and r['bosluk'] and r['n']['dusman']>5
        assert {'zemin','duvar'}<=set(r['tur'])  # yontma duvarda üst taş ayrı parça değil
    print('PASS görsel 671/672')
if __name__=='__main__': main()
