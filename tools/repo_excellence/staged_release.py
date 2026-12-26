#!/usr/bin/env python3
"""Create complete local demo/beta release artifacts with exact manifests, no deploy."""
from __future__ import annotations

import argparse
import hashlib
import json
import os
from pathlib import Path
import re
import shutil
import subprocess
import sys
import tempfile
import time
from urllib.parse import urlsplit

import artifact_integrity as ai
import release_transition as transition

ROOT=Path(__file__).resolve().parents[2]
SHA=re.compile(r"[a-f0-9]{40}")
SPLIT=re.compile(r"game-([a-f0-9]{16})\.(?:js|css)")
BETA_URL="https://kul-mahzeni-beta.shy-hat-b0af.workers.dev"
BETA_EDITOR={"editor/animasyon.html","editor/animasyon.css","editor/animasyon.js",
             "vendor/three-r147/build/three.min.js","vendor/three-r147/examples/js/loaders/GLTFLoader.min.js"}
BETA_ACCOUNT={"signin.html","signin.css","signin.mjs","save-scope.js","gameplay-save.mjs",
              "gameplay-save-canonical.mjs","client.mjs"}
BETA_LOGIN_ART={"signin-art/wordmark.svg"}|{f"signin-art/class-{x}.webp" for x in
    ("arbalet","avci","bekci","cadi","dansci","rahibe","rahip","sovalye")}
BETA_BESTIARY={f"assets/ui/bestiary/folio-{i}.webp" for i in range(1,11)}
BETA_BASE={"manifest.webmanifest","icon-192.png","icon-512.png","index.html","km-version.js","version.json"}
DEMO_GENERATED={"km-version.js","version.json","_headers"}
DEMO_DENIED=("assets/snd/","assets/vo/","assets/varlik/","editor/","vendor/")


def names(root):
    result=[]
    for p in root.rglob("*"):
        if p.is_symlink():
            raise ValueError("package_symlink")
        if p.is_file():
            rel=p.relative_to(root).as_posix()
            ai.valid_rel(rel)
            if any(part.startswith(".") for part in rel.split("/")):
                raise ValueError("hidden_package_path")
            result.append(rel)
    ai.distinct_paths(result)
    return set(result)


def read_allowlist(source,kind):
    path=source/"ops/cloudflare"/(kind+".assets")
    rows=[line for line in path.read_text(encoding="utf-8").splitlines() if line.strip()]
    ai.distinct_paths(rows)
    return set(rows)


def static_layout(source, package, kind, sha):
    files=names(package)
    allowed=read_allowlist(source,kind)
    if kind=="demo":
        expected=(allowed-{"demo/index.html"})|{"index.html"}|DEMO_GENERATED
        if any(p.startswith(DEMO_DENIED) or p in BETA_ACCOUNT|BETA_LOGIN_ART for p in files):
            raise ValueError("demo_contains_protected_path")
        source_map={p:p for p in allowed-{"demo/index.html"}}
        html=(package/"index.html").read_text(encoding="utf-8")
        if "d2v1:" not in html or "const KM2D=" not in html or "KM_PRIVATE_SAVE_BOOTSTRAP" in html:
            raise ValueError("demo_gate_markers_invalid")
        split_count=0
    elif kind=="beta":
        allowed.add("assets/ui/brorest-fener.webp")
        splits={p for p in files if SPLIT.fullmatch(p)}
        html=(package/"index.html").read_text(encoding="utf-8")
        referenced=set(re.findall(r"/(game-[a-f0-9]{16}\.(?:js|css))",html))
        if splits!=referenced or not any(p.endswith(".js") for p in splits):
            raise ValueError("beta_split_reference_mismatch")
        for p in sorted(splits):
            if ai.file_info(package/p)["sha256"][:16]!=SPLIT.fullmatch(p).group(1):
                raise ValueError("beta_split_digest_mismatch")
        expected=allowed|BETA_BASE|BETA_EDITOR|BETA_ACCOUNT|BETA_LOGIN_ART|BETA_BESTIARY|splits
        source_map={p:p for p in allowed|{"manifest.webmanifest","icon-192.png","icon-512.png"}|BETA_EDITOR}
        for p in BETA_BESTIARY:
            source_map[p]="ops/cloudflare/account/bestiary-art/"+Path(p).name
        for p in BETA_ACCOUNT:
            source_map[p]="ops/cloudflare/account/"+p
        source_map["signin-art/wordmark.svg"]="assets/ashbelow-wordmark.svg"
        for p in BETA_LOGIN_ART-{"signin-art/wordmark.svg"}:
            source_map[p]="assets/intro/"+Path(p).name
        if "KM_PRIVATE_SAVE_BOOTSTRAP" not in html or "d2v1:" in html:
            raise ValueError("beta_gate_markers_invalid")
        split_count=len(splits)
    else:
        raise ValueError("invalid_package_kind")
    if files!=expected:
        raise ValueError("package_inventory_mismatch")
    if f'data-release="{sha}"' not in html or json.loads((package/"version.json").read_text())!={"release":sha}:
        raise ValueError("package_release_identity_mismatch")
    source_map["km-version.js"]="ops/cloudflare/km-version.js"
    for dest,original in source_map.items():
        if ai.file_info(package/dest)!=ai.file_info(source/original):
            raise ValueError("copied_asset_digest_mismatch")
    manifest=ai.make_manifest(package,sha,sorted(files))
    checked=ai.verify_manifest(package,manifest,sha,exact=True)
    if checked["outcome"]!="pass":
        raise ValueError("package_exact_manifest_failed")
    fingerprint=hashlib.sha256(json.dumps(manifest,sort_keys=True,separators=(",",":")).encode()).hexdigest()
    return manifest,{"artifact_count":len(files),"total_bytes":checked["total_bytes"],
                     "copied_files_verified":len(source_map),"split_files":split_count,"manifest_sha256":fingerprint,
                     "inventory_exact":True,"source_copies_exact":True,"release_verified":True}


def clean_env(temp,sha):
    home=temp/"synthetic-home";home.mkdir(exist_ok=True)
    # Only build essentials; no live tokens, owner identifiers or API credentials flow to package subprocesses.
    env={k:os.environ[k] for k in ("PATH","LANG","LC_ALL","SYSTEMROOT") if k in os.environ}
    # Retain only non-authenticated infrastructure proxy endpoints for the pinned
    # esbuild npm download; refuse a proxy URL containing user information.
    for key in ("HTTP_PROXY","HTTPS_PROXY","http_proxy","https_proxy","npm_config_proxy",
                "npm_config_https_proxy","NPM_CONFIG_PROXY","NPM_CONFIG_HTTPS_PROXY"):
        value=os.environ.get(key)
        if value:
            try:
                parsed=urlsplit(value)
                if parsed.scheme in ("http","https") and parsed.hostname and not (parsed.username or parsed.password or parsed.query or parsed.fragment):
                    env[key]=value
            except ValueError:
                continue
    for key in ("NO_PROXY","no_proxy","npm_config_noproxy","NPM_CONFIG_NOPROXY","NODE_USE_ENV_PROXY"):
        if key in os.environ:
            env[key]=os.environ[key]
    for key in ("NODE_EXTRA_CA_CERTS","SSL_CERT_FILE","CURL_CA_BUNDLE","REQUESTS_CA_BUNDLE","CODEX_PROXY_CERT"):
        value=os.environ.get(key)
        if value and Path(value).is_file():
            env[key]=value
    env.update({"HOME":str(home),"USERPROFILE":str(home),"npm_config_cache":str(temp/"npm-cache"),
                "npm_config_registry":"https://registry.npmjs.org","npm_config_update_notifier":"false",
                "npm_config_fetch_retries":"1","npm_config_fetch_timeout":"30000",
                "npm_config_userconfig":str(home/".npmrc"),"CI":"true","GITHUB_SHA":sha,
                "KM_BETA_URL":BETA_URL,"PYTHONDONTWRITEBYTECODE":"1","TZ":"UTC"})
    return env


def command(cwd,argv,env,timeout=180,capture=False):
    start=time.monotonic()
    try:
        p=subprocess.run(argv,cwd=cwd,env=env,text=True,capture_output=True,timeout=timeout)
        result={"exit":p.returncode,"seconds":round(time.monotonic()-start,3)}
        if capture:
            result["stdout"]=p.stdout
        return result
    except subprocess.TimeoutExpired:
        return {"exit":124,"seconds":round(time.monotonic()-start,3)}


def local_preflight(source,env,include_critical=True):
    commands=[
        ("beta-saves",source,["node","ops/cloudflare/account/checks.mjs"]),
        ("beta-firebase",source,["node","ops/cloudflare/account/firebase-checks.mjs"]),
        ("scope",source,["node","ops/cloudflare/account/scope-checks.mjs"]),
        ("split-page",source,["node","ops/cloudflare/split-page.test.mjs"]),
        ("version",source/"ops/cloudflare",["node","smoke-version.cjs"]),
        ("package-preflight",source,[sys.executable,"tools/tests/package_release_preflight.py"]),
    ]
    if include_critical:
        commands.append(("critical",source,["node","tools/tests/critical_regression.cjs"]))
    rows={name:command(cwd,args,env,timeout=240) for name,cwd,args in commands}
    return rows


def stage_one(repo,temp,sha,label,*,preflight=False):
    work=temp/("source-"+label)
    package_root=temp/("packages-"+label);package_root.mkdir()
    env=clean_env(temp,sha)
    subprocess.run(["git","-C",str(repo),"worktree","add","--detach",str(work),sha],
                   check=True,capture_output=True,timeout=120)
    try:
        if transition.sha_ref(work,sha)!=sha or subprocess.run(
                ["git","-C",str(work),"diff","--quiet","HEAD","--"],check=False).returncode:
            raise ValueError("staged_source_not_clean")
        p0=time.monotonic()
        demo=package_root/"demo";beta=package_root/"beta"
        results=local_preflight(work,env) if preflight else {}
        if any(row["exit"] for row in results.values()):
            return {"outcome":"fail","preflight":results,"sha":sha},None
        demo_build=command(work,[sys.executable,"ops/cloudflare/package-release.py",str(work),str(demo),
                                "ops/cloudflare/demo.assets","demo",sha],env)
        if demo_build["exit"]:
            return {"outcome":"fail","demo_build":demo_build,"sha":sha},None
        beta_build=command(work,["node","ops/cloudflare/assemble.mjs",str(work),
                                 str(work/"ops/cloudflare/account"),sha],env,capture=True,timeout=240)
        output=beta_build.pop("stdout","")
        compact=bool(re.search(r"Compact game script:\s*\d+\s*->\s*\d+",output))
        if beta_build["exit"]:
            return {"outcome":"fail","beta_build":beta_build,"sha":sha},None
        shutil.move(str(work/"ops/cloudflare/out-beta"),beta)
        build_reports={}
        manifests={}
        for kind,folder in (("demo",demo),("beta",beta)):
            manifests[kind],build_reports[kind]=static_layout(work,folder,kind,sha)
        probe=command(work,["node",str(Path(__file__).with_name("staged_worker_probe.mjs")),
                            str(work),str(demo),str(beta),sha],env,capture=True,timeout=120)
        raw=probe.pop("stdout","")
        try:
            probe["report"]=json.loads(raw.strip())
        except (ValueError,TypeError):
            probe["report"]={"outcome":"invalid"}
        clean=subprocess.run(["git","-C",str(work),"diff","--quiet","HEAD","--"],check=False).returncode==0
        success=bool(compact and clean and probe["exit"]==0 and probe["report"].get("outcome")=="pass")
        report={"outcome":"pass" if success else "fail","sha":sha,"preflight":results,
                "demo_build":demo_build,"beta_build":beta_build,"compacted_beta":compact,
                "packages":build_reports,"worker_probe":probe,"tracked_checkout_unchanged":clean,
                "seconds":round(time.monotonic()-p0,3)}
        return report,{"root":package_root,"manifests":manifests}
    finally:
        subprocess.run(["git","-C",str(repo),"worktree","remove","--force",str(work)],capture_output=True,check=False)


def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument("--repo",type=Path,default=ROOT)
    p.add_argument("--sha",required=True)
    p.add_argument("--previous")
    p.add_argument("--repro",action="store_true")
    p.add_argument("--preflight",action="store_true")
    p.add_argument("--out",required=True,type=Path)
    a=p.parse_args()
    repo=a.repo.resolve()
    try:
        transition.sha_ref(repo,a.sha)
        if a.previous:
            transition.sha_ref(repo,a.previous)
        with tempfile.TemporaryDirectory(prefix="ash-stage-") as t:
            temp=Path(t)
            # Prime and verify the exact npm tool already selected by the repository's
            # beta packager. Do not silently accept the packager's readable fallback.
            warm=command(repo,["npx","--yes","esbuild@0.25.0","--version"],clean_env(temp,a.sha),timeout=90,capture=True)
            version=warm.pop("stdout","").strip()
            if warm["exit"]!=0 or version!="0.25.0":
                report={"schema":1,"outcome":"fail","esbuild_version_check":"failed","tool_result":warm,"writes_to_live":0}
                with a.out.open("x",encoding="utf-8") as f:
                    json.dump(report,f,indent=2);f.write("\n")
                print(json.dumps(report));return 1
            current,data=stage_one(repo,temp,a.sha,"current",preflight=a.preflight)
            report={"schema":1,"current":current,"esbuild_version_check":version,"writes_to_live":0,"scope":"local complete web artifacts; no Cloudflare deployment or state rollback"}
            success=current["outcome"]=="pass"
            if success and a.repro:
                repeated,repro_data=stage_one(repo,temp,a.sha,"repeat")
                equal=bool(repro_data) and data["manifests"]==repro_data["manifests"]
                report["reproducibility"]={"outcome":"pass" if equal and repeated["outcome"]=="pass" else "fail",
                    "second":repeated,"manifests_equal":equal}
                success=success and report["reproducibility"]["outcome"]=="pass"
                if repro_data:
                    shutil.rmtree(repro_data["root"])
            if success and a.previous:
                old,old_data=stage_one(repo,temp,a.previous,"previous")
                report["previous"]=old
                success=old["outcome"]=="pass"
                if success:
                    report["rehearsal"]={}
                    for kind in ("demo","beta"):
                        rehearsal=transition.rehearse(old_data["root"]/kind,old_data["manifests"][kind],a.previous,
                                                       data["root"]/kind,data["manifests"][kind],a.sha)
                        report["rehearsal"][kind]=rehearsal
                        success=success and rehearsal["outcome"]=="pass"
            report["outcome"]="pass" if success else "fail"
            with a.out.open("x",encoding="utf-8") as f:
                json.dump(report,f,indent=2)
                f.write("\n")
            print(json.dumps({"outcome":report["outcome"],"sha":a.sha,
                              "current":current.get("packages"),"preflight":current.get("preflight"),
                              "reproducibility":report.get("reproducibility",{}).get("outcome"),
                              "rehearsal":{k:v["outcome"] for k,v in report.get("rehearsal",{}).items()}}))
            return 0 if success else 1
    except (OSError,ValueError,TypeError,subprocess.SubprocessError) as exc:
        print(json.dumps({"outcome":"fail","reason":str(exc) if type(exc) is ValueError and re.fullmatch("[a-z_]+",str(exc)) else type(exc).__name__}))
        return 1


if __name__=="__main__":
    sys.exit(main())
