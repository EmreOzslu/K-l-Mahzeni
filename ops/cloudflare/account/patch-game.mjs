import fs from 'node:fs';
const brorestGame=fs.readFileSync(new URL('./brorest-game.js',import.meta.url),'utf8');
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
s=s.replace(start[0],start[0]+'<span id="kmBrorest" style="position:fixed;top:max(12px,env(safe-area-inset-top));left:max(12px,env(safe-area-inset-left));z-index:7;margin:0;padding:5px 8px;border:1px solid #ffffff26;border-radius:4px;background:#121514dd;color:#ded6bf;font:600 10px/1.2 system-ui,sans-serif;letter-spacing:.09em;pointer-events:none">SUNUCU · BROREST</span>');

// Split out a cosmetic-only remote store in the generated beta game.
// Existing party code continues using the default store, including co-op combat.
for(const [a,b] of [
 ['function netPS(p,m){if(m.i===NET.pid)return;let r=NET.remote[m.i];','function netPS(p,m,rs=NET.remote){if(m.i===NET.pid)return;let r=rs[m.i];'],
 ['if(!r){r=NET.remote[m.i]={i:m.i,','if(!r){r=rs[m.i]={i:m.i,'],
 ["setTimeout(()=>renderPanelIf('net'),50);","if(rs===NET.remote)setTimeout(()=>renderPanelIf('net'),50);"],
 ['function dropRemote(i){const r=NET.remote[i];','function dropRemote(i,rs=NET.remote){const r=rs[i];'],
 ['if(r.el)r.el.remove();delete NET.remote[i];}','if(r.el)r.el.remove();delete rs[i];}'],
 ['function updateRemotes(dt){const zk=zoneKey();for(const k in NET.remote){const r=NET.remote[k];','function updateRemotes(dt,rs=NET.remote){const zk=zoneKey();for(const k in rs){const r=rs[k];'],
 ['function nearestPlayerFor(e){','const brorestRender=updateRemotes,brorestReceive=netPS,brorestDrop=dropRemote;\nfunction nearestPlayerFor(e){']
]){
 if(s.split(a).length!==2)throw new Error('Brorest game hook changed: '+a);
 s=s.replace(a,b);
}
// slotKey, SLOT and MODE are private to the enclosing game bundle.
const endGame=once(/\n\}\)\(\);\s*<\/script>\s*<\/body>/i,'final game closure');
s=s.replace(endGame[0],`
if (!window.__kmVerifiedSaveScope) throw new Error('Missing verified save scope');
// Move only after 73_front has established its menu wrapper.
const roomLabel=document.getElementById('kmBrorest');
if(roomLabel)document.getElementById('startO').appendChild(roomLabel);
Object.defineProperty(window, '__kmCloudSaveGame', {value:Object.freeze({
 keyForSlot:i=>slotKey(i), selected:()=>SLOT, inPlay:()=>MODE==='play',
 refresh:()=>{if(MODE!=='play')showTitle(true);}
})});
`+brorestGame+endGame[0]);
s=s.replace(body[0],'<script src="/gameplay-save.mjs" type="module"></script>'+body[0]);
fs.writeFileSync(output,s,{flag:'wx'});

