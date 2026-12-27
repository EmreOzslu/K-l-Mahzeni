#!/usr/bin/env python3
"""Revision-bound public README URL contract; source-only by default, explicit HEAD checks."""
from __future__ import annotations
import argparse, hashlib, json, re, subprocess
from pathlib import Path
from urllib.parse import urlsplit
from datetime import datetime, timezone

DEMO='https://kul-mahzeni.shy-hat-b0af.workers.dev/'
BETA='https://ashbelow-beta.shy-hat-b0af.workers.dev/'
REPO='https://github.com/EmreOzslu/K-l-Mahzeni/'
OWNER='https://kul-mahzeni-kapali-beta.emreco.chatgpt.site/'
ALLOWED={DEMO:200,BETA+'signin.html':200,REPO+'releases/tag/apk-latest':200,DEMO+'assets/ashcatalog/':200,BETA+'yonetim':302,REPO+'issues':200,OWNER:401,'https://accad.ohio-state.edu/research/motion-lab/mocap-system-and-data':200,'https://creativecommons.org/licenses/by/3.0/':200}
LOCAL={'http://127.0.0.1:8080/editor/ashengine.html'}
PROTECTION={BETA+'version.json':401}
URLS=re.compile(r'https?://[^\s<>"\)\]]+')
SHA=re.compile(r'[0-9a-f]{40}')

def readme(root:Path, sha:str):
    if not SHA.fullmatch(sha): raise ValueError('exact commit SHA required')
    b=subprocess.check_output(['git','-C',str(root),'show',sha+':README.md'])
    return b

def source_contract(b:bytes):
    urls=set(URLS.findall(b.decode('utf-8')))
    return {'source_sha256':hashlib.sha256(b).hexdigest(),'expected_public_urls':len(ALLOWED),'local_only':sorted(urls&LOCAL),'missing':sorted(set(ALLOWED)-urls),'unexpected_external':sorted(urls-set(ALLOWED)-LOCAL)}

def classify(url, status, redirect):
    expected=(ALLOWED|PROTECTION)[url]
    # Never retain redirected query or fragment, even when the server returned them.
    target=urlsplit(redirect) if redirect else None
    match=(status==expected)
    if url==BETA+'yonetim':
        match=match and target is not None and target.scheme=='https' and target.netloc==urlsplit(BETA).netloc and target.path=='/signin.html' and not target.username and not target.password
    elif redirect: match=False
    return {'expected':expected,'actual':status,'redirect_path_match':bool(match) if url==BETA+'yonetim' else None,'pass':bool(match)}

def probe(url):
    if url not in ALLOWED|PROTECTION: raise ValueError('URL outside immutable allowlist')
    p=subprocess.run(['curl','--disable','--silent','--show-error','--head','--proto','=https','--max-time','20','--output','/dev/null','--write-out','%{http_code}\n%{redirect_url}',url],capture_output=True,text=True,timeout=25)
    if p.returncode: return {'expected':(ALLOWED|PROTECTION)[url],'actual':None,'pass':False,'transport_error':True}
    lines=p.stdout.split('\n',1)
    try: return classify(url,int(lines[0]),lines[1] if len(lines)>1 else '')
    except (ValueError,IndexError): return {'expected':(ALLOWED|PROTECTION)[url],'actual':None,'pass':False,'malformed_response':True}

def run(root,sha,live=False,probe_fn=probe):
    s=source_contract(readme(root,sha));source_ok=not s['missing'] and not s['unexpected_external'];rows={}
    if live and source_ok:
        for u in ALLOWED|PROTECTION: rows[u]=probe_fn(u)
    return {'schema':1,'commit':sha,'captured_at':datetime.now(timezone.utc).isoformat(),'source':s,'source_ok':source_ok,'live_checked':bool(rows),'head_requests':len(rows),'external_redirects_followed':False,'authenticated_requests':False,'body_downloaded':False,'live':rows,'pass':source_ok and (not live or (len(rows)==len(ALLOWED|PROTECTION) and all(r['pass'] for r in rows.values())))}

def main():
    a=argparse.ArgumentParser(description=__doc__);a.add_argument('--repo',type=Path,default=Path(__file__).resolve().parents[2]);a.add_argument('--sha',required=True);a.add_argument('--live',action='store_true');a.add_argument('--out',type=Path);v=a.parse_args();r=run(v.repo,v.sha,v.live);s=json.dumps(r,indent=2,ensure_ascii=False)+'\n';print(s,end='');
    if v.out:v.out.write_text(s)
    return int(not r['pass'])
if __name__=='__main__':raise SystemExit(main())
