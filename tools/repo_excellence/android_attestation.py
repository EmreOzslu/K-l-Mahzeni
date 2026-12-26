#!/usr/bin/env python3
"""Verify public Android release metadata, APK/AAB digest and exact game bytes.

This tool never downloads, installs, signs, runs the APK, requests signing
credentials or uploads to a release. A caller supplies public release JSON,
the exact independently observed tag ref SHA, and local package files.
"""
from __future__ import annotations
import argparse
import hashlib
import importlib.util
import json
from pathlib import Path
import re
import subprocess
import sys
import tempfile

SHA = re.compile(r"^[0-9a-f]{40}$")
DIGEST = re.compile(r"^sha256:[0-9a-f]{64}$")
INPUTS = ("index.html", "assets", "android", "ops/cloudflare/account/early-balance.mjs",
          "ops/cloudflare/account/combat-balance.mjs", "tools/tests/android_apk_assets.py")
NAMES = ("KulMahzeni.apk", "KulMahzeni.aab")
APKSIG_SHA256 = "c070ed1394629d74641aa0906f60b2ffa1ee77e6366a1f93437f59717b1aeb89"


def digest(path):
    with Path(path).open("rb") as fp:
        return hashlib.file_digest(fp,"sha256").hexdigest()


def git(repo,*args,allow=(0,)):
    r=subprocess.run(["git","-C",str(repo),*args],capture_output=True,timeout=90)
    if r.returncode not in allow:
        raise ValueError("Git input verification failed")
    return r


def checked_release(doc):
    if not isinstance(doc,dict) or doc.get("tag_name")!="apk-latest" or doc.get("draft") is not False:
        raise ValueError("not public apk-latest release")
    assets=doc.get("assets")
    if not isinstance(assets,list):
        raise ValueError("invalid asset list")
    out={}
    for name in NAMES:
        matches=[a for a in assets if isinstance(a,dict) and a.get("name")==name]
        if len(matches)!=1:
            raise ValueError("missing or ambiguous release asset: "+name)
        row=matches[0]
        if not DIGEST.fullmatch(str(row.get("digest",""))) or type(row.get("size")) is not int or not 0<row["size"]<2**31 or type(row.get("id")) is not int:
            raise ValueError("invalid release digest/size/id: "+name)
        out[name]={"id":row["id"],"size":row["size"],"sha256":row["digest"].split(":")[1]}
    return out


def verify_package_file(path,row):
    path=Path(path)
    if not path.is_file() or path.is_symlink() or path.stat().st_size!=row["size"] or digest(path)!=row["sha256"]:
        raise ValueError("package digest or size mismatch: "+path.name)


def verify_source(root,tag_sha):
    if not SHA.fullmatch(tag_sha):
        raise ValueError("expected exact observed tag SHA")
    head=git(root,"rev-parse","HEAD").stdout.decode().strip()
    git(root,"cat-file","-e",tag_sha+"^{commit}")
    if git(root,"status","--porcelain=v1","--untracked-files=all","--",*INPUTS).stdout:
        raise ValueError("runtime inputs have local changes")
    if git(root,"diff","--quiet",tag_sha,head,"--",*INPUTS,allow=(0,1)).returncode:
        raise ValueError("tag and checkout game/Android inputs differ")
    return head


def signature_report(apk,aab,jar,expected_certificate=None):
    jar=Path(jar).resolve()
    if not jar.is_file() or digest(jar)!=APKSIG_SHA256:
        raise ValueError("expected pinned official apksig 8.7.3 JAR")
    source=Path(__file__).with_name("AndroidReleaseSignature.java")
    r=subprocess.run(["java","-cp",str(jar),str(source),str(Path(apk).resolve()),str(Path(aab).resolve())],
                     capture_output=True,text=True,timeout=180)
    if r.returncode:
        raise ValueError("APK/AAB digital signature verification failed")
    data=json.loads(r.stdout)
    if data.get("apk_verified") is not True or data.get("same_certificate") is not True or data.get("aab_unsigned_entries")!=0:
        raise ValueError("signature report failed")
    if expected_certificate is not None and (not re.fullmatch(r"[a-f0-9]{64}",expected_certificate) or data.get("certificate_sha256")!=expected_certificate):
        raise ValueError("release signer differs from expected public certificate")
    return data


def attest(root,tag_sha,doc,apk,aab,signature_jar=None,expected_certificate=None):
    if expected_certificate is not None and not signature_jar:
        raise ValueError("expected certificate requires signature verification")
    root=Path(root).resolve()
    head=verify_source(root,tag_sha)
    assets=checked_release(doc)
    paths={"KulMahzeni.apk":Path(apk),"KulMahzeni.aab":Path(aab)}
    for name,path in paths.items():
        verify_package_file(path,assets[name])
    spec=importlib.util.spec_from_file_location("android_assets_verify",root/"tools/tests/android_apk_assets.py")
    module=importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    count={}
    with tempfile.TemporaryDirectory(prefix="ashbelow-apk-attest-") as td:
        expected=Path(td)/"index.html"
        subprocess.run(["node",str(root/"android/denge.mjs"),str(root/"index.html"),str(expected)],
                       cwd=root,check=True,capture_output=True,timeout=120)
        for name,path in paths.items():
            count[name]=module.verify(path,root,aab=name.endswith(".aab"),index=expected)
    return {"schema":1,"source_checkout":head,"observed_tag_sha":tag_sha,"tag_inputs_match_checkout":True,
            "packages":{name:{**assets[name],"game_payload_files":count[name],"payload_exact":True} for name in paths},
            "apk_signature":signature_report(apk,aab,signature_jar,expected_certificate) if signature_jar else "not_checked","physical_device":"not_checked","installed":False,"writes":0}


def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument("--root",type=Path,default=Path(__file__).resolve().parents[2])
    p.add_argument("--tag-sha",required=True)
    p.add_argument("--release-json",type=Path,required=True)
    p.add_argument("--apk",type=Path,required=True)
    p.add_argument("--aab",type=Path,required=True)
    p.add_argument("--apksig-jar",type=Path,help="Optional exact official apksig 8.7.3 JAR with verified SHA-256")
    p.add_argument("--expected-certificate",help="Optional previous public signer SHA-256 (not private key)")
    a=p.parse_args()
    try:
        if a.release_json.stat().st_size>2**20:raise ValueError("release metadata too large")
        result=attest(a.root,a.tag_sha,json.loads(a.release_json.read_text()),a.apk,a.aab,a.apksig_jar,a.expected_certificate)
        print(json.dumps(result,ensure_ascii=False,indent=2))
    except (OSError,ValueError,RuntimeError,subprocess.SubprocessError) as e:
        print("Attestation failed:",type(e).__name__,str(e)[:200],file=sys.stderr)
        return 2
    return 0

if __name__=="__main__":
    sys.exit(main())
