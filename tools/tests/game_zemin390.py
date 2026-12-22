#!/usr/bin/env python3
"""Enemy floor opacity and timing in the built game, with real Three materials.
Set KM_CHROMIUM to a Chromium binary or install Playwright Chromium.
Pass the base index.html as an optional argument for identical A/B behavior."""
import os
from pathlib import Path
import sys
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[2]
fixture = """(()=>{
 const before={P,Z,MODE},hit=enemyHitPlayer;
 const g=new THREE.Group();
 Z={kind:'dungeon',group:g,tele:[],enemies:[],allies:[],hazards:[],decals:[]};
 P={x:0,z:0,dead:false};MODE='play';
 const hits=[],rows=[],shapes={circle:{r:2},ring:{r:3,r2:1},cone:{r:3,arc:1.3,ang:0},line:{w:2,len:3,ang:0}};
 const res=[];
 enemyHitPlayer=(src,dmg,el,kind)=>hits.push([dmg,el,kind]);
 const alpha=o=>[o.warn217?.edge?.material?.opacity,o.fill?.material?.opacity];
 try{
  for(const [shape,fields] of Object.entries(shapes)){
   const o={...fields,shape,x:0,z:0,delay:1,dmg:37,el:'phys',own:'e',src:null,onRes:()=>res.push(shape)};
   P.z=shape==='ring'?2:1;
   tele(o);
   const samples=[alpha(o)],colors=[o.warn217.edge.material.color.getHex(),o.fill.material.color.getHex()];
   const inside=teleHits(o,P.x,P.z),outside=teleHits(o,10,10),center=teleHits(o,0,0);
   for(const dt of [.18,.31,.5]){updateTele(dt);samples.push(alpha(o));}
   const beforeImpact=[Z.tele.includes(o),g.children.includes(o.g),hits.length,res.length];
   updateTele(.01);
   rows.push({shape,samples,inside,outside,center,beforeImpact,resolved:!Z.tele.includes(o)&&!g.children.includes(o.g),limit:JSON.parse(JSON.stringify(o.warn217?.limit)),
     colors,
     normal:o.warn217.edge.material.blending===THREE.NormalBlending&&o.fill.material.blending===THREE.NormalBlending});
  }
  ashRain11({dmg:20},3);
  const bossAsh=Z.tele.map(alpha);
  while(Z.tele.length){const o=Z.tele.pop();g.remove(o.g);}
  const season=XTICK.find(fn=>String(fn).includes('S1F.e-=dt'));
  Z.W=Z.H=60;Z.grid=new Uint8Array(3600);P.x=P.z=30;ST.maxHp=100;
  S1F.on=15;S1F.e=0;TIMERS.length=0;season(.05);
  for(const a of TIMERS.splice(0))a.fn();
  const seasonAsh=Z.tele.map(alpha);
  tele7(1,1,1.3,.8,()=>{},0xffa040);
  const rock=g.children.at(-1).children.map(x=>x.material.opacity);
  const player=tele({own:'p',shape:'line',x:0,z:0,len:3,w:2,ang:0,delay:2});
  return {rows,hits,res,bossAsh,seasonAsh,rock,player:[player.g.children[0].children[0].material.opacity,player.fill.material.opacity],low:LOW};
 } finally {P=before.P;Z=before.Z;MODE=before.MODE;enemyHitPlayer=hit;TIMERS.length=0;}
})()"""

def run(b, html, profile):
    context = b.new_context(viewport={'width':851,'height':393}, reduced_motion='reduce' if profile=='reduce' else 'no-preference', service_workers='block')
    context.route_web_socket('**/*',lambda ws:None)
    p=context.new_page()
    p.on('pageerror',lambda e:print('PAGE',e,flush=True))
    i=html.rfind('})();')
    assert i>0
    p.route('http://127.0.0.1:17881/',lambda r:r.fulfill(body=html[:i]+'window.__trace390=s=>eval(s);'+html[i:],content_type='text/html'))
    p.add_init_script("""const raf=requestAnimationFrame.bind(window);requestAnimationFrame=cb=>cb.name==='loop'?0:raf(cb);
    let seed=7;Math.random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
    localStorage.setItem('km2set',JSON.stringify({q:'%s',sound:false}));"""%('low' if profile=='low' else 'mid'))
    p.goto('http://127.0.0.1:17881/',wait_until='domcontentloaded')
    result=p.evaluate('s=>__trace390(s)',fixture)
    context.close()
    return result

def verify(x):
    for i,o in enumerate(x['rows']):
        assert o['inside'] and not o['outside'] and o['resolved'] and o['normal'],o
        assert o['beforeImpact']==[True,True,i,i]
        for edge,fill in o['samples']:
            assert 0<edge<=.185 and 0<fill<=.075 and 1-(1-edge)*(1-fill)<.25,(edge,fill)
    assert not x['rows'][1]['center']  # Ring safe center persists.
    assert x['hits']==[[37,'phys','aoe']]*4 and len(x['res'])==4
    for a,n in [('bossAsh',3),('seasonAsh',2)]:
        assert len(x[a])==n and all(e<=.185 and f<=.075 for e,f in x[a]),x[a]
    assert x['rock']==[.185,.075] and x['player']==[.55,.28],x

def mechanics(x):
    return [x['hits'],x['res'],x['player'],x['low'],[[o[k] for k in
      ('shape','inside','outside','center','beforeImpact','resolved','limit','colors')] for o in x['rows']]]

opts={'args':['--no-sandbox','--disable-crash-reporter','--disable-crashpad','--no-zygote','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}
if os.getenv('KM_CHROMIUM'):
    opts['executable_path']=os.environ['KM_CHROMIUM']
new=(root/'index.html').read_text()
old=Path(sys.argv[1]).read_text() if len(sys.argv)==2 else None
with sync_playwright() as w:
    b=w.chromium.launch(**opts)
    for profile in ('mid','low','reduce'):
        result=run(b,new,profile)
        verify(result)
        if old:
            control=run(b,old,profile)
            assert mechanics(result)==mechanics(control), (mechanics(result),mechanics(control))
            assert all(a[0]<=b[0]*.25 for x,y in zip(result['rows'],control['rows']) for a,b in zip(x['samples'],y['samples']))
        print(profile,'4 attack shapes, stone fall, boss/season ash, player FX, timing OK',flush=True)
    b.close()
