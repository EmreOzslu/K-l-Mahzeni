// Offline scenario calculator. Does not change runtime code or imply measured conversion.
export function waitingWindow(lower,lanes){
 if(!Number.isFinite(lower)||lower<0||!Array.isArray(lanes)||lanes.some(x=>typeof x.name!=='string'||!Number.isFinite(x.perActiveHour)||x.perActiveHour<0||!Number.isFinite(x.chance)||x.chance<0||x.chance>1))throw RangeError('invalid input');
 const parts=lanes.map(x=>({name:x.name,lambda:x.perActiveHour*x.chance}));
 const rate=parts.reduce((n,x)=>n+x.lambda,0);
 if(!rate)return {lower,rate,p50:null,p90:null,mean:null,sourceShares:[]};
 return {
  lower,rate,p50:lower+Math.log(2)/rate,p90:lower+Math.log(10)/rate,mean:lower+1/rate,
  sourceShares:parts.map(x=>({name:x.name,share:x.lambda/rate}))
 };
}
const scenarios=[
 ['Yavaş',2,10,60],['Dengeli',4,20,100],['Hızlı',8,40,160]
];
// Sensitivity assumptions, not observed drop rates. Boss .11/.03 are illustrative
// anchors from prior tuning; other assumed per-opportunity probabilities make the
// uncertainty visible instead of adding fake runtime or telemetry numbers.
export function sampleScenarioRows(){
 const shape=(b,e,m,c)=>[['Patron',b,c[0]],['Elit',e,c[1]],['Sıradan',m,c[2]]].map(([name,perActiveHour,chance])=>({name,perActiveHour,chance}));
 return scenarios.flatMap(([name,b,e,m])=>[
  {name,rarity:'Turuncu',...waitingWindow(2,shape(b,e,m,[.11,.016,.0012]))},
  {name,rarity:'Bronz',...waitingWindow(10,shape(b,e,m,[.03,.003,.00012]))}]);
}
if(typeof process!=='undefined'&&process.argv[1]?.endsWith('loot-waiting-model.mjs'))console.log(JSON.stringify(sampleScenarioRows(),null,2));
