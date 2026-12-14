const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const sha='a'.repeat(40),next='b'.repeat(40);const source=fs.readFileSync('km-version.js','utf8');
function node(tag){return {tag,style:{},children:[],setAttribute(k,v){this[k]=v},append(...x){this.children.push(...x)},remove(){this.removed=true}};}
async function check(release,validContent=true,ok=true,hidden=false){
 let fetched=0,reload=0; const body=node('body');
 const document={currentScript:{dataset:{release:sha},src:'https://example.org/km-version.js'},hidden,documentElement:{lang:'tr'},getElementById:()=>null,createElement:node,addEventListener(){},body};
 let probe;const window={addEventListener(ev,fn){if(ev==='load')probe=fn},confirm:()=>true,location:{reload(){reload++}}};
 vm.runInNewContext(source,{document,window,URL,Date,AbortSignal,setInterval(){},fetch:async(url,opt)=>{fetched++;assert.equal(url.href,'https://example.org/version.json');assert.equal(opt.cache,'no-store');return {ok,headers:{get:()=>validContent?'application/json':'text/html'},json:async()=>({release})};}});
 await probe();
 assert.equal(body.children.length,Number(!hidden&&ok&&validContent&&release===next));
 assert.equal(fetched,Number(!hidden));
 if(body.children.length){assert.equal(reload,0);body.children[0].children[1].onclick();assert.equal(reload,1);body.children[0].children[2].onclick();assert.equal(body.children[0].removed,true);}
}
(async()=>{await check(sha);await check(next);await check(next,false);await check(next,true,false);await check(next,true,true,true);await check('garbage');console.log('six notifier cases passed');})().catch(e=>{console.error(e);process.exitCode=1;});
