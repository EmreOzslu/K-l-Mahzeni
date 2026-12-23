/* 744 · Görsel standardı koruması. node --test tools/tests/gorsel744.cjs
   1) davranış: yükleme durumları, yeniden deneme, tek katmanlı eşya resmi  2) kaynak: eski yedek yolları geri gelemez */
const assert=require('node:assert/strict'),{readFileSync,readdirSync,existsSync}=require('node:fs'),{join}=require('node:path'),vm=require('node:vm'),{test}=require('node:test');
const KOK=join(__dirname,'../..'),oku=p=>readFileSync(join(KOK,p),'utf8');
function ortam(){
 const istek=[],zaman=[],css=[],olay={},belge={};let simdi=0;
 const c={console:{warn(){}},performance:{now:()=>simdi},setTimeout:(f,ms)=>{zaman.push({f,ms});return zaman.length;},clearTimeout:i=>{if(zaman[i-1])zaman[i-1].f=null;},
  addEventListener:(k,f)=>{olay[k]=f;},Image:class{set src(u){this.u=u;istek.push(this);}},
  document:{head:{appendChild(){}},createElement:()=>({append:t=>css.push(t)}),addEventListener:(k,f)=>{belge[k]=f;},querySelectorAll:()=>[]}};
 vm.createContext(c);vm.runInContext(oku('src/js/cekirdek/01d_gorsel744.js')+'\nthis.G=GORSEL744;',c);
 return {c,G:c.G,istek,zaman,css,olay,belge,ileri:ms=>{simdi+=ms;},tamam:(i,w,h)=>{Object.assign(istek[i],{naturalWidth:w,naturalHeight:h});istek[i].onload();}};
}
test('resim gelene kadar siluet, gelince tek kural; istek tekildir',()=>{
 const o=ortam(),p=o.G.sayfa('assets/x.png',640,640),h=o.G.kare(p,{x:64,y:0,w:64,h:64},'<svg id="sil"></svg>',{ad:'a'});
 assert.equal((h.match(/g744-b/g)||[]).length,1);assert.equal((h.match(/g744-r/g)||[]).length,1);assert(!h.includes('url('),'hazır olmayan resim istenmez');
 for(let i=0;i<1000;i++)o.G.kare(p,{x:0,y:0,w:64,h:64},'');
 assert.equal(o.istek.length,1);assert.equal(o.css.length,0);assert.equal(o.G.isler.get("resim:assets/x.png").cb.length,1);
 o.tamam(0,640,640);assert.equal(o.css.length,1);assert.match(o.css[0],/visibility:visible/);assert.match(o.css[0],/g744-b\{display:none\}/);
 o.G.kare(p,{x:0,y:0,w:64,h:64},'');assert.equal(o.istek.length,1);
});
test('düşen ya da yanlış boyutlu indirme artan aralıkla yenilenir, sonra durur, bağlantı dönünce uyanır',()=>{
 const o=ortam(),p=o.G.sayfa('assets/x.png',640,640);o.G.indir(p);
 o.tamam(0,10,10);assert.equal(o.css.length,0);
 for(let i=0;i<5;i++){assert.equal(o.zaman.length,i+1);o.zaman[i].f();o.istek[i+1].onerror();}
 assert.deepEqual(o.zaman.map(z=>z.ms),[1500,4000,9000,20000,45000]);
 for(let i=0;i<50;i++)o.G.indir(p);assert.equal(o.istek.length,6,'kalıcı hata döngüye girmez');
 assert.equal(o.G.isler.get("resim:assets/x.png").cb.length,1);o.ileri(60001);o.G.indir(p);assert.equal(o.istek.length,7);o.tamam(6,640,640);assert.equal(o.css.length,1);
});
test('çevrimiçi olayı kalıcı atlas hatasını da uyandırır',()=>{const o=ortam(),p=o.G.sayfa('assets/x.png',64,64);o.G.indir(p);o.istek[0].onerror();for(let i=0;i<5;i++){o.zaman[i].f();o.istek[i+1].onerror();}o.olay.online();assert.equal(o.istek.length,7);o.tamam(6,64,64);assert.equal(o.css.length,1);});
test('SVG atlası: hata yeniden denenir, gelince siluet kapanır',()=>{
 const o=ortam(),h=o.G.svgKare('assets/ic12/sk1.webp',(u,a)=>'<svg><image'+a+' href="'+u+'"/></svg>');
 assert.match(h,/data-g744s="0"/);const hedef={getAttribute:()=>'0'};
 for(let i=0;i<1000;i++)o.belge.error({target:hedef});assert.equal(o.istek.length,1);assert.equal(o.G.isler.get("resim:assets/ic12/sk1.webp").cb.length,1);o.tamam(0,5,5);assert.equal(o.css.length,1);
 o.belge.load({target:hedef});assert.equal(o.css.length,1);
});
/* ---- eşya resmi: gerçek seçiciler, sahte görünüm kayıtları ---- */
function esya(){
 const o=ortam(),c=o.c,bases={'Demir Kılıç':{m:'sword',cls:'sovalye',t:1},'Deri Çizme':{d:'eva',t:0},'Garip Taç':{d:'zz',t:0}};
 Object.assign(c,{P:{cls:'sovalye',eq:{}},PANEL:null,NPCK:'',SEL:null,baseOf:n=>bases[n],clamp:(v,a,b)=>Math.min(b,Math.max(a,v)),esc:s=>String(s),secili:new Map(),
  bindPanel(){},renderPanel(){},CURR:{},MATS:{},cellHTML:()=>'<button class="ic5 r4">',intro11(){},$:()=>null,XP:{codex:{tabs:[]}},PERSIST:[],killEnemy(){},BOSS:{},ENEMY:{},SKILLS:{},CLASSES:{},ICON:{},TOWN:null,CMDS:null,P12:null});
 c.KMLOOK531={currentId:it=>c.secili.get(it)||null,options:()=>[],variant(){}};c.ARMOR539=c.KMHELM540=c.KMLOWER546={currentId:()=>null};
 c.ARMOR248={};c.GEAR222={};
 const ic=oku('src/js/arayuz/99zzz_ic12.js');
 const js=[ic.slice(ic.indexOf('const IC12='),ic.indexOf('/* --- beceriler:')),oku('src/js/arayuz/09c_icons.js').match(/function iconSVG[^\n]*/)[0],
  ...['541_esya_ikonlari','548_esya_portre','550_mucevher_tuketim','552_kategori_portre','554_boyali_esya','556_yeni_esya_resimleri','744_gorsel_ikon'].map(f=>oku('src/js/x/'+f+'.js'))].join('\n');
 vm.runInContext('const P12_=0;'+js+'\nthis.ikon=iconSVG;',c);return {...o,ikon:c.ikon,c};
}
const kilic=(o={})=>({kind:'gear',slot:'weapon',m:'sword',base:'Demir Kılıç',cls:'sovalye',il:10,bt:1,rar:1,id:7,...o});
test('her eşya tek siluet + tek resim taşır ve panele göre değişmez',()=>{
 const o=esya(),L=[kilic(),kilic({rar:4,uid:'n_kor'}),kilic({unid:true}),{kind:'gear',slot:'boots',base:'Deri Çizme',rar:0,il:3},{kind:'gear',slot:'helm',base:'Garip Taç',rar:2,il:9},
  {kind:'gear',slot:'ring1',base:'x',rar:1},{kind:'support',el:'fire'},{kind:'charm',id:3},{kind:'waystone',tier:4}];
 for(const it of L){
  const g=new Set();
  for(const [p,n] of [[null,''],['inv',''],['npc','smith'],['npc','alch'],['x',''],['start','']]){o.c.PANEL=p;o.c.NPCK=n;g.add(o.ikon(it));}
  assert.equal(g.size,1,'panele göre farklı resim: '+JSON.stringify(it));const h=[...g][0];
  assert.equal((h.match(/class="g744-r"/g)||[]).length,1,h);assert.equal((h.match(/<svg/g)||[]).length,1);assert(!/km548-model|fallback|gear541"|data-spear241/.test(h));
 }
});
test('kuşanılan görünüm önce gelir; kimliksiz silah tipini ele vermez',()=>{
 const o=esya(),it=kilic();const ilk=o.ikon(it);assert.match(ilk,/data-g744="resim:/);
 o.c.secili.set(it,'knight-weapon-0-1');assert.match(o.ikon(it),/data-g744="model:knight-weapon-0-1"/);
 const a=o.ikon(kilic({unid:true})),b=o.ikon(kilic({unid:true,m:'axe',base:'Balta'}));assert.equal(a,b);assert.match(a,/unknown:gear/);
});
/* ---- kaynak kuralları ---- */
const dosyalar=[];(function gez(d){for(const e of readdirSync(join(KOK,d),{withFileTypes:true})){const p=d+'/'+e.name;if(e.isDirectory())gez(p);else if(/\.js$/.test(e.name)&&!/veri\//.test(p))dosyalar.push(p);}})('src/js');
const yorumsuz=s=>s.replace(/\/\*[\s\S]*?\*\//g,'').replace(/(^|[\s;{}])\/\/[^\n]*/g,'$1');
test('eşya resmini yalnız 744 seçer',()=>{
 const L=dosyalar.filter(p=>/\biconSVG\s*=(?!=)/.test(yorumsuz(oku(p))));
 assert.deepEqual(L,[],'iconSVG sarmalanmaz: yeni resim ailesini x/744_gorsel_ikon.js içine ekle');
});
test('model ve atlas tek yoldan iner',()=>{
 /* bilinçli istisnalar: gömülü efekt dokuları, kullanılmayan KayKit yuvası, atölye araçları, açılış sahnesi (kendi zaman bütçesi) */
 const izin=/(07e_vfx|04d_models|73_atolye|173_hareket|175_gemi_sahne|177_gemi_oyuncu)\.js$/;
 for(const p of dosyalar){if(izin.test(p)||/744/.test(p))continue;const s=yorumsuz(oku(p));
  assert(!/new THREE\.TextureLoader\(\)/.test(s),p+': GORSEL744.doku kullan');
  for(const m of s.matchAll(/\b(?:loader|L|l)\.load\([^;\n]{0,90}(?:\.glb|KG170\.URL|pack\.url)/g))assert(s.slice(Math.max(0,m.index-90),m.index).includes('GORSEL744.iste('),p+': GLB, GORSEL744.iste ile iner');}
});
test('kahraman beklerken eski gövde açılamaz',()=>{
 const s=yorumsuz(oku('src/js/x/170_sovalye.js')),n=yorumsuz(oku('src/js/x/429_mobil_online.js'));
 assert.equal((s.match(/\bunwait170\(/g)||[]).length,2,'unwait170 yalnız tanımda ve tak170 içinde');assert(!/unwait170/.test(n));
 assert.match(s,/function tak170\(r,c\)\{unwait170\(r\);try\{att170/);
 assert(!/\.st===3/.test(s+n),'başarısız indirme eski gövdeye geçiş sebebi değil');
});
test('derlenen oyunda görsel sürümleri var ve dosyalar yerinde',()=>{
 const s=oku('index.html'),m=s.match(/const SURUM=(\{"assets[^}]*\})/);assert(m,'build.py sürüm haritasını yazmadı');const S=JSON.parse(m[1]);
 for(const k of ['assets/hero/sovalye.glb','assets/equip547/painterly-400-00.png','assets/ic12/sk1.webp','assets/kite_shield.glb'])assert.match(S[k],/^[0-9a-f]{7}$/);
 for(const k in S)assert(existsSync(join(KOK,k)),k);
});
