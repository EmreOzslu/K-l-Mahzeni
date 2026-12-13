#!/usr/bin/env python3
"""Built game melee A/B using actual procedural/merged meshes and combat path."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

root=Path(__file__).resolve().parents[2]
source=(root/'index.html').read_text()
i=source.rfind('})();')
source=source[:i]+'window.test393=s=>eval(s);'+source[i:]
fixture=r"""(()=>{
 const real=Math.random,saved={P,Z,MODE,T,ST};
 let step393=XTICK.find(x=>String(x).includes('a.oy+a.y*k'));
 const result=[];for(const [k,n] of Object.entries(FX13.n))for(let i=0;i<n;i++)fxt13(k,i);let wall=1000;Object.defineProperty(performance,"now",{value:()=>wall});
 enemyModel=()=>{};
 for(const [el,x,amount,shield,who] of [
  ['phys',-1.7,4,0,'brute'],['phys',-1.7,600,0,'brute'],
  ['phys',1.7,600,0,'brute'],['fire',-1.7,600,0,'brute'],
  ['phys',-1.7,600,8,'brute'],['phys',-1.7,600,0,'zombie']]){
  const go=window.enable393;wall+=1000;
  let seed=7,draws=0;Math.random=()=>{draws++;return((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);};
  Z=newZone('dungeon');Z.W=Z.H=60;Z.grid=new Uint8Array(3600);scene.add(Z.group);
  P=newPlayer('sovalye','Test',0);P.x=30+x;P.z=30;P.face=Math.sign(-x)*Math.PI/2;
  MODE='play';T=9;SET.impact=1;SET.nf12=false;SET.isabet393=go;SET.fxl110=2;FX13.on=true;
  buildPlayerRig();P.rig.wm10='great';P.hp=ST.maxHp;
  const e=spawnEnemy(Z,who,30,30,0,{summon:1,xpm:0});
  e.rig.yaw.rotation.y=0;e.face=0;e.shieldT=shield;
  const sk={a:'arc',p:{r:3},el,tags:['attack','melee']},s={sk,p:sk.p,atk:true,key:P.load[0],combo:2,crit:0,pk:{phys:0,fire:0,cold:0,light:0},area:1,coef:.5};
  s.pk[el]=amount;
  const hit=(x)=>{const before=DARBE393.count();const got=dealHit(e,s,1,{fx:P.x,fz:P.z,kb:3,cue262:true,local272:true,noLuck:true});
   const frag=DARBE393.fragments[0];const deleted=[!e.rig.armL.visible,!e.rig.armR.visible,!e.rig.head.visible];
   const part=frag?.g.children??[], origin=frag?.g?.position?.toArray(),skin=e.rig.s17?.length||0;
   const genuine=part.every(m=>e.rig.armL.children.length&&m.geometry&&m.material&&m.layers.mask===1);
   const armed=!!(frag&&e.rig.weapon&&part.some(m=>{let same=false;e.rig.weapon.traverse(x=>{if(x.geometry===m.geometry)same=true;});return same;}));
   const beforeMove=frag?.g.position.x;step393(.09);const moved=frag?Math.hypot(frag.g.position.x-beforeMove,frag.g.position.z-origin[2])>0:false;
   const after=DARBE393.count();
   let noLeak=true;if(frag){step393(.8);noLeak=!frag.g.parent&&DARBE393.fragments.length===0;}
   return {go,el,x,amount,shield,who,got,body:[e.x,e.z],hp:e.hp,player:[P.hp,P.mp,P.kills,P.xp],draws,seed,skin,parts:part.length,deleted,origin,genuine,armed,moved,noLeak,added:after-before};
  };
  seed=137;draws=0;let r=hit(x);result.push(r);
  clearDebris();scene.remove(P.rig.root);disposeRig(P.rig);DARBE393.reset();for(const x of Z.enemies)disposeRig(x.rig);
  scene.remove(Z.group);TIMERS.length=0;PA.clear();PN.clear();
 }
 Math.random=real;({P,Z,MODE,T,ST}=saved);return result;
})()"""

def run(browser,profile,go):
    ctx=browser.new_context(viewport={'width':851,'height':393},is_mobile=profile!='high',has_touch=profile!='high',reduced_motion='reduce' if profile=='reduce' else 'no-preference',service_workers='block')
    ctx.route_web_socket('**/*',lambda _:None)
    page=ctx.new_page()
    errors=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.route('http://127.0.0.1:17882/',lambda r:r.fulfill(body=source,content_type='text/html'))
    page.add_init_script("""const raf=requestAnimationFrame.bind(window);requestAnimationFrame=cb=>cb.name==='loop'?0:raf(cb);localStorage.setItem('km2set',JSON.stringify({q:'%s',sound:false}));"""%('mid' if profile=='reduce' else profile))
    page.goto('http://127.0.0.1:17882/',wait_until='domcontentloaded')
    page.evaluate('(go)=>{window.enable393=go;}',go)
    rows=page.evaluate('x=>test393(x)',fixture)
    assert not errors,errors
    ctx.close()
    return rows,profile

opts={'args':['--no-sandbox','--disable-crash-reporter','--disable-crashpad','--no-zygote','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}
if os.getenv('KM_CHROMIUM'):
    opts['executable_path']=os.environ['KM_CHROMIUM']
with sync_playwright() as w:
    browser=w.chromium.launch(**opts)
    for profile in os.getenv('KM_393_PROFILES','mid,low,reduce,high').split(','):
        off,_=run(browser,profile,False)
        rows,_=run(browser,profile,True)
        same=('got','body','hp','player','draws','seed')
        for a,b in zip(off,rows):
            assert all(a[k]==b[k] for k in same),(a,b)
        assert rows[0]['hp']>0 and not any(rows[0]['deleted']) and not rows[0]['parts'],rows[0]
        assert all(not o['parts'] for o in off)
        assert not rows[3]['parts'] and not rows[4]['parts'] and rows[4]['got']==0
        if profile=='reduce':
            assert all(not o['parts'] for o in rows)
        else:
            assert rows[0]['added']>off[0]['added']
            for i in (1,2,5):
                assert rows[i]['hp']==0 and rows[i]['parts']>0 and rows[i]['moved'] and rows[i]['noLeak'] and rows[i]['genuine'],rows[i]
            assert rows[1]['deleted']==[True,False,False] and rows[2]['deleted']==[False,True,False],(rows[1],rows[2])
            assert rows[2]['armed'],rows[2]
        print(profile, 'nonlethal/lethal A/B HP, XP, position, RNG identical; opposite limb, equipment, exclusions, cleanup', flush=True)
    browser.close()
