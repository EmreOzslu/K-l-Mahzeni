#!/usr/bin/env python3
"""Same native shield test as 754, with first real 830 texture generation timed.
Usage: KM_CHROME=/path/chrome python3 tools/tests/fps_noise830_web.py BASE CANDIDATE [--mobile]
"""
from pathlib import Path
# Reuse the genuine loading-card and native actor fixture; do not run its
# previous release's assertion that the baseline links shaders during combat.
source=Path(__file__).with_name('fps_shield754_web.py').read_text()
exec(source[:source.index("\nchrome=")])
p.SETUP=p.SETUP.replace('reset49(49023);',r'''
window.noise830Calls=[];
{const f=SB830.gurultu;let first=null;SB830.gurultu=function(){const rng=qaRand49,t=performance.now(),tex=f.apply(this,arguments),ms=performance.now()-t;
noise830Calls.push({ms,rng:qaRand49-rng,same:!!first&&first===tex});first=tex;return tex;};}
reset49(49023);''')
p.BENCH=p.BENCH.replace('return res;})()',r'''
const n=SB830.gurultu(),snap=n.image;res.noise={calls:noise830Calls,data:Array.from(snap.data),settings:[snap.width,snap.height,n.format,n.type,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.generateMipmaps,n.version,n.userData.cache12]};return res;})()''')
chrome=os.environ.get('KM_CHROME') or os.environ.get('KM_CHROMIUM')
with p.sync_playwright() as pw,pw.chromium.launch(executable_path=chrome,args=['--no-sandbox','--no-zygote','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']) as b:
    class Mobile:
        def new_context(self,**kw):
            return b.new_context(**(kw|{'viewport':{'width':740,'height':360},'device_scale_factor':2,'is_mobile':True,'has_touch':True}))
    browser=Mobile() if mobile else b
    f,a=p.run(browser,Path(sys.argv[1]).resolve());_,c=p.run(browser,Path(sys.argv[2]).resolve(),f)
out=Path(os.environ.get('NOISE_OUT','/tmp/noise830.json'));out.write_text(json.dumps({'A':a,'B':c}))
for label,r in [('A',a),('B',c)]:
    print(label,'cold noise',r['noise']['calls'][:4],'data bytes',len(r['noise']['data']),'shader links',r['links'])
assert a['after']==c['after'], 'state/RNG mismatch'
assert [{k:v for k,v in f.items() if k!='ms'} for f in a['stages']]==[{k:v for k,v in f.items() if k!='ms'} for f in c['stages']], 'shield/draw parity'
assert a['pixels']==c['pixels'] and a['pixels'], 'native pixel parity'
assert a['noise']['data']==c['noise']['data'] and len(a['noise']['data'])==65536, 'texture bytes'
assert a['noise']['settings']==c['noise']['settings'], 'texture settings'
for r in (a,c):
    assert r['noise']['calls'][0]['rng']==8 and not r['noise']['calls'][0]['same']
    assert all(x['rng']==0 and x['same'] for x in r['noise']['calls'][1:])
    assert not [x for x in r['links'] if x[0].startswith('shield')], 'late link'
print('PASS: 65536 bytes, texture flags, cached identity, UUID RNG, native shield state and pixels')
