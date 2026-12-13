"""Browser checks for optional 100STYLE + additional ACCAD in one catalog.
The extension fixture is local and exercise-only; real catalog data is verified separately.
"""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
import json
import os
import zlib
from playwright.sync_api import expect, sync_playwright

root=Path(__file__).resolve().parents[2]
base=json.loads((root/'editor/mocap/index.json').read_text())
standard=lambda id:next(row for row in base['motions'] if row['id']==id)
fixture_styles=[dict(standard('Female1_A07_Crouch'),id='STYLE_Strutting_walk',set='100STYLE',provider='100style',style='Strutting',name='Gösterişli yürüyüş',group='B',original='Strutting_Walk.bvh',note='omuz örneği'),
                dict(standard('Female1_A01_Stand'),id='ACCAD_Extra_Test',set='Female1',provider='accad',name='Ek ACCAD denemesi',original='Extra_ACCAD.bvh')]
data=bytearray()
for item in fixture_styles:
    src=zlib.decompress((root/f"editor/mocap/part-{item['part']:02d}.bin").read_bytes())[item['a']:item['a']+item['l']]
    item['a'],item['part']=len(data),0
    data.extend(src)
extension_bin=zlib.compress(data)
extension=dict(base,motions=fixture_styles)

class Quiet(SimpleHTTPRequestHandler):
    def log_message(self,*_):pass
    def copyfile(self,a,b):
        try:super().copyfile(a,b)
        except (ConnectionResetError,BrokenPipeError):pass

def main():
    with ThreadingHTTPServer(('127.0.0.1',0),partial(Quiet,directory=root)) as srv,sync_playwright() as w:
        Thread(target=srv.serve_forever,daemon=True).start()
        origin=f'http://127.0.0.1:{srv.server_port}/'
        args=['--no-sandbox','--disable-crash-reporter','--no-zygote','--single-process','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']
        b=w.chromium.launch(executable_path=os.environ.get('KM_CHROMIUM'),args=args)
        ctx=b.new_context(**w.devices['iPhone 13'],accept_downloads=True,service_workers='block')
        page=ctx.new_page();errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
        page.add_init_script("""window.credits351=[];
        const ink351=CanvasRenderingContext2D.prototype.fillText;
        CanvasRenderingContext2D.prototype.fillText=function(msg,...rest){if(this.canvas.width===1050)window.credits351.push(msg);return ink351.call(this,msg,...rest);};""")
        decision='fixture'; waiting=[]
        def ext_index(route):
            if decision=='fixture':waiting.append(route)
            elif decision=='invalid':route.fulfill(json=dict(extension,joints=['Broken']*22))
            else:route.fulfill(status=404)
        page.route('**/editor/mocap-style/index.json?v=351',ext_index)
        page.route('**/editor/mocap-style/part-00.bin?v=351', lambda r:r.fulfill(body=extension_bin,content_type='application/octet-stream'))
        nav=lambda q='':page.goto(origin+'editor/mocap.html'+q,wait_until='domcontentloaded')
        record=lambda:page.locator('#moc-id')
        status=lambda:page.locator('#moc-catalog-status')
        wait_play=lambda:expect(page.locator('#moc-play')).to_be_enabled(timeout=16000)
        page.goto(origin+'editor/',wait_until='domcontentloaded')
        page.get_by_role('link',name='Mocap',exact=True).tap()
        wait_play();expect(record()).to_have_value('Female1_A07_Crouch')
        assert record().locator('option').count()==213
        assert waiting;waiting.pop().fulfill(json=extension)
        expect(status()).to_have_text('214 ACCAD · 1 100STYLE klibi hazır.')
        assert record().locator('option').count()==215
        expect(page.locator('#moc-hero')).to_be_visible()
        page.locator('#moc-style').select_option('Strutting')
        expect(record()).to_have_value('STYLE_Strutting_walk');wait_play()
        expect(page.locator('#moc-info')).to_contain_text('omuz örneği')
        expect(page.locator('#moc-credit')).to_contain_text('Ian Mason, Sebastian Starke, Taku Komura')
        expect(page.locator('#moc-credit a').last).to_have_attribute('href','https://creativecommons.org/licenses/by/4.0/')
        expect(page.locator('#moc-hero')).to_be_hidden()
        page.locator('#moc-search').fill('gösterişli omuz')
        assert record().locator('option').count()==1
        old=page.locator('#moc-view').evaluate('c=>c.toDataURL()')
        page.locator('#moc-play').tap()
        page.wait_for_function("old=>document.querySelector('#moc-view').toDataURL()!==old",arg=old)
        with page.expect_download() as f:page.locator('#moc-export').tap()
        assert f.value.path().read_bytes()[:2]==b'\xff\xd8'
        assert any('Ian Mason, Sebastian Starke, Taku Komura' in s for s in page.evaluate('credits351'))
        assert any('CC BY 4.0 · ianxmason.com/100style' in s for s in page.evaluate('credits351'))
        page.locator('#moc-search').fill('')
        page.locator('#moc-set').select_option('accad-all')
        page.locator('#moc-group').select_option('C')
        assert record().locator('option').count()==81
        page.locator('#moc-group').select_option('')
        record().select_option('ACCAD_Extra_Test');wait_play()
        expect(page.locator('#moc-credit')).to_contain_text('CC BY 3.0')
        expect(page.locator('#moc-hero')).to_be_hidden()
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
        # Pending extension must not erase an incoming clip link.
        nav('?klip=STYLE_Strutting_walk')
        wait_play()
        assert 'klip=STYLE_Strutting_walk' in page.url
        waiting.pop().fulfill(json=extension)
        expect(record()).to_have_value('STYLE_Strutting_walk');wait_play()
        for verdict in ['missing','invalid']:
            decision=verdict;nav();wait_play()
            expect(status()).to_contain_text('ACCAD kayıtları çalışmaya devam ediyor')
            assert record().locator('option').count()==213
            expect(page.locator('#moc-hero')).to_be_visible()
        assert not errors,errors
        print('iPhone 13 emulation: optional/invalid extension fallback, direct deep link, 215 fixture records, source/style/search, playback, cross-pack offset 0, both credits, JPEG and ACCAD pilot OK')
        b.close()
if __name__=='__main__':main()
