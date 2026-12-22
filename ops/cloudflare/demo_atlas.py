"""Sync only the reviewed retry block in the restricted demo's 556 atlas."""
from pathlib import Path

MARKER = "const KMART556=(()=>{"
OLD_STATE = ",pending=new Set(),styles=new Map();"
NEW_STATE = ",pending=new Set(),retryAt=new Map(),styles=new Map();"
OLD_FETCH = "  if(!pending.has(row.page)){\n   pending.add(row.page);\n   const img=new Image();\n   img.onload=()=>{if(img.naturalWidth===p.width&&img.naturalHeight===p.height)document.documentElement.classList.add('km556-ready-'+row.page);};\n   img.src=p.src;\n  }\n"
NEW_FETCH = "  const first=!pending.has(row.page), retry=retryAt.get(row.page);\n  if(first||(retry!=null&&performance.now()>=retry)){\n   retryAt.delete(row.page);pending.add(row.page);\n   const img=new Image();\n   img.onload=()=>{if(img.naturalWidth===p.width&&img.naturalHeight===p.height)document.documentElement.classList.add('km556-ready-'+row.page);};\n   // Retry only on a subsequent eligible inventory draw, not in the background.\n   img.onerror=()=>{if(first)retryAt.set(row.page,performance.now()+1500);};\n   img.src=p.src;\n  }\n"

def apply_demo_atlas(page: str, root: Path) -> str:
    # No whole-module replacement: the public demo keeps its own item gates.
    source = (root / "src/js/x/556_yeni_esya_resimleri.js").read_text(encoding="utf-8")
    if source.count(MARKER) != 1:
        raise ValueError("Expected exactly one reviewed 556 source module")
    source_start = source.index(MARKER)
    source_end = source.index("\n})();", source_start)
    reviewed_source = source[source_start:source_end]
    # Full game moved to the shared 744 loader. The public two-floor
    # snapshot still needs the pinned 556 retry below. Never copy 744 into it.
    legacy = all(source.count(block) == reviewed_source.count(block) == 1
                 for block in (NEW_STATE, NEW_FETCH))
    shared = "GORSEL744.kare(GORSEL744.sayfa(p.src,p.width,p.height),row,siluet,"
    current = (source.count(shared) == reviewed_source.count(shared) == 1
               and not any(block in reviewed_source
                           for block in (OLD_STATE, OLD_FETCH, NEW_STATE, NEW_FETCH)))
    if not (legacy or current):
        raise ValueError("Reviewed 556 source changed; recheck demo atlas sync")
    if page.count(MARKER) != 1:
        raise ValueError("Expected exactly one 556 demo module")
    start = page.index(MARKER)
    end = page.index("\n})();", start)
    segment = page[start:end]
    old = (segment.count(OLD_STATE), segment.count(OLD_FETCH))
    reviewed = (segment.count(NEW_STATE), segment.count(NEW_FETCH))
    if reviewed == (1, 1) and old == (0, 0):
        return page
    if old != (1, 1) or reviewed != (0, 0):
        raise ValueError("Unexpected 556 demo loader; recheck reviewed scope")
    segment = segment.replace(OLD_STATE, NEW_STATE, 1).replace(OLD_FETCH, NEW_FETCH, 1)
    return page[:start] + segment + page[end:]
