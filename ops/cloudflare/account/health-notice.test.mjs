import assert from 'node:assert/strict';
import {patchHealthNotice} from './health-notice.mjs';
const prior=" const mobileWarning=visibleWarning&&typeof HMODE!=='undefined'&&HMODE==='mob',critical=mobileWarning&&hpFrac<=.15;\n setT('#mbH em',critical?T16('KRİTİK','CRITICAL'):visibleWarning?T16('CAN AZ','LOW HP'):T16('CAN','LIFE'));\n if(mobileWarning||HC['#hpAlert582t'])setT('#hpAlert582',mobileWarning?(critical?T16('Can kritik seviyede.','Health is critical.'):T16('Can az.','Health is low.')):'');\n const lifeBar=$('#mbH');\n lifeBar.classList.toggle('uyari395',visibleWarning);lifeBar.classList.toggle('critical582',critical);";
const game='<head></head>'+prior;
const output=patchHealthNotice(game);
assert.throws(()=>patchHealthNotice(output));
assert.throws(()=>patchHealthNotice(game+prior));
assert.throws(()=>patchHealthNotice(prior));
assert.match(output,/prefers-reduced-motion:reduce/);
assert.match(output,/outline:2px dashed/);
const js=output.slice(output.indexOf('</head>')+7);
const tick=new Function('visibleWarning','hpFrac','T16','setT','$',js);
for(const mode of ['mob','pc'])for(const lang of [0,1]){
 let data=new Map(),calls=new Map();
 const $=key=>({classList:{toggle:(name,on)=>data.set(key+' '+name,on)}});
 function check(hp,dead,expected,critical){
  tick(hp<.35&&!dead,hp,(...v)=>v[lang],(k,v)=>calls.set(k,v),$);
  assert.equal(calls.get('#oH em'),expected[lang],mode);
  assert.equal(calls.get('#mbH em'),expected[lang],mode);
  assert.equal(data.get('#oH ashHealthCritical'),critical);
  assert.equal(data.get('#mbH critical582'),critical);
  assert.equal(Boolean(calls.get('#hpAlert582')),hp<.35&&!dead);
 }
 for(const [hp,dead,n,c] of [[.7,false,['CAN','LIFE'],false],[.35,false,['CAN','LIFE'],false],[.349,false,['CAN AZ','LOW HP'],false],[.151,false,['CAN AZ','LOW HP'],false],[.15,false,['KRİTİK','CRITICAL'],true],[.05,false,['KRİTİK','CRITICAL'],true],[0,true,['CAN','LIFE'],false],[1,false,['CAN','LIFE'],false]])check(hp,dead,n,c);
}
console.log('32 threshold, locale and repeated HUD states; strict patch and reduced motion CSS passed');
