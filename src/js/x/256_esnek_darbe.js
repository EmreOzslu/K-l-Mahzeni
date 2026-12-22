/* 256 · Sadece animasyon: kesintisiz tempo ve eklemlere yayılan ağırlık.
   Diğer oyunlardan iskelet/poz/varlık alınmaz. Temas anı bire bir korunur. */
const FLUID269=(()=>{
 function hermite(a,b,da,db,h,t){
  const w=t*t,k=w*t;
  return (2*k-3*w+1)*a+(k-2*w+t)*h*da+(-2*k+3*w)*b+(k-w)*h*db;
 }
 function tangent(a,b,h0,h1){
  if(a*b<=0)return 0;
  const A=2*h1+h0,B=h1+2*h0;
  return (A+B)/(A/a+B/b);
 }
 // Split at the existing strike accent; both sides use the same derivative.
 function remap(t,c,a){
  t=unit180(t);c=clamp(c,.04,.95);a=clamp(a,.04,.95);
  const h=1-c,u=a/c,v=(1-a)/h,d=Math.min(2.25*Math.min(u,v),1.32*tangent(u,v,c,h));
  return t<=c?hermite(0,a,.55*u,d,c,t/c):hermite(a,1,d,.67*v,h,(t-c)/h);
 }
 function lane(data){
  const d=data.map(([t,v],i)=>{
   if(!i||i===data.length-1)return 0;
   const [a,x]=data[i-1],[b,y]=data[i+1];
   return tangent((v-x)/(t-a),(y-v)/(b-t),t-a,b-t);
  });
  return t=>{
   if(t<=data[0][0])return data[0][1];
   let i=0;while(i<data.length-2&&t>data[i+1][0])i++;
   const [a,x]=data[i],[b,y]=data[i+1];
   return hermite(x,y,d[i],d[i+1],b-a,unit180((t-a)/(b-a)));
  };
 }
 // Different peaks at the pelvis, chest and recovery. Let the pelvis
 // initiate while the blade stays in its authored position at contact.
 const hip=lane([[-1,0],[-.69,-.44],[-.42,-.61],[-.25,-.18],[-.11,.48],[.03,.82],[.21,.94],[.46,.65],[.72,.25],[1,0]]);
 const shoulder=lane([[-1,0],[-.73,-.21],[-.46,-.55],[-.20,-.38],[-.04,.26],[.14,.69],[.34,.95],[.56,.67],[.80,.24],[1,0]]);
 const press=lane([[-1,0],[-.64,.20],[-.36,.43],[-.12,.47],[.08,.54],[.28,.70],[.54,.47],[.80,.12],[1,0]]);
 const step=lane([[-1,0],[-.61,-.27],[-.36,-.33],[-.12,.08],[.09,.43],[.32,.72],[.55,.51],[.81,.12],[1,0]]);
 const eyes=lane([[-1,0],[-.65,-.13],[-.43,-.25],[-.16,-.15],[.06,.04],[.32,.34],[.57,.44],[.80,.19],[1,0]]);
 function sample(t,c){return 2*remap(t,c,.5)-1;}
 const Q=new THREE.Quaternion(),E=new THREE.Euler(0,0,0,'YXZ');
 function spine(k,s){
  if(!s?.on||SET.nf12||KOR182.reduce.matches||!(s.flex>0))return;
  for(const {b,n} of k){
   const w=n==='spine_01'?.18:n==='spine_02'?.46:n==='spine_03'?.36:n==='neck_01'?-.21:0;
   if(w){E.set(s.fx*w,s.fy*w,s.fz*w);b.quaternion.multiply(Q.setFromEuler(E));}
  }
 }
 return {remap,sample,hip,shoulder,press,step,eyes,spine};
})();
