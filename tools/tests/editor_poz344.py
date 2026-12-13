"""Run with Playwright installed; optional KM_CHROMIUM or KM_WEBKIT=1."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from hashlib import sha256
import os, threading
from playwright.sync_api import sync_playwright, expect

root = Path(__file__).resolve().parents[2]
class Quiet(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass

with ThreadingHTTPServer(('127.0.0.1', 0), partial(Quiet, directory=root)) as s, sync_playwright() as w:
    threading.Thread(target=s.serve_forever, daemon=True).start()
    base = f'http://127.0.0.1:{s.server_port}/'
    opts = {}
    if os.environ.get('KM_CHROMIUM'):
        opts['executable_path'] = os.environ['KM_CHROMIUM']
        opts['args'] = ['--no-sandbox', '--disable-crash-reporter', '--disable-crashpad', '--noerrdialogs', '--no-zygote', '--single-process',
                        '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader']
    b = (w.webkit if os.environ.get('KM_WEBKIT') else w.chromium).launch(**opts)
    c = b.new_context(**w.devices['iPhone 13'], accept_downloads=True, service_workers='block')
    p = c.new_page()
    errors = []
    p.on('pageerror', lambda e: errors.append(str(e)))
    p.on('dialog', lambda d: d.dismiss())
    p.goto(base+'editor/')
    p.get_by_role('link', name='3B Poz', exact=True).tap()
    expect(p.locator('h1')).to_have_text('3B Poz Atölyesi')
    expect(p.locator('#share-pose')).to_be_enabled(timeout=25000)
    expect(p.locator('#hero')).to_have_value('avci')
    assert p.locator('#clip option').count() == 66
    assert p.evaluate('document.documentElement.scrollWidth<=innerWidth')
    def change(selector,val):
        p.locator(selector).evaluate("(el,v)=>{el.value=v;el.dispatchEvent(new Event('input',{bubbles:true}));}", str(val))
    canvas=p.locator('#view canvas')
    before=canvas.evaluate('c=>c.toDataURL()')
    p.locator('[data-angle=side]').tap()
    p.wait_for_function("a=>document.querySelector('#view canvas').toDataURL()!==a",arg=before)
    side=canvas.evaluate('c=>c.toDataURL()')
    p.locator('#clip').select_option('light_a')
    change('#time',450)
    p.wait_for_function("a=>document.querySelector('#view canvas').toDataURL()!==a",arg=side)
    expect(p.locator('#model-status')).to_contain_text('Gölge Avcısı')
    p.wait_for_timeout(280)
    baseline=canvas.evaluate('c=>c.toDataURL()')
    p.locator('#bone').select_option('calf_l')
    change('#pitch',36)
    expect(p.locator('#pitch-value')).to_have_text('36°')
    change('#hip-height',-13)
    expect(p.locator('#hip-height-value')).to_have_text('-13 cm')
    p.wait_for_function("a=>document.querySelector('#view canvas').toDataURL()!==a",arg=baseline)
    after=canvas.evaluate('c=>c.toDataURL()')
    p.locator('#compare').tap()
    p.wait_for_timeout(280)
    clean=canvas.evaluate('c=>c.toDataURL()')
    assert clean!=after,(canvas.evaluate('c=>[c.width,c.height]'),p.locator('#model-status').inner_text())
    p.locator('#compare').tap()
    p.wait_for_timeout(280)
    assert clean!=canvas.evaluate('c=>c.toDataURL()')
    p.locator('#compare').tap()
    p.wait_for_timeout(280)
    assert clean==canvas.evaluate('c=>c.toDataURL()')
    p.locator('#compare').tap()
    p.locator('#pose-note').fill('Sol diz ve kalça için prova.')
    if os.environ.get('KM_POSE_SCREENSHOT'):
        p.screenshot(path=os.environ['KM_POSE_SCREENSHOT'],full_page=True)
    with p.expect_download(timeout=9000) as result:
        p.locator('#share-pose').tap()
    path = result.value.path()
    assert result.value.suggested_filename.endswith('.jpg') and path.read_bytes()[:2]==b'\xff\xd8'
    assert path.stat().st_size > 22000
    p.locator('#to-reference').tap()
    expect(p.locator('#subject')).to_have_value(__import__('re').compile(r'^Gölge Avcısı · '))
    expect(p.locator('#status')).to_contain_text('İki 3B poz aktarıldı')
    h1=p.locator('#photo').get_attribute('src')
    p.get_by_role('button',name='İstediğim örnek',exact=True).tap()
    h2=p.locator('#photo').get_attribute('src')
    assert h1.startswith('data:image/jpeg') and h2.startswith('data:image/jpeg') and h1!=h2
    assert 'Sol diz' in p.locator('#want').input_value()
    if not os.environ.get('KM_WEBKIT'):
        p.goto(base+'editor/poz.html')
        expect(p.locator('#share-pose')).to_be_enabled(timeout=25000)
        snapshots=[]
        for k in ['sovalye','bekci','arbalet','rahibe','dansci','cadi','rahip','avci']:
            previous=canvas.evaluate('c=>c.toDataURL()')
            name=p.locator('#hero option[value='+k+']').inner_text()
            p.locator('#hero').select_option(k)
            expect(p.locator('#share-pose')).to_be_enabled(timeout=25000)
            assert p.locator('#clip option').count()==(66 if k=='avci' else 65)
            expect(p.locator('#model-status')).to_contain_text(name+' · Nöbet',timeout=25000)
            p.wait_for_function("a=>document.querySelector('#view canvas').toDataURL()!==a",arg=previous,timeout=8000)
            p.wait_for_timeout(120)
            snapshots.append(sha256(canvas.evaluate('c=>c.toDataURL()').encode()).hexdigest())
        assert len(set(snapshots))==8
    assert not errors,errors
    print(b.browser_type.name,'mobile taps, model, timeline, joint rotation, hip offset, repeatable original pose, JPEG and 2-board handoff verified')
    if not os.environ.get('KM_WEBKIT'):
        print('Eight real classes loaded with 65 classes of shared clips and the Avcı capture pilot')
    c.close()
    b.close()
