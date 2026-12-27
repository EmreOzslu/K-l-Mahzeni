#!/usr/bin/env python3
"""Sanitize local CodeQL SARIF into count/rule evidence; never upload or retain result messages."""
from __future__ import annotations
import argparse
from collections import Counter
import json
from pathlib import Path
import re
from urllib.parse import unquote,urlsplit

SAFE_RULE=re.compile(r'(?:js|cli)/[A-Za-z0-9_.:/-]{1,146}')
SAFE_SEVERITY={'error','warning','note','none'}
SECRET_RULE=re.compile(r'(credential|secret|password|token|private.key|hardcod)',re.I)

def path_of(location,allowed):
    loc=location.get('physicalLocation',{}) if isinstance(location,dict) else {}
    art=loc.get('artifactLocation',{}) if isinstance(loc,dict) else {}
    uri=art.get('uri','') if isinstance(art,dict) else ''
    if not isinstance(uri,str):return None
    try:parsed=urlsplit(uri)
    except ValueError:return None
    if parsed.scheme or parsed.netloc or parsed.query or parsed.fragment:return None
    path=unquote(parsed.path)
    if path not in allowed:return None
    region=loc.get('region',{});line=region.get('startLine') if isinstance(region,dict) else None
    return path,line if isinstance(line,int) and not isinstance(line,bool) and 0<line<10_000_000 else None

def sanitize(sarif,manifest,query_count):
    allowed={x['path'] for x in manifest.get('files',[]) if isinstance(x,dict) and isinstance(x.get('path'),str)}
    rules=Counter();levels=Counter();paths=Counter();notifications=Counter();descriptors=Counter();redacted=0;inv_ok=[];rule_ids=set();total=0
    for run in sarif.get('runs',[]):
        for inv in run.get('invocations',[]):
            if isinstance(inv.get('executionSuccessful'),bool):inv_ok.append(inv['executionSuccessful'])
            for n in inv.get('toolExecutionNotifications',[]):
                level=n.get('level','none');notifications[level if level in SAFE_SEVERITY else '<unrecognized>']+=1
                ident=n.get('descriptor',{}).get('id');descriptors[ident if isinstance(ident,str) and SAFE_RULE.fullmatch(ident) else '<unrecognized>']+=1
        driver=run.get('tool',{}).get('driver',{})
        for rule in driver.get('rules',[]):
            rid=rule.get('id');
            if isinstance(rid,str) and SAFE_RULE.fullmatch(rid):rule_ids.add(rid)
        for result in run.get('results',[]):
            total+=1;rid=result.get('ruleId');rid=rid if isinstance(rid,str) and SAFE_RULE.fullmatch(rid) else '<unrecognized>'
            severity=result.get('level','warning');severity=severity if severity in SAFE_SEVERITY else '<unrecognized>'
            rules[rid]+=1;levels[severity]+=1
            # Secret-related findings omit even location metadata. All other locations must be within exact allowlist.
            if SECRET_RULE.search(rid) or rid=='<unrecognized>':redacted+=1;continue
            locations=[p for x in result.get('locations',[]) if (p:=path_of(x,allowed))]
            if locations:paths[locations[0][0]]+=1
            else:redacted+=1
    return {'source_sha':manifest.get('sha'),'source_files':len(allowed),'source_bytes':manifest.get('bytes'),
            'query_count_resolved':query_count,'sarif_rule_count':len(rule_ids),'sarif_invocations_all_successful':all(inv_ok) if inv_ok else None,
            'findings':total,'rules':dict(sorted(rules.items())),'severity':dict(sorted(levels.items())),
            'notification_levels':dict(sorted(notifications.items())),'notification_descriptor_counts':dict(sorted(descriptors.items())),
            'nonsecret_allowlisted_path_counts':dict(sorted(paths.items())),'findings_with_location_omitted':redacted,
            'raw_messages_or_code_retained':False,'external_upload_performed':False,'full_repository_scan':False,'runtime_exploit_proven':False}

def main():
    p=argparse.ArgumentParser();p.add_argument('--sarif',type=Path,required=True);p.add_argument('--manifest',type=Path,required=True);p.add_argument('--queries',type=Path,required=True);p.add_argument('--out',type=Path,required=True);a=p.parse_args();j=sanitize(json.loads(a.sarif.read_text()),json.loads(a.manifest.read_text()),len(json.loads(a.queries.read_text())));a.out.write_text(json.dumps(j,indent=2)+'\n');print(json.dumps({k:j[k] for k in ('source_files','query_count_resolved','sarif_rule_count','findings','rules','severity')}))
if __name__=='__main__':main()
