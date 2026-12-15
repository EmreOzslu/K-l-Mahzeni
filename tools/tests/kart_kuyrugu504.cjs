const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
const root=process.env.KM_A3_ROOT||path.join(__dirname,'../..');
const after=fs.readFileSync(process.argv[2]||path.join(root,'src/js/x/60_ilk.js'),'utf8');
const before=process.argv[3]?fs.readFileSync(process.argv[3],'utf8'):null;
/* 591: Thyra rehberi (#reh96) ilk katta mahzende görünür; kuyruk onu yine mahzende sorgulamaz (kendi panel/diyalog kapısı 96'da) */
assert.match(fs.readFileSync(path.join(root,'src/css/472_apk_panel.css'),'utf8'),/\.dun60\s+:is\(#xtip,#tut25\)\s*\{\s*display:none!important/);
const subset=s=>s.slice(s.indexOf('const Q60='));
const cards=['dlg','gate27','achT','ach5','xtip','tut25','reh96'],hidden=cards.slice(-3);
const run=s=>{
 let now=0,zone='town',step=0,qReads=0,cReads=0,beforeZone=false,dReads=0,dStyles=0;
 const checks=[];
 const state=cards.map(id=>{const cl=new Set();return {id,isConnected:true,show:true,cl,classList:{contains:x=>cl.has(x),add:x=>cl.add(x),remove:(...x)=>x.forEach(k=>cl.delete(k))}}});
 const find=s=>state.find(x=>s.startsWith('#'+x.id)||s=='.'+x.id);
 const ctx=vm.createContext({XTICK:[],ZK60:zone,performance:{now:()=>now},
   document:{querySelector(s){qReads++;if(zone==='dun')dReads++;const c=find(s);return c?.show?c:null;},
   querySelectorAll(s){qReads++;if(zone==='dun')dReads++;return hidden.map(i=>state.find(c=>c.id===i)).filter(c=>c.cl.has('q60'));}},
   getComputedStyle(e){cReads++;if(zone==='dun')dStyles++;return {display:zone==='dun'&&hidden.includes(e.id)?'none':'block',visibility:'visible',opacity:1};},
   clearTimeout(){},setTimeout(){return 1;}});
 vm.runInContext(subset(s)+"\nQ60.push('#reh96');",ctx);
 for(step=0;step<150;step++){
   zone=step>=30&&step<130?'dun':'town';ctx.ZK60=zone;now+=401;
   for(let i=0;i<cards.length;i++)state[i].show=hidden.includes(cards[i])?true:(step+i*3)%(i+3)===0;
   ctx.XTICK[0]();
   const visible=state.filter(c=>c.show&&!c.cl.has('q60')&&!(zone==='dun'&&hidden.includes(c.id))).map(c=>c.id);
   checks.push(visible);
   if(zone==='dun')assert.ok(hidden.every(i=>!state.find(c=>c.id===i).cl.has('q60')));
 }
 return {checks,qReads,cReads,dReads,dStyles};
};
const a=run(after);
assert.equal(a.dReads,401);
if(before){const b=run(before);assert.deepEqual(a.checks,b.checks);assert.equal(b.dReads,700);assert.ok(a.dStyles<b.dStyles); console.log('dungeon selectors',b.dReads,'→',a.dReads,'computed styles',b.dStyles,'→',a.dStyles,'visible cards identical');}
else console.log('dungeon no hidden-card queries after boundary; town and dungeon behavior passed');
