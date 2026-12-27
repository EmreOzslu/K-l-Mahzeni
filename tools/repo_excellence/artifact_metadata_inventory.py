#!/usr/bin/env python3
"""Aggregate already obtained public GitHub artifact metadata pages; no network or raw names."""
import argparse
from collections import Counter,defaultdict
from datetime import datetime,timedelta,timezone
import json
from pathlib import Path
import re

def utc(s):
    d=datetime.fromisoformat(s.replace('Z','+00:00'))
    if d.tzinfo is None:raise ValueError('missing timezone')
    return d.astimezone(timezone.utc)

def family(name):
    n=name.lower() if isinstance(name,str) else ''
    if re.search(r'(?:apk|aab|android)',n):return 'android-apk-aab'
    if n.startswith('ashhub-'):return 'ashhub-distribution'
    if n.startswith('repo-excellence-'):return 'repo-excellence-report'
    if re.search(r'(?:qa|perf|oto|gorsel|panel|saglik|health)',n):return 'qa-perf-report'
    return 'other'

def summarize(pages,observed,expected_pages):
    by_id={};duplicates=0;malformed=0;counts=[]
    for number,doc in sorted(pages.items()):
        counts.append(doc['total_count'])
        for x in doc['artifacts']:
            ident=x.get('id');size=x.get('size_in_bytes')
            if type(ident) is not int or ident<1 or type(size) is not int or size<0:malformed+=1;continue
            if ident in by_id:duplicates+=1
            # Keep first observation; no claim of an atomic live inventory.
            by_id.setdefault(ident,x)
    life=defaultdict(lambda:{'count':0,'bytes':0});families=defaultdict(lambda:{'count':0,'bytes':0});expiry=defaultdict(lambda:{'count':0,'bytes':0});expired=0
    for x in by_id.values():
        sz=x['size_in_bytes'];expired+=x.get('expired') is True
        try:
            d=utc(x['created_at']);e=utc(x['expires_at']);span=(e-d).total_seconds()/86400
            l=str(round(span,1)) if span>=0 else 'invalid'
            bucket='expired_by_clock' if e<=observed else 'within_7d' if e-observed<=timedelta(days=7) else 'within_30d' if e-observed<=timedelta(days=30) else 'later'
        except (KeyError,ValueError,AttributeError,TypeError):l=bucket='unknown'
        for record in (life[l],families[family(x.get('name'))],expiry[bucket]):record['count']+=1;record['bytes']+=sz
    return {'observed_utc':observed.isoformat(),'expected_pages':expected_pages,'pages_read':sorted(pages),'failed_pages':sorted(set(range(1,expected_pages+1))-set(pages)),'reported_total_count_range':[min(counts),max(counts)] if counts else [],'unique_artifacts':len(by_id),'duplicate_rows':duplicates,'malformed_rows':malformed,'expired_artifacts':expired,'size_bytes':sum(x['size_in_bytes'] for x in by_id.values()),'lifetime_storage':dict(life),'families_name_heuristic':dict(families),'expiry_buckets_at_observation':dict(expiry),'scope':'public paginated metadata, non-atomic snapshot; names/URLs not retained','storage_is_artifact_metadata_size_not_billed_quota':True,'downloads':0,'deletions':0}

def main():
    p=argparse.ArgumentParser();p.add_argument('--pages',type=Path,required=True);p.add_argument('--expected-pages',type=int,required=True);p.add_argument('--observed-at',required=True);p.add_argument('--out',type=Path,required=True);a=p.parse_args();pages={}
    for i in range(1,a.expected_pages+1):
        f=a.pages/f'artifacts-page{i}.json'
        if f.is_file():
            j=json.loads(f.read_text());
            if isinstance(j.get('artifacts'),list) and type(j.get('total_count')) is int:pages[i]=j
    result=summarize(pages,utc(a.observed_at),a.expected_pages);a.out.write_text(json.dumps(result,indent=2)+'\n');print(json.dumps(result));return 0
if __name__=='__main__':raise SystemExit(main())
