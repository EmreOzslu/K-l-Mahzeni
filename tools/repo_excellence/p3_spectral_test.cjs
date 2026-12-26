'use strict';
// R200/159: positive and negative Spectral contract lint in isolated directory.
const assert=require('node:assert/strict'),fs=require('node:fs'),os=require('node:os'),path=require('node:path'),{spawnSync}=require('node:child_process');
const executable=path.resolve(__dirname,'../../node_modules/.bin/spectral');
const rules=path.join(__dirname,'p3_spectral.json');
const doc=JSON.parse(fs.readFileSync(path.join(__dirname,'p3_openapi.json'),'utf8'));
function lint(file){return spawnSync(executable,['lint','--fail-severity','warn','--format','json','--ruleset',rules,file],{cwd:__dirname,encoding:'utf8',timeout:60000});}
const good=lint(path.join(__dirname,'p3_openapi.json'));
assert.equal(good.status,0,good.stderr+'\n'+good.stdout);
const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'r200-spectral-negative-'));
try{
 fs.copyFileSync(path.join(__dirname,'save_api_contracts.schema.json'),path.join(tmp,'save_api_contracts.schema.json'));
 const bad=structuredClone(doc);bad.servers[0].url='https://production.invalid';
 delete bad.paths['/api/saves/{slot}'].put.operationId;
 delete bad.paths['/api/v10/weekly/reserve'].post.requestBody;
 const name=path.join(tmp,'p3-openapi-bad.json');fs.writeFileSync(name,JSON.stringify(bad,null,2));
 const r=lint(name);assert.notEqual(r.status,0,'negative lint must fail');
 const diagnostics=JSON.parse(r.stdout);
 const codes=new Set(diagnostics.map(x=>x.code));
 for(const code of ['ashbelow-loopback-only','operation-operationId','ashbelow-write-body'])assert(codes.has(code),JSON.stringify(diagnostics));
 console.log(JSON.stringify({positive:'passed',negative:'rejected',requiredDiagnostics:3,diagnostics:[...codes]}));
}finally{fs.rmSync(tmp,{recursive:true,force:true});}
