// 1151: her tür doğru seçilir, dosyalar yerinde ve yayın listesinde, eski ses zinciri aynen döner, kapalıyken katman yok.
const fs=require('fs'),vm=require('vm'),path=require('path'),K=path.join(__dirname,'../..');let hata=0;const ol=(k,m)=>{if(!k){hata++;console.error('✘',m);}};
const kod=fs.readFileSync(K+'/src/js/x/1151_vurus_sesi.js','utf8'),cal=[];
const buf={sampleRate:44100,getChannelData:()=>new Float32Array(9000).fill(.5)},par=()=>({value:1,cancelScheduledValues(){},setTargetAtTime(v){this.d=(this.d||[]).concat(v)}}),dug=()=>({gain:par(),pan:{},playbackRate:{},threshold:{},knee:{},ratio:{},attack:{},release:{},connect(){},disconnect(){},start(){cal.push(this)}});
const ctx={state:'running',currentTime:1,createBufferSource:dug,createGain:dug,createStereoPanner:dug,createDynamicsCompressor:dug};let zincir=0;const L={};
const c={LOW:false,SMPB64:{},SMP:{},AU:{ctx,m:dug(),gate:dug(),out:dug(),sfx10:dug()},SET:{sound:true,sfxVol:1,impact:1},MODE:'play',NET:{},Z:{kind:'dungeon'},VOL10:{ok:true},ST:{maxHp:100},audible10:()=>true,acik710:()=>true,camera:{matrixWorld:{elements:new Array(16).fill(0)}},
 P:{x:0,z:0,rig:{wm10:'sword'}},FOLEY281:{contact(){zincir++;return 'eski'},release(){return 'eski'}},ON:{add(e,f){L[e]=f}},console};
vm.createContext(c);vm.runInContext(kod+';globalThis.X=SES1151;',c);const X=c.X;for(const k in c.SMPB64)c.SMP[k]=c.SMPB64[k].map(()=>buf);
const yayin=['beta','demo'].map(a=>fs.readFileSync(`${K}/ops/cloudflare/${a}.assets`,'utf8').split('\n'));
let n=0;for(const k in c.SMPB64)for(const f of c.SMPB64[k]){n++;const y=f.slice(1);ol(fs.existsSync(K+'/'+y),'dosya yok '+y);yayin.forEach((l,i)=>ol(l.includes(y),(i?'demo':'beta')+' listesinde yok '+y));}
ol(n===50,'50 kayıt: '+n);
const et={t:'zombie',hp:9,d:{rig:'human'}},q={cue262:1},V=(o,t,a)=>({sk:{tags:t||['melee','attack'],a:a||'arc'},...o});
const D=[['kes',et,V({combo:0})],['bic',et,V({combo:2})],['sapla',et,V({},0,'line')],['celik',{...et,t:'knight'},V({})],['kemik',{...et,d:{rig:'skel'}},V({})],['tas',{...et,t:'golem'},V({})],['kop',{...et,hp:0},V({big:1})]];
for(const [k,e,s] of D)ol(X.sec(e,s,q,false,'phys')===k,k+' ≠ '+X.sec(e,s,q,false,'phys'));
for(const [el,k] of [['fire','ates'],['cold','buz'],['light','simsek']])ol(X.sec(et,V({key:'c_x'},['spell']),q,false,el)===k,k);
ol(X.sec(et,V({key:'c_kivilcim'},['spell']),q,false,'light')===null,'Kıvılcım Oku kendi sesinde kalır');
c.P.rig.wm10='hammer';ol(X.sec(et,V({}),q,false,'phys')==='carp'&&X.sec(et,V({combo:2}),q,false,'phys')==='ez','künt silah');c.P.rig.wm10='sword';
c.SET.gore437=0;ol(X.sec({...et,hp:0},V({big:1}),q,false,'phys')==='oldur','parçalanma kapalıyken kopma yok');c.SET.gore437=1;
ol(X.sec(et,V({combo:0}),{cue262:1,kb:5.6},true,'phys')==='kes','büyümüş geri itme ve kritik biçme sayılmaz');
{ctx.currentTime=1.5;const o=cal.length;c.FOLEY281.contact({...et,hp:-5},V({combo:3}),{local272:true,kb:8},false,'phys');ol(cal.length===o+1&&X.S.son==='kop','zincir sonu öldürürse kopar: '+X.S.son);cal.length=0;zincir=0;ctx.currentTime=1.9;}
const s=V({});ol(c.FOLEY281.contact(et,s,q,false,'phys')==='eski'&&cal.length===1,'eski zincir + tek katman');ctx.currentTime=2;c.FOLEY281.contact(et,s,q,false,'phys');ol(cal.length===1&&zincir===2,'aynı savuruşta ikinci kez binmez');
for(let i=0;i<40;i++){ctx.currentTime+=.06;c.FOLEY281.contact(et,V({}),q,false,'phys');}ol(cal.length<=6,'eşzamanlı ses sınırı '+cal.length);
c.SET.ses1151=false;const b=cal.length;ctx.currentTime=99;X.S.n=0;c.FOLEY281.contact(et,V({}),q,false,'phys');ol(cal.length===b,'kapalıyken katman yok');ol(!X.S.err,X.S.err);
console.log('1151: '+n+' kayıt · hata '+hata);process.exit(hata?1:0);
