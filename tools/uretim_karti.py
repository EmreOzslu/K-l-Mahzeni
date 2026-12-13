#!/usr/bin/env python3
"""Inspect a Workshop production card against this checkout, without executing it."""
import argparse
import json
import re
import sys
import unicodedata
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
MAX_BYTES = 65536
KEYS = {'request':3200,'scope':32,'kind':24,'source':180,'target':180,
        'preserve':640,'fps':16,'frame':16,'evidence':280}
SCOPES = {'Kül Şövalyesi','Şehir / NPC','HUD / genel'}
KINDS = {'belirtilmedi','mocap','el','gorsel','procedural'}
# Paths below are selected by this script, never commands or paths from an imported card.
RULES = (
    ('Şövalye hareketi', r'yürü|koş|paytak|adım|ayak|duruş|bel|kalça|savrulma|dönüş',
     ('src/js/x/377_sovalye_yuruyus_klip.js','src/js/x/389_sovalye_uzun_kosu.js','src/js/x/402_sovalye_dikdonus.js'),
     ('tools/tests/game_dikdonus402.py',)),
    ('Şövalye kombatı', r'vuruş|darbe|ezici|yarma|kombo|kılıç|hamle|combat|kombat',
     ('src/js/x/396_sovalye_yarma.js','src/js/x/405_sovalye_yarma_acilis.js','editor/dovus-prova355.js'),
     ()),
    ('Ekipman', r'pelerin|kumaş|kalkan|zırh|miğfer',
     ('src/js/x/407_sovalye_pelerin.js','src/js/x/388_sovalye_sirt_kalkani.js'), ()),
    ('Arayüz', r'hud|sağlık|can bar|mana|pot|envanter|ipucu|xp|exp',
     ('src/js/x/141_hudtek.js','src/js/x/335_hud_sure.js'), ()),
    ('Klip ve referans', r'mockup|mocap|retarget|poz atölyesi|referans|animasyon aktar',
     ('editor/poz.html','editor/mocap/index.json','editor/mocap-retarget347.js'), ()),
)

def read_card(stream):
    raw=stream.read(MAX_BYTES+1)
    if len(raw)>MAX_BYTES:
        raise ValueError('Kart 64 KB üzerinde.')
    doc=json.loads(raw.decode('utf-8'))
    if not isinstance(doc,dict) or doc.get('schema')!='km.uretim.v1':
        raise ValueError('Üretim Masası v1 kartı değil.')
    fields=doc.get('fields')
    if not isinstance(fields,dict) or any(type(fields.get(k)) is not str or len(fields[k])>limit for k,limit in KEYS.items()):
        raise ValueError('Kart alanları geçersiz.')
    f={k:fields[k].strip() for k in KEYS}
    if f['scope'] not in SCOPES or f['kind'] not in KINDS or not f['request']:
        raise ValueError('Kapsam, kaynak veya istek eksik.')
    fps=float(f['fps'])
    if not 1<=fps<=240:
        raise ValueError('FPS 1–240 arasında olmalı.')
    if f['frame'] and (not re.fullmatch(r'[0-9]+',f['frame']) or int(f['frame'])>864000):
        raise ValueError('Kare 0–864.000 arasında bir tam sayı olmalı.')
    return f

def inspect(f, root=ROOT):
    req=unicodedata.normalize('NFC', f['request']).translate(str.maketrans('Iİ','ıi')).lower()
    frame=int(f['frame']) if f['frame'] else None
    timing=None if frame is None else {'fps':float(f['fps']),'frame':frame,'ms':round(frame*1000/float(f['fps']),3)}
    reasons=[]
    for title,rx,files,tests in RULES:
        if not re.search(rx,req):
            continue
        if title.startswith('Şövalye') and f['scope']!='Kül Şövalyesi':
            continue
        reasons.append({'öneri':title,
                        'bulunan_dosyalar':[p for p in files if (root/p).is_file()],
                        'eksik_dosyalar':[p for p in files if not (root/p).is_file()],
                        'önerilen_test_dosyaları':[p for p in tests if (root/p).is_file()]})
    return {'şema':'km.uretim.inceleme.v1','dosyaya_yazıldı':False,
            'kapsam':f['scope'],'hedef':f['target'],'korunacak':f['preserve'],
            'kaynak_türü':f['kind'],'kaynak':f['source'],'temas':timing,
            'inceleme_adayları':reasons,'testler_çalıştırıldı':False,
            'not':'Anahtar sözcük eşleşmesi yalnız aday gösterir; dosyayı açıp doğrula.'}

def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('kart',help='Üretim Masası JSON dosyası veya stdin için -')
    arg=parser.parse_args()
    try:
        if arg.kart=='-':
            f=read_card(sys.stdin.buffer)
        else:
            with open(arg.kart,'rb') as source:
                f=read_card(source)
        print(json.dumps(inspect(f),ensure_ascii=False,indent=2))
    except (OSError,ValueError) as err:
        print('Kart açılamadı: '+str(err),file=sys.stderr); return 2
    return 0

if __name__=='__main__':
    sys.exit(main())
