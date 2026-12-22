#!/usr/bin/env python3
"""Usage: KM_CHROME=/path/to/chromium python tools/tests/editor_referans343.py."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from tempfile import TemporaryDirectory
import json
import os
import subprocess
import threading
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[2]


class Server(SimpleHTTPRequestHandler):
    def log_message(self, *_):
        pass


def main():
    with TemporaryDirectory() as scratch, ThreadingHTTPServer(('127.0.0.1', 0), partial(Server, directory=root)) as srv, sync_playwright() as w:
        threading.Thread(target=srv.serve_forever, daemon=True).start()
        origin = 'http://127.0.0.1:' + str(srv.server_port)
        args = ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader']
        b = w.chromium.launch(executable_path=os.environ.get('KM_CHROME'), args=args)
        video = Path(scratch, 'test.webm')
        subprocess.run(['ffmpeg', '-loglevel', 'error', '-f', 'lavfi', '-i', 'testsrc2=size=320x180:rate=12:duration=2',
                        '-c:v', 'libvpx-vp9', '-b:v', '0', '-crf', '38', str(video)], check=True)
        errors = []
        contexts = [
            {'viewport': {'width': 390, 'height': 844}, 'is_mobile': True, 'has_touch': True, 'device_scale_factor': 3},
            {'viewport': {'width': 820, 'height': 1180}, 'is_mobile': True, 'has_touch': True, 'device_scale_factor': 2},
            {'viewport': {'width': 320, 'height': 568}, 'is_mobile': True, 'has_touch': True, 'device_scale_factor': 2},
            {'viewport': {'width': 1440, 'height': 900}},
        ]
        for spec in contexts:
            ctx = b.new_context(**spec, accept_downloads=True)
            ctx.grant_permissions(['clipboard-read', 'clipboard-write'])
            ctx.route('**/*', lambda r: r.continue_() if r.request.url.startswith(origin) else r.abort())
            p = ctx.new_page()
            p.on('pageerror', lambda err: errors.append(str(err)))
            p.on('dialog', lambda dialog: dialog.accept())
            p.goto(origin+'/editor/', wait_until='domcontentloaded')
            link=p.locator('#at-ref-link')
            if spec.get('has_touch'):
                link.tap()
            else:
                link.click()
            p.wait_for_url('**/editor/referans.html')
            width = spec['viewport']['width']
            assert p.evaluate('document.documentElement.scrollWidth<=innerWidth'), width
            p.locator('#demo').click()
            assert p.locator('#subject').input_value() == 'Gölge Avcısı · Hızlı Ok'
            assert p.locator('#meta-phase').input_value() == 'Çekiş / yüklenme'
            assert p.locator('#mark-list input').count() == 2
            p.locator('[data-board=current]').click()
            p.locator('#guide').click()
            p.locator('#marks').scroll_into_view_if_needed()
            stage = p.locator('#marks').bounding_box()
            xy = lambda x, y: (stage['x']+stage['width']*x, stage['y']+stage['height']*y)
            p.locator('#tag').select_option('Diz')
            if spec.get('has_touch'):
                p.touchscreen.tap(*xy(.34,.69))
            else:
                p.locator('#marks').focus()
                p.keyboard.press('ArrowDown')
                p.keyboard.press('Enter')
            p.locator('#mark-list input').first.fill('Diz daha dengeli.')
            p.locator('[data-mode=arrow]').click()
            p.locator('#marks').scroll_into_view_if_needed()
            stage = p.locator('#marks').bounding_box()
            a, z = xy(.37,.38), xy(.52,.62)
            if spec.get('has_touch'):
                p.touchscreen.tap(*a)
                p.touchscreen.tap(*z)
            else:
                p.mouse.move(*a)
                p.mouse.down()
                p.mouse.move(*z, steps=6)
                p.mouse.up()
            assert p.locator('#mark-list input').count() == 2
            def stored():
                return p.evaluate("JSON.parse(localStorage.getItem('km-editor-referans-v1'))")
            p.wait_for_function("JSON.parse(localStorage.getItem('km-editor-referans-v1'))?.boards.current.marks.length===2")
            d=stored()
            assert d['boards']['current']['marks'][1]['to'] is not None
            assert d['boards']['reference']['marks'][0]['tag']=='Kalça'
            p.reload(wait_until='domcontentloaded')
            assert p.locator('#mark-list input').first.input_value() == 'Diz daha dengeli.'
            p.locator('[data-category=Harita]').click()
            p.locator('#meta-area').fill('Kül Mahzeni 1. kat')
            assert 'Duvar' in p.locator('#tag').inner_text()
            p.locator('[data-category=HUD]').click()
            p.locator('#meta-size').fill('%18 büyüt')
            assert 'Can barı' in p.locator('#tag').inner_text()
            with p.expect_download() as img_export:
                p.locator('#share').click()
            image_file = img_export.value.path()
            assert image_file.read_bytes()[:2] == b'\xff\xd8' and image_file.stat().st_size<4_850_000
            with p.expect_download() as json_export:
                p.locator('#save-json').click()
            path = json_export.value.path()
            payload = json.loads(path.read_text())
            assert payload['meta']['HUD']['size']=='%18 büyüt' and payload['meta']['Harita']['area']=='Kül Mahzeni 1. kat'
            assert len(payload['boards']['current']['marks'])==2
            jsoncopy=Path(scratch, 'rehber.json')
            jsoncopy.write_text(json.dumps(payload))
            p.locator('#subject').fill('geçici')
            p.locator('#load-json').set_input_files(jsoncopy)
            p.wait_for_function("document.querySelector('#status').textContent.includes('Taslak açıldı')")
            assert p.locator('#subject').input_value()=='Gölge Avcısı · Hızlı Ok' and p.locator('#meta-size').input_value()=='%18 büyüt'
            p.locator('[data-board=reference]').click()
            if width==390 and os.environ.get('KM_EDITOR_SCREENSHOT'):
                p.screenshot(path=os.environ['KM_EDITOR_SCREENSHOT'], full_page=True)
            p.locator('[data-board=current]').click()
            capture=Path(scratch, 'ornek.jpg')
            capture.write_bytes(image_file.read_bytes())
            p.locator('#media').set_input_files(capture)
            p.wait_for_function("document.querySelector('#status').textContent==='Kare hazır.'")
            assert p.locator('#photo').get_attribute('alt').endswith('ornek.jpg')
            p.locator('#copy').click()
            p.wait_for_function("document.querySelector('#status').textContent.includes('kopyala')")
            p.locator('#media').set_input_files(video)
            p.wait_for_function("document.querySelector('#video').readyState>=2")
            p.evaluate("document.querySelector('#video').currentTime=1")
            p.wait_for_function("!document.querySelector('#video').seeking")
            p.locator('#capture').click()
            p.wait_for_function("document.querySelector('#status').textContent.includes('00:01.00')")
            assert p.locator('#mark-list input').count()==0
            assert p.evaluate('document.documentElement.scrollWidth<=innerWidth'), width
            print(f'{width}px: editor entry, demo, annotation, reload, HUD/map, JPEG, JSON, clipboard, local video frame OK')
            ctx.close()
        assert not errors, errors
        b.close()


if __name__ == '__main__':
    main()
