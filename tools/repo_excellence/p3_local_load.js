// k6 v2.4.0; this script rejects every non-loopback target by construction.
import http from 'k6/http';
import {check,sleep} from 'k6';
import {Counter} from 'k6/metrics';
const host=__ENV.R200_LOCAL_ORIGIN||'';
const vus=Number(__ENV.R200_VUS||'0');
if(!/^http:\/\/127\.0\.0\.1:[0-9]{1,5}$/.test(host)||![15,30,100].includes(vus))throw Error('Only bounded loopback P3 fixture is allowed');
const retries=new Counter('fixture_exact_retries');
export const options={
 vus,duration:'5s',gracefulStop:'10s',
 thresholds:{http_req_failed:['rate==0'],checks:['rate==1'],http_req_duration:['p(95)<500','p(99)<1500']},
 summaryTrendStats:['avg','med','p(90)','p(95)','p(99)','max'],
};
export default function(){
 const account='r200-p3-load-'+__VU,
 params={headers:{'x-fixture-user':account,'x-km-save-account':account,origin:host,'content-type':'application/json'},redirects:0,timeout:'5s'};
 let response=http.get(host+'/api/saves/0',params),state;
 try{state=response.json();}catch{state=null;}
 if(!check(response,{'GET status 200':r=>r.status===200,'GET revision shape':()=>state&&Number.isSafeInteger(state.rev)&&state.rev>=0,'GET exact account header':r=>r.headers['X-Km-Save-Account']===account})){sleep(.2);return;}
 let hero,body;
 if(state.rev===0){
   hero={cls:'sovalye',name:'Load '+__VU,createdAt:100000+__VU,lvl:1,xp:0,maxFloor:1,inv:[],stash:[],eq:{}};
   body={rev:0,data:JSON.stringify(hero),intent:'create'};
 }else{
   try{hero=JSON.parse(state.data);}catch{hero=null;}
   if(!check(state,{'isolated current hero':()=>hero&&hero.name==='Load '+__VU&&hero.createdAt===100000+__VU&&hero.xp===state.rev-1})){sleep(.2);return;}
   hero.xp++;
   body={rev:state.rev,data:JSON.stringify(hero)};
 }
 const payload=JSON.stringify(body);
 response=http.put(host+'/api/saves/0',payload,params);
 const ack=()=>{try{return response.json('rev');}catch{return null;}};
 if(!check(response,{'PUT status 200':r=>r.status===200,'PUT CAS one advance':()=>ack()===state.rev+1,'PUT exact account header':r=>r.headers['X-Km-Save-Account']===account})){sleep(.2);return;}
 if(__ITER%5===0){
  response=http.put(host+'/api/saves/0',payload,params);
  if(check(response,{'retry exact receipt':r=>r.status===200&&ack()===state.rev+1}))retries.add(1);
 }
 sleep(.2);
}
export function handleSummary(summary){
 const metrics=summary.metrics, val=(name,key)=>metrics[name]?.values?.[key]??null;
 return {stdout:JSON.stringify({
  vus,requests:val('http_reqs','count'),iterations:val('iterations','count'),
  retries:val('fixture_exact_retries','count'),failureRate:val('http_req_failed','rate'),
  checkRate:val('checks','rate'),p50:val('http_req_duration','med'),p95:val('http_req_duration','p(95)'),
  p99:val('http_req_duration','p(99)'),max:val('http_req_duration','max'),
 })+'\n'};
}
