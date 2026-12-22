const a=require('node:assert/strict'),f=require('node:fs'),vm=require('node:vm');
const THREE=require('../../vendor/three-r147/build/three.min.js');
const dir=new URL('../../',new URL('file://'+__filename));
const source=f.readFileSync(new URL('src/js/x/421_sovalye_gemi_bakis.js',dir),'utf8');
const SET={};const st=vm.createContext({THREE,atob,SET,makeShipActors177(){
 const hero=new THREE.Group(),head=new THREE.Bone(),neck=new THREE.Bone(),hips=new THREE.Bone();
 head.name='head';neck.name='neck_01';hips.name='pelvis';hero.add(hips);hips.add(neck);neck.add(head);
 return {hero,update(){head.quaternion.set(.10,0,0,.995).normalize();neck.quaternion.set(-.03,.04,0,.998).normalize();hips.quaternion.identity();}};
}});
vm.runInContext(source,st);
function sample(actors,opts={}){
 actors.update({beat:'deck',shot:'hero',index:6,elapsed:2.44,...opts});
 return ['head','neck_01','pelvis'].map(n=>actors.hero.getObjectByName(n).quaternion.clone());
}
const native=st.makeShipActors177({heroClass:'sovalye',reducedMotion:true}),nt=sample(native);
const live=st.makeShipActors177({heroClass:'sovalye'}),lt=sample(live);
a.ok(lt[0].angleTo(nt[0])>0.25&&lt[0].angleTo(nt[0])<.52);a.ok(lt[1].angleTo(nt[1])<.085);
a.deepEqual(lt,sample(live),'repeat accumulation');
a.deepEqual(nt,sample(live,{elapsed:1.19}));a.deepEqual(nt,sample(live,{elapsed:3.6}));
a.deepEqual(nt,sample(live,{index:11}));a.deepEqual(nt,sample(live,{shot:'sea'}));
a.deepEqual(nt,sample(st.makeShipActors177({heroClass:'avci'})));
a.equal(lt[2].angleTo(nt[2]),0);
SET.cin421=false;a.deepEqual(nt,sample(live));
console.log('421 cut-specific head + neck; peak cut-sample head degrees',(lt[0].angleTo(nt[0])*180/Math.PI).toFixed(2));
