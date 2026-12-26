// 1150: vuruş saati eğrisi oyunun temas anını kaydırmaz, asılı kalma borcu tümüyle geri ödenir, kapalıyken 997 eski çizgisine döner.
const fs=require('fs'),vm=require('vm'),path=require('path');
const kod=fs.readFileSync(path.join(__dirname,'../../src/js/x/1150_dovus_sahnesi.js'),'utf8');
const V=class{constructor(x=0,y=0,z=0){this.x=x;this.y=y;this.z=z;}};
const c={THREE:{Vector3:V,Vector4:V},acik710:()=>false,SET:{},console,performance};vm.createContext(c);
const S=k=>vm.runInContext(k,Object.assign(c,{}));
c.acik710=()=>true;c.updateCamera=()=>{};c.ON={add(){}};c.XTICK=[];
S(kod+';globalThis.X=SAHNE1150;');const X=c.X;let hata=0;const ol=(k,m)=>{if(!k){hata++;console.error('✘',m);}};
ol(X.egri(0)===0&&X.egri(1)===1,'uçlar sabit');let o=0;for(let i=1;i<=200;i++){const y=X.egri(i/200);ol(y>=o-1e-9&&y<=1,'eğri tek yönlü '+i);ol(y-o<.05,'sıçrama yok '+i);o=y;}
ol(X.borc(.016)===0,'vuruş yokken borç yok');
c.SET.sahne1150=false;ol(X.egri(.3)===.3&&X.abart()===0&&X.abartE()===1&&X.savur()===1,'kapalıyken eski hal');
console.log('1150: eğri 200 adım · hata '+hata);process.exit(hata?1:0);
