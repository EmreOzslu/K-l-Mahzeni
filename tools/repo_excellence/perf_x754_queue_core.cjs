'use strict';
const fs=require('node:fs');
function sourceParts(path){
 const s=fs.readFileSync(path,'utf8');
 const cut=(a,b)=>{const i=s.indexOf(a),j=s.indexOf(b,i);if(i<0||j<=i)throw Error('missing source '+a);return s.slice(i,j);};
 const core=cut('function gordum(){',' if(AK){\n');
 const texture=cut('const surum=t=>',' function dokular()')+'\n'+cut('function dokuIs754(t){','\n /* kuşan');
 const scene=cut('function sahnede(o){','\n function gecTik');
 const listeners=s.split('\n').filter(x=>x.includes("renderer.domElement.addEventListener('webglcontext")&&x.includes('754')||x.includes("renderer.domElement.addEventListener('webglcontextlost',bosalt)")).map(x=>x.trim());
 // The binding pair lives inside PIN754; independent ownership listeners
 // (if present) live inside AK. Use exact source lines, not a reimplementation.
 const pin=listeners.filter(x=>x.includes('bosalt'));const own=listeners.filter(x=>!x.includes('bosalt'));
 return {core,texture,scene,pin,own};
}
function makeFactory(parts){
 return new Function('THREE','renderer','scene','S','GFX69','PIN754','AK','hooks',parts.texture+'\n'+parts.scene+'\n'+parts.core+'\n'+
  "let Z=hooks.zone,FPS17={lights:[]},TS=new THREE.Scene(),camera=new THREE.PerspectiveCamera(),PSC=null;const lights17=()=>[];const bosalt=hooks.bosalt,bindProgram754=hooks.bindProgram754,shaderExt754=hooks.shaderExt754;"+
  'if(PIN754){'+parts.pin.join('\n')+'}if(AK){'+parts.own.join('\n')+'}\n'+
  "return {gordum,artim,birIs,kuyTemiz754,zone:z=>Z=z,state:()=>({n:S.kuy.length,queue:S.kuy.map(o=>o.name),tex:kuyTex754.size,nodes:kuyNes754.size,mats:kuyMat754.size,zone:!!kuyZ754,warm:S.sicak.has(Z)})};");
}
module.exports={sourceParts,makeFactory};
