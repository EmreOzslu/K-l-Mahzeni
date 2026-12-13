"""Exact shared motion inventory and per-clip rig checks in the mobile 3D editor."""
from functools import partial
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from itertools import combinations
from pathlib import Path
import os, threading
from playwright.sync_api import sync_playwright, expect

root=Path(__file__).resolve().parents[2]
class Quiet(SimpleHTTPRequestHandler):
    def log_message(self,*_): pass

hook=r"""
window.test345=()=>{
 const out=[];
 for(const name of common.keys){
  clips.value=name;setClip(name);const S=[];
  const watched=['pelvis','spine_03','head','hand_l','hand_r','calf_l','calf_r','foot_l','foot_r'];
  for(const p of [0,.20,.39,.54,.73,.89,1]){
   phase=p;apply(false);
   const state=watched.flatMap(k=>{
    const b=bones.get(k),x=b.getWorldPosition(new THREE.Vector3()),q=b.quaternion;
    return [...x.toArray(),...q.toArray()];
   });if(state.some(n=>!Number.isFinite(n)))throw Error('Invalid pose '+name);
   S.push(state);
  }
  const maxMotion=Math.max(...S.slice(1).flatMap(a=>a.map((v,j)=>Math.abs(v-S[0][j]))));
  const rounded=S.flat().map(x=>Math.round(x*150));
  out.push([name,track.duration,maxMotion,rounded,desc(name).loop]);
 }
 clips.value='idle';setClip('idle');
 return out;
};
"""
opts={}
if os.environ.get('KM_CHROMIUM'):
    opts={'executable_path':os.environ['KM_CHROMIUM'],'args':['--no-sandbox','--disable-crash-reporter','--disable-crashpad','--noerrdialogs','--no-zygote','--single-process','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}
wk=bool(os.environ.get('KM_WEBKIT'))
with ThreadingHTTPServer(('127.0.0.1',0),partial(Quiet,directory=root)) as s,sync_playwright() as w:
    threading.Thread(target=s.serve_forever,daemon=True).start()
    b=(w.webkit if wk else w.chromium).launch(**opts)
    c=b.new_context(**w.devices['iPhone 13'],accept_downloads=True,service_workers='block')
    js=(root/'editor/poz.js').read_text()
    end='load(heroes.value);requestAnimationFrame(frame);'
    c.route('**/editor/poz.js*',lambda t:t.fulfill(body=js.replace(end,hook+'\n'+end),content_type='text/javascript'))
    p=c.new_page();errs=[]
    p.on('pageerror',lambda e:errs.append(str(e)))
    p.goto(f'http://127.0.0.1:{s.server_port}/editor/poz.html?sinif=avci&klip=ortak_fren')
    expect(p.locator('#play')).to_be_enabled(timeout=17000)
    expect(p.locator('#clip')).to_have_value('ortak_fren')
    assert p.locator('#clip optgroup').count()==8
    assert p.locator('#clip option').count()==66
    assert p.locator('#clip option[value=ortak_egil]').count()==0
    expect(p.locator('#clip-count')).to_contain_text('35 ortak')
    def snap():return p.locator('#view canvas').evaluate('c=>c.toDataURL()')
    canvas=snap()
    p.locator('#time').evaluate("(e)=>{e.value='470';e.dispatchEvent(new Event('input'));}")
    p.wait_for_function("a=>document.querySelector('#view canvas').toDataURL()!==a",arg=canvas)
    with p.expect_download(timeout=15000) as capture:
        p.locator('#share-pose').tap()
    assert capture.value.path().read_bytes()[:2]==b'\xff\xd8'
    if os.environ.get('KM_MOTION_SAMPLE'):
        capture.value.save_as(os.environ['KM_MOTION_SAMPLE'])
    for cls in (['avci'] if wk else ['avci','sovalye','bekci','rahip','dansci','rahibe','arbalet','cadi']):
        if cls!='avci':
            p.locator('#hero').select_option(cls)
            expect(p.locator('#play')).to_be_enabled(timeout=20000)
        assert p.locator('#clip option').count()==(66 if cls=='avci' else 65)
        rows=p.evaluate('window.test345()')
        assert len(rows)==35 and len({tuple(x[3]) for x in rows})==35
        assert all(.65<x[1]<4 and x[2]>.028 for x in rows),[(x[0],x[2]) for x in rows if x[2]<=.028]
        for n,d,m,angles,loop in rows:
            if loop:assert max(abs(a-b) for a,b in zip(angles[:63],angles[-63:]))<54,(cls,n)
        print(cls, '35 distinct animated seven-frame sequences, range',round(min(r[2] for r in rows),3),round(max(r[2] for r in rows),3),flush=True)
    assert not errs,errs
    assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
    b.close()
