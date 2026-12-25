const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'../..'),s=fs.readFileSync(process.argv[2]||root+'/src/js/cekirdek/99zzzzzz_on.js','utf8');
const source=s.slice(s.indexOf('const ON='),s.indexOf('{const _eh=enemyHitPlayer'));
const context=vm.createContext({console});
vm.runInContext(`var P={buff:{olum:0}},ELS=['phys'],events=[],numbers=[];
function dmgNum(x,z,v,type,crit){numbers.push([x,v,!!crit]);}
function dealHit(e,s,m,o){if(e.error)throw Error('fixture');dmgNum(e.id,0,e.dmg,'phys',e.crit);e.hp-=e.dmg;if(e.child)dealHit(e.child,{pk:{phys:1},crit:0},1,{});return e.dmg;}
`+source+`
ON.add('hit',(e,s,d,cr)=>{events.push([e.id,d,cr]);if(e.raw)dmgNum(99,0,1,'phys',true);},0,'test');
function run(a,b,raw=false){events=[];numbers=[];P.buff.olum=0;const e={id:1,dmg:23,hp:100,crit:a,child:{id:2,dmg:7,hp:100,crit:b,raw}};const result=dealHit(e,{pk:{phys:1},crit:0},1,{});return JSON.stringify({events,numbers,hp:[e.hp,e.child.hp],result,depth:ON.yd});}
`,context);
for(const a of [false,true])for(const b of [false,true])for(const raw of [false,true]){const r=JSON.parse(vm.runInContext(`run(${a},${b},${raw})`,context));assert.deepStrictEqual(r.events,[[2,7,b],[1,23,a]],JSON.stringify({a,b,raw,r}));assert.deepStrictEqual(r.hp,[77,93]);assert.equal(r.result,23);assert.equal(r.depth,0);}
vm.runInContext("try{dealHit({id:3,error:true},{pk:{phys:1},crit:0},1,{})}catch(e){}",context);assert.equal(vm.runInContext('ON.yd',context),0);assert.equal(vm.runInContext('ON.cf',context),0);
console.log('8 nested critical pairs, raw nested effect and exception cleanup exact');
