#!/usr/bin/env python3
"""Local built menu/class-lock matrix, no live login or save writes.

An engine without a usable WebGL context is blocked, never a passing test.
This is browser UI compatibility, not natural first-ten-minute gameplay,
physical-device FPS or APK verification.
"""
import argparse
import json
import os
import re
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[2]
PROFILES = [
    ("desktop", 1280, 800, False),
    ("phone-landscape", 851, 393, True),
    ("phone-portrait", 393, 851, True),
    ("ipad", 1024, 768, True),
]
URL = "http://127.0.0.1:37285/"
PLAYABLE = {"sovalye", "cadi"}


def matrix(engines, profiles):
    html = (ROOT / "index.html").read_text(encoding="utf-8")
    results = []
    with sync_playwright() as p:
        for engine in engines:
            launch = {}
            if engine == "chromium":
                launch = {"args": ["--no-sandbox", "--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"]}
                if os.getenv("KM_CHROMIUM"):
                    launch["executable_path"] = os.environ["KM_CHROMIUM"]
            try:
                with getattr(p, engine).launch(**launch) as b:
                    for label, width, height, touch in profiles:
                        errors, request_failures, probe = [], 0, None
                        try:
                            with b.new_context(viewport={"width": width, "height": height},
                                               has_touch=touch, is_mobile=touch and engine != "firefox",
                                               service_workers="block") as c:
                                # Existing class creator QA uses the same synthetic local
                                # test URL and aborts all assets. The test only validates
                                # DOM interactions; missing assets are not visual evidence.
                                def route(r):
                                    nonlocal request_failures
                                    if r.request.url == URL:
                                        r.fulfill(body=html, content_type="text/html; charset=utf-8")
                                    else:
                                        request_failures += 1
                                        r.abort()
                                c.route("**/*", route)
                                c.route_web_socket("**/*", lambda _: None)
                                page = c.new_page()
                                page.on("pageerror", lambda e: errors.append(str(e)[:250]))
                                # Probe on an independent about:blank canvas before the
                                # game. A host-side WebGL block is not an app regression.
                                probe = page.evaluate("""() => Object.fromEntries(['webgl','webgl2'].map(kind=>{
                                  let enabled=false;
                                  try { let gl=document.createElement('canvas').getContext(kind); enabled=!!gl; gl?.getExtension('WEBGL_lose_context')?.loseContext(); } catch {}
                                  return [kind,enabled];
                                }))""")
                                page.add_init_script("""localStorage.setItem('km_s1_seen','1');localStorage.setItem('km_ver_seen','qa');localStorage.setItem('km2set',JSON.stringify({sound:false,q:'low'}));const raf=requestAnimationFrame.bind(window);window.requestAnimationFrame=cb=>cb.name==='loop'?0:raf(cb);""")
                                page.goto(URL, wait_until="domcontentloaded", timeout=60000)
                                button = page.locator("#bNew")
                                button.wait_for(state="visible", timeout=60000)
                                page.wait_for_function("""() => {
                                  let button=document.querySelector('#bNew');
                                  return button && (!button.disabled || /webgl/i.test(button.textContent));
                                }""", timeout=60000)
                                if button.is_disabled():
                                    fallback=button.inner_text()
                                    assert re.search(r"webgl",fallback,re.I), fallback
                                    assert probe and not any(probe.values()), (fallback,probe)
                                    assert not errors, errors
                                    results.append({"engine":engine,"version":b.version,"profile":label,"status":"blocked","reason":"host_webgl_unavailable","webglProbe":probe,"fallbackVerified":True,"assetRequestsBlocked":request_failures})
                                    continue
                                button.click(timeout=60000)
                                page.locator("#createO:not(.hide)").wait_for(timeout=60000)
                                page.locator("#cName").fill("Sentetik")
                                cards = page.locator("#clsCards button[data-cls]")
                                keys = cards.evaluate_all("es=>es.map(e=>e.dataset.cls)")
                                assert set(keys) >= PLAYABLE and len(keys) == len(set(keys)) == 8, keys
                                for key in keys:
                                    card = page.locator(f'#clsCards button[data-cls="{key}"]')
                                    card.scroll_into_view_if_needed()
                                    (card.tap if touch else card.click)()
                                    assert card.get_attribute("aria-pressed") == "true", key
                                    assert (not page.locator("#cGo").is_disabled()) == (key in PLAYABLE), key
                                assert not errors, errors
                            results.append({"engine": engine, "version": b.version, "profile": label, "status": "passed", "webglProbe": probe, "classes": len(keys), "assetRequestsBlocked": request_failures})
                        except Exception as e:
                            results.append({"engine": engine, "version": b.version, "profile": label, "status": "failed", "webglProbe": probe, "error": str(e)[:350], "pageErrors": errors[:3], "assetRequestsBlocked": request_failures})
            except Exception as e:
                results.append({"engine": engine, "profile": "engine-launch", "status": "failed", "error": str(e)[:350]})
    return results


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--engine", action="append", choices=["chromium", "firefox", "webkit"])
    parser.add_argument("--profile", action="append", choices=[x[0] for x in PROFILES])
    parser.add_argument("--list", action="store_true")
    args = parser.parse_args()
    engines = list(dict.fromkeys(args.engine or ["chromium", "firefox", "webkit"]))
    profiles = [x for x in PROFILES if not args.profile or x[0] in args.profile]
    if args.list:
        print(json.dumps({"engines": engines, "profiles": [x[0] for x in profiles]}))
        return 0
    rows = matrix(engines, profiles)
    for row in rows:
        print(json.dumps(row, ensure_ascii=False), flush=True)
    return int(any(row["status"] != "passed" for row in rows))


if __name__ == "__main__":
    raise SystemExit(main())
