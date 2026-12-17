#!/usr/bin/env python3
"""Regenerate the offline AshHub; optionally verify catalog against local game files."""
import argparse
import base64
import hashlib
import json
import re
from pathlib import Path

root = Path(__file__).resolve().parent
p = argparse.ArgumentParser(description=__doc__)
p.add_argument('--game-root', type=Path, help='Optional local reference tree for asset hash checks.')
p.add_argument('--standalone', action='store_true', help='Embed included documents and preview into a single HTML.')
a = p.parse_args()
db = json.loads((root/'registry.json').read_text(encoding='utf-8'))
assert db['schemaVersion'] == 1
ids = set()
for collection in ('modules', 'assets', 'lessons'):
    assert db[collection] and isinstance(db[collection], list)
    for row in db[collection]:
        assert re.fullmatch(r'[A-Za-z0-9.-]+', row['id']) and row['id'] not in ids
        ids.add(row['id'])
for m in db['modules']:
    assert m['state'] in {'mevcut','pilot','plan'}
    link = m['link']
    if link and link.startswith('artifacts/'):
        loc = (root / link).resolve()
        assert loc.is_relative_to(root / 'artifacts') and loc.is_file(), link
for item in db['assets']:
    assert item['rights'] in {'inceleme','onayli','kisitli'}
    assert item['rightsNote'].strip() and re.fullmatch(r'[a-f0-9]{64}', item['sha256'])
    if a.game_root:
        base = a.game_root.resolve()
        path = (base / item['path']).resolve()
        assert path.is_relative_to(base)
        b = path.read_bytes()
        assert len(b) == item['bytes'] and hashlib.sha256(b).hexdigest() == item['sha256'], item['id']
src = (root/'AshHub.template.html').read_text(encoding='utf-8')
assert src.count('__REGISTRY__') == 1
if a.standalone:
    db['files'] = {
        m['link']: {
            'mime': 'text/html' if m['link'].endswith('.html') else 'text/markdown',
            'data': base64.b64encode((root / m['link']).read_bytes()).decode(),
        }
        for m in db['modules'] if m['link'] and m['link'].startswith('artifacts/')
    }
data = json.dumps(db, ensure_ascii=False).replace('<',r'\u003c')
(root/('AshHub-Tek-Dosya.html' if a.standalone else 'AshHub.html')).write_text(src.replace('__REGISTRY__',data), encoding='utf-8')
print(f"{len(db['modules'])} modül, {len(db['assets'])} varlık, {len(db['lessons'])} ders doğrulandı.")
