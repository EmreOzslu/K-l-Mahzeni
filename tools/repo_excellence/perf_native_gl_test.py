#!/usr/bin/env python3
"""Real local WebGL fixture: negative compile/link and pixel/error fidelity."""
import argparse,json,pathlib
from playwright.sync_api import sync_playwright
p=argparse.ArgumentParser();p.add_argument('--chrome',required=True);a=p.parse_args()
fixture="""async()=>{const c=document.createElement('canvas'),g=c.getContext('webgl2');if(!g)return {unsupported:true};
const shader=(k,s)=>{const o=g.createShader(k);g.shaderSource(o,s);g.compileShader(o);return [o,g.getShaderParameter(o,g.COMPILE_STATUS),g.getShaderInfoLog(o)]};
const good=shader(g.VERTEX_SHADER,'#version 300 es\\nvoid main(){gl_Position=vec4(0,0,0,1);}'),bad=shader(g.FRAGMENT_SHADER,'#version 300 es\\nnot_valid_shader!');
const f=shader(g.FRAGMENT_SHADER,'#version 300 es\\nprecision mediump float;out vec4 col;void main(){col=vec4(1);}');
const prog=g.createProgram();g.attachShader(prog,good[0]);g.attachShader(prog,bad[0]);g.linkProgram(prog);const fail=g.getProgramParameter(prog,g.LINK_STATUS),log=g.getProgramInfoLog(prog);
g.clearColor(.25,.5,.75,1);g.clear(g.COLOR_BUFFER_BIT);const px=new Uint8Array(4);g.readPixels(0,0,1,1,g.RGBA,g.UNSIGNED_BYTE,px);
const before=g.getError();g.enable(999999);const invalid=g.getError();const after=g.getError();
const ext=g.getExtension('WEBGL_lose_context');let restored=false;
if(ext){restored=await new Promise(resolve=>{const timer=setTimeout(()=>resolve(false),5000);c.addEventListener('webglcontextrestored',()=>{clearTimeout(timer);resolve(!g.isContextLost())},{once:true});c.addEventListener('webglcontextlost',e=>{e.preventDefault();setTimeout(()=>ext.restoreContext(),50)},{once:true});ext.loseContext()});}
return {good:good[1],bad:bad[1],badLog:!!bad[2],frag:f[1],link:fail,linkLog:!!log,pixel:[...px],before,invalid,after,ext:!!ext,restored};}"""
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=a.chrome,args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-background-networking'])
 results=[]
 for wrapped in [False,True]:
  page=b.new_page()
  if wrapped:page.evaluate(pathlib.Path(__file__).with_name('perf_native_gl.js').read_text())
  q=page.evaluate(fixture);page.wait_for_timeout(100)
  if wrapped:diag=page.evaluate('()=>window.__nativeGL')
  results.append(q);page.close()
 b.close()
assert results[0]==results[1] and not results[0].get('unsupported')
r=results[1];assert r['good'] and r['frag'] and not r['bad'] and r['badLog'] and not r['link'] and r['linkLog']
assert r['pixel']==[64,128,191,255] and r['before']==r['after']==0 and r['invalid']==1280
d=diag['rows']['navigation'];assert d['compileShader']['n']==3 and d['linkProgram']['n']==1 and d['readPixels']['n']==1 and d['getError']['n']==3
assert len(diag['contexts'])==1 and [x['code'] for x in diag['errors']]==[1280] and len(diag['shaderFailures'])==2
if r['ext']:assert r['restored'] and d['loseContext']['n']==d['restoreContext']['n']==1 and {x['name'] for x in diag['lifecycle']} >= {'webglcontextlost','webglcontextrestored'}
print(json.dumps({'result':'PASS','pixel':r['pixel'],'negative_shader':r['badLog'],'negative_link':r['linkLog'],'context_loss':r['ext'],'context_restore':r['restored'],'exact_counts':{k:d[k]['n'] for k in ['compileShader','linkProgram','readPixels','getError']},'observed_GL_error':r['invalid']}))
