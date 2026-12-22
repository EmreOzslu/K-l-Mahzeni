const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const s=fs.readFileSync(path.join(__dirname,'../../src/js/x/138_kilit.js'),'utf8');
assert.match(s,/uniform float hiAA/);
assert.match(s,/rad<=3\.21/);
assert.match(s,/hiAA:\{value:AA10\?1:0\}/);
assert.match(s,/defines:\{LIN:1,AAF:1\}/);
console.log('340: DPR≈2 uses existing mobile edge pass only on AA-enabled profile');
