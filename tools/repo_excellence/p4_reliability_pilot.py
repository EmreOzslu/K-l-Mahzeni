#!/usr/bin/env python3
"""Run exact legacy, release and protocol fixtures in a temporary source copy."""
import argparse
import hashlib
import os
from pathlib import Path
import shutil
import subprocess
import tempfile

ROOT=Path(__file__).resolve().parents[2]
R="tools/repo_excellence/"

def main():
    ap=argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--only",action="append",choices=("legacy","release","mqtt","brorest"))
    args=ap.parse_args()
    selected=set(args.only or ("legacy","release","mqtt","brorest"))
    files=set()
    if "legacy" in selected:
        files.update(("index.html","tools/tests/sahne766.cjs","tools/tests/eski_kayit1118.cjs"))
        files.update(str(f.relative_to(ROOT)) for f in (ROOT/"tools/tests/kayit/eski").glob("*.json"))
    if "release" in selected:
        files.update(("tools/tests/web-update-safe.cjs","ops/cloudflare/km-version.js"))
    if "mqtt" in selected:
        files.update(("src/js/ag/12b_room.js",R+"p4_mqtt_trace.cjs",R+"p4_mqtt_wire.test.cjs"))
    if "brorest" in selected:
        files.update(("ops/cloudflare/account/brorest.mjs","ops/cloudflare/account/brorest-game.js",
                      "ops/cloudflare/account/online-sync.js",R+"p4_brorest_local_ws.test.mjs",
                      R+"d1-dev/package.json",R+"d1-dev/package-lock.json"))
    env={k:os.environ[k] for k in ("PATH","HOME","TMP","TEMP","TMPDIR","SystemRoot","HTTPS_PROXY","HTTP_PROXY","NO_PROXY") if k in os.environ}
    env.update({"TZ":"UTC","NODE_ENV":"test","KM_TOHUM":"314159","KM_TARIH":"2026-12-24"})
    with tempfile.TemporaryDirectory(prefix="ashbelow-r200-p4-") as temp:
        root=Path(temp)
        for f in sorted(files):
            target=root/f;target.parent.mkdir(parents=True,exist_ok=True);shutil.copyfile(ROOT/f,target)
        baseline={f:hashlib.sha256((root/f).read_bytes()).hexdigest() for f in files}
        def run(cmd,extra=None,timeout=120):
            subprocess.run(cmd,cwd=root,env={**env,**(extra or {})},check=True,timeout=timeout)
        if "legacy" in selected:run(["node","--expose-gc","tools/tests/eski_kayit1118.cjs"],timeout=300)
        if "release" in selected:run(["node","tools/tests/web-update-safe.cjs"])
        if "mqtt" in selected:
            run(["node","--test",R+"p4_mqtt_wire.test.cjs"])
            fixture=root/"reject-fixture.json"
            run(["node",R+"p4_mqtt_trace.cjs","--fixture",str(fixture)])
            run(["node",R+"p4_mqtt_trace.cjs","--replay",str(fixture)])
            # Duplicate JSON keys cannot silently change a persisted replay.
            bad=root/"invalid-fixture.json";bad.write_text('{"schema":1,"schema":1,"seed":1,"expected":"parser_rejected","chunks":["3080808080"]}',encoding="utf-8")
            result=subprocess.run(["node",R+"p4_mqtt_trace.cjs","--replay",str(bad)],cwd=root,env=env,capture_output=True,text=True,timeout=10)
            if result.returncode==0 or "Noncanonical or duplicate trace key" not in result.stderr:
                raise RuntimeError("Duplicate trace key was not rejected")
        if "brorest" in selected:
            deps=root/"deps";deps.mkdir()
            for name in ("package.json","package-lock.json"):shutil.copyfile(root/R/"d1-dev"/name,deps/name)
            run(["npm","ci","--prefix",str(deps),"--ignore-scripts","--no-audit","--no-fund"],timeout=180)
            run(["node","--test","--test-timeout=60000",R+"p4_brorest_local_ws.test.mjs"],{"KM_D1_DEPS":str(deps)})
        for f,digest in baseline.items():
            if hashlib.sha256((root/f).read_bytes()).hexdigest()!=digest:
                raise RuntimeError("Fixture mutated a staged source file: "+f)
        print("P4 reliability pilot passed; unchanged staged sources:",len(baseline))
    return 0

if __name__=="__main__":
    raise SystemExit(main())
