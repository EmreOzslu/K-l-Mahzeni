import {brorestTitle} from './account/brorest-title.mjs';
import {splitPage} from './split-page.mjs';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {execFileSync,spawnSync} from 'node:child_process';
const ops=path.dirname(fileURLToPath(import.meta.url));
const cfg=JSON.parse(fs.readFileSync(path.join(ops,'beta.wrangler.jsonc')));
if(!cfg.assets.run_worker_first||cfg.preview_urls!==false||cfg.assets.html_handling!=='none')throw Error('Private asset gate misconfigured');
const source=fs.realpathSync(process.argv[2]??path.join(ops,'..','..'));
const candidate=path.resolve(ops,'out-beta');
const account=fs.realpathSync(process.argv[3]??path.join(ops,'account'));
const release=process.env.GITHUB_SHA??process.argv[4];
if(!/^[a-f0-9]{40}$/.test(release??''))throw Error('exact release SHA required');
const list=fs.readFileSync(path.join(ops,'beta.assets'),'utf8').trim().split('\n');
list.push('assets/ui/brorest-fener.webp');
if(list.length<100||list.length!==new Set(list).size)throw Error('Invalid beta allowlist');
const game=path.join(source,'index.html');
if(!fs.statSync(game).isFile()||fs.lstatSync(game).isSymbolicLink())throw Error('Invalid game file');
fs.mkdirSync(candidate);
for(const name of ['manifest.webmanifest','icon-192.png','icon-512.png'])fs.copyFileSync(path.join(source,name),path.join(candidate,name));
for(const name of list){
 if(!/^assets\/[a-zA-Z0-9_./+()\- ]+$/u.test(name)||name.split('/').some(n=>n.startsWith('.'))||!/\.(glb|gltf|bin|webp|png|jpg|jpeg|gif|svg|woff2?|mp3|ogg|wav|js|json|wasm|md|txt|webm|mp4)$/i.test(name))throw Error('Bad reviewed path: '+name);
 const p=path.join(source,name),dest=path.join(candidate,name);
 if(!fs.realpathSync(p).startsWith(source+path.sep)||!fs.lstatSync(p).isFile()||fs.statSync(p).size>26214400)throw Error('Unsafe asset file: '+name);
 fs.mkdirSync(path.dirname(dest),{recursive:true});fs.copyFileSync(p,dest);
}
// Bestiary art is packed only in the authenticated beta, not in demo or Android.
const bestiaryArt=path.join(candidate,'assets/ui/bestiary');fs.mkdirSync(bestiaryArt,{recursive:true});
for(let i=1;i<=10;i++){const fn='folio-'+i+'.webp',f=path.join(account,'bestiary-art',fn);
 if(!fs.realpathSync(f).startsWith(account+path.sep)||!fs.lstatSync(f).isFile()||fs.lstatSync(f).size>600000)throw Error('Invalid bestiary folio: '+fn);
 fs.copyFileSync(f,path.join(bestiaryArt,fn));}
// The standalone authoring tool is private. The beta Worker also checks owner identity at request time.
for(const name of ['editor/animasyon.html','editor/animasyon.css','editor/animasyon.js',
 'vendor/three-r147/build/three.min.js','vendor/three-r147/examples/js/loaders/GLTFLoader.min.js']){
 const from=path.join(source,name),dest=path.join(candidate,name);
 if(!fs.realpathSync(from).startsWith(source+path.sep)||!fs.lstatSync(from).isFile()||fs.statSync(from).size>1048576)throw Error('Unsafe studio asset: '+name);
 fs.mkdirSync(path.dirname(dest),{recursive:true});fs.copyFileSync(from,dest);
}
for(const n of ['signin.html','signin.css','signin.mjs','save-scope.js','gameplay-save.mjs','gameplay-save-canonical.mjs','client.mjs'])fs.copyFileSync(path.join(account,n),path.join(candidate,n));
// Public login art is a reviewed subset, separate from protected game paths.
const signInArt=path.join(candidate,'signin-art');fs.mkdirSync(signInArt);
for(const [from,to] of [['assets/ashbelow-wordmark.svg','wordmark.svg'],
 ...'arbalet|avci|bekci|cadi|dansci|rahibe|rahip|sovalye'.split('|').map(id=>['assets/intro/class-'+id+'.webp','class-'+id+'.webp'])]){
 const f=path.join(source,from);
 if(!fs.realpathSync(f).startsWith(source+path.sep)||!fs.lstatSync(f).isFile()||fs.statSync(f).size>100000)throw Error('Unsafe sign-in art: '+from);
 fs.copyFileSync(f,path.join(signInArt,to));
}
// V9-A27: only comments and whitespace go; names stay, because the game evaluates globals by name.
// Runs after every source patch. If the tool is unavailable, the readable build ships unchanged.
function compact(html){
 const open='<script>',end='</script>';let best=null;
 for(let i=html.indexOf(open);i>=0;i=html.indexOf(open,i+1)){const from=i+open.length,to=html.indexOf(end,from);if(to<0)break;if(!best||to-from>best[1]-best[0])best=[from,to];}
 if(!best||best[1]-best[0]<1e6)throw Error('Game script not found');
 const r=spawnSync('npx',['--yes','esbuild@0.25.0','--minify-whitespace','--charset=utf8','--loader=js','--log-level=error'],{input:html.slice(...best),encoding:'utf8',maxBuffer:64<<20,timeout:120000});
 if(r.status!==0||!(r.stdout?.length>1e6)){console.warn('Compact step skipped:',String(r.stderr||r.error).slice(0,300));return html;}
 console.log('Compact game script:',best[1]-best[0],'->',r.stdout.length);
 return html.slice(0,best[0])+r.stdout+html.slice(best[1]);
}
const output=path.join(candidate,'index.html');
execFileSync(process.execPath,[path.join(account,'patch-game.mjs'),game,output]);
const html=brorestTitle(fs.readFileSync(output,'utf8'));
if(!html.includes('KM_PRIVATE_SAVE_BOOTSTRAP')||html.includes('d2v1:')||!html.includes('</body>'))throw Error('Wrong private game artifact');
fs.copyFileSync(path.join(ops,'km-version.js'),path.join(candidate,'km-version.js'));
// Code and styles leave the page: a returning player downloads them again only when their content changes.
const page=splitPage(compact(html));
if(![...page.files.keys()].some(n=>n.endsWith('.js'))||page.files.size>8)throw Error('Unexpected page split');
for(const [name,text] of page.files)fs.writeFileSync(path.join(candidate,name),text);
fs.writeFileSync(output,page.html.replace('<!--KM_PRIVATE_SAVE_BOOTSTRAP-->',`<meta name="km-release" content="${release}"><!--KM_PRIVATE_SAVE_BOOTSTRAP-->`).replace('</body>',`<script defer src="/km-version.js" data-release="${release}"></script>\n</body>`));
fs.writeFileSync(path.join(candidate,'version.json'),JSON.stringify({release})+'\n');
console.log('Page',page.html.length,'+',[...page.files].map(([n,t])=>n+' '+t.length).join(', '));
console.log('Verified private asset set:',list.length);


