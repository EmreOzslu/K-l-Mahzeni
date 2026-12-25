// node paket.mjs KOD… : ham akışlar → tek .bin: u32 başlık boyu · JSON · meshopt akışları (dört bayta hizalı)
import fs from 'node:fs';import path from 'node:path';import{createRequire}from'node:module';import{fileURLToPath}from'node:url';
const R=createRequire(process.env.MESHOPT_YOL||'/tmp/bl/mo/package.json');const{MeshoptEncoder:E,MeshoptSimplifier:B}=R('meshoptimizer');await E.ready;await B.ready;
const CIK=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../../../assets/kulsoy1135');
for(const k of process.argv.slice(2)){const d='/tmp/bl/oyun/'+k+'_h/',o=n=>new Uint8Array(fs.readFileSync(d+n)),M=JSON.parse(fs.readFileSync(d+'m.json'));const f=o('f');let F=new Uint32Array(f.buffer.slice(f.byteOffset,f.byteOffset+f.length));
 // uzak kademe: her parça ayrı sadeleşir, köşeler ortak
 const p=o('p'),P16=new Int16Array(p.buffer.slice(p.byteOffset,p.byteOffset+p.length)),PF=new Float32Array(M.n*3);for(let i=0;i<M.n;i++)for(let c=0;c<3;c++)PF[i*3+c]=P16[i*4+c]/32767;
 const F0=[],F1=[];let b=0;const az=M.kod[0]==='b'?.42:.45;for(const q of M.par){const s=F.subarray(b,b+q[2]);b+=q[2];for(const x of s)F0.push(x);let u=s;if(s.length>60){const h=Math.max(36,Math.floor(s.length*az/3)*3);/* yerel köşe kümesi: gevşek sadeleştirici komşu parçanın köşesini seçmesin */const m=new Map(),y=[];const ls=s.map(i=>{let j=m.get(i);if(j===undefined){j=y.length;m.set(i,j);y.push(i);}return j;}),lp=new Float32Array(y.length*3);y.forEach((i,j)=>{for(let c=0;c<3;c++)lp[j*3+c]=PF[i*3+c];});let r=B.simplify(ls,lp,3,h,.06,[])[0];if(r.length>h*1.25&&B.simplifySloppy)r=B.simplifySloppy(ls,lp,3,null,h,.05)[0];u=r.length?r.map(j=>y[j]):s;}for(const x of u)F1.push(x);q.splice(3,0,u.length);}
 const I=new Uint32Array([...F0,...F1]);M.f0=F0.length;M.f1=F1.length;
 const S=[['p',8],['n',4],['u',4],['i',4],['w',4]].map(([n,s])=>E.encodeGltfBuffer(o(n),M.n,s,'ATTRIBUTES'));S.push(E.encodeGltfBuffer(new Uint8Array(I.buffer),I.length,4,'INDICES'));
 M.s=S.map(x=>x.length);let h=Buffer.from(JSON.stringify(M));while((h.length+4)%4)h=Buffer.concat([h,Buffer.from(' ')]);const L=Buffer.alloc(4);L.writeUInt32LE(h.length);const G=[L,h];for(const x of S){G.push(Buffer.from(x));const y=(4-x.length%4)%4;if(y)G.push(Buffer.alloc(y));}
 fs.writeFileSync(CIK+'/'+k+'.bin',Buffer.concat(G));console.log(k,'bin',(Buffer.concat(G).length/1024).toFixed(0)+' KB','üçgen',M.f0/3,'uzak',M.f1/3,'köşe',M.n);}
