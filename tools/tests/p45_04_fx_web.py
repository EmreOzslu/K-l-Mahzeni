"""Real generated game VFX lifecycle, 67-enemy deterministic fixture, no FPS inference.
KM_CHROMIUM=/path/chrome python3 tools/tests/p45_04_fx_web.py BASE CANDIDATE
"""
import json,sys,os
from pathlib import Path
from playwright.sync_api import sync_playwright
import pol49_paired_perf as p
# Same scene and actual native lifecycle, deliberately cover full lifetime.
p.BENCH=p.BENCH.replace('reset49(49026);T=100;', '''reset49(49026);T=100;
const pre=fxl.length;for(let i=0;i<8&&fxl.length===pre;i++)slashFx(P.x,P.z,.2,0xffcc77,1.8,false,'slash_01');vSprite(P.x,1,P.z,'flare_01',0xffddaa,1,.26,1.2);vRune(P.x,P.z,'slash_01',0x99ddff,1,.26,1.2);const born=fxl.slice(pre).map(f=>f.mesh);if(born.length!==3)throw Error('native VFX '+pre+'/'+born.length+' '+R2.fxMax);res.fxFrames=[];''').replace('i<12;i++','i<24;i++').replace('const er=gl.getError();if(er)res.errors.push(er);','const er=gl.getError();if(er)res.errors.push(er);res.fxFrames.push(born.map(o=>[!!o.parent,o.position.toArray(),o.scale.toArray(),o.material.opacity,o.material.rotation]));')
with sync_playwright() as w,w.chromium.launch(executable_path=os.environ['KM_CHROMIUM'],args=['--no-sandbox','--no-zygote','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']) as browser:
 f,a=p.run(browser,Path(sys.argv[1]).resolve());_,b=p.run(browser,Path(sys.argv[2]).resolve(),f)
assert a['fxFrames']==b['fxFrames'] and a['after']==b['after'] and a['renderInfo']==b['renderInfo']
assert not any(o[0] for o in b['fxFrames'][-1]);assert not a['errors'] and not b['errors'];print(json.dumps({'layout':a['layout'],'enemies':a['count'],'frames':len(a['fxFrames']),'exactVFX':True,'exactDrawState':True,'GL':[a['errors'],b['errors']],'warmGL':[a['warmErrors'],b['warmErrors']],'allRetired':True,'RNG':a['after']['rng']}))
