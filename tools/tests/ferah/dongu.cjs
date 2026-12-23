// 1000 · Hata avı: otomatik oyuncu, oyunun GERÇEK kare döngüsünde (loop + XTICK) oynar; 739'un kendi sarımı XTICK modüllerini çalıştırmaz.
//   node tools/tests/ferah/dongu.cjs sinif kat[,kat] [sn=90] [index.html klasörü]   Her kat bir JSON satırı; hata varsa çıkış 1.
const path=require('path'),fs=require('fs');const [,,SN='sovalye',K='3',SU='90',KOK]=process.argv;const kok=KOK||path.resolve(__dirname,'../../..');
(async()=>{const S=await require(path.join(kok,'tools/tests/sahne766.cjs')).bas(kok);let bad=0;
 const H=/HAZIR = \"\"\"([\s\S]*?)\"\"\"/.exec(fs.readFileSync(path.join(kok,'tools/oto.py'),'utf8'))[1];
 const say={};const err=()=>{const o=S.err.splice(0).map(x=>x.split('\n').slice(0,3).join(' ').slice(0,330)),u=[];for(const x of o){const k=x.slice(0,110);say[k]=(say[k]||0)+1;if(say[k]===1)u.push(x);}return u;};
 const ilk=err();if(ilk.length)console.log(JSON.stringify({acilis:ilk}));
 for(const f of K.split(',').map(Number)){S.ev(`SHIP176.pass=1;setSlot(0);startGame(newPlayer('${SN}','Bot',0),true);1`);await S.kos(1500);S.clean();
  const v=[Math.max(1,Math.round(f*.9)),'ab'[f%2],f];let i=0;S.ev(H.replace(/%%/g,'\u0001').replace(/%[ds]/g,()=>v[i++]).replace(/\u0001/g,'%'));S.ev(`P.floor=Math.max(P.floor||1,${f});P.maxFloor=Math.max(P.maxFloor||1,${f});BOT739.gir(${f});1`);
  for(let k=0;k<60&&!S.ev(`Z.floor===${f}&&MODE==='play'`);k++)await S.kos(300);S.ev(`BOT739.begin(${f},{temiz:true});1`);
  S.ev(`globalThis.__don={x:0,z:0,t:0,mx:0,nan:[],mod:{},yer:[]};globalThis.__bk=dt=>{const B=BOT739.S,D=__don;B.t+=dt;B.roll-=dt;B.flask-=dt;B.think=(B.think||0)-dt;try{BOT739.step(1e-7)}catch(e){D.nan.push('step '+e.message)}
   const M=MODE+(PANEL?':'+PANEL:'')+(BOON_OPEN?':lutuf':'');D.mod[M]=(D.mod[M]||0)+dt;
   for(const [k,q] of [['x',P.x],['hp',P.hp],['mp',P.mp],['gold',P.gold],['xp',P.xp],['maxHp',ST.maxHp]])if(!isFinite(q)&&!D.nan.includes(k))D.nan.push(k);
   for(const e of Z.enemies)if(!isFinite(e.x+e.z+e.hp)&&!D.nan.includes('e:'+e.t))D.nan.push('e:'+e.t);
   if(P.x!==P.x)return;if(blocked(P.x,P.z,.12)&&!P.leap&&!P.dashS&&!(P.roll>0)){D.duv=(D.duv||0)+dt;if(D.duv>1.5&&!D.duvY)D.duvY=[+P.x.toFixed(1),+P.z.toFixed(1)];}else D.duv=0;
   if(Math.hypot(P.x-D.x,P.z-D.z)>1||!INP.pad){D.x=P.x;D.z=P.z;D.t=0}else{D.t+=dt;if(D.t>D.mx){D.mx=D.t;D.yer=[+P.x.toFixed(1),+P.z.toFixed(1),BOT739.S.goal&&(BOT739.S.goal.key||BOT739.S.goal.kind||BOT739.S.goal.name||BOT739.S.goal.t)]}}};1`);
  const t0=Date.now();let son='';for(let t=0;t<+SU*1000&&Date.now()-t0<+SU*1000;t+=33){S.ev('__bk(.033);1');S.adim(33);if(t%990<33){await new Promise(r=>setImmediate(r));son=S.ev(`P.dead?'öldü':BOT739.S.out?'geçti':Z.floor!==${f}?'kat '+Z.floor:''`);if(son)break;if(t%4950<33)S.ev(`{const m=document.body.children.filter(x=>/\\bmodal\\b/.test(x.className)).length;if(m>1)__don.cok=Math.max(__don.cok||0,m);}1`),S.clean();}}
  const E=err(),r=JSON.parse(S.ev('JSON.stringify([__don,BOT739.end()])'));const D=r[0],B=r[1];if(E.length||D.nan.length||D.duvY)bad=1;
  console.log(JSON.stringify({f,s:SN,son,sn:B.sn,olen:B.olen+'/'+B.dusman,taken:B.alinan,ttk:B.ttk,ttkS:B.ttkSeckin,kay:B.kaynak,mod:D.mod,nan:D.nan,duv:D.duvY,takil:D.mx>6?[+D.mx.toFixed(0),...D.yer]:0,cok:D.cok,hata:E,bot:B.hata,w:S.warn.splice(0).filter(x=>!/Failed to parse URL|ag yok/.test(x)).map(x=>x.slice(0,160)).filter((x,i,a)=>a.indexOf(x)===i).slice(0,4)}));}
 process.exit(bad);})().catch(e=>{console.log('KOŞU '+(e.stack||e));process.exit(2);});
