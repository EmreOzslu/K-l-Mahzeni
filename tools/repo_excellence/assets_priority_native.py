#!/usr/bin/env python3
"""Actual emitted r147 ImageLoader and GORSEL744/PBR scheduling, actual repo image bytes; NO renderer."""
import argparse,hashlib,json,re,subprocess,threading,time
from pathlib import Path
from http.server import BaseHTTPRequestHandler,ThreadingHTTPServer
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright
TEX=["monastery_stone_floor_diff","monastery_stone_floor_nor","monastery_stone_floor_rough","cobblestone_floor_04_diff","cobblestone_floor_04_nor","cobblestone_floor_04_rough","medieval_blocks_05_diff","medieval_blocks_05_nor","rough_linen_diff"]
JS=r"""async ({tex})=>{
 const t0=performance.now(),G=GORSEL744,raw='assets/tex/rough_linen_diff.webp',pbrStarts=[];
 const orig=THREE.ImageLoader.prototype.load;THREE.ImageLoader.prototype.load=function(u,...args){pbrStarts.push({u,t:performance.now()-t0,active:DOKUQ.n});return orig.call(this,u,...args)};
 const counts={start:0,end:0,error:0},manager=THREE.DefaultLoadingManager;
 for(const [k,n] of [['itemStart','start'],['itemEnd','end'],['itemError','error']]){const fn=manager[k];manager[k]=function(...a){counts[n]++;return fn.apply(this,a)}}
 const textures=tex.map(x=>{const i=x.lastIndexOf('_');return pbr(x.slice(0,i),x.slice(i+1))}),reuse=pbr('rough_linen','diff')===textures.at(-1);
 const page=G.sayfa('assets/equip547/gear-model-00.png',640,640),beforeDeclare={active:DOKUQ.n,queue:DOKUQ.L.length,atlasReady:page.ok};
 for(let i=0;i<128;i++)G.kare(page,{x:0,y:0,w:64,h:64},'');
 const svg=G.svgKare('assets/ic12/sk1.webp',(u,a)=>'<image'+a+' href="'+u+'" width="24" height="24"/>',24);
 const svgPage=G.sayfalar.find(x=>x.u==='assets/ic12/sk1.webp');
 const A=G.doku(raw),B=G.doku(raw,t=>{t.repeat.set(3,3);t.offset.set(.1,.2)});
 const wait=async(fn,ms=7000)=>{const t=performance.now();while(!fn()){if(performance.now()-t>ms)throw Error('wait timeout');await new Promise(r=>setTimeout(r,10));}};
 await wait(()=>page.ok&&A.image?.naturalWidth>0&&B.image?.naturalWidth>0,2500);
 const preGate={time:performance.now()-t0,active:DOKUQ.n,queue:DOKUQ.L.length,pbrStarts:pbrStarts.length,rawImageShared:A.image===B.image,rawSourceShared:A.source===B.source,
   svgReady:svgPage.ok,atlasReady:page.ok,rawSize:[A.image.naturalWidth,A.image.naturalHeight]};
 const host=document.createElement('div');host.innerHTML='<svg width="24" height="24">'+svg+'</svg>';let svgEvent=null;const img=host.querySelector('image');img.addEventListener('load',()=>svgEvent='load');img.addEventListener('error',()=>svgEvent='error');document.body.append(host);
 try{await wait(()=>svgPage.ok||svgEvent,1000)}catch(e){}
 const afterSvg={ready:svgPage.ok,event:svgEvent,active:DOKUQ.n};
 window.dispatchEvent(new PointerEvent('pointerdown'));
 const atGate={time:performance.now()-t0,active:DOKUQ.n,queue:DOKUQ.L.length};
 await wait(()=>textures.every(t=>t.image?.naturalWidth>0),10000);
 const p=textures.at(-1),after={active:DOKUQ.n,queue:DOKUQ.L.length,pbrStarts,counts,reuse,pbrImageSameAsRaw:p.image===A.image,pbrSourceSameAsRaw:p.source===A.source,
   rawImageShared:A.image===B.image,rawSourceShared:A.source===B.source,uvIndependent:B.repeat.x===3&&A.repeat.x===1,
   sameDimensions:p.image.naturalWidth===A.image.naturalWidth&&p.image.naturalHeight===A.image.naturalHeight,allReady:textures.every(t=>t.image?.complete),managerLoading:manager.isLoading};
 const hex=async b=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',b))).map(x=>x.toString(16).padStart(2,'0')).join('');
 const pixelData=im=>{const c=document.createElement('canvas');c.width=im.naturalWidth;c.height=im.naturalHeight;const ctx=c.getContext('2d');ctx.drawImage(im,0,0);return ctx.getImageData(0,0,c.width,c.height).data};
 const signature=[];for(const t of textures)signature.push({pixels:await hex(pixelData(t.image)),encoding:t.encoding,wrapS:t.wrapS,wrapT:t.wrapT,anisotropy:t.anisotropy,mipmaps:t.generateMipmaps,width:t.image.naturalWidth,height:t.image.naturalHeight});
 return {beforeDeclare,preGate,afterSvg,atGate,after,signature,rawPixels:await hex(pixelData(A.image)),resourceEntries:performance.getEntriesByType('resource').map(r=>({url:r.name,transferSize:r.transferSize,encodedBodySize:r.encodedBodySize,initiatorType:r.initiatorType}))};
}"""
def main():
 p=argparse.ArgumentParser(description=__doc__);p.add_argument("--root",type=Path,required=True);p.add_argument("--release",required=True);p.add_argument("--chrome",type=Path,required=True);p.add_argument("--json",type=Path,required=True);p.add_argument("--candidate",type=Path);a=p.parse_args()
 root=a.root.resolve();out=a.json.resolve()
 if out.is_relative_to(root):raise ValueError("proof output outside repo")
 def git(*x):return subprocess.check_output(["git","-C",str(root),*x])
 release=git("rev-parse",a.release).decode().strip();hashes={}
 def get(path):
  b=git("show",release+":"+path);hashes[path]=hashlib.sha256(b).hexdigest();return b
 index=get("index.html").decode();scripts=re.findall(r"<script(?:\s[^>]*)?>(.*?)</script>",index,re.S)
 core=[s for s in scripts if "self.KM1013=self.KM1013" in s and len(s)<1000000]
 if len(core)!=1:raise ValueError("emitted core missing")
 g=get("src/js/cekirdek/01d_gorsel744.js").decode();s=get("src/js/dunya/22_assets.js").decode()
 ver=re.search(r"const SURUM=(\{\"assets[^}]*\})",index).group(1)
 def emit(text):return re.sub(r"\bcatch\s*(?:\(\s*([A-Za-z_$][\w$]*)\s*\))?\s*\{\s*\}",lambda m:"catch("+ (m.group(1) or "_h") +"){self.KH&&KH("+ (m.group(1) or "_h") +")}",text)
 g=emit(g.replace("const SURUM={}/*GORSEL_SURUM*/","const SURUM="+ver))
 pbr=emit(s[s.index("const PBRT="):s.index("/* ---------- ortam:")])
 if g.strip() not in index or pbr.strip() not in index:raise ValueError("emitted module mismatch")
 candidate_sha=None
 if a.candidate:
  candidate=a.candidate.read_bytes();base=s.encode();c=candidate.decode()
  old=re.search(r"function dokuSira\(\)\{.*?\nfunction dokuYukle",s,re.S).group()
  changed=re.search(r"function dokuSira\(\)\{.*?\nfunction dokuYukle",c,re.S).group()
  if s.replace(old,changed,1)!=c or old==changed:raise ValueError("candidate must change only dokuSira")
  pbr=emit(c[c.index("const PBRT="):c.index("/* ---------- ortam:")]);candidate_sha=hashlib.sha256(candidate).hexdigest()
 files={"/":(b'<html><body><script src="/core.js"></script><script src="/queue.js"></script></body></html>',"text/html"),"/core.js":(core[0].encode(),"application/javascript"),"/queue.js":((g+"\nconst ASSET_BASE='assets/';\n"+pbr).encode(),"application/javascript")}
 paths=["assets/ui/salon698.webp","assets/equip547/gear-model-00.png","assets/ic12/sk1.webp"]+["assets/tex/"+x+".webp" for x in TEX]
 for path in paths:files["/"+path]=(get(path),"image/png" if path.endswith(".png") else "image/webp")
 requests=[];lock=threading.Lock();salon_gate=threading.Event();active=0;peak=0
 class H(BaseHTTPRequestHandler):
  def do_GET(self):
   nonlocal active,peak
   path=urlsplit(self.path).path
   if path not in files:self.send_error(404);return
   body,mime=files[path];entry=None
   if path.startswith("/assets/"):
    with lock:
     entry={"url":self.path,"bytes":len(body),"sha256":hashlib.sha256(body).hexdigest(),"start":time.monotonic()}
     active+=1;peak=max(peak,active);requests.append(entry)
    if path.endswith("salon698.webp"):salon_gate.wait(timeout=3.5)
    else:time.sleep(.05)
   try:
    self.send_response(200);self.send_header("Content-Type",mime);self.send_header("Cache-Control","no-store");self.send_header("Content-Length",str(len(body)));self.end_headers();self.wfile.write(body)
   finally:
    if entry:
     with lock:entry["end"]=time.monotonic();active-=1
  def log_message(self,*args):pass
 server=ThreadingHTTPServer(("127.0.0.1",0),H);threading.Thread(target=server.serve_forever,daemon=True).start()
 try:
  with sync_playwright() as pw:
   b=pw.chromium.launch(executable_path=str(a.chrome),headless=True,args=["--no-sandbox","--disable-gpu"])
   try:
    page=b.new_page();errors=[];page.on("pageerror",lambda e:errors.append(str(e)));page.on("console",lambda m:errors.append(m.text) if m.type=="error" else None)
    page.goto(f"http://127.0.0.1:{server.server_port}/",wait_until="domcontentloaded");r=page.evaluate(JS,{"tex":TEX});r["errors"]=errors
   finally:salon_gate.set();b.close()
 finally:server.shutdown();server.server_close()
 if requests:
  start=min(x["start"] for x in requests)
  for x in requests:x["startMs"]=round((x.pop("start")-start)*1000,2);x["endMs"]=round((x.pop("end")-start)*1000,2)
 out.write_text(json.dumps({"schema":1,"release":release,"source_hashes":hashes,"candidate_sha":candidate_sha,"result":r,"http":requests,"httpPeakAllAssets":peak,"adoptions":0,"scope":"actual native image decode/HTTP loopback no-store, no WebGL renderer/browser physical CDN timing"},indent=2)+"\n")
if __name__=="__main__":main()
