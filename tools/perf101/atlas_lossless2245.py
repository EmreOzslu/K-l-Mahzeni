#!/usr/bin/env python3
"""Read tracked item atlas declarations, check exact PNG cells, and try a lossless in-memory encode."""
import argparse
import hashlib
import io
import json
import re
from collections import Counter
from pathlib import Path
from PIL import Image

def strict_object(pairs):
    result = {}
    for k, v in pairs:
        if k in result:
            raise ValueError(f"Duplicate key {k!r}")
        result[k] = v
    return result

def manifest(src, name):
    match = re.search(r"^\s*const "+re.escape(name)+r"=(?=\{)", src, re.M)
    if not match:
        raise RuntimeError(f"Cannot find inline JSON: {name}")
    return json.JSONDecoder(object_pairs_hook=strict_object).raw_decode(src[match.end():])[0]

def schemas(root):
    mods = {n:next((root/'src/js/x').glob(n+'_*.js')).read_text(encoding='utf-8')
            for n in ('548','550','552','554','556')}
    result = {}
    for n, binding in [('548','manifest'),('550','manifest'),('552','m'),('556','album')]:
        a = manifest(mods[n], binding)
        version = a.get('version')
        if type(version) is not int or version != 1:
            raise ValueError(f'Unsupported atlas manifest version ({n}): {version!r}')
        v = a['icons'].items() if 'icons' in a else (
            (f'{group}/{i}', v) for group, variants in a['groups'].items() for i,v in enumerate(variants)
        )
        result[n] = a['pages'], dict(v)
    pages = [dict(src=s, width=640, height=int(h)) for s,h in re.findall(
        r"\['(assets/equip547/[a-z0-9.-]+\.png)',(\d+)\]", mods['554'])]
    coords = manifest(mods['554'], 'coords')
    cells = {k:dict(page=p,x=x*64,y=y*64,w=64,h=64) for k,(p,x,y) in coords.items()}
    result['554'] = pages, cells
    return result

def audit(root, encode=False):
    declarations=schemas(root)
    route_sets={k:set((root/f'ops/cloudflare/{k}.assets').read_text(encoding='utf-8').splitlines()) for k in ('demo','beta')}
    files={}
    errors=[]
    notices={}
    art={}
    invalid_pages=set()
    encoded={}
    for u,(pages,cells) in declarations.items():
        occupied={}
        crop_digests=set()
        visible=0
        boundary=[]
        by_file=Counter()
        for key,i in cells.items():
            idx,x,y,w,h=(i[k] for k in ('page','x','y','w','h'))
            if not all(type(t) is int for t in (idx,x,y,w,h)) or not 0<=idx<len(pages):
                errors.append((u,key,'invalid coordinates'));continue
            p=pages[idx]
            rel=p['src']
            if not re.fullmatch(r"assets/equip547/[a-z0-9.-]+\.png",rel):
                errors.append((u,rel,'unexpected route'));continue
            expected=p['width'],p['height']
            if rel in invalid_pages:
                continue
            if rel not in art:
                try:
                    png=(root/rel).read_bytes()
                    image=Image.open(io.BytesIO(png))
                    image.load()
                except OSError as exc:
                    errors.append((u,rel,'unreadable PNG',type(exc).__name__))
                    invalid_pages.add(rel)
                    continue
                if image.mode!='RGBA' or image.format!='PNG':
                    errors.append((u,rel,'unexpected format',image.format,image.mode))
                    invalid_pages.add(rel)
                    continue
                art[rel]=image
                files[rel]=dict(width=image.width,height=image.height,png=len(png),
                                png_sha256=hashlib.sha256(png).hexdigest(),
                                routes=[s for s,l in route_sets.items() if rel in l],
                                icc=bool(image.info.get('icc_profile')),
                                png_metadata=sorted(image.info))
                if len(files[rel]['routes']) != len(route_sets):
                    errors.append((u,rel,'missing route allowlist'))
                if encode:
                    buf=io.BytesIO()
                    image.save(buf,format='WEBP',lossless=True,exact=True,method=6)
                    webp=buf.getvalue()
                    eq=Image.open(io.BytesIO(webp)).convert('RGBA').tobytes()==image.tobytes()
                    files[rel]['webp']=len(webp)
                    files[rel]['rgba_equal']=eq
                    if eq:
                        encoded[rel]=webp
            im=art[rel]
            if im.size != expected:
                errors.append((u,rel,'dimensions',im.size,expected))
            if 'bytes' in p and p['bytes']!=files[rel]['png']:
                notices[rel]=[p['bytes'],files[rel]['png']]
            if w<=0 or h<=0 or x<0 or y<0 or x+w>im.width or y+h>im.height:
                errors.append((u,key,'crop outside page'));continue
            rect=(x,y,x+w,y+h)
            if any(x<c and a<x+w and y<d and b<y+h for a,b,c,d in occupied.setdefault(rel,[])):
                errors.append((u,key,'crop overlap'))
            occupied[rel].append(rect)
            crop=im.crop(rect)
            hx=hashlib.sha256(crop.tobytes()).hexdigest()
            crop_digests.add(hx)
            box=crop.getchannel('A').getbbox()
            by_file[rel]+=1
            if not box:
                errors.append((u,key,'empty alpha'))
            else:
                visible+=1
                if min(box[0],box[1],w-box[2],h-box[3])==0:
                    boundary.append((key,box))
        print(json.dumps(dict(bank=u,cells=len(cells),visible=visible,
                              distinct_rgba=len(crop_digests),edge_opaque=len(boundary),
                              edge_examples=boundary[:3],
                              file_cells=by_file),ensure_ascii=False))
    extras=set(p.relative_to(root).as_posix() for p in (root/'assets/equip547').glob('*.png'))-set(files)-invalid_pages
    for rel,data in sorted(files.items()):
        print(json.dumps(dict(file=rel,**data),ensure_ascii=False))
    print(json.dumps(dict(pages=len(files),cells=sum(len(c) for p,c in declarations.values()),
                          png_total=sum(f['png'] for f in files.values()),
                          rgba_1x_bytes=sum(f['width']*f['height']*4 for f in files.values()),
                          exact_webp_candidates=len(encoded),
                          webp_total=sum(f.get('webp',0) for f in files.values()) if encode else None,
                          unreferenced=sorted(extras),stale_size_metadata=notices,errors=errors),
                    ensure_ascii=False))
    if errors:
        raise SystemExit(1)
    return declarations, files, encoded

def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('root',type=Path)
    parser.add_argument('--encode',action='store_true')
    args=parser.parse_args()
    audit(args.root.resolve(),args.encode)
if __name__=='__main__':
    main()
