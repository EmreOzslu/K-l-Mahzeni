import fs from 'node:fs';
const [input,output]=process.argv.slice(2);if(!input||!output||input===output)throw new Error('Usage: node patch-game.mjs original.html candidate.html');
let s=fs.readFileSync(input,'utf8');
const once=(re,label)=>{const n=[...s.matchAll(new RegExp(re.source,re.flags.includes('g')?re.flags:re.flags+'g'))];if(n.length!==1)throw new Error(label+' occurred '+n.length+' times');return n[0];};
const head=once(/<head\s*>/i,'head');const body=once(/<\/body>/i,'body end');
if(/<script\b/i.test(s.slice(0,head.index+head[0].length)))throw new Error('Game script before save scoping bootstrap');
for(const [search,label] of [[/\bfunction slotKey\(i\)/,'slotKey'],[/\bfunction showTitle\(/,'showTitle'],[/\bMODE='title'/,'title state'],[/\bid="bCont"/,'continue button']])if(!search.test(s))throw new Error('Missing '+label);
const before='<!--KM_PRIVATE_SAVE_BOOTSTRAP-->';
if(s.includes(before))throw new Error('Already integrated');
// Disable the legacy account subsystem before it can inspect an isolated
// partition or send data. This modifies only the beta build.
const cfg=once(/const FB5=\{apiKey:'[^']*',projectId:'[^']*'\};/,'legacy Firebase configuration');
s=s.replace(cfg[0],"const FB5={apiKey:'',projectId:''};");
s=s.replace(head[0],head[0]+before);
// Brorest is a display name only: never use it as an account or save key.
const start=once(/<div class="ov" id="startO">\s*<div>/,'main menu');
s=s.replace(start[0],start[0]+'<p id="kmBrorest" style="margin:0 auto 10px;color:#d5b67a;font:600 12px system-ui,sans-serif;letter-spacing:.13em">SUNUCU / SERVER · BROREST</p>');

// slotKey, SLOT and MODE are private to the enclosing game bundle.
const endGame=once(/\n\}\)\(\);\s*<\/script>\s*<\/body>/i,'final game closure');
s=s.replace(endGame[0],`
if (!window.__kmVerifiedSaveScope) throw new Error('Missing verified save scope');
const brorest=document.getElementById('kmBrorest'),front=document.querySelector('#startO .fr5logo');
if(brorest&&front)front.before(brorest);
Object.defineProperty(window, '__kmCloudSaveGame', {value:Object.freeze({
 keyForSlot:i=>slotKey(i), selected:()=>SLOT, inPlay:()=>MODE==='play',
 refresh:()=>{if(MODE!=='play')showTitle(true);}
})});
`+endGame[0]);
s=s.replace(body[0],'<script src="/gameplay-save.mjs" type="module"></script>'+body[0]);
fs.writeFileSync(output,s,{flag:'wx'});
