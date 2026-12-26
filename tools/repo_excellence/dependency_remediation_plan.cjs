#!/usr/bin/env node
'use strict';
// Read-only lockfile/OSV evidence planner: a compatible fixed event is a candidate, not a fix.
const fs=require('node:fs');
const path=require('node:path');
const semverPath=process.env.KM_SEMVER_PATH||path.join(__dirname,'source_tools','node_modules','semver');
const semver=require(semverPath);
if(require(path.join(semverPath,'package.json')).version!=='7.8.6')throw Error('Pinned semver 7.8.6 required');
function resolveLock(packages,consumer,name){
  let dir=consumer;
  while (true){
    const target=(dir?dir+'/':'')+'node_modules/'+name;
    if(Object.hasOwn(packages,target)) return target;
    if(!dir) return null;
    const i=dir.lastIndexOf('/node_modules/');
    dir=i>=0?dir.slice(0,i):'';
  }
}
function consumers(packages,target,name){
  const out=[];
  for(const [consumer,pkg] of Object.entries(packages)){
    for(const kind of ['dependencies','devDependencies','optionalDependencies','peerDependencies']){
      const range=pkg[kind]?.[name];
      if(typeof range!=='string') continue;
      const peer=kind==='peerDependencies';
      const start=peer?consumer.slice(0,Math.max(0,consumer.lastIndexOf('/node_modules/'))):consumer;
      if(resolveLock(packages,start,name)===target)out.push({consumer:consumer||'<root>',kind,range});
    }
  }
  return out.sort((a,b)=>a.consumer.localeCompare(b.consumer)||a.kind.localeCompare(b.kind));
}
function assess(packages,name,version,advisories){
  const instances=Object.keys(packages).filter(k=>k.endsWith('/'+name)&&packages[k].version===version);
  return instances.map(target=>{
    const req=consumers(packages,target,name);
    const fixedEvents=advisories.map(a=>({id:a.id,versions:[...new Set((a.fixed_version_events||[]).filter(v=>semver.valid(v)&&semver.gt(v,version)))].sort(semver.compare)}));
    const candidates=[...new Set(fixedEvents.flatMap(x=>x.versions))].sort(semver.compare);
    // OSV fixed events can describe separate release branches/reintroduced ranges. Do not infer a candidate's
    // current advisory status from a lower fixed event: compatibility alone is evaluated here, rescan required.
    const compatible=candidates.filter(v=>req.length&&req.every(x=>semver.validRange(x.range)&&semver.satisfies(v,x.range)));
    const status=!req.length?'parent_unresolved':fixedEvents.some(a=>!a.versions.length)?'missing_fixed_event':compatible.length?'compatible_event_requires_rescan':'parent_range_blocks_fixed_events';
    return {target,name,version,consumers:req,advisories:fixedEvents,status,compatibleFixedEvents:compatible};
  });
}
function plan(root,report){
  const items=[]; const stale=[];
  for(const dep of report.triage||[]){
    for(const origin of dep.origins||[]){
      if(!/^tools\/repo_excellence\/[A-Za-z0-9_-]+\/package-lock\.json$/.test(origin))continue;
      const filename=path.resolve(root,origin);
      if(!fs.existsSync(filename)){stale.push({origin,name:dep.name,reason:'manifest_missing'});continue;}
      const pkg=JSON.parse(fs.readFileSync(filename,'utf8')).packages;
      if(!pkg){stale.push({origin,name:dep.name,reason:'packages_missing'});continue;}
      const rows=assess(pkg,dep.name,dep.version,dep.advisories||[]);
      if(!rows.length)stale.push({origin,name:dep.name,version:dep.version,reason:'version_absent_rescan_required'});
      for(const row of rows)items.push({origin,...row});
    }
  }
  items.sort((a,b)=>a.origin.localeCompare(b.origin)||a.target.localeCompare(b.target));
  const counts={};for(const x of items)counts[x.status]=(counts[x.status]||0)+1;
  return {sourceSha:report.source_sha,summary:{instances:items.length,counts,stale:stale.length},items,stale,mutatesLocks:false,provesNoAdvisory:false};
}
if(require.main===module){
  if(process.argv.length!==5){console.error('Usage: node dependency_remediation_plan.cjs ROOT OSV_REDACTED_JSON OUTPUT');process.exit(2);}
  const [, ,root,input,output]=process.argv;const report=JSON.parse(fs.readFileSync(input,'utf8'));
  fs.writeFileSync(output,JSON.stringify(plan(root,report),null,2)+'\n');
}
module.exports={resolveLock,consumers,assess,plan};
