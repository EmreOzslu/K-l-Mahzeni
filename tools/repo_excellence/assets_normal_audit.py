#!/usr/bin/env python3
"""Read-only, fail-closed audit of zero NORMAL vectors in ordinary indexed GLB meshes."""
import argparse, hashlib, json, math, struct, subprocess
from pathlib import Path
from collections import defaultdict
FILES=("assets/hero/cadi_yeni.glb","assets/hero/sovalye_yeni.glb")
GENERATOR="tools/blender/taban/referans/oyun_glb.py"
FORMATS={5121:"B",5123:"H",5125:"I",5126:"f"}
COMPONENTS={"SCALAR":1,"VEC2":2,"VEC3":3,"VEC4":4,"MAT4":16}
def sha(b): return hashlib.sha256(b).hexdigest()
def unpack_glb(data):
    if len(data)<28 or struct.unpack_from("<4sII",data)!=(b"glTF",2,len(data)):
        raise ValueError("invalid GLB header")
    size,kind=struct.unpack_from("<I4s",data,12)
    if kind!=b"JSON" or 20+size+8>len(data): raise ValueError("invalid JSON chunk")
    j=json.loads(data[20:20+size]);n,kind=struct.unpack_from("<I4s",data,20+size)
    b=data[28+size:]
    if kind!=b"BIN\0" or n!=len(b) or len(j["buffers"])!=1 or "uri" in j["buffers"][0] or n-j["buffers"][0]["byteLength"] not in range(4):
        raise ValueError("unsupported BIN layout")
    return j,b
def access(j,b,i):
    a=j["accessors"][i];v=j["bufferViews"][a["bufferView"]]
    if "sparse" in a or a.get("extensions") or v.get("extensions") or v["buffer"]!=0:
        raise ValueError("sparse/compressed/external accessor not supported")
    f=struct.Struct("<"+FORMATS[a["componentType"]]*COMPONENTS[a["type"]])
    off=v.get("byteOffset",0)+a.get("byteOffset",0);stride=v.get("byteStride",f.size)
    limit=v.get("byteOffset",0)+v["byteLength"];count=a["count"]
    if count<=0 or stride<f.size or off<0 or off+stride*(count-1)+f.size>min(limit,len(b)):
        raise ValueError("accessor bounds")
    return [f.unpack_from(b,off+stride*k) for k in range(count)]
def sub(x,y):return tuple(a-b for a,b in zip(x,y))
def cross(x,y):return (x[1]*y[2]-x[2]*y[1],x[2]*y[0]-x[0]*y[2],x[0]*y[1]-x[1]*y[0])
def norm(x):return math.sqrt(sum(a*a for a in x))
def geom(pos,t):
    xyz=[pos[v] for v in t];n=cross(sub(xyz[1],xyz[0]),sub(xyz[2],xyz[0]))
    return xyz,n,norm(n)/2
def audit(data):
    j,b=unpack_glb(data);uses=defaultdict(list);prim=[]
    for mi,m in enumerate(j.get("meshes",[])):
        for pi,p in enumerate(m["primitives"]):
            if p.get("extensions") or p.get("targets") or p.get("mode",4)!=4:
                raise ValueError("unsupported primitive extension/target/mode")
            for k,i in p["attributes"].items():uses[i].append([mi,pi,k])
            if "indices" in p:uses[p["indices"]].append([mi,pi,"indices"])
            if "NORMAL" in p["attributes"]:prim.append((mi,pi,m.get("name"),p))
    for si,s in enumerate(j.get("skins",[])):
        if "inverseBindMatrices" in s:uses[s["inverseBindMatrices"]].append(["skin",si,"inverseBindMatrices"])
    for ai,a in enumerate(j.get("animations",[])):
        for si,s in enumerate(a["samplers"]):
            for k in ("input","output"):uses[s[k]].append(["animation",ai,si,k])
    rows=[];zero_accessors={}
    for mi,pi,name,p in prim:
        ni=p["attributes"]["NORMAL"];na=j["accessors"][ni]
        if na["componentType"]!=5126 or na["type"]!="VEC3" or na.get("normalized"):
            raise ValueError("unsupported NORMAL type")
        ns=access(j,b,ni);bad=[i for i,n in enumerate(ns) if n==(0.,0.,0.)]
        if not bad:continue
        zero_accessors.setdefault(ni,bad)
        pos=access(j,b,p["attributes"]["POSITION"])
        if len(pos)!=len(ns):raise ValueError("position/normal count mismatch")
        inds=[x[0] for x in access(j,b,p["indices"])] if "indices" in p else list(range(len(pos)))
        if len(inds)%3 or any(i<0 or i>=len(pos) for i in inds): raise ValueError("bad triangle indices")
        by_vertex=defaultdict(list);by_geom=defaultdict(list)
        for t0 in range(0,len(inds),3):
            t=inds[t0:t0+3];xyz,n,area=geom(pos,t);key=tuple(sorted(xyz))
            for k in set(t):by_vertex[k].append((t0//3,t,n,area,key))
            by_geom[key].append((t0//3,t,n,area))
        for k in bad:
            tri=[]
            for tid,t,n,area,key in by_vertex[k]:
                opposite=[]
                for tid2,t2,n2,area2 in by_geom[key]:
                    if tid2!=tid and area>0 and area2>0:
                        cosine=sum(a*c for a,c in zip(n,n2))/(norm(n)*norm(n2))
                        if cosine<-1+1e-10:opposite.append({"triangle":tid2,"indices":t2,"opposite_cosine":cosine})
                tri.append({"triangle":tid,"indices":t,"area":area,"opposite_winding_coincident":opposite})
            rows.append({"mesh":name,"mesh_index":mi,"primitive":pi,"normal_accessor":ni,"vertex":k,
                "position":pos[k],"index_uses":len(by_vertex[k]),"triangles":tri,"material":p.get("material"),
                "double_sided":j.get("materials",[])[p["material"]].get("doubleSided",False) if "material" in p else False})
    # Capture all accessor consumers; a distinct accessor aliasing buffer storage is also relevant.
    aliases={}
    for ni in zero_accessors:
        v=j["accessors"][ni]["bufferView"];view=j["bufferViews"][v];s=view.get("byteOffset",0);e=s+view["byteLength"]
        overlapping=[i for i,a in enumerate(j["accessors"]) if i!=ni and "bufferView" in a and
            (lambda w:w.get("byteOffset",0)<e and w.get("byteOffset",0)+w["byteLength"]>s)(j["bufferViews"][a["bufferView"]])]
        aliases[ni]={"consumers":uses[ni],"possible_overlapping_accessor_views":overlapping}
    return {"sha256":sha(data),"generator":j["asset"].get("generator"),"zero_normal_unique_count":sum(map(len,zero_accessors.values())),
        "referenced_rows":sum(x["index_uses"]>0 for x in rows),"unreferenced_rows":sum(x["index_uses"]==0 for x in rows),
        "opposite_winding_nondegenerate_rows":sum(any(t["area"]>0 and t["opposite_winding_coincident"] for t in x["triangles"]) for x in rows),
        "accessor_consumers":aliases,"rows":rows,"replacement_permitted":False}
def main():
    p=argparse.ArgumentParser(description=__doc__);p.add_argument("--root",required=True,type=Path);p.add_argument("--json",required=True,type=Path);a=p.parse_args()
    r=a.root.resolve();out=a.json.resolve()
    if out.is_relative_to(r):raise ValueError("audit output must be outside repository")
    def git(*args):return subprocess.check_output(["git","-C",str(r),*args])
    rows=[]
    for f in FILES:
        blob=git("show","HEAD:"+f);local=(r/f).read_bytes()
        if blob!=local:raise ValueError("asset working tree is not HEAD: "+f)
        rows.append({"path":f,**audit(blob)})
    generator=git("show","HEAD:"+GENERATOR)
    if generator!=(r/GENERATOR).read_bytes():raise ValueError("generator differs from HEAD")
    d={"schema":1,"release":git("rev-parse","HEAD").decode().strip(),"generator_path":GENERATOR,"generator_sha256":sha(generator),
       "generator_last_commit":git("log","-1","--format=%H","--",GENERATOR).decode().strip(),
       "tracked_original_intermediates":[p for p in git("ls-files").decode().splitlines() if Path(p).name in ("u_cadi.blend","u_sovalye.blend","l_cadi.json","l_sovalye.json")],
       "files":rows,"runtime_adoptions":0}
    out.write_text(json.dumps(d,indent=2,ensure_ascii=False)+"\n")
if __name__=="__main__":main()
