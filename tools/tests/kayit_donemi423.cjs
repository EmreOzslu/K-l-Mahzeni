'use strict';
const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict');
const read=p=>fs.readFileSync(p,'utf8');
const main=read('src/js/cekirdek/10_main.js');
const start=main.slice(main.indexOf('const NSLOT='),main.indexOf('const INP='));
const old=JSON.stringify({name:'legacy-fixture',cls:'sovalye',lvl:31,_t:200});
const oldGist=JSON.stringify({tok:'fixture-only',gid:'legacy-fixture'});
const oldAccount=JSON.stringify({uid:'fixture-account'});
const keys=new Map([['kulmahzeni_v3',old],['kulmahzeni_v3_s1',old],['km_slot','1'],['km_cloud',oldGist],['km_acc',oldAccount]]);
const network=[];
const stub=(n)=>()=>network.push(n);
const ctx={CLASSES:{sovalye:{}},
 localStorage:{getItem:k=>keys.get(k)||null,setItem:(k,v)=>keys.set(k,v),removeItem:k=>keys.delete(k)},
 CL:{auto:true,tok:'fixture-only',gid:'legacy-fixture',busy:false},ACC:{qt:2,q:{1:1}},
 text173:tr=>tr,clearTimeout(){},clSt(){},accUI(){}};
for(const key of ['clSave','clUp','clDown','cloudHTML','accPut','accPutMeta','accQueue','accFlushQ','accSync'])ctx[key]=stub(key);
vm.createContext(ctx);vm.runInContext(start+'\n'+read('src/js/x/423_kayit_donemi.js'),ctx);
(async()=>{
 assert.equal(vm.runInContext('SLOT',ctx),0);
 assert.equal(vm.runInContext('slotMeta(0)',ctx),null);
 assert.equal(vm.runInContext('slotMeta(1)',ctx),null);
 await Promise.all(['accPut(1)','accPutMeta()','accQueue(1)','accFlushQ()','accSync()','clDown()','clUp()','clSave()'].map(s=>vm.runInContext(s,ctx)));
 assert.deepEqual(network,[]);
 assert.equal(ctx.CL.tok,'');
 assert.equal(ctx.ACC.qt,0);
 assert.equal(keys.get('kulmahzeni_v3'),old);
 assert.equal(keys.get('kulmahzeni_v3_s1'),old);
 assert.equal(keys.get('km_cloud'),oldGist);
 assert.equal(keys.get('km_acc'),oldAccount);
 vm.runInContext("setSlot(2);localStorage.setItem(SAVEK,JSON.stringify({name:'new-fixture',cls:'sovalye',lvl:1}));",ctx);
 assert.equal(keys.get('km_slot'),'1');
 assert.equal(vm.runInContext('slotMeta(2).name',ctx),'new-fixture');
 console.log('423 local-only epoch: no old record writes, no cloud calls, new local save independent');
})().catch(e=>{console.error(e);process.exitCode=1;});
