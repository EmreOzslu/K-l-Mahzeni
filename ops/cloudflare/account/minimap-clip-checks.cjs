const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.resolve(__dirname,'../../..');
const source=fs.readFileSync(process.argv[2]||path.join(root,'index.html'),'utf8');
const patch=fs.readFileSync(require.resolve('./patch-game.mjs'),'utf8');
const helper=fs.readFileSync(require.resolve('./map-budget.js'),'utf8');
const rules=JSON.parse(patch.match(/const ashMiniRules=(\[[^\n]+\]);/)[1]);
const native=source.slice(source.indexOf('/* minimap (circular'),source.indexOf('/* ================= item icons'));
assert.ok(native.length>2000&&native.length<6500,'actual minimap source');
const guard='  if(clipMarks&&(X< -8||Y< -8||X>mmc.canvas.width+8||Y>mmc.canvas.height+8)&&Number.isFinite(X)&&Number.isFinite(Y))continue;\n';
const hasNative=native.includes('const clipMarks=clipCanvas&&Z.inter.length>=12;');
if(hasNative)assert.equal(native.split(guard).length,2,'one native clip guard');
const a=hasNative?native.replace(guard,''):native;
let b=a;
for(const [old,now] of rules){assert.equal(b.split(old).length,2);b=b.replace(old,()=>now);}
function run(source,options,steps){
 let seed=6601;const rng=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const stack=[],seen=[],counters={diamonds:0},ctx={canvas:{width:200,height:200},lineWidth:1,filter:'none',shadowBlur:0,shadowOffsetX:0,shadowOffsetY:0,globalCompositeOperation:'source-over',createRadialGradient(){return {addColorStop(){}};},clearRect(){},fillRect(){},drawImage(){},strokeRect(){counters.diamonds++;},save(){stack.push([this.fillStyle,this.strokeStyle,this.lineWidth]);},restore(){[this.fillStyle,this.strokeStyle,this.lineWidth]=stack.pop();},
  translate(){},rotate(){},beginPath(){},arc(){},fill(){},stroke(){},moveTo(){},lineTo(){},closePath(){},getTransform(){return {isIdentity:!options.transformed}}};
 Object.assign(ctx,options);
 const W=98,H=90,inter=Array.from({length:155},(_,i)=>({kind:['portal','cchest','breach','shrine','chest'][i%5],x:rng()*W,z:rng()*H,used:i%13===0,hidden:i%19===0,well21:i%31===0}));
 const g={Z:{W,H,act:1,grid:new Uint8Array(W*H),seen:new Uint8Array(W*H).fill(1),inter:options.short?inter.slice(0,10):inter,enemies:[]},P:{},cam:{},dist:(x,z,a,b)=>Math.hypot(x-a,z-b),mmParty:()=>seen.push(ctx.fillStyle),mmX:()=>{},$:()=>({getContext:()=>ctx}),/* zemin katmanı önbellekte: kendi tuvaline çizilir, işaret boyasını etkilemez */document:{createElement:()=>({getContext:()=>({createRadialGradient:ctx.createRadialGradient,clearRect(){},fillRect(){},fillStyle:''})})}};
 vm.createContext(g);vm.runInContext(helper+'\n'+source,g);
 for(let i=0;i<steps;i++){g.P.x=7+rng()*(W-14);g.P.z=7+rng()*(H-14);g.P.face=rng()*6;g.cam.zoom=i%2?1:1.3;g.drawMap();}
 return {fills:seen,diamonds:counters.diamonds};
}
const u=run(a,{},96),v=run(b,{},96);assert.deepEqual(v.fills,u.fills);assert.ok(v.diamonds<u.diamonds*.6);
if(hasNative)assert.deepEqual(run(native,{},96),v,'native path equals legacy protected clip');
for(const unusual of [{transformed:true},{filter:'blur(3px)'},{shadowBlur:5},{shadowOffsetX:8},{globalCompositeOperation:'copy'},{short:true},{getTransform:undefined}]){assert.deepEqual(run(a,unusual,3),run(b,unusual,3));if(hasNative)assert.deepEqual(run(native,unusual,3),run(a,unusual,3));}
console.log('Minimap: 96 dense map frames; marker paint state unchanged; diamond attempts',u.diamonds,'→',v.diamonds,'; 7 fallback modes match.');
