"""Offline Chromium: New Character > Inventory > Equip > real Space/Shift handlers.
Fixtures supply the two identified drops and a deterministic line of training targets.
Run after tools/build.py --check, with CHROMIUM set to a Chromium binary if needed.
"""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import os, shutil, threading
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[2]

class Quiet(SimpleHTTPRequestHandler):
    def log_message(self,*_): pass
    def copyfile(self,*args):
        try: super().copyfile(*args)
        except (BrokenPipeError, ConnectionResetError): pass

def run(browser, origin, cls, uid, name, tip):
    errors = []
    ctx = browser.new_context(viewport=dict(width=900,height=512), service_workers='block')
    ctx.route('**/*',lambda r:r.continue_() if r.request.url.startswith(origin+'/') else r.abort())
    ctx.route('**/assets/**',lambda r:r.abort())
    ctx.route_web_socket('**/*',lambda ws:ws.close())
    page=ctx.new_page()
    page.set_default_timeout(26000)
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.on('console',lambda m:errors.append(m.text) if m.type=='warning' and m.text.startswith('ON ') else None)
    page.add_init_script("const raf=window.requestAnimationFrame.bind(window);window.requestAnimationFrame=cb=>cb.name==='loop'?0:raf(cb);localStorage.setItem('km2set',JSON.stringify({q:'low',sound:false}));localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa')")
    page.goto(origin+'/?lang=tr',wait_until='domcontentloaded')
    ev=lambda code: page.evaluate('c=>window.__ev(c)',code)
    try:
        page.locator('#bNew').click()
        page.locator('#clsCards [data-cls="'+cls+'"]').click()
        assert ev('SELCLS')==cls,ev('SELCLS')
        page.locator('#cName').fill('Korin')
        # Hold wall-clock rendering: the fixture advances the game's own tick
        # functions, so the same key events reach the same contact frames.
        page.locator('#cGo').click()
        page.locator('#shipIntro176 button').click()
        assert ev('MODE')=='play'
        assert ev('P.cls')==cls
        print('Created',cls,flush=True)
        fixture=ev("""(()=>{
          enterFloor(2,55);
          for(const e of Z.enemies)e.rig.root.visible=false;
          Z.enemies.length=0;
          let it;for(let i=0;i<2000;i++){it=makeUnique(15,'weapon');if(it.uid==='%s')break;}
          if(it.uid!=='%s')throw Error('Unique drop not found');
          const hidden=tipHTML(it);it.unid=false;
          P.inv.unshift(it);
          return [it.name,it.uid,it.cls,uEffOf(it),hidden.includes('%s'),tipHTML({...it,uid:'other'}).includes('%s')];
        })()""" % (uid,uid,tip,tip))
        print('Item',fixture,flush=True)
        assert fixture==[name,uid,cls,'korfirt' if cls=='sovalye' else 'buzdiken',False,False]
        page.keyboard.press('i')
        page.locator('#panel .bag5 .ic5[data-i="0"]').click()
        caption=page.locator('#tip').text_content()
        assert tip in caption
        page.locator('#tip [data-act="eq:weapon"]').click()
        assert ev('P.eq.weapon.uid')==uid
        page.keyboard.press('Escape')
        assert not ev('PANEL')
        print('Equipped',uid,flush=True)
        result=ev(TEST)
        print(cls,result,flush=True)
        assert result['ok'] and not errors, errors
    except Exception:
        print('Failure:',errors,flush=True)
        raise
    finally: ctx.close()

TEST="""(()=>{
 const out={ok:true}, test=(v,name)=>{if(!v)throw Error(name);out[name]=true;};
 const input=(type,code)=>window.dispatchEvent(new KeyboardEvent(type,{code,bubbles:true,cancelable:true}));
 // The render loop normally drives the separate two-charge dodge ticker.
 const charge=XTICK.find(fn=>String(fn).includes("RCH2++"));
 const frame=()=>{const d=1/60;T+=d;if(P.comboT>0)P.comboT-=d;updatePlayer(d);updateTimers(d);charge(d);};
 const frames=n=>{for(let i=0;i<n;i++)frame();};
 const x=Math.floor(Z.W/2)+.5,z=Math.floor(Z.H/2)+.5,w=P.eq.weapon;
 for(let i=-7;i<=7;i++)for(let j=-7;j<=7;j++)Z.grid[(Math.floor(z)+j)*Z.W+Math.floor(x)+i]=0;
 const reset=()=>{P.x=x;P.z=z;P.face=0;P.rig.root.position.set(x,0,z);INP.mouse=false;INP.auto0=false;INP.mDown=false;INP.forceAtk=false;};
 reset();
 const mob=(dx,dz)=>spawnEnemy(Z,'zombie',x+dx,z+dz,0,{hpMul:1000});
 const near=mob(0,1.4),side=mob(2.8,2.4),far=mob(0,3.68);
 const key=code=>{input('keydown',code);frame();input('keyup',code);};
 const attack=()=>{for(let i=0;P.busy>0&&i<120;i++)frame();const stamp=P.actStamp;key('Space');if(stamp===P.actStamp)throw Error('No attack: '+JSON.stringify([P.act,P.combo,P.busy,P.pend,P.roll,P.dead,P.actStamp,INP.hold[0],PANEL,P.load[0],Z.kind]));frames(51);};
 const roll=()=>{for(let i=0;i<120&&(P.rollCd>0||P.roll>0||RCH2<1);i++)frame();key('ShiftLeft');test(P.roll>0,'roll');};
 if(P.cls==='sovalye'){
  INP.lockE=near;
  attack();test(P.combo===0&&near.hp<near.max&&far.ail.ign===0,'first');
  attack();test(P.combo===1&&far.ail.ign===0,'second');
  attack();test(P.combo===2&&far.ail.ign===1.4&&far.ail.ignD>0,'finisher');
  test(P.uc7===3&&!side.ail.ign&&!ON.err.hitkorHatti273,'onePerHit');
  const hp0=far.hp;ailTick(far,.2);test(far.hp<hp0,'actualBurn');
  const end=()=>{reset();P.comboT=1;P.combo=1;P.uc7=0;far.ail.ign=0;far.ail.ignD=0;near.shieldT=0;};
  end();near.shieldT=2;attack();test(!far.ail.ign,'blocked');
  end();const cell=(Math.floor(z)+2)*Z.W+Math.floor(x);Z.grid[cell]=1;attack();Z.grid[cell]=0;test(!far.ail.ign,'wall');
  end();P.eq.weapon={...w,uid:'other',essU:'n_kor'};attack();test(!far.ail.ign,'notCopied');P.eq.weapon=w;
  end();far.ail.ign=2;far.ail.ignD=9999;attack();test(far.ail.ignD===9999&&far.ail.ign===2,'strongerKeeps');
  end();SET.nf12=true;attack();test(far.ail.ign===1.4,'reducedMotion');
 }else{
  const boss=mob(1.1,0);boss.boss=true;
  const shield=mob(.7,.5);shield.shieldT=5;
  const wall=mob(-2,0),cell=Math.floor(z)*Z.W+Math.floor(x)-1;Z.grid[cell]=1;
  roll();frames(10);test(!near.ail.cslow,'delayed');
  frames(6);test(near.ail.cslow===1.1&&dist(P.x,P.z,x,z)>2.5,'origin');
  test(!boss.ail.cslow&&!far.ail.cslow&&!shield.ail.cslow&&!wall.ail.cslow&&!side.ail.cslow,'bounded');
  test(!ON.err.rollaynaYankisi273,'noHookError');
  frames(30);reset();near.ail.cslow=0;roll();frames(20);test(!near.ail.cslow,'cooldown');
  frames(20);T+=3;reset();roll();P.eq.weapon={...w,uid:'n_bolun'};frames(20);test(!near.ail.cslow,'swapCancels');
  frames(20);T+=3;reset();roll();frames(20);test(!near.ail.cslow,'sameBase');
  P.eq.weapon=w;SET.nf12=true;frames(20);reset();roll();frames(20);test(near.ail.cslow===1.1,'reducedMotion');
 }
 return out;
})()
"""

if __name__=='__main__':
    with ThreadingHTTPServer(('127.0.0.1',0),partial(Quiet,directory=ROOT)) as server,sync_playwright() as pw:
        threading.Thread(target=server.serve_forever,daemon=True).start()
        browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or shutil.which('chromium'),ignore_default_args=['--disable-dev-shm-usage'],args=[
            '--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader',
            '--disable-background-networking','--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1'])
        url='http://127.0.0.1:'+str(server.server_port)
        run(browser,url,'sovalye','n_kor','Yedinci Kor','Kor Hattı')
        run(browser,url,'cadi','n_buz','Kırık Ayna','Ayna Yankısı')
        browser.close()
        server.shutdown()
