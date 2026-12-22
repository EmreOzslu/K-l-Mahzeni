export function ashCanPay007(cost,blood,hp,mp){
 return cost<=0||(blood?hp>cost*1.2+1:mp>=cost);
}
export function ashCooldown007(base,mul,cdr,channel){
 return base?(base*(mul||1)*(1-cdr/100)*(channel?.5:1)):0;
}
export function patchSkillEconomy007(s){
 function once(a,b){const i=s.indexOf(a);if(i<0||s.indexOf(a,i+1)>=0)throw Error('P007 economy anchor '+a.slice(0,130));s=s.slice(0,i)+b+s.slice(i+a.length);}
 once("function skillInst(key){const sk=SKILLS[key];",[ashCanPay007,ashCooldown007].join('\n')+"\nfunction skillInst(key,dry007=false){const sk=SKILLS[key];");
 once(" if(typeof skPre==='function')skPre(s,sk);\n const base=", " if(typeof skPre==='function')skPre(s,sk,dry007);\n if(dry007)return s;\n const base=");
 once("function minionInst(kind){",`const ashCoreSkill007=skillInst;
const ashEconomyMemo007=new WeakMap();
const ashBfxSig007=o=>o?.rar===4?o.uid||'':'';
function ashEconomy007(key){
 if(!P||!SKILLS[key])return null;
 const q=SKILLS[key],sup=P.sup?.[key];
 let map=ashEconomyMemo007.get(P);if(!map){map=new Map();ashEconomyMemo007.set(P,map);}
 const max=supN155(key),blood=!!ST.bloodMagic,channel=!!P.buff?.kanal,rune=P.runes?.[key]??-1;
 const ringA=ashBfxSig007(P.eq?.ring1),ringB=ashBfxSig007(P.eq?.ring2),belt=ashBfxSig007(P.eq?.belt);
 const legs=LEGSET159[key];let saved=map.get(key);
 let stale=!saved||saved.level!==P.lvl||saved.scale!==ST.costMul||saved.cdr!==ST.cdr||saved.blood!==blood||
  saved.channel!==channel||saved.rune!==rune||saved.base!==q.cost||saved.baseLife!==q.lifeCost||saved.baseCd!==q.cd||
  saved.ringA!==ringA||saved.ringB!==ringB||saved.belt!==belt||saved.legs!==legs||saved.support.length!==max;
 if(!stale)for(let i=0;i<max;i++)if(saved.support[i]!==sup?.[i]?.sk){stale=true;break;}
 if(stale){
  const native=ashCoreSkill007(key,true),support=[];
  for(let i=0;i<max;i++)support.push(sup?.[i]?.sk);
  saved={level:P.lvl,scale:ST.costMul,cdr:ST.cdr,blood,channel,rune,base:q.cost,baseLife:q.lifeCost,baseCd:q.cd,ringA,ringB,belt,legs,support,
   cost:native.cost,life:native.lifeCost||0,cd:ashCooldown007(q.cd,native.cdM,ST.cdr||0,channel)};
  map.set(key,saved);
 }
 return saved;
}
function ashEconomyLabel007(key){
 const q=SKILLS[key],e=ashEconomy007(key);if(!e||!q)return '';
 const n=a=>Math.round(a*10)/10,r=ST.bloodMagic?T16('can','life'):hud09Resource(CLASSES[P.cls].res);
 const bits=[];
 if(e.cost>0)bits.push(n(e.cost*(ST.bloodMagic?1.2:1))+' '+r);
 if(e.life>0)bits.push(T16('%','')+n(e.life*100)+T16(' can','% life'));
 if(!bits.length)bits.push(q.gen&&!ST.bloodMagic?T16('+'+q.gen+' '+r,'+'+q.gen+' '+r):T16('Bedelsiz','Free'));
 if(e.cd>0)bits.push(n(e.cd)+' '+T16('sn','s'));
 return bits.join(' · ');
}
function minionInst(kind){`);
 once('function skPre(s,sk){X0();','function skPre(s,sk,dry007=false){if(!dry007)X0();');
 once('function payCost(c){if(c<=0)return true;if(ST.bloodMagic){if(P.hp<=c*1.2+1)return false;P.hp-=c*1.2;return true;}if(P.mp<c)return false;P.mp-=c;return true;}','function payCost(c){if(c<=0)return true;if(!ashCanPay007(c,ST.bloodMagic,P.hp,P.mp))return false;if(ST.bloodMagic)P.hp-=c*1.2;else P.mp-=c;return true;}');
 once('s.cost>0&&(ST.bloodMagic?P.hp<=s.cost*1.2+1:P.mp<s.cost)','!ashCanPay007(s.cost,ST.bloodMagic,P.hp,P.mp)');
 once('sk.cd*(s.cdM||1)*(1-ST.cdr/100)*(P.buff.kanal?.5:1)','ashCooldown007(sk.cd,s.cdM,ST.cdr,!!P.buff.kanal)');
 once("const hudSk642=SKILLS[key],c=(ST.bloodMagic?(hudSk642.lifeCost??hudSk642.cost):hudSk642.cost)*ST.costMul;const ok=ST.bloodMagic?P.hp>c*1.2:P.mp>=c;if(el.classList.contains('no')===ok)el.classList.toggle('no',!ok);",
 "const priced007=ashEconomy007(key),ok=!priced007||ashCanPay007(priced007.cost,ST.bloodMagic,P.hp,P.mp);if(el.classList.contains('no')===ok)el.classList.toggle('no',!ok);");
 once(" const sk=SKILLS[k];b.classList.toggle('nomana',!!(sk&&sk.cost&&!ST.bloodMagic&&!ST.rage&&P.mp<(sk.cost||0)*(ST.costMul||1)));",
 " const priced007=ashEconomy007(k);b.classList.toggle('nomana',!!(priced007&&!ashCanPay007(priced007.cost,ST.bloodMagic,P.hp,P.mp)));");
 once("if(typeof skillInst!=='function'||typeof P==='undefined'||typeof ST==='undefined')return false;const s=skillInst(k);const cost=(s&&s.cost)||0;\n   return cost>0&&!ST.bloodMagic&&!ST.rage&&P.mp<cost;",
 "if(typeof P==='undefined'||typeof ST==='undefined')return false;const e=ashEconomy007(k);return !!(e&&!ashCanPay007(e.cost,ST.bloodMagic,P.hp,P.mp));");
 once("${s.cost?Math.round(s.cost)+' '+CLASSES[P.cls].res.slice(0,3):s.gen?'+'+CLASSES[P.cls].res.slice(0,3):'—'}${s.cd?' · '+s.cd+'s':''}","${esc(ashEconomyLabel007(k))}");
 once("${s.cd?`<span>${s.cd} sn</span>`:''}","${`<span>${esc(ashEconomyLabel007(cur))}</span>`}");
 once("${si.cost?Math.round(si.cost)+' '+(ST.bloodMagic?'can':CLASSES[P.cls].res):sk.gen?CLASSES[P.cls].res+' üretir':'bedelsiz'}","${esc(ashEconomyLabel007(k))}");
 return s;
}
