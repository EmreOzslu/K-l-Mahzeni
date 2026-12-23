'use strict';
const assert=require('node:assert/strict'),{readFileSync,writeFileSync}=require('node:fs'),{join}=require('node:path'),vm=require('node:vm');
const baseRoot=process.env.KM_ICON48_BASE_ROOT,root=baseRoot||join(__dirname,'../..'),read=p=>readFileSync(join(root,p),'utf8');
const counts={base:0,selected:0,clean:0},requests=[],css=[],bases={
 'Demir Kılıç':{m:'sword',cls:'sovalye',t:1},'Deri Çizme':{d:'eva',t:0},'Garip Taç':{d:'zz',t:0},
 'Demir Miğfer':{d:'arm',t:2},'Zincir Zırh':{d:'arm',t:2},'Yırtık Cübbe':{d:'es',t:1},'Eski Asa':{m:'staff',t:1},
 'Kemik Kolye':{imp:{life:[10,15]},t:2}
};
const c=vm.createContext({counts,console:{warn(){}},performance:{now:()=>0},setTimeout:()=>1,clearTimeout(){},addEventListener(){},
 Image:class{set src(u){requests.push(u)}},document:{head:{appendChild(){}},createElement:()=>({append:t=>css.push(t)}),addEventListener(){},querySelectorAll:()=>[]},
 P:{cls:'sovalye',eq:{}},PANEL:null,NPCK:'',SEL:null,baseOf:n=>{counts.base++;return bases[n]},clamp:(v,a,b)=>Math.min(b,Math.max(a,v)),esc:s=>String(s),secili:new Map(),
 bindPanel(){},renderPanel(){},CURR:{},MATS:{},cellHTML:()=>'<button class="ic5 r4">',intro11(){},$:()=>null,XP:{codex:{tabs:[]}},PERSIST:[],killEnemy(){},BOSS:{},ENEMY:{},SKILLS:{},CLASSES:{},ICON:{},TOWN:null,CMDS:null,P12:null});
c.KMLOOK531={currentId:it=>c.secili.get(it)||null,options:()=>[],variant(){}};c.ARMOR539=c.KMHELM540=c.KMLOWER546={currentId:()=>null};c.ARMOR248={};c.GEAR222={};
vm.runInContext(read('src/js/cekirdek/01d_gorsel744.js'),c);
const ic=read('src/js/arayuz/99zzz_ic12.js'),files=['541_esya_ikonlari','548_esya_portre','550_mucevher_tuketim','552_kategori_portre','554_boyali_esya','556_yeni_esya_resimleri','744_gorsel_ikon'];
const js=[ic.slice(ic.indexOf('const IC12='),ic.indexOf('/* --- beceriler:')),read('src/js/arayuz/09c_icons.js').match(/function iconSVG[^\n]*/)[0],
 ...files.map(f=>{let s=read('src/js/x/'+f+'.js');if(f==='548_esya_portre')s=s.replace('function selected(it){','function selected(it){counts.selected++;');
 if(f==='554_boyali_esya'||f==='556_yeni_esya_resimleri'){
  const i=s.indexOf(' const clean=s=>'),j=s.indexOf('\n',i),line=s.slice(i,j),expr=line.slice(line.indexOf('=>')+2,-1);assert.ok(i>=0&&expr.includes('normalize'));
  s=s.slice(0,i)+' const clean=s=>{counts.clean++;return '+expr+';};'+s.slice(j);
 }return s;})].join('\n');
vm.runInContext('const P12_=0;'+js+'\nthis.ikon=iconSVG;',c);
const old=vm.runInContext(`(function(it){
 const sil=esyaSiluet744(it);
 if(it?.kind==='gear'&&!it.unid){
  const tam=KMI548.exact(it);if(tam)return KMI548.draw(tam,it,sil);
  const secili=KMI548.selected(it);
  const ozel=it.uid||it.rar>=4||(typeof kmEmanetActive520==='function'&&kmEmanetActive520(it))||KMLOWER546.currentId?.(it,it.slot);
  if(!ozel){const a=secili?null:KMART556.find(it);if(a)return KMART556.draw(a,it,sil);const b=KMART554.find(it);if(b)return KMART554.draw(b,it,sil);}
  const aile=secili?null:KMI548.family(it);if(aile)return KMI548.draw(aile,it,sil);
 }
 const k=KMCATEGORY552.from(it);
 return k&&KMCATEGORY552.has(k[0])?KMCATEGORY552.draw(k[0],k[1],sil):'<span class="g744" aria-hidden="true"><span class="g744-b">'+sil+'</span></span>';
})`,c);
const gear=(slot,base,more={})=>({kind:'gear',slot,base,name:base,rar:1,il:19,id:7,...more});
const L=[gear('weapon','Demir Kılıç',{m:'sword'}),gear('boots','Deri Çizme'),gear('helm','Garip Taç'),gear('helm','Demir Miğfer'),gear('armor','Zincir Zırh'),gear('armor','Yırtık Cübbe',{cls:'cadi'}),gear('weapon','Eski Asa',{m:'staff',cls:'cadi'}),gear('amulet','Kemik Kolye'),gear('ring','Bilinmeyen'),
 gear('weapon','Demir Kılıç',{rar:4,uid:'n_kor'}),gear('weapon','PRIVATE_BASE',{m:'axe',unid:true,name:'PRIVATE_NAME'}),{kind:'support',el:'fire'},{kind:'charm',id:3},{kind:'waystone',tier:4}];
const exact=gear('weapon','Demir Kılıç',{m:'sword'}),missing=gear('weapon','Demir Kılıç',{m:'sword'});
c.secili.set(exact,'knight-weapon-0-1');c.secili.set(missing,'unknown-model');
L.push(exact,missing);
let n=0,oldBase=0,newBase=0,oldSelected=0,newSelected=0,oldClean=0,newClean=0;const outputs=[];
for(const cls of ['sovalye','cadi','avci','rahip']){c.P.cls=cls;
 for(const panel of [null,'inv','npc','x']){c.PANEL=panel;
  for(const it of L){
   const before=JSON.stringify(it);counts.base=counts.selected=counts.clean=0;const a=old(it);oldBase+=counts.base;oldSelected+=counts.selected;oldClean+=counts.clean;
   counts.base=counts.selected=counts.clean=0;const b=c.ikon(it);newBase+=counts.base;newSelected+=counts.selected;newClean+=counts.clean;assert.equal(a,b,baseName(it));outputs.push(b);
   assert.equal(JSON.stringify(it),before);n++;
  }
 }
}
function baseName(it){return it.base||it.kind}
const hidden=L[10],privateAlt={...hidden,base:'OTHER_SECRET',m:'great',name:'OTHER_SECRET'};
counts.base=counts.selected=0;const h=c.ikon(hidden);assert.equal(h,c.ikon(privateAlt));assert.equal(counts.base,0);assert.equal(counts.selected,0);assert.doesNotMatch(h,/PRIVATE|OTHER_SECRET/);
assert.match(c.ikon(exact),/model:knight-weapon-0-1/);
// No persistent cache: appearance and ordinary base/stage updates react on the very next call.
const changing=L[0];for(const il of [1,19,48,99])for(const rar of [0,1,2,3,4]){changing.il=il;changing.rar=rar;assert.equal(c.ikon(changing),old(changing));}
c.secili.set(changing,'knight-weapon-0-1');assert.match(c.ikon(changing),/model:knight-weapon-0-1/);c.secili.delete(changing);assert.equal(c.ikon(changing),old(changing));
if(!baseRoot)assert.ok(newBase<oldBase&&newSelected<oldSelected,[oldBase,newBase,oldSelected,newSelected]);
const proof=process.env.KM_ICON48_PROOF;
if(proof&&baseRoot)writeFileSync(proof,JSON.stringify({outputs,clean:newClean}));
if(proof&&!baseRoot){const baseline=JSON.parse(readFileSync(proof,'utf8'));assert.deepEqual(outputs,baseline.outputs);assert.ok(newClean<baseline.clean);console.log('Full original-source normalization',baseline.clean,'→',newClean);}
console.log('PASS',n,'byte-identical resolver comparisons; base lookups',oldBase,'→',newBase,'selected lookups',oldSelected,'→',newSelected,'normalizations',oldClean,'→',newClean,'asset requests',new Set(requests).size);
