import assert from 'node:assert/strict';
import {earnedFive025} from './checkpoint-five.mjs';
const guard={guard:1,dead:1},chest={kind:'gchest',used:true},owner={ckpt:{0:1}};
const z={kind:'dungeon',act:0,floor:5,inter:[chest],enemies:[guard],exitIt:{hidden:false}};
assert.equal(earnedFive025(z,owner,chest,guard,false),true);
for(const diff of [{floor:4},{act:1},{pvp:true},{train:true},{boss:true},{lord:{dead:false}},{kind:'town'},
 {inter:[]},{enemies:[]},{exitIt:{hidden:true}}])
 assert.equal(earnedFive025({...z,...diff},owner,chest,guard,false),false);
for(const invalid of [undefined,{guard:1,dead:1},null])assert.equal(earnedFive025(z,owner,chest,invalid,false),false);
assert.equal(earnedFive025(z,owner,chest,guard,true),false);
assert.equal(earnedFive025(z,{ckpt:{0:10}},chest,guard,false),false);
assert.equal(earnedFive025(z,{...owner,dead:true},chest,guard,false),false);
const L={id:'0:5'},lord={lord:L,dead:true};
const arena={...z,lordArena:1,boss:true,lord:{L,e:lord,dead:true},enemies:[lord],exitIt:null};
assert.equal(earnedFive025(arena,owner,null,lord,false),true);
assert.equal(earnedFive025({...arena,lordArena:0},owner,null,lord,false),false);
assert.equal(earnedFive025({...arena,lord:{...arena.lord,e:guard}},owner,null,lord,false),false);
console.log('PASS checkpoint and real Lord witness checks');
