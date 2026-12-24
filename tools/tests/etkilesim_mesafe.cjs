const assert=require('node:assert/strict'), fs=require('node:fs'),vm=require('node:vm');
function nearest(file){const src=fs.readFileSync(file,'utf8'),start=src.indexOf('function nearestInter(){'),end=src.indexOf('\n}',start)+2;
 let calls=0;const env={Z:null,P:null,dist:(a,b,c,d)=>{calls++;return Math.hypot(a-c,b-d);}};
 return {get calls(){return calls;},run(P,L){env.P=P;env.Z={inter:L};return vm.runInNewContext(src.slice(start,end)+';nearestInter()',env);}};
}
const curr=nearest(require('node:path').resolve(__dirname,'../../src/js/oynanis/08_events.js'));
const old=process.argv[2]&&nearest(process.argv[2]);
let seed=47;function r(){seed=Math.imul(seed,1664525)+1013904223|0;return (seed>>>0)/4294967296;}
for(let j=0;j<600;j++){
 const P={x:r()*15,z:r()*15,dead:j%19===0},L=Array.from({length:40},()=>({x:r()*60-30,z:r()*60-30,r:r()*8,hidden:r()<.1,used:r()<.15}));
 L.push({x:P.x+1,z:P.z,r:1},{x:P.x,z:P.z+1,r:1.1},{x:P.x+1,z:P.z,r:1.1});
 const out=curr.run(P,L);
 const expected=P.dead?null:L.reduce((a,b)=>!b.used&&!b.hidden&&Math.hypot(b.x-P.x,b.z-P.z)<Math.min(b.r,a?Math.hypot(a.x-P.x,a.z-P.z):99)?b:a,null);
 assert.equal(out,expected,'case '+j);if(old)assert.equal(out,old.run(P,L));
}
console.log('600 exact nearest-target comparisons; distance calls:',old?.calls,'→',curr.calls);
