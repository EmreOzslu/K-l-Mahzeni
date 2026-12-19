'use strict';
// CPU/RAF attribution regression: no real browser, GPU timer, or FPS claim.
const assert = require('node:assert/strict');
const {readFileSync} = require('node:fs');
const {resolve} = require('node:path');
const src = readFileSync(process.argv[2] || resolve(__dirname,'../../src/js/x/632_kare_olcum.js'),'utf8');
function collect(code) {
  return new Function(`
    let window={},location={search:''},MODE='play',Z={kind:'dungeon',floor:1},draw=false,performance={now:()=>0};
    const renderer={info:{memory:{}},getContext(){return {}}};
    let addEventListener=()=>{},removeEventListener=()=>{},render=()=>{},updatePlayer=()=>{},loop=t=>{updatePlayer();if(draw)render()};
    ${code}
    window.KO632.start({stage:'native-module'});
    render();              // Covered draw done outside loop; not a sampled play frame.
    loop(10);loop(26);     // Scheduled RAFs without play draws.
    draw=true;
    loop(42);loop(58);     // Exactly two play draws, 16 ms apart.
    const v=window.KO632.report();
    return [v.kareSayisi,v.asamalar[0].aralik];
  `)();
}
const [count,gaps]=collect(src);
assert.equal(count,2,'only actual play draws belong to measured frame intervals');
assert.equal(gaps.p50,16);
assert.equal(gaps.p95,16);
console.log('PASS: covered out-of-loop draw + skipped RAFs cannot inflate active draw count or interval.');
