const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'../..'),THREE=require(root+'/vendor/three-r147/build/three.min.js');
const core=fs.readFileSync(path.join(root,'src/js/cekirdek/03_engine.js'),'utf8');
const x34=fs.readFileSync(path.join(root,'src/js/x/34_v1.js'),'utf8');
const active='lens03(13.8,7.6,.9*1.07*1.06*.81,.9*.94*.85),tall03=lens03(19,9,.9*.81,.9*.85)';
const prev='lens03(13.8,7.6,.9*1.07*1.06,.9*.94),tall03=lens03(19,9)';
assert.equal(core.split(active).length,2);
function sample(code,c){
 const camera=new THREE.PerspectiveCamera(40,1,.1,120),P={x:3,z:6,dead:false};
 const Z={kind:c.zone||'dungeon'},CAM7={zone:Z,m:1.12,x:.4,z:-.65},cam={x:P.x,z:P.z,shake:0,zoom:c.zoom||1,px:0,pz:0};
 const scenePt=()=>({position:new THREE.Vector3()});
 const {mode='play',portrait=false,small=false,mob=false,android=false,tv=false,ua='Desktop',touch=0,cinema='none'}=c;
 const IN27={on:cinema==='intro'},SHIP176={active:cinema==='ship'?{}:null},K21=cinema==='cage'?{desc:{},cage:{}}:{},REH96=cinema==='tutorial'?{on:true,st:0,fly:[{}],fi:0}:{on:false};
 const ctx={THREE,camera,P,Z,CAM7,cam,MODE:mode,VP03:{w:portrait?400:900,h:portrait?900:400},
  document:{body:{classList:{contains:n=>n==='mob'&&small}}},navigator:{userAgent:ua,maxTouchPoints:touch},
  MOBILE:mob,ANDROID296:android,TV10:tv,IN27,SHIP176,K21,REH96,INP:{mv:{x:0,z:0}},CLA:{x:0,z:0,m:1.5},SET:{shkM:1},lerp:(a,b,t)=>a+(b-a)*t,
  dirL:{position:new THREE.Vector3(),target:scenePt()}};
 const lens=code.slice(code.indexOf('function lens03'),code.indexOf('const _v3='));
 const scalar=x34.slice(x34.indexOf('const CAMD34='));
 const out=vm.runInNewContext(lens+'\n'+scalar+'\nupdateCamera(.016,'+(!c.focus)+'); const direction=camera.getWorldDirection(new THREE.Vector3()); ({range:-camera.position.y/direction.y,pitch:Math.asin(-direction.y),focus:camera.position.clone().addScaledVector(direction,-camera.position.y/direction.y).toArray(),fov:camera.fov,zoom:cam.zoom})',ctx);
 return out;
}
const controls=[
 {label:'PC landscape'}, {label:'android phone',ua:'Android',mob:true,small:true,touch:5,android:true},
 {label:'iPhone landscape',ua:'iPhone',mob:true,small:true,touch:5},
 {label:'iPad',ua:'iPad',mob:true,small:true,touch:5},
 {label:'desktop-style iPad',ua:'Macintosh',mob:true,small:true,touch:5},
 {label:'TV',ua:'Android KulMahzeniTV',mob:true,small:true,tv:true},
 {label:'user zoom + focus',zoom:1.22,focus:true},{label:'town',zone:'town'},
 {label:'portrait PC',portrait:true},
 {label:'portrait mobile',portrait:true,mob:true,small:true,ua:'Android'},
 {label:'create',mode:'create',unchanged:true},{label:'portrait create',mode:'create',portrait:true,unchanged:true},{label:'portrait intro',cinema:'intro',portrait:true,unchanged:true},
 ...['intro','ship','cage','tutorial'].map(cinema=>({label:cinema,cinema,unchanged:true}))
];
for(const c of controls){
 const a=sample(core.replace(active,prev),c),b=sample(core,c);
 const targetDistance=c.unchanged?1:.81,targetAngle=c.unchanged?1:.85;
 assert.ok(Math.abs(b.range/a.range-targetDistance)<1e-10,c.label+' distance');
 assert.ok(Math.abs(b.pitch/a.pitch-targetAngle)<1e-10,c.label+' angle');
 assert.ok(b.focus.every((v,i)=>Math.abs(v-a.focus[i])<1e-10),c.label+' focus');
 assert.equal(b.zoom,a.zoom,c.label+' zoom');assert.equal(b.fov,a.fov,c.label+' FOV');
 console.log(c.label,b.range/a.range,b.pitch/a.pitch);
}
console.log('PASS exact radius/pitch, fixed focus, lens modes, zoom/FOV, and x34 distance wrapper');
