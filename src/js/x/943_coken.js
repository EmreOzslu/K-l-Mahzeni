/* 943 · Çöken Kat: uçurumun üstünde ince bir geçit. Ayağını bastığın andan az sonra arkandaki taşlar dökülmeye başlar; çıkışa koşarsın.
   Sandıklar yan kollarda: girip almak süre ister. Düşecek taş önce sarsılır ve kor gibi ağarır. Yetişilen oyuncu canından bir parça kaybeder, ileriye tutunur ve çöküş bir an durur.
   Hız sana göre ayarlanır: çok önde olanı sıkıştırır, arkada kalanı ezmez. Yere düşen ganimet taşla birlikte düşmez, son taşta toplanır.
   Geçit tohumla kurulur ve hep yukarı uzar. Taşlar katın kendi örnekli taşlarıdır; yeni çizim yalnız alt kaya. Kapatma: ?c943=0 */
{
 const {T}=ARA940,W=64,EN=4,UY=6.5;
 function kurC(z){
  /* yol: düğümler ve aralarında dirsekli geçitler */
  const nn=8,ds=[],H=nn*15+34;let x=32,y=H-12;ds.push([x,y]);let yon=chance(.5)?1:-1;for(let i=1;i<nn;i++){const d=RI(9,14);if(x+yon*d<11||x+yon*d>W-12)yon=-yon;x+=yon*d;y-=RI(12,15);ds.push([x,y]);if(chance(.7))yon=-yon;}
  const g=ARA940.izgara(z,W,H),G=z.grid,sat=(a,b,w,h)=>g.kutu(a,b,w,h,0),h2=EN>>1;
  /* boşluk şeridi */const bos=(a,b,w,h)=>{for(let i=a-2;i<a+w+2;i++)for(let j=b-2;j<b+h+2;j++)if(i>0&&j>0&&i<W-1&&j<H-1&&G[j*W+i]===1)G[j*W+i]=2;};
  const par=[],kol=[];
  for(let i=1;i<nn;i++){const[a,b]=ds[i-1],[c,d]=ds[i],orta=i%2?d:Math.round((b+d)/2);
   par.push([a-h2,orta-h2,EN,b-orta+EN]);par.push([Math.min(a,c)-h2,orta-h2,Math.abs(c-a)+EN,EN]);par.push([c-h2,d-h2,EN,orta-d+EN]);}
  /* yan kollar: 2., 3., 5. ve 6. düğümden, yolun tersi yana */
  for(const i of[1,2,4,5]){const[a,b]=ds[i],sg=a>W/2?-1:1,s=(ds[i+1][0]-a)*sg>0?-sg:sg;let L=RI(8,10);const u=s>0?Math.min(L,W-6-a):Math.min(L,a-6);if(u<6)continue;par.push([s>0?a:a-u,b-1,u+1,3]);kol.push([a+s*u,b,i]);}
  for(const p of par)sat(...p);for(const[a,b]of kol)sat(a-2,b-2,5,5);
  const rooms=[];ds.forEach(([a,b],i)=>{const r=i===0?4:i===nn-1?5:3;sat(a-r,b-r,r*2+1,r*2+1);rooms.push(ARA940.oda(a-r,b-r,r*2+1,r*2+1));});
  for(const p of par)bos(...p);for(const[a,b]of kol)bos(a-2,b-2,5,5);
  /* odaların çevresi dışında duvar yok: geçidin iki yanı boş */{const E=G.slice();for(let b=1;b<H-1;b++)for(let a=1;a<W-1;a++){const k=b*W+a;if(E[k]===1&&E[k-1]&&E[k+1]&&E[k-W]&&E[k+W]&&E[k-W-1]&&E[k-W+1]&&E[k+W-1]&&E[k+W+1])G[k]=2;}}
  z.rooms=rooms;z.exitRoom=rooms[nn-1];z.start={x:ds[0][0]+.5,z:ds[0][1]+1.5};z.dip767=1;
  /* mesafe: başlangıçtan genişleyen arama */
  const N=W*H,D=new Int16Array(N).fill(-1),Q=[ds[0][1]*W+ds[0][0]+2*W];D[Q[0]]=0;for(let i=0;i<Q.length;i++)for(const d of[1,-1,W,-W]){const k=Q[i]+d;if(D[k]<0&&G[k]===0){D[k]=D[Q[i]]+1;Q.push(k);}}
  const son=rooms[nn-1],sonI=(a,b)=>a>=son.x-1&&a<=son.x+son.w&&b>=son.y-1&&b<=son.y+son.h;
  /* ana yolun orta çizgisi: tutunma noktaları */
  const A=(ds[nn-1][1])*W+ds[nn-1][0],yol=[];for(let k=A;D[k]>0;){yol.push(k);let e=k;for(const d of[1,-1,W,-W])if(D[k+d]>=0&&D[k+d]<D[e])e=k+d;if(e===k)break;k=e;}yol.reverse();
  /* çöküş sırası: zemin kendi mesafesinde, duvar komşularının en geçinde */
  const L=[];for(let b=1;b<H-1;b++)for(let a=1;a<W-1;a++){const k=b*W+a;if(sonI(a,b))continue;if(D[k]>=0)L.push([D[k]+hash2(a,b,943)*2.2,k]);else if(G[k]===1){let m=-1;for(let i=-1;i<2;i++)for(let j=-1;j<2;j++)m=Math.max(m,D[(b+j)*W+a+i]);if(m>=0)L.push([m+1.5+hash2(a,b,944),k]);}}
  L.sort((a,b)=>a[0]-b[0]);
  buildTiles(z);
  /* geçidin altındaki kaya */
  const alt=[];for(let b=1;b<H-1;b++)for(let a=1;a<W-1;a++){const k=b*W+a;if(G[k]===0&&(G[k+1]===2||G[k-1]===2||G[k+W]===2||G[k-W]===2))alt.push([a,b]);}
  if(!LOW&&typeof UCR832!=='undefined'){const im=new THREE.InstancedMesh(UCR832.etek(),UCR832.kaya(),alt.length),m=new THREE.Matrix4(),q=new THREE.Quaternion(),p=new THREE.Vector3(),s=new THREE.Vector3(),c=new THREE.Color(),Y=new THREE.Vector3(0,1,0);im.name='alt943';im.userData.keep12=1;im.userData.fine12=1;alt.forEach(([a,b],i)=>{p.set(a+.5,-.5,b+.5);q.setFromAxisAngle(Y,(hash2(a,b,3)*4|0)*Math.PI/2);s.set(1.1,1.6+hash2(a>>1,b>>1,5)*3.6,1.1);m.compose(p,q,s);im.setMatrixAt(i,m);const v=.5+hash2(a,b,7)*.2;c.setRGB(v,v*.97,v*.94);im.setColorAt(i,c);});z.group.add(im);}
  /* süs: kırık korkuluk taşları, düğümlerde kor çanakları, kollarda mum */
  const k=kit557(z),M=k.M,fl=ACTS[z.act940].flame;
  const canak=(a,b)=>{k.box(M.stoneD,a,.2,b,.5,.4,.5);k.cyl(M.iron,a,.5,b,.26,.2);k.sph(M.ember,a,.6,b,.17,.1,.17,fl);k.cone(M.flame,a,.62,b,.13,.42);z.lights.push({x:a,y:1.1,z:b,c:fl,i:1.7,r:7.5,fl:1});};
  ds.forEach(([a,b],i)=>{const r=i===0?3:i===nn-1?4:2;canak(a-r+.5,b-r+.5);if(i%2===0||i===nn-1)canak(a+r+.5,b+r+.5);if(i&&i<nn-1&&hash2(i,1,943)<.6)k.bones(a+R(-1,1)+.5,b+R(-1,1)+.5,3);});
  for(const p of par.filter((_,i)=>i%2===0)){for(let i=0;i<3;i++){const s=hash2(i,p[0],p[1])<.5?0:1;k.box(M.stoneD,p[0]+(s?p[2]-.2:.2),.22+hash2(i,p[1],4)*.12,p[1]+1+hash2(i,p[0],9)*Math.max(1,p[3]-2),.34,.5+hash2(i,2,p[1])*.5,.5,hash2(i,4,p[0])*.6);}}
  for(const[a,b]of kol){addChest(z,a+.5,b+.2,false);k.candles(a-1.2,b-1.2,3,1);k.candles(a+2.1,b+1.8,2,0);}
  k.B.flush(z);
  const ex=addExit(z,ds[nn-1][0]+.5,ds[nn-1][1]-1.6,'bossexit');ex.label=T('Alt kata in','Descend');ex.act=()=>ARA940.bitir(z);
  z.m943={D,L,yol,ds,nn,on:-8,i0:0,i1:0,dur:0,mesafe:0,son:D[A],bas:0,DU:[],SA:[],ER:[],harita:null,ses:0,tut:0,kol,kurt:[],F:new Uint8Array(W*H),orta:new Set(yol.flatMap(k=>[k,k+1,k-1,k+W,k-W])),on2:1.2};}
 /* her hücredeki örnekler ve tekil süsler */
 const _m=new THREE.Matrix4(),_p=new THREE.Vector3(),_q=new THREE.Quaternion(),_s=new THREE.Vector3(),_e=new THREE.Euler(),_t=new THREE.Quaternion();
 function haritala(z){const C=z.m943,H=new Map(),ek=(k,o)=>{let a=H.get(k);if(!a)H.set(k,a=[]);a.push(o);};const wi=z.W;
  for(const o of z.group.children){if(o.isInstancedMesh){if(/83[27]|692/.test(o.name)&&o.name!=='etek832')continue;for(let i=0;i<o.count;i++){o.getMatrixAt(i,_m);const e=_m.elements;if(e[13]<-6||e[13]>7)continue;ek(Math.floor(e[14])*wi+Math.floor(e[12]),{o,i,m:_m.clone()});}}
   else if((o.isGroup||o.isMesh)&&(o.position.x||o.position.z)&&!z.enemies.some(e=>e.rig&&e.rig.root===o)&&!z.allies.some(e=>e.rig&&e.rig.root===o)&&!z.ground.some(g=>g.g===o)&&!/83[29]|692/.test(o.name)&&o.position.y>-6)ek(Math.floor(o.position.z)*wi+Math.floor(o.position.x),{g:o,y:o.position.y});}
  C.harita=H;}
 function yaz(C,k,dy,ac,sx,isi){const L=C.harita.get(k);if(!L)return;for(const a of L){if(a.g){a.g.position.y=a.y+dy;if(dy<-13)a.g.visible=false;continue;}a.m.decompose(_p,_q,_s);_p.y+=dy;_p.x+=sx;if(ac){_e.set(ac*(.6+(k%7)*.12),0,ac*((k%5)-2)*.35);_t.setFromEuler(_e);_q.premultiply(_t);}if(dy<-13)_s.setScalar(.0001);_m.compose(_p,_q,_s);a.o.setMatrixAt(a.i,_m);a.o.instanceMatrix.needsUpdate=true;
   if(isi!=null&&a.o.instanceColor){if(!a.c){a.c=new THREE.Color();a.o.getColorAt(a.i,a.c);}_c.copy(a.c);_c.r+=isi*2.6;_c.g+=isi*.8;_c.b+=isi*.1;a.o.setColorAt(a.i,_c);a.o.instanceColor.needsUpdate=true;}}}
 const _c=new THREE.Color();
 function dus(z,k){const C=z.m943;if(C.F[k])return;C.F[k]=1;const x=k%z.W,y=(k/z.W)|0;if(z.grid[k]===0||z.grid[k]===1)z.grid[k]=2;C.DU.push({k,t:0});
  for(const l of z.lights)if(Math.floor(l.x)===x&&Math.floor(l.z)===y)l.i=0;
  const is=z.group.children.find(o=>o.name==='isik678');if(is)for(const o of is.children)if(Math.floor(o.position.x)===x&&Math.floor(o.position.z)===y)o.visible=false;
  for(let i=z.inter.length-1;i>=0;i--){const it=z.inter[i];if(it.used||it.kind!=='chest')continue;if(Math.floor(it.x)===x&&Math.floor(it.z)===y){it.used=true;it.hidden=true;}}
  /* yerdeki ganimet son taşa taşınır */
  for(const o of z.ground)if(!o.k943&&Math.abs(o.x-x-.5)<.8&&Math.abs(o.z-y-.5)<.8){o.k943=1;const d=C.ds[C.nn-1],n=C.kurt.length,a=n*2.4,r=1.2+(n%3)*.6;C.kurt.push(o);o.x=d[0]+.5+Math.cos(a)*r;o.z=d[1]+1.4+Math.sin(a)*r*.8;o.g.position.x=o.x;o.g.position.z=o.z;}
  if(C.DU.length%5===0){smoke(x+.5,-.4,y+.5,1,[.26,.23,.2],1,.9);}}
 function tikC(z,dt){const C=z.m943;if(!C.harita)haritala(z);const wi=z.W,pk=Math.floor(P.z)*wi+Math.floor(P.x);if(C.D[pk]>=0)C.mesafe=C.D[pk];
  C.t=(C.t||0)+dt;if(!C.bas){if(C.t>2.2||C.mesafe>7){C.bas=1;C.t=0;sfx('boom');sfx('break');shake(1);banner(T('Zemin çöküyor','The floor is falling'),T('Çıkışa koş','Run for the way out'));}else return;}
  const ara=C.mesafe-C.on;
  if(C.dur>0)C.dur-=dt;else if(C.i1<C.L.length){/* oyuncunun hızı ~5: baskı 9–24 hücre arasında kalsın */const sp=clamp(ST.move||4.2,3.6,7);let v=Math.min(sp*1.7,sp*.62+Math.max(0,ara-12)*.2);if(ara<7)v=sp*.55;C.on+=v*dt;}
  /* sarsılan taşlar */
  while(C.i0<C.L.length&&C.L[C.i0][0]<C.on+UY){if(!C.F[C.L[C.i0][1]])C.SA.push(C.L[C.i0]);else C.i1++;C.i0++;}
  for(let i=C.SA.length-1;i>=0;i--){const c=C.SA[i],u=1-(c[0]-C.on)/UY;if(u>=1){C.SA.splice(i,1);C.i1++;dus(z,c[1]);continue;}if(u>.12&&((C.kare=(C.kare||0)+1)+c[1])%2===0)yaz(C,c[1],Math.sin(C.t*38+c[1])*.045*u-.05*u*u,0,Math.sin(C.t*31+c[1]*1.7)*.025*u,u*u*1.15);}
  /* geçidin kenarları önünde de kopar: orta hat hep durur, düşecek taş bir saniye önce ağarır */
  if(C.i1<C.L.length&&!C.vardi&&(C.on2-=dt)<=0){C.on2=.42;for(let t=0;t<14;t++){const c=C.L[Math.min(C.L.length-1,C.i0+Math.floor(Math.random()*260))],k=c[1];if(C.F[k]||C.orta.has(k)||z.grid[k]!==0||c.e)continue;const d=C.D[k]-C.mesafe;if(d<-3||d>13)continue;if(z.grid[k+1]!==2&&z.grid[k-1]!==2&&z.grid[k+wi]!==2&&z.grid[k-wi]!==2)continue;c.e=1.15;C.ER.push(c);break;}}
  for(let i=C.ER.length-1;i>=0;i--){const c=C.ER[i];c.e-=dt;if(C.F[c[1]]){C.ER.splice(i,1);continue;}if(c.e<=0){C.ER.splice(i,1);dus(z,c[1]);sfx('break');continue;}const u=1-c.e/1.15;yaz(C,c[1],Math.sin(C.t*44+c[1])*.05*u-.07*u*u,0,Math.sin(C.t*37+c[1])*.03*u,.25+u*.9);}
  for(let i=C.DU.length-1;i>=0;i--){const d=C.DU[i];d.t+=dt;const y=-7*d.t*d.t-.4*d.t;yaz(C,d.k,y<-13?-14:y,d.t*1.6,0,null);if(y<-13)C.DU.splice(i,1);}
  if((C.ses-=dt)<=0&&C.dur<=0&&C.i1<C.L.length){C.ses=.55+Math.random()*.5;const y=clamp(1-(ara-4)/22,.12,1);cam.shake=Math.max(cam.shake,.12+.28*y);sfx(Math.random()<.4?'break':'step');}
  /* düşmanlar da düşer */
  for(const e of z.enemies){if(e.dead||e.uc836)continue;const c=cellAt(z,Math.floor(e.x),Math.floor(e.z));if(c===2){e.hp=0;if(typeof UCM836!=='undefined'&&UCM836.on()){e.at836={x:e.x,z:e.z+.4,h:.4,p:null,dx:0,dz:1};killEnemy(e,null,{dx:0,dz:1,over:.1,force:1,el:'phys'});}else{killEnemy(e);e.gone=1;}}}
  /* oyuncu */
  if(P.ifr943>0)P.ifr943-=dt;const hc=cellAt(z,Math.floor(P.x),Math.floor(P.z));
  if(hc===2&&!(P.leap||P.dashS||P.roll>0)&&C.D[pk]>=0)tutun(z);
  const kal=Math.max(0,C.son-C.mesafe);
  if(C.i1>=C.L.length||kal<6&&C.mesafe>=C.son-6){if(!C.vardi&&inR(z)){C.vardi=1;sfx('shrine');banner(T('Son taş tuttu','The last stone held'),C.kurt.length?T('Kurtardıkların burada','What you saved is here'):T('Arkanda yol kalmadı','No road left behind you'));ARA940.odul(z,C.ds[C.nn-1][0]+.5,C.ds[C.nn-1][1]+.5,2,1);}}
  if((C.hd=(C.hd||0)-dt)>0)return;C.hd=.12;if(!C.vardi)ARA940.hud(T('Çöken kat · çıkışa ','Collapsing floor · way out ')+Math.round(kal/2)*2,clamp((ara-2)/22,0,1));else ARA940.hud('');}
 const inR=z=>{const r=z.exitRoom;return P.x>r.x-.2&&P.x<r.x+r.w+.2&&P.z>r.y-.2&&P.z<r.y+r.h+.2;};
 function tutun(z){const C=z.m943;C.tut++;const h=C.on>C.mesafe-3?Math.max(C.on,C.mesafe)+11:C.mesafe+1;let k=C.yol[C.yol.length-1];for(const q of C.yol)if(C.D[q]>=h){k=q;break;}
  const v=ST.maxHp*.16;sfx('hurt');shake(.7);C.dur=2.4;P.lastKiller=T('Uçurum','The abyss');P.hp-=v;if(P.hp<=0){P.hp=0;playerDie();return;}
  flashFx(P.x,.4,P.z,0xffc080,1.4,.2);P.x=k%z.W+.5;P.z=((k/z.W)|0)+.5;P.roll=0;P.ifr=Math.max(P.ifr||0,1.5);C.mesafe=C.D[k];ringFx(P.x,P.z,0xffc080,.4,2.4,.5);
  ARA940.satir('Kenara tutundun. Çöküş bir nefes durdu.','You caught the edge. The fall holds its breath.','#ff9a6a');}
 function girC(z){const C=z.m943,ya=ARA940.turler(z,e=>/melee|flank|leaper/.test(e.ai)),uz=ARA940.turler(z,e=>e.ai==='ranged');
  for(let i=1;i<C.nn-1;i++){const[a,b]=C.ds[i],n=1+(i%2)+Math.min(2,Math.floor(z.floor/60));for(let j=0;j<n;j++)spawnEnemy(z,pick(ya),a+.5+R(-2,2),b+.5+R(-2,2),0,{hpMul:.55});}
  for(const[a,b]of C.kol)if(chance(.55))spawnEnemy(z,pick(uz),a+R(-1,1),b+1,0,{hpMul:.6});}
 ARA940.ekle('coken',{ad:['Çöken Kat','The Falling Floor'],alt:['Taşlar eski, altı boş','Old stones, nothing beneath'],kur:kurC,gir:girC,tik:tikC},943);
}
