const fs=require('node:fs'),vm=require('node:vm'),a=require('node:assert/strict'),path=require('node:path');
const f=process.argv[2]||path.resolve(__dirname,'../../src/js/x/77_faz2.js');
function run(f){
 const s=fs.readFileSync(f,'utf8');
 const source=s.slice(s.indexOf('const TL77='),s.indexOf("if(typeof rm9Reconnect")).replace(/function (batSvg77|daySvg77)\(([^)]*)\)\{/g,'function $1($2){fmt++;');
 return JSON.parse(vm.runInNewContext(`
 const XTICK=[];let MODE='play',ms=0,wall=0,fmt=0,reads=0,leave=0;const html=[],navigator={},performance={now:()=>ms};
 const Date=class{getHours(){return Math.floor(wall/3600)%24;}getMinutes(){return Math.floor(wall/60)%60;}};
 const document={body:{appendChild(){}},createElement:()=>({set innerHTML(v){html.push([ms,v]);}})};
 const NET={on:true,peers:[]},RM9={},rm9Clear=()=>{},rm9Unpub=()=>{},netLeave=()=>{leave++;NET.on=false;},T76=x=>x,msg=()=>{},renderPanelIf=null;
 `+source+`
 const peer=x=>({get open(){reads++;return x;}});
 for(let i=0;i<720;i++){
 ms=i*1000;wall=18*3600+55*60+i;
 if(i===7)TL77.bat={level:.214,charging:false};
 if(i===27)TL77.bat.level=.196;
 if(i===31)TL77.bat.charging=true;
 if(i===80)TL77.bat.level=.200;
 if(i===110)TL77.bat.level=.272;
 if(i===220)TL77.bat.level=.282;
 if(i===500)TL77.bat=null;
 if(i===30)NET.peers=[peer(false),null,peer(true),...Array.from({length:33},()=>peer(false))];
 if(i===80)NET.peers=[null,peer(false)];if(i===100)NET.peers=[peer(true),peer(false)];
 if(i===120)NET.peers=undefined;
 if(i===490){NET.on=true;NET.peers=[peer(true),peer(false)];}
 if(i===505)MODE='menu';if(i===544)MODE='play';
 XTICK[0]();XTICK[1]();
 }
 JSON.stringify({html,fmt,reads,leave})
 `));
}
const c=run(f);a.equal(c.leave,1);a.ok(c.fmt<50);
if(process.argv[3]){const b=run(process.argv[3]);a.deepEqual(c.html,b.html);a.equal(c.leave,b.leave);a.ok(c.reads<b.reads);console.log({clockWrites:c.html.length,svgCalls:[b.fmt,c.fmt],peerReads:[b.reads,c.reads],soloTimeouts:c.leave});}
