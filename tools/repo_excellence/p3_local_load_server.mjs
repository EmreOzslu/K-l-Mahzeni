// R200/160 local-only load fixture. Actual save Worker + in-memory SQLite,
// fabricated identities, no network bindings, no real saves, no feature enablement.
import http from 'node:http';
import {Readable} from 'node:stream';
import {readFileSync} from 'node:fs';
import {DatabaseSync} from 'node:sqlite';
import {createSavesWorker} from '../../ops/cloudflare/account/saves.mjs';
const sql=new DatabaseSync(':memory:');
sql.exec(readFileSync(new URL('../../ops/cloudflare/account/migration.sql',import.meta.url),'utf8'));
const db={prepare(q){const s=sql.prepare(q);return {bind(...a){return {
 async first(){return s.get(...a);},async run(){return{success:true,meta:{changes:Number(s.run(...a).changes)}};},
};}};}};
const idPattern=/^r200-p3-load-(?:[1-9]|[1-9][0-9]|100)$/;
const worker=createSavesWorker(async req=>{
 const sub=req.headers.get('x-fixture-user');
 return idPattern.test(sub||'')?{sub,email:'fixture@synthetic.invalid',isAdmin:false}:null;
});
let port;
function stats(){
 const rows=sql.prepare('SELECT account_id,slot,rev,data FROM save_slots').all();let revisions=0,valid=true;
 for(const r of rows){
  const vu=Number(r.account_id.split('-').at(-1)),hero=JSON.parse(r.data);
  revisions+=r.rev;
  if(!idPattern.test(r.account_id)||r.slot!==0||hero.name!=='Load '+vu||hero.createdAt!==100000+vu||hero.xp!==r.rev-1||hero.lvl!==1)valid=false;
 }
 return {accounts:rows.length,revisions,valid};
}
const server=http.createServer(async (incoming,out)=>{
 try{
  if(incoming.url==='/fixture/stats'&&incoming.method==='GET'){
    out.writeHead(200,{'content-type':'application/json','cache-control':'no-store'}).end(JSON.stringify(stats()));return;
  }
  if(incoming.url!=='/api/saves/0'||!['GET','PUT'].includes(incoming.method)){
    out.writeHead(404).end();return;
  }
  const origin='http://127.0.0.1:'+port;
  const request=new Request(origin+incoming.url,{method:incoming.method,headers:incoming.headers,
   ...(incoming.method==='PUT'?{body:Readable.toWeb(incoming),duplex:'half'}:{})});
  const result=await worker.fetch(request,{SAVES:db});
  out.writeHead(result.status,Object.fromEntries(result.headers));
  out.end(Buffer.from(await result.arrayBuffer()));
 }catch(e){out.writeHead(500,{'content-type':'application/json'}).end('{"error":"fixture_failed"}');}
});
server.listen(0,'127.0.0.1',()=>{port=server.address().port;console.log(JSON.stringify({port,host:'127.0.0.1'}));});
for(const sign of ['SIGTERM','SIGINT'])process.on(sign,()=>{server.close(()=>{sql.close();process.exit(0);});server.closeAllConnections();});
