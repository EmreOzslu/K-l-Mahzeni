"""Browser smoke test for editor/hiz.html. Set CHROMIUM_BIN for a custom Chromium."""
import io
import json
import os
import sys
import urllib.request
from pathlib import Path
from PIL import Image
from playwright.sync_api import sync_playwright, expect

BASE = sys.argv[1] if len(sys.argv) > 1 else 'http://127.0.0.1:8951/editor/'
def img(name, color, size=(120, 80)):
    out = io.BytesIO()
    Image.new('RGBA', size, color).save(out, format='PNG')
    return {'name': name + '.png', 'mimeType': 'image/png', 'buffer': out.getvalue()}

with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.environ.get('CHROMIUM_BIN'), args=['--no-sandbox'])
    for w,h in ((320,568),(844,390),(1440,900)):
        context = browser.new_context(viewport={'width':w,'height':h}, accept_downloads=True,
                                      permissions=['clipboard-read','clipboard-write'])
        page = context.new_page()
        errors = []
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.goto(BASE+'hiz.html',wait_until='load')
        expect(page.get_by_role('heading',name='Üretim Masası')).to_be_visible()
        assert page.evaluate('document.documentElement.scrollWidth === window.innerWidth')
        page.locator('#example').click()
        expect(page.locator('#routes')).to_contain_text('377_sovalye_yuruyus_klip.js')
        expect(page.locator('#routes')).to_contain_text('388_sovalye_sirt_kalkani.js')
        page.locator('#source').fill('tipik_test')
        page.locator('#frame').fill('23')
        expect(page.locator('#ms')).to_have_value('383.333')
        page.locator('#fps').fill('30')
        page.locator('#ms').fill('400')
        expect(page.locator('#frame')).to_have_value('12')
        page.locator('#before').set_input_files(img('before',(255,0,60,255)))
        page.locator('#after').set_input_files(img('after',(60,255,0,255)))
        expect(page.locator('#wipe')).to_be_visible()
        page.locator('#split').fill('37')
        assert page.locator('#wipe').evaluate("el=>el.style.getPropertyValue('--split')")=='37%'
        page.locator('#raster').set_input_files(img('raster',(100,20,30,128),(256,128)))
        page.locator('#size').fill('64')
        for format in ('png','webp'):
            page.locator('#format').select_option(format)
            with page.expect_download() as transfer:
                page.locator('#convert').click()
            file = transfer.value
            assert file.suggested_filename.endswith('.'+format)
            with Image.open(file.path()) as converted:
                assert converted.size==(64,32)
                assert converted.convert('RGBA').getpixel((1,1))[3] == 128
        page.get_by_label('Kaynak ve hedef doğrulandı').check()
        expect(page.locator('#gate')).to_contain_text('1 / 4')
        page.locator('#copy').click()
        assert "tipik_test" in page.locator("#brief").input_value()
        assert '12 @ 30' in page.evaluate('navigator.clipboard.readText()')
        with page.expect_download() as exported:
            page.locator('#save').click()
        data=Path(exported.value.path()).read_bytes()
        card=json.loads(data)
        assert card['timing']=={'fps':30,'frame':12,'ms':400}
        assert card['marked']['source'] is True
        page.locator('#source').fill('başka')
        page.locator('#load').set_input_files({'name':'kart.json','mimeType':'application/json','buffer':data})
        expect(page.locator('#source')).to_have_value('tipik_test')
        expect(page.locator('#gate')).to_contain_text('0 / 4')
        card['fields']['scope']='<img src=x>'
        page.locator('#load').set_input_files({'name':'bozuk.json','mimeType':'application/json','buffer':json.dumps(card).encode()})
        expect(page.locator('#exportStatus')).to_contain_text('geçersiz')
        expect(page.locator('#source')).to_have_value('tipik_test')
        assert not errors, errors
        print(f'{w}x{h}: passed')
        context.close()
    browser.close()
