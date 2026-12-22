#!/usr/bin/env python3
"""Verify equipment catalog uniqueness, level/rarity and exact original rolls."""
import re
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
src = (ROOT / 'src/js/x/222_yeni_ganimet.js').read_text()
old = []
for path in (ROOT/'src/js').rglob('*.js'):
    if path.name != '222_yeni_ganimet.js':
        old += re.findall(r"(?:\bn:|pair183\('[^']*','[^']*',)\s*'([^'\n]+)'",path.read_text())
check = r"""
const assert=require('node:assert/strict');
const GEARBASE222=new Map();let P={cls:'sovalye'},fixture,now=1;
const literal=()=>({id:now++,kind:'gear',cls:fixture.slot==='weapon'?P.cls:undefined,
  m:fixture.slot==='weapon'?GEAR222[P.cls].m:undefined,
  name:fixture.rar===0?'Önceki Taban':fixture.rar===1?'Çevik Önceki Taban':'Kül Gölgesi',
  base:'Önceki Taban',bt:0,q:7,imp:{life:19},def:{armor:23},mods:[{k:'armor',v:12}],...fixture});
function makeGear(){return literal();}
function makeMythic(){return makeGear();}
function makeChase(){return makeGear();}
"""
checks = r"""
assert.deepEqual([...GEAR222Ready],['weapon','armor','helm']);
GEAR222Ready.delete('armor');GEAR222Ready.delete('helm');
fixture={slot:'armor',il:30,rar:3};for(let i=0;i<120;i++)assert.equal(makeGear().km222,undefined);
GEAR222Ready.add('armor');GEAR222Ready.add('helm');
const seen=new Set(),matrix={};
assert.equal(Object.keys(GEAR222).length,8);
assert.equal(GEARBASE222.size,160);
for(const [cls,info] of Object.entries(GEAR222)){
 P={cls};matrix[cls]=[];
 for(const slot of ['armor','helm','weapon']){
  const total=slot==='weapon'?8:6;
  assert.equal(info[slot].length,total);
  const found=new Set();
  for(let il=1;il<=30;il++)for(let rar=0;rar<=5;rar++)for(let trial=0;trial<110;trial++){
   fixture={slot,il,rar};
   const item=makeGear();
   if(!item.km222)continue;
   assert.equal(item.km222.cls,cls);assert.equal(item.km222.slot,slot);
   assert.equal(item.km222.from,'Önceki Taban');assert.equal(item.base,info[slot][item.km222.tier]);
   assert.ok(il>=2&&rar<=3);
   if(item.km222.tier===total-1)assert.ok(rar===3&&il>=24);
   assert.deepEqual(item.imp,{life:19});assert.deepEqual(item.def,{armor:23});assert.deepEqual(item.mods,[{k:'armor',v:12}]);
   if(rar===1)assert.equal(item.name,'Çevik '+item.base);
   assert.deepEqual(JSON.parse(JSON.stringify(item)).km222,item.km222);
   found.add(item.base);
  }
  assert.equal(found.size,total);matrix[cls].push(found.size);
  for(const n of found){assert.ok(!seen.has(n));seen.add(n);}
  for(const extra of [{uid:'unique'},{fate:'fated'},{set:'set'},{bound:1},{...(slot==='weapon'?{m:'other'}:{il:1})}]){
    fixture={slot,il:30,rar:3,...extra};
    for(let i=0;i<100;i++)assert.equal(makeGear().km222,undefined);
  }
 }
}
fixture={slot:'armor',il:30,rar:3};for(let i=0;i<500;i++){assert.equal(makeMythic().km222,undefined);assert.equal(makeChase().km222,undefined);}
assert.equal(seen.size,160);console.log(JSON.stringify(matrix));
"""
import json
run = subprocess.run(['node','-'],input=check+src+checks+'\nconsole.log(JSON.stringify([...GEARBASE222.keys()]));',text=True,capture_output=True,check=True)
lines=run.stdout.splitlines(); collisions=set(json.loads(lines[-1]))&set(old)
assert not collisions,collisions
print(lines[0])
