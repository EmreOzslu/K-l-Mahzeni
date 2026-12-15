import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const baseline=process.argv[2]?readFileSync(process.argv[2],'utf8'):null;
const live=readFileSync(new URL('./floor2.js',import.meta.url),'utf8');
const room=(x,y,w,h)=>({x,y,w,h,cx:x+w/2,cy:y+h/2});
function setup(code,{net=false,blocked=false,floor=2,withGust=true}={}){
 const entry=room(-40,0,12,12),exit=room(45,0,12,12),ambient=room(0,0,6,15),gust=room(12,0,8,8),safe=room(20,0,8,8);
 const n={tick:[],draw:[],cast:[],msg:[],sfx:[],P:{x:16,z:4},NET:{on:net},Z:{kind:'dungeon',floor,rooms:[entry,ambient,...(withGust?[gust]:[]),safe,exit],exitRoom:exit,safe268:{r:safe},enemies:[{x:16,z:4,aggro:true}]}};
 const box=class{constructor(){this.position={set:(...x)=>this.where=x}}},vec=class{set(){}};
 const THREE={Points:box,BufferGeometry:class{setAttribute(){}},BufferAttribute:class{},ShaderMaterial:class{},Vector2:vec};
 new Function('XTICK','MODE','P','Z','NET','PANEL','realFloor','THREE','scene','T16','blocked','msg','sfx','tele','ST','losClear',code)(
 n.tick,'play',n.P,n.Z,n.NET,null,()=>true,THREE,{add:o=>n.draw.push(o)},(_a,b)=>b,()=>blocked,x=>n.msg.push(x),x=>n.sfx.push(x),o=>{const {onRes,...rest}=o;n.cast.push(rest);onRes();},{maxHp:200},()=>true);
 n.step=(dt)=>n.tick.forEach(f=>f(dt));return n;
}
const a=setup(live);a.step(2.2);
assert.deepEqual(a.draw[0].where,[16.5,0,4.5]);assert.equal(a.draw[0].visible,true);
assert.equal(a.cast.length,1);assert.equal(a.cast[0].delay,1.18);assert.equal(a.cast[0].dmg,13);assert.equal(a.cast[0].los545,true);
if(baseline){const b=setup(baseline);b.step(2.2);assert.deepEqual(a.cast,b.cast);assert.deepEqual(a.msg,b.msg);assert.notDeepEqual(a.draw[0].where,b.draw[0].where);}
a.P.x=20;a.step(.1);assert.equal(a.draw[0].visible,false);assert.equal(a.cast.length,1);
a.P.x=16;a.step(.1);assert.equal(a.draw[0].visible,true);
a.NET.on=true;a.P.x=3;a.step(3);assert.deepEqual(a.draw[0].where,[3.5,0,8]);assert.equal(a.cast.length,1);
const off=setup(live,{floor:1});off.step(3);assert.equal(off.draw.length,0);assert.equal(off.cast.length,0);
const shield=setup(live,{blocked:true});shield.step(3);assert.equal(shield.cast.length,0);
const fallback=setup(live,{withGust:false});fallback.step(3);assert.deepEqual(fallback.draw[0].where,[3.5,0,8]);assert.equal(fallback.cast.length,0);
console.log('PASS shared room, safe-room visual, network toggle, floor isolation, blocked lane, ambient-only and old/new telegraph parity');
