/* 1112: 30/60 hedefi. Sahte cihazlar (ekran hızı, işlemci ve kart maliyeti, kart saati okunur/okunmaz) gerçek karar işleviyle dakikalarca oynatılır. node tools/tests/kalite1112.cjs */
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const R=path.resolve(__dirname,'../..'),src=fs.readFileSync(path.join(R,'src/js/x/zkalite1112/1112_kalite.js'),'utf8'),mot=fs.readFileSync(path.join(R,'src/js/cekirdek/03_engine.js'),'utf8');
const kes=(s,a,b)=>{const i=s.indexOf(a),j=s.indexOf(b,i);assert(i>=0&&j>i,a);return s.slice(i,j);};
const {M,W,SON,karar,hizSec,kademe}=new Function(kes(src,' const M=[[',' const S={')+kes(src,' const hizSec=',' /* --- karar:')+kes(src,' function karar(',' /* --- hangi doku')+kes(src,' const yuk=(m,c',' function kademeYaz')+'return{M,W,SON,karar,hizSec,kademe};')();
let n=0;const ok=(ad,v,ek)=>{n++;console.log(v?'✔':'✗',ad,ek===undefined?'':JSON.stringify(ek));assert(v,ad);};
/* kare hedefi */
ok('hedef ekranın tam bölenine oturur',[[60,60],[120,60],[144,60],[90,60],[165,60],[60,30],[90,30],[120,30],[144,30],[240,60]].map(([e,t])=>hizSec(e,t)).join()==='60,60,72,60,82.5,30,30,30,36,60',null);
/* cihaz: en üst basamaktaki kart ms'i, işlemci ms'i. Kare = max(işlemci, kart) sonraki yenilemeye yuvarlanır; ±%6 oynama */
function oyna({kart,isl,ekran=60,hedef,saat=true,bas=0,sn=180,dovus=null,sinir=0,olc=true}){
 const hz=hizSec(ekran,hedef),H=1000/hz,vs=1000/ekran,s={i:bas,y:0,kotu:0,iyi:0,tut:0,cik:0,bek:8000,dn:null};let now=0,r=7,deg=0,gecT=0,topT=0;const rnd=()=>(r=(r*16807)%2147483647)/2147483647,son=[];
 while(now<sn*1000){let t=0,k=0,gec=0,kt=0,is=0;while(t<500){const d=dovus&&dovus(now/1000)||1,g=kart*d*W[s.i]*(.94+rnd()*.12),c=isl*Math.pow(.9,Math.max(M[s.i][0],s.y))*d*(.94+rnd()*.12);let f=Math.max(g,c,sinir);f=Math.max(Math.ceil(f/vs-.02)*vs,Math.round(H/vs)*vs>=H*.98?Math.round(H/vs)*vs:H);t+=f;now+=f;k++;kt+=g;is+=c;if(f>H*1.5)gec++;}
  const a=t/k,o={now,H,a,g:gec/k,c:is/k,k:saat?kt/k:0,tk:olc?kart*W[s.i]:0,sakin:!(dovus&&dovus(now/1000)>1)};if(karar(s,o))deg++;if(now>30000){topT+=k;gecT+=gec;son.push(1000/a);}}
 return{i:s.i,y:s.y,lv:Math.max(M[s.i][0],s.y),fps:+(son.reduce((x,y)=>x+y,0)/son.length).toFixed(1),enaz:+Math.min(...son).toFixed(1),gec:+(gecT/topT).toFixed(3),deg};}
let c;
for(const saat of[true,false]){const e=saat?'kart saati var':'kart saati yok';
 c=oyna({kart:9,isl:5,hedef:60,saat});ok(`güçlü cihaz 60 · ${e}: Ultra ve 60`,c.i===0&&c.enaz>=59,c);
 c=oyna({kart:9,isl:5,hedef:30,saat});ok(`güçlü cihaz 30 · ${e}: Ultra ve 30`,c.i===0&&c.enaz>=29.5,c);
 c=oyna({kart:26,isl:7,hedef:30,saat});ok(`orta cihaz 30 · ${e}: Ultra, 30’un altı yok`,c.i===0&&c.enaz>=29.5,c);
 c=oyna({kart:26,isl:7,hedef:60,saat});ok(`orta cihaz 60 · ${e}: orta görüntü, 60 tutulur`,c.i>=2&&c.i<=8&&c.fps>=59,c);
 c=oyna({kart:36,isl:9,hedef:60,saat,bas:4});ok(`zayıf cihaz 60 · ${e}: düşük görüntü, 60 tutulur`,c.i>=5&&c.fps>=57,c);
 c=oyna({kart:36,isl:9,hedef:30,saat});ok(`zayıf cihaz 30 · ${e}: 60’takinden iyi görüntü, 30`,c.i<=3&&c.fps>=29,c);
 c=oyna({kart:3,isl:4,hedef:60,sinir:33.3,saat});ok(`ekran 30’a kilitli (pil modu) · ${e}: görüntü boşuna bozulmaz`,c.i<=2,c);}
c=oyna({kart:26,isl:7,hedef:60,saat:false,olc:false});ok('kart saati de ölçüm de yok: yine 60, seyrek deneme',c.fps>=59&&c.deg<=12,c);
c=oyna({kart:6,isl:19,hedef:60});ok('işlemci dolu: çözünürlük düşmez, yük azalır',c.i===0&&c.y>=2&&c.fps>=57,c);
c=oyna({kart:14.3,isl:6,ekran:144,hedef:60});ok('144 Hz ekranda da hedef korunur',c.fps>=70,c);
/* dövüş dalgası: 20 sn dövüş, 20 sn sakin; dövüşte iner, sakinde çıkar, sürekli gidip gelmez */
c=oyna({kart:14,isl:6,hedef:60,sn:300,dovus:t=>t%40<20?1.5:1});ok('dövüş dalgası: kare korunur, basamak titremez',c.fps>=58&&c.deg<=16,c);
{const s={i:0,y:0,kotu:0,iyi:0,tut:0,cik:0,bek:8000,dn:null},H=16.67,w=(now,a,k,sakin)=>karar(s,{now,H,a,g:a>H*1.1?.6:0,c:5,k,tk:0,sakin});let t=0;for(;t<9000;t+=500)w(t,30,24*W[s.i],false);const dip=s.i;let t0=t;for(;s.i&&t<t0+20000;t+=500)w(t,H,9*W[s.i],true);
 ok('dövüş bitince görüntü 5 sn içinde tek adımda eski yerine döner',dip>=3&&s.i===0&&t-t0<=5000,{dip,ms:t-t0});}
/* doku kademesi */
const B=t=>1000/t*.68;
ok('kademe: güçlü cihaz iki hedefte de en üst doku',kademe('mid',0,7,3,B(60))==='high'&&kademe('mid',0,7,3,B(30))==='high');
ok('kademe: orta cihaz 30’da üst, 60’ta orta',kademe('mid',2,11,4,B(60))==='mid'&&kademe('mid',0,14,4,B(30))==='high');
ok('kademe: zayıf cihaz 60’ta hafif doku',kademe('mid',9,14,5,B(60))==='low');
ok('kademe: işlemciden yavaş ama kartı boş cihazda doku düşmez',kademe('mid',0,22,20,B(60))!=='low');
/* açılış: eski ayar yığını bir kez temizlenir, tahmin ve kayıt okunur */
const K=kes(mot,'const KARE03=','function qualityBoot489');
function ac(set,{gpu='',ua='Windows',ls={},wd=false}={}){const L=new Map(Object.entries(ls)),SET={q:'auto',...set};const f=new Function('SET','localStorage','navigator','location','document','saveSet',K+'return KARE03;');
 const k=f(SET,{getItem:x=>L.has(x)?L.get(x):null,setItem:(x,v)=>L.set(x,String(v)),removeItem:x=>L.delete(x)},{userAgent:ua,maxTouchPoints:0,webdriver:wd},{search:''},{createElement:()=>({getContext:()=>({getExtension:()=>null,getParameter:()=>gpu,RENDERER:1})})},()=>{});return{k,SET,L};}
c=ac({bat:true,netlik:'pil',q:'low',aa10:false,sound:false},{gpu:'ANGLE (NVIDIA GeForce RTX 3060)'});ok('eski pil modu 30 olur, elle kısılmış görüntü temizlenir, ses ayarı kalır',c.SET.fps===30&&c.SET.q==='auto'&&!('netlik'in c.SET)&&!('bat'in c.SET)&&!('aa10'in c.SET)&&c.SET.sound===false&&c.k.karar==='high',c.SET);
c=ac({},{gpu:'Intel(R) UHD Graphics 620'});ok('ilk açılış: tümleşik kart ortadan başlar, hedef 60',c.SET.fps===60&&c.k.karar==='mid');
c=ac({fps:30,kare:1},{ls:{km_kare1112:JSON.stringify({kart:'x',t:{30:'high',60:'low'},b:{}})}});ok('kayıtlı karar hedefe göre okunur',c.k.karar==='high'&&ac({fps:60,kare:1},{ls:{km_kare1112:JSON.stringify({kart:'x',t:{30:'high',60:'low'},b:{}})}}).k.karar==='low');
c=ac({fps:30,kare:1},{ua:'Android',ls:{km_kare_dene:'1',km_kare1112:JSON.stringify({kart:'x',t:{30:'high',60:'mid'},b:{}})}});ok('telefonda çöken en üst doku bir daha kurulmaz',c.k.karar==='mid'&&!c.L.has('km_kare_dene'));
c=ac({q:'low',bat:true},{wd:true});ok('sınama tarayıcısında elle seçim korunur',c.SET.q==='low'&&c.k.karar===null);
console.log('kalite1112: '+n+' denetim geçti');
