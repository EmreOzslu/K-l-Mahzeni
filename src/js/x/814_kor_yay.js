/* 814 · Kor Yay: silahın geçtiği yer külde kalır. Her savuruş yerde gerçek boyunda bir yay açar: kül kenara süpürülür, taş kararır.
 Öfke zinciri ısındıkça yay da ısınır; ilk vuruş yalnız iz bırakır, dördüncüden sonra kenarı kızarır, zincir bitişi yere beyaz kor bir hilal çeker.
 Seri büyüdükçe ayak izlerin de közlenir: dövüş bittiğinde yerde kavganın haritası kalır, sonra soğur ve külle dolar.
 835'in tek dokusuna yazar: ek çizim yok, ışık yok, oynanış değişmez. Kapatma: ?c814=0 */
const YAY814=(()=>{
 const off=/[?&]c814=0\b/.test(location.search),S={n:0,x:0,z:0,y:1,isi:0};
 const on=()=>!off&&!LOW&&typeof IZ835!=='undefined'&&KG800.on()&&KG800.mahzen(Z);
 const zincir=()=>typeof ZINCIR436!=='undefined'&&ZINCIR436.S?ZINCIR436.S.n|0:0;
 const isi=big=>Math.min(1,Math.max(0,(zincir()-2)*.13)+Math.min(.35,(P.streak||0)*.025)+(big?.30:0));
 /* yay: yarıçap r, açı a; ucu incelir, ortası derin */
 function yay(x,z,yon,r,a,h,k){const n=Math.max(5,Math.min(13,Math.round(r*a*1.9))),t9=(S.n++%2?1:-1);
  for(let i=0;i<n;i++){const t=i/(n-1)*2-1,q=yon+t*a*.5,g=1-t*t,R=r*(.86+.05*t*t9),X=x+Math.sin(q)*R,Y=z+Math.cos(q)*R;IZ835.damga(X,Y,(.13+.17*g)*k,.55+.45*g,h*(.55+.45*g),.18+h*.5,q,1);
   if(h>.12&&Math.random()<(MOBILE?.35:.7)*h+.1)PA.emit(X,.08,Y,Math.sin(q)*(1+Math.random()*2),.7+Math.random()*1.8,Math.cos(q)*(1+Math.random()*2),.45+Math.random()*.5,.045+.03*h,[1,.45+.3*h,.12+.2*h],3,1.2,0);
   else if(Math.random()<.35)PN.emit(X,.06,Y,Math.sin(q)*(1.4+Math.random()),.3+Math.random()*.6,Math.cos(q)*(1.4+Math.random()),.5+Math.random()*.4,.12+Math.random()*.12,[.33,.31,.28],.6,2,1.4,.34);}}
 /* 678'in renk sıkıştırması 835'in ezik, is ve korunu yutuyordu: aynı izler son renk aşamasında bir kez daha okunur. Yalnız 835'in kurduğu zemin malzemelerine */
 if(!off&&!KG800.off){KG800.ekle('son','/*Y814*/');const H=new WeakSet();let sz=null;
  KG800.kare('814',()=>{if(sz===Z||typeof IZ835==='undefined'||IZ835.S.z!==Z)return;sz=Z;for(const m of actMats(Z.act).floor){if(!m||H.has(m))continue;H.add(m);const o=m.onBeforeCompile,k=m.customProgramCacheKey;
    m.onBeforeCompile=function(h,r){o.call(this,h,r);if(h.fragmentShader.includes('vec4 k835='))h.fragmentShader=h.fragmentShader.replace('/*Y814*/',`{float i8=k835.g,y8=smoothstep(.20,.70,c835+i8*.38);c6*=1.-.24*k835.r;c6*=1.-.50*k835.b*(1.-i8);
 c6+=vec3(1.,.25,.035)*(i8*(.16+1.35*y8*i8))+vec3(1.,.64,.26)*pow(i8,4.)*y8*.8;}`);};
    m.customProgramCacheKey=function(){return(k?k.call(this):'')+'|y814';};m.needsUpdate=true;}});}
 if(!off){
  {const _a=ARCH.arc;ARCH.arc=function(s){const r=_a.apply(this,arguments);try{if(on()&&s&&s.p){const p=s.p,big=s.combo===2,R=p.r*Math.sqrt(s.area||1)*(big?1.2:1),h=isi(big);for(let i=0;i<Math.min(2,p.hits||1);i++)after(firstSkillImpact07(s)+i*.13,()=>{if(on()&&!P.dead){const[a,b]=fwd();yay(P.x,P.z,Math.atan2(a,b),R,Math.min(3.6,p.arc||1.6),h,big?1.45:1);}});}}catch(e){if(!S.err){S.err=1;console.warn('814',e);}}return r;};}
  /* zincir bitişi: tam hilal */
  if(typeof ZINCIR436!=='undefined'){let o=0;XTICK.push(()=>{const n=zincir();if(o>=ZINCIR436.NEED-1&&n===0&&on()){const a=P.face||0;yay(P.x,P.z,a,3.1,4.4,1,2);yay(P.x,P.z,a,2.2,3,.8,1.3);}o=n;});}
  /* közlenen adım */
  XTICK.push(()=>{if(!P||P.dead||!on())return;const s=P.streak||0,h=Math.min(.75,(s-5)*.05+(zincir()-4)*.08);if(h<=.05)return;if(Math.hypot(P.x-S.x,P.z-S.z)<.42)return;const a=Math.atan2(P.x-S.x,P.z-S.z);S.x=P.x;S.z=P.z;S.y*=-1;IZ835.damga(P.x+Math.cos(a)*.13*S.y,P.z-Math.sin(a)*.13*S.y,.24,.9,h,h*.6,a,.62);});
 }
 return {S,yay,isi};
})();
