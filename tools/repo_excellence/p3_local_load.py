#!/usr/bin/env python3
"""R200/160 bounded local k6 fixture; never accepts a target URL."""
import argparse
import json
import os
from pathlib import Path
import selectors
import subprocess
import urllib.request
import urllib.error

HERE=Path(__file__).resolve().parent

def parse_port(server):
    with selectors.DefaultSelector() as sel:
        sel.register(server.stdout,selectors.EVENT_READ)
        if not sel.select(15):
            raise RuntimeError("Synthetic Worker startup timed out")
        ready=json.loads(server.stdout.readline())
    assert ready["host"]=="127.0.0.1" and 0<ready["port"]<65536
    return ready["port"]

def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--k6",required=True,type=Path,help="Absolute path to checksum-verified k6 v2.4.0")
    args=parser.parse_args()
    k6=args.k6.resolve(strict=True)
    version=subprocess.check_output([str(k6),"version"],text=True,timeout=10)
    if not version.startswith("k6 v2.4.0 "):
        raise ValueError("Pinned k6 v2.4.0 required")
    env={k:os.environ[k] for k in ("PATH","HOME","TMP","TEMP","TMPDIR","SystemRoot") if k in os.environ}
    env.update({"TZ":"UTC","K6_NO_USAGE_REPORT":"true","K6_WEB_DASHBOARD":"false","NO_PROXY":"127.0.0.1"})
    server=subprocess.Popen(["node",str(HERE/"p3_local_load_server.mjs")],stdout=subprocess.PIPE,text=True,env=env)
    try:
        port=parse_port(server)
        origin=f"http://127.0.0.1:{port}"
        iterations=0
        for vus in (15,30,100):
            cmd=[str(k6),"run","--quiet","--no-color","--no-usage-report",
                 "-e",f"R200_LOCAL_ORIGIN={origin}","-e",f"R200_VUS={vus}",str(HERE/"p3_local_load.js")]
            r=subprocess.run(cmd,env=env,text=True,capture_output=True,timeout=45)
            if r.returncode:
                raise RuntimeError("k6 threshold failed: "+r.stdout[-2000:]+"\n"+r.stderr[-2000:])
            row=json.loads(r.stdout.strip())
            assert row["vus"]==vus and row["failureRate"]==0 and row["checkRate"]==1,row
            assert row["iterations"]>0 and row["requests"]>=row["iterations"]*2 and row["retries"]>0,row
            assert row["p95"]<500 and row["p99"]<1500,row
            iterations+=row["iterations"]
            print(json.dumps(row),flush=True)
        # Bypass application-level proxy env: requests remain local.
        opener=urllib.request.build_opener(urllib.request.ProxyHandler({}))
        with opener.open(origin+"/fixture/stats",timeout=5) as r:
            final=json.load(r)
        assert final=={"accounts":100,"revisions":iterations,"valid":True},(final,iterations)
        print(json.dumps({"scope":"loopback synthetic Worker/SQLite","final":final,"noDuplicateRevision":True}),flush=True)
    finally:
        server.terminate()
        try:server.wait(timeout=5)
        except subprocess.TimeoutExpired:
            server.kill();server.wait(timeout=5)
    return 0

if __name__=="__main__":
    raise SystemExit(main())
