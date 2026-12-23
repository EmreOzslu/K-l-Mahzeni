import assert from 'node:assert/strict';
import {ashIntent008 as state} from './input-intent.mjs';
const p={},z={},q={i:1,p,z,key:'c_atestopu',t:1000};
const c={valid:true,p,z,key:q.key,ready:true};
const checks=[
 [q,c,1001,'accept'],[q,{...c,ready:false},1001,'wait'],
 [q,c,1120,'accept'],[q,c,1121,'drop'],
 [{...q,i:-1},c,1000,'empty'],[q,{...c,valid:false},1010,'drop'],
 [q,{...c,p:{}},1001,'drop'],[q,{...c,z:{}},1001,'drop'],
 [q,{...c,key:'c_zincir'},1001,'drop'],
];
for(const [intent,f,now,want] of checks)assert.equal(state(intent,f,now),want);
console.log('PASS 9 timestamp, scope, identity and retirement input-buffer policies');

// 954 protected beta integration: inspect and execute actual emitted helpers,
// not a duplicate implementation. Pass the readable full patch-game output.
if(process.argv[2]){
 const {readFileSync}=await import('node:fs'),{runInNewContext}=await import('node:vm');
 const full=readFileSync(process.argv[2],'utf8');
 const start=full.indexOf('const TQ26={i:-1,t:0,serial:'),end=full.indexOf('{const p=openPanel;',start);
 assert.ok(start>=0&&end>start);
 assert.ok(full.includes('if(!q.repeating&&!q.attempted){')&&full.includes('if(skillLocal008()){queueIntent008(q.i,intent,cast);return;}'));
 assert.ok(full.includes('until:performance.now()+(skillScope631()?120:ttl)')&&full.includes('if(skillLocal008()&&TQ26.touch)clearIntent008();'));
 assert.ok(full.includes('if(TQ26.local)clearIntent008();else TQ26.i=-1;')&&full.includes('if(typeof skillClear631===\'function\')skillClear631();'));
 let now=1000,casts=0,lastAim=null,used=true;
 const oldWeapon={},P={cls:'sovalye',dead:false,load:['basic','arc','step'],cds:{},ail:{},eq:{weapon:oldWeapon},actStamp:1,rollCd:0,roll:0,busy:.08};
 const g={P,Z:{kind:'dungeon'},MODE:'play',PANEL:null,document:{hidden:false},IN27:{},PRO10:{},BT77:{},DLG:{},LOADCARD297:{paused:()=>false},NET:{on:false},LAND87:{blocked:false},AIMO:{queue:null},BOON_OPEN:false,OD127:{on:0},dlgPassive146:()=>false,performance:{now:()=>now},useSkill(){casts++;return used}};
 runInNewContext(full.slice(start,end)+';globalThis.qa={TQ26,queueIntent008,consumeIntent008,skillClear631,skillLocal008}',g);
 const {qa}=g,marker=()=>{const marks=new Set();return {marks,classList:{add:k=>marks.add(k),remove:k=>marks.delete(k)}};};
 const b=marker(),b2=marker(),aim={dx:.4,dz:-.9};
 const intent=(slot=1,btn=b)=>({i:slot,b:btn,aim,weapon:P.eq.weapon,stamp:P.actStamp,rollCd:P.rollCd,roll:P.roll});
 const fire=(t,a)=>{casts++;lastAim=a;return used};
 const pending=(slot=1,btn=b)=>qa.queueIntent008(slot,intent(slot,btn),fire);
 const shown=btn=>btn.marks.has('aimWait954');
 pending();assert.equal(qa.TQ26.i,1);assert.ok(shown(b));assert.equal(qa.consumeIntent008(),true);assert.equal(casts,0);
 P.busy=0;now+=100;assert.equal(qa.consumeIntent008(),true);assert.equal(casts,1);assert.equal(lastAim,aim);assert.equal(qa.TQ26.i,-1);assert.ok(!shown(b));
 qa.consumeIntent008();assert.equal(casts,1); // one release, never repeats
 P.busy=.1;pending();now+=121;P.busy=0;assert.equal(qa.consumeIntent008(),false);assert.ok(!shown(b));
 pending();P.actStamp++;assert.equal(qa.consumeIntent008(),false);assert.ok(!shown(b));
 pending();P.roll=.3;P.rollCd=.5;assert.equal(qa.consumeIntent008(),false);assert.ok(!shown(b));P.roll=P.rollCd=0;
 pending();P.eq.weapon={};assert.equal(qa.consumeIntent008(),false);assert.ok(!shown(b));P.eq.weapon=oldWeapon;
 pending();g.PANEL='inv';assert.equal(qa.consumeIntent008(),false);assert.ok(!shown(b));g.PANEL=null;
 pending();g.BOON_OPEN=true;assert.equal(qa.consumeIntent008(),false);assert.ok(!shown(b));g.BOON_OPEN=false;
 pending();P.tpCast=.2;assert.equal(qa.consumeIntent008(),false);assert.ok(!shown(b));P.tpCast=0;
 pending();pending(0,b2);assert.equal(qa.TQ26.i,1);assert.ok(shown(b)&&!shown(b2)); // discrete priority preserved
 pending(2,b2);assert.equal(qa.TQ26.i,2);assert.ok(!shown(b)&&shown(b2)); // superseding touch
 qa.skillClear631();assert.ok(!shown(b2));assert.equal(qa.TQ26.i,-1);
 g.AIMO.queue={b};b.classList.add('aimWait954');qa.skillClear631();assert.ok(!shown(b));assert.equal(g.AIMO.queue,null);
 P.cds.arc=.13;pending();assert.equal(qa.TQ26.i,-1);assert.ok(!shown(b));P.cds.arc=0;
 used=false;pending();assert.equal(qa.consumeIntent008(),true);qa.consumeIntent008();assert.equal(casts,2);assert.equal(qa.TQ26.i,-1);assert.ok(!shown(b));
 g.NET.on=true;assert.equal(qa.skillLocal008(),false);g.NET.on=false;assert.equal(qa.skillLocal008(),true);
 console.log('PASS protected packaged 954/008: one final aim, expiry, weapon/action/dodge/panel/boon/portal clear, discrete priority, marker cleanup, rejection and scope');
}
