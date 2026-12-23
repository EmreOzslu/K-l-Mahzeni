import sys,json;sys.path.insert(0,'.')
from ad710_ortak import kos
K="""window.IZ=[];window.KAC=m=>{const s={uniforms:{},vertexShader:'#include <uv_vertex>\\n#include <project_vertex>',fragmentShader:'#include <color_fragment>\\n#include <emissivemap_fragment>\\n#include <output_fragment>'};try{m.onBeforeCompile(s,renderer);}catch(e){return -1}return s.vertexShader.split('varying vec3 vW671').length-1+(s.fragmentShader.split('uniform vec3 uRim628').length-1)*10};{const y=yama671;yama671=function(m,k){const once=m&&!G671.seen.has(m)?KAC(m):0,v=m&&m.version;const r=y.apply(this,arguments);if(once%10>0||once>=20){let t='?';for(const e of Z.enemies)if(e.rig)e.rig.root.traverse(o=>{if(o.material===m)t=e.t+'/'+(e.rig.bestiary635||'-')+'/'+(o.name||o.geometry.type)+'/vis'+(o.layers.mask&1)+'/'+(o.geometry.index?o.geometry.index.count:0)+'/nid'+Z.enemies.indexOf(e)});
 IZ.push(['CIFT',once,KAC(m),t,m.type,m.color.getHexString(),'em'+(m.emissive?m.emissive.getHexString():''),m.version!==v?'yeniden':'atlandi',JSON.stringify(m.__p17||0),new Error().stack.split('\\n').slice(2,7).map(x=>x.trim().split(' ')[1]).join('<')]);}return r;};}
{const p=px17;px17=function(m){const h=PX17.has(m);const c=p.apply(this,arguments);if(!h){c.__p17={y:KAC(m),g:G671.seen.get(m)||0,s:new Error().stack.split('\\n').slice(2,8).map(x=>x.trim().split(' ')[1]).join('<')};}return c;};};1"""
async def f(t):
    await t.ev("ON.add('die',()=>0,9999,'qa');P.lvl=40;P.ifr=1e6;calcStats();1");await t.ev(K)
    for k in (1,2,3,4,5,6,7,8,9,10,11,12):
        await t.kat(k,k*7+1);await t.bekle(500)
        r=json.loads(await t.ev("JSON.stringify(IZ.splice(0))"));tip=await t.ev("[...new Set(Z.enemies.map(e=>e.t))].join()")
        print('kat',k,tip,'cift',len(r),flush=True)
        for x in r: print('   ',x,flush=True)
        # sonradan doganlar
        await t.ev("(()=>{const L=[...new Set(Z.enemies.map(e=>e.t))].slice(0,14);let i=0;for(const q of L)for(let j=0;j<2;j++){const a=i++*.45;const e=spawnEnemy(Z,q,P.x+Math.sin(a)*3,P.z+Math.cos(a)*3,0,{});}return 1})()");await t.bekle(2500)
        r=json.loads(await t.ev("JSON.stringify(IZ.splice(0))"));print('  sonradan cift',len(r),flush=True)
        for x in r: print('   +',x,flush=True)
kos(f,q='?lang=tr',raf=60,cls=sys.argv[1])
