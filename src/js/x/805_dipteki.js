/* 805 · Dipteki: kuyunun nefesinin bir sahibi var. Fenerler kısıldığında odaların altından taçlı, çok kollu, dev bir gövde geçer; durur, gözlerini açar ve sana bakar.
 Dokunmaz, dövüşülmez, adı söylenmez: "dağın altındaki şey". 801'in boşluk gölgelendiricisinde çizilir, yalnız geçerken hesaplanır. Kapatma: ?c805=0 */
const DIP805=(()=>{
 const off=/[?&]c805=0\b/.test(location.search)||KUYU801===undefined||KG800.off,U=KUYU801.U,S={a:0,t:0,z:null,g:0};
 /* ekranda q yer noktasının hizası, h derinliğinde nereye düşer */
 const izd=(x,z,h)=>{const c=camera.position,k=(c.y-h)/Math.max(1,c.y-KG800.D[3]);return [c.x+(x-c.x)*k,c.z+(z-c.z)*k];};
 /* kahramanın çevresinde en geniş boşluk: varlık orada durur */
 function yer(){
  const z=Z,bos=(x,y)=>{x|=0;y|=0;if(x<0||y<0||x>=z.W||y>=z.H)return 1;const c=z.grid[y*z.W+x];if(c===2)return 1;if(c!==1)return 0;for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){const X=x+i,Y=y+j;if(X>=0&&Y>=0&&X<z.W&&Y<z.H&&z.grid[Y*z.W+X]===0)return 0;}return 1;};
  let en=null,ep=-1;const V=new THREE.Vector3(),uy=(x,y)=>{V.set(x,KG800.D[3],y).project(camera);return V.y<.7&&V.y>-.6&&(MOBILE?V.x>-.74&&V.x<.5&&!(V.y<-.05&&V.x<-.56)&&!(V.y>.35&&V.x<-.4):Math.abs(V.x)<.72);};for(let a=0;a<24;a++)for(const R of[.5,.68,.86]){const an=a/24*Math.PI*2,x=P.x+Math.cos(an)*13.5*R,y=P.z+Math.sin(an)*(Math.sin(an)<0?8.6:6.2)*R;if(!uy(x,y))continue;let s=0;for(let j=-3;j<=3;j++)for(let i=-4;i<=4;i++)s+=bos(x+i,y+j)*(1.2-Math.hypot(i,j)*.16);s*=1.08-R*.12;if(Math.sin(an)<-.2)s*=1.12;if(s>ep){ep=s;en=[x,y];}}
  return ep>13?en:null;}
 function cagir(n){
  if(off||!KUYU801.on()||(Z.floor|0)>1&&n%2===0)return false;const q=yer();if(!q){NEFES804.S.kis=1;return false;}
  S.a=1;S.t=0;S.z=Z;S.q=q;S.ro=0;
  /* yön: boşluğun içinden kahramana doğru; geliş yanından kavisle */
  const dx=P.x-q[0],dz=P.z-q[1],m=Math.hypot(dx,dz)||1;S.y=Math.atan2(dz/m,dx/m);S.k=Math.random()<.5?-1:1;return true;}
 const yum=x=>x<0?0:x>1?1:x*x*(3-2*x);
 KG800.kare('805',dt=>{
  if(!S.a){U.gz.value.x=0;return;}if(S.z!==Z){S.a=0;U.gz.value.x=0;return;}
  const t=S.t+=dt,gel=yum(t/3.7),git=yum((t-6.6)/4.6),sc=.60*(1+.012*Math.sin(t*2.1)),h=KG800.D[3]-7.2-(1-gel)*13-git*26;
  /* baş boşlukta, gövde arkasında: yol bir yay */
  const y=S.y+S.k*(1-gel)*1.25-S.k*git*1.5,ge=(1-gel)*34,il=git*30,fx=Math.cos(y),fz=Math.sin(y),o=izd(S.q[0],S.q[1],h),bas=20*sc;
  U.dv.value.set(o[0]-fx*(bas+ge)+Math.cos(S.y+S.k*1.2)*il,o[1]-fz*(bas+ge)+Math.sin(S.y+S.k*1.2)*il,fx,fz);
  S.ph=(S.ph||0)+dt*(t<3.7?2.4*(1-gel*.85):t<6.6?.22:1.9);
  const gz=yum((t-3.75)/.55)*(1-yum((t-6.5)/.4)),kir=t>5&&t<5.16?0:1;
  U.dk.value.set(S.ph,gz*kir,sc,h);U.gz.value.x=yum(t/1.2)*(1-yum((t-9)/2));
  if(!S.ro&&t>3.9){S.ro=1;NEFES804.bogaz(2.6,31,.42);shake(.22);if(navigator.vibrate&&MOBILE&&SET.vib!==false)try{navigator.vibrate([60,80,140]);}catch(e){}
   if(!P.dip805){P.dip805=1;after(1.1,()=>{if(Z===S.z)msg(T16('Aşağıda bir şey başını kaldırdı ve sana baktı.','Something down there raised its head and looked at you.'));});}}
  if(t>11.2){S.a=0;U.gz.value.x=0;}
 });
 if(!off)PERSIST.push('dip805');
 return {S,cagir,yer};
})();
