/* 632 kare tezgâhı + 633 motor dayanımı: sahte oyun kapsamında birim denemeleri (tarayıcı gerektirmez) */
const fs=require('fs'),path=require('path'),assert=require('assert');
const src=f=>fs.readFileSync(path.join(__dirname,'../../src/js/x/',f),'utf8');
const L=[];
function scope(extra){
 /* oyunun tek kapsamı gibi: modül, loop/render gibi bağları eval ile yeniden atayabilmeli */
 const head=`let T=0;const performance={now:()=>T};const _ev={};const window={};const navigator={};const document={hidden:false,createElement(){return{}},body:{appendChild(){}},addEventListener,removeEventListener};
 const location={search:''};function addEventListener(t,f){(_ev[t]=_ev[t]||[]).push(f);}function removeEventListener(t,f){_ev[t]=(_ev[t]||[]).filter(x=>x!==f);}
 function fire(t,e){for(const f of (_ev[t]||[]))f(e);}function setInterval(){return 0;}function clearInterval(){}function setTimeout(f){return 0;}
 const ONL={};const ON={add(e,f,p,id){(ONL[e]=ONL[e]||[]).push({f,id});},off(e,id){ONL[e]=(ONL[e]||[]).filter(x=>x.id!==id&&x.f!==id);},emit(e,...a){for(const x of (ONL[e]||[]))x.f(...a);}};
 let MODE='play',Z={kind:'dungeon',floor:1},P={cls:'sovalye'},KMVER='t',SET={};const HZ64={disp:60,gpu:'Test GPU'};
 const renderer={info:{memory:{geometries:5,textures:3},programs:[1,2]},getContext(){return{getExtension(){return null}}}};
 const PA={update(){}},PN={update(){}};let rafQ=[];function requestAnimationFrame(f){rafQ.push(f);return rafQ.length;}
 let work=1;function updatePlayer(){T+=work*.5;}function updateEnemies(){T+=work*1;}function updateFx(){T+=.25;}function hud(){T+=.2;}function updateLabels(){T+=.1;}
 let draw=1;function render(){T+=draw?2:0;}let last=0;
 function loop(now){requestAnimationFrame(loop);if(!draw)return;updatePlayer();updateEnemies();updateFx();hud();updateLabels();render();}
 function enterFloor(n){T+=40;Z={kind:'dungeon',floor:n};}function goTown(){T+=30;Z={kind:'town'};}function switchZone(){}function disposeZone(){}
 function step(ms){T+=ms;const q=rafQ;rafQ=[];for(const f of q)f(T);}
 ${extra||''}`;
 return head;
}
/* --- 632 --- */
{
 const code=scope()+src('632_kare_olcum.js')+`
 /* kapalıyken sarmalayıcı yok */
 const before=[loop,render,updateEnemies,enterFloor];
 if(KO632.on||loop.__ko632||render.__ko632)throw Error('kapalıyken sarmalandı');
 window.KO632.start({stage:'kale',tag:'test'});
 if(!loop.__ko632||!render.__ko632||!updateEnemies.__ko632)throw Error('açılınca sarmalanmadı');
 requestAnimationFrame(loop);
 for(let i=0;i<120;i++)step(i===60?40:i===61?60:12.67);
 window.KO632.stage('mahzen1');enterFloor(1);for(let i=0;i<20;i++)step(12.67);
 /* girdi: tuş → kabul → çizim */
 fire('keydown',{timeStamp:T,type:'keydown'});ON.emit('skill',0);step(12.67);
 fire('keydown',{timeStamp:T,type:'keydown'});for(let i=0;i<50;i++)step(12.67); /* reddedilen (skill yok) */
 /* kare sınırlayıcı: çizimsiz tur kare sayılmaz */
 draw=0;step(4);step(4);draw=1;step(8.67);
 const R=window.KO632.stop();
 if(loop!==before[0]||render!==before[1]||updateEnemies!==before[2]||enterFloor!==before[3])throw Error('söküm bağları geri vermedi');
 return {R,csv:window.KO632.csv(),api:window.KO632};`;
 const {R,csv,api}=new Function(code)();
 assert.strictEqual(R.asamalar.length,2,'iki aşama');
 const k=R.asamalar[0];
 assert(k.kare>=110,'kale kareleri');
 assert(k.aralik.p50>16&&k.aralik.p50<17,'p50 ~16,67 (12,67 boşluk + 4 ms iş) '+k.aralik.p50);
 assert.strictEqual(k.ust33,2,'iki uzun kare');assert.strictEqual(k.ust50,1,'bir >50 ms kare');
 assert(k.kacan.maxRun>=3,'ardışık kaçan yenileme '+JSON.stringify(k.kacan));
 assert(k.mantik.p50>1.4&&k.mantik.p50<1.6,'mantık 1,5 ms');assert(Math.abs(k.cizim.p50-2)<1e-6,'çizim 2 ms');
 assert.strictEqual(R.bolgeler.length,1,'bir bölge geçişi');assert(R.bolgeler[0].kurulumMs>=40,'kurulum süresi');assert.strictEqual(R.bolgeler[0].onKare.length,10,'ilk 10 kare');
 assert.strictEqual(R.girdi.ornek.length,1,'bir kabul edilen girdi');assert.strictEqual(R.girdi.reddedilen,1,'red ayrı sayılır');
 assert(R.girdi.ornek[0].sunum>R.girdi.ornek[0].kabul,'sunum kabulden sonra');
 assert(R.atlananTur>=2,'çizimsiz tur sayılmadı');
 assert.strictEqual(R.gpu.olculdu,false);assert(/yok/.test(R.gpu.neden),'GPU ölçülemedi açık yazılır');
 assert(R.olcumMaliyeti.kareBasiMs>=0,'ölçüm maliyeti raporda');
 assert(csv.split('\n')[0].startsWith('kare,asama,aralik_ms'),'CSV başlığı');assert(csv.split('\n').length>130,'CSV satırları');
 /* yüzdelik ve kaçan sayımı */
 assert.strictEqual(api.pct([1,2,3,4,5,6,7,8,9,10],.95),10);assert.strictEqual(api.pct([1,2,3,4,5,6,7,8,9,10],.5),5);
 assert.deepStrictEqual(api.miss([16.7,16.7,50,50,16.7],16.67),{missed:4,maxRun:4});
 /* P144: sahte hassas işaretler kırpılır */
 const leak='Ayse ayse.k@example.com eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiIxMjM0NSJ9.abc https://x.test/a?t=1 /home/ayse/kayit/s1.json abcdefghijklmnopqrstuvwxyz0123456789ABCD';
 const red=api.redact(leak);for(const bad of ['@example.com','eyJhbGci','https://','/home/ayse','abcdefghijklmnopqrstuvwxyz0123456789'])assert(!red.includes(bad),'sızdı: '+bad+' → '+red);
 assert(!JSON.stringify(R).includes('sovalye@'),'rapor temiz');
 L.push('632 tamam');
}
/* --- 633 --- */
{
 const run=(hz)=>new Function(scope()+`HZ64.disp=${hz};const steps=[];
 loop=function(now){requestAnimationFrame(loop);const raw=Math.min(.05,(now-last)/1000);last=now;steps.push(raw);};`+src('633_motor_dayanim.js')+`
 const g=1000/${hz};last=T;requestAnimationFrame(loop);for(let i=0;i<30;i++)step(g);
 step(40);const hitch=steps[steps.length-1];
 document.hidden=true;fire('visibilitychange');T+=5000;document.hidden=false;fire('visibilitychange');step(g);const back=steps[steps.length-1];
 step(g);const next=steps[steps.length-1];
 /* gizlenmeden gelen uzun boşluk: dokunulmaz */
 T+=3000;step(g);const stall=steps[steps.length-1];
 return {hitch,back,next,stall,donus:MD633.donus};`)();
 for(const hz of [60,120]){
  const r=run(hz),g=1/hz;
  assert(Math.abs(r.hitch-.04)<1e-9,'gizlenmesiz 40 ms aksama aynen kalır '+r.hitch);
  assert(Math.abs(r.back-g)<1e-6,hz+' Hz dönüş ilk karesi tek aralık '+r.back);
  assert(Math.abs(r.next-g)<1e-6,'dönüşten sonraki kare normal '+r.next);
  assert(Math.abs(r.stall-.05)<1e-9,'gizlenme yoksa uzun duraklama eski sınırda kalır '+r.stall);
  assert.strictEqual(r.donus,1,'tek dönüş sayıldı');
 }
 L.push('633 tamam');
}
/* --- 633 P113: fps17 süpürmesi --- */
{
 const code=scope()+`
 const disp=[];const THREE={BufferGeometry:{prototype:{dispose(){disp.push(this.id);}}}};
 const node=(name,parent)=>{const o={name,parent:null,children:[]};if(parent){o.parent=parent;parent.children.push(o);}return o;};
 const scene=node('scene');scene.isScene=true;const TOWN={group:node('town')};let DZ=null;const other=node('preview');other.isScene=true;
 let gid=0;function geo17(){return {id:++gid,dispose(){}};}
 const FPS17={G:new Map(),rigs:[]};function unsk17(r){r.sk17=null;const i=FPS17.rigs.indexOf(r);if(i>=0)FPS17.rigs.splice(i,1);}
 const rig=(parent,cache)=>{const root=node('rig',parent);const G=geo17();if(cache)FPS17.G.set('s'+G.id,G);const r={root,sk17:[{geometry:G}]};FPS17.rigs.push(r);return r;};
 `+src('633_motor_dayanim.js')+`
 const z1={group:node('z1',scene)};const a=rig(z1.group,false),b=rig(z1.group,true);   /* eski zindan: biri önbellekte */
 const dead=rig(null,false);                                                              /* ölüp sökülmüş, listede kalmış */
 const town=rig(TOWN.group,false),prev=rig(other,false);P={rig:rig(scene,false)};
 const z2={group:node('z2',scene)};DZ=z2;const live=rig(z2.group,false);
 /* eski bölge sahneden çıkar ve söküm */
 scene.children=scene.children.filter(c=>c!==z1.group);z1.group.parent=null;
 disposeZone(z1);mdSupur633();
 return {disp:disp.slice().sort((x,y)=>x-y),rigs:FPS17.rigs.length,keep:[town,prev,P.rig,live].map(r=>FPS17.rigs.includes(r)),gone:[a,b,dead].map(r=>FPS17.rigs.includes(r)),cached:[...FPS17.G.values()].map(g=>g.id),S:MD633.supurme};`;
 const r=new Function(code)();
 assert.deepStrictEqual(r.gone,[false,false,false],'kapanan bölge ve sökülmüş iskeletler listeden çıktı');
 assert.deepStrictEqual(r.keep,[true,true,true,true],'kale, başka sahne, oyuncu ve açık zindan iskeletleri kaldı');
 assert.deepStrictEqual(r.disp,[1,3],'yalnız önbellekte ve canlı iskelette olmayan geometriler bırakıldı (önbellekteki 2 kaldı)');
 assert.deepStrictEqual(r.cached,[2],'önbellek değişmedi');
 assert.strictEqual(r.S.iskelet,3);
 L.push('633 süpürme tamam');
}
console.log('perf632: '+L.join(', '));
