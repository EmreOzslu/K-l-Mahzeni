/* 1105a · Kalıcı mahzen. Her kat bir kez kazılır ve öyle kalır: aynı plan, aynı salonlar, gezdiğin yer haritada açık durur.
   Kırdığın kırık, devirdiğin sütun yerde, öldürdüğün önce leş, sonra kemik, sonra kül olur. Açtığın sandık boş durur, öldüğün yerde kemiklerin var.
   Boşalttığın salona önce leşçiller gelir, dört gün sonra başka bir tür yerleşir ve yuva kurar (1105b). Yerde bıraktığın iyi eşyayı biri kuşanır.
   Gün sayacı 1078'in: her yeni kat bir gündür. Tohum 261'in 'katTohum' olayından geçer; plan zaten tohumla birebir çıkar (ölçüldü).
   Kayıt P.k1105: s kat başına tohum, d son 40 katın ayrıntısı. Patron, elle kurulan, yarış ve ortak katlar dışarıdadır. Kapatma: Ayarlar ya da ?c1105=0 */
const KALICI1105=(()=>{
 const C=CK1078,T=C.T,kl=C.kl,AK=C.AK&&acik710(1105),TAV=40,S={z:null,v:null,B:null,kr:null,t:0,son:'',tas:[],err:null,ms:0};
 PERSIST.push('k1105');
 KSF950.ayar(1105,['Kalıcı mahzen','The lasting crypt'],['Katlar bir kez kazılır. Döndüğünde kırdığın kırık, boşalttığın salon başkasınındır.','Floors are dug once. When you return, what you broke is broken and the halls you emptied belong to others.']);
 const on=()=>AK&&C.on()&&KSF950.acik(1105);
 function rec(){let r=P.k1105;if(!r||typeof r!=='object'||!r.s||!r.d)r=P.k1105={s:{},d:{}};return r;}
 const ozel=()=>typeof YOL730!=='undefined'&&YOL730.S.want||typeof RUN25!=='undefined'&&(RUN25.pit||RUN25.trial)||typeof UB12!=='undefined'&&UB12.on||typeof QK6!=='undefined'&&QK6.on;
 function tohum(f){f=kl(f|0,1,MAXFLOOR);if(!on()||floorFF(f)===FLOORS_PER_ACT||ozel())return undefined;const r=rec();return r.s[f]||(r.s[f]=1+(Math.random()*1e9|0));}
 /* gezilen yer: 4x4 karelik bloklar, base64 */
 function paket(z){const w=Math.ceil(z.W/4),h=Math.ceil(z.H/4),b=new Uint8Array(Math.ceil(w*h/8));for(let k=0;k<z.seen.length;k++)if(z.seen[k]&&z.grid[k]===0){const i=((k/z.W|0)>>2)*w+((k%z.W)>>2);b[i>>3]|=1<<(i&7);}let s='';for(const c of b)s+=String.fromCharCode(c);return[btoa(s),w,h];}
 const coz=m=>{try{const s=atob(m[0]),b=new Uint8Array(s.length);for(let i=0;i<s.length;i++)b[i]=s.charCodeAt(i);return b;}catch(e){return new Uint8Array(Math.ceil((m[1]*m[2]||0)/8));}};
 function ac(z,m){if(!m||m[1]!==Math.ceil(z.W/4))return;const b=coz(m);for(let k=0;k<z.seen.length;k++){const i=((k/z.W|0)>>2)*m[1]+((k%z.W)>>2);if(b[i>>3]&1<<(i&7))z.seen[k]=1;}}
 const hu=(z,x,y)=>(y|0)*z.W+(x|0),oda=(z,x,y)=>z.rooms.findIndex(o=>x>=o.x&&x<o.x+o.w&&y>=o.y&&y<o.y+o.h);
 const KIR={urn:0,crate:1,barrel:1,sutun499:2,avize718:3,makara718:1,fici718:1,heykel718:4,duvar718:4,testi764:0};
 /* anlık görüntü: çıkarken ve 15 sn'de bir */
 function yaz(){const z=S.z,v=S.v;if(!z||!v)return;const t=performance.now(),g=C.rec().g;v.g=g;v.m=paket(z);
  for(const b of S.B)if(b.dead&&!b.y1105){b.y1105=1;const k=KIR[b.kind];if(k!==undefined&&v.k.length<48)v.k.push([Math.round(b.x*10),Math.round(b.z*10),k,b.i499]);}
  for(const i of z.inter)if(i.kind==='chest'&&i.used&&!i.y1105&&i.x>=0){i.y1105=1;if(v.c.length<12)v.c.push([Math.round(i.x*10),Math.round(i.z*10)]);}
  const ya=new Set();for(const e of z.enemies)if(!e.dead&&!e.summon&&!e.gone)ya.add(oda(z,e.x,e.z));
  for(const i in S.kr)if(+i>0&&S.kr[i]>=3&&!ya.has(+i)&&!(v.r[i]&&v.r[i][0]===g&&!v.r[i][1]))v.r[i]=[g,'',0];
  v.e=z.ground.filter(o=>o.kind==='item'&&o.it&&o.it.kind==='gear'&&o.it.rar>=3).sort((a,b)=>b.it.rar-a.it.rar).slice(0,2).map(o=>[JSON.parse(JSON.stringify(o.it)),Math.round(o.x*10),Math.round(o.z*10)]).concat(S.tas.filter(q=>!q.e.dead).map(q=>[q.it,Math.round(q.e.x*10),Math.round(q.e.z*10)])).slice(0,3);
  S.ms=performance.now()-t;}
 function kirp(){const d=rec().d,L=Object.keys(d);if(L.length<=TAV)return;L.sort((a,b)=>d[a].g-d[b].g);for(const k of L.slice(0,L.length-TAV))delete d[k];}
 /* plan değişmişse (yeni sürüm, başka diyar dalı) eski izler başka yere düşer: kayıt atılır */
 const oz=z=>{let h=z.W;for(const o of z.rooms)h=((h*31+o.x)*31+o.y*7+o.w*3+o.h)|0;return h;};
 const yeni=z=>({s:z.seed,h:S.oz,g:C.rec().g,n:0,m:null,k:[],c:[],o:[],r:{},e:[],u:[]});
 function kat(){const z=Z;S.z=S.v=null;S.tas=[];if(!on()||!C.gercek(z)||z.boss||z.hand557)return;const r=rec(),f=z.floor;if(r.s[f]!==z.seed)return;let v=r.d[f];const g=C.rec().g;
  S.oz=oz(z);if(!v||v.s!==z.seed||v.h!==S.oz||!Array.isArray(v.k))v=r.d[f]=yeni(z);const once=v.n,ara=g-v.g;v.n++;S.v=v;S.z=z;S.kr={};S.t=15;S.son='';
  if(once){ac(z,v.m);try{KIRACI1105.kur(z,v,ara);}catch(e){S.err=String(e&&e.stack||e);console.warn('1105',e);}}
  v.g=g;v.e=[];S.B=z.brk.slice();kirp();}
 if(AK){
  ON.add('katTohum',tohum,0,'kalici1105');ON.add('floor',kat,-400,'kalici1105');
  ON.add('bolgeOnce',(z,o)=>{if(S.z&&o===S.z)try{yaz();}catch(e){S.err=String(e);console.warn('1105 yaz',e);}},0,'kalici1105');
  ON.add('bolge',(z,o)=>{if(S.v&&z===S.z&&o!==z)S.v.e=[];},0,'kalici1105');
  ON.add('kill',e=>{if(!S.v||Z!==S.z||!e||e.summon||e.ally||e.owner||e.dummy)return;const i=oda(Z,e.x,e.z);if(i>=0)S.kr[i]=(S.kr[i]||0)+1;const O=S.v.o;O.push([Math.round(e.x*10),Math.round(e.z*10),C.rec().g,e.guard||e.champ||e.alfa1078?1:0]);if(O.length>64)O.shift();
   if(e.tas1105){const q=S.tas.findIndex(o=>o.e===e);if(q>=0){KIRACI1105.birak(S.tas[q].it,e.x,e.z);msg(T('<b style="color:#e8c890">Eşyan geri geldi</b>','<b style="color:#e8c890">You have it back</b>'));S.tas.splice(q,1);}}},0,'kalici1105');
  ON.add('hurtSon',s=>{if(s&&s.name)S.son=s.name;},0,'kalici1105');
  ON.add('die',()=>{if(!S.v||Z!==S.z)return;S.v.u.push([Math.round(P.x*10),Math.round(P.z*10),C.rec().g,String(S.son||'').replace(/<[^>]*>/g,'').slice(0,40)]);if(S.v.u.length>3)S.v.u.shift();},0,'kalici1105');
  XTICK.push(dt=>{if(!S.v||Z!==S.z||(S.t-=dt)>0)return;S.t=15;try{yaz();}catch(e){S.err=String(e);}});
 }
 /* galeriyi göçert: kat yeniden kazılır */
 const bedel=()=>Math.max(1,Math.round(C.olcu()*.35));
 function gocert(f){const r=rec();if(!r.s[f]||Z!==TOWN||P.gold<bedel())return false;P.gold-=bedel();delete r.s[f];delete r.d[f];C.yaz(`${f}. kata barut indi. Galeri göçtü, yeniden kazılıyor.`,`Powder went down to floor ${f}. The gallery fell and is being dug anew.`,'kuyu');save();return true;}
 return{S,AK,on,rec,tohum,paket,coz,ac,oda,yaz,kat,gocert,bedel,T,kl};
})();
