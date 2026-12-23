// 850 · Semantik ve regresyon: şekle göre gerçek oyun teleHits sözleşmesi,
// hasarsız alan terk etme, kalkan ve can kaybı, kusursuz kaçış, iptal, bayrak.
const vm=require('node:vm'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const SRC=fs.readFileSync(path.join(__dirname,'../../src/js/x/850_hamle_ongorusu.js'),'utf8');
let n=0;
function fixture(){
 class El{
  constructor(){this.hidden=false;this.textContent='';this.a={};this.s={};this.style={getPropertyValue:k=>this.s[k]||'',setProperty:(k,v)=>this.s[k]=v};this.children={};}
  setAttribute(k,v){this.a[k]=v;}getAttribute(k){return this.a[k]??null;}
  querySelector(k){if(!this.children[k]){this.children[k]=new El;this.children[k].parent=this;}return this.children[k];}
  closest(k){return this.parent.querySelector(k);}appendChild(el){this.container=el;}
 }
 const hudEl=new El,document={createElement:()=>new El,querySelector:k=>hudEl};
 const P={x:0,z:0,hp:200,es:0,shield:0,dead:false,pdBuff:0,ifr:0,roll:0};
 const src={x:0,z:0,boss:true,dmg:40},Z={kind:'dungeon',tele:[]};
 const calls=[];
 const ctx={document,location:{search:''},THREE:{Vector3:class{set(x,y,z){Object.assign(this,{x,y,z});return this;}project(){return this;}}},camera:{},innerWidth:800,innerHeight:400,
   LANG12:'tr',SET:{},MODE:'play',P,Z,PANEL:null,BOON_OPEN:false,NET:{},calls,src,hud:()=>73,
   enemyHitPlayer(s,d,e,k){calls.push([s,d,e,k]);if(P.ifr){if(P.roll)P.pdBuff=2.5;return 18;}const a=Math.min(P.shield,d);P.shield-=a;const b=Math.min(P.es,d-a);P.es-=b;P.hp-=d-a-b;return 18;},
   teleHits(o,x,z,r=.3){const dx=x-o.x,dz=z-o.z,d=Math.hypot(dx,dz);
    if(o.shape==='circle')return d<o.r+r;if(o.shape==='ring')return d<o.r+r&&d>o.r2-r;
    if(o.shape==='cone')return d<o.r+r&&Math.abs(Math.atan2(Math.sin(Math.atan2(dx,dz)-o.ang),Math.cos(Math.atan2(dx,dz)-o.ang)))<o.arc/2+.1;
    const al=dx*Math.sin(o.ang)+dz*Math.cos(o.ang),pe=Math.abs(dx*Math.cos(o.ang)-dz*Math.sin(o.ang));return al>-r&&al<o.len+r&&pe<o.w/2+r;
   },
   updateTele(dt){for(let i=Z.tele.length-1;i>=0;i--){const o=Z.tele[i];o.t+=dt;if(o.t>=o.delay){Z.tele.splice(i,1);if(o.own==='e'&&!(o.src?.dead&&o.cancelOnDeath)&&ctx.teleHits(o,P.x,P.z)&&!o.blocked)ctx.enemyHitPlayer(o.src,o.dmg,o.el,'aoe');if(o.onRes)o.onRes();}}return 42;}
 };
 vm.createContext(ctx);vm.runInContext(SRC+';globalThis.H=HAMLE850',ctx);
 const step=dt=>{assert.equal(ctx.updateTele(dt),42);assert.equal(ctx.hud(dt),73);};
 const tele=(o={})=>{const v=Object.assign({shape:'circle',x:0,z:0,r:3,r2:1,ang:0,arc:Math.PI/2,len:5,w:2,own:'e',delay:.5,t:0,dmg:40,el:'fire',src},o);Z.tele.push(v);return v;};
 return{ctx,P,Z,src,step,tele,H:ctx.H,hudEl};
}
function test(name,f){f();n++;console.log('OK',name);}
test('actual countdown / prioritization / no extra health or RNG',()=>{const f=fixture();const slow=f.tele({delay:1}),fast=f.tele({delay:.5});f.step(.1);assert.equal(f.H.S.shown,fast);assert.equal(f.H.S.inside,2);assert.equal(f.P.hp,200);assert.equal(f.ctx.calls.length,0);assert.equal(slow.t,.1);assert.equal(f.hudEl.container.querySelector('.h850-time').textContent,'0.4 sn');});
test('safe ring center and outside cone/line',()=>{const f=fixture();f.tele({shape:'ring'});f.step(.1);assert.equal(f.H.S.inside,0);f.Z.tele.length=0;f.P.x=2;f.P.z=-2;f.tele({shape:'cone'});f.step(.1);assert.equal(f.H.S.inside,0);f.Z.tele.length=0;f.tele({shape:'line'});f.step(.1);assert.equal(f.H.S.inside,0);});
test('line boundaries exact',()=>{const f=fixture();const o=f.tele({shape:'line'});f.P.x=1.29;f.P.z=3;f.step(.1);assert.equal(f.H.S.shown,o);assert.equal(f.H.S.inside,1);f.P.x=1.31;f.step(.1);assert.equal(f.H.S.inside,0);});
test('confirmed exit after actually threatened',()=>{const f=fixture();f.tele();f.step(.1);f.P.x=5;f.step(.4);assert.equal(f.Z.tele.length,0);assert.equal(f.H.S.last.kind,'escape');assert.equal(f.P.hp,200);assert.equal(f.ctx.calls.length,0);});
test('standing outside never rewarded',()=>{const f=fixture();f.P.x=6;f.tele();f.step(.5);assert.equal(f.H.S.last,null);});
test('actual health loss unchanged',()=>{const f=fixture();f.tele();f.step(.5);assert.equal(f.P.hp,160);assert.equal(f.ctx.calls.length,1);assert.equal(f.H.S.last.kind,'hit');assert.equal(f.H.S.last.hp,40);});
test('shield, ES and mixed loss measured independently',()=>{const f=fixture();f.P.shield=30;f.P.es=20;f.tele();f.step(.5);assert.equal(f.P.hp,200);assert.equal(f.P.es,10);assert.equal(f.H.S.last.kind,'ward');assert.equal(f.H.S.last.ward,40);f.tele();f.step(.5);assert.equal(f.H.S.last.hp,30);assert.equal(f.H.S.last.ward,10);});
test('perfect existing reward observed but untouched',()=>{const f=fixture();f.P.ifr=1;f.P.roll=.2;f.tele();f.step(.5);assert.equal(f.H.S.last.kind,'perfect');assert.equal(f.P.pdBuff,2.5);assert.equal(f.P.hp,200);});
test('no false result for LOS or death cancel',()=>{const f=fixture();f.tele({blocked:true});f.step(.5);assert.equal(f.H.S.last,null);f.tele({cancelOnDeath:true});f.step(.1);f.src.dead=true;f.P.x=5;f.step(.5);assert.equal(f.H.S.last,null);});
test('normal/player warning ignored',()=>{const f=fixture();f.tele({src:{rar:0}});f.tele({own:'p'});f.step(.1);assert.equal(f.H.S.shown,null);assert.equal(f.H.S.inside,0);});
test('overlap tracks actual summed shield/life and no fabricated dodge',()=>{const f=fixture();f.P.shield=40;f.tele();f.tele({dmg:30});f.step(.5);assert.equal(f.H.S.last.hp,30);assert.equal(f.H.S.last.ward,40);assert.equal(f.ctx.calls.length,2);});
test('disabled and panel keep game calls and hide result',()=>{const f=fixture();f.ctx.SET.hamle850=false;f.tele();f.step(.5);assert.equal(f.P.hp,160);assert.equal(f.H.S.last,null);f.ctx.SET.hamle850=true;f.tele();f.step(.1);f.ctx.PANEL='inventory';f.ctx.hud(.1);assert.equal(f.hudEl.container.hidden,true);assert.equal(f.H.S.watch.size,0);});
test('locale and reduced motion no promise about safety',()=>{const f=fixture();f.ctx.LANG12='en';f.tele();f.step(.1);assert.equal(f.hudEl.container.querySelector('.h850-title').textContent,'Fire · Circle');assert.equal(f.hudEl.container.querySelector('.h850-sub').textContent,'Leave the area');});
test('60 active warnings retain a single card and no steady DOM writes',()=>{const f=fixture();for(let i=0;i<60;i++)f.tele({delay:2,x:(i%7)*.13,z:(i%9)*.17});f.step(.1);assert.equal(f.H.S.inside,60);const writes=f.H.S.writes,t0=process.hrtime.bigint();for(let i=0;i<1000;i++){f.ctx.updateTele(0);f.H.tick(.1);}const ms=Number(process.hrtime.bigint()-t0)/1e6;assert.equal(f.H.S.writes,writes);assert.equal(f.H.S.watch.size,60);assert.equal(f.ctx.calls.length,0);console.log('fixture 60 warning 1k scan/update:',ms.toFixed(2)+'ms; per scan '+(ms/1000).toFixed(4)+'ms; added DOM writes 0');});
console.log(n+' cases passed');
