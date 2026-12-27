#!/usr/bin/env node
'use strict';
// Prepare an isolated authored-baker regeneration fixture; never write repository root.
const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process'),vm=require('node:vm'),crypto=require('node:crypto');
const sha=b=>crypto.createHash('sha256').update(b).digest('hex');
function main(){
 const root=fs.realpathSync(process.argv[2]),stage=fs.realpathSync(process.argv[3]),out=path.resolve(process.argv[4]);
 if(out.startsWith(root+path.sep)||fs.existsSync(out))throw Error('fresh isolated output outside repository');
 const m=JSON.parse(fs.readFileSync(path.join(stage,'manifest.json'),'utf8'));
 const git=(...x)=>cp.execFileSync('git',['-C',root,...x],{maxBuffer:64<<20});
 const get=p=>{const b=git('show',m.release+':'+p);if(m.hashes[p]&&sha(b)!==m.hashes[p])throw Error('stage source mismatch '+p);return b};
 fs.mkdirSync(out);
 function write(p,b){const f=path.join(out,p);fs.mkdirSync(path.dirname(f),{recursive:true});fs.writeFileSync(f,b,{flag:'wx'})}
 const anchors={},changed=[];
 for(const c of m.classes){
  const num=c.cls==='sovalye'?'997':'1148',p=c.cls==='sovalye'?'tools/sovalye_vurus/klipler.js':'tools/cadi_buyu/klipler.js',s=c.cls==='sovalye'?'src/js/x/997_sovalye_vurus.js':'src/js/x/1148_cadi_buyu.js';
  const ctx={Math};ctx.window=ctx;vm.createContext(ctx);const src=get(p);vm.runInContext(src.toString(),ctx);const by=new Map(ctx.KLIP.map(k=>[k.ad,k]));
  anchors[num]={};for(const r of c.rows){if(!r.addedTicks.length)continue;if(!by.has(r.name))throw Error('missing original clip');
   anchors[num][r.name]={clip:sha(Buffer.from(JSON.stringify(by.get(r.name)))),rows:r.originalSha,ticks:r.addedTicks.slice().sort((a,b)=>a-b)};
  }
  const data=fs.readFileSync(path.join(stage,c.candidateMeta.url));if(sha(data)!==c.candidateBankSha)throw Error('staged bank identity mismatch');write(c.candidateMeta.url,data);changed.push(c.candidateMeta.url);
  const code=get(s).toString(),mark=new RegExp('// <'+num+'-dizin>\\n[\\s\\S]*?// </'+num+'-dizin>');
  const next=code.replace(mark,()=>`// <${num}-dizin>\nconst VURUS${num}_BIN=${JSON.stringify(c.candidateMeta)};\nconst VURUS${num}_IDX=${JSON.stringify(c.candidateIndex)};\n// </${num}-dizin>`);
  if(next===code||code.split('// <'+num+'-dizin>').length!==2)throw Error('directory marker drift');
  write(s,next);changed.push(s);write(p,src);
 }
 const p='tools/sovalye_vurus/pisir.cjs',source=get(p).toString();
 const oldStart=source.indexOf('const out=[],IDX=[];'),oldEnd=source.indexOf('const buf=Buffer.alloc(out.length*2);');
 if(oldStart<0||oldEnd<=oldStart)throw Error('baker generation block missing');
 const replacement=`/* 1212: Ayak hedefi yerel açıdan daha hassastır. CPU/R147 doğrulamasıyla seçilen\n   8 ek anahtar; kaynak klip ve eski seyrek satır özeti değişirse yeniden ölçüm gerekir. */\nconst TEMAS_ANAHTARLARI=${JSON.stringify(anchors,null,1)}[NO]||{};\nfunction satirVerisi(e,c){const r=[e.i];const Q=q=>r.push(...[q.x,q.y,q.z,q.w].map(v=>Math.round(v*32767))),P=p=>r.push(...[p.x,p.y,p.z].map(v=>Math.round(v*8000)));e.q.forEach(Q);P(e.p);Q(e.a[1]);P(e.a[0]);if(c){Q(e.b[1]);P(e.b[0]);}return r;}\nconst out=[],IDX=[];\nfor(const k of ctx.KLIP){\n const D=ornek(k),eski=seyrelt(D),c=k.sabit&&k.sabit.cift?1:0,iki=(k.sabit&&k.sabit.t2===0)?(k.sabit.kure?2:0):1;/* 2: silah öbür avucun üstünde süzülür */\n let K=eski;const ek=TEMAS_ANAHTARLARI[k.ad];\n if(ek){\n  const v=eski.flatMap(e=>satirVerisi(e,c)),b=Buffer.alloc(v.length*2);v.forEach((x,i)=>b.writeInt16LE(x,i*2));\n  const sha=x=>crypto.createHash('sha256').update(x).digest('hex');\n  if(sha(JSON.stringify(k))!==ek.clip||sha(b)!==ek.rows)throw Error('temas anahtarı kaynak değişti; yeniden ölç: '+k.ad);\n  const t=new Set(eski.map(e=>e.i));for(const i of ek.ticks){if(!D[i]||D[i].i!==i||t.has(i))throw Error('temas anahtarı geçersiz: '+k.ad+' '+i);t.add(i);}\n  K=[...t].sort((a,b)=>a-b).map(i=>D[i]);\n }\n IDX.push([k.ad,+k.sn.toFixed(3),carp(k),K.length,out.length,c,iki,...(k.gizle||[])]);\n for(const e of K)out.push(...satirVerisi(e,c));\n}\n`;
 const staged=source.slice(0,oldStart)+replacement+source.slice(oldEnd);write(p,staged);changed.push(p);
 for(const f of ['tools/sovalye_vurus/motor.js','vendor/three-r147/build/three.min.js','assets/hero/sovalye.glb','assets/hero/cadi.glb','tools/tests/vurus997.cjs','tools/tests/cadi1148.cjs','ops/cloudflare/demo.assets','ops/cloudflare/beta.assets','src/js/oynanis/02b_data.js'])write(f,get(f));
 fs.writeFileSync(path.join(out,'regeneration-manifest.json'),JSON.stringify({schema:1,release:m.release,changed:changed.map(p=>({path:p,oldSha:sha(get(p)),candidateSha:sha(fs.readFileSync(path.join(out,p)))})),anchors},null,2)+'\n');
}
if(require.main===module)try{main()}catch(e){console.error(e.stack);process.exitCode=1}
