/* ================= Alfa 1.1 · Eşya çeşitliliği ×4: her taban eşyanın 3 üst kademe türevi (Kadim / Kararmış / Külden Dövülme) ve her benzersizin 3 "yankı" türevi ================= */
const IV11={pre:['Kadim','Kararmış','Külden Dövülme'],echo:['Gölge Yankısı','Kor Yankısı','Ay Yankısı'],n0:0,n1:0};
function scaleImp11(imp,f){if(!imp)return imp;const o={};for(const k in imp){const v=imp[k];o[k]=Array.isArray(v)?v.map(x=>typeof x==='number'?Math.round(x*f*(Math.abs(x)<5?10:1))/(Math.abs(x)<5?10:1):x):(typeof v==='number'?Math.round(v*f*10)/10:v);}return o;}
(function(){let before=0,after=0;for(const slot in BASES){const L=BASES[slot];before+=L.length;const add=[];for(const b of L){if(b.v11)continue;for(let k=1;k<=3;k++){const n=IV11.pre[k-1]+' '+b.n;if(L.some(x=>x.n===n)||add.some(x=>x.n===n))continue;
  add.push(Object.assign({},b,{n,t:Math.min(4,(b.t||0)+k),imp:scaleImp11(b.imp,1+.15*k),v11:k}));}}L.push(...add);after+=L.length;}IV11.n0=before;IV11.n1=after;
 const U0=UNI.length,uadd=[];for(const u of UNI){if(u.v11)continue;for(let k=1;k<=3;k++){const id=u.id+'_y'+k;if(UNI.some(x=>x.id===id))continue;const mods={};for(const m in u.mods){const v=u.mods[m];mods[m]=typeof v==='number'&&Math.abs(v)>=1?Math.round(v*(1+.1*k)):v;}
  uadd.push(Object.assign({},u,{id,name:u.name+' · '+IV11.echo[k-1],mods,v11:k}));}}UNI.push(...uadd);IV11.u0=U0;IV11.u1=UNI.length;})();
