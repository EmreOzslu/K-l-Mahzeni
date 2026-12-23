/* Özgün 25 · patron: güç kalpleri (970), bağışla ya da bitir (971), Derindekinin sırtı (972). DOM'suz sahne. */
const assert=require('node:assert/strict'),yol=require('path').resolve(__dirname,'../..');
(async()=>{const S=await require('./sahne766.cjs').bas(yol,{query:''}),j=s=>JSON.parse(S.ev('JSON.stringify((()=>{'+s+'})())'));
 await S.kat(3,7);await S.kos(400);const h0=S.err.length;let r;
 r=j("const k=GUC970.S.k;return [!!k,k&&k.i,P.guc970,GUC970.S.err,!!k&&Z.grid[(k.b.z|0)*Z.W+(k.b.x|0)],!!k&&k.da.geometry.attributes.position.count>60]");
 assert.deepEqual(r,[true,1,{k:'0:1',g:2,b:0},0,0,true],'3. katta Yer Yaran kalbi kurulur');
 r=j("const b=GUC970.S.k.b;for(let i=0;i<7;i++){b.son=-9;breakProp(b);}return [b.dead,P.guc970.b,Z.brk.includes(b)]");assert.deepEqual(r,[1,2,false],'yedi darbede kırılır');await S.kos(2500);
 await S.kat(4,9);await S.kos(300);assert.deepEqual(j("return [GUC970.S.k.i,P.guc970.g,P.guc970.b]"),[2,6,2],'4. kat Son Öfke');
 await S.kat(1,9);await S.kos(300);assert.equal(j("return GUC970.S.k"),null,'1. katta kalp yok');
 assert.deepEqual([...new Set(S.err.slice(h0))],[],'sayfa hatası yok');console.log('Özgün 25 patron: güç kalpleri geçti.');process.exit(0);
})().catch(e=>{console.error(e);process.exit(1);});
