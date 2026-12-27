#!/usr/bin/env python3
"""Immutable source provenance and explicit ADR status/link validation (read-only)."""
from __future__ import annotations
import argparse
from collections import Counter
import hashlib
import json
import posixpath
from urllib.parse import unquote,urlsplit
from pathlib import Path,PurePosixPath
import re
import subprocess

OID=re.compile(r'[0-9a-f]{40}')
SHA256=re.compile(r'[0-9a-f]{64}')
ID=re.compile(r'[A-Za-z0-9][A-Za-z0-9_-]{0,79}')
ROLES={'canonical','status','research','evidence','implementation'}
STATUSES={'proposed','accepted','rejected','superseded'}
VERIFY={'local_verified','observed','not_verified'}

def git(root,*args):return subprocess.run(['git','-C',str(root),*args],capture_output=True,check=True).stdout

def tracked(root,commit,path):
    if not isinstance(commit,str) or not OID.fullmatch(commit) or not isinstance(path,str):raise ValueError('invalid source reference')
    p=PurePosixPath(path)
    if p.is_absolute() or '..' in p.parts or not p.parts or p.parts[0]=='.git' or str(p)!=path or any(ord(x)<32 for x in path):raise ValueError('invalid source path')
    if git(root,'rev-parse','--verify',commit+'^{commit}').decode().strip()!=commit:raise ValueError('source commit mismatch')
    rows=git(root,'--literal-pathspecs','ls-tree','-z',commit,'--',path).split(b'\0');rows=[r for r in rows if r]
    if len(rows)!=1:raise ValueError('source target missing or ambiguous')
    meta,actual=rows[0].split(b'\t',1);mode,kind,oid=meta.decode().split();
    if actual.decode()!=path or mode not in ('100644','100755') or kind!='blob':raise ValueError('source is not a regular tracked blob')
    data=git(root,'cat-file','blob',oid);actual_oid=hashlib.sha1(f'blob {len(data)}\0'.encode()+data).hexdigest()
    if actual_oid!=oid:raise ValueError('source object hash mismatch')
    return oid

def validate(root,index_path,head=None):
    index_path=index_path.resolve();j=json.loads(index_path.read_text('utf-8'));errors=[];drift=[];source_by={};decision_by={};roles=Counter();authority=Counter();active=Counter();verified=0
    def issue(code,ident='index'):errors.append({'code':code,'id':ident if isinstance(ident,str) and ID.fullmatch(ident) else '<invalid>'})
    if not isinstance(j,dict):return {'errors':[{'code':'schema','id':'index'}],'mutates_documents':False}
    if j.get('schema')!=1:issue('schema')
    sources=j.get('sources');decisions=j.get('decisions')
    if not isinstance(sources,list):issue('sources_not_list');sources=[]
    if not isinstance(decisions,list):issue('decisions_not_list');decisions=[]
    snapshot=j.get('snapshot');
    try:
        if not isinstance(snapshot,str) or not OID.fullmatch(snapshot) or git(root,'rev-parse','--verify',snapshot+'^{commit}').decode().strip()!=snapshot:raise ValueError()
    except (ValueError,subprocess.CalledProcessError):issue('snapshot_unavailable')
    if head is None:head=git(root,'rev-parse','HEAD').decode().strip()
    source_paths=set();source_versions=set();decision_notes=set()
    for src in sources:
        if not isinstance(src,dict):issue('source_record_invalid');continue
        ident=src.get('id');scope=src.get('scope');role=src.get('role');path=src.get('path');commit=src.get('commit')
        if not isinstance(ident,str) or not ID.fullmatch(ident) or ident in source_by:issue('source_id_duplicate_or_invalid',ident);continue
        source_by[ident]=src
        if not isinstance(scope,str) or not ID.fullmatch(scope) or not isinstance(role,str) or role not in ROLES:issue('source_scope_or_role',ident);continue
        roles[role]+=1
        if role=='canonical':authority[scope]+=1
        if isinstance(path,str) and isinstance(commit,str):
            key=(commit,path)
            if key in source_versions:issue('source_path_duplicate',ident)
            source_versions.add(key);source_paths.add(path)
        try:
            if not isinstance(src.get('blob'),str) or not OID.fullmatch(src['blob']) or tracked(root,commit,path)!=src['blob']:raise ValueError()
            verified+=1
        except (ValueError,subprocess.CalledProcessError,UnicodeError):issue('source_provenance_invalid',ident);continue
        try:
            if tracked(root,head,path)!=src['blob']:drift.append({'id':ident,'reason':'current_blob_changed'})
        except (ValueError,subprocess.CalledProcessError,UnicodeError):drift.append({'id':ident,'reason':'current_path_unavailable'})
    for k,v in authority.items():
        if v>1:issue('canonical_authority_conflict',k)
    for d in decisions:
        if not isinstance(d,dict):issue('decision_record_invalid');continue
        ident=d.get('id');scope=d.get('scope');status=d.get('status')
        if not isinstance(ident,str) or not ID.fullmatch(ident) or ident in decision_by:issue('decision_id_duplicate_or_invalid',ident);continue
        decision_by[ident]=d
        if not isinstance(status,str) or status not in STATUSES or not isinstance(scope,str) or not ID.fullmatch(scope) or not isinstance(d.get('verification'),str) or d.get('verification') not in VERIFY:issue('decision_scope_or_status',ident);continue
        if status=='accepted':active[scope]+=1
        for relation,required_role in [('evidence','evidence'),('implementation','implementation'),('related',None)]:
            refs=d.get(relation,[])
            if not isinstance(refs,list) or any(not isinstance(x,str) for x in refs) or len(refs)!=len(set(refs)):issue('decision_link_invalid',ident);continue
            if status=='accepted' and required_role and not refs:issue('accepted_missing_evidence_or_implementation',ident)
            for ref in refs:
                src=source_by.get(ref)
                if not src or (required_role and (src.get('role')!=required_role or src.get('scope')!=scope)):issue('decision_link_invalid',ident)
        if status=='accepted' and d.get('verification')=='not_verified':issue('accepted_unverified',ident)
        note=d.get('note');digest=d.get('note_sha256')
        if not isinstance(note,str) or not re.fullmatch(r'[A-Za-z0-9_.-]+\.md',note) or note.startswith('.') or not isinstance(digest,str) or not SHA256.fullmatch(digest):issue('decision_note_path_or_hash',ident)
        else:
            if note in decision_notes:issue('decision_note_duplicate',ident)
            decision_notes.add(note)
            p=index_path.parent/note
            if p.is_symlink() or not p.is_file() or hashlib.sha256(p.read_bytes()).hexdigest()!=digest:issue('decision_note_provenance_invalid',ident)
            else:
                body=p.read_text('utf-8')
                note_status=re.findall(r'^\*\*Durum kodu:\*\* ([a-z]+)\s*$',body,re.M)
                if note_status!=[status]:issue('decision_note_status_conflict',ident)
                # ADR notes in this narrow index use plain local Markdown links; other syntax remains with the full docs checker.
                for raw in re.findall(r'(?<!!)\[[^\]\n]+\]\(([^)\s]+)\)',body):
                    try:
                        uri=urlsplit(raw);target=posixpath.normpath(posixpath.join('docs/adr',unquote(uri.path)))
                        if uri.scheme or uri.netloc or uri.query or uri.fragment or uri.path.startswith('/') or target not in source_paths:issue('decision_note_link_unbound',ident)
                    except ValueError:issue('decision_note_link_unbound',ident)
    for k,v in active.items():
        if v>1:issue('accepted_decision_conflict',k)
    incoming=Counter();graph={}
    for ident,d in decision_by.items():
        targets=d.get('supersedes',[]);graph[ident]=[]
        if not isinstance(targets,list) or any(not isinstance(x,str) for x in targets) or len(targets)!=len(set(targets)):issue('supersession_link_invalid',ident);continue
        for ref in targets:
            t=decision_by.get(ref)
            if not t or ref==ident or t.get('scope')!=d.get('scope') or t.get('status')!='superseded' or d.get('status') not in ('accepted','superseded'):issue('supersession_link_invalid',ident);continue
            incoming[ref]+=1;graph[ident].append(ref)
    visiting=set();done=set()
    def visit(n):
        if n in visiting:issue('supersession_cycle',n);return
        if n in done:return
        visiting.add(n)
        for m in graph.get(n,[]):visit(m)
        visiting.remove(n);done.add(n)
    for ident,d in decision_by.items():
        visit(ident)
        if d.get('status')=='superseded' and incoming[ident]!=1:issue('superseded_without_unique_successor',ident)
    return {'snapshot':snapshot,'current_head':head,'sources_verified':verified,'source_roles':dict(roles),'decisions':len(decision_by),'errors':errors,'drift_review':drift,'mutates_documents':False,'semantic_conflict_scan':False}

def main():
    p=argparse.ArgumentParser();p.add_argument('--root',type=Path,default=Path(__file__).resolve().parents[2]);p.add_argument('--index',type=Path);p.add_argument('--head');p.add_argument('--out',type=Path);a=p.parse_args();r=validate(a.root,a.index or a.root/'docs/adr/decision-index.json',a.head);text=json.dumps(r,indent=2,ensure_ascii=False)+'\n';print(text,end='');
    if a.out:a.out.write_text(text)
    return int(bool(r['errors']))
if __name__=='__main__':raise SystemExit(main())
