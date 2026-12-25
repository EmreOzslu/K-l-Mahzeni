/* 1015: exact old/new repair using the real source block and Three r147. */
const assert=require('assert'),fs=require('fs'),vm=require('vm'),path=require('path');
const root=path.resolve(__dirname,'../..'),read=f=>fs.readFileSync(path.join(root,f),'utf8');
const src=read('src/js/x/1015_saglik.js'),three=read('vendor/three-r147/build/three.min.js');
const block=s=>s.slice(s.indexOf(' const DUG='),s.indexOf(' /* --- kopan kafa --- */'));
const old=src.replace('k,o.parent,4*(Math.abs(s.x)+Math.abs(s.y)+Math.abs(s.z))+.5);','k,o.parent,0);').replace('<=L[i+9]','<=4*(Math.abs(L[i+4])+Math.abs(L[i+5])+Math.abs(L[i+6]))+.5');
assert.notStrictEqual(block(old),block(src));
function realm(s){
 const c=vm.createContext({console,performance});
 vm.runInContext(three,c);
 vm.runInContext(`const scene=new THREE.Scene(),DEB=[],S={onarim:0,son:[]},KOP=['armL','armR','head'];
 function yaz(e,ad){S.onarim++;if(S.son.length<12)S.son.push(e.t+' '+ad);}
 ${block(s)}
 const E=[];for(let j=0;j<67;j++){
 const root=new THREE.Group(),r={root},e={rig:r,x:j/5,z:j/7,t:'type'+j,dead:0,gone:0};scene.add(root);
 for(let i=0;i<DUG.length;i++){const o=new THREE.Object3D();o.position.set(i/12,i/15,i/16);o.scale.set(1+j/13,1+i/17,1);root.add(o);r[DUG[i]]=o;}
 if(j%7===0)r.B760={N:r};E.push(e);yokla(e);}
 const snap=()=>E.map(e=>{const r=e.rig;return [e.dead,e.gone,r.root.position.toArray(),r.root.scale.toArray(),DUG.map(k=>{const o=r[k];return [o.position.toArray(),o.rotation.toArray(),o.scale.toArray(),o.visible,!o.parent?'null':o.parent===scene?'scene':o.parent===r.root?'root':'other']})]});
 `,c);return c;
}
const A=realm(old),B=realm(src),run=(c,code)=>vm.runInContext(code,c);
function eq(code,name){const a=run(A,code),b=run(B,code);assert.strictEqual(a,b,name);}
const snapshot='JSON.stringify({s:snap(),r:S,deb:DEB.map(d=>d.m.type)},(k,v)=>typeof v==="number"&&!Number.isFinite(v)?String(v):v)';
for(let k=0;k<17;k++){
 const change=`for(let j=0;j<E.length;j++){const e=E[j],r=e.rig,L=r.b1015,i=((j+${k})%DUG.length)*10,o=L[i],sl=4*(Math.abs(L[i+4])+Math.abs(L[i+5])+Math.abs(L[i+6]))+.5;S.son.length=0;
 switch(${k}){
 case 0:o.scale.set(sl,0,0);break;case 1:o.scale.set(sl+Number.EPSILON*sl,0,0);break;
 case 2:o.scale.set(-sl,0,0);break;case 3:o.scale.set(Infinity,0,0);break;case 4:o.scale.set(NaN,1,1);break;
 case 5:o.scale.set(0,0,0);break;case 6:o.position.x=L[i+1]+3;break;case 7:o.position.x=L[i+1]+2.99999999;break;
 case 8:o.position.y=NaN;break;case 9:o.rotation.x=Infinity;break;case 10:r.root.position.x=NaN;break;
 case 11:r.root.scale.y=Infinity;break;case 12:if(r.B760){scene.add(o);DEB.push({m:o});}break;
 case 13:if(r.B760){o.removeFromParent();DEB.push({m:o});}break;
 case 14:if(r.B760){e.dead=1;r.head.visible=false;r.head.scale.setScalar(1);}break;
 case 15:e.dead=0;break;case 16:r.root.scale.set(1,1,1);break;
 }yokla(e);}${snapshot}`;
 eq(change,'repair '+k);
}
console.log('1015 cache: 67 rigs × 17 repair cases exact including detach, death, threshold and nonfinite values');
