const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const main=fs.readFileSync(path.join(__dirname,'../../src/js/paket/60_final.js'),'utf8');
const cut=main.slice(main.indexOf('/* 1)'),main.indexOf('/* 2)'));
const ctx=vm.createContext({console});
vm.runInContext(`
const make=(id='')=>{
 const target={id,style:{},handlers:{},_cls:new Set(),contains(n){return n===this;},setAttribute(){},
  setPointerCapture(i){this.capture=i;},getBoundingClientRect:()=>({left:705,right:775,top:232,bottom:302,width:70,height:70}),
  addEventListener(k,f){(this.handlers[k]??=[]).push(f);}};
 target.classList={add:k=>target._cls.add(k),remove:k=>target._cls.delete(k),toggle(k,v){if(v)target._cls.add(k);else target._cls.delete(k);}};
 return target;
};
const buttons=Object.fromEntries(Array.from({length:5},(_,i)=>['s'+i,make('s'+i)]));
const fromDoc=make(),bus=make(),doc=make();
const document=Object.assign(doc,{hidden:false,getElementById:k=>buttons[k],createElement:()=>make(),body:{appendChild(){}}});
const addEventListener=bus.addEventListener.bind(bus);
let now=1000;const performance={now:()=>now};
const setTimeout=f=>{f();return 0;},clearTimeout=()=>{},XTICK=[],innerWidth=851,innerHeight=393;
class Vec {set(x,y,z){this.x=x;this.y=y;this.z=z;return this;}}
class Obj {constructor(){this.position=new Vec();this.rotation={};this.scale=new Vec();}
 add(...items){for(const it of items)it.parent=this;}
 remove(q){q.parent=null;}}
class Geom {translate(){return this;}dispose(){}}
class Material {color={setHex:c=>{this.hex=c;}}}
class Mesh extends Obj {constructor(_,m){super();this.material=m;}}
const THREE={Vector2:Vec,Vector3:Vec,Group:Obj,Mesh,PlaneGeometry:Geom,RingGeometry:Geom,CircleGeometry:Geom,MeshBasicMaterial:Material,Plane:Geom,DoubleSide:0,
 Raycaster:class {ray={intersectPlane:(_,v)=>v.set(this.v.x,0,-2*this.v.y)};setFromCamera(v){this.v=v;}}};
let MODE='play',PANEL=null,P={x:3,z:6,busy:0,dead:false,load:['bow','rain','ward','chain'],cds:{},actStamp:4},Z={kind:'dungeon',group:new Obj(),enemies:[]};
const INP={padAim:false,joy:{id:8},hold:[0,0,0,0,0]},camera={};
const SKILLS={bow:{a:'proj'},rain:{a:'rain',p:{r:3}},ward:{a:'buff'},chain:{a:'chain'}},ARCH_RANGE={proj:14,rain:12,chain:11};
const renderer={domElement:make()};
let aimArrays=0,aimProjections=0,aimOut=null;
const toScreen=(x,y,z,out)=>{if(!out){aimArrays++;return [300,180,true];}
 if(aimOut&&aimOut!==out)throw new Error('Nişan projeksiyonu yeni tampon kullandı');
 aimOut=out;aimProjections++;out[0]=300;out[1]=180;out[2]=true;return out;};
const T16=x=>x,auInit=()=>{},sfx=()=>{},losClear=()=>true,dist=Math.hypot,TLOCK=null;
let casts=[];
function aimTarget(){return {x:3,z:11,e:{kind:'auto'}};}
function useSkill(i){const lock=INP.padAim,flag=INP.skillAim311,t=aimTarget(ARCH_RANGE[SKILLS[P.load[i]].a]);P.actStamp++;casts.push({i,t,lock,flag});return true;}
function ev(type,x,y,id=9,pointerType='touch'){return {type,pointerId:id,pointerType,clientX:x,clientY:y,stopImmediatePropagation(){this.stopped=true;},preventDefault(){}};}
const trigger=(bus,key,event)=>{for(const f of bus.handlers[key]||[])f(event);return event;};
const down=(i,x=620,y=250,id=9,pType='touch')=>trigger(buttons['s'+i],'pointerdown',ev('pointerdown',x,y,id,pType));
const move=(x,y,id=9)=>trigger(bus,'pointermove',ev('pointermove',x,y,id));
const up=(x=620,y=250,id=9)=>trigger(bus,'pointerup',ev('pointerup',x,y,id));
`+cut,ctx);
const run=s=>vm.runInContext(s,ctx),ok=s=>assert.ok(run(s),s);
ok("down(0).stopped&&casts.length===0&&AIMO.i===0&&buttons.s0.capture===9");
ok("now+=130;move(690,250);casts.length===0&&AIMO.on&&INP.skillAim311&&INP.joy.id===8");
ok("move(700,250,8);up(701,250,8);casts.length===0&&AIMO.i===0");
ok("up(690,250);casts.length===1&&casts[0].i===0&&casts[0].t.x===17&&casts[0].t.z===6&&!casts[0].t.e&&casts[0].lock&&casts[0].flag");
ok("!AIMO.on&&!AIMO.fire&&!INP.padAim&&!INP.skillAim311&&P.skillAimStamp311===P.actStamp&&INP.joy.id===8&&!INP.hold.some(Boolean)");
ok("down(0);up();casts.length===2&&casts.at(-1).t.e.kind==='auto'&&!casts.at(-1).flag");
ok("down(2);move(690,250);up(690,250);casts.length===3&&casts.at(-1).i===2&&!casts.at(-1).flag");
ok("P.busy=.2;down(0);move(620,175);up(620,175);casts.length===3&&!!AIMO.queue");
ok("P.busy=0;now+=310;XTICK[0]();casts.length===4&&casts.at(-1).t.z<-7&&casts.at(-1).t.x===3&&!AIMO.queue");
ok("P.busy=.2;down(0);move(690,250);up(690,250);P.busy=0;now+=451;XTICK[0]();casts.length===4&&!AIMO.queue");
ok("down(0);const cx=AIMO.grab.cancelX,cy=AIMO.grab.cancelY;move(cx,cy);up(cx,cy);casts.length===4&&!AIMO.on");
ok("down(0);move(650,250);move(621,250);up(621,250);casts.length===4&&!AIMO.on");
ok("down(0);move(680,250);trigger(bus,'pointercancel',ev('pointercancel',680,250));casts.length===4&&!AIMO.on&&!AIMO.queue");
ok("down(0);move(680,250);trigger(bus,'blur',{});casts.length===4&&!AIMO.on&&!AIMO.queue");
ok("down(0);move(680,250);PANEL='inv';XTICK[0]();up(680,250);PANEL=null;casts.length===4&&!AIMO.on");
ok("down(0);move(680,250);Z={...Z};up(680,250);casts.length===4&&!AIMO.on");
ok("down(1);move(650,250);const near=AIMO.grab.aim.distance;move(770,250);const far=AIMO.grab.aim.distance;up(770,250);far>near&&far===12&&casts.at(-1).t.x===15");
ok("Z.enemies=[{x:5,z:6,dead:false},{x:3,z:8,dead:false}];down(3);move(680,250);up(680,250);casts.at(-1).t.e===Z.enemies[0]");
ok("down(0,620,250,9,'mouse').stopped==null&&AIMO.i===-1");
ok("down(0);move(680,250);aimShow(false);casts.length===6&&!AIMO.grab&&!AIMO.queue&&!INP.skillAim311");
ok("down(0);move(700,250);!AIMO.stick.hidden&&AIMO.stick.style.left==='740px'&&AIMO.grab.dx===AIMO.grab.padR&&AIMO.mesh?.parent==null");
ok("trigger(bus,'pointercancel',ev('pointercancel',700,250));AIMO.stick.hidden");
ok("const old=casts.length;down(0);now+=114;AIM311.tick();casts.length===old");
ok("now+=1;AIM311.tick();casts.length===old+1&&AIMO.grab.repeating");
ok("P.busy=.3;now+=150;AIM311.tick();casts.length===old+1");
ok("P.busy=0;P.cds.bow=.1;now+=90;AIM311.tick();casts.length===old+1");
ok("P.cds.bow=0;move(700,250);AIM311.tick();casts.length===old+2&&casts.at(-1).t.x===17");
ok("now+=80;move(620,180);AIM311.tick();casts.length===old+3&&casts.at(-1).t.z<-7");
ok("up(620,180);now+=800;AIM311.tick();casts.length===old+3&&!AIMO.queue");
ok("down(0);now+=125;move(AIMO.grab.cancelX,AIMO.grab.cancelY);AIM311.tick();casts.length===old+3");
ok("trigger(bus,'pointercancel',ev('pointercancel',780,100));now+=500;AIM311.tick();casts.length===old+3");
// 954: an actual hold may cross the repeat threshold while blocked.
// Release still represents ONE cast, never a second after a successful one.
ok("const n954=casts.length;P.busy=.25;down(0);now+=130;AIM311.tick();!AIMO.grab.attempted&&!AIMO.grab.repeating&&casts.length===n954");
ok("move(690,250);up(690,250);!!AIMO.queue&&buttons.s0._cls.has('aimWait954')&&casts.length===n954");
ok("P.busy=0;now+=80;AIM311.tick();casts.length===n954+1&&casts.at(-1).t.x===17&&!AIMO.queue&&!buttons.s0._cls.has('aimWait954')");
ok("now+=500;AIM311.tick();casts.length===n954+1");
ok("P.busy=.2;down(0);now+=130;AIM311.tick();move(620,175);up(620,175);AIMO.queue.aim.dz<-.99");
ok("P.busy=0;now+=40;AIM311.tick();casts.length===n954+2&&casts.at(-1).t.z<-7");
// A newer native action, equipment and slot identity, panel and dodge all
// invalidate the pending touch, without modifying held movement.
ok("P.busy=.2;down(0);up();P.actStamp++;P.busy=0;AIM311.tick();!AIMO.queue&&casts.length===n954+2");
ok("P.busy=.2;down(0);up();P.rollCd=.6;P.roll=.34;AIM311.tick();!AIMO.queue&&casts.length===n954+2");
ok("P.rollCd=P.roll=0;P.busy=.2;down(0);up();trigger(bus,'pointerdown',{pointerType:'touch',target:{id:'sR'}});!AIMO.queue&&casts.length===n954+2&&INP.joy.id===8");
ok("P.busy=.2;down(0);up();P.eq={weapon:{id:1}};AIM311.tick();!AIMO.queue&&casts.length===n954+2");
ok("P.busy=.2;down(0);up();PANEL='skills';AIM311.tick();PANEL=null;P.busy=0;!AIMO.queue&&casts.length===n954+2");
ok("const native954=useSkill;useSkill=()=>false;down(0);now+=130;AIM311.tick();AIMO.grab.attempted&&!AIMO.grab.repeating;up();!AIMO.queue&&casts.length===n954+2");
ok("useSkill=native954;now+=50;AIM311.tick();casts.length===n954+2");
ok("aimProjections>0&&aimArrays===0");
console.log('AIM313: tap, delayed drag, two pointers, direction, snap override, queue, cancel, scene and panel, ground range, chain target, mouse guards passed');
