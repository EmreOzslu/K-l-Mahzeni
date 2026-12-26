// 1149 · Darbe izi: kancalar yerinde mi, gölgelendirici eki dengeli ve ASCII mi, canlı kol kopması ölümde gövdeyi geri veriyor mu.
// Tarayıcı istemez. node tools/tests/darbe1149.cjs
const fs=require('fs'),path=require('path'),vm=require('vm'),R=path.join(__dirname,'../..'),oku=f=>fs.readFileSync(path.join(R,f),'utf8');
let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('✘ '+m);}};
const src=oku('src/js/x/1149_darbe_izi.js'),c={console,Math,performance:{now:()=>0},WeakMap,Map,Set,Array,Float32Array,SET:{},LOW:false,MOBILE:false,acik710:()=>true,XTICK:[],vur:null};
c.ON={add:(ad,f)=>{if(ad==='hit')c.vur=f;}};vm.createContext(c);vm.runInContext(oku('vendor/three-r147/build/three.min.js'),c);c.THREE=c.THREE||c.self&&c.self.THREE;
vm.runInContext(src+';this.D=DARBE1149;this.k=kanca1149;',c);const T=c.THREE,L=T.ShaderLib.standard;
ok(c.vur&&c.XTICK.length===1,'vuruş ya da kare kancası yok');
const m={},s={uniforms:{},vertexShader:L.vertexShader,fragmentShader:L.fragmentShader};c.k(s,m);
for(const[ad,k]of[['köşe',s.vertexShader],['parça',s.fragmentShader]]){ok(!/[^\x00-\x7f]/.test(k),ad+' gölgelendiricisinde ASCII dışı harf');for(const[a,b]of['{}','()','[]'])ok(k.split(a).length===k.split(b).length,`${ad}: ${a}${b} dengesiz`);}
ok(s.vertexShader.includes('vB1149=position')&&s.fragmentShader.includes('outgoingLight+=g1149')&&s.fragmentShader.includes('vec3 g1149=')&&s.fragmentShader.includes('w1149);'),'gölgelendirici eki takılmadı');
ok(m.y1149&&s.uniforms.uA1149===m.y1149.A&&m.y1149.A.value.length===c.D.N,'malzeme durumu bağlı değil');
const n={},s2={uniforms:{},vertexShader:'',fragmentShader:''};c.k(s2,n);ok(n.y1149.A.value[0]!==m.y1149.A.value[0],'iki düşman aynı yarayı paylaşıyor');
ok(oku('src/js/x/760_yontu.js').includes('kanca1149(s,this)'),'760 kancası yok');ok(oku('src/js/x/mob1147/1147c_oynat.js').includes('savrul1149(r,H.dt,kay)'),'1147c kancası yok');
const kop=oku('src/js/x/mob1147/1147a_kopma.js');ok(/r\.k1149=\{G:G0,S:S0/.test(kop)&&/sm\.geometry=onc\.G;sm\.skeleton=onc\.S/.test(kop),'canlı kopma ölümde gövdeyi geri vermiyor');
/* kapalıyken hiçbir şey yapmaz */c.SET.darbe1149=false;c.vur({rig:{y760:{},root:{visible:true}}},{pk:{}},5,true,{});ok(!c.D.S.yara&&!c.D.S.err,'kapalıyken çalıştı');
console.log(`1149: ${c.D.N} iz yuvası · hata ${bad}`);process.exit(bad?1:0);
