#!/usr/bin/env python3
"""Deterministic lockfile + vendored JavaScript + direct Android dependency evidence and CycloneDX SBOM."""
from __future__ import annotations

import argparse
import base64
from collections import Counter
import hashlib
import json
from pathlib import Path
import re
import subprocess
import sys
import tarfile
import tomllib
from urllib.parse import quote

import artifact_integrity as ai

ROOT=Path(__file__).resolve().parents[2]
SHA=re.compile(r"[a-f0-9]{40}")
VER=re.compile(r"[0-9][A-Za-z0-9._+-]{0,127}")
NPM_NAME=re.compile(r"(?:@[a-zA-Z0-9._-]+/)?[a-zA-Z0-9._-]+")
PY_NAME=re.compile(r"[A-Za-z0-9._-]+")
MAVEN_PART=re.compile(r"[A-Za-z0-9._-]+")
HEX256=re.compile(r"[a-f0-9]{64}")
THREE="vendor/three-r147/"


def exact_version(value):
    return isinstance(value,str) and bool(VER.fullmatch(value))


def purl(ecosystem,name,version):
    if ecosystem=="npm":
        if not NPM_NAME.fullmatch(name):raise ValueError("invalid_npm_name")
        encoded="/".join(quote(part,safe="") for part in name.split("/"))
    elif ecosystem=="pypi":
        if not PY_NAME.fullmatch(name):raise ValueError("invalid_pypi_name")
        encoded=re.sub(r"[-_.]+","-",name).lower()
    elif ecosystem=="maven":
        parts=name.split("/")
        if len(parts)!=2 or not all(MAVEN_PART.fullmatch(part) for part in parts):raise ValueError("invalid_maven_name")
        encoded="/".join(parts)
    else:raise ValueError("unknown_ecosystem")
    if not exact_version(version):raise ValueError("nonexact_version")
    return "pkg:"+ecosystem+"/"+encoded+"@"+quote(version,safe="")


def integrity_valid(value):
    if not isinstance(value,str):return False
    for entry in value.split():
        algorithm,sep,digest=entry.partition("-")
        sizes={"sha512":64,"sha384":48,"sha256":32,"sha1":20}
        try:
            if sep and algorithm in sizes and len(base64.b64decode(digest,validate=True))==sizes[algorithm]:
                return True
        except (ValueError,TypeError):pass
    return False


def safe_license(value):
    # Preserve SPDX-ish declarations only, not arbitrary URLs, prose or values.
    return value if isinstance(value,str) and re.fullmatch(r"[A-Za-z0-9 ().+-]{1,120}",value) else None


def merge_component(components,ecosystem,name,version,origin,kind,license_name=None,integrity=False):
    identity=purl(ecosystem,name,version)
    row=components.setdefault(identity,{"purl":identity,"ecosystem":ecosystem,"name":name,"version":version,
                                          "origins":set(),"kinds":set(),"licenses":set(),"lock_records":0,
                                          "integrity_records":0})
    row["origins"].add(origin);row["kinds"].add(kind)
    if license_name:row["licenses"].add(license_name)
    if kind=="development-lock":
        row["lock_records"]+=1;row["integrity_records"]+=int(integrity)


def parse_npm(data,origin,components):
    root=json.loads(data)
    entries=root.get("packages",{})
    if not isinstance(entries,dict) or root.get("lockfileVersion") not in (2,3):
        raise ValueError("npm_lockfile_schema")
    count=0;unresolved=0;integrity=0
    for path,row in entries.items():
        if not path:continue
        if not isinstance(row,dict) or row.get("link"):
            unresolved+=1;continue
        name=row.get("name") or path.rsplit("node_modules/",1)[-1]
        version=row.get("version")
        if not isinstance(name,str) or not NPM_NAME.fullmatch(name) or not exact_version(version):
            unresolved+=1;continue
        pinned=integrity_valid(row.get("integrity"))
        merge_component(components,"npm",name,version,origin,"development-lock",safe_license(row.get("license")),pinned)
        count+=1;integrity+=int(pinned)
    return {"format":"npm-lock","entries":count,"valid_integrity_records":integrity,"unresolved_entries":unresolved}


def parse_uv(data,origin,components):
    root=tomllib.loads(data.decode())
    packages=root.get("package",[])
    if not isinstance(packages,list):raise ValueError("uv_lock_schema")
    count=0;unresolved=0;integrity=0;local=0
    for row in packages:
        if not isinstance(row,dict):unresolved+=1;continue
        source=row.get("source",{})
        if isinstance(source,dict) and any(k in source for k in ("virtual","editable","directory")):
            local+=1;continue
        name,version=row.get("name"),row.get("version")
        if not isinstance(name,str) or not PY_NAME.fullmatch(name) or not exact_version(version):
            unresolved+=1;continue
        artifacts=[]
        if isinstance(row.get("sdist"),dict):artifacts.append(row["sdist"])
        if isinstance(row.get("wheels"),list):artifacts.extend(x for x in row["wheels"] if isinstance(x,dict))
        valid=bool(artifacts) and all(isinstance(x.get("hash"),str) and x["hash"].startswith("sha256:") and
                                      HEX256.fullmatch(x["hash"][7:]) for x in artifacts)
        merge_component(components,"pypi",name,version,origin,"development-lock",None,valid)
        count+=1;integrity+=int(valid)
    return {"format":"uv-lock","entries":count,"valid_integrity_records":integrity,
            "unresolved_entries":unresolved,"local_project_entries_skipped":local}


def parse_gradle(data,origin,components):
    source=data.decode(encoding="utf-8")
    deps=re.findall(r'\b(?:implementation|api|compileOnly|runtimeOnly|testImplementation|androidTestImplementation)\s*\(\s*["\']([^"\']+)["\']\s*\)',source)
    count=0;unresolved=0
    for entry in deps:
        parts=entry.split(":")
        if len(parts)!=3 or not all(MAVEN_PART.fullmatch(x) for x in parts[:2]) or not exact_version(parts[2]):
            unresolved+=1;continue
        merge_component(components,"maven",parts[0]+"/"+parts[1],parts[2],origin,"android-direct-unlocked")
        count+=1
    plugins=[]
    for name,version in re.findall(r'\bid\(\s*"([A-Za-z0-9._-]+)"\s*\)\s*version\s*"([^"]+)"',source):
        if exact_version(version):plugins.append({"id":name,"version":version})
        else:unresolved+=1
    return {"direct_dependency_declarations":count,"unresolved_declarations":unresolved,
            "plugin_declarations":plugins,"transitive_lock_verified":False}


def tracked(root,patterns):
    p=subprocess.run(["git","-C",str(root),"ls-files","-z","--",*patterns],capture_output=True,check=True)
    return sorted(set(x for x in p.stdout.decode().split("\0") if x))


def archive_sha512(path):
    h=hashlib.sha512()
    with path.open("rb") as f:
        for data in iter(lambda:f.read(1024*1024),b""):h.update(data)
    return "sha512-"+base64.b64encode(h.digest()).decode()


def vendor_inventory(root,components,archive=None,integrity=None):
    paths=tracked(root,["vendor"])
    found=[p for p in paths if p.startswith(THREE)]
    if not found:
        raise ValueError("three_vendor_missing")
    version="0.147.0"
    # Verify version from committed distribution headers, not current library popularity.
    source=(root/THREE/"build/three.min.js").read_text(encoding="utf-8")
    if "Three.js Authors" not in source or not re.search(r'["\']147["\']',source):
        raise ValueError("three_version_header_mismatch")
    license_file=(root/THREE/"LICENSE").read_text(encoding="utf-8")
    license_name="MIT" if "MIT License" in license_file and "Permission is hereby granted" in license_file else None
    merge_component(components,"npm","three",version,THREE.rstrip("/"),"runtime-vendored",license_name)
    upstream=None
    if archive:
        if not integrity or not integrity_valid(integrity) or archive_sha512(archive)!=integrity:
            raise ValueError("upstream_archive_integrity_mismatch")
        upstream=tarfile.open(archive,"r:gz")
        pkg=upstream.extractfile("package/package.json")
        if not pkg:
            raise ValueError("upstream_package_metadata_missing")
        meta=json.load(pkg)
        if meta.get("name")!="three" or meta.get("version")!=version:
            raise ValueError("upstream_package_identity_mismatch")
    rows=[];meshopt=False
    try:
        for path in found:
            local=ai.resolve_artifact(root,path)
            row={"path":path,**ai.file_info(local),"upstream_match":"not_checked"}
            rel=path[len(THREE):]
            if upstream:
                try:
                    member=upstream.getmember("package/"+rel)
                    if not member.isfile():raise ValueError("upstream_member_not_regular")
                    extracted=upstream.extractfile(member)
                    h=hashlib.sha256()
                    for chunk in iter(lambda:extracted.read(1024*1024),b""):h.update(chunk)
                    row["upstream_match"]="identical" if h.hexdigest()==row["sha256"] else "different"
                    if rel=="build/three.min.js" and row["upstream_match"]=="different":
                        # Repo-local deterministic UUID RNG hook. Compare the complete official
                        # source with exactly this one known replacement; don't bless other drift.
                        official=upstream.extractfile(member).read()
                        before=b"const t=4294967295*Math.random()|0,e=4294967295*Math.random()|0,i=4294967295*Math.random()|0,n=4294967295*Math.random()|0;"
                        after=b"const r=globalThis.__uid733||Math.random,t=4294967295*r()|0,e=4294967295*r()|0,i=4294967295*r()|0,n=4294967295*r()|0;"
                        if official.count(before)==1 and official.replace(before,after,1)==local.read_bytes():
                            row["upstream_match"]="exact_local_uuid_rng_hook_patch"
                            row["local_patch_count"]=1
                except KeyError:
                    row["upstream_match"]="not_in_distribution"
                    if rel=="examples/js/loaders/GLTFLoader.min.js":
                        header=local.open("rb").read(1024)
                        if b"Original file: /npm/three@0.147.0/examples/js/loaders/GLTFLoader.js" in header:
                            row["upstream_match"]="minified_variant_header_only"
            if rel=="examples/js/libs/meshopt_decoder.js":
                meshopt=True
                row["embedded_component"]="meshoptimizer decoder; standalone exact version not established"
                row["license_header"]="MIT" if b"MIT License" in local.open("rb").read(1024) else "unverified"
            rows.append(row)
    finally:
        if upstream:upstream.close()
    return {"declared_component":"three@0.147.0","license_evidence":license_name,
            "upstream_archive_verified":bool(archive),
            "match_counts":dict(Counter(row["upstream_match"] for row in rows)),
            "file_count":len(rows),"files":rows,
            "unclassified_vendor_files":[p for p in paths if p!="vendor/README.md" and not p.startswith(THREE)],
            "embedded_unknown_version_components":["meshoptimizer decoder"] if meshopt else []}


def normalize(components):
    return [{**row,"origins":sorted(row["origins"]),"kinds":sorted(row["kinds"]),"licenses":sorted(row["licenses"])}
            for _,row in sorted(components.items())]


def inventory(root,sha,archive=None,integrity=None):
    if not SHA.fullmatch(sha):raise ValueError("full_commit_required")
    head=subprocess.run(["git","-C",str(root),"rev-parse","HEAD"],capture_output=True,text=True,check=True).stdout.strip()
    if head!=sha or subprocess.run(["git","-C",str(root),"diff","--quiet","HEAD","--"]).returncode:
        raise ValueError("clean_exact_source_commit_required")
    components={};locks={}
    for name in tracked(root,["*package-lock.json","*uv.lock"]):
        data=ai.resolve_artifact(root,name).read_bytes()
        locks[name]=parse_npm(data,name,components) if name.endswith("package-lock.json") else parse_uv(data,name,components)
    gradle={}
    for name in tracked(root,["android/*.gradle.kts","android/**/*.gradle.kts"]):
        gradle[name]=parse_gradle(ai.resolve_artifact(root,name).read_bytes(),name,components)
    vendor=vendor_inventory(root,components,archive,integrity)
    rows=normalize(components)
    return {"schema":1,"source_sha":sha,"scope":"tracked developer lockfiles + selected vendored runtime + direct Android declarations",
            "lockfiles":locks,"android":gradle,"vendor":vendor,"components":rows,
            "summary":{"lockfiles":len(locks),"lock_records":sum(x["entries"] for x in locks.values()),
                       "lock_integrity_records":sum(x["valid_integrity_records"] for x in locks.values()),
                       "lock_unresolved_records":sum(x["unresolved_entries"] for x in locks.values()),
                       "unique_purls":len(rows),"unique_development_lock_purls":sum("development-lock" in x["kinds"] for x in rows),
                       "android_direct_declarations":sum(x["direct_dependency_declarations"] for x in gradle.values()),
                       "unknown_license_purls":sum(not x["licenses"] for x in rows),
                       "license_conflicts":sum(len(x["licenses"])>1 for x in rows)},
            "limitations":["lock records include optional platforms and developer tooling; not proof of installed production runtime",
                            "Android transitive dependencies not locked in repository",
                            "embedded meshoptimizer standalone exact version unresolved",
                            "other inline/vendorized libraries and generated asset origins not fully inventoried"]}


def cyclonedx(evidence):
    components=[]
    for row in evidence["components"]:
        item={"type":"library","name":row["name"],"version":row["version"],"purl":row["purl"],"bom-ref":row["purl"],
              "properties":[{"name":"ash:inventory-kind","value":kind} for kind in row["kinds"]]+
                           [{"name":"ash:source-path","value":path} for path in row["origins"]]}
        if len(row["licenses"])==1:
            item["licenses"]=[{"license":{"name":row["licenses"][0]}}]
        components.append(item)
    for component in evidence["vendor"]["embedded_unknown_version_components"]:
        components.append({"type":"library","name":component,"bom-ref":"ash:embedded:"+component.replace(" ","-"),
                           "properties":[{"name":"ash:inventory-kind","value":"runtime-vendored-version-unresolved"}]})
    return {"bomFormat":"CycloneDX","specVersion":"1.5","version":1,
            "metadata":{"component":{"type":"application","name":"Ashbelow","version":evidence["source_sha"],
                                      "bom-ref":"ashbelow:"+evidence["source_sha"]}},
            "components":components}


def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument("--root",type=Path,default=ROOT);p.add_argument("--sha",required=True)
    p.add_argument("--upstream-archive",type=Path);p.add_argument("--upstream-integrity")
    p.add_argument("--report",required=True,type=Path);p.add_argument("--sbom",required=True,type=Path)
    a=p.parse_args()
    try:
        report=inventory(a.root.resolve(),a.sha,a.upstream_archive,a.upstream_integrity)
        for path,data in ((a.report,report),(a.sbom,cyclonedx(report))):
            with path.open("x",encoding="utf-8") as f:
                json.dump(data,f,indent=2,ensure_ascii=False);f.write("\n")
        print(json.dumps({"summary":report["summary"],"vendor_match_counts":report["vendor"]["match_counts"],
                          "vendor_files":report["vendor"]["file_count"],"upstream_verified":report["vendor"]["upstream_archive_verified"],
                          "sbom_components":len(cyclonedx(report)["components"])}))
        return 0
    except (OSError,ValueError,TypeError,subprocess.SubprocessError) as exc:
        print(json.dumps({"outcome":"fail","reason":str(exc) if type(exc) is ValueError and re.fullmatch("[a-z_]+",str(exc)) else type(exc).__name__}))
        return 1


if __name__=="__main__":sys.exit(main())
