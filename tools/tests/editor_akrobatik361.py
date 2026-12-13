"""A/B-check new acrobatic hero studies and ACCAD source previews in actual 3-D assets. The existing game is not touched."""
from functools import partial
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from pathlib import Path
import os,threading,re
from playwright.sync_api import sync_playwright,expect
root=Path(__file__).resolve().parents[2]
class Quiet(SimpleHTTPRequestHandler):
    def log_message(self,*_):pass
HOOK=r"""
window.audit361=()=>{
 const lower=['pelvis','thigh_l','thigh_r','calf_l','calf_r','foot_l','foot_r'];
 const upper=['spine_03','head','upperarm_l','upperarm_r','lowerarm_l','lowerarm_r'];
 const get=(keys)=>keys.flatMap(k=>bones.get(k).matrixWorld.toArray());
 const clipsToTest=studyBank.items(current), out=[];
 for(const clip of clipsToTest){
  clips.value=clip.id;setClip(clip.id);
  let diff=0,low=0,curve=[];
  for(const p of [0,.19,.25,.40,.51,.64,.79,.92,1]){
   phase=p;apply(false);const a=get(lower),b=get(upper);apply(true);
   const c=get(lower),d=get(upper);let x=0;
   for(let i=0;i<a.length;i++)low=Math.max(low,Math.abs(a[i]-c[i]));
   for(let i=0;i<b.length;i++){const w=Math.abs(b[i]-d[i]);if(!Number.isFinite(w))throw Error(clip.id);x=Math.max(x,w);}
   curve.push(Math.round(x*10000));diff=Math.max(diff,x);
  }
  out.push([clip.id,diff,low,curve]);
 }
 clips.value=clipsToTest[0].id;setClip(clips.value);
 return out;
};
"""
opts={}
if os.environ.get('KM_CHROMIUM'):opts={'executable_path':os.environ['KM_CHROMIUM'],'args':['--no-sandbox','--disable-crash-reporter','--disable-crashpad','--noerrdialogs','--no-zygote','--single-process','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}
wk=bool(os.environ.get('KM_WEBKIT'))
if wk:opts={}
with ThreadingHTTPServer(('127.0.0.1',0),partial(Quiet,directory=root))as s,sync_playwright()as w:
    threading.Thread(target=s.serve_forever,daemon=True).start()
    b=(w.webkit if wk else w.chromium).launch(**opts)
    c=b.new_context(**w.devices['iPhone 13'],accept_downloads=True,service_workers='block')
    p=c.new_page();err=[]
    p.on('pageerror',lambda e:err.append(str(e)))
    txt=(root/'editor/poz.js').read_text();start="load(heroes.value);requestAnimationFrame(frame);"
    c.route('**/editor/poz.js*',lambda u:u.fulfill(body=txt.replace(start,HOOK+'\n'+start),content_type='text/javascript'))
    url=f'http://127.0.0.1:{s.server_port}/editor/'
    p.goto(url+'mocap.html')
    p.get_by_role('link',name='Akrobatik Dövüş',exact=False).first.tap()
    expect(p.locator('h1')).to_have_text('Akrobatik Dövüş')
    expect(p.locator('#share-pose')).to_be_enabled(timeout=25000)
    expect(p.locator('#combat-brief')).to_be_visible()
    expect(p.locator('#clip-count')).to_contain_text('16 toplam')
    passes=[];curves=set()
    for cls in (['avci'] if wk else ['avci','sovalye','bekci','arbalet','rahibe','dansci','cadi','rahip']):
        if cls!='avci':
            p.locator('#hero').select_option(cls)
            expect(p.locator('#share-pose')).to_be_enabled(timeout=22000)
        assert p.locator('#clip option').count()==2
        x=p.evaluate('window.audit361()')
        assert len(x)==2 and all(d>.04 and l==0 for _,d,l,_ in x),x
        for k,d,l,curve in x:
            assert tuple(curve)not in curves, (k,curve)
            curves.add(tuple(curve));passes.append(k)
    p.locator('#time').evaluate("(e)=>{e.value=460;e.dispatchEvent(new Event('input'));}")
    expect(p.locator('#compare')).to_have_text('Temel pozu göster')
    p.locator('#compare').tap()
    expect(p.locator('#compare')).to_have_text('Önerilen pozu göster')
    p.locator('#compare').tap()
    with p.expect_download(timeout=12000) as r:p.locator('#share-pose').tap()
    assert r.value.path().read_bytes()[:2]==b'\xff\xd8'
    if os.environ.get('KM_COMBAT_SAMPLE'):r.value.save_as(os.environ['KM_COMBAT_SAMPLE'])
    assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
    expect(p.locator('#combat-source')).to_have_attribute('href',re.compile(r'mocap\.html\?klip=.+'))
    p.get_by_role('link',name='Kaynaklar',exact=True).tap()
    expect(p.get_by_role('link',name='Kaydı oynat')).to_have_count(3)
    assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
    for item in ('quickwalk','sprint','swagger'):
        p.goto(url+'mocap.html?ek=361&klip=accad361_'+item)
        expect(p.locator('#moc-id')).to_have_value('accad361_'+item,timeout=28000)
        expect(p.locator('#moc-play')).to_be_enabled(timeout=16000)
        expect(p.locator('#moc-credit')).to_contain_text('CC BY 3.0')
        p.locator('#moc-seek').evaluate("(e)=>{e.value=600;e.dispatchEvent(new Event('input'));}")
        expect(p.locator('#moc-status')).to_contain_text(' sn')

    assert not err,err
    print(len(passes),'distinct visual curves, lower transforms exact, touch A/B, JPEG and three ACCAD source previews verified')
    b.close()
