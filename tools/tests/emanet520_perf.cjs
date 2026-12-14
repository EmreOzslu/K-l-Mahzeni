'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const f=process.argv[2]||'src/js/x/520_bes_emanet.js';
function run(file){
 const s=fs.readFileSync(file,'utf8');
 const c=vm.createContext({});
 vm.runInContext(`
 let scans=0,frames=0;
 const MODE='play',P={cls:'sovalye',rig:{kgc:'sovalye'},eq:new Proxy({},{get(){scans++;}})};
 let eq170=()=>++frames,tipFull=()=>'',bindPanel=()=>{};
 ${s}
 for(let i=0;i<2500;i++)eq170(P.rig,{});
 this.result=[frames,scans];
 `,c);
 return Array.from(c.result);
}
assert.deepEqual(run(f),[2500,0]);
if(process.argv[3])assert.deepEqual(run(process.argv[3]),[2500,7500]);
console.log('520: original rig update 2500/2500; no cosmetic slot scans on uncustomized hero');
