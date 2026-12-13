const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const src=fs.readFileSync(path.join(__dirname,'../../src/js/oynanis/05_items.js'),'utf8');
const [rank,bonus,trait,tip]=new Function('T16',src.slice(src.indexOf('const finish424='),src.indexOf('function tipHTML('))+'return [rank424,bonus424,trait424,tip424]')(tr=>tr);
const it=Object.freeze({kind:'gear',il:10,slot:'weapon',cls:'sovalye',rar:2});
assert.equal(trait(it),'weaponBase424');
assert.equal(trait({...it,cls:'cadi'}),'spellBase424');
assert.equal(trait({...it,slot:'armor',def:{es:23}}),'es');
assert.equal(trait({...it,slot:'ring'}),'life');
for(const [i,il] of [10,25,40,60,80,100].entries()){
 const item={...it,il};assert.equal(rank(item),i+1);
 assert.equal(bonus(item),[1,6,16,36,64,100][i]);
 assert.match(tip(item),new RegExp('[+]'+bonus(item)+' '));
}
for(const patch of [{unid:true},{kind:'charm'},{il:9},{il:NaN},{il:Infinity},{il:undefined}]){
 const x={...it,...patch};assert.equal(bonus(x),0);assert.equal(tip(x),'');
}
for(let il=1;il<150;il++)assert.ok(bonus({...it,il})<=bonus({...it,il:il+1}));
assert.equal(bonus({...it,il:150}),100);
console.log('424 · eşik, tanımsız eşya, sınıf, tavan ve bilgi kartı geçti.');
