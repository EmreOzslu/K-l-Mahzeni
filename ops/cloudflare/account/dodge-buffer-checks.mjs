import {strict as a} from 'node:assert';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import {patchDodgeBuffer} from './dodge-buffer.mjs';
const full=patchDodgeBuffer(readFileSync(process.argv[2]||'index.html','utf8'));
const start=full.indexOf('const INB10='),end=full.indexOf('const FLW10=',start);
a.ok(start>=0&&end>start);
const code=full.slice(start,end);
let t=1, roll=0;
const events={},g={
 P:null,Z:null,MODE:'play',PANEL:null,document:{hidden:false,addEventListener:(k,f)=>events[k]=f},
 DLG:{},IN27:{},PRO10:{},BT77:{},LOADCARD297:{paused:()=>!!g.loading},
 IBUF:{i:1},TQ26:{i:1},AIMO:{queue:{}},RCH2:1,RCHT2:0,XTICK:[],
 addEventListener:(k,f)=>events[k]=f,dlgPassive146:()=>false,
 switchZone(){this.Z={kind:'dungeon',floor:7}},openPanel(){g.PANEL='gear'},
 doRoll(){if(!g.P.roll&&g.RCH2>0){roll++;g.RCH2--;g.P.roll=.34}},useSkill(){return true;},
 performance:{now:()=>t}
};
runInNewContext(code,g);
const tick=()=>{for(const f of g.XTICK)f();};
function init(cls='sovalye',remaining=.08){g.P={cls,roll:remaining,rollCd:.4,ail:{}};g.Z={kind:'dungeon',floor:1};g.RCH2=1;g.RCHT2=0;g.PANEL=null;g.loading=false;g.document.hidden=false;t+=500;events.blur();roll=0;}
for(const cls of ['sovalye','cadi']){
 init(cls);g.doRoll();a.equal(roll,0);a.equal(g.IBUF.i,-1);a.equal(g.TQ26.i,-1);a.equal(g.AIMO.queue,null);
 t+=75;g.P.roll=0;tick();tick();a.equal(roll,1);
}
init();g.doRoll();g.P.roll=0;t+=121;tick();a.equal(roll,0);
init();g.doRoll();g.switchZone();g.P.roll=0;tick();a.equal(roll,0);
init();g.doRoll();g.P={...g.P,roll:0};tick();a.equal(roll,0);
init();g.doRoll();events.blur();g.P.roll=0;tick();a.equal(roll,0);
init();g.doRoll();g.openPanel();g.P.roll=0;tick();a.equal(roll,0);
init();g.doRoll();g.P.ail.frozen=1;g.P.roll=0;tick();a.equal(roll,0);
init();g.doRoll();g.loading=true;g.P.roll=0;tick();g.loading=false;tick();a.equal(roll,0);
init();g.doRoll();g.P.dead=true;g.P.roll=0;tick();a.equal(roll,0);
init('sovalye',.22);g.doRoll();g.P.roll=0;tick();a.equal(roll,0);
init('sovalye',0);g.RCH2=0;g.RCHT2=.06;g.doRoll();g.RCH2=1;t+=60;tick();a.equal(roll,1);
init('sovalye',0);g.doRoll();a.equal(roll,1);
init('avci',0);g.doRoll();a.equal(roll,1);
init('cadi',0);g.Z.pvp=true;g.doRoll();a.equal(roll,1);
console.log('Two classes: 120 ms dodge, charges, expiry, reset, and legacy routes verified.');
