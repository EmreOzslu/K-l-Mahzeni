const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const text=fs.readFileSync(require('node:path').join(__dirname,'../../src/js/x/62_dovus.js'),'utf8');
const code=text.slice(text.indexOf('const DV62='),text.indexOf('function perfect62'));
const writes=[];
const ctx=vm.createContext({writes});
vm.runInContext(`
  const P={x:3,z:5};
  let allocations=0, calls=0, used=null, visible=true;
  const el={style:{},classList:{remove(){},add(){}}};
  const document={createElement:()=>el,body:{appendChild(){}}};
  function toScreen(x,y,z,out){
    calls++; if(!out){allocations++;return [x*10,z*10,visible];}
    if(used&&used!==out)throw Error('new projection scratch');
    used=out;out[0]=x*10;out[1]=z*10;out[2]=visible;return out;
  }
`+code,ctx);
const run=s=>vm.runInContext(s,ctx);
run("lbl62('KIRILDI','#ffe',7,8)");
assert.equal(run("el.textContent+' '+el.style.left+' '+el.style.top"),'KIRILDI 70px 80px');
run("lbl62('KARŞI VURUŞ','#fff'); visible=false; lbl62('GİZLİ','#ffe',1,2)");
assert.equal(run("el.textContent+' '+el.style.left+' '+el.style.top"),'KARŞI VURUŞ 30px 50px');
run("for(let i=0;i<1000;i++)lbl62('TEST','#aaa',i,i);");
assert.equal(run('allocations'),0);assert.equal(run('calls'),1003);
console.log('509: 1003 projections without temporary result arrays; positions and clipping unchanged.');
