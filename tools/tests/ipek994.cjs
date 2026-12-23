// Idle and pressure transitions with a deterministic clock. The WebGL smoke is in ipek994.py.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const source=fs.readFileSync('src/js/x/994_ipek.js','utf8');
function run(mobile,disabled){
 let now=0,random=0;
 const classes=new Set(),settings=new Set(),particles=[];
 const classesAPI={contains:s=>classes.has(s),add:s=>classes.add(s),toggle:(s,v)=>v?classes.add(s):classes.delete(s)};
 const body={classList:classesAPI};
 const ctx={document:{body,addEventListener(){}},addEventListener(){},location:{search:disabled?'?c994=0':''},
  MOBILE:mobile,MODE:'play',P:{hp:100,mp:30},ST:{maxHp:100,maxMp:30},Z:{kind:'dungeon',enemies:[],tele:[],hazards:[]},
  performance:{now:()=>now},KONFOR932:{has:k=>settings.has(k)},SET:{},PANEL:null,BOON_OPEN:false,XTICK:[],T:0,
  PA:{n:1200,alive:0,emit(...v){particles.push(v)}},teleHits:()=>false,
  sparks(x,y,z,col,n){for(let i=0;i<n;i++){random++;ctx.PA.emit(x,y,z,0,1,0,1,1,col,0,0,0,1,true)}},
  smoke(...v){return v},SPELL282:{trail(p){p.fire282={scale:{x:1,y:1},material:{uniforms:{gain:{value:1}}}}}}};
 vm.runInNewContext(source+';this.q=IPEK994',ctx);
 const tick=ms=>{now+=ms;ctx.T+=ms/1000;for(const f of ctx.XTICK)f(ms/1000)};
 const st=ctx.q.state;
 tick(1);tick(4300);
 if(disabled){assert(!st.rest);assert.equal(ctx.XTICK.length,0);return}
 assert(st.rest&&st.full);
 ctx.P.mp=20;tick(1);assert(!st.rest);tick(3500);assert(st.rest&&!st.full);
 ctx.P.hp=50;tick(1);tick(5000);assert(!st.rest);
 ctx.P.hp=100;tick(3000);assert(st.rest);
 ctx.Z.hazards.push({own:'e',x:1,z:1,r:2});ctx.P.x=ctx.P.z=0;
 tick(120);assert(st.danger&&!st.rest);ctx.Z.hazards.length=0;
 const tele=Object.freeze({own:'e',x:2,z:0,r:2,t:.4,delay:1});
 ctx.Z.tele.push(tele);tick(150);
 assert(st.danger&&ctx.q.edge.value===1);
 ctx.sparks(0,1,0,0,100);
 assert.equal(random,100);assert.equal(particles.length,mobile?35:43);assert.equal(st.trimmed,100-particles.length);
 ctx.PA.emit(1,2,3);assert.deepEqual(particles.at(-1),[1,2,3]);
 assert.equal(ctx.smoke(1,1,1,5,0,1,1,1)[7],.37);
 const own={own:'p'},foe={own:'e'};
 ctx.SPELL282.trail(own);ctx.SPELL282.trail(foe);
 assert(own.fire282.scale.x<1&&foe.fire282.scale.x===1);
 settings.add('richFx');tick(125);particles.length=0;ctx.sparks(0,1,0,0,100);
 assert.equal(particles.length,100);assert.equal(ctx.q.edge.value,0);
 settings.clear();ctx.Z.tele.length=0;ctx.Z.enemies=Array.from({length:7},()=>({aggro:true,x:1,z:2}));
 tick(150);assert(st.pressure>.7&&!st.rest);
 ctx.Z.enemies.length=0;tick(4100);assert(st.rest);
 settings.add('fixedHud');tick(200);assert(!st.rest);
 ctx.PANEL='inv';tick(1);assert(!st.rest&&!st.danger&&!ctx.q.edge.value);
}
for(const mobile of [true,false])for(const disabled of [true,false])run(mobile,disabled);
console.log('PASS 994 · danger, resources, opt-outs, particles, spell priority, RNG and panel transitions');
