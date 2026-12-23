/* PBR six-slot FIFO, including attempts waking after a network error. */
const assert=require('node:assert/strict'),vm=require('node:vm'),{readFileSync}=require('node:fs'),{join}=require('node:path'),{test}=require('node:test');
const base=process.env.KM_ASSET_BASELINE, root=base||join(__dirname,'../..');
function setup(){
 const events={},timers=[],starts=[],pending=[];let peak=0,active=0,sync=false,clock=0;
 const c={console:{warn(){}},performance:{now:()=>clock},setTimeout:(fn,ms)=>{timers.push({fn,ms});return timers.length;},clearTimeout:i=>{if(timers[i-1])timers[i-1].fn=null;},addEventListener:(k,f)=>events[k]=f,Image:class{},MODE:'title',ASSET_BASE:'assets/',PBRT:{},
 THREE:{RepeatWrapping:1000,sRGBEncoding:3001,Texture:class{constructor(){this.generateMipmaps=true;this.encoding=3000;}},ImageLoader:class{load(u,tm,_p,no){starts.push(u);active++;peak=Math.max(active,peak);const finish=(error=false)=>{active--;error?no(new Error('offline')):tm({u,naturalWidth:512,naturalHeight:512});};if(sync)finish();else pending.push(finish);}}}};
 vm.createContext(c);const source=readFileSync(join(root,'src/js/dunya/22_assets.js'),'utf8');
 vm.runInContext(readFileSync(join(root,'src/js/cekirdek/01d_gorsel744.js'),'utf8')+'\n'+source.slice(source.indexOf('const DOKUQ='),source.indexOf('\n',source.indexOf('function pbr(')))+'\nthis.Q=DOKUQ;this.G=GORSEL744;this.pbr=pbr;',c);
 return {c,events,timers,starts,pending,peak:()=>peak,active:()=>active,sync:()=>sync=true};
}
test('PBR cap holds before and after game entry; FIFO and original image/mip/color assignments survive errors',()=>{
 const o=setup(),{c}=o, textures=[];
 for(let i=0;i<4;i++)textures.push(c.pbr('t'+i,i%2?'norm':'diff'));
 o.events.pointerdown();
 for(let i=4;i<20;i++)textures.push(c.pbr('t'+i,i%2?'norm':'diff'));
 c.MODE='play';
 for(let i=20;i<40;i++)textures.push(c.pbr('t'+i,i%2?'norm':'diff'));
 assert.equal(c.pbr('t0','diff'),textures[0]);
 o.pending.shift()(true); // retry waits its turn and then succeeds
 o.events.online();
 while(o.pending.length)o.pending.shift()();
 const urls=textures.map((_,i)=>'assets/tex/t'+i+'_'+(i%2?'norm':'diff')+'.webp');
 assert.deepEqual(o.starts.slice(0,40),urls);
 assert.equal(o.starts[40],urls[0]);
 assert.equal(o.active(),0);assert.equal(c.Q.n,0);assert.equal(c.Q.L.length,0);
 textures.forEach((t,i)=>{assert.equal(t.image.u,urls[i]);assert.equal(t.encoding,i%2?3000:3001);assert.equal(t.wrapS,1000);assert.equal(t.wrapT,1000);assert.equal(t.anisotropy,4);assert.equal(t.generateMipmaps,true);assert.equal(t.needsUpdate,true);});
 console.log('PBR 40 originals + 1 online retry, maximum concurrent attempts:',o.peak());
 if(!base)assert.equal(o.peak(),6);
});
test('synchronous cached completion drains FIFO without recursive stack or stuck counters',()=>{
 const o=setup(),{c}=o;for(let i=0;i<5000;i++)c.pbr('s'+i,'diff');
 o.sync();o.events.pointerdown();
 assert.equal(o.active(),0);assert.equal(c.Q.n,0);assert.equal(c.Q.L.length,0);
 if(!base)assert.equal(o.starts.length,5000);
});
