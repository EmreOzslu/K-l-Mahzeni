"""Playwright browser validation of all published preview buffers and the linked Avcı pilot."""
from functools import partial
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from pathlib import Path
import os,threading
from playwright.sync_api import sync_playwright,expect
root=Path(__file__).resolve().parents[2]
class Quiet(SimpleHTTPRequestHandler):
    def log_message(self,*_):pass

opts={}
if os.environ.get('KM_CHROMIUM'):
    opts={'executable_path':os.environ['KM_CHROMIUM'],'args':['--no-sandbox','--disable-crash-reporter','--disable-crashpad','--noerrdialogs','--no-zygote','--single-process','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}
with ThreadingHTTPServer(('127.0.0.1',0),partial(Quiet,directory=root)) as s,sync_playwright() as w:
    threading.Thread(target=s.serve_forever,daemon=True).start()
    wk=bool(os.environ.get('KM_WEBKIT')); b=(w.webkit if wk else w.chromium).launch(**opts)
    c=b.new_context(**w.devices['iPhone 13'],accept_downloads=True,service_workers='block');p=c.new_page();errs=[]
    p.on('pageerror',lambda e:errs.append(str(e)))
    js=(root/'editor/mocap.js').read_text()
    hook="""window.mocapTest=async()=>{
       let count=0,total=0;
       for(const row of book.motions){
         const a=decode(await part(row),row);
         if(a.length!==row.n*66||a.some(x=>!Number.isFinite(x)))throw Error(row.id);
         count++;total+=row.n;
       }
       return [count,total];
    };"""
    c.route('**/editor/mocap.js*',lambda r:r.fulfill(body=js.replace('resize();requestAnimationFrame(frame);',hook+'\nresize();requestAnimationFrame(frame);'),content_type='text/javascript'))
    # This original-catalog regression deliberately verifies that its 213 still work on their own.
    c.route('**/editor/mocap-style/index.json*',lambda r:r.fulfill(status=404))
    origin=f'http://127.0.0.1:{s.server_port}/'
    p.goto(origin+'editor/')
    p.get_by_role('link',name='Mocap',exact=True).tap()
    expect(p.locator('#moc-play')).to_be_enabled(timeout=16000)
    assert p.locator('#moc-id option').count()==213
    expect(p.locator('#moc-id')).to_have_value('Female1_A07_Crouch')
    if not wk:
        result=p.evaluate('window.mocapTest()');assert result[0]==213 and result[1]>9000;print('all source previews:',result,flush=True)
    def snap(sel):return p.locator(sel).evaluate('c=>c.toDataURL()')
    old=snap('#moc-view')
    p.locator('#moc-seek').evaluate("(e)=>{e.value=550;e.dispatchEvent(new Event('input'))}")
    p.wait_for_function("a=>document.querySelector('#moc-view').toDataURL()!==a",arg=old)
    p.locator('[data-cam=side]').tap()
    expect(p.locator('#moc-hero')).to_be_visible()
    with p.expect_download(timeout=12000)as d:p.locator('#moc-export').tap()
    assert d.value.path().read_bytes()[:2]==b'\xff\xd8'
    p.locator('#moc-group').select_option('C')
    assert p.locator('#moc-id option').count()==81
    expect(p.locator('#moc-play')).to_be_enabled()
    p.locator('#moc-search').fill('olmayan bir hareket')
    expect(p.locator('#moc-id')).to_be_disabled()
    p.locator('#moc-search').fill('')
    p.locator('#moc-group').select_option('')
    p.locator('#moc-id').select_option('Female1_A07_Crouch')
    expect(p.locator('#moc-hero')).to_be_visible()
    assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
    p.locator('#moc-hero').tap()
    expect(p.locator('#share-pose')).to_be_enabled(timeout=25000)
    expect(p.locator('#hero')).to_have_value('avci')
    expect(p.locator('#clip')).to_have_value('accad_female1_a07_avci')
    p.locator('[data-angle=side]').tap()
    old=snap('#view canvas')
    p.locator('#time').evaluate("(e)=>{e.value=760;e.dispatchEvent(new Event('input'))}")
    p.wait_for_function("a=>document.querySelector('#view canvas').toDataURL()!==a",arg=old)
    expect(p.locator('#model-status')).to_contain_text('Gerçek mocap')
    if os.environ.get('KM_MOCAP_SCREENSHOT'):
        p.locator('#view').screenshot(path=os.environ['KM_MOCAP_SCREENSHOT'])
    assert not errs,errs
    print(b.browser_type.name,'mobile workshop entry, catalog, filtering, image share and gameplay-model pilot verified')
    b.close()
