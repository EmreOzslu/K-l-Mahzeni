/* Kat sırası (KSF950.yer): bir kata en çok iki dolgu, en çok iki canlı dünya karşılaşması; geri çevrilen kaybolmaz.
   node tools/tests/kat_sirasi950.cjs */
const fs=require('fs'),path=require('path'),assert=require('assert');
const s=fs.readFileSync(path.join(__dirname,'../../src/js/x/kesif950/950a_ortak.js'),'utf8');
const a=s.indexOf(' const DOLGU='),b=s.indexOf(' const tohum=');assert(a>0&&b>a);
const kur=(P,U)=>new Function('P','USTA1134',s.slice(a,b)+';return yer;')(P,U);
let n=0;const ok=(ad,v)=>{assert(v,ad);n++;console.log('✔',ad);};
let P={k1078:{ekp:[]}},yer=kur(P,undefined),z={floor:7};
ok('dolgu en çok iki',['charon','ev7','legion','curse5','bet5'].filter(k=>yer(z,k)).length===2);
ok('aynı dolgu iki kez düşmez',!yer(z,'charon')&&!yer({floor:9,sira950:{d:1,y:0,v:{legion:true}}},'legion'));
ok('dolgu canlı dünyanın yerini yemez',yer(z,'inisci')&&yer(z,'eser')&&!yer(z,'korkuluk'));
ok('karar aynı katta değişmez',yer(z,'eser')&&!yer(z,'korkuluk'));
{const Y=kur({k1078:{ekp:[{d:'kayip',f:7}]}},{on:()=>true,rec:()=>({l:{},o:{}}),burada:(r,f)=>f<9?'u':null});
 ok('usta ve ekip varken yeni karşılaşma bekler, üçüncüde girer',!Y({floor:7},'eser')&&!Y({floor:7},'eser')&&Y({floor:7},'eser')&&!Y({floor:7},'eser'));}
{const Y=kur(P,{on:()=>true,rec:()=>({l:{u:1},o:{}}),burada:()=>'u'}),q={floor:3};ok('dersi alınmış usta yer tutmaz',Y(q,'eser')&&Y(q,'inisci'));}
ok('kale ve katsız bölge serbest',yer({},'eser')&&yer(null,'charon'));
console.log('kat_sirasi950: '+n+' denetim geçti');
