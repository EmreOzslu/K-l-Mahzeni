"""Touch + roundtrip of the *rendered* Workshop hero. Test hooks are local, never shipped in the page."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import json, os, threading
from playwright.sync_api import sync_playwright, expect
root = Path(__file__).resolve().parents[2]
class Quiet(SimpleHTTPRequestHandler):
    def log_message(self,*args):pass
HOOK="""
window.probeBridge=()=>{
 const names=['spine_03','head','hand_l','hand_r','foot_l','foot_r'];
 const packet=bakeCurrent(),decoded=THREE.AnimationClip.parse(bridge.three(packet));
 const test=bindTracks(decoded),save=phase;
 let worst=0,mid=0;
 const pose=()=>names.flatMap(k=>bones.get(k).getWorldPosition(new THREE.Vector3()).toArray());
 for(let i=0;i<2*packet.clip.n-1;i++){
  phase=i/(2*(packet.clip.n-1));apply(true);
  const a=pose();apply(true,test);const b=pose();
  for(let j=0;j<a.length;j+=3){
   const d=Math.hypot(...a.slice(j,j+3).map((v,k)=>v-b[j+k]));
   if(!Number.isFinite(d)) throw Error('Geçersiz poz '+packet.id);
   if(i%2)mid=Math.max(mid,d);else worst=Math.max(worst,d);
  }
 }
 phase=save;apply(!original);
 return {id:packet.id,worst,mid,n:packet.clip.n,rot:packet.metrics.maxLocalAngleErrorDeg};
};
window.checkBank=()=>[...clips.options].map(o=>{
 clips.value=o.value;setClip(o.value);
 try{return window.probeBridge();}catch(err){throw Error(o.value+': '+err.message);}
});
"""
kwargs={}
if os.environ.get('KM_CHROMIUM'):
    kwargs={'executable_path':os.environ['KM_CHROMIUM'],'args':['--no-sandbox','--disable-crash-reporter','--disable-crashpad','--noerrdialogs','--no-zygote','--single-process','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}
with ThreadingHTTPServer(('127.0.0.1',0),partial(Quiet,directory=root)) as srv,sync_playwright() as api:
    threading.Thread(target=srv.serve_forever,daemon=True).start()
    browser=api.chromium.launch(**kwargs)
    context=browser.new_context(**api.devices['iPhone 13'],accept_downloads=True,service_workers='block')
    page=context.new_page();errors=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    src=(root/'editor/poz.js').read_text()
    key='load(heroes.value);requestAnimationFrame(frame);'
    assert key in src
    context.route('**/editor/poz.js*',lambda route:route.fulfill(body=src.replace(key,HOOK+key),content_type='text/javascript'))
    base=f'http://127.0.0.1:{srv.server_port}/editor/poz.html?sinif=sovalye'
    def go(url):
        page.goto(url);expect(page.locator('#bridge-test')).to_be_enabled(timeout=24000)
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
    go(base+'&prova=dovus&klip=dovus_s_ezici_buyuk#kopru')
    l=page.locator
    assert l('#clip').input_value()=='dovus_s_ezici_buyuk'
    def move(field,value):
        l(field).evaluate("(e,v)=>{e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}));}",str(value))
    move('#time',470);l('#bone').select_option('upperarm_l');move('#pitch',-9);move('#hip-height',-3)
    l('#pose-note').fill('PRIVATENOTE')
    l('#bridge-link').tap();link=l('#bridge-url').input_value()
    assert 'PRIVATENOTE' not in link and 'poz1='in link
    go(link)
    assert l('#time').input_value()=='470' and l('#pitch').input_value()=='-9' and l('#hip-height').input_value()=='-3'
    l('#bridge-test').tap(); print(l('#bridge-state').inner_text(),flush=True)
    expect(l('#bridge-watch')).to_be_enabled()
    assert l('#bridge-bank').is_disabled()
    if os.environ.get('KM_BRIDGE_OUT'):
        l('#kopru').screenshot(path=str(Path(os.environ['KM_BRIDGE_OUT'],'kopru.png')))
        l('#view').screenshot(path=str(Path(os.environ['KM_BRIDGE_OUT'],'poz.png')))
    l('#kopru summary').tap()
    l('#bridge-slot').select_option('heavy')
    docs={}
    for mode in ('km','three','bank'):
        with page.expect_download(timeout=12000) as event:l('#bridge-'+mode).tap()
        contents=event.value.path().read_bytes();docs[mode]=json.loads(contents)
        if os.environ.get('KM_BRIDGE_OUT'):
            Path(os.environ['KM_BRIDGE_OUT'],mode+'.json').write_bytes(contents)
    assert docs['km']['schema']=='km.clip-transfer.v1' and docs['km']['source']['editCount']==1
    assert docs['three']['name']==docs['km']['id'] and len(docs['three']['tracks'])==len(docs['km']['clip']['t'])
    raw=json.loads((root/'assets/hareket/sovalye.json').read_text())
    assert [k for k,v in raw['klip'].items() if docs['bank']['klip'][k]!=v]==['heavy']
    l('#bridge-watch').tap();expect(l('#model-status')).to_contain_text('Dönüştürülmüş klip')
    assert l('#time').input_value()=='470'
    l('#bridge-back').tap();expect(l('#model-status')).not_to_contain_text('Dönüştürülmüş klip')
    l('#bridge-step').tap()
    m=docs['km']['metrics']
    assert l('#bone').input_value()==m['joint']
    assert abs(int(l('#time').input_value())-1000*m['frame']/(docs['km']['clip']['n']-1))<1
    move('#yaw',4);assert l('#bridge-km').is_disabled()
    now=page.evaluate('probeBridge()');assert now['worst']<.0006,now
    print('Edited pose and URL:',now,flush=True)
    records=[]
    for suffix in ('&prova=dovus','&prova=akrobatik','&klip=walk'):
        go(base+suffix)
        results=page.evaluate('checkBank()')
        records.extend(results)
        print('Group',suffix,'clips:',len(results),'worst sampled joint delta',max(x['worst'] for x in results),'midpoint',sorted([(x['mid'],x['id']) for x in results],reverse=True)[:3],flush=True)
    assert len({r['id'] for r in records})==len(records)>=74
    assert max(x['rot'] for x in records)<.005
    assert max(x['worst'] for x in records)<.0006
    assert max(x['mid'] for x in records)<.001
    assert not errors,errors
    for w,h in [(320,690),(844,390),(1360,760)]:
        page.set_viewport_size({'width':w,'height':h})
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth'),w
    print('GREEN:',len(records),'clips;',sum(r['n'] for r in records),'sampled poses;',len(records),'midpoint passes computed independently; 4 screen sizes.')
    browser.close()
