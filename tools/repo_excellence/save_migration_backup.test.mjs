// R200/H141,158: actual migration SQL, synthetic historical slots, local
// SQLite backup/restore and failed-install rollback. NOT Cloudflare D1
// production recovery, and no live database connection.
import assert from 'node:assert/strict';
import {test} from 'node:test';
import {readFileSync,mkdtempSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {DatabaseSync,backup} from 'node:sqlite';
import {trustedGoldGrant1054} from '../../ops/cloudflare/account/economy1054.mjs';
const root=new URL('../../ops/cloudflare/account/',import.meta.url);
const names=['migration.sql','firebase-migration.sql','economy1054.sql','weekly1055.sql','character1056.sql','generation_guard1057.sql'];
const scripts=names.map(n=>readFileSync(new URL(n,root),'utf8'));
const rows=db=>db.prepare('SELECT account_id,slot,rev,data FROM save_slots ORDER BY account_id,slot').all().map(r=>({...r}));
const scalar=(db,statement)=>Object.values(db.prepare(statement).get())[0];
const schema=db=>db.prepare("SELECT name,type,sql FROM sqlite_master WHERE name NOT LIKE 'sqlite_%' ORDER BY name").all().map(r=>({...r}));
const ledger=db=>({prepare(q){const q0=db.prepare(q);return {bind(...a){return {
 async first(){return q0.get(...a);},async run(){return {success:true,meta:{changes:Number(q0.run(...a).changes)}};},
};}};}});
function transaction(db,fn){db.exec('BEGIN IMMEDIATE');try{fn();db.exec('COMMIT');}catch(e){db.exec('ROLLBACK');throw e;}}
test('R200/H158 synthetic pre-migration backup restores exactly; forward migration preserves old save bytes',async()=>{
 const dir=mkdtempSync(join(tmpdir(),'r200-save-backup-')),db=new DatabaseSync(join(dir,'before.sqlite'));
 let restored;
 try{
  db.exec(scripts[0]);db.exec(scripts[1]);
  const insert=db.prepare('INSERT INTO save_slots(account_id,slot,rev,data) VALUES(?,?,?,?)');
  // Deliberately omit newer fields on the old records; tombstones retain rev.
  insert.run('old-a',0,7,JSON.stringify({cls:'sovalye',lvl:18,xp:11,inv:[{opaque:'keep'}]}));
  insert.run('old-a',1,4,null);
  insert.run('old-b',15,11,JSON.stringify({cls:'cadi',lvl:12,name:'Sentetik',legacy:true}));
  const before=rows(db),beforeSchema=schema(db);
  await backup(db,join(dir,'backup.sqlite'));
  transaction(db,()=>{for(const script of scripts.slice(2))db.exec(script);});
  assert.deepEqual(rows(db),before,'every old data byte/revision/tombstone survives');
  assert.equal(scalar(db,'SELECT COUNT(*) FROM character1056_generations'),0,'old characters are not backfilled');
  assert.equal(scalar(db,'PRAGMA integrity_check'),'ok');
  transaction(db,()=>{for(const script of scripts)db.exec(script);});
  assert.deepEqual(rows(db),before,'migration reapplied without mutation');
  insert.run('new-c',2,1,JSON.stringify({cls:'sovalye',lvl:1}));
  assert.equal(scalar(db,'SELECT COUNT(*) FROM character1056_generations'),1,'new writes are observed');
  restored=new DatabaseSync(join(dir,'backup.sqlite'),{readOnly:true});
  assert.equal(scalar(restored,'PRAGMA integrity_check'),'ok');
  assert.deepEqual(rows(restored),before,'restore exactly reproduces bytes and tombstones');
  assert.deepEqual(schema(restored),beforeSchema,'restore returns to pre-migration schema');
  console.log(JSON.stringify({migrations:names.length,legacySlots:before.length,restoreExact:true,scope:'local SQLite'}));
 }finally{restored?.close();db.close();rmSync(dir,{recursive:true,force:true});}
});
test('R200/H158 failed generation-guard install is rolled back atomically; populated legacy ledger is never reassigned',async()=>{
 const db=new DatabaseSync(':memory:');
 try{
  for(const s of scripts.slice(0,-1))db.exec(s);
  await trustedGoldGrant1054(ledger(db),'synthetic-legacy','legacy-grant',50);
  const before=schema(db);
  assert.throws(()=>transaction(db,()=>db.exec(scripts.at(-1))),/CHECK constraint failed/);
  assert.deepEqual(schema(db),before);
  assert.equal(scalar(db,'SELECT gold FROM econ1054_wallets WHERE owner=\'synthetic-legacy\''),50);
  assert.equal(scalar(db,"SELECT COUNT(*) FROM sqlite_master WHERE name='generation1057_installation'"),0);
  assert.equal(scalar(db,'PRAGMA integrity_check'),'ok');
 }finally{db.close();}
});
test('R200/H141 migration test list corresponds to current local D1 integration order',()=>{
 const native=readFileSync(new URL('v10-d1-local.test.mjs',root),'utf8');
 const match=native.match(/const order=\[([^\]]+)\]/);assert.ok(match,'local D1 test migration order missing');
 assert.deepEqual([...match[1].matchAll(/'([^']+)'/g)].map(x=>x[1]),names);
});
