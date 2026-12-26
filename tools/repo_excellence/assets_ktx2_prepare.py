#!/usr/bin/env python3
"""Official pinned KTX 4.4.2 staged texture candidates. Never writes game inputs."""
import argparse,concurrent.futures,gzip,hashlib,json,math,os,re,struct,subprocess
from pathlib import Path
CASES={
 "floor":("assets/tex/monastery_stone_floor_diff.webp","srgb","repeat","color"),
 "normal":("assets/tex/monastery_stone_floor_nor.webp","linear","repeat","normal"),
 "rough":("assets/tex/monastery_stone_floor_rough.webp","linear","repeat","rough"),
 "leather":("assets/tex/brown_leather_diff.webp","srgb","repeat","color"),
 "alpha":("assets/fx13/blood_0.webp","srgb","clamp","alpha"),
 "npot-bolt":("assets/tex/fx_bolt_0_diff.webp","srgb","clamp","color"),
}
OPTIONS={"etc1s":["--qlevel","255","--clevel","2"],"uastc":["--uastc_quality","2","--zcmp","18"]}
MAGIC=b"\xabKTX 20\xbb\r\n\x1a\n"
VERSION="4.4.2"
def hashfile(p):
    with Path(p).open("rb") as f:return hashlib.file_digest(f,"sha256").hexdigest()
def metrics(p):
    b=p.read_bytes();return {"bytes":len(b),"gzip9":len(gzip.compress(b,compresslevel=9,mtime=0)),"sha256":hashlib.sha256(b).hexdigest()}
def header(path):
    b=Path(path).read_bytes()
    if len(b)<80 or b[:12]!=MAGIC:raise ValueError("invalid KTX2 header")
    vk,types,w,h,d,layers,faces,levels,supercompression,dfdo,dfdn,kvdo,kvdn,sgdo,sgdn=struct.unpack_from("<13I2Q",b,12)
    if not w or not h or d or layers or faces!=1 or not levels or levels>1+int(math.log2(max(w,h))) or 80+24*levels>len(b):raise ValueError("unsupported/non-2D KTX2")
    ranges=[]
    for i in range(levels):
        o,n,raw=struct.unpack_from("<3Q",b,80+24*i)
        if not n or o+n>len(b):raise ValueError("KTX2 level out of bounds")
        ranges.append({"width":max(1,w>>i),"height":max(1,h>>i),"stored_bytes":n,"uncompressed_bytes":raw})
    kv={}
    if kvdn:
        if kvdo+kvdn>len(b):raise ValueError("KTX metadata out of bounds")
        i=kvdo
        while i<kvdo+kvdn:
            if i+4>kvdo+kvdn:raise ValueError("invalid KTX KVD")
            n=struct.unpack_from("<I",b,i)[0];i+=4
            if not n or i+n>kvdo+kvdn:raise ValueError("invalid KTX KVD entry")
            key,val=b[i:i+n].split(b"\0",1);kv[key.decode("utf-8")]=val.rstrip(b"\0").decode("utf-8",errors="replace")
            i+=n+(-n)%4
    if dfdo+dfdn>len(b) or dfdn<20:raise ValueError("invalid KTX DFD block")
    # Basic DFD header: transfer function byte at offset 14 from total-size word.
    transfer=b[dfdo+14]
    return {"width":w,"height":h,"levels":levels,"vk_format":vk,"supercompression":supercompression,
            "orientation":kv.get("KTXorientation"),"transfer":transfer,"level_index":ranges}
def run(args):
    result=subprocess.run([str(x) for x in args],capture_output=True,text=True,timeout=180)
    if result.returncode:raise RuntimeError("tool failed: "+str(Path(args[0]).name)+" "+result.stderr[:300])
    return (result.stdout+result.stderr).strip()
def source_release(root):
    s=subprocess.check_output(["git","-C",str(root),"rev-parse","HEAD"],text=True).strip()
    if not re.fullmatch("[a-f0-9]{40}",s):raise ValueError("exact checkout required")
    return s

def prepare(root,out,toktx,ktx,workers=2):
    from PIL import Image
    root=Path(root).resolve();out=Path(out).resolve()
    if out.is_relative_to(root) or out.exists():raise ValueError("create fresh output outside source")
    if VERSION not in run([toktx,"--version"]) or VERSION not in run([ktx,"--version"]):raise ValueError("KTX 4.4.2 required")
    release=source_release(root);tracked=set(subprocess.check_output(["git","-C",str(root),"ls-files","-z"]).decode().split("\0"))
    for rel,*_ in CASES.values():
        p=root/rel
        if rel not in tracked or p.is_symlink() or not p.is_file() or not p.resolve().is_relative_to(root):raise ValueError("missing/unsafe texture")
    out.mkdir(parents=True)
    originals={}
    for key,(rel,space,wrap,role) in CASES.items():
        p=root/rel
        with Image.open(p) as img:
            rgba=img.mode in {"RGBA","LA"} or "transparency" in img.info
            image=img.convert("RGBA" if rgba else "RGB")
            image.save(out/(key+".png"))
            w,h=image.size
        originals[key]={"path":rel,"space":space,"wrap":wrap,"role":role,"width":w,"height":h,"alpha":rgba,**metrics(p)}
    jobs=[(key,codec,mips,"lower") for key in CASES for codec in OPTIONS for mips in (True,False)]
    # Explicit wrong-orientation controls: prove naive replacement orientation on real asymmetric color/alpha/NPOT.
    jobs += [(key,"etc1s",True,"upper") for key in ("floor","alpha","npot-bolt")]
    def job(item):
        key,codec,mips,orientation=item;original=originals[key]
        label=f"{key}-{codec}-{'mips' if mips else 'base'}-{orientation}"
        target=out/(label+".ktx2")
        args=[toktx,"--threads","2","--assign_oetf",original["space"],"--encode",codec,*OPTIONS[codec],
              "--lower_left_maps_to_s0t0" if orientation=="lower" else "--upper_left_maps_to_s0t0"]
        if mips:args += ["--genmipmap","--filter","box"]
        run([*args,target,out/(key+".png")]);run([ktx,"validate",target])
        meta=header(target);expected=1+int(math.log2(max(original["width"],original["height"]))) if mips else 1
        if meta["levels"]!=expected or meta["width"]!=original["width"] or meta["height"]!=original["height"]:raise ValueError("level/dimension mismatch "+label)
        return {"label":label,"source_key":key,"file":target.name,"codec":codec,"mips":mips,"orientation":orientation,"valid":True,
                "official_validate":"pass","ktx_header":meta,**metrics(target)}
    with concurrent.futures.ThreadPoolExecutor(max_workers=workers) as pool:rows=list(pool.map(job,jobs))
    manifest={"schema":1,"release":release,"toktx_version":run([toktx,"--version"]),"ktx_version":run([ktx,"--version"]),
              "profile":"ETC1S Q255 C2 / UASTC Q2 Zstd18; full box mips tool default clamp (4.4.2 rejects --wmode wrap); lower-left orientation + upper control",
              "originals":originals,"candidates":rows,"scope":"Independent lossily compressed candidates. No runtime/asset writes."}
    (out/"manifest.json").write_text(json.dumps(manifest,ensure_ascii=False,sort_keys=True,indent=2)+"\n")
    return manifest
def main():
    p=argparse.ArgumentParser(description=__doc__);p.add_argument("--root",type=Path,required=True);p.add_argument("--out",type=Path,required=True)
    p.add_argument("--toktx",type=Path,required=True);p.add_argument("--ktx",type=Path,required=True);p.add_argument("--workers",type=int,default=2);a=p.parse_args()
    if not 1<=a.workers<=4:p.error("workers 1–4")
    d=prepare(a.root,a.out,a.toktx.resolve(),a.ktx.resolve(),a.workers)
    print(json.dumps({"release":d["release"],"originals":len(d["originals"]),"validated":len(d["candidates"])}))
if __name__=="__main__":main()
