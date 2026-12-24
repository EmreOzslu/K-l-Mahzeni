"""Native Chromium Canvas A/B: byte-identical world tiles and visible marks."""
import os, sys, json
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[2]
base=Path(sys.argv[1])
def source(r):
 s=(r/'src/js/arayuz/09b_hud.js').read_text()
 return s[s.index('const mmc='):]
with sync_playwright() as p,p.chromium.launch(executable_path=os.getenv('KM_CHROMIUM'),args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']) as b:
 page=b.new_page()
 r=page.evaluate('''([oldsrc,newsrc])=>{
 function run(src){
  let counts={fills:0,styles:0,saves:0},frames=[];
  const desc=Object.getOwnPropertyDescriptor(CanvasRenderingContext2D.prototype,'fillStyle');
  let adapted=new Function('counts',`
   const canvas=document.createElement('canvas');canvas.width=canvas.height=200;
   const $=()=>canvas,ctx=canvas.getContext('2d'),P={x:50,z:50,face:0},cam={zoom:1},
   Z={kind:'dungeon',act:1,W:128,H:128,grid:new Uint8Array(16384),seen:new Uint8Array(16384).fill(1),inter:[],enemies:[],allies:[]};
   const mmParty=()=>{},mmX=()=>{},dist=(a,b,c,d)=>Math.hypot(a-c,b-d),lordExitBlocked46=()=>false;
   `+src+`
   for(let i=0;i<224;i++){const x=(i*13)%127+.5,z=(i*37)%127+.5;Z.inter.push({x,z,kind:i%3?'shrine':'portal'});Z.allies.push({x,z});}
   for(let n=0;n<8;n++){const x=5+(n*11)%115,z=12+(n*9)%102;Z.inter.push({x,z,hidden:true});}
   Z.inter.push({x:50.5,z:0,kind:'shrine'},{x:24,z:50,kind:'shrine'},{x:75,z:50,kind:'shrine'});
   const snapshots=[];
   for(let n=0;n<18;n++){P.x=50+n*.75;P.z=50+n*.25;P.face=n*.2;cam.zoom=n%2?1:1.2;
    if(n===9)Z.act=2;
    const t=performance.now();drawMap();const dt=performance.now()-t;
    snapshots.push({pixels:Array.from(mmc.getImageData(0,0,200,200).data),dt});
   }
   return snapshots;
  `);
  const proto=CanvasRenderingContext2D.prototype, originalFill=proto.fillRect,originalSave=proto.save;
  proto.fillRect=function(...a){counts.fills++;return originalFill.apply(this,a)};
  proto.save=function(...a){counts.saves++;return originalSave.apply(this,a)};
  Object.defineProperty(proto,'fillStyle',{...desc,set(v){counts.styles++;return desc.set.call(this,v)}});
  try{frames=adapted(counts)}finally{proto.fillRect=originalFill;proto.save=originalSave;Object.defineProperty(proto,'fillStyle',desc)}
  return {counts,frames};
 }
 const a=run(oldsrc),b=run(newsrc);
 let mismatch=0;for(let i=0;i<a.frames.length;i++)for(let j=0;j<a.frames[i].pixels.length;j++)if(a.frames[i].pixels[j]!==b.frames[i].pixels[j])mismatch++;
 return {frames:a.frames.length,channels:a.frames.length*160000,mismatch,oldCounts:a.counts,newCounts:b.counts,oldMs:a.frames.reduce((n,v)=>n+v.dt,0),newMs:b.frames.reduce((n,v)=>n+v.dt,0)};
 }''',[source(base),source(root)])
 assert r['mismatch']==0,r
 assert r['newCounts']['saves']<r['oldCounts']['saves'] and r['newCounts']['styles']<r['oldCounts']['styles'],r
 invalid=page.evaluate('''src=>{
 const run=new Function(`const canvas=document.createElement('canvas');canvas.width=canvas.height=200;const $=()=>canvas,cam={zoom:1},P={x:1,z:50,face:0},Z={W:80,H:80,act:1,grid:new Uint8Array(6400),seen:new Uint8Array(6400).fill(1),inter:[],enemies:[]},dist=Math.hypot,mmParty=()=>{},mmX=()=>{};`+src+`drawMap();const a=Array.from(mmc.getImageData(0,0,200,200).data);Z.inter.push({x:-1,z:50,kind:'portal'});drawMap();const b=mmc.getImageData(0,0,200,200).data;return a.reduce((n,x,i)=>n+(x!==b[i]),0);`);return run()
 }''',source(root))
 assert invalid==0,invalid
 print(json.dumps({**r,'invalidMarkerPixelChanges':invalid}))
