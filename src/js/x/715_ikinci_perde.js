/* 715 · V9-B06 · Bölge patronlarında ikinci perde: can yarıya inince meydan değişir.
     Vorh      taht salonunun kenarı çöker, sağlam yer daralır        Boğuk Rahibe  su basar, beş taş ada kalır, adalar sırayla batar
     Kök Ana   altı dilimden üçü köklenir, dilimler yer değiştirir     Demirci       haç biçimli lav yolları açılır ve döner, orta örs sağlamdır
     Piskopos  ışık söner, yalnız yürüyen bir ışık halkasında güvendesin
   Kural tek yerde durur: aynı matematik hem çizer (tek düzlem, tek çizim çağrısı) hem vurur. Yeni durum en az 2 sn önce yanıp söner. Işık yok. Kapatma: ?c715=0 */
const PRD715=(()=>{
 const T=(a,b)=>T16(a,b),AK=acik710(715);
 const M={king:0,nun:1,kok:2,smith:3,bishop:4},
  TX=[[T('SALON ÇÖKÜYOR','THE HALL COLLAPSES'),T('Kenardan çekil, ortada kal.','Leave the edge, keep to the middle.'),0xff9a50,'phys'],
   [T('SU YÜKSELİYOR','THE WATER RISES'),T('Taş adalara çık. Yanıp sönen ada batacak.','Get on the stone islands. The blinking one will sink.'),0x60d0e0,'cold'],
   [T('KÖKLER UYANIYOR','THE ROOTS AWAKEN'),T('Boş dilime geç. Yanıp sönen dilim köklenecek.','Move to a clear slice. The blinking one will take root.'),0x90e060,'phys'],
   [T('ÖRS KIRILDI','THE ANVIL BREAKS'),T('Lav yolundan çık. Orta her zaman sağlam.','Leave the lava lanes. The centre always holds.'),0xff7a20,'fire'],
   [T('MUMLAR SÖNDÜ','THE CANDLES DIE'),T('Işık halkasıyla birlikte yürü.','Walk with the ring of light.'),0xd0b0ff,'light']];
 const CYC=[0,8,8.5,8,0],WARN=2.2,frac=x=>x-Math.floor(x);
 /* bölge kuralı: u,v = merkeze göre konum / yarıçap. s = kaçıncı tur. true = tehlikeli */
 function rule(m,u,v,s,q){const r=Math.hypot(u,v);if(r>1.02)return false;
  if(m===0)return r>(s>0?.5:.64);
  if(m===1){for(let i=0;i<5;i++){if(i===((s*2)%5)&&s>=0)continue;const a=i*1.2566+.3;if(Math.hypot(u-Math.sin(a)*.56,v-Math.cos(a)*.56)<.25)return false;}return r>.2;}
  if(m===2){if(r<.2)return false;return (Math.floor(frac(Math.atan2(u,v)/6.28318+.5)*6)+s)%2===0;}
  if(m===3){if(r<.24)return false;const a=s*.7854,c=Math.cos(a),n=Math.sin(a);return Math.min(Math.abs(u*c-v*n),Math.abs(u*n+v*c))<.14;}
  return Math.hypot(u-q[0],v-q[1])>.44;}
 const VS='varying vec2 p;void main(){p=vec2(position.x,-position.y);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 FS=`precision highp float;varying vec2 p;uniform int m;uniform float s,w,t,g;uniform vec2 q;uniform vec3 c,k;
 float isl(float ss){float d=9.;for(int i=0;i<5;i++){if(ss>=0.&&abs(float(i)-mod(ss*2.,5.))<.1)continue;float a=float(i)*1.2566+.3;d=min(d,length(p-vec2(sin(a),cos(a))*.56)-.25);}return min(d,length(p)-.2);}
 float D(float ss){float r=length(p);
  if(m==0)return r-(ss>.5?.5:.64);
  if(m==1)return isl(ss);
  if(m==2){float f=fract(atan(p.x,p.y)/6.28318+.5)*6.;float o=mod(floor(f)+ss,2.);float e=min(fract(f),1.-fract(f))*r*1.047;return min(r-.2,o<.5?e:-e);}
  if(m==3){float a=ss*.7854,co=cos(a),n=sin(a);return min(r-.24,.14-min(abs(p.x*co-p.y*n),abs(p.x*n+p.y*co)));}
  return length(p-q)-.44;}
 float h(vec2 x){return fract(sin(dot(x,vec2(12.99,78.23)))*43758.5);}
 float n(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
 void main(){float r=length(p);if(r>1.)discard;float a=0.;vec3 o=k;float d=D(s);float nz=n(p*9.+vec2(t*.12,-t*.08))*.6+n(p*23.-t*.1)*.4;
  if(g>0.){float in_=smoothstep(0.,.012,d+(nz-.5)*.02);a=in_*(m==4?.86:.93)*g;o=mix(k,c*.42,pow(nz,m==3?1.4:3.)*(m==4?.12:m==0?.18:.9));
   float edge=smoothstep(.03,.0,abs(d));o=mix(o,c,edge*.8);a=max(a,edge*.9*g);}
  if(w>0.){float dn=D(s+1.);float bl=.5+.5*sin(t*9.);float up=step(0.,dn)*(g>0.?step(d,0.):1.);float st=step(.5,fract((p.x+p.y)*9.));vec3 wc=mix(c,vec3(1.,.9,.7),.4);
   a=max(a,up*(.16+.34*bl*st)*w);if(up>.5)o=mix(o,wc,.8);float e2=smoothstep(.022,0.,abs(dn));a=max(a,e2*w*.95);o=mix(o,wc,e2);}
  gl_FragColor=vec4(o,a*smoothstep(1.,.985,r));}`;
 let S=null,geo=null;
 function start(z,e){const m=M[e.t];if(m===undefined)return;const A=z.arena,R0=A.r+(m===0?1.2:.9);geo=geo||new THREE.CircleGeometry(1,72);
  const col=new THREE.Color(TX[m][2]),dark=new THREE.Color([0x050302,0x04161c,0x0c1405,0x2a0802,0x040208][m]);
  const mat=new THREE.ShaderMaterial({vertexShader:VS,fragmentShader:FS,transparent:true,depthWrite:false,uniforms:{m:{value:m},s:{value:m===1?-1:0},w:{value:1},t:{value:0},g:{value:0},q:{value:new THREE.Vector2()},c:{value:col},k:{value:dark}}});
  const g=new THREE.Mesh(geo,mat);g.rotation.x=-Math.PI/2;g.position.set(A.x,.045,A.z);g.scale.set(R0,R0,1);g.renderOrder=2;g.userData.dyn=1;z.group.add(g);
  S=z.prd715={z,e,m,R:R0,t:0,n:-1,on:0,warn:WARN+.6,cd:0,g,mat,q:[0,0],hit:0};mat.uniforms.s.value=-1;
  bigMsg(TX[m][0],'#'+col.getHexString());msg(`<b style="color:#${col.getHexString()}">${TX[m][1]}</b>`);sfx('gib');after(.4,()=>sfx('growl'));shake(.8);rumble(.6,.6,400);
  if(!LOW)for(let i=0;i<10;i++){const a=i*.628;smoke(A.x+Math.sin(a)*A.r*.85,.3,A.z+Math.cos(a)*A.r*.85,2,[.2,.17,.14],.9,1.4);}}
 function stop(){if(!S)return;if(S.g.parent)S.g.parent.remove(S.g);S.mat.dispose();S.z.prd715=null;S=null;}
 function bad(x,z){if(!S||!S.on||S.z!==Z)return false;const A=Z.arena;return rule(S.m,(x-A.x)/S.R,(z-A.z)/S.R,S.n,S.q);}
 /* bir sonraki turda tehlikeli mi (yalnız uyarı sürerken) */
 function soon(x,z){if(!S||S.warn<=0||S.z!==Z)return false;const A=Z.arena;return rule(S.m,(x-A.x)/S.R,(z-A.z)/S.R,S.n+1,S.q);}
 function nearSafe(x,z,next){const f=next?soon:bad;for(let r=0;r<S.R;r+=.7)for(let i=0;i<16;i++){const a=i*.3927,X=x+Math.sin(a)*r,Y=z+Math.cos(a)*r;if(!f(X,Y)&&!bad(X,Y)&&!blocked(X,Y,.35)&&dist(X,Y,Z.arena.x,Z.arena.z)<S.R)return[X,Y];}return[Z.arena.x,Z.arena.z];}
 function punish(){const m=S.m;if(P.ifr>0||P.roll>0)return;const el=TX[m][3],base=S.e.dmg;
  if(m===0){const p=nearSafe(P.x,P.z);enemyHitPlayer(null,base*1.5,'phys','aoe');P.x=p[0];P.z=p[1];smoke(P.x,.2,P.z,LOW?3:6);sfx('slam');shake(.4);S.hit=1.4;return;}
  enemyHitPlayer(null,base*(m===3?.55:.4),el,'aoe');if(m===1)P.ail.chill=Math.max(P.ail.chill||0,.7);S.hit=.5;}
 XTICK.push(dt=>{if(!AK||!Z)return;const z=Z;
  if(!S){if(!z.boss||z.lordArena||!z.bossE||z.bossE.dead||z.prd715son||!z.arena)return;if(z.bossE.hp<z.bossE.max*.5&&M[z.bossE.t]!==undefined&&!(z.bossE.phT>0.4)){z.prd715son=1;start(z,z.bossE);}return;}
  if(S.z!==z||S.e.dead||P.dead){stop();return;}if(!(dt>0))return;
  S.t+=dt;const U=S.mat.uniforms;U.t.value=S.t;
  if(S.m===4){const w=S.t*.17;S.q[0]=Math.sin(w*2.1)*.46;S.q[1]=Math.sin(w*3.3+.6)*.46-.0;U.q.value.set(S.q[0],S.q[1]);}
  if(S.warn>0){S.warn-=dt;U.w.value=1;if(S.warn<=0){S.n++;S.on=1;S.cd=S.m===0?1e9:CYC[S.m]||1e9;U.s.value=S.n;U.g.value=1;U.w.value=0;sfx(S.m===1?'smart':'slam');shake(.35);S.hit=.35;}}
  else{if(S.m===0&&S.n===0&&S.e.hp<S.e.max*.22)S.cd=0;S.cd-=dt;if(S.cd<=0){S.warn=WARN;sfx('phase');}}
  if((S.hit-=dt)<=0&&bad(P.x,P.z))punish();
 });
 return{M,rule,bad,soon,nearSafe,start,stop,get S(){return S;}};
})();
