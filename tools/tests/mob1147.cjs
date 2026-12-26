// 1147 · Mob hareketleri: her gövdeli türün takımı var mı, klipler var mı ve vuruş anı 55'te mi, iki tür aynı takımı taşıyor mu,
// saldırıyla biten her iz oyunun hasar anına oturuyor mu, tabloda olmayan eklem kısaltması var mı. Tarayıcı istemez. node tools/tests/mob1147.cjs
const fs=require('fs'),path=require('path'),R=path.join(__dirname,'../..'),oku=f=>fs.readFileSync(path.join(R,'src/js/x',f),'utf8');let bad=0;const ok=(c,m)=>{if(!c){bad++;console.log('✘ '+m);}};
const K=eval(oku('mob1147/1147b_klipler.js').replace(/^[\s\S]*?const KLIP1147=/,'').replace(/;\s*$/,'')),src=oku('mob1147/1147c_oynat.js'),TAB=eval('('+/const TAB=(\{[\s\S]*?\});/.exec(src)[1]+')');
const EK={I:/^(g|b|k|aL|aR|eL|eR|lL|lR|nL|nR|K|D|S)$/,D:/^(o|r|b|c|t|fL|fR|FL|FR|hL|hR|HL|HR|K|D)$/};EK.T=EK.O=EK.I;EK.TD=EK.OD=EK.D;const CINS=['et','kemik','tas','sis','cam','patlak'];let n=0;
for(const g in K)for(const ad in K[g]){n++;let v=K[g][ad];if(Array.isArray(v)){ok(v[0]>.3&&v[0]<3,`${g}.${ad}: süre`);v=v[1];}let son=0;const Z=[];
 for(const p of v.split('|')){const L=p.trim().split(/\s+/),t=+L[0];ok(t>son&&t<=100,`${g}.${ad}: zaman sırası ${p}`);son=t;Z.push(t);ok(L.length>1,`${g}.${ad}: boş kare`);for(const s of L.slice(1)){const m=/^([a-zA-Z]+)(-?\d+(?:,-?\d+){0,2})$/.exec(s);ok(m&&EK[g].test(m[1]),`${g}.${ad}: okunmayan parça "${s}"`);}}
 if(g==='I'||g==='D')ok(Z.includes(55),`${g}.${ad}: vuruş anı (55) yok`);if(g==='O'||g==='OD')ok(son===100,`${g}.${ad}: ölüm 100'de bitmiyor`);}
const dort=new Set(),hepsi=new Set();for(const[f,d]of[['761_portre_yaratik.js',0],['762_portre_hayvan.js',1]])for(const m of oku(f).matchAll(/tarif\((\[[^\]]*\]|'[^']*')/g))for(const q of m[1].matchAll(/'([^']+)'/g)){const t=q[1].replace(/^v_/,'');hepsi.add(t);if(d)dort.add(t);}
dort.add('yavru716');for(const t of hepsi)ok(TAB[t],t+': hareket takımı yok');
const gor=new Map(),kul=new Set();for(const t in TAB){const P=TAB[t].split('|'),d=dort.has(t),bak=(a,g)=>{const x=a.replace(/~$/,'');kul.add(g+'.'+x);ok(K[g][x],`${t}: ${g}.${x} yok`);};ok(P.length===5&&CINS.includes(P[4]),t+': satır');const s=P[0].split(' ');ok(s.length>1,t+': tek saldırı');for(const a of[...s,P[1]])bak(a,d?'D':'I');bak(P[2],d?'TD':'T');bak(P[3],d?'OD':'O');
 const k=P[0]+'|'+P[1]+'|'+P[3];ok(!gor.has(k),`${t} ile ${gor.get(k)} aynı takım`);gor.set(k,t);}
const bos=[];for(const g in K)for(const a in K[g])if(!kul.has(g+'.'+a))bos.push(g+'.'+a);
console.log(`1147: ${Object.keys(TAB).length} tür · ${n} klip (kullanılmayan ${bos.length}: ${bos.join(' ')}) · hata ${bad}`);process.exit(bad?1:0);
