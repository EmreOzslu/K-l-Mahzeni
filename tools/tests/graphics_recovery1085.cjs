/* The actual recovery controller: keep the pause/overlay on direct warmup
   and failed normal frames; allow redraw only after the normal frame proves
   visible. No DOM/WebGL dependencies for this deterministic lifecycle check. */
const A=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const src=fs.readFileSync(path.join(__dirname,'../../src/js/cekirdek/69_fps.js'),'utf8');
class Node {
 constructor(){this.hidden=false;this.removed=false;this.classList={contains:()=>false};}
 setAttribute(){} append(){} contains(){return false;} remove(){this.removed=true;} focus(){}
}
const events={},callbacks=[],sizes=[],draws=[];
const gl={drawingBufferWidth:160,drawingBufferHeight:100,RGBA:6408,UNSIGNED_BYTE:5121,isContextLost:()=>false,
 readPixels(x,y,w,h,f,t,p){for(let i=0;i<p.length;i+=4){if(good){p[i]=9+(i%20);p[i+1]=7;p[i+2]=3;}p[i+3]=255;}}};
let good=true,drawMode='all',ticks=0,pad=0,clock=100,uid=0,net=false;
const document={hidden:false,body:new Node(),createElement:()=>new Node(),addEventListener(){}};
document.body.appendChild=n=>callbacks.push(n);
const renderer={domElement:{addEventListener(k,f){events[k]=f;}},autoClear:true,getContext:()=>gl,getRenderTarget:()=>null,
 setRenderTarget(){},getSize(v){return Object.assign(v,{x:160,y:100});},setViewport(...a){sizes.push(a);},setScissorTest(){},
 setPixelRatio(){},setSize(){},getPixelRatio:()=>1};
const c=vm.createContext({P:{rig:{},dead:false},Z:{kind:'dungeon'},HAZIR297:{is:()=>false},MODE:'play',
 renderer,document,Node,performance:{now:()=>clock},requestAnimationFrame:()=>++uid,cancelAnimationFrame(){},setTimeout:()=>++uid,
 clearTimeout(){},setInterval(){},addEventListener(){},THREE:{Vector2:class{}},KL138:{busy:false},composer:{name:'original'},
 wake10:{native:false},NET:{on:net},SET:{lang:'tr'},window:{},resetTransient9(){},loop:()=>ticks++,
 render(){const direct=c.composer===null&&c.KL138.busy;draws.push(direct?'direct':'normal');good=drawMode==='all'||drawMode==='direct'&&direct;},
 resize(){},updatePad:()=>pad++,drsTick(){},innerWidth:160,innerHeight:100,last:0,devicePixelRatio:1,renderSafe03:false,HIGH:false,MID:true,TV10:false,autoMobile03:false,console});
vm.runInContext(src,c);
const e=s=>vm.runInContext(s,c),loss=()=>events.webglcontextlost({preventDefault(){}}),restore=()=>events.webglcontextrestored(),frame=()=>{clock+=17;e('loop('+clock+')');};
loss();A.equal(e('GFX69.lost'),true);frame();A.equal(draws.length,0);restore();A.equal(e('!!GFX69.node&&!!GFX69.recover'),true);
document.hidden=true;frame();A.equal(draws.length,0);A.equal(e('GFX69.recover.tries'),0);document.hidden=false;
drawMode='direct';frame();A.equal(e('GFX69.recover.phase'),1);A.equal(e('!!GFX69.node'),true);frame();A.equal(e('GFX69.recover.phase'),0);A.equal(e('!!GFX69.node'),true);
drawMode='all';frame();frame();A.deepEqual(draws,['direct','normal','direct','normal']);A.equal(e('GFX69.recover'),null);A.equal(e('GFX69.node'),null);A.equal(e('GFX69.recovered'),1);A.equal(e('composer.name'),'original');A.equal(ticks,0);
loss();restore();const n=e('GFX69.node');loss();A.equal(e('GFX69.node'),n);restore();drawMode='black';for(let i=0;i<10;i++)frame();A.equal(e('GFX69.recover.tries'),8);A.equal(e('GFX69.retry.hidden'),false);const count=draws.length;frame();A.equal(draws.length,count);
e("MODE='title'");loss();restore();A.equal(e('GFX69.node'),null);A.equal(e('GFX69.recover'),null);A.equal(e('GFX69.lost'),false);A.equal(callbacks.length,2);
console.log('PASS: direct/failed normal/direct/normal, overlay retained, no simulation advance, hidden, repeated loss, 8-attempt cap and menu path.');
