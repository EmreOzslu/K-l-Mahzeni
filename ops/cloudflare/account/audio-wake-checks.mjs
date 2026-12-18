import fs from 'node:fs';

function verify(src){
 const ok=(v,m)=>{if(!v)throw Error(m);};
 function fixture(){
  let time=1000,id=0,syncs=0,saves=0;
  const jobs=new Map(),body={},browser={};
  const doc={hidden:false,addEventListener(k,f){body[k]=f;}}, settings={sound:true},net={on:false};
  const a={ctx:null,gate:{gain:{value:1}}};
  function makeContext(state){const c={state,resumes:0,suspends:0,resume(){this.resumes++;return new Promise(()=>{});},suspend(){this.suspends++;return new Promise(()=>{});}};a.ctx=c;return c;}
  const f=new Function('AU','document','SET','NET','landscapeBlock87','dmusSync','addEventListener','save','setTimeout','clearTimeout','performance',
   src+'\nreturn {wake:auWake,state:wake10};');
  const runtime=f(a,doc,settings,net,()=>false,()=>{syncs++;},(k,fn)=>{browser[k]=fn;},()=>{saves++;},
   (fn,ms)=>{jobs.set(++id,{fn,ms});return id;},n=>jobs.delete(n),{now:()=>time});
  return {a,doc,settings,makeContext,wake:runtime.wake,native:v=>{runtime.state.native=v;runtime.wake();},body,browser,
   get syncs(){return syncs;},get saves(){return saves;},advance(){const item=jobs.entries().next().value;if(!item)return false;
    jobs.delete(item[0]);time+=item[1].ms;item[1].fn();return true;}};
 }
 {
  const h=fixture(),c=h.makeContext('running');h.doc.hidden=true;h.body.visibilitychange();
  ok(c.suspends===1&&h.a.gate.gain.value===0&&h.saves===1,'mute immediately and save');
  h.doc.hidden=false;h.body.visibilitychange();
  ok(h.a.gate.gain.value===1&&h.syncs===1,'unresolved suspend must not block returning audio');
  c.state='suspended';h.wake();
  ok(c.resumes===1,'late suspended state starts resume');
  c.state='running';h.wake();
  ok(h.a.gate.gain.value===1&&h.syncs===2,'late suspend recovers');
 }
 {
  const h=fixture(),c=h.makeContext('interrupted');h.wake();
  let loops=0;while(h.advance()&&loops++<10){}
  ok(c.resumes===5,'bounded wake retries despite pending promises');
  h.browser.pointerdown({isTrusted:true,pointerType:'touch'});ok(c.resumes===5,'touch down is not activation');
  h.browser.pointerup({isTrusted:true,pointerType:'touch'});h.browser.touchend({isTrusted:true});
  ok(c.resumes===6,'real touch retries once even with pending wake');
  c.state='running';h.wake();ok(h.a.gate.gain.value===1&&h.syncs===1&&!h.advance(),'resume clears watchdog');
 }
 {
  const h=fixture(),c=h.makeContext('running');h.browser.pagehide();c.state='suspended';h.wake();
  h.browser.pageshow();ok(c.resumes===1&&h.a.gate.gain.value===0,'restored page retries');
  h.settings.sound=false;c.state='running';h.wake();ok(h.a.gate.gain.value===0&&h.syncs===0,'mute wins against late resume');
  h.settings.sound=true;h.native(true);h.browser.focus();ok(h.a.gate.gain.value===0,'native background remains muted');
  h.native(false);ok(h.a.gate.gain.value===1,'native foreground recovers');
 }
 {
  const h=fixture();h.browser.pageshow();ok(h.a.ctx===null,'no second context and no autoplay context created');
 }
}

verify(fs.readFileSync(new URL('./audio-wake.js',import.meta.url),'utf8'));
console.log('WebAudio tab, app background, interrupted, retry, trusted touch and mute tests passed.');
