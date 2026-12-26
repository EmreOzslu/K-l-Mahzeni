// Never instrument the real checkout: use the isolated p3 pilot copy.
// Derive exact week/score range from production function boundaries, not hard-coded old line offsets.
import {readFileSync} from 'node:fs';
const source='ops/cloudflare/account/weekly1055.mjs';
const lines=readFileSync(source,'utf8').split('\n');
const start=lines.findIndex(x=>x.startsWith('export function week1055('));
const score=lines.findIndex(x=>x.startsWith('export function score1055('));
const end=lines.findIndex(x=>x.startsWith('function mulberry('));
if(start<0||score<=start||end<=score||end-start>30)throw Error('Weekly pure function boundary changed; review mutation scope');
export default {
 mutate:[source+':'+(start+1)+'-'+end],
 plugins:['@stryker-mutator/vitest-runner'],
 testRunner:'vitest',vitest:{configFile:'tools/repo_excellence/p3_vitest.config.mjs'},
 coverageAnalysis:'perTest',inPlace:false,concurrency:2,
 reporters:['clear-text','json'],
 jsonReporter:{fileName:'reports/p3-mutation.json'},
 timeoutMS:12000,thresholds:{high:90,low:70,break:70},
};
