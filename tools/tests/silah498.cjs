// 498 · Silah türü dövüş tarzı: tarayıcısız mantık testi (node vm, sahte oyun bağlamı).
// Kapsam: 8+8 tür tablosu, kombo boyu ve özgün kombo adımına eşleme (436 zinciri için), özgün çarpanların sökülüp
// türün hasar/bekleme/sersem değerinin konması, pencere dolunca başa dönme, 436 bitiriş değişimi, uzak tekrar,
// cadı biçimleri (yakın, yıldırım, zincir), ayar kapalıyken eski davranış, yeni ganimet tabanları ve ipucu satırı.
// Görünüş, tutuş, hareket kaydı karışımı ve uzak oyuncunun görüntüsü burada ölçülmez (tarayıcı ve WebGL gerekir).
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const THREE=require('../../vendor/three-r147/build/three.min.js');
const read=f=>fs.readFileSync(path.resolve(__dirname,'../..',f),'utf8');
let clock=1000;
const ctx={THREE,Math,Object,Number,Array,JSON,console,Float32Array,atob:s=>Buffer.from(s,'base64').toString('binary'),performance:{now:()=>clock}};
vm.createContext(ctx);
vm.runInContext(`
var SET={},MODE='play',LOW=false,LANG12='tr',ELS=['phys','fire','cold','light'],ELFX={light:0xc0b0ff,phys:0xffffff};
var ST={maxMp:100,bloodMagic:false};
var Z={kind:'dungeon'};
var SKILLS={s_yarma:{a:'arc',cost:0,gen:9,mult:1.05,el:'phys',p:{r:2.4,arc:2.4},anim:'swing'},c_kivilcim:{a:'proj',cost:0,gen:3,mult:.95,el:'light',p:{kind:'bolt',spd:18,n:1,life:.9},anim:'cast'}};
var P={x:0,z:0,face:0,cls:'sovalye',load:['s_yarma'],combo:0,comboT:0,pc:0,mp:0,eq:{weapon:{m:'sword'}},rig:{},dead:false};
var BASES={weapon:[{n:'Kılıç',m:'sword',cls:'sovalye',t:0}]};
const baseOf=n=>BASES.weapon.find(b=>b.n===n)||null;
const esc=s=>String(s);
const clamp=(v,a,b)=>v<a?a:v>b?b:v;
const R=(a,b)=>(a+b)/2;
let C4=false;const hasM=k=>k==='combo4'&&C4;
var afterQ=[];function after(t,f){afterQ.push(f)}
const fwd=()=>[Math.sin(P.face),Math.cos(P.face)];
function tpos(t,d){if(t)return[t.x,t.z];return[P.x,P.z+d];}
var moved=0;function moveEnt(o,dx,dz){moved+=Math.hypot(dx,dz);}
var log=[];
var ARCH={arc:s=>log.push(['arc',s]),proj:s=>log.push(['proj',s]),chain:s=>log.push(['chain',s])};
function circleAt(x,z,s,r){log.push(['circle',r]);}
function ringFx(){}function boltFx(){}
function skillInst(key){const sk=SKILLS[key],p=sk.p;return{key,sk,a:sk.a,p,atk:sk.a==='arc',proj:p.n||1,pierce:0,chains:0,stun:1,crit:5,vuln:0,range:sk.a==='arc'?3:14,pk:{phys:10,fire:0,cold:0,light:0},total:10,rate:1};}
/* useSkill'in temel saldırıyla ilgili satırlarının kopyası (07_combat.js) */
function useSkill0(idx){const key=P.load[idx],sk=SKILLS[key];const s=skillInst(key);
 P.busy=s.atk?1/(1.45*s.rate):1/s.rate;P.act=sk.anim;P.actStamp=(P.actStamp||0)+1;P.actDur=Math.max(.3,Math.min(P.busy*1.15,.62));
 if(idx===0&&sk.a==='proj'){P.pc=(P.comboT>0?((P.pc||0)+1)%3:0);P.comboT=1.1;if(P.pc===2){for(const el of ELS)s.pk[el]*=2.3;s.pierce+=3;s.big=1;P.busy*=1.3;}}
 else if(idx===0&&sk.a==='arc'){P.combo=(P.comboT>0?(P.combo+1)%(hasM('combo4')?4:3):0);P.comboT=1.1;s.combo=P.combo;if(P.combo===3){P.actDur*=1.35;for(const el of ELS)s.pk[el]*=2.4;s.stun*=2.5;P.busy*=1.5;}if(P.combo===2){P.actDur*=1.2;for(const el of ELS)s.pk[el]*=1.8;s.stun*=2;P.busy*=1.35;}}
 bcast({k:'sk',key});ARCH[sk.a](s,null);if(sk.gen)P.mp=Math.min(ST.maxMp,P.mp+sk.gen);LAST=s;return true;}
var LAST=null,SENT=[];
var ON={_:{},add(ev,fn,p){(this._[ev]=this._[ev]||[]).push({fn,p:p||0});this._[ev].sort((a,b)=>b.p-a.p);return fn},emit(ev,...a){for(const h of this._[ev]||[])h.fn(...a)}};
function useSkill(idx){ON.emit('preSkill',idx);let r;try{r=useSkill0(idx);}finally{ON.emit('postSkill',idx,r);}return r;}
function bcast(m){SENT.push(m);}
function netSkill(m){const s=skillInst(m.key);s.cosm=1;ARCH[s.sk.a](s,{x:m.tx,z:m.tz});}
const ZINCIR436={CL:{sovalye:{n:['ÖFKE','RAGE'],r:4,m:3,fw:1.2,kind:'slam'},cadi:{n:['FIRTINA','STORM'],r:4.5,m:3,fw:2,kind:'storm'}}};
const AKICI439={CFG:{gap:2.4}};
const MOCAP455={on:()=>false};
var RG={box:{},sph:{},oct:{},cyl:{},cone:{},tor:{}};
function mkMat(){return new THREE.MeshBasicMaterial()}
function mesh(g,m,p){const o=new THREE.Mesh(new THREE.BoxGeometry(),m);p.add(o);return o;}
function weaponMesh(m){const g=new THREE.Group();g.add(new THREE.Mesh(new THREE.BoxGeometry(),new THREE.MeshBasicMaterial()));g.userData.m=m;return g;}
function setWeapon(r,m){r.weapon=weaponMesh(m);r.wm10=m;(r.handR||(r.handR=new THREE.Group())).add(r.weapon);}
function wpnW10(){return 1}
var IICON={sword:'<path/>'};
function tipHTML(it){return '<div class="tih"></div><div class="bs">'+it.base+' · Silah</div><div class="im">x</div>';}
`,ctx);
vm.runInContext(read('src/js/x/498_silah_tarzi.js'),ctx);
const run=c=>vm.runInContext(c,ctx);
const W=run('W498');

// 1 · tablo: 8+8 tür
const kn=Object.keys(W).filter(k=>W[k].cls==='sovalye'),wi=Object.keys(W).filter(k=>W[k].cls==='cadi');
assert.equal(kn.length,8,'şövalyede 8 tür');assert.equal(wi.length,8,'cadıda 8 tür');
for(const k in W){const w=W[k];assert.ok(w.n[0]&&w.n[1]&&w.d[0]&&w.d[1],k+' adları');assert.ok(w.H.length>=2&&w.H.length<=6,k+' kombo boyu');
 for(const h of w.H)assert.ok(h.d>0&&h.s>0,k+' vuruş değerleri');
 if(k!=='sword'&&k!=='wand')assert.ok(w.fin&&w.fin.n[0]&&w.fin.r>0&&w.fin.m>0,k+' kendi bitirişi');}
const lens=new Set(Object.values(W).map(w=>w.H.length));assert.ok(lens.size>=3,'kombo boyları türe göre değişir');

// yardımcılar
const equip=(cls,m)=>run(`P.cls='${cls}';P.load=['${cls==='cadi'?'c_kivilcim':'s_yarma'}'];P.eq.weapon={m:'${m}'};P.comboT=0;P.combo=0;P.pc=0;SILAH498.S.k=-1;SILAH498.S.w=null;`);
const hit=()=>{run('useSkill(0);P.comboT=Math.max(0,P.comboT-.2);for(const f of afterQ.splice(0))f();');clock+=300;return run('({combo:P.combo,pc:P.pc,busy:P.busy,dur:P.actDur,s:LAST,mp:P.mp})');};

// 2 · kılıç: özgün davranış korunur (3 vuruş, son vuruş ×1,8)
equip('sovalye','sword');let r=[hit(),hit(),hit()];
assert.deepEqual(r.map(x=>x.combo),[0,1,2],'kılıç adımları');
assert.ok(Math.abs(r[2].s.pk.phys-18)<1e-9,'kılıç son vuruşu ×1,8');
assert.ok(Math.abs(r[0].busy-1/1.45)<1e-9,'kılıç ilk bekleme değişmez');

// 3 · çifte kılıç: 6 vuruş, son vuruş özgün son adıma eşlenir, özgün ×1,8 sökülür
equip('sovalye','blades');r=[];for(let i=0;i<6;i++)r.push(hit());
assert.deepEqual(r.map(x=>x.combo),[0,1,1,1,1,2],'çifte kılıç adımları 436 için son adımda biter');
assert.ok(Math.abs(r[0].s.pk.phys-3.4)<1e-9,'çifte kılıç vuruşu hafif');
assert.ok(Math.abs(r[5].s.pk.phys-.45*10)<1e-9&&r[5].s.p.hits===3&&r[5].s.p.arc>6,'çifte kılıç bitişi: 3 alt vuruş, tam çember, özgün ×1,8 yerine türün değeri');
assert.ok(r[0].busy<1/1.45/1.5,'çifte kılıç hızlı');assert.ok(run('moved')>0,'çifte kılıç ileri adım atar');
assert.equal(run('SKILLS.s_yarma.p.r'),2.4,'paylaşılan beceri verisi değişmez');

// 4 · çekiç: 2 ağır vuruş, bekleme uzun, ikinci vuruş özgün son adım
equip('sovalye','hammer');r=[hit(),hit()];
assert.deepEqual(r.map(x=>x.combo),[0,2],'çekiç iki vuruşta son adıma varır');
assert.ok(Math.abs(r[1].busy-1/1.45/(.62*.8))<1e-9,'çekiç son vuruş beklemesi türün değeri');
assert.ok(r[1].s.stun>r[0].s.stun&&r[0].s.stun>2,'çekiç sersemletir');
assert.ok(Math.abs(r[1].s.pk.phys-2.9*10)<1e-9,'çekiç son vuruş hasarı');

// 5 · combo4 ustalığında son vuruş 3'e eşlenir
run('C4=true');equip('sovalye','spear');r=[hit(),hit(),hit(),hit()];run('C4=false');
assert.deepEqual(r.map(x=>x.combo),[0,1,1,3],'combo4 ile mızrak son adımı');
assert.ok(Math.abs(r[3].s.pk.phys-1.7*10)<1e-9,'combo4 son vuruşunda özgün ×2,4 yerine türün değeri');
assert.ok(r[0].s.p.r>3.5&&r[0].s.p.arc<1,'mızrak uzun ve dar');

// 6 · pencere dolunca başa
equip('sovalye','great');hit();clock+=2000;run('P.comboT=0');r=hit();
assert.equal(r.combo,0,'uzun aradan sonra kombo başa döner');
equip('sovalye','hammer');r=hit();clock+=r.busy*1000-300+150;run('P.comboT=0');assert.equal(hit().combo,2,'ağır silahta pencere bekleme bitince başlar');

// 7 · 436 bitirişi türe göre, kılıçta özgün
equip('sovalye','flail');hit();assert.equal(run("ZINCIR436.CL.sovalye.n[0]"),'ZİNCİR ÇEMBERİ','topuz bitirişi');
equip('sovalye','sword');hit();assert.equal(run("ZINCIR436.CL.sovalye.n[0]"),'ÖFKE','kılıçta özgün bitiriş');
equip('sovalye','spear');hit();assert.ok(Math.abs(run('AKICI439.CFG.gap')-2.4*1.5)<1e-9,'mızrak atılma payı');
equip('sovalye','sword');hit();assert.equal(run('AKICI439.CFG.gap'),2.4,'kılıçta özgün atılma payı');

// 8 · cadı: çifte değnek 6 ok, son vuruş yelpaze; özgün ×2,3 ve +3 delme sökülür
equip('cadi','twand');r=[];for(let i=0;i<6;i++)r.push(hit());
assert.deepEqual(r.map(x=>x.pc),[0,1,1,1,1,2],'çifte değnek adımları');
assert.equal(r[5].s.proj,5,'çifte değnek bitişi 5 ok');assert.equal(r[5].s.pierce,0,'yelpaze okları delmez (özgün +3 sökülür)');
assert.ok(Math.abs(r[5].s.pk.phys-.42*10)<1e-9,'yelpaze oku hafif');
// değnek özgün
equip('cadi','wand');r=[hit(),hit(),hit()];assert.ok(Math.abs(r[2].s.pk.phys-23)<1e-9&&r[2].s.pierce===3,'değnek özgün üçüncü vuruş');
// küre: delen, yavaş, mana bol
equip('cadi','orb');run('P.mp=0');r=[hit()];assert.equal(r[0].s.pierce,99,'küre her şeyi deler');assert.ok(r[0].mp>3,'küre fazladan mana');
// hükümdar asası: hedefe yıldırım, ok yok
equip('cadi','scepter');run('log.length=0');hit();run('for(const f of afterQ.splice(0))f()');
assert.ok(run("log.some(l=>l[0]==='circle')")&&!run("log.some(l=>l[0]==='proj')"),'asa hedefe yıldırım indirir');
// kitap: zincir
equip('cadi','tome');hit();hit();run('log.length=0');r=hit();assert.ok(r.s.chains>=5&&run("log.some(l=>l[0]==='chain')"),'kitap bitişi zincir şimşek');
// hançer: yakın dövüş
equip('cadi','athame');run('log.length=0');r=hit();assert.ok(run("log.some(l=>l[0]==='arc')")&&r.s.range===3,'kurban hançeri yakın vurur');

// 9 · online: 'sk' iletisi tür taşır, uzak tekrar aynı biçimi kurar
equip('sovalye','hammer');run('SENT.length=0');hit();const m=run('SENT[0]');assert.equal(m.w498,'hammer');assert.equal(m.h498,0);
run("log.length=0;netSkill({key:'s_yarma',w498:'blades',h498:5,tx:1,tz:1})");
const rs=run("log[0][1]");assert.equal(rs.p.hits,3,'uzak tekrar çifte kılıç bitişi');assert.ok(rs.p.arc>6);
assert.ok(Math.abs(rs.pk.phys-4.5)<1e-9,'uzak tekrarda özgün çarpan sökülmez (zaten yok)');

// 10 · ayar kapalı: eski tek tarz
run('SET.silah498=false');equip('sovalye','blades');r=[hit(),hit(),hit()];run('SET.silah498=true');
assert.deepEqual(r.map(x=>x.combo),[0,1,2]);assert.equal(r[0].s.p.r,2.4,'kapalıyken menzil özgün');

// 11 · sınıfa uymayan silah tarz almaz (şövalye elinde asa)
equip('sovalye','staff');r=hit();assert.equal(r.s.p.r,2.4);

// 12 · ganimet tabanları
const B=run('BASES.weapon');const names=B.map(b=>b.n);assert.equal(new Set(names).size,names.length,'taban adları benzersiz');
for(const k of ['hammer','spear','blades','flail','lstaff','twand','tome','scepter','athame']){const L=B.filter(b=>b.m===k);assert.ok(L.length>=3,k+' tabanları');assert.ok(L.some(b=>b.t===0||b.t===1)&&L.some(b=>b.t===4),k+' erken ve son kademe');for(const b of L)assert.equal(b.cls,W[k].cls);}

// 13 · ipucu satırı ve model
const h=run("tipHTML({kind:'gear',slot:'weapon',m:'flail',base:'Zincirli Topuz'})");
assert.ok(/class="bs">[^<]*<\/div><div class="md w498"><b>Zincirli Topuz<\/b>/.test(h),'ipucunda tür ve tarz satırı');
run("SR={};setWeapon(SR,'twand')");assert.equal(run('SR.wm10'),'wand','çifte değnek değnek tutuşu');assert.ok(run('SR.weaponL498')===undefined||run('SR.weaponL498')===null,'sol el yoksa ikinci değnek eklenmez');
run("SR2={handL:new THREE.Group()};setWeapon(SR2,'twand')");assert.ok(run('SR2.weaponL498&&SR2.weaponL498.parent===SR2.handL'),'sol elde ikinci değnek');
run("setWeapon(SR2,'sword')");assert.ok(!run('SR2.weaponL498'),'silah değişince ikinci değnek kalkar');

console.log('silah498 · 16 tür, '+Object.values(W).reduce((a,w)=>a+w.H.length,0)+' vuruş adımı · tamam');
