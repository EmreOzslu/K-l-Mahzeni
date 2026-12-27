#!/usr/bin/env python3
"""Read-only audit of declared authored icon atlas contracts at a git commit. Requires Pillow."""
import argparse, collections, hashlib, io, json, re, subprocess
from pathlib import Path

def require(ok,message):
    if not ok: raise ValueError(message)
def embedded(src,key):
    match=re.search(r'\bconst '+re.escape(key)+r'\s*=\s*',src)
    require(match,key+' declaration missing')
    return json.JSONDecoder().raw_decode(src[match.end():])[0]
def check_rect(r,w,h):
    require(all(type(r.get(k)) is int for k in ('x','y','w','h')),'non-integer rectangle')
    x,y,a,b=[r[k] for k in ('x','y','w','h')]
    require(min(x,y)>=0 and min(a,b)>0 and x+a<=w and y+b<=h,'rectangle outside image')
    # Invert the exact GORSEL744 CSS percentage position formula.
    for p,t,c in ((x,w,a),(y,h,b)):
        percent=0 if t==c else 100*p/(t-c)
        require(abs((t-c)*percent/100-p)<1e-9,'CSS crop projection')
    return x,y,a,b
def overlaps(claims):
    overlap=[]
    bypath=collections.defaultdict(list)
    for p,r in claims: bypath[p].append(r)
    for p,rs in bypath.items():
        for i,(x,y,w,h) in enumerate(rs):
            for a,b,c,d in rs[i+1:]:
                if max(x,a)<min(x+w,a+c) and max(y,b)<min(y+h,b+d): overlap.append([p,[x,y,w,h],[a,b,c,d]])
    return overlap
def audit(root,ref):
    from PIL import Image  # Actual image decoding only; geometry fixtures are stdlib-only.
    def git(*args): return subprocess.check_output(['git','-C',str(root),*args])
    commit=git('rev-parse',ref).decode().strip()
    paths=set(git('ls-tree','-r','--name-only',commit).decode().splitlines())
    def blob(path): return git('show',commit+':'+path)
    def src(path): return blob(path).decode()
    images={}; metadata_issues=[]; claims=collections.defaultdict(list); groups={}; variants=[]
    def image(path,w=None,h=None,bytes_=None):
        require(path in paths,'missing image '+path)
        if path not in images:
            raw=blob(path)
            with Image.open(io.BytesIO(raw)) as im:
                im.load()
                images[path]={'width':im.width,'height':im.height,'bytes':len(raw),'mode':im.mode,'sha256':hashlib.sha256(raw).hexdigest(),'icc':hashlib.sha256(im.info['icc_profile']).hexdigest() if im.info.get('icc_profile') else None}
        a=images[path]
        if w is not None: require((a['width'],a['height'])==(w,h),'bad declared dimensions '+path)
        if bytes_ is not None and a['bytes']!=bytes_: metadata_issues.append({'path':path,'declared':bytes_,'actual':a['bytes']})
        return a
    def cells(label,pages,rows):
        for p in pages: image(p['src'],p['width'],p['height'],p.get('bytes'))
        seen=set(); n=0
        for name,r in rows:
            idx=r.get('page'); require(type(idx) is int and 0<=idx<len(pages),'invalid page '+label)
            p=pages[idx]; xy=check_rect(r,p['width'],p['height']); k=p['src'],xy
            claims[k].append(label+':'+name); seen.add(k); n+=1
        groups[label]={'cells':n,'distinct_cells':len(seen),'pages':len(pages)}
    for label,key,file in [('548','manifest','548_esya_portre'),('550','manifest','550_mucevher_tuketim'),('552','m','552_kategori_portre'),('556','album','556_yeni_esya_resimleri')]:
        m=embedded(src('src/js/x/'+file+'.js'),key); require(m['version']==1,'unsupported manifest')
        rows=m['icons'].items() if 'icons' in m else ((f'{k}:{i}',r) for k,L in m['groups'].items() for i,r in enumerate(L))
        cells(label,m['pages'],rows)
    s=src('src/js/x/554_boyali_esya.js')
    p=[{'src':f,'width':640,'height':h} for f,h in __import__('ast').literal_eval(re.search(r'const pages=(\[.*?\]);',s,re.S).group(1))]
    cells('554',p,((k,dict(page=i,x=x*64,y=y*64,w=64,h=64)) for k,(i,x,y) in embedded(s,'coords').items()))
    grid=json.loads(blob('assets/ic12/manifest.json'))
    s=src('src/js/arayuz/99zzz_ic12.js')
    # Runtime grid is JS unquoted keys. Parse only the literal declaration.
    g=re.search(r'm:\{([^}]+)\}',s).group(1)
    require(json.loads('{'+re.sub(r'(\w+):',r'"\1":',g)+'}')==grid,'runtime grid mismatch')
    for key,(r,c) in grid.items():
        path='assets/ic12/'+key+'.webp'
        a=image(path); require(a['width']%c==0 and a['height']%r==0,'non-integral atlas grid '+path)
        w,h=a['width']//c,a['height']//r
        cells('ic12:'+key,[{'src':path,'width':a['width'],'height':a['height']}],((str(i),dict(page=0,x=i%c*w,y=i//c*h,w=w,h=h)) for i in range(r*c)))
    # Optional tree-print variants are selected only when the emitted version map contains them.
    for path,a in list(images.items()):
        if not path.startswith(('assets/ic12/','assets/equip547/')): continue
        p='assets/baski1090/'+('ic12-' if '/ic12/' in path else 'eq-')+Path(path).stem+'.webp'
        if p in paths:
            image(p,a['width'],a['height']); variants.append([path,p])
    aliases=[{'path':p,'rect':r,'owners':v} for (p,r),v in claims.items() if len(v)>1]
    # Cross-family aliases are reported, not interpreted as faults. Partial overlap is different.
    overlap=overlaps(claims)
    return {'commit':commit,'metadata_issues':metadata_issues,'images':images,'groups':groups,'variant_pairs':variants,'cell_claims':sum(map(len,claims.values())),'unique_cells':len(claims),'exact_aliases':aliases,'partial_overlaps':overlap}
def main():
    p=argparse.ArgumentParser();p.add_argument('repo',type=Path);p.add_argument('ref');p.add_argument('--out',type=Path,required=True);p.add_argument('--strict-overlap',action='store_true');o=p.parse_args()
    a=audit(o.repo,o.ref);o.out.write_text(json.dumps(a,indent=2,ensure_ascii=False)+'\n')
    if o.strict_overlap:require(not a['partial_overlaps'],'partially overlapping atlas cells')
    print(f"{len(a['images'])} images, {a['cell_claims']} claims, {a['unique_cells']} unique cells, {len(a['exact_aliases'])} aliases, {len(a['partial_overlaps'])} overlaps, {len(a['variant_pairs'])} optional variants")
if __name__=='__main__': main()
