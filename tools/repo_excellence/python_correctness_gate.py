#!/usr/bin/env python3
"""Pinned Ruff correctness audit: all tracked tools, no mass format/fix or raw messages."""
from __future__ import annotations
import argparse
from collections import Counter
import hashlib
import io
import json
from pathlib import Path, PurePosixPath
import subprocess
import tarfile
import tempfile

VERSION='ruff 0.13.2'
RULES='F821,F822,F823,F811,E9'

def git(root,*args):
    return subprocess.run(['git','-C',str(root),*args],capture_output=True,check=True).stdout

def filenames(root,ref=None):
    raw=git(root,'ls-tree','-r','--name-only','-z',ref,'--','tools') if ref else git(root,'ls-files','-z','--','tools')
    paths=sorted(set(p for p in raw.decode('utf-8').split('\0') if p.endswith('.py')))
    if any(not p.startswith('tools/') or '..' in PurePosixPath(p).parts for p in paths):raise ValueError('unsupported tool path')
    return paths

def source_digest(text):return hashlib.sha256(text.encode('utf-8')).hexdigest()[:24]

def scan(root,paths,ruff):
    root=root.resolve(); grouped=Counter(); by_code=Counter(); files=Counter(); rows=[]
    for name in paths:
        p=root/name
        if p.is_symlink() or not p.is_file() or not p.resolve().is_relative_to(root):raise ValueError('missing or unsafe tracked Python path')
    version=subprocess.run([str(ruff),'--version'],capture_output=True,text=True,check=True).stdout.strip()
    if version!=VERSION:raise ValueError('unexpected Ruff version')
    if paths:
        result=subprocess.run([str(ruff),'check','--isolated','--no-cache','--target-version','py312','--select',RULES,'--output-format','json','--',*paths],cwd=root,capture_output=True,text=True)
        if result.returncode not in (0,1):raise ValueError('Ruff invocation failed')
        diagnostics=json.loads(result.stdout)
    else: diagnostics=[]
    for row in diagnostics:
        file=Path(row['filename']).resolve();name=file.relative_to(root).as_posix()
        if name not in paths:raise ValueError('unexpected Ruff path')
        lines=file.read_text('utf-8').splitlines();loc=row['location'];end=row['end_location']; code=row['code']
        # Scope to exact reported source lines + rule/message fingerprint. Shifted line numbers do not count as new.
        text='\n'.join(line.strip() for line in lines[max(0,loc['row']-1):end['row']])
        fingerprint=source_digest(json.dumps([name,code,row['message'],text],ensure_ascii=False))
        grouped[fingerprint]+=1;by_code[code]+=1;files[name]+=1
        rows.append({'path':name,'line':loc['row'],'column':loc['column'],'rule':code,'fingerprint':fingerprint})
    return {'version':VERSION,'rules':RULES,'file_count':len(paths),'finding_count':len(rows),'affected_file_count':len(files),'by_code':dict(by_code),'files':dict(files),'findings':rows,'_counts':grouped}

def baseline(root,ref,ruff):
    paths=filenames(root,ref)
    with tempfile.TemporaryDirectory() as d:
        out=Path(d); data=git(root,'archive','--format=tar',ref,'--',*paths) if paths else b''
        if data:
            accepted=set(paths)
            with tarfile.open(fileobj=io.BytesIO(data),mode='r:') as archive:
                for member in archive:
                    if member.name not in accepted:continue
                    if not member.isfile():raise ValueError('unsafe Python blob')
                    target=out/member.name;target.parent.mkdir(parents=True,exist_ok=True);target.write_bytes(archive.extractfile(member).read())
        return scan(out,paths,ruff)

def compare(old,new):
    seen=Counter();added=[]
    for row in new['findings']:
        key=row['fingerprint'];seen[key]+=1
        if seen[key]>old['_counts'][key]:added.append(row)
    return added

def main():
    ap=argparse.ArgumentParser();ap.add_argument('--root',type=Path,default=Path(__file__).resolve().parents[2]);ap.add_argument('--ruff',type=Path,required=True);ap.add_argument('--base');ap.add_argument('--out',type=Path,required=True);ap.add_argument('--gate',action='store_true');a=ap.parse_args()
    if a.gate and not a.base:ap.error('--gate requires --base')
    ruff=a.ruff.resolve();new=scan(a.root,filenames(a.root),ruff)
    if a.base:
        old=baseline(a.root,a.base,ruff); new['baseline_file_count']=old['file_count'];new['baseline_finding_count']=old['finding_count'];new['new_findings']=compare(old,new)
    new.pop('_counts');a.out.write_text(json.dumps(new,ensure_ascii=False,indent=2)+'\n');print(json.dumps({k:new[k] for k in ('version','file_count','finding_count','affected_file_count','by_code')},ensure_ascii=False))
    return int(a.gate and bool(new.get('new_findings')))

if __name__=='__main__':raise SystemExit(main())
