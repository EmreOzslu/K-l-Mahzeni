const a=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const src=fs.readFileSync(require.resolve('./patch-game.mjs'),'utf8');
const m=src.match(/^const androidQualityPair=(\[.*\]);$/m);
a.ok(m);
const [old,next]=JSON.parse(m[1]);
function bench(code,{w,h,d,step=2}){
 const AND474={step,bad:0,good:0,hold:0,wait:12000,up:0,budget:[3.3e6,2.8e6,2.4e6,2.05e6,1.68e6,1.36e6]};
 const context=vm.createContext({AND474,FGOV:{lv:0},innerWidth:w,innerHeight:h,devicePixelRatio:d,
  dpr474:(i,w,h,p)=>Math.min(p,3,Math.sqrt(AND474.budget[i]/Math.max(1,w*h)))});
 vm.runInContext(code+'\nthis.tick=tick474;',context);
 return {s:AND474,c:context,tick:context.tick,dpr:()=>context.dpr474(AND474.step,w,h,d)};
}
const fixed={w:820,h:392,d:2,step:4},x=bench(old,fixed),y=bench(next,fixed);
let fake=0;for(let t=400;t<=50000;t+=400){fake+=x.tick(t,61,60);a.equal(y.tick(t,61,60),0);a.equal(x.dpr(),y.dpr());}
a.equal(fake,3);a.equal(y.s.step,0);a.equal(y.s.up,0);a.equal(y.s.wait,12000);
const wide={w:2100,h:1180,d:3,step:2};
const b=bench(old,wide),c=bench(next,wide);
for(let t=400;t<=48000;t+=400){
 const fps=t<4800?60:t<13200?43:t<36800?61:t<38200?52:61;
 a.equal(b.tick(t,fps,60),c.tick(t,fps,60));a.equal(b.dpr(),c.dpr());a.equal(b.s.hold,c.s.hold);
}
const g=bench(next,fixed);g.c.FGOV.lv=1;
for(let t=400;t<20000;t+=400)a.equal(g.tick(t,63,60),0);
a.equal(g.s.step,4);
const h=bench(next,fixed);
for(let t=400;t<20000;t+=400)a.equal(h.tick(t,65,90),0);
a.equal(h.s.step,4);
console.log('Android auto quality: 3 false recoveries → 0, exact DPR preserved; real down/up, global pressure and 90 Hz guards unchanged.');
