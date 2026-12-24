#!/usr/bin/env python3
"""Local actual-game source A/B, native world and contact-shadow pool.
No live account, physical device, or total FPS claims.
KM_CHROMIUM=/path/chromium python3 tools/tests/p45_03_render_web.py BASE CANDIDATE
"""
import os,sys,json
from pathlib import Path
from playwright.sync_api import sync_playwright
import pol49_paired_perf as m

# The existing deterministic actual-game fixture starts a real hero, makes
# floor 1 and 24 additional enemies. Keep the same render and scene hashes.
m.BENCH=m.BENCH.replace('const res={cpu:', 'const res={blob:[],cpu:').replace(
    'res.ticks.push(d-a);',
    'res.blob.push(BAR17.A.filter(p=>p.material===blobMat&&p.count).map(p=>({count:p.count,m:Array.from(p.instanceMatrix.array.subarray(0,p.count*16))})));res.ticks.push(d-a);')
with sync_playwright() as w,w.chromium.launch(executable_path=os.environ['KM_CHROMIUM'],args=['--no-sandbox','--no-zygote','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']) as br:
    f,a=m.run(br,Path(sys.argv[1]).resolve())
    _,b=m.run(br,Path(sys.argv[2]).resolve(),f)
    assert a['after']==b['after'], 'gameplay state differs'
    assert a['renderInfo']==b['renderInfo'], (a['renderInfo'],b['renderInfo'])
    assert a['blob']==b['blob'], 'native contact-shadow pool counts or matrices differ'
    assert not a['errors'] and not b['errors']
    assert any(a['blob']), 'empty native contact-shadow fixture'
    print(json.dumps({'layout':a['layout'],'enemyCount':a['count'],'ticks':len(a['ticks']),'drawExact':True,'stateExact':True,'nativeBlobCountFrames':[[v['count'] for v in f] for f in a['blob']],'nativeMatrixFloats':sum(len(v['m']) for f in a['blob'] for v in f),'runtimeGLErrors':[a['errors'],b['errors']],'warmGLErrors':[a['warmErrors'],b['warmErrors']]},ensure_ascii=False))
