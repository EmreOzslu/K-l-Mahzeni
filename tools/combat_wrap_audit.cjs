'use strict';
const fs=require('node:fs'),path=require('node:path');
const acorn=(()=>{
  try{return require('acorn');}catch(_){
    try{return require('internal/deps/acorn/acorn/dist/acorn');}catch(err){
      throw new Error('Install acorn or run node --expose-internals tools/combat_wrap_audit.cjs',{cause:err});
    }
  }
})();
const TARGET=new Set(['dealHit','killEnemy']);
const fn=n=>n&&['FunctionDeclaration','FunctionExpression','ArrowFunctionExpression'].includes(n.type);
const parse=s=>acorn.parse(s,{ecmaVersion:'latest',locations:true,allowReturnOutsideFunction:true});
function walk(n,call,p=[]){
  if(!n||typeof n.type!=='string')return;
  call(n,p);
  for(const x of Object.values(n)){
    if(Array.isArray(x))for(const a of x)walk(a,call,[...p,n]);
    else walk(x,call,[...p,n]);
  }
}
function sourcePaths(root){
  const walkDir=p=>fs.readdirSync(p,{withFileTypes:true}).flatMap(e=>{
    const full=path.join(p,e.name);
    return e.isDirectory()?walkDir(full):/^\d.*\.js$/.test(e.name)?[full]:[];
  });
  const paths=walkDir(path.join(root,'src','js'));
  const base=p=>path.basename(p),seq=p=>parseInt(base(p),10),isNew=p=>p.includes(path.sep+'x'+path.sep);
  const cmp=(a,b)=>a<b?-1:a>b?1:0;
  return paths.sort((a,b)=>Number(isNew(a))-Number(isNew(b))||(isNew(a)?seq(a)-seq(b):0)||cmp(base(a),base(b)));
}
function scan(root){
  const entries={dealHit:[],killEnemy:[]}, bases={dealHit:[],killEnemy:[]},listeners=[];
  for(const file of sourcePaths(root)){
    const source=fs.readFileSync(file,'utf8'),ast=parse(source),local={dealHit:[],killEnemy:[]};
    const rel=path.relative(root,file).replaceAll(path.sep,'/');
    const row=(n,o)=>({file:rel,line:n.loc.start.line,...o});
    walk(ast,(node,parents)=>{
      if(node.type==='FunctionDeclaration'&&TARGET.has(node.id?.name))bases[node.id.name].push(row(node,{}));
      if(node.type==='VariableDeclarator'&&node.id.type==='Identifier'&&node.init?.type==='Identifier'&&TARGET.has(node.init.name)){
        local[node.init.name].push({alias:node.id.name,at:node.start,scope:parents.filter(x=>['Program','BlockStatement','FunctionExpression','FunctionDeclaration','ArrowFunctionExpression'].includes(x.type))});
      }
      if(node.type==='CallExpression'&&node.callee.type==='MemberExpression'&&node.callee.object.name==='ON'&&node.callee.property.name==='add'){
        const [event,,priority,id]=node.arguments;
        if(['hit','preHit','postHit','kill'].includes(event?.value)){
          const pr=priority?.type==='UnaryExpression'?-priority.argument.value:priority?.value;
          listeners.push(row(node,{event:event.value,id:id?.value??null,priority:pr??null}));
        }
      }
      if(node.type!=='AssignmentExpression'||node.left.type!=='Identifier'||!TARGET.has(node.left.name))return;
      const name=node.left.name,rhs=node.right,referenced=new Set();
      if(fn(rhs)&&rhs.body)walk(rhs.body,n=>{if(n.type==='Identifier')referenced.add(n.name);});
      const aliases=local[name].filter(a=>a.at<node.start&&referenced.has(a.alias)&&a.scope.every(x=>parents.includes(x)))
        .map(a=>a.alias);
      const atBoot=!parents.some((p,i)=>fn(p)&&
        !(parents[i-1]?.type==='CallExpression'&&parents[i-1].callee===p));
      // Assignments inside repeatable functions are distinctly reported.
      const kind=fn(rhs)?aliases.length?'wrapper':'unresolved-replacement':'non-function-assignment';
      entries[name].push(row(node,{atBoot,kind,aliases,start:node.start,end:node.end,
        slice:source.slice(node.start,node.end)}));
    });
  }
  return {entries,bases,listeners};
}
if(require.main===module){
  const root=path.resolve(process.argv[2]||path.join(__dirname,'..'));
  const report=scan(root);
  for(const name of TARGET){
    const rows=report.entries[name],count=rows.filter(r=>r.atBoot&&r.kind==='wrapper').length;
    console.log(name+' '+count+' boot wrappers; assignments '+rows.length+'; base '+report.bases[name].map(r=>r.file+':'+r.line));
    for(const {file,line,atBoot,kind,aliases} of rows)console.log([file+':'+line,atBoot?'boot':'deferred',kind,aliases.join(',')].join('\t'));
  }
  for(const x of report.listeners)console.log(['ON',x.event,x.priority,x.id,x.file+':'+x.line].join('\t'));
}
module.exports={scan,parse,walk};
