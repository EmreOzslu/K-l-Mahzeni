const a=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),T=require(process.env.KM_THREE||path.resolve(__dirname,'../../vendor/three-r147/build/three.min.js'));
const src=fs.readFileSync(process.argv[2]||path.resolve(__dirname,'../../src/js/x/539_zirh_oturusu.js'),'utf8');
const ids=cls=>Array.from({length:30},(_,i)=>({kind:'armor',tier:1+(i%5),id:(cls==='cadi'?'witch-armor-':'knight-armor-')+(Math.floor(i/5)+(cls==='cadi'?1:0))+'-'+(i%5)}));
for(const cls of ['sovalye','cadi']){
 const knit=new T.BufferGeometry(),pos=[],normal=[],weights=[],joints=[];
 for(let i=0;i<200;i++){pos.push((i%11-5)*.036,1.10+(i%16)*.013,.152);normal.push(0,0,1);weights.push(.7,.3,0,0);joints.push(1,2,0,0);}
 const F=(attr,x,n)=>knit.setAttribute(attr,new T.Float32BufferAttribute(x,n));
 F('position',pos,3);F('normal',normal,3);F('skinWeight',weights,4);knit.setAttribute('skinIndex',new T.Uint16BufferAttribute(joints,4));
 const m=new T.MeshStandardMaterial(),sk=new T.SkinnedMesh(knit,m),parent=new T.Group(),cape=new T.Mesh(),boots=new T.Mesh(),
  emanet=new T.Mesh();emanet.name='emanet520_sov-naos';
 parent.add(sk,cape,boots,emanet);sk.skeleton={bones:[{name:'pelvis'},{name:'spine_01'},{name:'spine_02'},{name:'spine_03'}]};
 const it={kind:'gear',slot:'armor',cls,il:100,rar:4},K={parts:{kg_armor:sk,kg_boots:boots},forged223:{cape},kafes:[]},r={kgc:cls};
 let prevSeen=0,stockSeen=0;
 const ctx={THREE:T,MODE:'play',P:{cls,eq:{armor:it},rig:r},KMEQUIP200:{list:ids},
  eq170(){prevSeen++;if(sk.geometry===knit)stockSeen++;knit.attributes.position.setX(0,prevSeen*.0005);},
  tipFull(){},bindPanel(){}};
 const api=vm.runInNewContext(src+';ARMOR539;',ctx);
 const first=api.options(cls,it)[0],second=api.options(cls,it)[29];
 a.ok(api.select(cls,it,first.id));ctx.eq170(r,K);
 let fitted=sk.geometry;a.notEqual(fitted,knit);a.equal(fitted.attributes.position,knit.attributes.position);
 for(let i=0;i<120;i++){ctx.eq170(r,K);a.equal(sk.geometry,fitted);a.equal(sk.geometry.attributes.position.getX(0),knit.attributes.position.getX(0));}
 a.equal(prevSeen,stockSeen,'upstream cloth always sees its actual geometry');
 a.equal(parent.children.length,4);a.equal(K.parts.kg_boots,boots);a.equal(K.forged223.cape,cape);
 if(cls==='sovalye')a.equal(emanet.layers.mask,0);
 a.ok(api.select(cls,it,second.id));ctx.eq170(r,K);a.notEqual(sk.geometry,fitted);
 const shader={vertexShader:'#include <common>\n#include <begin_vertex>',fragmentShader:''};sk.material.onBeforeCompile(shader);
 a.match(shader.vertexShader,/transformed.z \+= armorRelief539/);a.equal(sk.geometry.attributes.armorRelief539.count,200);
 a.ok(api.select(cls,it,''));ctx.eq170(r,K);a.equal(sk.geometry,knit);a.equal(sk.material,m);a.equal(emanet.layers.mask,1);
}
console.log('240 cloth frames, two classes, common source position/normal, source restored, exact 520 mask restored');
