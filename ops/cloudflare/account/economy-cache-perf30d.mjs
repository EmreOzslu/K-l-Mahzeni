export function patchHudEconomyPerf30d(s){
 const a=s.indexOf('function ashEconomy007(key){'),b=s.indexOf('\nfunction ashEconomyLabel007(key){',a);
 if(a<0||b<0||s.indexOf('function ashEconomy007(key){',a+1)>=0)throw Error('Economy HUD hook changed');
 const old=s.slice(a,b);
 for(const x of ['let sig=','ashCoreSkill007(key,true)','LEGSET159[key]','ashCooldown007(q.cd,native.cdM','ashBfxSig007(P.eq?.belt)'])
  if(!old.includes(x))throw Error('Economy HUD input changed: '+x);
 return s.slice(0,a)+`function ashEconomy007(key){
 if(!P||!SKILLS[key])return null;
 const q=SKILLS[key],sup=P.sup?.[key];
 let map=ashEconomyMemo007.get(P);if(!map){map=new Map();ashEconomyMemo007.set(P,map);}
 const lvl=P.lvl,costMul=ST.costMul,cdr=ST.cdr,blood=!!ST.bloodMagic,channel=!!P.buff?.kanal,rune=P.runes?.[key]??-1;
 const cost=q.cost,life=q.lifeCost,cd=q.cd,max=supN155(key),legs=LEGSET159[key];
 const r1=ashBfxSig007(P.eq?.ring1),r2=ashBfxSig007(P.eq?.ring2),belt=ashBfxSig007(P.eq?.belt);
 let saved=map.get(key);
 let same=!!saved&&saved.lvl===lvl&&saved.costMul===costMul&&saved.cdr===cdr&&saved.blood===blood&&saved.channel===channel&&
  saved.rune===rune&&saved.rawCost===cost&&saved.rawLife===life&&saved.rawCd===cd&&saved.ids.length===max&&
  saved.r1===r1&&saved.r2===r2&&saved.belt===belt&&saved.legs===legs;
 if(same)for(let i=0;i<max;i++)if(saved.ids[i]!==(sup?.[i]?.sk||'')){same=false;break;}
 if(!same){
  const native=ashCoreSkill007(key,true),ids=[];
  for(let i=0;i<max;i++)ids.push(sup?.[i]?.sk||'');
  saved={lvl,costMul,cdr,blood,channel,rune,rawCost:cost,rawLife:life,rawCd:cd,ids,r1,r2,belt,legs,
   cost:native.cost,life:native.lifeCost||0,cd:ashCooldown007(cd,native.cdM,cdr||0,channel)};
  map.set(key,saved);
 }
 return saved;
}`+s.slice(b);
}
