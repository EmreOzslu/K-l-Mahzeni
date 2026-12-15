import fs from 'node:fs';
const audioWake=fs.readFileSync(new URL('./audio-wake.js',import.meta.url),'utf8');
const settingsHome=fs.readFileSync(new URL('./settings-home.js',import.meta.url),'utf8');
const firstFive=['floor1','floor2','middle','floor5'].map(name=>fs.readFileSync(new URL('./first-five/'+name+'.js',import.meta.url),'utf8')).join('\n');
// Authored early-floor beats reuse the existing seeded, host-authoritative plan.
const curatedFloors=[["if(chance(.75)){take(o);const kind=pick(['iki','uzak','zaman']);","if(z.floor===3||chance(.75)){take(o);const kind=pick(['iki','uzak','zaman']);"],["if(c.kar&&chance(.2+.35*gd)){","if(c.kar&&(z.floor===4||chance(.2+.35*gd))){"],["if(heavy&&chance(.25+.2*gd)){","if(z.floor!==4&&heavy&&chance(.25+.2*gd)){"],["else if(chance(.2+.15*gd)){const o=free(o=>o.a>=60)[0];","else if(z.floor===4||chance(.2+.15*gd)){const o=free(o=>o.a>=60)[0];"],["if(chance(.45)){const o=pick(L);const q=o&&edgeSpot(z,o.r);","if(z.floor===3||z.floor===4||chance(.45)){const o=pick(L);const q=o&&edgeSpot(z,o.r);"]];
const quietTown=fs.readFileSync(new URL('./quiet-town.js',import.meta.url),'utf8');
const quietMenu=fs.readFileSync(new URL('./quiet-menu.js',import.meta.url),'utf8');
const occlusionCutout=fs.readFileSync(new URL('./occlusion-cutout.js',import.meta.url),'utf8');
const townNeighborhoods=fs.readFileSync(new URL('./town-neighborhoods.js',import.meta.url),'utf8');
const sync=fs.readFileSync(new URL('./online-sync.js',import.meta.url),'utf8');
const partyQuality=fs.readFileSync(new URL('./party-quality.js',import.meta.url),'utf8');
const brorestGame=fs.readFileSync(new URL('./brorest-game.js',import.meta.url),'utf8');
const [input,output]=process.argv.slice(2);if(!input||!output||input===output)throw new Error('Usage: node patch-game.mjs original.html candidate.html');
let s=fs.readFileSync(input,'utf8');
const once=(re,label)=>{const n=[...s.matchAll(new RegExp(re.source,re.flags.includes('g')?re.flags:re.flags+'g'))];if(n.length!==1)throw new Error(label+' occurred '+n.length+' times');return n[0];};
// Replace only the WebAudio lifecycle. Keep the game's graph, volume and track state.
const oldWake=once(/const wake10=\{page:false,native:false,job:null,retry:0,attempts:0\};[\s\S]*?(?=\/\* ---------- boot ---------- \*\/)/,'WebAudio lifecycle');
s=s.replace(oldWake[0],()=>audioWake+'\n');
const head=once(/<head\s*>/i,'head');const body=once(/<\/body>/i,'body end');
if(/<script\b/i.test(s.slice(0,head.index+head[0].length)))throw new Error('Game script before save scoping bootstrap');
for(const [search,label] of [[/\bfunction slotKey\(i\)/,'slotKey'],[/\bfunction showTitle\(/,'showTitle'],[/\bMODE='title'/,'title state'],[/\bid="bCont"/,'continue button']])if(!search.test(s))throw new Error('Missing '+label);

const xpPlaque=once(/<b id="lvN"><\/b><small id="lvC"><\/small><small id="lvS"><\/small><div id="pXp"><i><\/i><\/div>/,'character EXP rail');
s=s.replace(xpPlaque[0],'<b id="lvN"></b><div id="pXp" role="progressbar" aria-label="EXP" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><i></i></div><small id="lvC"></small><small id="lvS"></small>');
const xpFill=once(/setS\('#pXp i','width',xf\);/,'existing EXP percentage');
s=s.replace(xpFill[0],()=>xpFill[0]+"const xpPlaque=$('#pXp'),xpShown=String(Math.max(0,Math.min(100,Number.parseFloat(xf)||0)));if(xpPlaque&&xpPlaque.getAttribute('aria-valuenow')!==xpShown)xpPlaque.setAttribute('aria-valuenow',xpShown);");
const xpStyles='<style id="ashXpPlaque">html body #hud #plate #pTx #pXp{display:block!important;position:relative!important;inset:auto!important;flex:none!important;align-self:flex-start!important;box-sizing:border-box!important;width:clamp(56px,8vw,96px)!important;max-width:100%!important;height:2px!important;min-height:0!important;margin:2px 0 3px!important;border:0!important;border-radius:2px!important;overflow:hidden!important;background:#a88c5c52!important;box-shadow:none!important;pointer-events:none}html body #hud #plate #pXp i{display:block!important;height:100%!important;max-width:100%!important;border-radius:inherit;background:linear-gradient(90deg,#8e6536,#e3c78f)!important;box-shadow:none!important}html body #hud #plate.god #pXp i{background:linear-gradient(90deg,#6a967e,#d0e1b5)!important}</style>';
const before='<!--KM_PRIVATE_SAVE_BOOTSTRAP-->';
if(s.includes(before))throw new Error('Already integrated');
// Disable the legacy account subsystem before it can inspect an isolated
// partition or send data. This modifies only the beta build.
const cfg=once(/const FB5=\{apiKey:'[^']*',projectId:'[^']*'\};/,'legacy Firebase configuration');
s=s.replace(cfg[0],"const FB5={apiKey:'',projectId:''};");
s=s.replace(head[0],head[0]+before+xpStyles+
 '<style id="kmMobileAutoTip">#labels .kmNpcName:not(.pl){filter:opacity(.8);transform-origin:50% 100%;}#labels .kmDistrictGuide{background:#18140eed!important;border:1px solid #9c83566b;border-inline-start:3px solid var(--kmDistrictTone,#aa8c5d);padding:4px 7px!important;border-radius:3px;color:#f5e8ca!important;line-height:1.25;text-shadow:0 1px 3px #000}#labels .kmDistrictGuide span{color:#e0c998!important}html body:is(.mob,.hud-mob) #xtip#xtip{display:none!important;pointer-events:none!important}@media (hover:none) and (pointer:coarse){html body #xtip#xtip{display:none!important;pointer-events:none!important}}</style>');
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

// Hooks are exact by design: a moved game path fails packaging rather than
// deploying a mixed party/presence protocol silently.
for(const [a,b] of [
 ["r.via=p;snapPush(r,m);", "if(r.zk&&r.zk!==m.zk){r.buf=[];r.ts18=null;r.off18=null;r.jit18=null;r.la=null;r.va0='';r.ashMT=null;r.ashPose=null;r.ashFxId=null;remReset(r);}\n r.via=p;snapPush(r,m);"],
 ["if(m.ro>0&&!(r.rl>0)&&!r.rlDone){r.rl=.34*(1-m.ro);}if(!(m.ro>0))r.rlDone=0;", "AshSync.accept(r,m);r.rl=0;"],
 ["const sig=r.lkS||(m.c+'|'+m.q);", "const sig=m.c+'|'+(r.lkS||m.q);"],
 ["if(!r.rig||now-(r.rb||0)>700){r.sig=sig;r.rb=now;netBuildRemote(r,m);}","if(!r.rig||now-(r.rb||0)>700){r.rb=now;netBuildRemote(r,m);if(r.rig)r.sig=sig;}"],
 ["const far=here&&P&&Math.hypot(r.x-P.x,r.z-P.z)>30;", "const far=here&&P&&!AshSync.within(Math.hypot(r.tx-P.x,r.tz-P.z),!!r.rig?.root.visible,rs===NET.remote);"],
 ["else if(B.rotation.x&&!(r.ty>.05)){B.rotation.x=0;}", "else if(B.rotation.x&&!(r.ty>.05)){B.rotation.x=0;}AshSync.motion(r,dt);"],
 ["const[sx,sy,v]=toScreen(r.x,2.3+(r.y||0),r.z);", "if(!far&&here)AshSync.render(r,dt);\n  const[sx,sy,v]=toScreen(r.x,2.3+(r.y||0),r.z);if(!v&&r.el)r.el.style.display='none';"],
 ["d:P.act?(P.actDur||.45):0,zk:zoneKey(),n:P.name,l:P.lvl,c:P.cls,q:eqSig(),my:P.mythic?1:0,dead:P.dead?1:0};bcast(pm,true);","d:P.act?(P.actDur||.45):0,zk:zoneKey(),n:P.name,l:P.lvl,c:P.cls,q:eqSig(),my:P.mythic?1:0,dead:P.dead?1:0};\n  const pair=NET.peers.some(p=>p.open),ph=AshSync.source(P,pm.zk,pair);if(pair)Object.assign(pm,ph);\n  const edge=pair&&(NET.ashMotion!==ph.mt[0]||NET.ashZone!==pm.zk||NET.ashAct!==pm.as);\n  NET.ashMotion=ph.mt[0];NET.ashZone=pm.zk;NET.ashAct=pm.as;if(edge){pm.ashKey=1;if(!pm.lk)pm.lk=netLook();}bcast(pm,!edge);"],
 ["bcast(m,m.k==='ps',p);", "bcast(m,m.k==='ps'&&!m.ashKey,p);"],
 ["now-NET.remote[k].t>8000","now-NET.remote[k].t>14000"],
 ["if(c&&c.readyState==='open')try{c.send(typeof m==='string'?m:JSON.stringify(m));}","if(c&&c.readyState==='open'&&(!un||c.bufferedAmount<24576))try{c.send(typeof m==='string'?m:JSON.stringify(m));}"]
]){
 if(s.split(a).length!==2)throw new Error('AshSync game hook changed: '+a);
 s=s.replace(a,b);
}
// The blue first-encounter card is disabled on touch layouts, not the codex,
 // guided opening sequence, interaction notices or combat warnings.
const tip=once(/function tip\(k,t\)\{/,'blue first-encounter hint');
s=s.replace(tip[0],tip[0]+"if(document.body.classList.contains('mob')||document.body.classList.contains('hud-mob')||matchMedia('(hover:none) and (pointer:coarse)').matches)return;");
for(const [a,b] of [
 ['function signTex21(){if(SIGN21)return SIGN21;', 'function signTex21(){return kmTownSignAtlas()||unusedSignTex21();}\nfunction unusedSignTex21(){if(SIGN21)return SIGN21;'],
 ['const hw=.48,hh=.48,y=2.55','const hw=1.06,hh=.39,y=2.55'],
 ['uv.push(...U[k]);nor.push(sn*face,0,c*face);','uv.push(...U[face>0?k:[1,0,3,2][k]]);nor.push(sn*face,0,c*face);'],
 ["L.el.className='lbl npc';L.el.innerHTML=esc(L.t)", "L.el.className='lbl npc';if(L.kmGuide){L.el.classList.add('kmDistrictGuide');L.el.style.setProperty('--kmDistrictTone',L.kmTone);}else if(kmIsNpcName(Z,L)){L.el.classList.add('kmNpcName');}L.el.innerHTML=esc(L.t)"]
]){
 if(s.split(a).length!==2)throw new Error('Town signage hook changed: '+a);
 s=s.replace(a,b);
}
for(const [a,b] of [
 ['function updateLabels(){if(!Z)return;const used=labelXY08;', 'function updateLabels(){if(!Z)return;quietTown.select(Z,P);const used=labelXY08;'],
 ['for(const L of Z.labels){if(!L.el){', 'for(const L of Z.labels){if(!quietTown.show(Z,L)){if(L.el)labelShow08(L.el,false);continue;}if(!L.el){']
]){
 if(s.split(a).length!==2)throw new Error('Local town labels hook changed: '+a);
 s=s.replace(a,b);
}
for(const [draft,authored] of curatedFloors){
 if(s.split(draft).length!==2)throw new Error('First-five planner hook changed: '+draft);
 s=s.replace(draft,authored);
}
const safeFour=once(/if\(p\.safe\)safe268\(z\);if\(p\.donum\)donum268\(z\);/,'fourth-floor safe room');
s=s.replace(safeFour[0],'if(p.safe||n===4)safe268(z);if(p.donum)donum268(z);');
const oldDrawer="b.setAttribute('aria-label','Menü');b.textContent='☰';\n  b.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();drwToggle10();});";
if(s.split(oldDrawer).length!==2)throw new Error('HUD drawer entry changed');
s=s.replace(oldDrawer,()=>"b.setAttribute('aria-label',T16('Menü','Menu'));b.type='button';b.innerHTML='<svg class=\"m81\" viewBox=\"0 0 16 16\" width=\"16\" height=\"16\" aria-hidden=\"true\"><path d=\"M2.5 4h11M2.5 8h11M2.5 12h11\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\"/></svg>';\n  const label=document.createElement('span');label.className='ashDrawerLabel';label.setAttribute('aria-hidden','true');label.textContent=T16('Menü','Menu');b.append(label);\n  b.addEventListener('pointerdown',e=>e.stopPropagation());\n  b.addEventListener('click',e=>{e.stopPropagation();drwToggle10();});");
const oldHome=once(/const up=\(\)=>b\.classList\.toggle\('on',PANEL==='set'\);/,'panel home visibility');
s=s.replace(oldHome[0],"const up=()=>b.classList.toggle('on',PANEL==='set'||(PANEL==='x'&&XK==='hub26'));");
const labelMove=once(/function labelPlace08\(el,x,y\)\{[^\n]+?\s*;\}/,'stable nameplate positioning');
s=s.replace(labelMove[0],labelMove[0].replace('translate(-50%,-100%)`','translate(-50%,-100%)`+(el.classList.contains("kmNpcName")?" scale(.8)":"")'));
// Replace only the legacy obstruction aura; combat auras and rings are untouched.
const oldAura=once(/\/\* Emre 2026-12-10: karakter bir nesnenin arkasında kalınca aura[\s\S]*?s\.position\.set\(P\.x\+v\.x,1\.05\+v\.y,P\.z\+v\.z\);\}catch\(e\)\{\}\}\);/,'legacy obstruction aura');
s=s.replace(oldAura[0],'');
// slotKey, SLOT and MODE are private to the enclosing game bundle.
const endGame=once(/\n\}\)\(\);\s*<\/script>\s*<\/body>/i,'final game closure');
s=s.replace(endGame[0],`
function kmIsNpcName(z,l){
 const name=String(l.t||'').trim();
 if(!name||l.kmGuide||name.startsWith('Işınlanma Taşı')||name.startsWith('Teleport Stone'))return false;
 return z.inter.some(it=>{
  if(!['npc','npc2','npc3','selvi'].includes(it.kind)||Math.abs(it.x-l.x)>.9||Math.abs(it.z-l.z)>.9)return false;
  const key=String(it.label||'').split(' · ')[0].trim();
  return key.length>=3&&(name===key||name.includes(key)||key.includes(name));
 });
}
if (!window.__kmVerifiedSaveScope) throw new Error('Missing verified save scope');
// Move only after 73_front has established its menu wrapper.
const roomLabel=document.getElementById('kmBrorest');
if(roomLabel)document.getElementById('startO').appendChild(roomLabel);
Object.defineProperty(window, '__kmCloudSaveGame', {value:Object.freeze({
 keyForSlot:i=>slotKey(i), selected:()=>SLOT, inPlay:()=>MODE==='play',
 refresh:()=>{if(MODE!=='play')showTitle(true);}
})});
`+townNeighborhoods+sync+brorestGame+occlusionCutout+quietTown+quietMenu+settingsHome+partyQuality+'\n'+firstFive+endGame[0]);
s=s.replace(body[0],'<script src="/gameplay-save.mjs" type="module"></script>'+body[0]);
fs.writeFileSync(output,s,{flag:'wx'});
