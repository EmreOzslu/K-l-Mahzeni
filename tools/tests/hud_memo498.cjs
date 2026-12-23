const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const prefix=`
const ariaWrites=[],nodes={}, base=id=>{const c=new Set,attrs={};return {firstChild:true,dataset:{},attrs,setAttribute(k,v){attrs[k]=v;ariaWrites.push([id,k,v]);},classList:{contains:k=>c.has(k),toggle:(k,v)=>{v?c.add(k):c.delete(k);},remove:k=>c.delete(k),add:k=>c.add(k)},style:{setProperty(){}}};};
const $=k=>nodes[k]||=(k==='#buffs'?{childElementCount:0}:base(k));
const HC={}, a={c:'#111',n:'Kül'}, b={c:'#222',n:'Islak'}, c={c:'#222',n:'Islak'}, ELITE={a,b,c}, ILAHN=['','İLAH I','İLAH II'];
const CLASSES={cad:{res:'ikSir',n:'Cadı'}, sov:{res:'öfke',n:'Şövalye'}}, SKILLS={l:{a:'arc',cost:5},k:{a:'proj',cost:6}};
const P={cls:'sov',name:'<Emre>',load:['l','k',null,null,null],lvl:1,xp:5,x:0,z:0,hp:95,mp:25,es:10,gold:41,cds:{},cdMax:{},fl:[2,3],flMax:3,charms:[],charmCh:[],buff:{},ail:{}}; const ST={maxHp:100,maxMp:100,maxEs:20,costMul:1,charm:0};
const boss={name:'<Usta>',rar:3,ail:{stunned:0,stunB:.6},hp:100,max:100,aff:['a','b']}, elite={name:'<Alp>',rar:2,ail:{stunned:2,stunB:.3},hp:50,max:50,aff:['b','a'],x:1,z:2,aggro:true};
const Z={name:'Mahzen',kind:'dungeon',bossE:boss,enemies:[elite]}; let DZ=false,T=1;
let track=[], recording=true;
const record=(...x)=>{if(recording)track.push(x);};
const setH=(...a)=>record('H',...a),setT=(...a)=>record('T',...a),setS=(...a)=>record('S',...a);
let lang='tr';const fmtN=String, clamp=(v,a,b)=>Math.min(b,Math.max(v,a)),T16=(t,e)=>lang==='en'?e:t,orbSet=(...a)=>record('orb',...a),dist=Math.hypot;
const xpNeed=()=>100,ilahNeed=()=>100,hasM=()=>false,partyN=()=>1,sfx=(...a)=>record('sfx',...a),nearestInter=()=>null;
const counts={esc:0,join:0,map:0,uppercase:0,refresh:0};
const esc=s=>{counts.esc++;return s.replaceAll('<','&lt;').replaceAll('>','&gt;');};
const originalJoin=Array.prototype.join,originalMap=Array.prototype.map,originalUpper=String.prototype.toLocaleUpperCase;
Array.prototype.join=function(...args){counts.join++;return originalJoin.apply(this,args);};
Array.prototype.map=function(...args){counts.map++;return originalMap.apply(this,args);};
String.prototype.toLocaleUpperCase=function(...args){counts.uppercase++;return originalUpper.apply(this,args);};
`;
const legacy="let HUDSIG='';\n\n/* ================= HUD v5\nfunction refreshSkillBtns(){try{autoLoad();}catch(e){}HUDSIG=(P.load||[]).join(',')+'|'+P.lvl;\nfunction hud(dt){if(P&&P.load&&((P.load.join(',')+'|'+P.lvl)!==HUDSIG||!($('#s0')||{}).firstChild))refreshSkillBtns();\n const hpFrac=ST.maxHp>0?P.hp/ST.maxHp:0,visibleWarning=hpFrac<.35&&!P.dead;\n const hpLabel=fmtN(Math.ceil(P.hp)),hpPct=Math.max(hpFrac>0?1:0,Math.round(clamp(hpFrac,0,1)*100));\n orbSet('#oH',hpFrac);setT('#hpT',hpLabel);\n setT('#mbH span',visibleWarning?hpPct+'%':hpLabel);\n setT('#mbH em',visibleWarning?T16('CAN AZ','LOW HP'):T16('CAN','LIFE'));\n $('#mbH').classList.toggle('uyari395',visibleWarning);\n const low=P.hp<ST.maxHp*.3&&!P.dead;$('#oH').classList.toggle('low',low);$('#mbH').classList.toggle('low',low);$('#oH').classList.toggle('heal',P.hot>0);\n setS('#esR','--e',ST.maxEs?(P.es/ST.maxEs).toFixed(3):'0');setS('#esR','display',ST.maxEs?'block':'none');\n const mf=ST.maxMp?P.mp/ST.maxMp:0;orbSet('#oM',mf);const value=ST.bloodMagic?T16('Kan','Blood'):fmtN(P.mp);\n const resource=ST.bloodMagic?T16('BÜYÜ','MAGIC'):(CLASSES[P.cls]?.res||'Mana').toLocaleUpperCase('tr');\n setT('#mpT',value);setT('#mbM span',value);setT('#mpL',resource);setT('#mbM em',resource);\n $('#oM').classList.toggle('heal',P.mot>0);\n if(CLASSES[P.cls]&&HC.orbCls!==P.cls){HC.orbCls=P.cls;$('#oM').style.setProperty('--rc',CLASSES[P.cls].rc);}\n if(P.streak>=5){setS('#streak','display','block');setT('#streakN','x'+P.streak);setS('#streakT','width',(P.streakT/3.2*100).toFixed(0)+'%');}else setS('#streak','display','none');\n $('#bMnt').classList.toggle('on',!!P.riding);setS('#bMnt','opacity',P.mount?'1':'.35');\n setT('#lvC',CLASSES[P.cls]?CLASSES[P.cls].n:'');setH('#lvN',esc(P.name||'')+(P.mythic?' <span class=\"myt\">MİTİK</span>':'')+(P.ilah?` <span class=\"ilah\">${ILAHN[P.ilah]}</span>`:''));$('#plate').classList.toggle('god',(P.ilah||0)>0);$('#plate').classList.toggle('mythic',!!P.mythic);const xf=(P.lvl>=100?(P.ilah>=9?100:(P.ixp||0)/ilahNeed()*100):P.xp/xpNeed(P.lvl)*100).toFixed(1)+'%';setS('#xpF','width',xf);setS('#pXp i','width',xf);setT('#lvT',P.lvl);setT('#lvS',Z?Z.name:'');setT('#gold',fmtN(P.gold));setT('#pxy',Math.round(P.x)+','+Math.round(P.z)+'  ');\n setS('#lowhp','opacity',low?(.5+Math.sin(T*6)*.3).toFixed(2):'0');\n if(low){HC.beat=(HC.beat||0)-dt;if(HC.beat<=0){HC.beat=.9;sfx('beat');}}\n for(let i=0;i<5;i++){const key=P.load[i];if(!key)continue;const cd=P.cds[key]||0,mx=P.cdMax[key]||1;const f=cd>0?cd/mx:0;const el=$('#s'+i);\n  if(i===0&&el){\n   const kind=SKILLS[key]?.a,arc=kind==='arc',ranged=kind==='proj';\n   const count=arc&&hasM('combo4')?4:3;\n   const step=P.comboT>0&&!P.dead&&(arc||ranged)?1+(arc?P.combo:P.pc)||0:0;\n   const state=step>0?step+'-'+count:'';\n   if(el.dataset.chain!==state)el.dataset.chain=state;\n  }\n  const was=HC['rd'+i];HC['rd'+i]=cd>0;if(was&&cd<=0){el.classList.remove('ready');void el.offsetWidth;el.classList.add('ready');sfx('ready');}\n  setS('#s'+i,'--hg-lv',f.toFixed(2));setS('#s'+i+' .cd','background',f>0?`conic-gradient(from 0deg,rgba(255,200,120,.0) 0,rgba(0,0,0,.72) 0 ${(f*360).toFixed(0)}deg,transparent 0)`:'none');setT('#s'+i+' .ct',cd>0?(cd>=3?Math.ceil(cd):(Math.ceil(cd*10)/10).toFixed(1)):'');\n  const c=SKILLS[key].cost*ST.costMul;const ok=ST.bloodMagic?P.hp>c*1.2:P.mp>=c;if(el.classList.contains('no')===ok)el.classList.toggle('no',!ok);}\n setS('#sR','--hg-lv',Math.min(1,P.rollCd/.6).toFixed(2));setS('#sR .cd','background',P.rollCd>0?`conic-gradient(rgba(0,0,0,.66) ${(P.rollCd/.6*360).toFixed(0)}deg,transparent 0)`:'none');\n const tpOff=Z&&Z.kind==='town'&&!DZ;const st=$('#sT');if(st.disabled!==!!tpOff)st.disabled=!!tpOff;{const _t=Z&&Z.kind==='town'?(DZ?'Zindana dön':'Portal'):'Kasabaya portal';if(st.title!==_t)st.title=_t;}\n for(let i=0;i<2;i++){setS('#f'+i,'--f',(P.fl[i]/P.flMax).toFixed(3));setT('#f'+i+' b',P.fl[i]);const e=$('#f'+i);if(e.classList.contains('out')!==(P.fl[i]<1))e.classList.toggle('out',P.fl[i]<1);}\n for(let i=0;i<2;i++){const c=P.charms[i],ok=i<ST.charm&&c;setS('#f'+(i+2),'--f',ok?P.charmCh[i].toFixed(3):'0');setT('#f'+(i+2)+' b',ok?c.name.slice(0,2):'');const e=$('#f'+(i+2));{const _t=ok?c.name:(i<ST.charm?'Boş tılsım yuvası':'Kilitli');if(e.title!==_t)e.title=_t;}e.classList.toggle('out',!ok);}\n {const n=partyN();$('#bNet').classList.toggle('on',n>1);setT('#netN',n>1?n:'');}\n $('#bPas').classList.toggle('glow',P.treePts>0||(P.ascPts>0&&P.acts>0));\n const buffRow=$('#buffs');let buffN=0;\n if(buffRow){\n for(const k in P.buff){if(P.buff[k]>0){const n=P.buffN[k]||{n:k,c:'#ddd'};HC['bmx'+k]=Math.max(HC['bmx'+k]||0,P.buff[k]);buffSlot09(buffRow,buffN++,n.n,n.c,P.buff[k],HC['bmx'+k]);}else HC['bmx'+k]=0;}\n if(P.ail.chill>0)buffSlot09(buffRow,buffN++,'Soğuk','#8fe0ff',P.ail.chill);if(P.ail.frozen>0)buffSlot09(buffRow,buffN++,'Donmuş','#8fe0ff',P.ail.frozen);if(P.ail.ign>0)buffSlot09(buffRow,buffN++,'Tutuşma','#ff9a4a',P.ail.ign);if(P.ail.shock>0)buffSlot09(buffRow,buffN++,'Şok','#f0e070',P.ail.shock);\n while(buffRow.childElementCount>buffN)buffRow.lastElementChild.remove();\n }\n let tg=Z&&Z.bossE&&!Z.bossE.dead?Z.bossE:null;if(!tg&&Z){let bd=9;for(const e of Z.enemies)if(!e.dead&&(e.rar>=2)&&e.aggro){const d=dist(e.x,e.z,P.x,P.z);if(d<bd){bd=d;tg=e;}}}\n if(tg){setS('#bb','display','block');$('#bb').classList.toggle('boss',tg.rar===3);setH('#bbN',`<span style=\"color:${tg.rar===3?'#ff9a4a':'#ffef6a'}\">${esc(tg.name)}</span>`);setH('#bbA',tg.aff.map(a=>`<span style=\"color:${ELITE[a].c}\">${ELITE[a].n}</span>`).join(' · ')+(tg.ail.stunned>0?' <b style=\"color:#fff0b0\">SERSEMLEDİ</b>':''));\n  const hf=(Math.max(0,tg.hp/tg.max)*100).toFixed(1)+'%';setS('#bbH','width',hf);HC.bbg=Math.max(parseFloat(hf),(HC.bbg||100)-dt*18);if(HC.bbt!==tg){HC.bbt=tg;HC.bbg=parseFloat(hf);}setS('#bbG','width',HC.bbg.toFixed(1)+'%');setS('#bbS','width',(Math.min(1,tg.ail.stunB)*100).toFixed(1)+'%');}else setS('#bb','display','none');\n const it=nearestInter();if(it&&it.label){setT('#ctx',it.label);setS('#ctx','display','block');}else setS('#ctx','display','none');\n}\n/* flask / orb feedback */";
function instantiate(source){
 const memo=source.slice(source.indexOf(source.includes('const hud09Memo')?'// Keep live':'let HUDSIG'),source.indexOf('/* ================= HUD v5'));
 const hud=source.slice(source.indexOf('function hud(dt)'),source.indexOf('/* flask / orb feedback */'));
 // Use the production accessibility dirty-write helper, not a no-op shim.
 const labelAt=source.indexOf('function hudLabel09b(');
 const label=labelAt<0?'':source.slice(labelAt,source.indexOf('function refreshSkillBtns()',labelAt));
 const refresh=source.match(/function refreshSkillBtns\(\)\{try\{autoLoad\(\);\}catch\(e\)\{\}([^\n]*)/)[1];
 return vm.runInNewContext(prefix+memo+label+hud+`
 function refreshSkillBtns(){counts.refresh++; ${refresh} $('#s0').firstChild=true; record('buttons',...P.load);}
 function change(i){
  if(i%11===0){P.pc=(i/11)%3;P.combo=P.pc;P.comboT=.2;P.cds.k=i%22?1.8:0;P.rollCd=i%22?.4:0;P.hp=10+(i%90);}
  if(i%37===0)P.cls=P.cls==='sov'?'cad':'sov';
  if(i%41===0){P.name=i%82?'Emre & <K>':'';P.mythic=!P.mythic;P.ilah=(1+(P.ilah||0))%3;}
  if(i%43===0){P.load[0]=P.load[0]==='l'?'k':'l';P.load[1]=P.load[0]==='l'?'k':'l';}
  if(i%47===0)P.lvl++;
  if(i%53===0)$('#s0').firstChild=false;
  if(i%59===0){boss.aff.reverse();boss.ail.stunned=boss.ail.stunned?0:2;}
  if(i%61===0){b.c=b.c==='#222'?'#333':'#222'; b.n=b.n==='Islak'?'Derin':'Islak';}
  if(i%67===0)Z.bossE=Z.bossE?null:boss;
  if(i%71===0)ST.bloodMagic=!ST.bloodMagic;
  if(i%73===0)CLASSES.sov.res=CLASSES.sov.res==='öfke'?'mor sis':'öfke';
  if(i%79===0)ILAHN[1]=ILAHN[1]==='İLAH I'?'İLAH L':'İLAH I';
  if(i%83===0){boss.aff.length=2;boss.aff.push('c');}
  if(i%89===0){boss.aff.length=2;}
  if(i%91===0)boss.name=boss.name==='Elf'?'Balrog':'Elf';
  if(i%97===0)elite.dead=!elite.dead;
 }
 ({trace(n){for(let i=0;i<n;i++){change(i);hud(1/60);}return JSON.stringify(track);}, counters(n){recording=false;for(let i=0;i<n;i++)hud(1/60);return JSON.stringify(counts);},
 aria(){return JSON.stringify(ariaWrites);}, portalTransitions(){const o=$('#sT'),states=[],from=ariaWrites.length;
  for(const [kind,dz,language] of [['town',false,'tr'],['town',true,'tr'],['dungeon',false,'tr'],['dungeon',false,'en']]){
   Z.kind=kind;DZ=dz;lang=language;for(let i=0;i<120;i++)hud(1/60);states.push([o.title,o.attrs['aria-label'],!!o.disabled]);
  }
  return JSON.stringify({states,writes:ariaWrites.slice(from)});
 }})
 `);
}
const old=process.argv[2]?fs.readFileSync(process.argv[2],'utf8'):legacy;
const now=fs.readFileSync(process.argv[3]||require('path').join(__dirname,'../../src/js/arayuz/09b_hud.js'),'utf8');
const a=instantiate(old),b=instantiate(now);
const oldTrace=a.trace(2400), newTrace=b.trace(2400); assert(oldTrace===newTrace,'HUD/FX operation trace changed');
const c1=instantiate(old),c2=instantiate(now);
const x=JSON.parse(c1.counters(3600)), y=JSON.parse(c2.counters(3600));
assert.equal(x.refresh,y.refresh);for(const k of ['esc','join','map','uppercase'])assert(y[k]<=2 && x[k]>=3600);
const stableAria=JSON.parse(c2.aria());assert.deepEqual(stableAria,[['#sT','aria-label','Kasabaya portal']]);
const transitions=JSON.parse(c2.portalTransitions());
assert.deepEqual(transitions.states,[['Portal','Portal',true],['Zindana dön','Zindana dön',false],['Kasabaya portal','Kasabaya portal',false],['Town portal','Town portal',false]]);
assert.deepEqual(transitions.writes,['Portal','Zindana dön','Kasabaya portal','Town portal'].map(v=>['#sT','aria-label',v]));
console.log(JSON.stringify({parityFrames:2400, tracedOperations:JSON.parse(oldTrace).length, stableFrames:3600,before:x,after:y,stableAriaWrites:stableAria.length,portalTransitionFrames:480,portalAriaWrites:transitions.writes.length}));
