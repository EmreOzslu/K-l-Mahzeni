"""Build deterministic transparent 10x10 item pages from the shipped Three GLBs/builders."""
import argparse
import base64
import hashlib
import io
import json
import os
from pathlib import Path

from PIL import Image
from playwright.sync_api import sync_playwright

CELL, COLS, CHUNK = 64, 10, 100
PAGE = CELL * COLS
PAD = 4
HERE = Path(__file__).resolve().parent
ANCHOR = "http://127.0.0.1:45419/"

def label(d, source):
    return ("show:" if source == "native3d" else "finish:") + d["id"]

def render_cell(data):
    image = Image.open(io.BytesIO(base64.b64decode(data))).convert("RGBA")
    alpha = image.getchannel("A")
    frame = alpha.getbbox()
    if not frame or min(frame) < 2 or max(frame) > image.width - 2:
        raise RuntimeError(f"Blank or clipped image: {frame}")
    cut = image.crop(frame)
    cut.thumbnail((CELL - (2 * PAD), CELL - (2 * PAD)), Image.Resampling.LANCZOS)
    mask = cut.getchannel("A")
    if mask.point(lambda x: 255 if x > 45 else 0).histogram()[255] < 100:
        raise RuntimeError("Unreadably small icon")
    out = Image.new("RGBA", (CELL, CELL))
    out.alpha_composite(cut, ((CELL-cut.width)//2, (CELL-cut.height)//2))
    m = out.getchannel("A").getbbox()
    if not m or min(m) < PAD or max(m) > CELL - PAD:
        raise RuntimeError("Gutter violation")
    return out

def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument('--root',type=Path,required=True)
    p.add_argument('--out',type=Path,required=True)
    p.add_argument('--catalog',choices=['native3d','legacy_finish'],default='native3d')
    p.add_argument('--chromium',default=os.environ.get('KM_CHROMIUM'))
    p.add_argument('--verify',action='store_true',help='Render twice for representative classes/slots and verify manifest bytes')
    p.add_argument('--limit',type=int,default=0,help='Render a quick local preview with N items')
    p.add_argument('--asset-prefix',default='assets/equip547/',help='Runtime URL prefix for the output PNGs')
    a = p.parse_args()
    a.out.mkdir(parents=True,exist_ok=True)
    J = a.out/"manifest.json"
    old = json.loads(J.read_text()) if J.is_file() else None
    html = (a.root/"index.html").read_text()
    marker=html.rfind('})();')
    assert marker>0 and 'const KMEQUIP200=' in html
    html=html[:marker]+"\n"+(HERE/"gear_atlas.js").read_text()+"\n"+html[marker:]
    launch={'args':['--no-sandbox','--no-zygote','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']}
    if a.chromium: launch['executable_path']=a.chromium
    with sync_playwright() as w,w.chromium.launch(**launch) as b:
        page=b.new_page(viewport={'width':800,'height':450})
        page.add_init_script("const raf=requestAnimationFrame.bind(window);window.requestAnimationFrame=cb=>cb.name==='loop'?0:raf(cb);")
        errors=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.route('**/*',lambda r:r.fulfill(body=html,content_type='text/html; charset=utf-8') if r.request.url==ANCHOR else r.abort())
        page.route_web_socket('**/*',lambda ws:None)
        page.goto(ANCHOR,wait_until='domcontentloaded')
        data=page.evaluate(f"gearAtlas547.{'modelIds' if a.catalog=='native3d' else 'legacyIds'}()")
        by_key={label(x,a.catalog):x for x in data}
        assert len(by_key)==len(data) and all(x.get('name') for x in data)
        # Existing art IDs never move, even when new records sort earlier.
        order=list(old["order"]) if old else []
        if old and (old["catalog"]!=a.catalog or old["cell"]!=CELL or old["grid"]!=[COLS,COLS]):
            raise RuntimeError("Existing manifest from a different atlas profile")
        priority={'weapon':0,'armor':1,'helm':2,'legs':3,'boots':4}
        order+= [k for k in sorted(by_key.keys()-set(order),key=lambda k:(
            by_key[k]["cls"]!="sovalye",priority[by_key[k]["kind"]],
            [int(n) for n in by_key[k]["id"].split('-') if n.isdigit()],k))]
        if a.limit>0:order=order[:a.limit]
        pages=[];slots={};duplicates={}
        for start in range(0,len(order),CHUNK):
            n=start//CHUNK;atlas=Image.new("RGBA",(PAGE,PAGE));keys=order[start:start+CHUNK]
            filename=f"{'gear-model' if a.catalog=='native3d' else 'gear-finish'}-{n:02}.png"
            for offset in range(0,len(keys),12):
                targets=[key for key in keys[offset:offset+12] if key in by_key]
                images=page.evaluate("(ids)=>ids.map(id=>gearAtlas547.draw(id))",[by_key[k]["id"] for k in targets])
                for k,img in zip(targets,images):
                    cell=render_cell(img)
                    h=hashlib.sha256(cell.tobytes()).hexdigest()
                    duplicates.setdefault(h,[]).append(k)
                    index=keys.index(k);row,col=divmod(index,COLS);xx,yy=col*CELL,row*CELL
                    atlas.paste(cell,(xx,yy))
                    slots[k]={**by_key[k],"page":n,"cell":index,"x":xx,"y":yy,"png_sha256":h}
            dest=a.out/filename
            atlas.save(dest,"PNG",compress_level=9,optimize=True)
            pages.append({"file":filename,"sha256":hashlib.sha256(dest.read_bytes()).hexdigest(),"bytes":dest.stat().st_size})
            print(f"{filename}: {len(keys)} cells, {dest.stat().st_size} bytes",flush=True)
        if a.verify:
            checked=set()
            for k,g in slots.items():
                key=(g["cls"],g["kind"])
                if key in checked:continue
                expected=g["png_sha256"]
                assert hashlib.sha256(render_cell(page.evaluate("id=>gearAtlas547.draw(id)",g["id"])).tobytes()).hexdigest()==expected,k
                checked.add(key)
            assert checked and not errors,errors
            print("Deterministic redraw",sorted(checked),flush=True)
    manifest={"version":1,"catalog":a.catalog,"cell":CELL,"grid":[COLS,COLS],"alpha_padding":PAD,"pages":pages,"order":order,"slots":slots}
    if a.verify and old:assert manifest==old,"Manifest/output changed on deterministic re-run"
    J.write_text(json.dumps(manifest,ensure_ascii=False,indent=1)+"\n")
    runtime={"version":1,"pages":[{"src":a.asset_prefix+f["file"],"width":PAGE,"height":PAGE} for f in pages],
        "icons":{g["id"]:{"page":g["page"],"x":g["x"],"y":g["y"],"w":CELL,"h":CELL} for g in slots.values()}}
    (a.out/"runtime-manifest.json").write_text(json.dumps(runtime,ensure_ascii=False,separators=(",",":"))+"\n")
    print(f"{len(slots)} identities / {len(duplicates)} distinct RGBA crops;",f"{sum(x['bytes'] for x in pages)} B",flush=True)
    if errors:raise RuntimeError(errors)

if __name__=='__main__':main()
