// 1036: efekt eğrisi, gövde/zemin ayrımı, dövüş kısması, kapatma anahtarı ve gölgelendiricilere gerçek bağlantı.
const fs=require('fs'),vm=require('vm'),path=require('path'),K=path.join(__dirname,'../..'),oku=f=>fs.readFileSync(K+'/src/js/'+f,'utf8');let hata=0;const ol=(k,m)=>{if(!k){hata++;console.error('✘',m);}},yakin=(a,b)=>Math.abs(a-b)<1e-6;
function kur({arama='',mob=false}={}){const tik=[],D=new Float32Array(160);class V3{constructor(x,y,z){this.set(x,y,z)}set(x,y,z){this.x=x;this.y=y;this.z=z}}
 const mur=oku('x/708_murekkep.js'),vs=mur.match(/vertexShader:([`'])([\s\S]*?)\1/)[2],fsh=mur.match(/fragmentShader:([`'])([\s\S]*?)\1/)[2];const HM={uniforms:{k:{},a:{}},vertexShader:vs,fragmentShader:fsh};
 class Mat{onBuild(){}};const on={};const c={T:0,INP:{},ON:{add:(e,f)=>{on[e]=f}},SAHNE1150:{S:{dl:1}},location:{search:arama},LOW:false,MOBILE:mob,MODE:'play',Z:null,P:{x:0,z:0},acik710:n=>!arama.includes(`c${n}=0`),FXG:{ring:{}},XTICK:tik,console,MUREKKEP708:{HM},
  CEHRE678:{D,on:()=>true,S:{hava:{material:{uniforms:{al:{value:.8}}}}}},THREE:{Vector3:V3,Material:Mat,RingGeometry:class{constructor(i,o){this.i=i;this.o=o}}}};
 vm.createContext(c);const sat=oku('cekirdek/03_engine.js').split('\n').find(s=>s.startsWith('let ALAN03='));
 vm.runInContext(oku('x/netlik1036/1036_netlik.js').split('const NETLIK1036=')[0]+sat+'\n',c);vm.runInContext('const NETLIK1036='+oku('x/netlik1036/1036_netlik.js').split('const NETLIK1036=')[1]+';globalThis.X={S:NETLIK1036,UA:UA1036,UD:UD1036,k:kisma1036,A:()=>ALAN03}',c);
 return {on,c,D,HM,Mat,X:c.X,don:(n=60,dt=.05)=>{for(let i=0;i<n;i++)tik.forEach(f=>f(dt));}};}
const kat=(floor,kind='dungeon')=>({kind,floor,inter:[],enemies:[],group:{children:[]}});
{const o=kur({mob:true});ol(yakin(o.X.k(1),.4)&&yakin(o.X.k(25),.4),'ilk 25 kat %40');ol(yakin(o.X.k(100),1)&&yakin(o.X.k(900),1),'100. kattan sonra tam');ol(o.X.k(60)>.4&&o.X.k(60)<1,'arada yükselir');ol(yakin(o.X.A(),.28),'telefon tabanı '+o.X.A());}
{const o=kur(),{c,X,D}=o;ol(yakin(X.A(),.08),'masaüstü doğrusal karışım '+X.A());c.Z=kat(3);
 const sus={isMesh:true,name:'',count:1,position:{y:.02},userData:{},material:{isMeshBasicMaterial:true,transparent:true,map:{},opacity:.8}};c.Z.group.children.push(sus);
 o.don();ol(D[139]===1&&D[143]===0,'mahzende açık, dövüş yok');ol(c.SAHNE1150.S.dl<.5,'düz dolgu ışığı kısık');ol(yakin(X.UD.value,1)&&yakin(c.CEHRE678.S.hava.material.uniforms.al.value,.8),'sakin anda hava tam');ol(yakin(sus.material.opacity,.6),'yer çizimi '+sus.material.opacity);
 c.Z.enemies.push({x:2,z:2,aggro:true});o.don(200);ol(D[143]>.95&&X.UD.value<.3&&c.CEHRE678.S.hava.material.uniforms.al.value<.27,'dövüşte ortam geri çekilir');ol(sus.material.opacity<.3,'dövüşte yer çizimi kısık');
 const uzak={x:-3,z:1,aggro:true};c.Z.enemies.push(uzak);o.on.hit(uzak);o.don(10);ol(X.S.e===uzak&&D[139]===2&&D[147]===-3&&D[151]===1,'son vurulan seçilir');c.T=9;o.don(10);ol(X.S.e===c.Z.enemies[0],'süre dolunca en yakın saldıran');uzak.dead=1;c.INP.lockE=uzak;o.don(5);ol(X.S.e!==uzak,'ölü seçilmez');c.INP.lockE=null;
 c.Z.enemies.length=0;o.don(600);ol(D[139]===1,'düşman yokken seçim yok');ol(D[143]<.02&&Math.abs(c.CEHRE678.S.hava.material.uniforms.al.value-.8)<.02&&Math.abs(sus.material.opacity-.6)<.02,'dövüş bitince döner');
 c.Z=kat(120);o.don(5);ol(yakin(X.UA.value,.5)&&yakin(X.A(),.5),'ileri katta efekt tam '+X.UA.value);
 c.Z=kat(0,'town');o.don(3);ol(c.SAHNE1150.S.dl===1&&D[139]===0&&D[143]===0&&X.UD.value===1&&o.HM.uniforms.h36.value.z===2,'kasaba eski hâlinde');ol(!X.S.err,X.S.err);
 ol(o.HM.vertexShader.includes('v36=h36.z')&&o.HM.fragmentShader.includes('v36'),'708 hattı renk alır');
 const p={skinning:true,fragmentShader:'#define B678'};new o.Mat().onBuild({},p);ol(p.fragmentShader.startsWith('#define ISK36'),'iskeletli gövde işareti');const q={skinning:false,fragmentShader:'#define B678'};new o.Mat().onBuild({},q);ol(!q.fragmentShader.includes('ISK36'),'taş gövde sayılmaz');}
{const o=kur({arama:'?c1036=0'}),v=o.HM.vertexShader;o.c.Z=kat(3);o.don();ol(o.X.A()===.5&&o.D[139]===0&&!v.includes('v36'),'kapalıyken eski görüntü');}
const c6=oku('x/678_cehre.js');ol(c6.includes('#ifdef ISK36')&&c6.includes('d678[34].w>0.'),'678 bağlantısı');
for(const f of['456_ates_topu','460_ezici_yarik','461_deprem_artci'])ol(/uniform float [^;]*alan;/.test(oku(`x/${f}.js`))&&oku(`x/${f}.js`).includes('UA1036'),f+' canlı opaklık');
ol(oku('x/sabah830/834_mimari.js').includes('g*dv*'),'vitray yansıması bağlı');ol(oku('x/900_sinema.js').includes('SET.sin900===1')&&!oku('x/900_sinema.js').includes('43758.5453)-.5)'),'sinema filtresi seçmeli, film tanesi yok');
ol(!/mix\(vec3\(\.040,\.037/.test(c6),'gövdeye sabit açıklık eklenmez (pus)');ol(oku('x/1011_toplu_govde.js').includes('ozel(m)'),'yaralı düşman toplu çizimde kaybolmaz');
console.log('1036 · hata '+hata);process.exit(hata?1:0);
