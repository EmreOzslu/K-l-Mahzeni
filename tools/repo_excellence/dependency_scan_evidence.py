#!/usr/bin/env python3
"""Run OSV on locked tools and the reviewed SBOM; retain only public advisory evidence."""
from __future__ import annotations

import argparse
from collections import Counter
import json
from pathlib import Path
import re
import subprocess
import sys
import time

import dependency_inventory as inv

ROOT=Path(__file__).resolve().parents[2]
ADVISORY=re.compile(r"[A-Za-z0-9][A-Za-z0-9_.:-]{0,120}")


def public_package(pkg):
    eco=pkg.get("ecosystem","").lower() if isinstance(pkg.get("ecosystem"),str) else ""
    name=pkg.get("name")
    version=pkg.get("version")
    if not isinstance(name,str) or not inv.exact_version(version):return None
    try:
        # Maven OSV reports group:artifact, inventory uses group/artifact.
        canonical=name.replace(":","/",1) if eco=="maven" else name
        identity=inv.purl(eco,canonical,version)
        return (eco,canonical,version,identity)
    except (ValueError,TypeError):return None


def fixed_events(vuln,package):
    eco,name,_,_=package
    result=set()
    for row in vuln.get("affected",[]) if isinstance(vuln.get("affected"),list) else []:
        ident=row.get("package",{}) if isinstance(row,dict) else {}
        affected_name=ident.get("name","")
        if eco=="maven":affected_name=affected_name.replace(":","/",1)
        if str(ident.get("ecosystem","")).lower()!=eco or affected_name!=name:continue
        for range_ in row.get("ranges",[]):
            for event in range_.get("events",[]):
                fixed=event.get("fixed")
                if inv.exact_version(fixed):result.add(fixed)
    return sorted(result)


def summarize(document,exit_code):
    if not isinstance(document,dict) or not isinstance(document.get("results"),list):
        return {"exit":exit_code,"outcome":"incomplete","reason":"invalid_scanner_schema"}
    manifests=document["results"];entries=0;unmapped=0;findings={};coverage=set()
    for result in manifests:
        for item in result.get("packages",[]):
            entries+=1
            package=public_package(item.get("package",{}))
            if not package:unmapped+=1;continue
            eco,name,version,purl=package
            coverage.add(purl)
            for vuln in item.get("vulnerabilities",[]):
                advisory=vuln.get("id")
                if not isinstance(advisory,str) or not ADVISORY.fullmatch(advisory):continue
                k=(purl,advisory)
                row=findings.setdefault(k,{"ecosystem":eco,"name":name,"version":version,"purl":purl,
                                           "advisory_id":advisory,"fixed_version_events":[]})
                row["fixed_version_events"]=sorted(set(row["fixed_version_events"])|set(fixed_events(vuln,package)))
    rows=[findings[k] for k in sorted(findings)]
    outcome="review_findings" if rows else "pass_scoped_only" if exit_code==0 and entries and not unmapped else "incomplete"
    return {"exit":exit_code,"outcome":outcome,"manifests":len(manifests),"package_entries":entries,
            "unique_mapped_purls":len(coverage),"unmapped_entries":unmapped,
            "unique_package_advisory_pairs":len(rows),"unique_advisory_ids":len({x["advisory_id"] for x in rows}),
            "findings":rows}


def scan(exe,root,args,timeout=180):
    start=time.monotonic()
    try:
        proc=subprocess.run([str(exe),"scan","source","--all-packages","--format=json",*args],cwd=root,
                            capture_output=True,text=True,timeout=timeout)
        try:doc=json.loads(proc.stdout)
        except ValueError:return {"outcome":"incomplete","exit":proc.returncode,"reason":"scanner_json_missing"}
        row=summarize(doc,proc.returncode)
        row["seconds"]=round(time.monotonic()-start,3)
        return row
    except subprocess.TimeoutExpired:return {"outcome":"incomplete","reason":"timeout","exit":124}
    except OSError:return {"outcome":"incomplete","reason":"scanner_unavailable","exit":127}


def direct_in_lock(root,origin,name):
    if not origin.endswith("package-lock.json"):return False
    try:
        lock=json.loads(inv.ai.resolve_artifact(root,origin).read_text())
        values=lock.get("packages",{}).get("",{})
        return any(name in values.get(k,{}) for k in ("dependencies","devDependencies","optionalDependencies","peerDependencies"))
    except (OSError,ValueError,TypeError):return False


def triage(root,inventory,findings):
    index={row["purl"]:row for row in inventory["components"]}
    packages={}
    for finding in findings:
        purl=finding["purl"];meta=index.get(purl,{})
        row=packages.setdefault(purl,{"purl":purl,"name":finding["name"],"version":finding["version"],
          "kinds":meta.get("kinds",["unmapped"]),"origins":meta.get("origins",[]),"advisories":[]})
        row["advisories"].append({"id":finding["advisory_id"],"fixed_version_events":finding["fixed_version_events"]})
    for row in packages.values():
        row["direct_npm_lock_origins"]=[p for p in row["origins"] if direct_in_lock(root,p,row["name"])]
        row["review_action"]="test a compatible direct update" if row["direct_npm_lock_origins"] else "review parent dependency or supported override; test before update"
        row["runtime_exploit_proven"]=False
    return [packages[k] for k in sorted(packages)]


def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument("--root",type=Path,default=ROOT);p.add_argument("--osv",required=True,type=Path)
    p.add_argument("--inventory",required=True,type=Path);p.add_argument("--sbom",required=True,type=Path)
    p.add_argument("--out",required=True,type=Path)
    a=p.parse_args();root=a.root.resolve()
    evidence=json.loads(a.inventory.read_text())
    lock=scan(a.osv.resolve(),root,["--recursive","tools/repo_excellence"])
    sbom=scan(a.osv.resolve(),root,["--sbom",str(a.sbom.resolve())])
    keys=lambda r:{(x["purl"],x["advisory_id"]) for x in r.get("findings",[])}
    combined={(x["purl"],x["advisory_id"]):x for x in [*lock.get("findings",[]),*sbom.get("findings",[])]}
    result={"source_sha":evidence["source_sha"],"lock_scan":lock,"sbom_scan":sbom,
            "finding_pairs_agree":keys(lock)==keys(sbom) and all(r["outcome"]!="incomplete" for r in (lock,sbom)),
            "triage":triage(root,evidence,list(combined.values())),
            "scope":"public advisory database; no runtime exploitability proof or automatic dependency changes"}
    result["outcome"]="incomplete" if any(r["outcome"]=="incomplete" for r in (lock,sbom)) else "review_findings" if combined else "pass_scoped_only"
    with a.out.open("x",encoding="utf-8") as f:json.dump(result,f,indent=2);f.write("\n")
    print(json.dumps({"outcome":result["outcome"],"lock_entries":lock.get("package_entries"),
                      "sbom_entries":sbom.get("package_entries"),"unique_pairs":len(combined),
                      "affected_package_versions":len(result["triage"]),"finding_pairs_agree":result["finding_pairs_agree"]}))
    return 0 if result["outcome"]=="pass_scoped_only" else 2 if result["outcome"]=="review_findings" else 1


if __name__=="__main__":sys.exit(main())
