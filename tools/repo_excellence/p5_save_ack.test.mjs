import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createAccountSaves} from '../../ops/cloudflare/account/client.mjs';

const account='p5-synthetic-only';
const slot=2,key='ash-final-put:'+account+':'+slot;
const raw=(xp,createdAt=100)=>JSON.stringify({name:'Fixture',cls:'cadi',createdAt,xp,lvl:1});
const envelope=(rev,data)=>JSON.stringify({rev,data});
const flush=()=>new Promise(r=>setImmediate(r));
const reply=(obj,id=account,status=200)=>Response.json(obj,{status,headers:{'X-KM-Save-Account':id}});
async function fixture(fn){
  const old=globalThis.window, store=new Map(), pending=[];
  let working=raw(0), inPlay=false, revision=7, remote=working, hidden;
  const storage={getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,v),removeItem:k=>store.delete(k)};
  globalThis.window={__kmCloudCheckpoint145:()=>true,__kmCloudSaveGame:{inPlay:()=>inPlay,playingId:()=>slot,working:()=>working},addEventListener:(n,f)=>{assert.equal(n,'pagehide');hidden=f;}};
  try{
    const api=await createAccountSaves({keyForSlot:String,storage,fetchFn:(url,init={})=>{
      if(url==='/api/account')return Promise.resolve(reply({accountId:account}));
      assert.equal(url,'/api/saves/'+slot);
      assert.equal(init.headers['X-KM-Save-Account'],account);
      if(init.method!=='PUT')return Promise.resolve(reply({rev:revision,data:remote}));
      const body=JSON.parse(init.body);
      return new Promise(resolve=>pending.push({body,resolve,keepalive:init.keepalive}));
    }});
    await api.load(slot);inPlay=true;
    const set=(xp,id=100)=>{working=raw(xp,id);};
    const fire=(persisted=false)=>hidden({persisted});
    function ack(i,{commit=true,id=account,rev,status=200}={}){
      const p=pending[i];assert(p);
      if(commit){assert.equal(p.body.rev,revision);revision++;remote=p.body.data;}
      p.resolve(reply({rev:rev??revision},id,status));
    }
    await fn({api,set,fire,ack,pending,store,leave:()=>{inPlay=false;},server:()=>({rev:revision,data:remote}),setServer:(rev,data)=>{revision=rev;remote=data;}});
    await flush();
  }finally{globalThis.window=old;}
}
test('pagehide concurrent stale ACK never clears newer outbox; exact next ACK clears only matching bytes',async()=>{
  for(const order of [[0,1],[1,0]]){
    await fixture(async({set,fire,ack,pending,store,server})=>{
      set(1);fire();set(2);fire();assert.equal(pending.length,2);
      assert(pending.every(x=>x.keepalive));
      assert.equal(store.get(key),envelope(7,raw(2)));
      ack(order[0]);await flush();
      assert.equal(store.get(key),order[0]===0?envelope(7,raw(2)):undefined);
      ack(order[1],{commit:false,status:409});await flush();
      assert.equal(store.get(key),order[0]===0?envelope(7,raw(2)):undefined);
      assert.deepEqual(server(),{rev:8,data:raw(order[0]+1)});
    });
  }
});
test('missing/wrong account or revision ACK cannot clear outbox; exact server receipt reconciles',async()=>{
  for(const failure of [{id:'wrong-synthetic'},{rev:100},{status:500}])await fixture(async({api,set,fire,ack,pending,store,leave,server})=>{
    set(3);fire();assert.equal(pending.length,1);
    ack(0,failure);await flush();
    assert.equal(store.get(key),envelope(7,raw(3)));
    leave();assert.deepEqual(await api.load(slot),server());assert.equal(store.has(key),false);
    assert.equal(pending.length,1);
  });
});
test('bfcache, wrong character identity and stale revision retry are protected',async()=>{
  await fixture(async({api,set,fire,pending,store,leave,setServer})=>{
    set(4);fire(true);assert.equal(pending.length,0);assert.equal(store.size,0);
    set(4,101);fire();assert.equal(pending.length,0);assert.equal(store.size,0);
    set(4);fire();assert.equal(pending.length,1);assert.equal(store.get(key),envelope(7,raw(4)));
    leave();setServer(9,raw(7));assert.deepEqual(await api.load(slot),{rev:9,data:raw(7)});
    assert.equal(pending.length,1);assert.equal(store.get(key),envelope(7,raw(4)));
  });
});
