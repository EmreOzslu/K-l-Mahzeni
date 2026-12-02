#!/usr/bin/env python3
"""pose.py çıktılarını tek şeride dizer: python3 tools/montage.py çıktı.png a.png b.png ..."""
import sys
from PIL import Image
ims=[Image.open(f).resize((300,300)) for f in sys.argv[2:]]
o=Image.new('RGB',(300*len(ims),300));[o.paste(im,(i*300,0)) for i,im in enumerate(ims)];o.save(sys.argv[1])
