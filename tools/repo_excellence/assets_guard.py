#!/usr/bin/env python3
"""Read-only asset inventory, provenance and structural gate (R200 G).

No source, runtime asset, generated index or network access is modified.
A missing static reference is not evidence an asset is unused.
"""
import argparse
from collections import Counter, defaultdict
import fnmatch
import hashlib
import json
import os
from pathlib import Path, PurePosixPath
import re
import shutil
import struct
import subprocess
import sys
import unicodedata
from urllib.parse import unquote, urlsplit

ROOT = Path(__file__).resolve().parents[2]
POLICY = Path(__file__).with_name("assets_policy.json")
IMAGE = {".png", ".webp", ".jpg", ".jpeg", ".gif", ".ktx2", ".avif"}
AUDIO = {".ogg", ".mp3", ".wav", ".flac", ".m4a", ".aac"}
SOURCE_MEDIA = {".blend", ".blend1", ".psd", ".kra", ".xcf", ".tga", ".fbx", ".bvh", ".mov", ".avi"}
META = {".md", ".txt", ".csv"}
REFERENCE = re.compile(r"(?<![\w/])assets/[A-Za-z0-9_./-]+")
VALID_COMPONENTS = {5120:1, 5121:1, 5122:2, 5123:2, 5125:4, 5126:4}
ELEMENTS = {"SCALAR":1, "VEC2":2, "VEC3":3, "VEC4":4, "MAT2":4, "MAT3":9, "MAT4":16}
CORE_EXTENSIONS = {"EXT_meshopt_compression", "EXT_texture_webp", "KHR_mesh_quantization",
                   "KHR_materials_unlit", "KHR_texture_transform", "KHR_draco_mesh_compression",
                   "KHR_materials_pbrSpecularGlossiness", "KHR_materials_clearcoat",
                   "KHR_materials_transmission", "KHR_materials_ior", "KHR_materials_specular",
                   "KHR_materials_sheen", "KHR_texture_basisu"}


def digest(path):
    h = hashlib.sha256()
    with path.open("rb") as src:
        for chunk in iter(lambda: src.read(1024 * 1024), b""):
            h.update(chunk)
    return h.hexdigest()


def asset_id(rel):
    # Stable across byte changes; symlinks and normalized path collisions are separately rejected.
    return "ash:" + unicodedata.normalize("NFC", rel)


def segment_match(path, pattern):
    p, q = path.split("/"), pattern.split("/")
    if not q: return not p
    def match(i, j):
        if j == len(q): return i == len(p)
        if q[j] == "**": return match(i,j+1) or (i < len(p) and match(i+1,j))
        return i < len(p) and fnmatch.fnmatchcase(p[i],q[j]) and match(i+1,j+1)
    return match(0,0)


def credits(root):
    result = []
    for p in sorted((root/"assets").rglob("CREDITS.md")):
        text = p.read_text("utf-8")
        rel = p.parent.relative_to(root/"assets").as_posix()
        prefix = "" if rel == "." else rel + "/"
        section = re.search(r"^## Eşleme.*?$(.*?)(?=^## |\Z)",text,re.M|re.S)
        if section:
            for line in section.group(1).splitlines():
                m = re.match(r"^- `([^`]+)`\s*[·:–-]?\s*(.*)$",line)
                if m:
                    result.append((prefix+m.group(1),m.group(2),p.relative_to(root).as_posix(),"pattern"))
        # Match only explicit file names from this local directory. Do not infer the license.
        for names in re.findall(r"`([^`]+)`",text):
            for name in names.split(","):
                name=name.strip()
                if "/" not in name and name and not any(x in name for x in "*?[] \n"):
                    result.append((prefix+name,"",p.relative_to(root).as_posix(),"mention"))
    return result


def provenance(rel, records):
    found, legacy = [], []
    path = rel.removeprefix("assets/")
    stem = str(PurePosixPath(path).with_suffix(""))
    for pat, note, source, kind in records:
        if (kind == "mention" and pat in {path,stem}) or (kind == "pattern" and segment_match(path,pat)):
            found.append({"credits":source,"pattern":pat,"record":note,"kind":kind})
        elif kind == "pattern" and fnmatch.fnmatchcase(path,pat):
            legacy.append({"credits":source,"pattern":pat})
    detailed = [x for x in found if x["record"]]
    return {"status":"recorded" if detailed else "mentioned" if found else "scope-ambiguous" if legacy else "unrecorded",
            "matches":found,"legacy_scope_matches":legacy}


def references(root):
    out, prefixes = defaultdict(set), defaultdict(set)
    paths = []
    # Match references in source, not the generated HTML or archived sources.
    for f in (root/"src").rglob("*"):
        if f.is_file() and f.suffix.lower() in {".js",".css",".html",".json",".mjs",".cjs"}:
            paths.append(f)
    for f in (root/"sw.js",root/"manifest.webmanifest"):
        if f.is_file(): paths.append(f)
    for f in sorted(paths):
        owner = f.relative_to(root).as_posix()
        for match in REFERENCE.finditer(f.read_text("utf-8",errors="replace")):
            ref = match.group()
            if PurePosixPath(ref).suffix.lower() in IMAGE|AUDIO|{".glb",".bin",".woff2",".json",".mp4",".webm",".gltf"}:
                out[ref].add(owner)
            elif ref.endswith("/"):
                prefixes[ref].add(owner)
            elif not PurePosixPath(ref).suffix:
                prefixes[ref].add(owner)
    return out,prefixes


def ref_status(rel, direct, prefixes):
    if rel in direct:
        return {"status":"static-reference", "source":sorted(direct[rel])}
    inferred = sorted({v for p, owners in prefixes.items() if rel.startswith(p) for v in owners})
    return {"status":"dynamic-candidate" if inferred else "unknown-not-unused","source":inferred[:32]}


def count_triangles(mode,count):
    if mode == 4: return count//3
    if mode in {5,6}: return max(0,count-2)
    return 0


def valid_index(idx, items):
    return type(idx) is int and 0<=idx<len(items)


def uri_path(uri, path, root):
    if uri.startswith("data:"): return None
    u = urlsplit(uri)
    if u.scheme or u.netloc or u.query or u.fragment: raise ValueError("external/ambiguous URI")
    resolved = (path.parent/unquote(u.path)).resolve()
    if not resolved.is_relative_to(root.resolve()): raise ValueError("URI escapes repository")
    if not resolved.is_file(): raise ValueError("missing URI target")
    return resolved


def glb(path, root):
    errors, hints = [], []
    try:
        filelen=path.stat().st_size
        with path.open("rb") as f:
            header=f.read(12)
            if len(header)!=12: raise ValueError("short header")
            magic,version,total=struct.unpack("<4sII",header)
            if magic!=b"glTF" or version!=2 or total!=filelen: raise ValueError("invalid GLB header/size")
            json_data=None; bin_size=0; has_bin=False; i=12
            while i<total:
                ch=f.read(8)
                if len(ch)!=8: raise ValueError("truncated chunk header")
                n,kind=struct.unpack("<I4s",ch)
                if n%4 or i+8+n>total: raise ValueError("misaligned/out-of-bounds chunk")
                if i==12 and kind!=b"JSON": raise ValueError("JSON must come first")
                if kind==b"JSON":
                    if json_data is not None or n>64*1024*1024: raise ValueError("duplicate/oversize JSON")
                    json_data=json.loads(f.read(n))
                else:
                    if kind==b"BIN\0":
                        if has_bin: raise ValueError("duplicate BIN")
                        bin_size=n; has_bin=True
                    f.seek(n,1)
                i+=8+n
        if not isinstance(json_data,dict) or json_data.get("asset",{}).get("version")!="2.0": raise ValueError("bad glTF JSON asset version")
        d=json_data
        buffers,views,accessors,nodes,skins,meshes,materials,animations=[d.get(k,[]) for k in
            ("buffers","bufferViews","accessors","nodes","skins","meshes","materials","animations")]
        for i,b in enumerate(buffers):
            n=b.get("byteLength")
            if type(n) is not int or n<0: errors.append(f"buffer[{i}] invalid length")
            elif "uri" in b:
                try:
                    target=uri_path(b["uri"],path,root)
                    if target and target.stat().st_size<n: errors.append(f"buffer[{i}] undersize URI")
                except ValueError as e: errors.append(f"buffer[{i}] {e}")
            elif i!=0 and b.get("extensions",{}).get("EXT_meshopt_compression",{}).get("fallback") is True and "EXT_meshopt_compression" in d.get("extensionsRequired",[]):
                referenced=[v for v in views if v.get("buffer")==i]
                if not referenced or any("EXT_meshopt_compression" not in v.get("extensions",{}) for v in referenced):
                    errors.append(f"buffer[{i}] invalid virtual meshopt fallback")
            elif i!=0 or not has_bin or not n<=bin_size<=n+3: errors.append(f"buffer[{i}] BIN size mismatch")
        for i,v in enumerate(views):
            b=v.get("buffer"); off=v.get("byteOffset",0); n=v.get("byteLength")
            if not valid_index(b,buffers) or not all(type(q) is int and q>=0 for q in (off,n)):
                errors.append(f"bufferView[{i}] malformed"); continue
            # Meshopt fallback buffers may be virtual URIs; declared bounds still must be valid.
            if off+n>buffers[b].get("byteLength",-1): errors.append(f"bufferView[{i}] out-of-bounds")
            ex=v.get("extensions",{}).get("EXT_meshopt_compression")
            if ex:
                eb=ex.get("buffer"); eo=ex.get("byteOffset",0); en=ex.get("byteLength")
                if not valid_index(eb,buffers) or not all(type(q) is int and q>=0 for q in (eo,en)) or eo+en>buffers[eb].get("byteLength",-1):
                    errors.append(f"bufferView[{i}] compressed source out-of-bounds")
        for i,a in enumerate(accessors):
            n=a.get("count"); component=VALID_COMPONENTS.get(a.get("componentType")); ty=a.get("type"); el=ELEMENTS.get(ty)
            if type(n) is not int or n<=0 or not component or not el:
                errors.append(f"accessor[{i}] malformed"); continue
            if "bufferView" in a:
                idx=a["bufferView"]; off=a.get("byteOffset",0)
                if not valid_index(idx,views) or type(off) is not int or off<0:
                    errors.append(f"accessor[{i}] malformed view"); continue
                # Matrix column padding to 4 bytes when component sizes are small.
                if ty.startswith("MAT"):
                    dim=int(ty[-1]); elem=dim*((component*dim+3)//4*4)
                else: elem=component*el
                v=views[idx]; stride=v.get("byteStride",elem)
                if type(stride) is not int or stride<elem or off+(n-1)*stride+elem>v.get("byteLength",-1):
                    errors.append(f"accessor[{i}] out-of-bounds")
        for i,im in enumerate(d.get("images",[])):
            if "bufferView" in im and not valid_index(im["bufferView"],views): errors.append(f"image[{i}] bad view")
            if "uri" in im:
                try: uri_path(im["uri"],path,root)
                except ValueError as e: errors.append(f"image[{i}] {e}")
        parents={}
        for i,node in enumerate(nodes):
            for key,items in (("skin",skins),("mesh",meshes)):
                if key in node and not valid_index(node[key],items): errors.append(f"node[{i}] bad {key}")
            for child in node.get("children",[]):
                if not valid_index(child,nodes) or child==i: errors.append(f"node[{i}] invalid child")
                elif child in parents: errors.append(f"node[{child}] multiple parents")
                else: parents[child]=i
        for i in range(len(nodes)):
            visited=set(); p=i
            while p in parents:
                if p in visited:
                    errors.append(f"node[{i}] cyclic parent"); break
                visited.add(p);p=parents[p]
        node_name=lambda i:nodes[i].get("name",f"#{i}") if valid_index(i,nodes) else f"invalid#{i}"
        skin_signature=[]
        used_bones=set()
        for i,skin in enumerate(skins):
            joints=skin.get("joints",[])
            if len(joints)!=len(set(joints)) or not joints or any(not valid_index(j,nodes) for j in joints):
                errors.append(f"skin[{i}] malformed joints"); continue
            if "inverseBindMatrices" in skin:
                idx=skin["inverseBindMatrices"]
                if not valid_index(idx,accessors) or accessors[idx].get("count")!=len(joints) or accessors[idx].get("type")!="MAT4":
                    errors.append(f"skin[{i}] malformed inverse bind matrices")
            used_bones.update(joints)
            skin_signature.append([{"name":node_name(j),"parent":node_name(parents[j]) if j in parents else None} for j in joints])
        tri=0; verts=0; primitives=0; primitive_signature=[]
        for i,mesh in enumerate(meshes):
            for j,prim in enumerate(mesh.get("primitives",[])):
                primitives+=1; attrs=prim.get("attributes",{}); pos=attrs.get("POSITION"); idx=prim.get("indices")
                if not valid_index(pos,accessors) or any(not valid_index(a,accessors) for a in attrs.values()):
                    errors.append(f"mesh[{i}].primitive[{j}] invalid attributes");continue
                n=accessors[pos].get("count",0); verts+=n
                if idx is not None:
                    if not valid_index(idx,accessors) or accessors[idx].get("type")!="SCALAR":
                        errors.append(f"mesh[{i}].primitive[{j}] invalid indices");continue
                    cnt=accessors[idx].get("count",0)
                else: cnt=n
                mode=prim.get("mode",4); t=count_triangles(mode,cnt);tri+=t
                if mode==4 and cnt%3: errors.append(f"mesh[{i}].primitive[{j}] bad triangle count")
                if "material" in prim and not valid_index(prim["material"],materials): errors.append(f"mesh[{i}].primitive[{j}] bad material")
                for attr,a in attrs.items():
                    if accessors[a].get("count")!=n: errors.append(f"mesh[{i}].primitive[{j}] {attr} size mismatch")
                if ("JOINTS_0" in attrs) != ("WEIGHTS_0" in attrs): errors.append(f"mesh[{i}].primitive[{j}] missing joint weights")
                primitive_signature.append({"mesh":mesh.get("name",f"#{i}"),"mode":mode,"triangles":t,
                                            "attributes":sorted(attrs),"material":prim.get("material")})
        clips=[]
        for i,anim in enumerate(animations):
            samples=anim.get("samplers",[]); channels=[]
            for j,ch in enumerate(anim.get("channels",[])):
                s=ch.get("sampler"); target=ch.get("target",{}); ni=target.get("node")
                if not valid_index(s,samples) or (ni is not None and not valid_index(ni,nodes)):
                    errors.append(f"animation[{i}].channel[{j}] bad sampler/target");continue
                a,b=samples[s].get("input"),samples[s].get("output")
                if not all(valid_index(k,accessors) for k in (a,b)):
                    errors.append(f"animation[{i}].channel[{j}] bad accessor");continue
                channels.append({"node":node_name(ni),"path":target.get("path"),"keys":accessors[a].get("count"),
                                 "values":accessors[b].get("count"),"interpolation":samples[s].get("interpolation","LINEAR")})
            clips.append({"name":anim.get("name",f"#{i}"),"channels":channels})
        missing_ext=set(d.get("extensionsRequired",[]))-CORE_EXTENSIONS
        if missing_ext: hints.append("r147 runtime support needs review: "+", ".join(sorted(missing_ext)))
        if "KHR_texture_basisu" in d.get("extensionsRequired",[]): hints.append("KTX2 requires loader + format/device proof")
        return {"status":"valid-structure" if not errors else "invalid-structure","errors":sorted(set(errors)),"warnings":hints,
                "triangles_unique_mesh":tri,"vertices_unique_mesh":verts,"primitives":primitives,"materials":len(materials),
                "bones":len(used_bones),"skins":len(skins),"clips":len(clips),
                "rig_signature":skin_signature,"primitive_signature":primitive_signature,"clip_signature":clips,
                "extensions_required":sorted(d.get("extensionsRequired",[]))}
    except (ValueError,KeyError,TypeError,AttributeError,struct.error,OSError,UnicodeError) as e:
        return {"status":"invalid-structure","errors":[str(e)],"warnings":[]}


def image_info(path):
    # Header-only, no external package. KTX2 dimensions and mip count are read directly.
    with path.open("rb") as f:
        raw=f.read(64)
    if raw.startswith(b"\x89PNG\r\n\x1a\n") and raw[12:16]==b"IHDR":
        w,h=struct.unpack(">II",raw[16:24]);return {"width":w,"height":h,"format":"png"}
    if raw.startswith(b"RIFF") and raw[8:12]==b"WEBP":
        c=raw[12:16]
        if c==b"VP8X":w=int.from_bytes(raw[24:27],"little")+1;h=int.from_bytes(raw[27:30],"little")+1
        elif c==b"VP8L" and raw[20]==0x2f:
            bits=int.from_bytes(raw[21:25],"little");w=(bits&16383)+1;h=((bits>>14)&16383)+1
        elif c==b"VP8 " and raw[23:26]==b"\x9d\x01\x2a":
            w,h=[a&16383 for a in struct.unpack("<HH",raw[26:30])]
        else:return {"format":"webp","status":"header-not-decoded"}
        return {"width":w,"height":h,"format":"webp"}
    if raw.startswith(b"\xabKTX 20\xbb\r\n\x1a\n") and len(raw)>=48:
        vk,_,w,h,depth,layers,faces,mips,comp=struct.unpack("<9I",raw[12:48])
        return {"width":w,"height":h,"format":"ktx2","mips":mips,"vk_format":vk,"supercompression":comp}
    return {"status":"header-not-decoded"}


def texture_role(rel):
    stem=PurePosixPath(rel.lower()).stem
    if re.search(r"(^|_)(nor|normal|nrm|n)$",stem): return "normal-linear"
    if re.search(r"(^|_)(rough|roughness|orm|metal|metallic|ao|r)$",stem): return "data-linear"
    if re.search(r"(^|_)(diff|albedo|basecolor|base_color|renk|color|c)$",stem): return "color-srgb"
    return "unknown-review"


def audio_info(path,peak=False):
    if not shutil.which("ffprobe"): return {"status":"ffprobe-unavailable"}
    try:
        r=subprocess.run(["ffprobe","-v","error","-select_streams","a:0","-show_entries",
                          "stream=codec_name,sample_rate,channels,duration:format=duration",
                          "-of","json",str(path)],capture_output=True,text=True,timeout=15,check=True)
        d=json.loads(r.stdout);stream=d.get("streams",[])[0]
        info={"status":"probed","codec":stream.get("codec_name"),"channels":stream.get("channels"),
              "sample_rate":stream.get("sample_rate"),"duration_seconds":stream.get("duration",d.get("format",{}).get("duration"))}
        if peak and shutil.which("ffmpeg"):
            af=subprocess.run(["ffmpeg","-nostdin","-hide_banner","-i",str(path),"-map","0:a:0","-af","volumedetect","-f","null","-"],capture_output=True,text=True,timeout=60,check=True)
            m=re.search(r"max_volume: ([+-]?[0-9.]+|-[iI]nf) dB",af.stderr)
            info["sample_peak_dbfs"]=float(m[1]) if m and m[1].lower()!="-inf" else None
            info["peak_status"]="probed" if m else "not-reported"
        elif peak: info["peak_status"]="ffmpeg-unavailable"
        return info
    except (subprocess.SubprocessError,KeyError,IndexError,ValueError):return {"status":"invalid-or-unreadable-audio"}


def category(rel):
    ext=PurePosixPath(rel).suffix.lower()
    if rel.startswith("docs/art/"):return "concept" if ext in IMAGE|SOURCE_MEDIA else "documentation"
    if ext in SOURCE_MEDIA:return "source"
    if ext==".glb":return "model"
    if ext in IMAGE:return "texture"
    if ext in AUDIO:return "audio"
    if ext in META:return "documentation"
    return "other"


def budget(rel,entry,policy):
    for rule in policy["budgets"]:
        if segment_match(rel,rule["pattern"]):
            result=[]; stats={**entry,**entry.get("glb",{}),**entry.get("image",{})}
            for name,lim in rule["limits"].items():
                v=stats.get(name)
                if type(v) is int and v>lim:result.append({"metric":name,"value":v,"limit":lim,"pattern":rule["pattern"]})
            return result
    return []


def priority(rel, rules):
    for row in rules:
        if segment_match(rel,row["pattern"]):return row["priority"]
    return 4


def manifest(root, policy, include_audio=False, selected=None, audio_peak=False):
    root=root.resolve()
    if not (root/"assets").is_dir():raise ValueError("assets/ missing")
    credit=credits(root);direct,prefixes=references(root)
    files=[]
    concept=concept_manifests(root)
    for base in (root/"assets",root/"docs/art"):
        if base.is_dir():
            files.extend(x for x in base.rglob("*") if x.is_file() and not x.is_symlink())
    entries=[]; by_hash=defaultdict(list); by_normal=defaultdict(list); errors=[]; all_paths={p.relative_to(root).as_posix() for p in files}
    for rel in sorted(all_paths):by_normal[unicodedata.normalize("NFC",rel).casefold()].append(rel)
    errors.extend({"path":path,"check":"missing-selected-file","details":["requested asset absent"]} for path in sorted((selected or set())-all_paths))
    for path in sorted(files):
        rel=path.relative_to(root).as_posix()
        if selected and rel not in selected:continue
        if path.suffix.lower() in META or rel.endswith("/index.json"):continue
        e={"id":asset_id(rel),"path":rel,"bytes":path.stat().st_size,"sha256":digest(path),"category":category(rel)}
        by_hash[e["sha256"]].append(rel)
        if rel.startswith("assets/"):
            e["provenance"]=provenance(rel,credit) if path.suffix.lower()!=".json" or path.name.endswith(".kmvarlik.json") else {"status":"metadata-exempt","matches":[],"legacy_scope_matches":[]}
            e["reference"]=ref_status(rel,direct,prefixes)
            e["priority"]=priority(rel,policy["priority"])
        if rel in concept["records"]:
            e["concept_record"]=concept["records"][rel]
        if path.suffix.lower()==".glb":
            e["glb"]=glb(path,root)
            if e["glb"]["errors"]:errors.append({"path":rel,"check":"glb-structure","details":e["glb"]["errors"]})
        elif path.suffix.lower() in IMAGE:
            e["image"]=image_info(path)
            if rel.startswith("assets/tex/"):
                e["texture_role"]=texture_role(rel)
        elif include_audio and path.suffix.lower() in AUDIO:e["audio"]=audio_info(path,audio_peak)
        if e["category"]=="source" and rel.startswith("assets/"):
            errors.append({"path":rel,"check":"raw-source-in-runtime","details":["raw source requires separate controlled delivery"]})
        e["budget_excess"]=budget(rel,e,policy)
        entries.append(e)
    symlinks=sorted(p.relative_to(root).as_posix() for p in (root/"assets").rglob("*") if p.is_symlink())
    errors.extend({"path":p,"check":"symlink","details":["asset symlink not allowed"]} for p in symlinks)
    errors.extend({"path":ps[0],"check":"case-normalization-collision","details":ps} for ps in by_normal.values() if len(ps)>1 and (not selected or selected.intersection(ps)))
    missing_refs=sorted(k for k in direct if k not in all_paths)
    return {"schema":1,"entries":entries,"duplicate_groups":[{"sha256":h,"paths":p} for h,p in sorted(by_hash.items()) if len(p)>1],
            "missing_literal_candidates":missing_refs,"errors":errors,"concept_manifest":concept["summary"],
            "summary":{"files":len(entries),"bytes":sum(e["bytes"] for e in entries),
                       "categories":dict(Counter(e["category"] for e in entries)),
                       "provenance":dict(Counter(e["provenance"]["status"] for e in entries if "provenance" in e)),
                       "references":dict(Counter(e["reference"]["status"] for e in entries if "reference" in e)),
                       "glb":dict(Counter(e["glb"]["status"] for e in entries if "glb" in e)),
                       "budget_excess":sum(bool(e["budget_excess"]) for e in entries)}}


def concept_manifests(root):
    records={};errors=[];base=root/"docs/art"
    if not base.is_dir():return {"records":records,"summary":{"records":0,"validated":0,"errors":[]}}
    validated=0
    for manifest_path in sorted(base.rglob("manifest.json")):
        try: doc=json.loads(manifest_path.read_text("utf-8"))
        except (ValueError,OSError) as e:
            errors.append({"manifest":str(manifest_path.relative_to(root)),"error":str(e)});continue
        if not isinstance(doc,dict) or not isinstance(doc.get("images"),list):continue
        for item in doc["images"]:
            if not isinstance(item,dict) or not isinstance(item.get("path"),str):continue
            name=item["path"];path=(manifest_path.parent/name).resolve()
            if not path.is_relative_to(manifest_path.parent.resolve()) or not path.is_file():
                errors.append({"manifest":str(manifest_path.relative_to(root)),"path":name,"error":"missing or escaping path"});continue
            rel=path.relative_to(root).as_posix()
            if rel in records:
                errors.append({"path":rel,"error":"duplicate manifest record"});continue
            records[rel]={k:item.get(k) for k in ("id","generation","state","intended_use","source_paths","acceptance")}
            if item.get("bytes")!=path.stat().st_size or item.get("sha256")!=digest(path):
                errors.append({"path":rel,"error":"concept checksum/size mismatch"})
            else:validated+=1
    return {"records":records,"summary":{"records":len(records),"validated":validated,"errors":errors}}


def package_guard(path):
    errors=[];count=0
    if not path.is_dir():raise ValueError("package directory absent")
    for p in sorted(path.rglob("*")):
        rel=p.relative_to(path).as_posix()
        if p.is_symlink():
            errors.append({"path":rel,"error":"symlink in package"});continue
        if not p.is_file():continue
        count+=1
        if p.suffix.lower() in SOURCE_MEDIA or rel.startswith("docs/art/") or rel.startswith("docs/telif/"):
            errors.append({"path":rel,"error":"source/concept/research file in runtime package"})
    return {"files":count,"errors":errors,"pass":not errors}


def compare_glb(base, candidate, root):
    a,b=glb(base,root),glb(candidate,root)
    if a["errors"] or b["errors"]:return {"pass":False,"before_errors":a["errors"],"after_errors":b["errors"]}
    eq={k:a[k]==b[k] for k in ("rig_signature","primitive_signature","clip_signature","bones","skins","clips","materials")}
    return {"pass":all(eq.values()),"equal":eq,"before_bytes":base.stat().st_size,"after_bytes":candidate.stat().st_size,
            "warning":"Structure only. Deformation, world pose, pixel parity and r147 load remain separate gates."}


def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument("--root",type=Path,default=ROOT);p.add_argument("--policy",type=Path,default=POLICY)
    p.add_argument("--json",type=Path);p.add_argument("--audio",action="store_true")
    p.add_argument("--audio-peak",action="store_true",help="also decode audio for sample peak; select files for quick checks")
    p.add_argument("--file",action="append",help="specific repository-relative asset(s)")
    p.add_argument("--changed-from",help="git reference; gate only added/modified assets")
    p.add_argument("--strict",action="store_true",help="fail structural defects, unknown provenance, budget excess in selected files")
    p.add_argument("--package",type=Path,help="inspect a staged runtime package; never builds or uploads")
    p.add_argument("--compare",nargs=2,type=Path,metavar=("ORIGINAL","CANDIDATE"))
    args=p.parse_args();policy=json.loads(args.policy.read_text("utf-8"));root=args.root.resolve()
    if args.package:
        result=package_guard(args.package);print(json.dumps(result,ensure_ascii=False));return 0 if result["pass"] else 1
    if args.compare:
        result=compare_glb(*args.compare,root);print(json.dumps(result,ensure_ascii=False));return 0 if result["pass"] else 1
    selected=set(args.file or [])
    if args.changed_from:
        r=subprocess.run(["git","-C",str(root),"diff","--diff-filter=AMR","--name-only","-z",args.changed_from,"--","assets","docs/art"],capture_output=True,check=True)
        selected.update(s.decode("utf-8") for s in r.stdout.split(b"\0") if s)
        r=subprocess.run(["git","-C",str(root),"ls-files","--others","--exclude-standard","-z","--","assets","docs/art"],capture_output=True,check=True)
        selected.update(s.decode("utf-8") for s in r.stdout.split(b"\0") if s)
        if not selected:
            print("No changed assets.");return 0
    result=manifest(root,policy,args.audio or args.audio_peak,selected,args.audio_peak)
    if args.json:
        args.json.write_text(json.dumps(result,ensure_ascii=False,sort_keys=True,indent=2)+"\n",encoding="utf-8")
    print(json.dumps({**result["summary"],"duplicates":len(result["duplicate_groups"]),
                      "missing_literal_candidates":len(result["missing_literal_candidates"]),"structural_errors":len(result["errors"])},ensure_ascii=False,sort_keys=True))
    if args.strict:
        bad=[e["path"] for e in result["entries"] if e["budget_excess"] or
             ("provenance" in e and e["provenance"]["status"] not in {"recorded","metadata-exempt"})
             or e.get("audio",{}).get("status")=="invalid-or-unreadable-audio"]
        if result["errors"] or bad or result["concept_manifest"]["errors"]:
            print("STRICT asset gate failed",json.dumps({"paths":bad,"errors":result["errors"]},ensure_ascii=False),file=sys.stderr);return 1
    return 0


if __name__=="__main__":sys.exit(main())
