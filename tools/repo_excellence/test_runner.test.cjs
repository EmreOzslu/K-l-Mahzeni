'use strict';
const {test}=require('node:test'),a=require('node:assert/strict'),fs=require('node:fs'),p=require('node:path');
const {suites,parse,select,safeEnv,diagnostic,command,runSuite,sourceState}=require('./test_runner.cjs');
test('Stable unique suite IDs, real paths and explicit browser gating',()=>{
 a.equal(new Set(suites.map(s=>s.id)).size,suites.length);
 for(const s of suites){a.match(s.id,/^R200-/);a.ok(fs.existsSync(p.resolve(__dirname,'../..',s.file)),s.file);}
 a.ok(select(parse([])).every(s=>s.mode!=='browser'));
 a.throws(()=>select(parse(['--suite','R200-mobile-browser'])),/include-browser/);
 a.equal(select(parse(['--suite','R200-mobile-browser','--include-browser'])).length,1);
 a.equal(select(parse(['--tag','save'])).filter(s=>s.id==='R200-save-properties').length,1);
});
test('Reject unknown options, unknown IDs and invalid seeds',()=>{
 for(const v of ['-1','4294967296','1e3','foo'])a.throws(()=>parse(['--seed',v]));
 a.throws(()=>parse(['--suite']));a.throws(()=>parse(['--bad']));
 a.throws(()=>select(parse(['--suite','not-a-test'])));a.throws(()=>select(parse(['--tag','wrong'])));
});
test('Minimal process environment excludes credentials and arbitrary overrides',()=>{
 const env=safeEnv(9,{PATH:'/bin',HOME:'/tmp',GITHUB_TOKEN:'bad',NODE_OPTIONS:'bad',KM_TARIH:'wrong',KM_TOHUM:'wrong',KM_GAME_ROOT:'wrong'});
 a.deepEqual(env,{TZ:'UTC',NODE_ENV:'test',KM_TOHUM:'9',KM_TARIH:'2026-12-24',PYTHONDONTWRITEBYTECODE:'1',PATH:'/bin',HOME:'/tmp'});
 a.match(diagnostic('token=abcd person@email.invalid https://some.invalid/private'),/\[redacted\]/);
 a.doesNotMatch(diagnostic('token=abcd person@email.invalid https://some.invalid/private'),/abcd|person@email|some\.invalid/);
});
test('Failures remain failures; replay command preserves the seed',()=>{
 const s=suites.find(s=>s.id==='R200-save-properties');
 const result=runSuite(s,{seed:'7'},()=>({status:2,stdout:'token=leak',stderr:'fault'}));
 a.equal(result.status,'failed');a.match(result.replay,/--seed 7$/);a.doesNotMatch(result.diagnostic,/leak/);
 a.equal(runSuite(s,{seed:'7'},()=>({status:0})).status,'passed');
 a.equal(runSuite(s,{seed:'7'},()=>({status:null,error:{code:'ETIMEDOUT'}})).reason,'ETIMEDOUT');
 a.equal(runSuite(s,{seed:'7'},()=>{throw Error('spawn failed')}).status,'failed');
 a.equal(command(s)[1][0],'--test');
});

test('Exact report source evidence rejects dirty/unavailable Git state',()=>{
 const sha='a'.repeat(40);
 let fake=(exe,args)=>args[0]==='rev-parse'?{status:0,stdout:sha+'\n'}:{status:0,stdout:''};
 a.deepEqual(sourceState(fake),{commit:sha,clean:true});
 fake=(exe,args)=>args[0]==='rev-parse'?{status:0,stdout:sha}:{status:0,stdout:'?? local\0'};
 a.deepEqual(sourceState(fake),{commit:sha,clean:false});
 a.deepEqual(sourceState(()=>({status:128})),{commit:null,clean:false});
 a.deepEqual(sourceState(()=>{throw Error('git unavailable')}),{commit:null,clean:false});
});
