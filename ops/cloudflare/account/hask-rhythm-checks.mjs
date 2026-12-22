import assert from 'node:assert/strict';
import {ashHaskPhase016 as phase} from './hask-rhythm.mjs';
assert.deepEqual(['ready','wind','open'].map(x=>phase(x,true)),['Yaklaşıyor','Darbeye hazırlanıyor','Açık verdi']);
assert.deepEqual(['ready','wind','open'].map(x=>phase(x,false)),['Closing in','Winding up','Open to punish']);
console.log('PASS Hask three stage labels in Turkish and English');
for(const [kind,tr,en] of [
 ['rift','Düz darbe · yana kaç','Line strike · dodge sideways'],
 ['sweep','Süpürme · önünden çekil','Sweep · clear the front'],
 ['bell','Halka · çizgiden ayrıl','Ring · leave the band'],
 ['ash','Kül damgası · bölgeden çık','Ash mark · leave the circle']
]){
 assert.equal(phase('wind',true,kind),tr);
 assert.equal(phase('wind',false,kind),en);
 assert.equal(phase('open',true,kind),'Açık verdi');
}
assert.equal(phase('wind',true,null),'Darbeye hazırlanıyor');
assert.equal(phase('wind',true,'unknown'),'Darbeye hazırlanıyor');
console.log('PASS shape-specific cues, bilingual fallback and recovery');
