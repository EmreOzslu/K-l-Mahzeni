#!/usr/bin/env python3
"""Fail closed when the current source uses a centrally reserved module number for another feature."""
import argparse
import json
import re
from pathlib import Path
import plan

ROOT=Path(__file__).resolve().parents[1]

def conflicts(root, numbers):
    result=[]
    for n,entry in sorted(numbers.items(),key=lambda t:int(t[0])):
        module=entry.get('module')
        if not isinstance(module,str) or not re.fullmatch(r'[a-zA-Z0-9_]+',module):
            raise ValueError(f'{n}: geçersiz merkezi modül adı')
        group=module.lower()+n
        prefix=re.compile(r'^'+re.escape(n)+r'[a-zA-Z]*_(.*)\.(?:js|css)$')
        def names_ok(p):
            path=p.relative_to(root)
            m=prefix.match(p.name)
            if not m:return True
            name=m.group(1).lower()
            return group in [s.lower() for s in path.parts[:-1]] or name==module.lower() or name.startswith(module.lower()+'_')
        for folder,ext in [('src/js','*.js'),('src/css','*.css')]:
            for p in (root/folder).rglob(ext):
                if not names_ok(p):result.append((n,module,str(p.relative_to(root))))
        marker=root/'docs/plan/sonek'/f'{n}.txt'
        if marker.exists():
            line=next((s for s in marker.read_text().splitlines() if s.startswith('modül:')),'')
            # The marker's declared path is the same module family as the code.
            name=line.split(':',1)[-1].strip().split(' ',1)[0].rstrip('/')
            p=Path(name)
            if not name or not (p.name.lower()==group or (prefix.match(p.name) and names_ok(root/p))):
                result.append((n,module,str(marker.relative_to(root))))
    return result

def main():
    p=argparse.ArgumentParser();p.add_argument('--reservations',type=Path);a=p.parse_args()
    try:
        if a.reservations:
            d=json.loads(a.reservations.read_text());assert d['version']==1;numbers=d['numbers']
        else:
            _,numbers=plan.reservation_head()
        bad=conflicts(ROOT,numbers)
    except Exception as e:
        print(f'✘ Sonek kaydı doğrulanamadı: {e}');return 1
    for n,m,path in bad:print(f'✘ {n} merkezi {m} için ayrılmış: {path}')
    if bad:return 1
    print(f'✓ {len(numbers)} merkezi sonek doğrulandı');return 0
if __name__=='__main__':raise SystemExit(main())
