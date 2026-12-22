#!/usr/bin/env python3
"""Only town NPC nameplate trim is 20% dimmer. Inspect actual built CSS."""
import os,re,sys
from pathlib import Path
from playwright.sync_api import sync_playwright

root=Path(__file__).resolve().parents[2]
html=[re.sub(r'<script\b[^>]*>.*?</script>','',f.read_text(),flags=re.S|re.I) for f in [Path(sys.argv[1]),root/'index.html']]
opts={'args':['--no-sandbox','--disable-crash-reporter','--no-zygote']}
if os.getenv('KM_CHROMIUM'):opts['executable_path']=os.environ['KM_CHROMIUM']
css=r"""(town)=>{document.body.className=town?'town60':'';
 const root=document.getElementById('labels');
 root.innerHTML='<div id="a" class="lbl npc hl126">Hask<span>Bekçi</span></div><div id="b" class="lbl npc pl">Oyuncu</div><div id="c" class="lbl hl126">Sandık</div>';
 return ['a','b','c'].map(k=>{const r=getComputedStyle(document.getElementById(k));
  return [r.borderTopColor,r.boxShadow,r.color,r.opacity,r.backgroundColor];});}"""
with sync_playwright() as w:
 b=w.chromium.launch(**opts);p=b.new_page(viewport={'width':851,'height':393})
 all=[]
 for text in html:
  p.set_content(text,wait_until='domcontentloaded')
  all.append([p.evaluate(css,True),p.evaluate(css,False)])
 old,new=all
 assert old[1]==new[1] and old[0][1:]==new[0][1:]
 assert old[0][0][0].endswith(', 0.6)') and new[0][0][0].endswith(', 0.48)')
 assert old[0][0][1]!=new[0][0][1] and re.search(r'/ 0\.8\)|, 0\.8\)',new[0][0][1])
 assert old[0][0][2:]==new[0][0][2:]
 print('Town NPC outline and highlight alpha only; text, players, chests, dungeon unchanged.')
 b.close()
