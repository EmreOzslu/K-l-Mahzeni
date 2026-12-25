const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const dir=__dirname;
function exercise(version,{auto=true,fps,target=60,dpr=3,order=[0,1],stop='',make=undefined}) {
 const root=path.resolve(dir,'../..');
 const file69=fs.readFileSync(path.join(root,'src/js/cekirdek/69_fps.js'),'utf8');
 const file474=fs.readFileSync(path.join(root,'src/js/x/474_android_netlik.js'),'utf8');
 const s=version==='before'?file69.replaceAll('queueQuality69();','fgApply();'):file69;
 const u=version==='before'?file474.replaceAll('queueQuality69();','fgApply();'):file474;
 const fg=s.slice(s.indexOf('const GFX69='),s.indexOf('/* 1) 90/'));
 const apply=s.slice(s.indexOf('const FG_PR='),s.indexOf("addEventListener('resize'"));
 let at=30000,raf=[],timers=[],resizes=[],dprCurrent=0,rawSize=null;
 const mock={
   SET:{q:'auto'},window:{},innerWidth:851,innerHeight:393,devicePixelRatio:dpr,composer:null,autoMobile03:true,renderSafe03:false,
   MODE:'play',document:{hidden:false},wake10:{native:false},HIGH:false,MID:true,LOW:false,TV10:false,
   renderer:{
      setPixelRatio(v){dprCurrent=v},
      setSize(w,h){const a=[Math.floor(w*dprCurrent),Math.floor(h*dprCurrent)];
        if(String(a)!==String(rawSize)){rawSize=a;resizes.push([at,...a])}},
   },
   autoAndroid132:()=>auto,mode132:()=>auto?'oto':'ultra',on138:()=>true,netOn31:()=>true,HZ64:{low:0},
   performance:{now:()=>at},setInterval(f){timers.push(f)},
   requestAnimationFrame(f){raf.push(f);return raf.length;},
 };
 const c=vm.createContext(mock);
 vm.runInContext(fg+apply+"\n"+u+"\nfgApply();",c);
 if(make)vm.runInContext(make,c);
 const sim=[];
 for (let index=0;index<fps.length;index++){
   at+=400; vm.runInContext(`FGOV.ema=${1000/fps[index]};FGOV.hz=${target}`,c);
   const prior=resizes.length;
   for(const i of order)timers[i]?.();
   if(stop&&index===fps.length-1)vm.runInContext(stop,c);
   const current=raf.splice(0);for(const f of current)f(at+1);
   sim.push({newBuf:resizes.slice(prior),d:[...rawSize],state:JSON.parse(vm.runInContext('JSON.stringify([FGOV.lv,FGOV.lockUp,FGOV.good,FGOV.need,AND474.step,AND474.hold,AND474.good,AND474.wait])',c))});
 }
 return {sim,rawSize};
}
for(const order of [[0,1],[1,0]])for(const dpr of [1,2,3])for(const target of [60,90,120]){
 const fps=[54,54,54,54,50,50,59,61,61,...Array(180).fill(target===60?61:target+1),54,54,60,60];
 const a=exercise('before',{fps,order,dpr,target}),b=exercise('after',{fps,order,dpr,target});
 assert.deepEqual(a.sim.map(x=>[x.d,x.state]),b.sim.map(x=>[x.d,x.state]));
 assert(b.sim.every(x=>x.newBuf.length<=1));
}
const a=exercise('before',{fps:[54,54]}).sim[1],b=exercise('after',{fps:[54,54]}).sim[1];
assert.equal(a.newBuf.length,2);
assert.equal(b.newBuf.length,1);
assert.deepEqual(a.d,b.d);
for(const stop of ['document.hidden=true','GFX69.lost=true','wake10.native=true',"MODE='title'"])
 assert.equal(exercise('after',{fps:[54,54],stop}).sim[1].newBuf.length,0);
const o=exercise('before',{auto:false,fps:[54,54,55,59,60]}),n=exercise('after',{auto:false,fps:[54,54,55,59,60]});
assert.deepEqual(o,n);
console.log(JSON.stringify({baseline:a,after:b,matrix:18,mock:'production governor functions; simulated frame times and pixel buffer'},null,2));
