const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const src=fs.readFileSync(require('node:path').join(__dirname,'perf_compare60.py'),'utf8').match(/BOOT = r"""\n([\s\S]*?)\n"""/)[1];
let time=0,frames=0,submits=0;const stats={render:{calls:0,triangles:0},autoReset:true,reset(){this.render.calls=this.render.triangles=0;}};
const engine={render(){submits++;stats.render.calls++;stats.render.triangles+=7;},info:stats,getPixelRatio:()=>1,shadowMap:{enabled:false}};
const original=engine.render;
const Z={kind:'dungeon',floor:1,grid:[0,1,0],W:3,H:1,enemies:[],seed:55};
const c={window:{},SET:{},Z,P:{x:4,z:5},MODE:'play',performance:{now:()=>time},document:{hidden:false},newPlayer:()=>({}),startGame(){},KM2D:{permit:()=>true},enterFloor(){},FGOV:{},ENEMY:{a:{}},spawnEnemy(z,t,x,q,rar){z.enemies.push({t,x,z:q,rar});return true;},seeded(_,f){f();},renderer:engine,composer:null,render(){engine.render();engine.render();},updateEnemies(){},setTimeout,clearTimeout,
 requestAnimationFrame(fn){setImmediate(()=>{time+=1000/120;frames++;if(frames%2===0)c.render();fn(time);});}
};
vm.createContext(c);vm.runInContext(src,c);
c.window.__ashCompare60({classId:'cadi',floor:1,seed:55,duration:2000}).then(out=>{
 assert.ok(out.raw.length>=239&&out.raw.length<=242);
 assert.ok(out.submitted.length>=119&&out.submitted.length<=121);
 assert.equal(out.drawCalls.length,out.submitted.length+1);assert.ok(out.drawCalls.every(n=>n===2));
 assert.ok(out.submitted.every(n=>Math.abs(n-1000/60)<1e-8));
 assert.ok(out.raw.every(n=>Math.abs(n-1000/120)<1e-8));assert.equal(engine.render,original);assert.equal(stats.autoReset,true);assert.equal(out.spawned,60);
 console.log('120Hz callback/60Hz submission distinction',out.raw.length,out.submitted.length,'underlying passes',submits);
}).catch(e=>{console.error(e);process.exitCode=1});
