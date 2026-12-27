#!/usr/bin/env python3
"""Real local GL fixture. Compare synchronous read and fence-poll completion."""
import argparse, json, pathlib
from playwright.sync_api import sync_playwright
a=argparse.ArgumentParser();a.add_argument('--chrome',required=True);a.add_argument('--out',type=pathlib.Path,required=True);args=a.parse_args()
CODE=r"""async()=>{
 const out={pairs:[],lifecycle:[]};
 function scene(preserve){
  const c=document.createElement('canvas');c.width=c.height=256;document.body.append(c);const g=c.getContext('webgl2',{preserveDrawingBuffer:preserve,antialias:false});
  const ext=g.getExtension('WEBGL_debug_renderer_info');out.renderer=ext?g.getParameter(ext.UNMASKED_RENDERER_WEBGL):null;
  const shader=(type,src)=>{const s=g.createShader(type);g.shaderSource(s,src);g.compileShader(s);if(!g.getShaderParameter(s,g.COMPILE_STATUS))throw new Error(g.getShaderInfoLog(s));return s;};
  const p=g.createProgram();g.attachShader(p,shader(g.VERTEX_SHADER,'#version 300 es\nvoid main(){vec2 a=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(a*2.-1.,0,1);}'));
  g.attachShader(p,shader(g.FRAGMENT_SHADER,`#version 300 es
 precision highp float;out vec4 color;
 void main(){float f=gl_FragCoord.x*.041+gl_FragCoord.y*.013;
 for(int i=0;i<96;i++){f=sin(f+float(i)*.011)*1.001+cos(f*.91)*.52;}
 color=vec4(.25+.2*f,.5+.15*f,.75-.1*f,1.);}`));g.linkProgram(p);
  if(!g.getProgramParameter(p,g.LINK_STATUS))throw new Error(g.getProgramInfoLog(p));
  g.useProgram(p);g.viewport(0,0,256,256);
  const texture=g.createTexture();g.bindTexture(g.TEXTURE_2D,texture);g.texStorage2D(g.TEXTURE_2D,1,g.RGBA8,256,256);const fb=g.createFramebuffer();g.bindFramebuffer(g.FRAMEBUFFER,fb);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,texture,0);
  if(g.checkFramebufferStatus(g.FRAMEBUFFER)!==g.FRAMEBUFFER_COMPLETE)throw Error('FBO incomplete');g.bindFramebuffer(g.FRAMEBUFFER,null);
  return {c,g,fb,p};
 }
 const task=()=>new Promise(r=>setTimeout(r,0)),frame=()=>new Promise(r=>requestAnimationFrame(r));
 function draw(g,n){g.clearColor(0,0,0,1);g.clear(g.COLOR_BUFFER_BIT);for(let i=0;i<n;i++)g.drawArrays(g.TRIANGLES,0,3);}
 function read(g){const a=new Uint8Array(32*32*4);g.readPixels(112,112,32,32,g.RGBA,g.UNSIGNED_BYTE,a);return a;}
 const hash=a=>{let h=2166136261;for(const v of a)h=Math.imul(h^v,16777619);return (h>>>0).toString(16).padStart(8,'0');};
 async function take(g,fb,n,method){
  g.bindFramebuffer(g.FRAMEBUFFER,fb);await frame();let ticks=0;const ticker=setInterval(()=>ticks++,1);
  let t=performance.now();draw(g,n);const submit=performance.now()-t;let poll=null;
  if(method==='fence')poll=await fenceProbe(g,{timeoutMs:5000});
  const before=performance.now(),a=read(g),end=performance.now();clearInterval(ticker);
  return {method,ms:end-t,submit,readMs:end-before,ticks,poll,hash:hash(a),pixel:[...a.slice(0,4)],nonzero:a.reduce((n,x)=>n+(x!==0),0),error:g.getError(),bytes:[...a]};
 }
 // Same context, exact draws/viewport/states, A/B/A order. A real default
 // framebuffer can be cleared on presentation; FBO is persistent control.
 for(const preserve of [false,true]){
  const s=scene(preserve),g=s.g;
  for(const target of ['default','fbo'])for(const n of [1,6]){
   const fb=target==='fbo'?s.fb:null;
   await take(g,fb,1,'sync'); // warm compiler
   const A=await take(g,fb,n,'sync'),B=await take(g,fb,n,'fence'),C=await take(g,fb,n,'sync');
   const same=(x,y)=>x.bytes.every((v,i)=>v===y.bytes[i]),ab=same(A,B),ac=same(A,C);
   for(const q of [A,B,C])delete q.bytes;
   out.pairs.push({preserve,target,draws:n,abPixels:ab,aaPixels:ac,A,B,C});
  }
  const ext=g.getExtension('WEBGL_lose_context');
  if(ext){const restored=new Promise(resolve=>{const t=setTimeout(()=>resolve(false),5000);s.c.addEventListener('webglcontextrestored',()=>{clearTimeout(t);resolve(!g.isContextLost())},{once:true});s.c.addEventListener('webglcontextlost',e=>{e.preventDefault();setTimeout(()=>ext.restoreContext(),50)},{once:true});});
   g.bindFramebuffer(g.FRAMEBUFFER,null);draw(g,6);let yielded=false;
   // Force a real context loss between polls; if it completes synchronously,
   // explicit negative test falls back to lost-before-fence without pretending.
   const r=await fenceProbe(g,{yieldTask:async()=>{if(!yielded){yielded=true;ext.loseContext();}await task();}});
   if(!yielded)ext.loseContext();
   const neg=await fenceProbe(g);out.lifecycle.push({preserve,mid:r.status,lostBefore:neg.status,restored:await restored});
  }s.c.remove();
 }
 return out;
}"""
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=args.chrome,args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-background-networking','--proxy-server=http://127.0.0.1:9'])
 p=b.new_page(viewport={'width':640,'height':640});p.evaluate(pathlib.Path(__file__).with_suffix('.js').read_text());r=p.evaluate(CODE);b.close()
args.out.write_text(json.dumps(r,indent=2));print(json.dumps({'renderer':r['renderer'],'pairs':len(r['pairs']),'ab_equal':sum(q['abPixels'] for q in r['pairs']),'aa_equal':sum(q['aaPixels'] for q in r['pairs']),'lifecycle':r['lifecycle']}))
