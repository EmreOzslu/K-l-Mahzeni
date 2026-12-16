import assert from 'node:assert/strict';
import {ashStoryBoss028 as valid} from './boss-identity.mjs';
const real={boss:true,t:'king'},z={boss:true,ff:50,bossE:real};
assert.equal(valid(z,real,'king',50,true),true);
assert.equal(valid(z,real,'king',50,false),false);
assert.equal(valid(z,{...real},'king',50,true),false);
assert.equal(valid(z,real,'smith',50,true),false);
for(const diff of [{ff:5},{lordArena:1},{boss:false}])assert.equal(valid({...z,...diff},real,'king',50,true),false);
for(const k of ['guard','lord','mid','mapBoss','practice10','heart','wboss','sea']){
 const impostor={...real,[k]:true};assert.equal(valid({...z,bossE:impostor},impostor,'king',50,true),false);
}
console.log('PASS actual story boss only, no independent duplicate entity');
