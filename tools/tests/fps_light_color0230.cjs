const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'../..'),THREE=require(path.join(root,'vendor/three-r147/build/three.min.js'));
const src=fs.readFileSync(path.join(root,'src/js/cekirdek/03_engine.js'),'utf8'),a=src.indexOf('const LIGHT_COLORS277='),b=src.indexOf('function rankLights277(',a);
assert(a>0&&b>a);const make=()=>new Function('THREE',src.slice(a,b)+';return {set:lightColor277,clear(){LIGHT_COLORS277.length=0;}}')(THREE);
const eq=(x,y)=>assert.deepStrictEqual([x.r,x.g,x.b],[y.r,y.g,y.b]);const oldMode=THREE.ColorManagement.legacyMode,originalSet=THREE.Color.prototype.setHex,originalConvert=THREE.ColorManagement.toWorkingColorSpace;
let calls=0,custom=0;THREE.Color.prototype.setHex=function(...args){calls++;return originalSet.apply(this,args);};
try{const f=make(),externalColor=new THREE.Color(0xabc),ls=Array.from({length:5},()=>new THREE.PointLight(0,0,8.5,2)),refs=ls.map(()=>new THREE.Color(0)),colors=[0xff9020,0x888888,0x3377ff,0xb55fff,0xefff70];
 let cases=0,oldCalls=0,newCalls=0;
 for(const mode of [true,false]){THREE.ColorManagement.legacyMode=mode;f.clear();calls=0;for(let frame=0;frame<600;frame++)for(let i=0;i<ls.length;i++){let h=colors[(i+(frame%71===0?1:0))%5];if(frame%43===0){ls[i].color.copy(externalColor);refs[i].copy(ls[i].color);}if(frame%103===0){ls[i].color.r=-0;refs[i].r=-0;}
  originalSet.call(refs[i],h);oldCalls++;f.set(ls[i],h,i);eq(ls[i].color,refs[i]);cases++;if(frame===299&&i===4)THREE.ColorManagement.legacyMode=!mode;
 }newCalls+=calls;}
 // Reference must invalidate on a replaced color object, conversion and a custom instance method.
 const l=ls[0],r=refs[0];f.set(l,0x123456,0);l.color=new THREE.Color(0);originalSet.call(r,0x123456);f.set(l,0x123456,0);eq(l.color,r);
 THREE.ColorManagement.toWorkingColorSpace=function(...args){return originalConvert.apply(this,args);};f.set(l,0x123456,0);eq(l.color,r);
 const c=l.color;c.setHex=function(h){custom++;return originalSet.call(this,h);};for(let i=0;i<5;i++)f.set(l,0x123456,0);assert.equal(custom,5);delete c.setHex;
 for(const h of [NaN,Infinity,-Infinity,-0,0,0xffffff,1e30,'16711680']){originalSet.call(r,h);f.set(l,h,0);eq(l.color,r);cases++;}
 assert.ok(newCalls<oldCalls/5,{newCalls,oldCalls});console.log(JSON.stringify({cases,oldCalls,newCalls,custom}));
}finally{THREE.Color.prototype.setHex=originalSet;THREE.ColorManagement.toWorkingColorSpace=originalConvert;THREE.ColorManagement.legacyMode=oldMode;}
