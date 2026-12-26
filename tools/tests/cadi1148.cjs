// 1148 · Cadı'nın hareketleri: veri kaynakla aynı mı, dönüşler birim mi, her silah adımı ve büyünün klibi var mı,
// kareler arası ani sıçrama var mı, yayın listesinde mi. Tarayıcı istemez. node tools/tests/cadi1148.cjs
const fs=require('fs'),path=require('path'),{execFileSync}=require('child_process');
const R=path.join(__dirname,'../..'),oku=f=>fs.readFileSync(path.join(R,f),'utf8');let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('✘ '+m);}};
try{execFileSync('node',[path.join(R,'tools/sovalye_vurus/pisir.cjs'),'--cadi','--kontrol'],{stdio:'pipe'});}catch(e){ok(false,String(e.stdout||e).trim());}
const src=oku('src/js/x/1148_cadi_buyu.js'),BIN=JSON.parse(/VURUS1148_BIN=(\{.*?\});/.exec(src)[1]),IDX=JSON.parse(/VURUS1148_IDX=(\[.*\]);/.exec(src)[1]);
const b=fs.readFileSync(path.join(R,BIN.url)),at=i=>b.readInt16LE(i*2);ok(b.length===BIN.bytes,'boy dizinle uyuşmuyor');
let son=0,enHiz=0,yer='';
for(const [ad,sn,vur,n,o,cift] of IDX){
 const B=1+88+3+7+(cift?7:0);ok(o===son,ad+': kayma');son=o+n*B;ok(at(o)===0&&at(o+(n-1)*B)===Math.round(sn*120),ad+': süre uçları');ok(vur>0&&vur<sn,ad+': temas anı');
 for(let k=0;k<n;k++){ok(!k||at(o+k*B)>at(o+(k-1)*B),ad+': zaman sırası');
  for(let j=0;j<22;j++){const s=1+j*4,q=[0,1,2,3].map(i=>at(o+k*B+s+i)/32767);if(Math.abs(Math.hypot(...q)-1)>.002)ok(false,ad+': birim olmayan dönüş');
   if(k){const p=[0,1,2,3].map(i=>at(o+(k-1)*B+s+i)/32767),a=2*Math.acos(Math.min(1,Math.abs(p.reduce((t,v,i)=>t+v*q[i],0))))*57.3/(at(o+k*B)-at(o+(k-1)*B));if(a>enHiz){enHiz=a;yer=ad;}}}}
}
ok(son*2===b.length,'artık veri');ok(enHiz<45,`ani dönüş: ${enHiz.toFixed(0)}° / kare (${yer})`);
const var_=new Set(IDX.map(r=>r[0])),adim=eval('('+/ADIM:(\{.*?\]\})/.exec(src)[1]+')'),saat=eval('('+/SAAT:(\{.*?\})/.exec(src)[1]+')'),bas={staff:3,wand:3,orb:4,lstaff:2,twand:6,tome:3,scepter:2,athame:4};
for(const m in bas)for(let k=0;k<bas[m];k++)ok(var_.has(m+'_'+(adim[m]?adim[m][k]:k)),`${m} ${k+1}. vuruş klipsiz`);
const veri=oku('src/js/oynanis/02b_data.js');for(const m of veri.matchAll(/^ (c_[a-z]+):\{n:/gm))if(m[1]!=='c_kivilcim')ok(var_.has(m[1]),m[1]+': büyü klipsiz');
for(const k in saat)ok(var_.has(k),k+': saatte var, klipte yok');
for(const f of['beta','demo'])ok(oku(`ops/cloudflare/${f}.assets`).includes(BIN.url),f+'.assets listesinde yok');
console.log(`1148: ${IDX.length} klip · ${b.length/1024|0} KB · en hızlı dönüş ${enHiz.toFixed(0)}°/kare (${yer}) · hata ${bad}`);process.exit(bad?1:0);
