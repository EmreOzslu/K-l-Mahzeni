/* Existing audio and accessibility controls: legacy settings, failed audio and reload. */
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=process.argv[2]||path.resolve(__dirname,'../..');
const read=p=>fs.readFileSync(path.join(root,p),'utf8');
const vol=read('src/js/ses/99v_vol10.js');
const a11yFull=read('src/js/arayuz/99zzz_a11y12.js');
const stop=a11yFull.indexOf('/* ---- devasa katlarda');assert(stop>0);
function boot(saved,{soundFail=false}={}){
 const calls=[],errors=[],listeners={},styles={},classes=new Set(),writes=[];
 const gain=()=>({gain:{setTargetAtTime(v,t,c){if(soundFail||!Number.isFinite(v))throw Error('audio device unavailable');calls.push([v,t,c]);}},connect(){},disconnect(){}});
 const doc={body:{style:{setProperty(k,v){styles[k]=String(v);}},classList:{toggle(k,on){on?classes.add(k):classes.delete(k);}}},head:{appendChild(){}},createElement(){return{};},addEventListener(k,f){(listeners[k]||=[]).push(f);}};
 const c=vm.createContext({SET:JSON.parse(JSON.stringify(saved)),P:null,AU:{ctx:{currentTime:2,createGain:gain},out:gain(),m:gain()},console:{warn(...v){errors.push(v.join(' '));}},document:doc,clamp:(v,a,b)=>Math.max(a,Math.min(b,v)),setInterval(){},setTimeout(){},addEventListener(){},critFlash(){},flashFx(){},optApply(){},saveSet(){writes.push(JSON.stringify(c.SET));},setHTML(){return '';}});
 vm.runInContext(vol,c);vm.runInContext(a11yFull.slice(0,stop),c);vm.runInContext('volBus10();a11yApply12()',c);
 const input=(k,val)=>{const target={dataset:{vol10:k},value:String(val),nextElementSibling:{textContent:''}};for(const f of listeners.input)f({target});return target.nextElementSibling.textContent;};
 const press=k=>{const el={dataset:{a1:k},closest:q=>q==='[data-a1]'?el:null};for(const f of listeners.click)f({target:el});return el.textContent;};
 return {c,calls,styles,classes,writes,errors,input,press,html:()=>c.setHTML()};
}
const corrupted=boot({musVol:'bad',sfxVol:2,fs12:'junk',tb12:100,nf12:'false',q:'high',cb109:'tri'});
assert.equal(corrupted.c.SET.musVol,.6);assert.equal(corrupted.c.SET.sfxVol,1);
assert.equal(corrupted.styles['--fs12'],'1');assert.equal(corrupted.styles['--tb12'],'1');
assert.equal(corrupted.classes.has('nf12'),false);assert.equal(corrupted.errors.length,0);
assert.equal(corrupted.c.SET.q,'high');assert.equal(corrupted.c.SET.cb109,'tri');
assert(corrupted.html().includes('%60')&&corrupted.html().includes('%100')&&!corrupted.html().includes('NaN'));
assert.equal(corrupted.writes.length,0,'boot must not overwrite stored preferences');
const muted=boot({musVol:0,sfxVol:'0',fs12:'1.15',tb12:1.25,nf12:true});
assert.equal(muted.c.SET.musVol,0);assert.equal(muted.c.SET.sfxVol,0);
assert.equal(muted.styles['--fs12'],'1.15');assert.equal(muted.styles['--tb12'],'1.25');assert.equal(muted.classes.has('nf12'),true);
assert.equal(muted.press('tb'),'130%');assert.equal(muted.press('nf'),'Kapalı');
assert.equal(muted.input('musVol',35),'%35');assert.equal(muted.input('sfxVol',0),'%0');
const before=muted.writes.length;muted.input('q',80);muted.input('sfxVol',-10);muted.input('musVol','NaN');assert.equal(muted.writes.length,before);
const restored=boot(JSON.parse(muted.writes.at(-1)));assert.equal(restored.c.SET.musVol,.35);assert.equal(restored.c.SET.sfxVol,0);assert.equal(restored.styles['--tb12'],'1.3');assert.equal(restored.classes.has('nf12'),false);
assert.equal(restored.calls[0][0],0);assert(Math.abs(restored.calls[1][0]-.119)<1e-10);
const interrupted=boot({musVol:.6,sfxVol:.8},{soundFail:true});assert.equal(interrupted.input('sfxVol',15),'%15');assert.equal(JSON.parse(interrupted.writes.at(-1)).sfxVol,.15,'audio failure must not prevent saving');
assert.equal(boot(JSON.parse(interrupted.writes.at(-1))).c.SET.sfxVol,.15);
console.log('PASS settings: corrupt legacy values, zero volume, 125% native preset, 130% cycle, flash toggle, slider/allowed scope, failed-audio persistence and reload.');
