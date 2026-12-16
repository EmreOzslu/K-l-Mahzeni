import assert from 'node:assert/strict';
import {ashHaskPhase016 as phase} from './hask-rhythm.mjs';
assert.deepEqual(['ready','wind','open'].map(x=>phase(x,true)),['Yaklaşıyor','Darbeye hazırlanıyor','Açık verdi']);
assert.deepEqual(['ready','wind','open'].map(x=>phase(x,false)),['Closing in','Winding up','Open to punish']);
console.log('PASS Hask three stage labels in Turkish and English');
