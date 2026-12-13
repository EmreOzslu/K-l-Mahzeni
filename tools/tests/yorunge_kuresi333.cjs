const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const sk={},p={cls:'cadi'},o={kind:'bolt',s:{sk},ang:.82};
class Color{constructor(v){this.r=(v>>16)/255;this.g=((v>>8)&255)/255;this.b=(v&255)/255;}}
class Geo{constructor(){this.attributes={};}setAttribute(k,v){this.attributes[k]=v;}}
class Attr{constructor(data,n){this.data=data;this.count=data.length/n;}}
class Mesh{constructor(g,m){this.geometry=g;this.material=m;this.userData={};this.rotation={};this.scale={setScalar:v=>{this.m=v;}};}}
const c=vm.createContext({MODE:'play',Z:{kind:'dungeon'},P:p,LOW:false,SET:{},KOR182:{reduce:{matches:false}},SKILLS:{c_yorunge:sk},
 THREE:{Color,BufferGeometry:Geo,Float32BufferAttribute:Attr,Mesh,MeshBasicMaterial:class{constructor(o){Object.assign(this,o);}},DoubleSide:2}});
vm.runInContext(fs.readFileSync(path.join(__dirname,'../../src/js/x/333_yorunge_kuresi.js'),'utf8')+';globalThis.x=ORBIT333;',c);
const a=c.x.mesh(o),b=c.x.mesh(o);
assert.equal(a.name,'yorunge-kuresi333');assert.equal(a.geometry,b.geometry);assert.notEqual(a.material,b.material);
assert.equal(a.geometry.attributes.position.count,144);assert.equal(a.geometry.attributes.color.count,144);
assert.ok(a.geometry.attributes.position.data.every(Number.isFinite));
c.x.tick(a,o,0);assert.ok(a.rotation.z>1&&a.m>=.82&&a.m<=1);
c.LOW=true;c.x.tick(a,o,0);assert.equal(a.rotation.z,.18);assert.equal(a.m,1);
const other={userData:{},rotation:{z:.85}};c.x.tick(other,o,0);assert.equal(other.rotation.z,.85);
for(const u of [{...o,kind:'blade'},{...o,s:{sk:{}}},{...o,s:{sk,cosm:1}}])assert.equal(c.x.mesh(u),null);
c.KOR182.reduce.matches=true;assert.equal(c.x.mesh(o),null);
console.log('333: single shared orb geometry, low/reduced settings, native orbit and other spell isolation');
