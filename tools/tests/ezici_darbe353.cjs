const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
const ezici={},yarma={},r={wm10:'sword',handR:{}};
r.weapon={visible:true,parent:r.handR};
const p={cls:'sovalye',rig:r,act:'slam',actSk:ezici,actDur:.62,actContact07:.17,actContactStamp07:1,actStamp:1,ail:{}};
const original=[[0,{aR:-.3}],[.42,{aR:-.56}],[1,{}]];
const fallback={id:'original'};const C={P:p,SKILLS:{s_ezici:ezici,s_yarma:yarma},ANIMS:{scene261_sovalye_s_ezici:original},MODE:'play',Z:{kind:'dungeon'},
  SET:{},CLS17:{on:true},CHG10:{on:false},KOR182:{reduce:{matches:false}},SKILLPOSE279:{find:()=>fallback}};
const state=JSON.stringify([p,C.SKILLS,original]);vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../../src/js/x/353_ezici_darbe.js'),'utf8'),C);
assert.equal(JSON.stringify([p,C.SKILLS,original]),state);
const selected=()=>C.SKILLPOSE279.find('sovalye',ezici);
let q=selected();assert.equal(q.id,'scene353_ezici_darbe');assert.equal(q.mode,'pose');assert.equal(q.cue,.42);
assert.equal(q.keys[3][0],q.cue);assert.ok(q.keys[2][1].chX<0&&q.keys[3][1].chX>.40);
assert.ok(q.keys[2][1].fw<0&&q.keys[3][1].fw>0&&q.keys[3][1].lg>=q.keys[2][1].lg);
assert.ok(q.keys[2][1].aL<-1.4&&q.keys[3][1].aL<-1.3);
assert.ok(q.keys[4][1].chY<q.keys[3][1].chY);assert.equal(q.keys.cont253,true);
assert.notEqual(q.keys[0][1],original[0][1]);assert.equal(JSON.stringify(q.keys[0]),JSON.stringify(original[0]));
assert.equal(JSON.stringify(q.keys.at(-1)),JSON.stringify(original.at(-1)));
assert.equal(C.SKILLPOSE279.find('sovalye',yarma),fallback);assert.equal(C.SKILLPOSE279.find('cadi',ezici),fallback);
r.wm10='great';assert.equal(selected(),q);r.wm10='sword';
for(const [obj,k,v] of [
 [p,'act',null],[p,'act','rollstrike'],[p,'actContactStamp07',2],[p,'actContact07',0],[p,'actDur',.08],
 [r,'wm10','axe'],[r,'shield',{visible:true}],[r,'weaponL10',{visible:true}],[r.weapon,'visible',false],[r.weapon,'parent',{}],
 [r,'roll10',true],[r,'gm',true],[C,'MODE','title'],[C.Z,'kind','town'],
 [C.CLS17,'on',false],[C.SET,'motion180',false],[C.SET,'nf12',true],[C.KOR182.reduce,'matches',true],
 [C.CHG10,'on',true],[p.ail,'frozen',1],...['hurt','dead','jump','riding','leap','whirl','roll','dashS'].map(k=>[p,k,1])
]){
  const old=obj[k];obj[k]=v;assert.equal(selected(),fallback,k);obj[k]=old;
}
assert.equal(selected(),q);
console.log('353 · sword/greatsword, true-contact cue, 5 body beats, guard and incompatible-state fallback passed');
