#!/usr/bin/env python3
"""Loopback-only Chromium demo smoke from a completed staged artifact directory."""
from __future__ import annotations

import argparse
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import json
from pathlib import Path
import shutil
import re
import threading
import time
from urllib.parse import urlsplit

from playwright.sync_api import sync_playwright, Error as PlaywrightError

SHA_KEYS={"release"}


class QuietStatic(SimpleHTTPRequestHandler):
    def log_message(self,*args):
        pass
    def end_headers(self):
        self.send_header("Cache-Control","no-store")
        super().end_headers()


def version(root,expected):
    if not re.fullmatch(r"[a-f0-9]{40}",expected):
        raise ValueError("full_release_sha_required")
    value=json.loads((root/"version.json").read_text())
    if not isinstance(value,dict) or set(value)!=SHA_KEYS or value["release"]!=expected:
        raise ValueError("staged_release_identity_mismatch")


def smoke(root,expected,executable,character=False):
    version(root,expected)
    server=ThreadingHTTPServer(("127.0.0.1",0),partial(QuietStatic,directory=str(root)))
    thread=threading.Thread(target=server.serve_forever,daemon=True);thread.start()
    origin=f"http://127.0.0.1:{server.server_port}"
    blocked=0;errors=[];failed=[];http_errors=[];console_errors=0
    start=time.monotonic()
    report={"sha":expected,"loopback_only":True,"gameplay_tested":False,"cloud_save_tested":False,
            "service_worker_tested":False,"physical_fps_tested":False}
    try:
        with sync_playwright() as pw:
            browser=pw.chromium.launch(executable_path=executable,headless=True,
                         args=["--no-sandbox","--use-gl=angle","--use-angle=swiftshader",
                               "--enable-unsafe-swiftshader","--disable-background-networking"])
            context=browser.new_context(viewport={"width":1024,"height":768},service_workers="block")
            page=context.new_page()

            def route(r):
                nonlocal blocked
                if r.request.url.startswith(origin+"/"):
                    r.continue_()
                else:
                    blocked+=1;r.abort()

            def response(r):
                if r.url.startswith(origin+"/") and r.status>=400:
                    http_errors.append([r.status,urlsplit(r.url).path])

            def request_failed(r):
                if r.url.startswith(origin+"/"):
                    failed.append(urlsplit(r.url).path)

            def console(msg):
                nonlocal console_errors
                if msg.type=="error":
                    console_errors+=1
            page.route("**/*",route)
            page.on("pageerror",lambda e: errors.append(type(e).__name__))
            page.on("response",response)
            page.on("requestfailed",request_failed)
            page.on("console",console)
            try:
                nav=page.goto(origin+"/",wait_until="domcontentloaded",timeout=90000)
                report["root_http"]=nav.status if nav else None
                page.wait_for_selector("#bNew",state="attached",timeout=60000)
                # Use only the real menu, no game debug state mutation or forced interaction.
                report["new_game_button_present"]=True
                report["new_game_button_visible"]=page.locator("#bNew").is_visible()
                report["canvas_present"]=page.locator("canvas").count()>0
                if character:
                    page.locator("#bNew").click(timeout=20000)
                    page.wait_for_selector("#cName",state="visible",timeout=20000)
                    page.wait_for_selector("#cGo",state="visible",timeout=20000)
                    page.locator("#cName").fill("StagedQA")
                    report["character_ui_reached"]=True
                else:
                    report["character_ui_reached"]=False
                report["outcome"]="pass" if report["root_http"]==200 and report["new_game_button_visible"] and report["canvas_present"] and not errors else "fail"
            except Exception as exc:
                report.update(outcome="fail",reason=type(exc).__name__)
            finally:
                context.close();browser.close()
    finally:
        server.shutdown();server.server_close();thread.join(timeout=2)
    if errors or any(path!="/favicon.ico" for status,path in http_errors):
        report["outcome"]="fail"
    report.update({"page_errors":len(errors),"console_errors":console_errors,
                   "external_requests_blocked":blocked,"local_http_errors":http_errors,
                   "local_request_failures":failed,
                   "seconds":round(time.monotonic()-start,3)})
    return report


def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument("--demo",required=True,type=Path)
    p.add_argument("--sha",required=True)
    p.add_argument("--chromium",default=shutil.which("chromium"))
    p.add_argument("--character",action="store_true")
    p.add_argument("--out",type=Path)
    a=p.parse_args()
    if not a.chromium:
        p.error("Chromium executable not found")
    try:
        result=smoke(a.demo.resolve(),a.sha,a.chromium,a.character)
    except (OSError,ValueError,PlaywrightError) as exc:
        result={"outcome":"fail","reason":type(exc).__name__}
    if a.out:
        with a.out.open("x",encoding="utf-8") as out:
            json.dump(result,out,indent=2)
            out.write("\n")
    print(json.dumps(result))
    return 0 if result["outcome"]=="pass" else 1


if __name__=="__main__":
    raise SystemExit(main())
