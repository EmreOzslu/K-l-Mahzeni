/* P45-06 protected canonical save UI: actual module in isolated Chromium.
 * Owner/member subjects and accounts, all saved records and acknowledgements
 * are synthetic; the only URLs are intercepted local fixture URLs. */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
import {createRequire} from 'node:module';
const {chromium}=createRequire(import.meta.url)('playwright');
const base=process.env.P45_BASE||'68351ef218465d3f5251c1ee5ff489553d7b07dc';
const name='gameplay-save-canonical.mjs';
const old=execFileSync('git',['show',base+':ops/cloudflare/account/'+name],{encoding:'utf8'});
const fresh=fs.readFileSync(new URL('./'+name,import.meta.url),'utf8');
const origin='http://127.0.0.1:35819';
const browser=await chromium.launch({executablePath:process.env.KM_CHROMIUM||process.env.CHROME_PATH||undefined,args:['--no-sandbox']});
async function fixture(source,mode,admin=true){
 const account=admin?'synthetic-owner':'synthetic-member',scope=Buffer.from(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(account))).toString('hex');
 const page=await browser.newPage({viewport:{width:851,height:393},isMobile:true,hasTouch:true}),errors=[];
 page.on('pageerror',e=>errors.push(String(e)));
 const html=`<!doctype html><html lang="tr"><button id=bSlots>Slots</button><button id=bNew>New</button>
 <div id=slotO class=hide>${Array.from({length:16},(_,i)=>`<button data-sl=d${i}>delete</button><button data-sl=n${i}>new</button>`).join('')}</div>
 <script>
 const mode=${JSON.stringify(mode)},account=${JSON.stringify(account)},admin=${admin};
 const M=window.M={parse:0,reads:[],creates:[],deletes:[],prompts:[],catalogs:0};
 const parse=JSON.parse,stringify=JSON.stringify;
 JSON.parse=function(raw,...args){if(typeof raw==='string'&&raw.includes('"fixtureOwnerRead"'))M.parse++;return parse.call(JSON,raw,...args);};
 const raw=(i,cls='sovalye',mark=false,name='Hero '+i,lvl=i+1)=>stringify({cls,name,lvl,xp:0,createdAt:1234+i,maxFloor:1,fixtureOwnerRead:i,yon1034:mark,
  inv:Array.from({length:120},(_,j)=>({id:j,pad:'x'.repeat(120)})),stash:[],eq:{}});
 const remote=Array.from({length:16},(_,i)=>({rev:1,data:raw(i,i%2?'cadi':'sovalye')}));
 if(mode==='marked'){remote[14].data=raw(14,'sovalye',true);remote[15].data=raw(15,'cadi',true);}
 if(mode==='early')remote[0].data=raw(0,'sovalye',true);
 if(mode==='create'||mode==='mismatch'||mode==='lost'){remote[14]={rev:4,data:null};remote[15]={rev:6,data:null};}
 if(mode==='delete'){
  remote[0].data=raw(0,'sovalye',false,'  Kül 🌩  ',11);
  remote[1].data=raw(1,'cadi',false,'   ',12);
  remote[2].data=raw(2,'sovalye',false,{n:'legacy'},13);
  remote[15].data=raw(15,'cadi',false,'x'.repeat(700),29);
 }
 let cards=[],play=false,confirmMode='cancel',createLost=mode==='lost',deleteLost=false;
 window.__kmVerifiedSaveScope='${scope}';window.__kmCloudRecovery145={pending:()=>0};
 window.__kmCloudSaveGame={catalog:v=>{cards=v;M.catalogs++;},inPlay:()=>play,enter:()=>false,playingId:()=>0,selected:()=>0,keyForSlot:String};
 window.cloud={accountId:account,isAdmin:admin,
  async load(i){M.reads.push(i);if(mode==='uncertain'&&i===13)throw Error('fixture unavailable');return {...remote[i]};},
  async createSlot(i,rev,data){M.creates.push([i,rev,data]);if(remote[i].data!==null||remote[i].rev!==rev)throw Error('fixture create CAS');remote[i]={rev:rev+1,data};
   if(createLost){createLost=false;throw Error('fixture ACK lost');}return {...remote[i]};},
  async deleteSlot(i,rev,data){M.deletes.push([i,rev,data]);if(remote[i].data!==data||remote[i].rev!==rev)throw Error('fixture delete CAS');remote[i]={rev:rev+1,data:null};
   if(deleteLost){deleteLost=false;throw Error('fixture delete ACK lost');}return {...remote[i]};}};
 window.confirm=msg=>{M.prompts.push(msg);if(confirmMode==='stale'){remote[3]={rev:remote[3].rev+1,data:raw(3,'cadi',false,'New on other device',41)};return true;}return confirmMode==='yes';};
 window.setInterval=()=>1;
 const settle=()=>new Promise(r=>setTimeout(r,0));
 const hero=(cls,stored=cls,index=80)=>({cls,data:raw(index,stored,true)});
 const sendHeroes=list=>new Promise(resolve=>document.dispatchEvent(new CustomEvent('ash-cloud-heroes145',{cancelable:true,detail:{list,mark:'yon1034',done:(n,err)=>resolve([n,err??null])}})));
 const remove=async i=>{document.dispatchEvent(new CustomEvent('ash-cloud-intent145',{detail:{kind:'d'+i}}));await settle();await settle();};
 const status=()=>document.querySelector('#ashCloud145Status').textContent;
 const snap=()=>({cards:cards.map(([i,r])=>[i,{...r}]),buttons:[...document.querySelectorAll('[data-sl]')].map(b=>[b.dataset.sl,b.disabled,b.hidden]),status:status()});
 </script><script type=module>import '/${name}';window.ready=true;</script>`;
 await page.route('**/*',r=>{
  const u=new URL(r.request().url());
  if(u.origin!==origin)return r.abort();
  if(u.pathname==='/')return r.fulfill({contentType:'text/html',body:html});
  if(u.pathname==='/client.mjs')return r.fulfill({contentType:'application/javascript',body:'export const createAccountSaves=async()=>window.cloud;'});
  if(u.pathname==='/'+name)return r.fulfill({contentType:'application/javascript',body:source});
  return r.fulfill({status:404,body:''});
 });
 try{
  await page.goto(origin);await page.waitForFunction(()=>window.ready);
  const result=await page.evaluate(async()=>{
   const initial=snap();M.parse=0;M.reads.length=0;M.catalogs=0;let proof={};
   if(mode==='delete'){
    for(let i=0;i<16;i++)await remove(i);proof.cancels=M.parse;
    if(M.deletes.length||M.reads.length||M.prompts.length!==16)throw Error('cancel must not write/read');
    // Same catalog object, new exact bytes must update both prompt scalars,
    // and an invalid replacement must never open a deletion confirmation.
    const row=cards.find(([i])=>i===4)[1],before=row.data;
    row.data=raw(4,'sovalye',false,' New raw name ',55);await remove(4);
    if(!M.prompts.at(-1).includes('"New raw name"')||!M.prompts.at(-1).includes('55'))throw Error('stale prompt');
    const p=M.prompts.length;row.data='{"cls":"cadi","lvl":0}';await remove(4);
    if(M.prompts.length!==p)throw Error('invalid prompt');
    row.data=before;await remove(4);if(!M.prompts.at(-1).includes('"Hero 4"'))throw Error('restored prompt');
    confirmMode='stale';await remove(3);if(M.deletes.length)throw Error('stale remote write');
    if(!status().includes('değişti'))throw Error('stale warning missing');
    confirmMode='yes';deleteLost=true;await remove(5);
    if(M.deletes.length!==1||remote[5].data!==null)throw Error('exact lost ACK not reconciled');
    if(remote[6].data===null)throw Error('neighbor changed');
    proof.afterMutations=M.parse;
   }else{
    let list=mode==='early'?[hero('sovalye')]:mode==='mismatch'?[hero('sovalye','cadi',80),hero('cadi','cadi',81)]:
     mode==='full'?[hero('sovalye')]:[hero('sovalye','sovalye',80),hero('cadi','cadi',81),hero('sovalye','sovalye',82),hero('cadi','cadi',83)];
    proof.first=await sendHeroes(list);proof.parses=M.parse;
    if(mode==='create'||mode==='lost'){if(proof.first[0]!==2||M.creates.length!==2||remote[15].rev!==7||remote[14].rev!==5)throw Error('create exact two');}
    if(mode==='mismatch'){if(proof.first[0]!==1||M.creates.length!==1||!remote[15].data.includes('"cls":"cadi"'))throw Error('exact persisted class lookup');}
    if(mode==='marked'||mode==='early'){if(proof.first[0]!==0||M.creates.length)throw Error('duplicate create');}
    if(mode==='uncertain'){if(proof.first[1]!=='mesgul'||M.creates.length||M.reads.length)throw Error('uncertain slot acted');}
    if(mode==='full'){if(proof.first[1]!=='dolu'||M.creates.length)throw Error('full slot acted');}
   }
   return {proof,exact:{initial,after:snap(),remote,reads:M.reads,creates:M.creates,deletes:M.deletes,prompts:M.prompts,catalogs:M.catalogs}};
  });
  assert.deepEqual(errors,[]);return result;
 }finally{await page.close();}
}
try{
 const results=[];
 for(const [mode,admin] of [['marked',true],['early',true],['create',true],['mismatch',true],['lost',true],['uncertain',true],['full',true],['create',false],['delete',true],['delete',false]]){
  const a=await fixture(old,mode,admin),b=await fixture(fresh,mode,admin);
  assert.deepEqual(b.exact,a.exact,[mode,admin]);assert.deepEqual(b.proof.first,a.proof.first);
  if(mode==='delete'){assert.equal(a.proof.cancels,16);assert.equal(b.proof.cancels,1);}
  else if(mode==='early'){assert.equal(a.proof.parses,1);assert.equal(b.proof.parses,1);}
  else if(['uncertain','full'].includes(mode)){assert.equal(a.proof.parses,b.proof.parses);}
  else assert.ok(b.proof.parses<a.proof.parses,[mode,a.proof,b.proof]);
  results.push({mode,admin,old:a.proof,new:b.proof});
 }
 console.log('Actual Chromium protected module, 10 owner/member synthetic scenarios, exact prompts/reads/CAS/ACKs/record bytes/status/buttons; no real data or requests.');
 for(const r of results)console.log(JSON.stringify(r));
}finally{await browser.close();}
