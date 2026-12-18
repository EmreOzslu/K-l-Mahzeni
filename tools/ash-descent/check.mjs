// node tools/ash-descent/check.mjs observations.json
// Offline, anonymised observations only. No accounts, saves or network access.
import fs from 'node:fs';
import {pathToFileURL} from 'node:url';
import {isDeepStrictEqual as equal} from 'node:util';

export function frames(ms){
 if(!Array.isArray(ms)||!ms.length||ms.some(x=>!Number.isFinite(x)||x<=0))throw Error('Invalid frame intervals');
 const a=ms.slice().sort((x,y)=>x-y),n=a.length,q=p=>a[Math.ceil(n*p)-1];
 const tail=a.slice(-Math.ceil(n*.01));
 return {n,median:q(.5),p95:q(.95),p99:q(.99),slowestPercentFPS:1000*tail.length/tail.reduce((x,y)=>x+y,0),
  over33:a.filter(x=>x>33).length,over50:a.filter(x=>x>50).length,over100:a.filter(x=>x>100).length};
}
export function observations({revision,devices=[],pairs=[],restores=[],players=[]}){
 if(!/^[a-f0-9]{40}$/.test(revision))throw Error('Supply one build SHA');
 const missing=[],issues=[],metrics=[];
 for(const platform of ['Android','iPad'])for(const warm of [false,true]){
  const d=devices.find(x=>x.platform===platform&&x.physical===true&&x.model&&x.warm===warm&&(!warm||x.minutes>=30));
  for(const scene of ['start','town','crowd60','boss','inventory','transitions20']){
   const name=[platform,warm?'warm':'cold',scene].join('/');
   if(!d?.scenes?.[scene]?.length){missing.push(name);continue;}
   const f=frames(d.scenes[scene]);metrics.push({name,model:d.model,...f});
   if(f.p95>16.7||f.over50)issues.push(name);
  }
 }
 for(const event of ['join','disconnect','host-change','latency','duplicate']){
  const rows=pairs.filter(r=>r.event===event);
  if(!rows.length)missing.push('pair/'+event);
  for(const {a,b} of rows){
   if(!a?.peer||!b?.peer||a.peer===b.peer||!['run','tick','enemy','hp','dead','door','checkpoint','rewardsByPlayer']
     .every(k=>a[k]!=null&&equal(a[k],b[k])))issues.push('pair/'+event);
  }
 }
 for(const event of ['before','during','lost-ack','close-tab']){
  const rows=restores.filter(r=>r.event===event);
  if(!rows.length)missing.push('restore/'+event);
  for(const r of rows)if(!r.grant||!Array.isArray(r.grants)||r.grants.filter(x=>x===r.grant).length!==1||
    !Number.isSafeInteger(r.before)||!Number.isSafeInteger(r.after)||r.after<r.before)issues.push('restore/'+event);
 }
 const seen=new Set(),cohorts={};
 for(const group of ['new','experienced']){
  const sample=players.filter(p=>p.group===group&&p.consent===true&&p.id&&!seen.has(p.id)&&seen.add(p.id));
  const choice=sample.filter(p=>p.voluntary===true&&typeof p.again==='boolean');
  if(sample.length<5||choice.length<5)missing.push('players/'+group);
  cohorts[group]={sample:sample.length,freeChoices:choice.length,again:choice.filter(p=>p.again).length,
   unaidedFiveMinutes:sample.filter(p=>p.help===false&&[p.winSeconds,p.equipSeconds].every(x=>Number.isFinite(x)&&x>=0&&x<=300)).length,
   solutions:[...new Set(sample.filter(p=>p.won===true&&p.route).map(p=>p.route))]};
 }
 return {revision,missing,issues,metrics,cohorts};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 const result=observations(JSON.parse(fs.readFileSync(process.argv[2],'utf8')));
 console.log(JSON.stringify(result,null,2));
 if(result.missing.length||result.issues.length)process.exitCode=1;
}
