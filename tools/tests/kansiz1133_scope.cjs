/* 1133 scope: actual source handlers, no external data. */
const fs=require('fs'),vm=require('vm'),assert=require('assert'),path=require('path'),base=path.resolve(__dirname,'../..');
const read=p=>fs.readFileSync(path.join(base,p),'utf8');
const a=read('src/js/x/kansiz1133/1133a_ahit.js'),b=read('src/js/x/kansiz1133/1133b_eller.js');
const kill=b.match(/ON\.add\('kill',[\s\S]*?\},4,'kansiz1133'\);/)[0];
const hurt=b.match(/ON\.add\('hurt',[\s\S]*?\},30,'kansiz1133'\);/)[0];
function setup(old,off=false){
 const c=vm.createContext({PERSIST:[],location:{search:off?'?c1133=0':''},NET:{on:false},P:{dead:0},Z:{kind:'dungeon',enemies:[]},realFloor:()=>true,T16:x=>x,banner:()=>{},ST:{maxHp:100},ON:{add:(n,f)=>{c[n]=f}}});
 const A=old?a.replace('if(!P||!on())return null;','if(!P||!AK)return null;'):a,H=old?hurt.replace('if(!A.on())return;',''):hurt;
 vm.runInContext(A+`\nconst A=AHIT1133,rec=A.rec,T=A.T,F=A.F,t2=x=>T(x[0],x[1]),zemin=()=>Z&&Z.kind==='dungeon'&&realFloor(Z),calisir=()=>A.bagli()&&zemin()&&!P.dead,S={D:null};${kill};${H};`,c);
 return c;
}
const run=(c,s)=>vm.runInContext(s,c),init="A.bagla();A.guven(A.rec(),'les',5);A.coz();";
const before='JSON.stringify(P.k1133)',e="({d:{rig:'hum'},boss:false,dead:1,s1133:1})";
let c=setup(true);run(c,init+'NET.on=true;');let prev=run(c,before);run(c,'kill('+e+')');assert.notStrictEqual(run(c,before),prev,'old party kill reproduces pact loss');assert.strictEqual(run(c,'hurt(20,'+e+')'),0);
c=setup(false);run(c,init);let s=run(c,before);run(c,'NET.on=true;kill('+e+');');assert.strictEqual(run(c,before),s);assert.strictEqual(run(c,'rec()'),null);assert.strictEqual(run(c,'hurt(20,'+e+')'),undefined);
for(const code of ["A.bagla()","A.coz()","A.takas('les',0,1)","A.soz('kemik',1)","A.vade(99)","A.boz('les')","A.gecti(1)"]) {run(c,code);assert.strictEqual(run(c,before),s,code);}
run(c,'NET.on=false;');assert.strictEqual(run(c,'A.ahitli(rec(),"les")'),true);assert.strictEqual(run(c,'hurt(20,'+e+')'),0);run(c,'kill('+e+')');assert.strictEqual(run(c,'A.ahitli(rec(),"les")'),false);
run(c,'A.bagla()');assert.strictEqual(run(c,'hurt(1,{boss:false})'),5);let n=run(c,'rec().ka');run(c,'kill({d:{rig:"hum"},boss:false,dead:1})');assert.strictEqual(run(c,'rec().ka'),n+1);
run(c,'NET.on=true;P.k1133.t=null;');s=run(c,before);assert.strictEqual(run(c,'rec()'),null);assert.strictEqual(run(c,before),s);run(c,'NET.on=false;rec();');assert.strictEqual(run(c,'typeof P.k1133.t'),"object");
c=setup(false,true);run(c,'P.k1133={v:1,on:1,a:["les"],g:{les:5},t:{},bo:[],av:{}};');s=run(c,before);run(c,'kill('+e+')');assert.strictEqual(run(c,before),s);assert.strictEqual(run(c,'hurt(20,'+e+')'),undefined);
console.log('1133 party/off isolation: old loss reproduced; party leaves exact record, solo pact and damage behavior preserved');
