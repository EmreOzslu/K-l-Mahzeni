#!/usr/bin/env python3
"""36 çanta simgesi → assets/hero/kutsal/simge.webp (6 sütun, 128 px hücre; sıra palet.json sırası). Girdi: uret.py --simge çıktısı."""
import json,os
from pathlib import Path
from PIL import Image
B=Path(__file__).parent;CIK=Path(os.environ.get('KM_OUT','/tmp/kutsal'));K=list(json.loads((B/'palet.json').read_text()));H=128
s=Image.new('RGBA',(H*6,H*-(-len(K)//6)))
for i,k in enumerate(K):s.paste(Image.open(CIK/f'{k}_simge.png').convert('RGBA').resize((H,H),Image.LANCZOS),(i%6*H,i//6*H))
o=B.parents[2]/'assets/hero/kutsal/simge.webp';s.save(o,quality=86,alpha_quality=90,method=6);print(o,s.size,o.stat().st_size//1024,'KB',' '.join(K))
