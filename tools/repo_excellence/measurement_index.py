#!/usr/bin/env python3
"""Strict offline revision/scope metadata index; never a global release/FPS PASS."""
from __future__ import annotations
import argparse
import hashlib
import json
import math
from pathlib import Path, PurePosixPath
import re
import subprocess
import sys

import retry_quarantine as retry

SHA=re.compile(r"^[a-f0-9]{40}$")
DIGEST=re.compile(r"^[a-f0-9]{64}$")
ID=re.compile(r"^[A-Za-z0-9_.-]{1,80}$")
QUALITY={"low","mid","high","ultra","auto","other"}
MAX_FILE=8*1024*1024
MAX_BLOB=64*1024*1024
MAX_ENTRIES=64
SCOPES={
    "runner-v1":"local_suite_receipt",
    "axe-p8":"title_and_character_DOM",
    "fence-p8":"isolated_GL_readback_fixture",
    "late-program-p9":"natural_title_to_town_shader_diagnostic",
    "fixed-pass-p10":"natural_title_to_town_shader_candidate",
    "rig-p10":"stock_rig_numeric_and_synthetic_pose",
    "contact-p11":"offline_stationary_root_CPU_contact",
    "android-package":"APK_AAB_payload_signature_attestation",
}
RIG_SOURCES={"gear":"src/js/x/183_kiyamet.js","merge":"src/js/x/689_zirh_ihtisam.js",
             "vendor":"vendor/three-r147/build/three.min.js","decoder":"vendor/three-r147/examples/js/libs/meshopt_decoder.js"}


def require(ok, reason):
    if not ok:
        raise ValueError(reason)


def match(value, pattern):
    return isinstance(value,str) and pattern.fullmatch(value) is not None


def count(x, maximum=1_000_000_000):
    require(type(x) is int and 0<=x<=maximum,"invalid count")
    return x


def sha_bytes(data):
    return hashlib.sha256(data).hexdigest()


def safe_rel(value, roots):
    require(isinstance(value,str) and 0<len(value)<=240 and "\\" not in value and "\x00" not in value,"unsafe path")
    p=PurePosixPath(value)
    require(not p.is_absolute() and p.as_posix()==value and all(s not in (".","..","") for s in p.parts)
            and any(value.startswith(r) for r in roots),"unsafe path")
    require(all(re.fullmatch(r"[A-Za-z0-9_.-]+",s) for s in p.parts),"unsafe path")
    return value


def decode(raw):
    def unique(pairs):
        out={}
        for k,v in pairs:
            require(k not in out,"duplicate json key")
            out[k]=v
        return out
    def constant(_):raise ValueError("nonfinite json")
    return json.loads(raw,object_pairs_hook=unique,parse_constant=constant)


def artifact(root,rel,digest):
    safe_rel(rel,("tools/repo_excellence/",))
    require(rel.endswith((".json",".jsonl")) and match(digest,DIGEST),"artifact extension/digest")
    current=root
    for part in PurePosixPath(rel).parts:
        current=current/part
        require(not current.is_symlink(),"artifact symlink")
    with current.open("rb") as f:raw=f.read(MAX_FILE+1)
    require(len(raw)<=MAX_FILE and sha_bytes(raw)==digest,"artifact hash/size mismatch")
    if rel.endswith(".jsonl"):
        lines=raw.splitlines()
        require(0<len(lines)<=1000,"jsonl count")
        return [decode(l) for l in lines]
    return decode(raw)


class MissingGitObject(ValueError):
    """Exact historical local object is unavailable (e.g. shallow clone)."""


class GitBinding:
    def __init__(self,root):
        self.root=Path(root).resolve();self.commits=set();self.blobs={}
    def git(self,args,cap=MAX_BLOB):
        # Fixed commands and validated IDs/paths only. Local objects, no network.
        p=subprocess.run(["git","-C",str(self.root),*args],stdout=subprocess.PIPE,stderr=subprocess.DEVNULL,timeout=45,check=False)
        if p.returncode!=0:raise MissingGitObject("git object unavailable")
        require(len(p.stdout)<=cap,"oversized git object")
        return p.stdout
    def revision(self,rev):
        require(match(rev,SHA),"full revision required")
        if rev not in self.commits:
            require(self.git(["cat-file","-t",rev],128).strip()==b"commit","not a commit object")
            self.commits.add(rev)
    def blob_hash(self,rev,path):
        self.revision(rev)
        safe_rel(path,("assets/","src/","tools/","vendor/","index.html"))
        k=(rev,path)
        if k not in self.blobs:
            size=self.git(["cat-file","-s",rev+":"+path],128).strip()
            require(size.isdigit() and int(size)<=MAX_BLOB,"git blob exceeds cap")
            data=self.git(["show",rev+":"+path])
            require(len(data)==int(size),"git blob size differs")
            self.blobs[k]=sha_bytes(data)
        return self.blobs[k]
    def exact(self,rev,path,digest):
        require(match(digest,DIGEST) and self.blob_hash(rev,path)==digest,"git artifact mismatch")


def observation(scope,rev,build,**metadata):
    return {"scope":scope,"revision":rev,"build_sha256":build,"physical_device_verified":False,**metadata}


def compare_metadata(a,b,*,expected_a,expected_b):
    """Explicit A/A or A/B identities. Missing metadata is UNKNOWN, not comparable."""
    mismatches=[];missing=[]
    for row in (a,b,expected_a,expected_b):
        require(isinstance(row,dict),"comparison metadata object")
        for key,pattern in (("revision",SHA),("build_sha256",DIGEST),("host_fingerprint",DIGEST),("renderer_fingerprint",DIGEST)):
            if row.get(key) is not None:require(match(row[key],pattern),"invalid comparison identity")
    for row,expected,label in ((a,expected_a,"A"),(b,expected_b,"B")):
        for key in ("revision","build_sha256"):
            if not row.get(key) or not expected.get(key):missing.append(label+"."+key)
            elif row[key]!=expected[key]:mismatches.append(label+"."+key)
    keys=("scope","host_fingerprint","browser","renderer_fingerprint","quality_profile","viewport","seed","scenario","physical_device_verified")
    for key in keys:
        x,y=a.get(key),b.get(key)
        if x is None or y is None:missing.append(key)
        elif x!=y:mismatches.append(key)
    # An explicit all-known physical flag still cannot be manufactured by a
    # synthetic adapter; actual physical attestation would need a new adapter.
    if a.get("physical_device_verified") is not False or b.get("physical_device_verified") is not False:
        mismatches.append("physical_attestation_unavailable")
    return {"status":"MISMATCH" if mismatches else "UNKNOWN_METADATA" if missing else "MATCHED_METADATA_ONLY",
            "missing":sorted(set(missing)),"mismatches":sorted(set(mismatches)),
            "comparable_for_measured_scope":not mismatches and not missing,
            "global_fps_or_release_pass":False}


def runner(doc,rev,git):
    meta,_=retry.normalized(doc)
    require(meta["commit"]==rev,"runner revision mismatch")
    modes=sorted({r["mode"] for r in meta["rows"].values()})
    failed=sum(r["status"]=="failed" for r in meta["rows"].values())
    return {"result":"FAIL_SCOPED" if failed else "PASS_SCOPED", "counts":{"suites":len(meta["rows"]),"failed":failed},
            "observations":[observation(SCOPES["runner-v1"],rev,None,mode=modes,seed=meta["seed"],host_fingerprint=None,
                                        quality_profile=None,scenario="registered_synthetic_suites",receipt_time=meta["started"])]}


def axe(doc,rev,git):
    require(isinstance(doc,list) and len(doc)>=5 and isinstance(doc[0],dict),"axe report")
    head=doc[0];build=head.get("build");git.exact(rev,"index.html",build)
    browser=head.get("browser");require(isinstance(browser,str) and re.fullmatch(r"[0-9.]{1,40}",browser),"browser version")
    rows=[x for x in doc[1:] if isinstance(x,dict) and "status" in x]
    wanted={(p,s) for p in ("desktop","phone-landscape") for s in ("title","character")}
    seen=set();violations=0;incomplete=0
    for x in rows:
        key=(x.get("profile"),x.get("stage"))
        require(key in wanted and key not in seen and x.get("status")=="audited","axe scope incomplete")
        require(x.get("scope")==("document" if key[1]=="title" else "#createO"),"axe scope mismatch")
        require(x.get("axe")=="4.14.1","axe version drift")
        seen.add(key)
        for field in ("violations","incomplete"):
            require(isinstance(x.get(field),list),"axe rule rows")
            n=sum(count(v["nodes"],10000) for v in x[field])
            if field=="violations":violations+=n
            else:incomplete+=n
    require(seen==wanted,"missing axe profile")
    profiles=[x for x in doc[1:-1] if "pageErrors" in x]
    require(len(profiles)==2 and {x.get("profile") for x in profiles}=={"desktop","phone-landscape"} and all(x["pageErrors"]==[] for x in profiles),"axe profile errors")
    foot=doc[-1]
    require(foot.get("audits")==4 and foot.get("blockedOrPageErrors")==0,"axe errors or missing audit")
    return {"result":"FAIL_SCOPED" if violations else "UNKNOWN_MANUAL_REVIEW" if incomplete else "PASS_SCOPED",
            "counts":{"audits":len(rows),"violation_nodes":violations,"incomplete_nodes":incomplete},
            "observations":[observation(SCOPES["axe-p8"],rev,build,browser=browser,host_fingerprint=None,
                                        quality_profile=None,seed=None,scenario="title_and_class_creator",profiles=sorted({p for p,_ in seen}))]}


def fence(doc,rev,git):
    require(doc.get("baseline")==rev,"fence revision mismatch")
    build=doc.get("runtime_sha256");git.exact(rev,"index.html",build)
    f=doc["fixture"];renderer=f.get("renderer")
    require(isinstance(renderer,str) and "SwiftShader" in renderer,"unexpected fence renderer")
    branch=doc["first_branch_decision"];cases=count(branch["cases"]);aa=count(branch["aa_equal"],cases);ab=count(branch["ab_equal"],cases)
    require(doc.get("runtime_candidate")=="REJECTED" and isinstance(f.get("pairs"),list) and f["pairs"],"not P8 rejection evidence")
    return {"result":"REJECTED_CANDIDATE","counts":{"fixture_pairs":len(f["pairs"]),"cases":cases,"aa_equal":aa,"ab_equal":ab},
            "observations":[observation(SCOPES["fence-p8"],rev,build,renderer="software",renderer_fingerprint=sha_bytes(renderer.encode()),
                                        host_fingerprint=None,seed=None,quality_profile=None,scenario="pixel_readback_fixture")],
            "comparison":{"status":"REJECTED_CANDIDATE","global_fps_or_release_pass":False}}


def perf_run(r,scope,rev):
    require(isinstance(r,dict) and r.get("production_like") is True,"runtime scope")
    build=r.get("html_sha256");browser=r.get("browser")
    require(match(build,DIGEST) and isinstance(browser,str) and re.fullmatch(r"[0-9.]{1,40}",browser),"runtime identity")
    phases=r.get("phases")
    require(isinstance(phases,list) and [p.get("name") for p in phases]==["navigation","title_to_create","create_to_intro","intro_to_keep","steady_keep"],"phase scope")
    profiles=[];renderers=[]
    for p in phases:
        state=p["end"]["state"];cal=state["calibration"]
        quality=cal.get("kademe");require(quality in QUALITY,"unknown phase quality")
        renderer=cal["kayit"]["kart"];require(isinstance(renderer,str) and "SwiftShader" in renderer,"unexpected renderer")
        profiles.append([p["name"],quality]);renderers.append(sha_bytes(renderer.encode()))
    require(len(set(renderers))==1,"renderer changed within run")
    require(all(type(r.get(k)) is int and r[k]>=0 for k in ("errors","gl_error","blocked","trusted")),"runtime error metadata")
    errors=r["errors"]+r["gl_error"]+len(r.get("native_errors",[]))+len(r.get("shader_failures",[]))
    label=r.get("label",r.get("run"))
    host=r.get("host_fingerprint");seed=r.get("seed");viewport=r.get("viewport")
    if host is not None:require(match(host,DIGEST),"invalid host fingerprint")
    if seed is not None:require(retry.uint32(seed),"invalid seed")
    if viewport is not None:
        require(isinstance(viewport,list) and len(viewport)==3 and all(type(v) is int and 1<=v<=8192 for v in viewport[:2])
                and type(viewport[2]) in (int,float) and math.isfinite(viewport[2]) and .1<=viewport[2]<=10,"invalid viewport")
    return observation(scope,rev,build,browser=browser,renderer="software",renderer_fingerprint=renderers[0],
                       host_fingerprint=host,quality_profile=profiles,viewport=viewport,seed=seed,
                       scenario="natural_title_to_town",label=str(label),errors=errors,trusted=r["trusted"])


def programs(doc,rev,git,fixed):
    key="baseline_commit" if fixed else "baseline"
    require(doc.get(key)==rev,"shader revision mismatch")
    runs=doc.get("runs");require(isinstance(runs,list) and len(runs)==(3 if fixed else 2),"shader run count")
    scope=SCOPES["fixed-pass-p10" if fixed else "late-program-p9"]
    result=[]
    for i,r in enumerate(runs):
        if fixed:
            require(r.get("label")==("A1","A2","B")[i],"run label")
        else:require(r.get("run")==i+1,"run label")
        o=perf_run(r,scope,rev if i<2 else None)
        if i<2:git.exact(rev,"index.html",o["build_sha256"])
        result.append(o)
    expected={"revision":rev,"build_sha256":git.blob_hash(rev,"index.html")}
    aa=compare_metadata(result[0],result[1],expected_a=expected,expected_b=expected)
    require(aa["status"]!="MISMATCH","A/A metadata mismatch")
    comps={"AA":aa}
    if fixed:
        require(result[2]["build_sha256"]!=expected["build_sha256"],"candidate hash equals baseline")
        # B is a rejected local candidate with no Git commit binding. Even
        # matching visible renderer/quality cannot turn this into exact A/B.
        ab=compare_metadata(result[0],result[2],expected_a=expected,
                            expected_b={"revision":None,"build_sha256":result[2]["build_sha256"]})
        require(ab["status"]!="MISMATCH","A/B metadata mismatch")
        comps["AB"]=ab
        require(str(doc.get("decision","")).startswith("REJECTED_"),"missing candidate decision")
    else:require(doc.get("runtime_candidate")=="REJECTED_NO_PARITY_MEASUREMENT","missing candidate decision")
    return {"result":"REJECTED_CANDIDATE","observations":result,"comparison":comps}


def rig(doc,rev,git):
    require(doc.get("schema")==1 and doc.get("cpu_release")==rev and doc.get("browser_release")==rev,"rig revision mismatch")
    build=doc.get("index_sha256");git.exact(rev,"index.html",build)
    source=doc["source_sha256"];require(set(source)==set(RIG_SOURCES),"rig source map")
    for k,path in RIG_SOURCES.items():git.exact(rev,path,source[k])
    rows=doc["numeric"]["rows"];require(isinstance(rows,list) and len(rows)==doc["numeric"]["files"] and len(rows)>0,"rig files")
    require(len({r["path"] for r in rows})==len(rows),"duplicate rig path")
    for r in rows:git.exact(rev,safe_rel(r["path"],("assets/",)),r["sha256"])
    numeric=sum(r.get("numeric_pass") is True for r in rows)
    require(numeric==doc["numeric"]["passed"],"rig numeric count")
    expected={f"{c}/{q}" for c in ("sovalye","cadi") for q in ("low","mid")}
    require(set(doc["runtime"])==expected and doc["runtime_profiles_expected"]==len(expected),"rig quality/profile scope")
    passed=sum(r.get("pass") is True for r in doc["runtime"].values())
    require(passed==doc["runtime_profiles_passed"] and doc.get("adoptions")==0,"rig runtime count or unexpected adoption")
    return {"result":"PASS_SCOPED" if passed==len(expected) and numeric==len(rows) else "FAIL_SCOPED",
            "counts":{"numeric_files":len(rows),"numeric_passed":numeric,"runtime_profiles":len(expected),"runtime_passed":passed},
            "observations":[observation(SCOPES["rig-p10"],rev,build,host_fingerprint=None,quality_profile=["low","mid"],seed=None,scenario="stock_rig_pose_visibility")]}


def contact(doc,rev,git):
    require(doc.get("schema")==1 and doc.get("release")==rev,"contact revision mismatch")
    hashes=doc["hashes"];require(isinstance(hashes,dict) and 0<len(hashes)<=64,"contact asset identity")
    for path,digest in hashes.items():git.exact(rev,safe_rel(path,("assets/","src/","tools/","vendor/")),digest)
    require(set(doc["classes"])=={"sovalye","cadi"} and doc.get("runtime_adoptions")==0,"contact scope")
    return {"result":"MEASURED_SCOPED","counts":{"git_source_assets":len(hashes),"classes":2},
            "observations":[observation(SCOPES["contact-p11"],rev,None,host_fingerprint=None,quality_profile=None,seed=None,scenario="stationary_root_CPU_contact")]}


def android(doc,rev,git):
    require(doc.get("schema")==1 and doc.get("source_checkout")==rev and doc.get("observed_tag_sha")==rev
            and doc.get("tag_inputs_match_checkout") is True,"package revision mismatch")
    require(doc.get("physical_device")=="not_checked" and doc.get("installed") is False and doc.get("writes")==0,"package scope")
    pkgs=doc["packages"];require(set(pkgs)=={"KulMahzeni.apk","KulMahzeni.aab"},"package set")
    for r in pkgs.values():require(match(r.get("sha256"),DIGEST) and r.get("payload_exact") is True and count(r["game_payload_files"])>0,"package receipt")
    require(doc["apk_signature"]["apk_verified"] is True and doc["apk_signature"]["same_certificate"] is True,"signature receipt")
    return {"result":"PASS_SCOPED","counts":{"packages":len(pkgs)},
            "observations":[observation(SCOPES["android-package"],rev,None,host_fingerprint=None,quality_profile=None,seed=None,scenario="signed_package_payload_only",installed=False)]}


ADAPTERS={"runner-v1":runner,"axe-p8":axe,"fence-p8":fence,
          "late-program-p9":lambda d,r,g:programs(d,r,g,False),"fixed-pass-p10":lambda d,r,g:programs(d,r,g,True),
          "rig-p10":rig,"contact-p11":contact,"android-package":android}


def build_index(manifest,root,git,expected):
    require(isinstance(manifest,dict) and set(manifest)=={"schema","kind","entries"} and type(manifest["schema"]) is int
            and manifest["schema"]==1 and manifest["kind"]=="ashbelow-measurement-index-v1","manifest schema")
    expected_available=True
    require(match(expected,SHA),"expected full revision")
    try:git.revision(expected)
    except MissingGitObject:expected_available=False
    entries=manifest["entries"];require(isinstance(entries,list) and 0<len(entries)<=MAX_ENTRIES,"manifest size")
    ids=set();paths=set();rows=[]
    for e in entries:
        require(isinstance(e,dict) and set(e)=={"id","kind","path","sha256","revision"},"entry fields")
        ident,kind,rev=e["id"],e["kind"],e["revision"]
        require(match(ident,ID) and ident not in ids and isinstance(kind,str) and kind in ADAPTERS,"entry identity")
        require(e["path"] not in paths,"duplicate evidence path")
        ids.add(ident);paths.add(e["path"]);require(match(rev,SHA),"full entry revision")
        try:doc=artifact(Path(root),e["path"],e["sha256"])
        except FileNotFoundError:
            rows.append({"id":ident,"kind":kind,"revision":rev,"applies_to_expected_revision":False,"result":"UNKNOWN_MISSING_ARTIFACT","physical_device_verified":False})
            continue
        try:
            git.revision(rev)
            data=ADAPTERS[kind](doc,rev,git)
        except MissingGitObject:
            rows.append({"id":ident,"kind":kind,"revision":rev,"artifact_sha256":e["sha256"],
                         "applies_to_expected_revision":False,"result":"UNKNOWN_GIT_OBJECT","physical_device_verified":False})
            continue
        rows.append({"id":ident,"kind":kind,"revision":rev,"artifact_sha256":e["sha256"],
                     "applies_to_expected_revision":rev==expected,"scope":SCOPES[kind],**data})
    incomplete_comparisons=0
    for row in rows:
        c=row.get("comparison",{})
        incomplete_comparisons+=sum(isinstance(v,dict) and v.get("status")=="UNKNOWN_METADATA" for v in c.values())
    return {"schema":1,"kind":"ashbelow-measurement-index-result-v1","expected_revision":expected,"expected_revision_available":expected_available,"entries":rows,
            "physical_device_verified":False,"global_release_or_fps_pass":False,
            "unknown_count":sum(r["result"].startswith("UNKNOWN") for r in rows),
            "incomplete_comparison_count":incomplete_comparisons,
            "expected_revision_scoped_passes":sum(r.get("applies_to_expected_revision") is True and r["result"]=="PASS_SCOPED" for r in rows),
            "red_or_rejected_count":sum(r["result"] in ("FAIL_SCOPED","REJECTED_CANDIDATE") for r in rows)}


def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument("--manifest",type=Path,required=True);p.add_argument("--expected-revision",required=True)
    p.add_argument("--repo",type=Path,default=Path(__file__).resolve().parents[2]);p.add_argument("--evidence-root",type=Path)
    a=p.parse_args()
    try:
        manifest,_=retry.bounded_json(a.manifest)
        result=build_index(manifest,(a.evidence_root or a.repo).resolve(),GitBinding(a.repo),a.expected_revision)
        print(json.dumps(result,indent=2))
        return 2 if not result["expected_revision_available"] or result["unknown_count"] or result["incomplete_comparison_count"] or result["red_or_rejected_count"] or not result["expected_revision_scoped_passes"] else 0
    except (OSError,ValueError,KeyError,TypeError,AttributeError,subprocess.SubprocessError):
        print("Measurement index blocked: invalid or mismatching evidence metadata.",file=sys.stderr)
        return 2


if __name__=="__main__":
    raise SystemExit(main())
