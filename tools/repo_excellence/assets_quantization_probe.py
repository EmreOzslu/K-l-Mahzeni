#!/usr/bin/env python3
"""Isolated missing KHR_mesh_quantization declaration candidates. No geometry fabrication."""
import argparse, hashlib, json, re, struct, subprocess
from pathlib import Path
EXT='KHR_mesh_quantization'
FORMAT='MESH_PRIMITIVE_ATTRIBUTES_ACCESSOR_INVALID_FORMAT'

def parse(data):
    if len(data)<20 or struct.unpack_from('<4sII',data)!=(b'glTF',2,len(data)):raise ValueError('invalid GLB')
    chunks=[];i=12
    while i<len(data):
        if i+8>len(data):raise ValueError('truncated chunk')
        n,kind=struct.unpack_from('<I4s',data,i);i+=8
        if n%4 or i+n>len(data):raise ValueError('invalid chunk')
        chunks.append((kind,data[i:i+n]));i+=n
    if not chunks or chunks[0][0]!=b'JSON' or any(k==b'JSON' for k,v in chunks[1:]):raise ValueError('invalid JSON chunk')
    return json.loads(chunks[0][1]),chunks[1:]

def pack(doc,chunks):
    j=json.dumps(doc,separators=(',',':'),ensure_ascii=True).encode();j+=b' '*(-len(j)%4)
    body=struct.pack('<I4s',len(j),b'JSON')+j+b''.join(struct.pack('<I4s',len(v),k)+v for k,v in chunks)
    return struct.pack('<4sII',b'glTF',2,len(body)+12)+body

def add_extension(data):
    doc,chunks=parse(data);orig=json.loads(json.dumps(doc));quantized=0
    if any(EXT in doc.get(k,[]) for k in ('extensionsUsed','extensionsRequired')):raise ValueError('extension already declared')
    # Only a demonstrable non-core normalized integer NORMAL/TANGENT accessor.
    # Remaining quantized attributes are independently checked by Khronos validator.
    accessors=doc.get('accessors',[])
    for mesh in doc.get('meshes',[]):
        for prim in mesh.get('primitives',[]):
            for k,i in prim.get('attributes',{}).items():
                if k in {'NORMAL','TANGENT'}:
                    a=accessors[i]
                    if a.get('componentType') in {5120,5122} and a.get('normalized') is True and a.get('type')==('VEC3' if k=='NORMAL' else 'VEC4'):
                        quantized+=1
    if not quantized:raise ValueError('no matching non-core quantized attributes')
    for name in ('extensionsUsed','extensionsRequired'):
        doc.setdefault(name,[]).append(EXT)
    candidate=pack(doc,chunks);after,after_chunks=parse(candidate)
    for name in ('extensionsUsed','extensionsRequired'):
        after[name].remove(EXT)
        if not after[name] and name not in orig:after.pop(name)
    if after!=orig or after_chunks!=chunks:raise ValueError('non-declaration delta')
    return candidate,{'quantized_normals_tangents':quantized,'all_nonjson_chunks_equal':True,
        'non_declaration_json_equal':True,'original_bytes':len(data),'candidate_bytes':len(candidate)}

def audit(root,report,out,allowlist):
    root=root.resolve();out=out.resolve()
    if out.is_relative_to(root) or not out.is_dir() or any(out.iterdir()):raise ValueError('output must be independent empty existing directory')
    if allowlist.get('schema')!=1 or not re.fullmatch('[a-f0-9]{40}',str(allowlist.get('release',''))):
        raise ValueError('explicit release allowlist required')
    head=subprocess.check_output(['git','-C',str(root),'rev-parse','HEAD'],text=True).strip()
    if head!=allowlist['release']:raise ValueError('allowlist must match exact checked-out SHA')
    approved={}
    for entry in allowlist.get('entries',[]):
        key=entry.get('path')
        if not isinstance(key,str) or not re.fullmatch(r'assets/[A-Za-z0-9_./+-]+\.glb',key) or any(p in ('','.','..') for p in key.split('/')) or key in approved or not re.fullmatch('[a-f0-9]{64}',str(entry.get('sha256',''))) or type(entry.get('errors')) is not int or entry['errors']<=0:
            raise ValueError('invalid or duplicate explicit allowlist entry')
        approved[key]=entry
    if not approved:raise ValueError('allowlist is empty; no implicit candidate discovery')
    report_rows={r['path']:r for r in report['rows']}
    if len(report_rows)!=len(report['rows']):raise ValueError('duplicate diagnostic path')
    if not set(approved)<=set(report_rows):raise ValueError('allowlist path absent from diagnostic')
    tracked=set(subprocess.check_output(['git','-C',str(root),'ls-files','-z']).decode().split('\0'))
    if not set(approved)<=tracked:raise ValueError('allowlist source is not Git-tracked')
    rows=[];skipped=[];writes=[]
    for r in sorted(report['rows'],key=lambda x:x['path']):
        if r['path'] not in approved:
            if r.get('errors'):skipped.append({'path':r['path'],'reason':'not in explicit allowlist; no candidate','codes':r.get('codes')})
            continue
        agreed=approved[r['path']]
        if r.get('sha256')!=agreed['sha256'] or r.get('errors')!=agreed['errors']:
            raise ValueError('allowlist and diagnostic disagree: '+r['path'])
        if not r.get('errors'):raise ValueError('approved row no longer records errors')
        n=r['path']
        if r.get('truncated') or set(r.get('codes',{}))!={FORMAT}:
            raise ValueError('approved row has a non-format validation error: '+n)
        source=(root/n).resolve();target=out/n
        if not n.startswith('assets/') or source.suffix!='.glb' or not source.is_relative_to(root) or not source.is_file() or (root/n).is_symlink() or not target.resolve().is_relative_to(out):
            raise ValueError('unsafe asset path')
        if target.exists():raise ValueError('candidate exists')
        original=source.read_bytes()
        if r.get('sha256')!=hashlib.sha256(original).hexdigest():raise ValueError('diagnostic/source SHA mismatch: '+n)
        try:
            data,evidence=add_extension(original)
            writes.append((target,data))
            rows.append({'path':n,'previous_errors':r['errors'],'source_sha':hashlib.sha256(original).hexdigest(),'candidate_sha':hashlib.sha256(data).hexdigest(),**evidence})
        except (ValueError,IndexError,KeyError,TypeError) as e:raise ValueError('approved candidate refused: '+n) from e
    if len(writes)!=len(approved):raise ValueError('approved candidate set incomplete')
    for target,data in writes:
        target.parent.mkdir(parents=True,exist_ok=True)
        with target.open('xb') as dst:dst.write(data)
    return {'schema':1,'release':allowlist['release'],'approved':len(approved),'candidates':rows,'skipped':skipped,'scope':'Candidates only; official validator and original r147 visual equality required before adoption.'}

def main():
    p=argparse.ArgumentParser(description=__doc__);p.add_argument('--root',type=Path,required=True);p.add_argument('--diagnostic',type=Path,required=True);p.add_argument('--allowlist',type=Path,required=True);p.add_argument('--out',type=Path,required=True)
    a=p.parse_args();print(json.dumps(audit(a.root,json.loads(a.diagnostic.read_text()),a.out,json.loads(a.allowlist.read_text())),ensure_ascii=False,indent=2))
if __name__=='__main__':main()
