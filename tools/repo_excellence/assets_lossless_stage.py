#!/usr/bin/env python3
"""Stage same-format PNG IDAT/WebP ALPH only candidates; never write source or unknown provenance."""
import argparse, concurrent.futures, ctypes as C, gzip, hashlib, io, json, struct, subprocess, zlib
from pathlib import Path
from PIL import Image, features
PNG_SIG=b"\x89PNG\r\n\x1a\n"
PNG_DIR="assets/ui/npc-dialog-arc1/"
GEARS=("assets/equip547/gear-detail-00.png","assets/equip547/gear-model-00.png","assets/equip547/gear-model-01.png","assets/equip547/gear-model-02.png")
WEBP_DIR="assets/kulsoy1135/"
WEBP_EXACT=("assets/hero/kutsal/simge.webp",)
def sha(x):return hashlib.sha256(x).hexdigest()
def gz(x):return len(gzip.compress(x,compresslevel=9,mtime=0))
def parse_png(data):
    if not data.startswith(PNG_SIG):raise ValueError("PNG signature")
    p=8;out=[]
    while p<len(data):
        if p+12>len(data):raise ValueError("PNG truncated")
        n,t=struct.unpack_from(">I4s",data,p);end=p+12+n
        if end>len(data):raise ValueError("PNG chunk bounds")
        v=data[p+8:end-4]
        if zlib.crc32(t+v)!=struct.unpack_from(">I",data,end-4)[0]:raise ValueError("PNG CRC")
        out.append((t,v));p=end
    kinds=[t for t,v in out]
    if kinds[0]!=b"IHDR" or kinds[-1]!=b"IEND" or kinds.count(b"IHDR")!=1 or kinds.count(b"IEND")!=1 or any(t not in (b"IHDR",b"IDAT",b"IEND") for t in kinds):
        raise ValueError("nonminimal/profile/APNG metadata not in approved scope")
    if not all(t==b"IDAT" for t in kinds[1:-1]) or len(out[0][1])!=13 or out[-1][1]:raise ValueError("PNG layout")
    return out
def png_pack(ch):
    return PNG_SIG+b"".join(struct.pack(">I4s",len(v),t)+v+struct.pack(">I",zlib.crc32(t+v)) for t,v in ch)
def parse_webp(data):
    if len(data)<20 or data[:4]!=b"RIFF" or data[8:12]!=b"WEBP" or struct.unpack_from("<I",data,4)[0]!=len(data)-8:
        raise ValueError("WebP RIFF")
    p=12;out=[]
    while p<len(data):
        if p+8>len(data):raise ValueError("WebP chunk truncated")
        t,n=struct.unpack_from("<4sI",data,p);end=p+8+n+(n&1)
        if end>len(data) or (n&1 and data[end-1]!=0):raise ValueError("WebP padding/bounds")
        out.append((t,data[p+8:p+8+n]));p=end
    return out
def webp_pack(ch):
    b=b"WEBP"+b"".join(struct.pack("<4sI",t,len(v))+v+b"\0"*(len(v)&1) for t,v in ch)
    return b"RIFF"+struct.pack("<I",len(b))+b
class Opt(C.Structure):
    _fields_=[(x,C.c_int) for x in ("verbose","verbose_more","numiterations","blocksplitting","blocksplittinglast","blocksplittingmax")]
def zopfli(data,n):
    lib=C.CDLL("libzopfli.so.1");clib=C.CDLL(None)
    lib.ZopfliInitOptions.argtypes=[C.POINTER(Opt)];lib.ZopfliCompress.argtypes=[C.POINTER(Opt),C.c_int,C.c_void_p,C.c_size_t,C.POINTER(C.c_void_p),C.POINTER(C.c_size_t)];clib.free.argtypes=[C.c_void_p]
    opt=Opt();lib.ZopfliInitOptions(C.byref(opt));opt.numiterations=n
    out=C.c_void_p();size=C.c_size_t();lib.ZopfliCompress(C.byref(opt),1,data,len(data),C.byref(out),C.byref(size))
    try:return C.string_at(out,size.value)
    finally:clib.free(out)
def decode(d):
    a=Image.open(io.BytesIO(d));a.load()
    if a.info.get("icc_profile") or getattr(a,"n_frames",1)!=1:raise ValueError("ICC/animation not permitted")
    # PNG scope: no ancillary chunks; WebP scope: VP8X ALPH VP8 only.
    return a.convert("RGBA")
def png_candidates(d):
    ch=parse_png(d);raw=zlib.decompress(b"".join(v for t,v in ch if t==b"IDAT"))
    if len(raw)>64*1024*1024:raise ValueError("PNG decoded size budget")
    for name,stream in (("zopfli15",zopfli(raw,15)),("zlib9",zlib.compress(raw,9))):
        c=png_pack([ch[0],(b"IDAT",stream),ch[-1]])
        if zlib.decompress(stream)!=raw or [x for x in parse_png(c) if x[0]!=b"IDAT"]!=[x for x in ch if x[0]!=b"IDAT"]:
            raise ValueError("PNG scanline/chunk regression")
        yield name,c,{"scanline_sha256":sha(raw),"non_idat_identical":True}
def webp_candidates(d,im):
    ch=parse_webp(d);kinds=[x[0] for x in ch]
    if kinds==[b"VP8 "]:return
    if kinds!=[b"VP8X",b"ALPH",b"VP8 "] or len(ch[0][1])!=10 or ch[0][1][0]!=16 or not ch[1][1]:
        raise ValueError("unsupported WebP metadata/profile/animation")
    # Only alpha is encoded to a disposable VP8 container; original lossy RGB retained byte-for-byte.
    solid=Image.new("RGBA",im.size);solid.putalpha(im.getchannel("A"))
    for method in (4,6):
        b=io.BytesIO();solid.save(b,"WEBP",quality=0,alpha_quality=100,lossless=False,method=method,exact=True)
        ac=dict(parse_webp(b.getvalue())).get(b"ALPH")
        if ac is None:continue
        c=webp_pack([ch[0],(b"ALPH",ac),ch[2]])
        if [x for x in parse_webp(c) if x[0]!=b"ALPH"]!=[x for x in ch if x[0]!=b"ALPH"]:
            raise ValueError("WebP VP8/non-ALPH regression")
        yield "webp-alpha-method"+str(method),c,{"vp8_sha256":sha(ch[2][1]),"non_alph_identical":True,"alpha_payload_bytes":[len(ch[1][1]),len(ac)]}
def select(path,d):
    im=decode(d);raw=im.tobytes()
    kind="png" if path.endswith(".png") else "webp"
    rows=[];best=None;source_gz=gz(d)
    it=png_candidates(d) if kind=="png" else webp_candidates(d,im)
    for method,c,proof in it:
        other=decode(c);eq=other.size==im.size and other.tobytes()==raw
        entry={"method":method,"bytes":len(c),"gzip9":gz(c),"rgba_exact":eq,**proof}
        rows.append(entry)
        if eq and len(c)<len(d) and entry["gzip9"]<source_gz and (best is None or len(c)<len(best[0])):
            best=c,entry
    return {"path":path,"source_sha256":sha(d),"source_bytes":len(d),"source_gzip9":source_gz,"width":im.width,"height":im.height,
       "rgba_sha256":sha(raw),"alpha_sha256":sha(im.getchannel("A").tobytes()),"provenance":"CREDITS.md" if not path.startswith("assets/equip547") else "docs/telif/TELIF.md own-model gear atlas",
       "attempts":rows,"status":"candidate" if best else "no_exact_raw_and_gzip_saving",
       "candidate":({"sha256":sha(best[0]),**best[1]} if best else None)},best[0] if best else None
def main():
    p=argparse.ArgumentParser(description=__doc__);p.add_argument("--root",type=Path,required=True);p.add_argument("--out",type=Path,required=True);p.add_argument("--workers",type=int,default=3);a=p.parse_args()
    root=a.root.resolve();out=a.out.resolve()
    if out.is_relative_to(root) or out.exists():raise ValueError("fresh output directory outside repo required")
    out.mkdir(parents=True)
    def git(*args):return subprocess.check_output(["git","-C",str(root),*args])
    release=git("rev-parse","HEAD").decode().strip()
    allpaths=[x for x in git("ls-tree","-r","--name-only",release,"assets").decode().splitlines() if x.endswith((".png",".webp",".jpg",".jpeg"))]
    paths=[x for x in allpaths if x in GEARS or x in WEBP_EXACT or (x.startswith(PNG_DIR) and x.endswith(".png")) or (x.startswith(WEBP_DIR) and x.endswith(".webp"))]
    source_meta={x:git("show",release+":"+x) for x in ("assets/CREDITS.md","docs/telif/TELIF.md")}
    credits=source_meta["assets/CREDITS.md"].decode();legal=source_meta["docs/telif/TELIF.md"].decode()
    if not all(s in credits for s in ("ui/npc-dialog-arc1/*.png","kulsoy1135/*.webp","hero/kutsal/*.webp")) or "gear-model/detail" not in legal:raise ValueError("provenance record missing")
    def run(path):
        d=git("show",release+":"+path)
        if d!=(root/path).read_bytes():raise ValueError("source differs from HEAD: "+path)
        row,c=select(path,d)
        if c:
            fp=out/path;fp.parent.mkdir(parents=True,exist_ok=True);fp.write_bytes(c)
        return row
    with concurrent.futures.ThreadPoolExecutor(max_workers=a.workers) as pool:rows=list(pool.map(run,paths))
    d={"schema":1,"release":release,"provenance_record_sha256":{x:sha(v) for x,v in source_meta.items()},"libwebp":features.version("webp"),"pillow":Image.__version__,
       "zopfli_library_sha256":sha(Path("/lib/libzopfli.so.1").read_bytes()),"inventory":len(allpaths),"scoped":len(paths),
       "excluded":len(allpaths)-len(paths),"rows":rows,"candidates":sum(r["status"]=="candidate" for r in rows)}
    (out/"manifest.json").write_text(json.dumps(d,indent=2,ensure_ascii=False)+"\n")
if __name__=="__main__":main()
