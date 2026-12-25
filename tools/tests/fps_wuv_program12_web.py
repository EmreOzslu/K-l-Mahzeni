#!/usr/bin/env python3
"""Real local town material shader key A/B, native WebGL pixel equality.
KM_CHROME=/path/chrome python3 tools/tests/fps_wuv_program12_web.py [--mobile].
Synthetic local startup, no live network or saves.
"""
import sys,os,json,inspect
from pathlib import Path
import p45_reconcile_paired96_web as p
code=inspect.getsource(p.run)
if '--mobile' in sys.argv:
    code=code.replace("viewport={'width':640,'height':360},device_scale_factor=1,service_workers='block'","viewport={'width':851,'height':393},device_scale_factor=1,service_workers='block',has_touch=True,is_mobile=True,user_agent='Mozilla/5.0 (Linux; Android 14; SM-S721B) AppleWebKit/537.36 Chrome/124.0 Mobile Safari/537.36'")
    p.SETUP=p.SETUP.replace("newPlayer('sovalye'","newPlayer('cadi'")
code=code[:code.index('        ev(FLOOR)')]+'''
        ev("window.qaWuvM=FC148.map((f,i)=>({m:fmat148(i),sc:f[1],ao:0}));1")
        page.wait_for_function("()=>__ev(`qaWuvM.every(({m})=>m.map?.image&&(m.map.image.complete===undefined||m.map.image.complete))`)",timeout=90000)
        result=ev("""(()=>{const L=qaWuvM.slice();const map=L[0].m.map,normal=L.find(x=>x.m.normalMap)?.m.normalMap||map;for(const [sc,ao] of [[.2,0],[.5,.001],[.3,1],[.45,0]]){const m=new THREE.MeshPhongMaterial({map,normalMap:normal,color:0xc0bbaa});wuv12(m,sc,map,[.85,.92,.78],ao);L.push({m,sc,ao});}
        const initial=L.map(x=>x.ao);const orig=L.map(x=>x.m.customProgramCacheKey),shared=L.filter(x=>x.m.customProgramCacheKey().includes('wuv18_shared')).length;if(shared<8)throw Error('not enough stock WUV '+shared);
        const sceneQ=new THREE.Scene(),cameraQ=new THREE.OrthographicCamera(-3.2,3.2,2.6,-2.6,.1,40);cameraQ.position.set(0,8,0);cameraQ.up.set(0,0,-1);cameraQ.lookAt(0,0,0);sceneQ.background=new THREE.Color(0x171411);sceneQ.add(new THREE.AmbientLight(0xffffff,.8));const l=new THREE.DirectionalLight(0xffe1bd,1.05);l.position.set(3,7,2);sceneQ.add(l);
        const geo=new THREE.PlaneGeometry(1.1,1.1);for(let i=0;i<L.length;i++){const x=new THREE.Mesh(geo,L[i].m);x.rotation.x=-Math.PI/2;x.position.set((i%5-2)*1.25,0,(Math.floor(i/5)-1.5)*1.24);sceneQ.add(x);}
        const q0=TX12.qb,uv0=TX12.q.value,out=[];const dims=[320,256];
        function run(old,q){TX12.qb=q;TX12.q.value=q;for(let i=0;i<L.length;i++){const x=L[i];x.m.customProgramCacheKey=old?function(){return orig[i].call(this).replace('wuv18_shared','wuv18_'+x.sc+(x.ao>0?'w':'f'));}:orig[i];x.m.needsUpdate=true;}
        const R=new THREE.WebGLRenderer({antialias:false,preserveDrawingBuffer:true});R.setSize(...dims,false);R.outputEncoding=renderer.outputEncoding;R.toneMapping=renderer.toneMapping;R.toneMappingExposure=renderer.toneMappingExposure;
        const gl=R.getContext();let link=0,logms=0;const lk=gl.linkProgram,lo=gl.getProgramInfoLog;gl.linkProgram=function(){link++;return lk.apply(this,arguments)};gl.getProgramInfoLog=function(){const t=performance.now();try{return lo.apply(this,arguments)}finally{logms+=performance.now()-t}};
        const t=performance.now();R.render(sceneQ,cameraQ);gl.finish();const elapsed=performance.now()-t,buf=new Uint8Array(dims[0]*dims[1]*4);gl.readPixels(0,0,...dims,gl.RGBA,gl.UNSIGNED_BYTE,buf);const errors=[];for(let j=0,e;(e=gl.getError())!==0&&j<10;j++)errors.push(e);
        const sources=new Set(R.info.programs.map(p=>gl.getAttachedShaders(p.program).map(s=>gl.getShaderSource(s)).join('\\0')));let varied=new Set();for(let i=0;i<buf.length;i+=4)varied.add(buf[i]+','+buf[i+1]+','+buf[i+2]);const info={programs:R.info.programs.length,links:link,logms,elapsed,draw:R.info.render.calls,tri:R.info.render.triangles,varied:varied.size,errors};
        const transition=[];for(const flip of [true,false]){for(let i=qaWuvM.length;i<L.length;i++){const x=L[i];x.ao=flip?(initial[i]>0?0:1):initial[i];wuv12(x.m,x.sc,map,[.85,.92,.78],x.ao);x.m.needsUpdate=true;}R.render(sceneQ,cameraQ);gl.finish();const v=new Uint8Array(buf.length);gl.readPixels(0,0,...dims,gl.RGBA,gl.UNSIGNED_BYTE,v);transition.push(v);for(let n=0,e;(e=gl.getError())!==0&&n<10;n++)errors.push(e);}
        R.dispose();R.forceContextLoss();return{buf,info,sources,transition}}
        try{for(const q of [.5,1]){let a,b;if(q<.75){a=run(true,q);b=run(false,q);}else{b=run(false,q);a=run(true,q);}const eq=a.buf.every((v,i)=>v===b.buf[i]),sameSources=a.sources.size===b.sources.size&&[...a.sources].every(s=>b.sources.has(s));const transition=a.transition.every((v,i)=>v.every((x,j)=>x===b.transition[i][j]));out.push({q,a:a.info,b:b.info,eq,sameSources,transition,bytes:a.buf.length,sources:a.sources.size});}}
        finally{TX12.qb=q0;TX12.q.value=uv0;for(let i=0;i<L.length;i++){L[i].m.customProgramCacheKey=orig[i];L[i].m.needsUpdate=true;}for(const x of L.slice(qaWuvM.length))x.m.dispose();geo.dispose();}
        return{materials:L.length,shared,out}})()""")
        assert result['shared']>=8 and all(x['eq'] and x['sameSources'] and x['transition'] and x['a']['links']>x['b']['links'] and x['a']['draw']==x['b']['draw'] and x['a']['tri']==x['b']['tri'] and x['a']['varied']>64 and not x['a']['errors'] and not x['b']['errors'] for x in result['out']) and not errors,(result,errors)
        print(json.dumps(result),flush=True);ctx.close()
'''
exec(code,p.__dict__)
with p.sync_playwright() as pw,pw.chromium.launch(executable_path=os.environ.get('KM_CHROME') or os.environ.get('KM_CHROMIUM'),args=['--no-sandbox','--no-zygote','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']) as b:
    p.run(b,Path(__file__).resolve().parents[2])
