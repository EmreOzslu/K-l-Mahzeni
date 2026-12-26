#!/usr/bin/env python3
"""Run pinned Vitest/Stryker/Spectral against a minimal temporary source copy."""
import argparse
import hashlib
import os
from pathlib import Path
import shutil
import subprocess
import tempfile

ROOT=Path(__file__).resolve().parents[2]
R="tools/repo_excellence/"
SOURCE="ops/cloudflare/account/weekly1055.mjs"
FILES=[SOURCE,R+"p3_vitest.test.mjs",R+"p3_vitest.config.mjs",R+"p3_stryker.conf.mjs",
       R+"p3_openapi.json",R+"p3_spectral.json",R+"p3_spectral_test.cjs",R+"save_api_contracts.schema.json"]

def digest(p):return hashlib.sha256(p.read_bytes()).hexdigest()

def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--only",action="append",choices=["vitest","mutation","spectral"])
    args=parser.parse_args()
    selected=set(args.only or ["vitest","mutation","spectral"])
    with tempfile.TemporaryDirectory(prefix="ashbelow-r200-p3-") as location:
        temp=Path(location)
        for item in FILES:
            target=temp/item;target.parent.mkdir(parents=True,exist_ok=True)
            shutil.copyfile(ROOT/item,target)
        for name in ("package.json","package-lock.json"):
            shutil.copyfile(ROOT/R/"p3-dev"/name,temp/name)
        base_hash=digest(temp/SOURCE)
        # Never install in the game checkout; no arbitrary NODE_OPTIONS or tokens.
        environment={k:os.environ[k] for k in ("PATH","HOME","TMP","TEMP","TMPDIR","SystemRoot","HTTPS_PROXY","HTTP_PROXY","NO_PROXY") if k in os.environ}
        environment.update({"CI":"true","TZ":"UTC","NPM_CONFIG_FUND":"false","NPM_CONFIG_AUDIT":"false"})
        subprocess.run(["npm","ci","--ignore-scripts","--no-audit","--no-fund"],cwd=temp,env=environment,check=True,timeout=180)
        commands={
            "vitest":[str(temp/"node_modules/.bin/vitest"),"run","--config",R+"p3_vitest.config.mjs"],
            "mutation":[str(temp/"node_modules/.bin/stryker"),"run",R+"p3_stryker.conf.mjs"],
            "spectral":["node",R+"p3_spectral_test.cjs"],
        }
        for name,command in commands.items():
            if name in selected:
                subprocess.run(command,cwd=temp,env=environment,check=True,timeout=180)
        assert digest(temp/SOURCE)==base_hash,"Stryker changed the unmutated staging source"
        print("P3 pilot passed; staging source SHA256 unchanged:",base_hash)
    return 0

if __name__=="__main__":
    raise SystemExit(main())
