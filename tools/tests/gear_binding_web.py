"""Local, isolated WebGL equipment regression. No account, save or network dependency."""
from pathlib import Path
from urllib.parse import urlparse
import json
import os

from playwright.sync_api import sync_playwright

ROOT = Path(os.getenv("KM_GAME_ROOT", Path(__file__).resolve().parents[2]))
ASSETS = [ROOT, *(Path(a) for a in os.getenv("KM_GEAR_ASSETS", "").split(os.pathsep) if a)]
URL = "http://127.0.0.1:38433/"
html = (ROOT / "index.html").read_text()
end = html.rindex("})();")
html = html[:end] + "\nwindow.gearCheck=s=>eval(s);\n" + html[end:]


def route(req):
    if req.request.url == URL:
        return req.fulfill(body=html, content_type="text/html; charset=utf-8")
    q = urlparse(req.request.url)
    if q.netloc == "127.0.0.1:38433" and q.path.startswith("/assets/") and ".." not in q.path:
        for root in ASSETS:
            target = root / q.path[1:]
            if target.is_file():
                return req.fulfill(path=str(target))
    return req.abort()


def test(browser, cls, mobile):
    dim = {"width": 851, "height": 393} if mobile else {"width": 1152, "height": 648}
    c = browser.new_context(viewport=dim, is_mobile=mobile, has_touch=mobile, service_workers="block")
    c.route("**/*", route)
    c.route_web_socket("**/*", lambda _: None)
    p = c.new_page()
    errors = []
    p.on("pageerror", lambda e: errors.append(str(e)))
    p.on("console", lambda e: errors.append(e.text[:250]) if "Shader Error" in e.text else None)
    p.add_init_script("""const next=requestAnimationFrame.bind(window);
    requestAnimationFrame=f=>f.name==='loop'?0:next(f);""")
    p.goto(URL, wait_until="domcontentloaded", timeout=60000)
    run = lambda s: p.evaluate("s=>gearCheck(s)", s)
    run(f"""(()=>{{P=newPlayer({json.dumps(cls)},'QA');MODE='play';
      P.eq.armor={{...makeGear(1,0,'armor'),base:P.cls==='sovalye'?'Deri Yelek':'Ayin Zırhı',kmStarter225:1}};
      buildPlayerRig();calcStats();P.hp=ST.maxHp;
    }})()""")
    p.wait_for_function("()=>!!window.__km.P?.rig?.kg170", timeout=30000)
    run("""(()=>{const r=P.rig,K=r.kg170;
      // Draw the actual player through the game's render hooks without rasterizing the entire town.
      for(const obj of scene.children)if(obj!==r.root&&!obj.isLight&&!obj.isCamera)obj.visible=false;
      renderer.setSize(448,252,false);
      window.tryGear=(it)=>{P.inv.push(it);quickAct(it);eq170(P.rig,P.rig.kg170)};
      window.drawGear=()=>{
        const r=P.rig,K=r.kg170,pt=K.parts,at=r.root.getWorldPosition(new THREE.Vector3());
        const c=new THREE.PerspectiveCamera(37,innerWidth/innerHeight,.04,8);
        c.position.set(at.x+.8,at.y+1.24,at.z+3.9);c.lookAt(at.x,at.y+.96,at.z);
        renderer.render(scene,c);
        return {ok:!!(K.s.parent&&K.s.visible&&pt.kg_armor.isSkinnedMesh),starter:!!pt.kg_start_armor?.visible,
            armor:pt.kg_armor.visible,helm:pt.kg_helm.visible,authored:!!K.kiyamet183?.armor,
            forged:!!K.forged223?.armor?.visible,cape:!!K.forged223?.cape?.visible,
            exact:K.kiyamet183?.armor?.armor===pt.kg_armor.geometry,skinError:!!KG170.err,draws:renderer.info.render.calls};
      };
      window.loan=P.eq.armor;return true;
    })()""")
    first = run("drawGear()")
    run("""(()=>{const it=makeGear(1,0,'armor');it.base=it.name=P.cls==='sovalye'?'Zincir Zırh':'Yırtık Cübbe';
      window.drop=it;tryGear(it);return true;})()""")
    p.wait_for_function("""()=>gearCheck("(()=>{eq170(P.rig,P.rig.kg170);return !!P.rig.kg170.kiyamet183?.armor;})()")""", timeout=20000)
    worn = run("drawGear()")
    run("""(()=>{const cls=P.cls,it=makeGear(24,3,'armor');it.unid=false;
      it.base=it.name=GEAR222[cls].armor[5];it.km222={cls,slot:'armor',tier:5,from:window.drop.base};
      window.forge=it;tryGear(it);return true;})()""")
    forge = run("drawGear()")
    run("""ARMOR539.select(P.cls,window.forge,ARMOR539.options(P.cls,window.forge)[0].id)""")
    custom = run("drawGear()")
    run("""ARMOR539.select(P.cls,window.forge,'')""")
    restored = run("drawGear()")
    run("quickAct(window.loan)")
    loan = run("drawGear()")
    immutable = run("""(()=>{const cls=P.cls,v=[];
      for(const slot of ['armor','helm'])for(let tier=0;tier<=6;tier++){
       const it=makeGear(24,3,slot);it.base=it.name=tier===6?ARMOR248[cls][slot]:GEAR222[cls][slot][tier];
       it.unid=false;it.km222={cls,slot,tier,from:window.drop.base};v.push(it);
      }
      v.push({...v[0],unid:true});P.inv=v;const before=JSON.stringify(v);openPanel('inv');
      return before===JSON.stringify(v);
    })()""")
    p.wait_for_function("()=>document.querySelectorAll('.km556-portrait').length===0||[...document.querySelectorAll('.km556-portrait')].every(x=>x.getBoundingClientRect().width>0)",timeout=12000)
    png = p.evaluate("""()=>[...document.querySelectorAll('.bag5 button[data-i]')].map(e=>{
      const art=e.querySelector('.km556-portrait'),old=e.querySelector('.km556-fallback');
      return !!(art&&art.getBoundingClientRect().width>0&&getComputedStyle(art).backgroundImage.includes('painterly-400')&&old&&getComputedStyle(old).display==='none');
    })""")
    row = dict(cls=cls,mobile=mobile,starter=first,worn=worn,forged=forge,custom=custom,restored=restored,loan=loan,painted=sum(png),unid=png[-1],immutable=immutable,errors=errors)
    print(cls,"touch" if mobile else "desktop","PNG:",sum(png),"GLB:",worn["exact"],worn["armor"],"cape:",[x["cape"] for x in (forge,custom,restored)],"errors:",errors,flush=True)
    c.close()
    assert not errors and immutable and len(png)==15 and all(png[:-1]) and not png[-1], row
    assert all(x["ok"] and not x["skinError"] and not x["helm"] and x["draws"]>0 for x in [first,worn,forge,custom,restored,loan])
    assert worn["armor"] and worn["authored"] and not worn["starter"] and worn["exact"]
    assert forge["forged"] and forge["cape"] and not forge["armor"]
    assert custom["armor"] and not custom["cape"] and not custom["forged"]
    assert restored["forged"] and restored["cape"] and not restored["armor"]
    assert first["starter"]==loan["starter"] and first["armor"]==loan["armor"] and not loan["cape"]


if __name__ == "__main__":
    with sync_playwright() as w,w.chromium.launch(executable_path=os.getenv("KM_CHROMIUM"),args=["--no-sandbox","--no-zygote","--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader"]) as browser:
        for hero in ("sovalye","cadi"):
            for mobile in (True,False):
                test(browser,hero,mobile)
