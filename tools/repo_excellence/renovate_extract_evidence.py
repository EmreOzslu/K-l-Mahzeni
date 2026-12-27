#!/usr/bin/env python3
"""Summarize actual Renovate local dry-run logs without publishing dependency objects or raw messages."""
import argparse
from collections import Counter
import hashlib
import json
from pathlib import Path

MANAGERS={'github-actions','gradle','pep621'}
KNOWN_WARNINGS={'RE2 not usable, falling back to RegExp':'re2_regexp_fallback','GitHub token is required for some dependencies':'github_lookup_token_absent'}

def summarize(path):
    stats=[];extracted=[];warnings=Counter();errors=0
    for line in path.read_text('utf-8').splitlines():
        if not line.lstrip().startswith('{'):continue
        r=json.loads(line);msg=r.get('msg');level=r.get('level',0)
        if type(level) is int and level>=50:errors+=1
        elif level==40:warnings[KNOWN_WARNINGS.get(msg,'other_warning')]+=1
        if msg=='Dependency extraction complete':stats.append(r.get('stats'))
        if msg=='Extracted dependencies':extracted.append(r.get('packageFiles'))
    if len(stats)!=1 or len(extracted)!=1 or not isinstance(stats[0],dict) or not isinstance(extracted[0],dict):raise ValueError('missing/ambiguous extraction evidence')
    s,p=stats[0],extracted[0];m=s.get('managers',{});total=s.get('total',{})
    if not m or set(m)!=set(p) or set(m)-MANAGERS:raise ValueError('unexpected extraction scope')
    out={}
    for k,v in m.items():
        files=v.get('fileCount');deps=v.get('depCount');entries=p[k]
        if type(files) is not int or type(deps) is not int or files<0 or deps<0 or not isinstance(entries,list) or len(entries)!=files or any(not isinstance(e,dict) or not isinstance(e.get('deps'),list) for e in entries) or sum(len(e['deps']) for e in entries)!=deps:raise ValueError('extraction counts inconsistent')
        out[k]={'files':files,'dependencies':deps}
    files=sum(x['files'] for x in out.values());deps=sum(x['dependencies'] for x in out.values());
    if total.get('fileCount')!=files or total.get('depCount')!=deps:raise ValueError('extraction total inconsistent')
    digest=hashlib.sha256(json.dumps(p,sort_keys=True,separators=(',',':')).encode()).hexdigest()
    return {'managers':out,'files':files,'dependencies':deps,'extracted_object_sha256':digest,'warning_categories':dict(warnings),'error_messages_count':errors,'raw_dependency_objects_retained':False}

def compare(left,right):
    a,b=summarize(left),summarize(right);return {'original':a,'candidate':b,'extracted_dependency_parity':a['extracted_object_sha256']==b['extracted_object_sha256'],'scope':'local dry-run extraction only; no lookup, activation, PR or lock update proven'}

def main():
    ap=argparse.ArgumentParser();ap.add_argument('--original',type=Path,required=True);ap.add_argument('--candidate',type=Path,required=True);ap.add_argument('--out',type=Path,required=True);a=ap.parse_args();r=compare(a.original,a.candidate);a.out.write_text(json.dumps(r,indent=2)+'\n');print(json.dumps(r));return int(not r['extracted_dependency_parity'] or any(r[k]['error_messages_count'] for k in ('original','candidate')))
if __name__=='__main__':raise SystemExit(main())
