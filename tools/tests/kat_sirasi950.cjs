/* Kat sırası (KSF950.yer): bir kata en çok iki dolgu, en çok iki canlı dünya karşılaşması; geri çevrilen kaybolmaz.
   node tools/tests/kat_sirasi950.cjs */
const fs=require('fs'),path=require('path'),assert=require('assert');
const s=fs.readFileSync(path.join(__dirname,'../../src/js/x/kesif950/950a_ortak.js'),'utf8');
const a=s.indexOf(' const DOLGU='),b=s.indexOf(' const tohum=');assert(a>0&&b>a);
const kur=(P,U,C={dy:()=>true,gercek:()=>true})=>new Function('P','USTA1134','CK1078',s.slice(a,b)+';yer.player=v=>{P=v;};return yer;')(P,U,C);
let n=0;const ok=(ad,v)=>{assert(v,ad);n++;console.log('✔',ad);};
let P={k1078:{ekp:[]}},yer=kur(P,undefined),z={floor:7};
ok('dolgu en çok iki',['charon','ev7','legion','curse5','bet5'].filter(k=>yer(z,k)).length===2);
ok('aynı dolgu iki kez düşmez',!yer(z,'charon')&&!yer({floor:9,sira950:{d:1,y:0,v:{legion:true}}},'legion'));
ok('dolgu canlı dünyanın yerini yemez',yer(z,'inisci')&&yer(z,'eser')&&!yer(z,'korkuluk'));
ok('karar aynı katta değişmez',yer(z,'eser')&&!yer(z,'korkuluk'));
{const Y=kur({k1078:{ekp:[{d:'kayip',f:7}]}},{on:()=>true,rec:()=>({l:{},o:{}}),burada:(r,f)=>f<9?'u':null});
 ok('usta ve ekip varken yeni karşılaşma bekler, ikincide girer',!Y({floor:7},'eser')&&Y({floor:7},'eser')&&!Y({floor:7},'eser'));}
{const Y=kur(P,{on:()=>true,rec:()=>({l:{u:1},o:{}}),burada:()=>'u'}),q={floor:3};ok('dersi alınmış usta yer tutmaz',Y(q,'eser')&&Y(q,'inisci'));}
ok('kale ve katsız bölge serbest',yer({},'eser')&&yer(null,'charon'));
{const A={k1078:{ekp:[{d:'kayip',f:7}]}},B={k1078:{ekp:[{d:'kayip',f:7}]}},U={on:()=>true,rec:()=>({l:{},o:{}}),burada:()=> 'u'},Y=kur(A,U);
 ok('karakter A ertelenir',!Y({floor:7},'eser'));Y.player(B);ok('karakter B A ertelemesini devralmaz',!Y({floor:7},'eser'));
 Y.player(A);ok('karakter A kendi ertelemesini geri alır',Y({floor:7},'eser'));Y.player(B);ok('karakter B kendi ertelemesini geri alır',Y({floor:7},'eser'));
 const O=kur(A,U,{dy:()=>false,gercek:()=>true}),G=kur(A,U,{dy:()=>true,gercek:()=>false}),R=kur(A,U,{dy:()=>true,gercek:()=>true});
 ok('kapalı Canlı Kuyu ekibi yer tutmaz',O({floor:7},'inisci'));ok('gerçek olmayan katta ekip yer tutmaz',G({floor:7},'inisci'));ok('patron katında ekip yer tutmaz',R({floor:7,boss:true},'inisci'));
 ok('karakter kayıtları aynı kaldı',JSON.stringify(A)===JSON.stringify(B)&&Object.keys(A).length===1&&A.k1078.ekp.length===1);}
console.log('kat_sirasi950: '+n+' denetim geçti');
