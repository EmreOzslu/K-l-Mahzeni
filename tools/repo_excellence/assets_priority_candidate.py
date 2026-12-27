#!/usr/bin/env python3
"""Stage only conservative gated ready-image reuse source; no shared writes."""
import argparse,hashlib,json,subprocess
from pathlib import Path
P="src/js/dunya/22_assets.js"
OLD="function dokuSira(){if(!DOKUQ.ac||DOKUQ.pumping)return;DOKUQ.pumping=true;try{while(DOKUQ.L.length&&DOKUQ.n<6)dokuAl(DOKUQ.L.shift());}finally{DOKUQ.pumping=false;}}"
NEW="""function dokuSira(){if(!DOKUQ.ac||DOKUQ.pumping)return;DOKUQ.pumping=true;try{while(DOKUQ.L.length&&DOKUQ.n<6){
  const q=DOKUQ.L.shift(),hazir=GORSEL744.isler.get('resim:'+q.u);
  // Girişte zaten yüklenen aynı görseli yeniden isteme; PBR kuyruğu ve bağımsız sampler/source korunur.
  if(hazir?.st===2&&hazir.v?.naturalWidth>0&&hazir.v?.naturalHeight>0){q.tm(hazir.v);continue;}dokuAl(q);
 }}finally{DOKUQ.pumping=false;}}"""
def main():
 p=argparse.ArgumentParser(description=__doc__);p.add_argument("--root",required=True,type=Path);p.add_argument("--release",required=True);p.add_argument("--out",required=True,type=Path);a=p.parse_args()
 root=a.root.resolve();out=a.out.resolve()
 if out.is_relative_to(root) or out.exists():raise ValueError("fresh output outside repo required")
 def git(*x):return subprocess.check_output(["git","-C",str(root),*x])
 release=git("rev-parse",a.release).decode().strip();raw=git("show",release+":"+P);s=raw.decode()
 if s.count(OLD)!=1:raise ValueError("exact dokuSira source no longer matches")
 candidate=s.replace(OLD,NEW).encode();dest=out/P;dest.parent.mkdir(parents=True);dest.write_bytes(candidate)
 sha=lambda b:hashlib.sha256(b).hexdigest()
 (out/"manifest.json").write_text(json.dumps({"release":release,"path":P,"originalSha":sha(raw),"candidateSha":sha(candidate),"original":OLD,"candidate":NEW},indent=2)+"\n")
if __name__=="__main__":main()
