// KM-457-MOBIL · dinlenme taşı paneli telefonda (yerleşim + kamera kaydırma) ve 499 havuz lekesi. node tools/tests/dinlen_mobil457.cjs
// Tarayıcısız denetim: CSS kuralları metin olarak, kamera kaydırması THREE izdüşümüyle, havuz dokusu kayıt tutan sahte tuvalle.
const fs=require('fs'),vm=require('vm'),path=require('path');
const R=process.cwd();
function el(){const cls=new Set(),kids=[];const o={id:'',className:'',innerHTML:'',style:{},dataset:{},children:kids,
 classList:{add:c=>cls.add(c),remove:(...c)=>c.forEach(x=>cls.delete(x)),contains:c=>cls.has(c),toggle:(c,f)=>{(f===undefined?!cls.has(c):f)?cls.add(c):cls.delete(c);}},
 appendChild(k){kids.push(k);return k;},addEventListener(){},querySelector(){return o.sub||(o.sub=el());},set onclick(f){o._oc=f;},get onclick(){return o._oc;}};return o;}
const body=el(),head=el(),byId={};
const document={body,head,getElementById:id=>byId[id]||null,createElement:()=>{const e=el();return new Proxy(e,{set(t,k,v){t[k]=v;if(k==='id')byId[v]=t;return true;}});}};
const ctx={console,Math,Float32Array,Float64Array,Uint8Array,Int16Array,Array,Object,JSON,Number,String,Boolean,Infinity,NaN,isFinite,parseInt,Set,Proxy,
 atob:s=>Buffer.from(s,'base64').toString('latin1'),performance:{now:()=>0},document,requestAnimationFrame:f=>f(),setTimeout:()=>0,clearTimeout(){},addEventListener(){}};
ctx.window=ctx;ctx.self=ctx;ctx.globalThis=ctx;vm.createContext(ctx);
const run=(f,src)=>vm.runInContext(src||fs.readFileSync(path.join(R,f),'utf8'),ctx,{filename:f});
run('vendor/three-r147/build/three.min.js');
run('stub',`var SET={sound:true},LOW=false,T=1,MODE='play',P=null,Z=null,PANEL=null,SEL=null,PTAB=null,XTICK=[],INP={mv:{x:0,z:0}},RULE={t:0,still:0};
var ON={add(){}};var MSG=[];function msg(t){MSG.push(t);}function T16(a){return a;}function sfx(){}function esc(s){return String(s);}
var AU={ctx:null,m:null};var MEL=0;function mel6(){MEL++;return {output:{connect(){}},play(){},pause(){}};}var DSYNC=0;function dmusWant(){return true;}function dmusSync(){DSYNC++;}
var AMB75={pts:{visible:true}};
function inRoom268(r,x,y,m){return x>=r.x-m&&x<=r.x+r.w+m&&y>=r.y-m&&y<=r.y+r.h+m;}
function cellAt(){return 0;}
var RG={box:new THREE.BoxGeometry(1,1,1),sph:new THREE.SphereGeometry(1,6,4)};var PM_={stoneD:new THREE.MeshBasicMaterial()};function propMats(){return PM_;}
function mesh(g,m,par,x,y,z,sx,sy,sz){const o=new THREE.Mesh(g,m);o.position.set(x||0,y||0,z||0);if(sx!=null)o.scale.set(sx,sy==null?sx:sy,sz==null?sx:sz);par.add(o);return o;}
var camera=new THREE.PerspectiveCamera(50,1.6,.1,200);
function updateCamera(){camera.position.set(P.x,13.8,P.z+7.6);camera.lookAt(P.x,0,P.z);camera.updateMatrixWorld(true);}
var BIND=null;function applyStance180(r,K,p){K.s.position.set(0,0,0);if(BIND)for(const [b,q] of BIND)b.quaternion.copy(q);K.s.updateMatrixWorld(true);}
var SKILLS={s_a:{n:'Alev',d:'yak',el:'fire',ic:'fire',cost:5,tags:['spell']},s_b:{n:'Kor',d:'yak',el:'fire',ic:'fire',cost:6,tags:['area']}};
var ICON={fire:'<path/>'},ELC={fire:'#f00'},RARN=['Normal','Büyülü'];
var TREE=[{id:0,t:'c',name:'Başlangıç',st:{}},{id:1,t:'s',st:{}},{id:2,t:'n',name:'Kor Kalbi',st:{},d:'ateş'},{id:3,t:'k',name:'Kül Ruhu',st:{},d:'ruh'}];
function nodeText(n){return n.d||'';}function cellHTML(){return '<button class="ic5"></button>';}function itemCol(){return '#fff';}function labelText(it){return it.name;}
var COMBO=[{n:'Kor Zinciri',t:(a,b)=>a.el==='fire'&&b.el==='fire'&&a.key!==b.key,c:0xff8a30},{n:'Buhar Patlaması',t:(a,b)=>a.el==='fire'&&b.el==='cold',c:0xe0f0ff}];
var ACTRULE=[{n:'Kül Yağmuru',d:'kor düşer'}],SYSL=[['⛬','Kuyu','sonsuz']],LORE=['Kül ilk yağdığında kimse korkmadı.'];
function openPanel(k,t){PANEL=k;PTAB=t||null;}
function realFloor(){return true;}`);
run('src/js/x/457_dinlenme_tasi.js',fs.readFileSync(path.join(R,'src/js/x/457_dinlenme_tasi.js'),'utf8').replace(/^const (\w+)=/gm,'var $1='));

let bad=0;const ok=(c,m)=>{console.log((c?'✓ ':'✗ ')+m);if(!c)bad++;};
const THREE=ctx.THREE,D=ctx.DIN457;
// 1 · CSS: telefonda yatay/dikey kurallar
D.css();const css=(ctx.document.getElementById('css457')||{}).textContent||'';
ok(/@media \(orientation:landscape\)\{\s*body\.mob #rest457\{left:auto;right:max\(8px,env\(safe-area-inset-right\)\);top:max\(6px/.test(css),'yatay telefonda panel neredeyse tam boy, sağda');
ok(/body\.mob #rest457 \.restTabs457\{grid-column:1;grid-row:2;flex-direction:column/.test(css),'yatayda sekmeler dikey şerit');
ok(/body\.mob #rest457 \.ft\{grid-column:1\/-1;grid-row:3;grid-template-columns:repeat\(4,1fr\) 1\.25fr/.test(css),'alt tuşlar tek satır (Kalk dahil)');
ok(/@media \(orientation:portrait\)\{\s*body\.mob #rest457\{[^}]*height:min\(66vh,620px\)/.test(css),'dikeyde alttan açılan sayfa');
ok(/body\.mob\.rest457 \.lb457\{height:6vh\}/.test(css),'telefonda sinema şeridi inceldi');
ok(/#rest457 \.cd \.tx\{flex:1;min-width:0\}/.test(css),'kart metni sarılır, taşmaz');
// eski masaüstü kuralı değişmedi
ok(css.includes('#rest457{position:fixed;z-index:31;right:2.2vw;top:13vh;bottom:13vh;width:min(420px,40vw)'),'masaüstü paneli aynı');

// 2 · panel açılınca kaydırma bayrağı
ctx.P={x:3,z:-2,cls:'sovalye',load:[],eq:{},treePts:0,tree:new Set()};
const B=ctx.document.body;
const setWH=(w,h)=>{ctx.innerWidth=w;ctx.innerHeight=h;};
setWH(844,390);B.classList.add('mob');D.panel(true);ok(D.sx===1,'yatay telefonda kaydırma açık');
setWH(390,844);D.panel(true);ok(D.sx===0,'dikey telefonda kaydırma yok');
setWH(1600,900);B.classList.remove('mob');D.panel(true);ok(D.sx===0,'masaüstünde kaydırma yok');
D.panel(false);ok(D.sx===0,'panel kapanınca kaydırma kapanır');

// 3 · kamera: karakter telefonda ekranın soluna kayar, masaüstünde ortada kalır
const ndc=()=>{ctx.camera.updateMatrixWorld(true);return new THREE.Vector3(ctx.P.x,.75,ctx.P.z).project(ctx.camera);};
D.cam=1;D.sxs=0;ctx.updateCamera(0,false);D.camFx();const a=ndc();
ok(Math.abs(a.x)<.02,`kaydırmasız karakter ortada (x ${a.x.toFixed(3)})`);
D.sxs=1;ctx.updateCamera(0,false);D.camFx();const b=ndc();
ok(b.x<-.38&&b.x>-.52,`telefonda karakter sola kaydı (x ${b.x.toFixed(3)}, panelin solu ≈ -0.10)`);
ok(Math.abs(b.y-a.y)<.03,'dikey konum aynı kaldı');
D.sxs=.5;ctx.updateCamera(0,false);D.camFx();const c=ndc();ok(c.x<a.x&&c.x>b.x,'geçiş yumuşak (yarı yolda)');

// 4 · 499 havuz lekesi
const k499=fs.readFileSync(path.join(R,'src/js/x/499_kat_tasarimi.js'),'utf8');
const line=k499.split('\n').find(l=>l.includes('for(const q of p.pools)'));
ok(line&&!line.includes('TEX.water')&&line.includes('poolTex(q.k)')&&line.includes('0xffffff'),'havuz artık kare su dokusu değil, boyanmamış özel leke');
const fn=k499.slice(k499.indexOf(' const PT499={};'),k499.indexOf('return PT499[k]=t;}')+'return PT499[k]=t;}'.length);
let pts=[],grads=[],ops=0;
const g2={addColorStop(o,c){if(!/^rgba?\(/.test(c))throw Error('renk '+c);}};
const x2=new Proxy({},{get(t,k){
 if(k==='moveTo'||k==='lineTo')return (x,y)=>{pts.push([x,y]);ops++;};
 if(k==='arc')return (x,y,r)=>{pts.push([x+r,y]);pts.push([x-r,y]);ops++;};
 if(k==='fillRect')return (x,y,w,h)=>{ops++;};
 if(k==='createRadialGradient')return (x0,y0,r0,x1,y1,r1)=>{grads.push([x1,y1,r1]);return g2;};
 if(typeof k==='string'&&/^(beginPath|closePath|fill|stroke|save|restore)$/.test(k))return ()=>{ops++;};
 return t[k];},set(t,k,v){t[k]=v;return true;}});
const mk=()=>({width:0,height:0,getContext:()=>x2});
const sb={THREE,Math,document:{createElement:mk},mulberry:ctx.mulberry||function(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}};
vm.createContext(sb);vm.runInContext(fn+';this.poolTex=poolTex;',sb);
const tz=sb.poolTex('zehir'),tb=sb.poolTex('buz');
ok(tz&&tb&&tz!==tb&&sb.poolTex('zehir')===tz,'iki tür doku, tür başına bir kez çizilir');
const far=Math.max(...pts.filter(p=>p).map(([x,y])=>Math.hypot(x-64,y-64)));
ok(far<62,`leke tuvalin kenarına değmez (en uzak ${far.toFixed(1)} px / 64): kare kenar yok`);
ok(ops>40&&grads.length>10,'kenar katmanları ve leke dokusu çizildi');
console.log(bad?`hata ${bad}`:'tamam');process.exit(bad?1:0);
