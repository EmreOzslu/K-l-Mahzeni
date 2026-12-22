#!/usr/bin/env node
'use strict';
const {readFileSync}=require('node:fs'), {execFileSync}=require('node:child_process');
const {resolve}=require('node:path');
const core=require('./core.cjs');
const engine=core.create(readFileSync(resolve(__dirname,'modules.txt'),'utf8'));
if(require.main===module){
 try{
  const args=process.argv.slice(2);if(args.includes('--help')){
   console.log('node tools/ash-brief/cli.cjs [--json|--catalog] [--root /checkout] [prompt]\nPrompt omitted: standard input. No commands from prompts will run.');process.exit(0);
  }
  const i=args.indexOf('--root');const root=i>=0?args.splice(i,2)[1]:resolve(__dirname,'../..');
  if(i>=0&&!root)throw new Error('--root için yol eksik');
  const j=args.indexOf('--json');const asJson=j>=0;if(asJson)args.splice(j,1);
  if(args.length===1&&args[0]==='--catalog'){console.log(JSON.stringify(engine.modules(),null,2));process.exit(0);}
  let paths=null;try{
   paths=execFileSync('git',['-C',root,'ls-files','-z'],{encoding:'utf8',stdio:['ignore','pipe','ignore'],timeout:2500,maxBuffer:4*1024*1024}).split('\0').filter(Boolean);
  }catch{}
  const prompt=args.length?args.join(' '):readFileSync(0,'utf8');
  const z=engine.route(prompt,{paths});console.log(asJson?JSON.stringify(z,null,2):core.brief(z));
 }catch(e){console.error(e.message);process.exitCode=2;}
}
