"""Unmodified production bundle: start page and real New Character control.

Run with Python Playwright and an installed Chromium. CHROMIUM can name a binary;
use ENGINE=webkit with a Playwright WebKit installation to check that engine.
"""
import functools
import http.server
import os
from pathlib import Path
import threading
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[2]
if os.getenv("KM_BOOT_BASE"):
    root = Path(os.environ["KM_BOOT_BASE"]).resolve()

class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *_):
        pass
    def copyfile(self, src, dst):
        try:
            super().copyfile(src, dst)
        except (BrokenPipeError, ConnectionResetError):
            pass

with http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(Quiet, directory=root)) as server:
    threading.Thread(target=server.serve_forever, daemon=True).start()
    with sync_playwright() as p:
        engine = os.getenv("ENGINE", "chromium")
        browser = p.webkit.launch() if engine == "webkit" else p.chromium.launch(
            executable_path=os.getenv("CHROMIUM"),
            args=["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader",
                  "--no-sandbox", "--disable-dev-shm-usage"])
        for w, h in [(1180, 820), (851, 393)]:
            context = browser.new_context(viewport={"width": w, "height": h}, has_touch=True)
            page = context.new_page()
            errors = []
            page.on("pageerror", lambda e: errors.append(str(e)))
            page.route("**/assets/snd/**", lambda r: r.abort())
            page.goto(f"http://127.0.0.1:{server.server_port}/?lang=tr", wait_until="domcontentloaded")
            result = page.wait_for_function("""() => {
                const button = document.querySelector('#bNew');
                const err = document.body.innerText.match(/(?:Cannot access|before initialization)[^\n]*/i);
                if (err) return {error: err[0]};
                return button && !button.disabled && /karakter/i.test(button.textContent)
                    && window.__km?.Z?.kind === 'town' ? {ready: true} : null;
            }""".replace("[^\n]", "[^\\n]"), polling=120, timeout=25000).json_value()
            assert result.get("ready"), result
            page.locator("#bNew").click(timeout=14000)
            page.locator("#createO:not(.hide)").wait_for(timeout=13000)
            assert not errors, errors
            print(engine, f"{w}x{h}", "menu ready + character creation opened", flush=True)
            context.close()
