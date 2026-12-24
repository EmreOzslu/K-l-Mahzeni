#!/usr/bin/env python3
"""Reuse the native world test, add same-page old/new exact readback.
All hooks are fixture-only; no account or remote data access."""
import os,subprocess
from pathlib import Path
root=Path(__file__).resolve().parents[2]
base=os.environ.get('P45_BASE')
files=['956_gizemli_isaret.js','957_yasayan_kalintilar.js']
old='\n'.join((Path(base)/'src/js/x'/f).read_text() if base else subprocess.check_output(['git','show','a5c50aeddca8cf3f1e1c171bc726585519ccce93:src/js/x/'+f],cwd=root,text=True) for f in files)
old=old.replace('if(!off){XTICK','if(false){XTICK')
source=(root/'tools/tests/world956_957_web.py').read_text()
clue='''   ev("""window.p45Layer=(native,legacy)=>{scene.updateMatrixWorld(true);const layer=new THREE.Scene();layer.background=new THREE.Color(0x181818);
    const copies=native.map(o=>{const c=o.clone(false);c.visible=true;c.matrixAutoUpdate=false;c.matrix.copy(o.matrixWorld);layer.add(c);return c});
    const gs=copies.map(c=>c.geometry),maps=copies.map(c=>c.material.map),materials=copies.map(c=>{c.material=c.material.clone();return c.material});
    const capture=()=>{renderer.setRenderTarget(null);const gl=renderer.getContext();gl.getError();renderer.render(layer,camera);gl.finish();const c=document.createElement('canvas');c.width=renderer.domElement.width;c.height=renderer.domElement.height;c.getContext('2d').drawImage(renderer.domElement,0,0);return {png:c.toDataURL(),calls:renderer.info.render.calls,tri:renderer.info.render.triangles,gl:gl.getError()}};
    for(const c of copies)c.visible=false;const blank=capture();for(const c of copies)c.visible=true;
    const use=old=>{for(let i=0;i<copies.length;i++){const c=copies[i];if(c.isMesh)c.geometry=old?legacy[i].geometry:gs[i];if(c.isSprite)c.material.map=old?legacy[i].material.map:maps[i]}};
    use(true);capture();const a=capture();use(false);const b=capture();use(true);const a2=capture();for(const m of materials)m.dispose();
    return {pixels:a.png===b.png&&a.png===a2.png,aa:a.png===a2.png,nonempty:blank.png!==b.png,draw:a.calls===b.calls&&a.tri===b.tri,gl:[a.gl,b.gl]};};1""")
   ev("window.p45Old=(()=>{"+LEGACY+";return {a:ISARET956,b:KALINTI957}})();1")
   paired=ev("""(()=>{const a=ISARET956,b=p45Old.a,before=state956(),rng=sample956(()=>b.tick(.2));const snap=s=>JSON.stringify([s.shown,s.ground,s.mesh.geometry.drawRange,Array.from(s.mesh.geometry.attributes.position.array),s.mesh.position.toArray()]);
    let out={same:snap(a.S)===snap(b.S),state:before===state956(),rng:rng.n};
    b.S.mesh.visible=false;const pair=p45Layer([a.S.mesh],[b.S.mesh]);
    Object.assign(out,pair);b.clear();return out;})()""")
   print(tag,'P45-07 actual clue parity',paired,flush=True);assert paired['same'] and paired['state'] and paired['rng']==0 and paired['pixels'] and paired['nonempty'] and paired['draw'] and paired['gl']==[0,0],paired
'''
relic='''   paired=ev("""(()=>{const a=KALINTI957,b=p45Old.b,before=state956(),rng=sample956(()=>{b.tick(.15);b.tick(.15);b.tick(.15)});const snap=s=>JSON.stringify([s.key,s.a,s.variant,s.near,s.mark.visible,s.card.visible,s.mark.position.toArray(),s.card.position.toArray(),s.canvas.toDataURL()]);
    const out={same:snap(a.S)===snap(b.S),state:before===state956(),rng:rng.n};
    b.S.mark.visible=b.S.card.visible=false;Object.assign(out,p45Layer([a.S.mark,a.S.card],[b.S.mark,b.S.card]));
    const h=Math.hypot,n=[0,0],times=[[],[]],ret=[[],[]],apis=[b,a],it=a.S.it;for(let j=0;j<7;j++)for(const k of j%2?[1,0]:[0,1]){
     const f=apis[k];let count=0,value;Math.hypot=(...v)=>{count++;return h(...v)};try{value=[f.anchor(Z,P,it,losClear,blocked),f.calm(Z,P)]}finally{Math.hypot=h}n[k]+=count;ret[k].push(JSON.stringify(value));
     const t=performance.now();for(let i=0;i<80;i++){f.anchor(Z,P,it,losClear,blocked);f.calm(Z,P)}times[k].push(performance.now()-t);
    }out.work=[n,times];out.workParity=JSON.stringify(ret[0])===JSON.stringify(ret[1]);b.leave();return out;})()""")
   print(tag,'P45-07 actual relic parity',paired,flush=True);assert paired['same'] and paired['state'] and paired['rng']==0 and paired['pixels'] and paired['nonempty'] and paired['draw'] and paired['gl']==[0,0] and paired['workParity'] and paired['work'][0][0]>=paired['work'][0][1],paired
'''
a="   ev('ISARET956.S.mesh.visible=false;1');cap(None,'[]');ev('ISARET956.S.mesh.visible=true;1');cap(None,'[ISARET956.S.mesh]')\n"
b="   ev('KALINTI957.S.mark.visible=KALINTI957.S.card.visible=false;1');cap(None,'[]');ev('KALINTI957.S.mark.visible=KALINTI957.S.card.visible=true;1');cap(None,'[KALINTI957.S.mark,KALINTI957.S.card]')\n"
assert source.count(a)==source.count(b)==1
source=source.replace(a,a+clue).replace(b,b+relic)
exec(compile(source,str(root/'tools/tests/world956_957_web.py'),'exec'),{'__file__':str(root/'tools/tests/world956_957_web.py'),'__name__':'__main__','LEGACY':old})
