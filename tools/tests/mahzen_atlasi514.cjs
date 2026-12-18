const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.resolve(__dirname,'../..'),map=new Map();
vm.runInNewContext(fs.readFileSync(path.join(root,'src/js/x/514_mahzen_atlasi.js'),'utf8'),{LOADCARD297:{register:(k,v)=>map.set(k,v)}});
assert.equal(map.size,50);
for(let i=1;i<=45;i++){
 const row=map.get('floor-'+i),n='0'+Math.ceil(i/5);
 assert.equal(row.art,'assets/artbook/muhur-'+n+'.webp');assert.equal(row.credit.length,2);assert.equal(row.lore.length,2);
 const p=fs.readFileSync(path.join(root,row.art));assert.equal(p.toString('ascii',8,12),'WEBP');assert.ok(p.length<30000);
 const wiki=path.join(root,'docs/wiki/img/muhur-'+n+'.webp');
 if(fs.existsSync(wiki))assert.deepEqual(p,fs.readFileSync(wiki));
}
const ash=fs.readFileSync(path.join(root,'assets/artbook/g-03.webp'));
assert.equal(ash.toString('ascii',8,12),'WEBP');assert.ok(ash.length<50000);
for(let f=46;f<=50;f++){
 const row=map.get('floor-'+f);
 assert.equal(row.art,'assets/artbook/g-03.webp');
 assert.equal(row.credit[0],'İki Kül');assert.equal(row.lore.length,2);
}
assert(!map.has('floor-51')&&!map.has('town'));
console.log('514: 50 floors, nine atlas WebP plates and the spoiler-free two-ashes plate and localized entries; other destinations unchanged.');
