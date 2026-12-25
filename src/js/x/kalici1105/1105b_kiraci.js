/* 1105b · Dönünce bulduğun: iz dekoru tek birleşik ağ (kemik, kırık, devrik sütun, boş sandık), boşalan salonların yeni kiracıları ve yuvaları.
   Kiracı katın kendi düşmanlarından seçilir, sayıyı değiştirmez, türü değiştirir. Yuva beş biçim: yığın, av yeri, in, sunak, kışla. Işık yok. */
const KIRACI1105=(()=>{
 const C=CK1078,T=C.T,K=KALICI1105,PI=Math.PI,S={ag:null,yuva:[]};
 let g0=null;const G=()=>g0||(g0={b:new THREE.BoxGeometry(1,1,1),s:new THREE.SphereGeometry(1,7,5),c:new THREE.CylinderGeometry(1,1,1,7),k:new THREE.ConeGeometry(1,1,6),d:new THREE.DodecahedronGeometry(1)});
 const AYIN=new Set(['cultist','caster','necro','choir','flagell','siren','shade','wraith','angel']),KISLA=new Set(['knight','inquis','forgeghost','smelter','archer','huntress','bomber']);
 const tur=t=>{t=String(t).replace(/^v_/,'');return AYIN.has(t)?3:KISLA.has(t)?4:EKO1078.takim(t);};
 const AD=[['Yuva','Nest'],['Av yeri','Killing ground'],['İn','Den'],['Sunak','Altar'],['Kışla','Barracks']];
 /* ---------- parçalar ---------- */
 const les=(A,x,z,q,a,bas,r)=>{const{b,s,c}=G(),k=Math.sin(a),l=Math.cos(a),p=(g,dx,y,dz,sx,sy,sz,col,rx,rz,ry)=>A.push([g,x+dx*l+dz*k,y,z-dx*k+dz*l,sx,sy,sz,col,rx||0,rz||0,a+(ry||0)]);
  if(q<3){p(c,0,.012,0,.62,.012,.5,0x2c0a08);p(s,0,.13,0,.3,.14,.46,0x2a2320);p(s,.05,.12,.52,.14,.13,.15,0x352b26);p(c,.3,.07,.1,.06,.5,.06,0x2a2320,1.5,.5);p(c,-.26,.07,-.3,.07,.56,.07,0x241e1c,1.5,-.4);}
  else if(q<12){p(s,.04,.1,.42,.11,.1,.13,0xc9bd9c);for(let i=0;i<3;i++)p(b,0,.08,.16-i*.13,.34-i*.04,.09,.035,0xb8ab8a,0,0,(r()-.5)*.4);p(c,.3,.035,.1,.03,.42,.03,0xc2b594,1.57,0,.6);p(c,-.22,.035,-.34,.034,.46,.034,0xae9f7e,1.57,0,-.5);}
  else{p(s,0,.01,0,.46,.08,.4,0x5b5650);p(c,.12,.07,.1,.026,.3,.026,0x9c917a,1.45,0,.8);}
  if(bas){p(c,-.5,.62,0,.035,1.25,.035,0x3a2a1c,0,.07);p(s,-.53,1.3,0,.14,.16,.15,q<3?0x6a4a3a:0xd2c6a4);}};
 const kirik=(A,x,z,t,i,r)=>{const{b,s,c,d}=G(),a=((i*37+(x*10|0))%63)/10;
  if(t===2){const X=Math.sin(a),Y=Math.cos(a);A.push([b,x,.12,z,1,.25,1,0x5a544b],[c,x,.42,z,.42,.4,.42,0x6a6358]);for(let k=0;k<3;k++)A.push([c,x+X*(1+k*.95),.4,z+Y*(1+k*.95),.4,.86,.4,k&1?0x625b50:0x6c655a,PI/2,0,a+(r()-.5)*.22]);A.push([b,x+X*3.6,.3,z+Y*3.6,.95,.3,.9,0x5a544b,.4,.3,a]);for(let k=0;k<5;k++)A.push([d,x+(r()-.5)*2.6,.1,z+(r()-.5)*2.6,.17,.13,.15,0x57514a,r()*3]);return;}
  if(t===4){for(let k=0;k<7;k++)A.push([d,x+(r()-.5)*1.3,.1+r()*.1,z+(r()-.5)*1.3,.15+r()*.14,.12,.17,k&1?0x6e675b:0x5c554b,r()*3,r()]);return;}
  if(t===3){for(let k=0;k<9;k++)if(k!==3&&k!==4){const b0=k*.698+a;A.push([b,x+Math.sin(b0)*.85,.06+(k%3)*.05,z+Math.cos(b0)*.85,.62,.07,.09,0x5a4a34,0,(r()-.5)*.3,b0]);}for(let k=0;k<6;k++)A.push([c,x+(r()-.5)*1.9,.05,z+(r()-.5)*1.9,.045,.3,.045,0xb9ab88,1.5,r()*2]);A.push([c,x+.2,.05,z,.03,1.9,.03,0x4a4640,1.5,.9]);return;}
  const w=t===1;for(let k=0;k<5;k++)A.push([b,x+(r()-.5)*.85,.035,z+(r()-.5)*.85,w?.42:.18,.045,w?.1:.15,w?(k&1?0x4a3422:0x5a402a):(k&1?0x7c4a30:0x5f3826),r()*.3,r()*.3,r()*6]);if(!w)A.push([s,x,.03,z,.2,.1,.2,0x4e2e20]);};
 const sandik=(A,x,z,a)=>{const{b}=G();A.push([b,x,.2,z,.86,.4,.55,0x4a3220,0,0,a],[b,x,.405,z,.74,.02,.43,0x0c0806,0,0,a],[b,x-Math.sin(a)*.34,.58,z-Math.cos(a)*.34,.86,.42,.09,0x553a25,-.35,0,a]);for(const q of[-.36,.36])A.push([b,x+Math.cos(a)*q,.21,z-Math.sin(a)*q,.07,.43,.58,0x4e4a44,0,0,a]);};
 /* yuva: merkez x,z. Beş ayrı silüet: kabaran petek yığını, asılı avlar, kemik ağızlı in, mumlu sunak, sancaklı kışla */
 function yuvaP(A,t,x,z,r){const{b,s,c,k,d}=G(),h=(n,R,f,o)=>{for(let i=0;i<n;i++){const a=i/n*6.283+(o==null?.3:o);f(i,x+Math.sin(a)*R,z+Math.cos(a)*R,a);}};
  const kaf=(X,Y,Z,q,a,e)=>A.push([s,X,Y,Z,.17*q,.2*q,.2*q,0xe0d3ae,e||0,0,a],[b,X+Math.sin(a)*.12*q,Y-.15*q,Z+Math.cos(a)*.12*q,.17*q,.1*q,.13*q,0xc9ba92,e||0,0,a],[s,X+Math.sin(a+.4)*.17*q,Y+.02*q,Z+Math.cos(a+.4)*.17*q,.05*q,.06*q,.05*q,0x140d0a],[s,X+Math.sin(a-.4)*.17*q,Y+.02*q,Z+Math.cos(a-.4)*.17*q,.05*q,.06*q,.05*q,0x140d0a]);
  if(t===0){/* yığın: üst üste petek gözler, içi yağlı parlak */
   A.push([s,x,0,z,2.1,.42,1.9,0x33261a],[s,x,.5,z,1.3,1,1.2,0x453320],[s,x+.35,1.35,z-.2,.8,.85,.75,0x523c26],[s,x+.2,2.1,z-.25,.42,.6,.4,0x5e462c]);
   for(const[R,Y,n,q]of[[1.32,.42,9,.34],[1.05,1,7,.29],[.74,1.65,5,.23]])h(n,R,(i,X,Z,a)=>{X+=R<1?.3:.1;const w=q*(.85+r()*.35);A.push([s,X,Y+r()*.14,Z,w,w,w,i&1?0x5c442a:0x6b5033],[s,X+Math.sin(a)*w*.62,Y+.05,Z+Math.cos(a)*w*.62,w*.62,w*.68,w*.62,0x1c0f08],[s,X+Math.sin(a)*w*.72,Y+.02,Z+Math.cos(a)*w*.72,w*.36,w*.4,w*.36,0x8a5420]);},r()*2);
   h(10,2,(i,X,Z,a)=>A.push([c,X,.12,Z,.05,.8,.05,0xc7b78f,1.2,r()*.6,a]));}
  else if(t===1){/* av yeri: kazıklara asılı gövdeler, ortada kanlı taş */
   A.push([c,x,.02,z,1.9,.03,1.7,0x3a0e0a],[d,x,.28,z,.75,.42,.62,0x5c5046],[c,x,.66,z,.5,.04,.42,0x6e1812]);
   h(6,1.75,(i,X,Z,a)=>{const u=2.3+r()*.8,e=.13;A.push([c,X,u/2,Z,.085,u,.085,0x5a4029,e*Math.cos(a),-e*Math.sin(a)]);const ix=x+(X-x)*.86,iz=z+(Z-z)*.86;if(i%2===0){A.push([s,ix,u-.95,iz,.27,.6,.23,0x7c2f22],[s,ix,u-1.45,iz,.2,.24,.18,0x5e2018],[c,ix-.12,u-.3,iz,.05,.5,.05,0x93412e,.1,.2],[c,ix+.12,u-.3,iz,.05,.5,.05,0x93412e,.1,-.2],[c,ix,u-.02,iz,.02,.4,.02,0xcabb8e]);for(let q=0;q<3;q++)A.push([b,ix+Math.sin(a)*-.2,u-.72-q*.14,iz-Math.cos(a)*.2,.3,.035,.05,0xd8c7a0,0,0,a]);}else kaf(X,u+.12,Z,1.35,a+PI);},r()*2);
   h(4,1.2,(i,X,Z,a)=>A.push([c,X,.09,Z,.06,.7,.06,0xd3c39b,1.5,r(),a]));}
  else if(t===2){/* in: toprak tümsek, karanlık ağız, kemikten dişler */
   A.push([s,x,0,z-.35,2,1.35,1.55,0x54442f],[s,x-1.1,0,z+.15,.95,.75,.95,0x4a3b28],[s,x+1.15,0,z+.1,.9,.82,.9,0x5d4b34],[s,x,.32,z+.98,.86,.78,.5,0x090605]);
   for(let i=0;i<9;i++){const a=-1.35+i*.3375,X=x+Math.sin(a)*1,Y=.32+Math.cos(a)*.86;A.push([k,X,Y,z+1.32,.075,.5,.075,0xdccda6,.55,a*1+PI]);}
   for(let i=0;i<9;i++)A.push([d,x+(r()-.5)*4,.12,z-.2+r()*2.1,.2+r()*.2,.16+r()*.14,.2,i&1?0x6a5740:0x4d3f2d,r()*3]);h(6,1.9,(i,X,Z,a)=>A.push([c,X,.07,Z+.5,.05,.62,.05,0xcfc096,1.5,0,a*2]));kaf(x+1.35,.2,z+1.5,1.2,.5);kaf(x-1.05,.2,z+1.65,1.05,-.6,.5);kaf(x-1.45,.2,z+1.2,.95,-1);}
  else if(t===3){/* sunak: basamak, dikili taş, kafatası, mumlar, yere çizilmiş halka */
   A.push([b,x,.13,z,2.7,.26,1.8,0x564e44],[b,x,.36,z,2.1,.24,1.3,0x655c50],[b,x,.74,z,1.5,.55,.8,0x4a433a],[b,x,1.05,z,1.7,.12,1,0x776c5d],[b,x,1.9,z-.55,.95,1.9,.26,0x57504a,-.06],[k,x,3,z-.6,.55,.55,.2,0x57504a],[b,x,1.05,z+.02,.55,.14,1.02,0x6b1a14],[b,x,.72,z+.52,.55,.62,.03,0x5c150f]);kaf(x,1.33,z+.05,1.5,0);A.push([c,x-.0,2.1,z-.4,.3,.05,.3,0x7d2016,PI/2],[c,x,2.1,z-.38,.2,.05,.2,0x57504a,PI/2]);
   h(9,1.75,(i,X,Z)=>{const u=.25+r()*.45;A.push([c,X,u/2,Z,.1,u,.1,0xd9ccaa],[k,X,u+.11,Z,.045,.2,.045,0xffc060]);});for(const q of[-.62,.62])A.push([c,x+q,1.27,z+.1,.08,.32,.08,0xd9ccaa],[k,x+q,1.52,z+.1,.04,.18,.04,0xffc060]);h(20,2.15,(i,X,Z,a)=>A.push([b,X,.018,Z,.1,.02,.7,0x8c241a,0,0,a+PI/2]));}
  else{/* kışla: sancak, ocak üstünde kazan, silahlık, serili yataklar */
   for(const[q,w,a]of[[-1.75,.3,.25],[1.75,.1,-.25],[1.3,1.7,1.2]])A.push([b,x+q,.09,z+w,.8,.16,1.8,0x6d5f42,0,0,a],[b,x+q-Math.sin(a)*.65,.22,z+w-Math.cos(a)*.65,.62,.16,.36,0xa08c60,0,0,a],[b,x+q+Math.sin(a)*.3,.19,z+w+Math.cos(a)*.3,.82,.07,1.05,0x5a2a22,0,0,a]);
   h(8,.55,(i,X,Z)=>A.push([d,X,.1,Z+.2,.19,.15,.17,i&1?0x6c6358:0x544c43]));for(const a of[0,1.05,2.1])A.push([c,x,.14,z+.2,.07,.95,.07,0x2e1d11,PI/2,0,a]);A.push([k,x,.36,z+.2,.2,.5,.2,0xff9038]);for(const a of[.4,2.5,4.6])A.push([c,x+Math.sin(a)*.42,.85,z+.2+Math.cos(a)*.42,.045,1.8,.045,0x4a3420,-.45*Math.cos(a),.45*Math.sin(a)]);A.push([s,x,.8,z+.2,.3,.24,.3,0x24211f]);
   A.push([c,x-.2,1.9,z-1.55,.075,3.8,.075,0x5a4028],[b,x+.42,2.75,z-1.55,1.15,1.6,.05,0x7c241b],[c,x+.42,2.82,z-1.51,.36,.04,.36,0xc9a452,PI/2],[c,x+.42,2.82,z-1.49,.25,.04,.25,0x7c241b,PI/2],[k,x+.42,2.86,z-1.48,.1,.44,.03,0xc9a452],[c,x+.3,3.6,z-1.55,.05,1.4,.05,0x5a4028,0,PI/2],[k,x-.2,3.92,z-1.55,.1,.3,.1,0xb8b2a4]);
   A.push([b,x-1.5,1,z-1.5,1.7,.09,.1,0x5a4028]);for(const q of[-.8,.8])A.push([c,x-1.5+q,.55,z-1.5,.06,1.1,.06,0x4a3420]);for(let i=0;i<5;i++)A.push([c,x-2.15+i*.32,1.05,z-1.35,.035,2.1,.035,0x7a6040,.16],[k,x-2.15+i*.32,2.2,z-1.53,.075,.36,.075,0xbdb8aa,.16]);}}
 const rnd=n=>KSF950.RNG(n);
 const yasayan=z=>z.enemies.filter(e=>EKO1078.sirad(e));
 /* ---------- kiracı ---------- */
 function sec(z,o,ara,r){const M=ACTS[z.act].mobs.filter(t=>ENEMY[t]);if(ara<4){const L=M.filter(t=>EKO1078.takim(t)===2);return L.length?L[r()*L.length|0]:M.find(t=>['flank','melee'].includes(ENEMY[t].ai))||M[0];}const L=M.filter(t=>t!==o);return L[r()*L.length|0]||M[0];}
 function yerles(z,i,t,r){const o=z.rooms[i],E=yasayan(z).filter(e=>K.oda(z,e.x,e.z)===i),R=[];for(const e of E){if(e.t===t){R.push(e);continue;}const x=e.x,y=e.z,q=e.rar||0;MNG766.cek(z,e);const n=spawnEnemy(z,t,x,y,q>1?1:q,{});if(n)R.push(n);}z.enemies=z.enemies.filter(e=>!e.cek766);
  for(let k=R.length;k<4&&z.enemies.length<(LOW||MOBILE?80:120);k++){const p=randIn(z,o,1);if(!p)break;const n=spawnEnemy(z,t,p.x,p.z,0,{});if(n)R.push(n);}for(const e of R)e.kir1105=i;return R;}
 /* yuvanın yeri: dekorun, sandığın ve duvarın dışında, orta çevresinde ilk boşluk */
 function bos(z,o){const E=[];for(const c of z.group.children){if(c.isInstancedMesh||c.isPoints||c.isSprite||!c.position.x&&!c.position.z)continue;if(c.isMesh&&c.geometry.type==='PlaneGeometry')continue;const d=c.position;if(d.x>o.x-2&&d.x<o.x+o.w+2&&d.z>o.y-2&&d.z<o.y+o.h+2)E.push(d.x,d.z);}for(const l of[z.inter,z.brk,z.traps,z.hazards])if(Array.isArray(l))for(const q of l)if(q&&q.x>=o.x-2&&q.x<o.x+o.w+2&&!q.dead)E.push(q.x,q.z);
  const mx=o.x+o.w/2,mz=o.y+o.h/2;let en=null,ed=0;for(let r=0;r<Math.min(9,Math.max(o.w,o.h)/2);r+=.9)for(let a=0;a<6.28;a+=r?.7:7){const x=mx+Math.cos(a)*r,y=mz+Math.sin(a)*r;let ok=1;for(let b=0;ok&&b<6.28;b+=.785)for(const q of[1.1,2.3])if(cellAt(z,(x+Math.cos(b)*q)|0,(y+Math.sin(b)*q)|0)!==0){ok=0;break;}if(!ok)continue;let d=9;for(let i=0;i<E.length;i+=2)d=Math.min(d,Math.hypot(E[i]-x,E[i+1]-y));if(d>=3.3)return{x,z:y};if(d>ed){ed=d;en={x,z:y};}}return ed>2.4?en:null;}
 function yuvaKoy(z,v,i,t){const o=z.rooms[i],p=bos(z,o);if(!p)return null;const q=tur(t),A=[];yuvaP(A,q,p.x,p.z,rnd(z.seed^i*7717));const m=new THREE.Mesh(KIR718.paint(A),KIR718.mt());m.name='yuva1105';m.castShadow=!LOW;m.receiveShadow=true;m.userData.keep12=1;z.group.add(m);
  if(v.r[i])v.r[i][3]=[Math.round(p.x),Math.round(p.z)];/* defterdeki işaret */const n={i,x:p.x,z:p.z,m,q,it:null};n.it={kind:'yuva1105',x:p.x,z:p.z,r:3,g:null,label:`${T(...AD[q])} · ${T('dağıt','tear down')}`,act(){if(this.used||Z!==z)return;if(z.enemies.some(e=>!e.dead&&!e.gone&&Math.abs(e.x-p.x)<9&&Math.abs(e.z-p.z)<9)){msg(T('Sahipleri hâlâ burada.','The owners are still here.'));return;}this.used=true;m.visible=false;v.r[i]=[C.rec().g,'',1];sfx('break');fireBurst(p.x,.4,p.z,1.2);smoke(p.x,.4,p.z,8,[.3,.27,.24],1,1.2);dropGold(Math.round(PARA728.gelir(z.floor)*.06)+5,p.x,p.z);dropCur(rollCurrency(),p.x+.6,p.z+.4);msg(T('Yuva dağıldı. Bu salon uzun süre boş kalır.','The nest is gone. This hall will stay empty for a long time.'));}};z.inter.push(n.it);S.yuva.push(n);return n;}
 /* düşüş oranı ve eritme süzgeci bir kez uygulandı, ikinci kez uygulanmaz */
 const birak=(it,x,z)=>{it._k=1;dropItem(it,x,z);};
 const esAd=it=>`<span class="r${it.rar}">${esc(it.name||it.n||T('Eşyan','Your gear'))}</span>`;
 /* ---------- dönüş ---------- */
 function kur(z,v,ara){S.yuva=[];const g=C.rec().g,r=rnd(z.seed^g*7919),A=[],H=[],yol=o=>cellAt(z,o[0]/10|0,o[1]/10|0)===0;
  /* kırıklar: yenisini de kaldır */
  v.k.filter(yol).forEach(([X,Y,t,i4],i)=>{const x=X/10,y=Y/10;let b=null,u=t===2?9:3.2;for(const q of z.brk){if(q.dead)continue;if(t===2){if(q.kind==='sutun499'&&q.i499===i4){b=q;break;}continue;}const d=Math.hypot(q.x-x,q.z-y);if(d<u&&(t===0?q.kind==='urn':q.kind!=='sutun499'&&!/713$/.test(q.kind))){u=d;b=q;}}if(b){b.dead=1;b.y1105=1;z.group.remove(b.g);}kirik(A,x,y,t,i,r);});z.brk=z.brk.filter(b=>!b.dead);
  v.c.forEach(([X,Y],i)=>{if(!z.inter.some(q=>Math.hypot(q.x-X/10,q.z-Y/10)<1.4))sandik(A,X/10,Y/10,i*1.3);});
  v.o.filter(yol).forEach(([X,Y,G0,b],i)=>les(A,X/10,Y/10,g-G0,i*2.4,b,r));
  v.u.filter(yol).forEach(([X,Y,G0,kim])=>{const x=X/10,y=Y/10;les(A,x,y,Math.max(3,g-G0),1,0,r);A.push([G().b,x+.35,.5,y,.05,1.05,.11,0x6a5a4c,.18,.12],[G().b,x+.3,.86,y,.05,.06,.36,0x3c2f24,.18,.12]);
   const it={kind:'oldu1105',x,z:y,r:1.4,g:null,label:T('Kemiklerin','Your bones'),act(){this.used=true;sfx('ui_tab');msg(`<i style="color:#cdbfa4">${kim?T(`${g-G0} gün önce burada öldün. Son gördüğün: ${esc(kim)}.`,`You died here ${g-G0} days ago. The last thing you saw: ${esc(kim)}.`):T(`${g-G0} gün önce burada öldün.`,`You died here ${g-G0} days ago.`)} ${T('Kemikler sana biraz büyük geliyor.','The bones look a little too large for you.')}</i>`);}};z.inter.push(it);});
  if(A.length){const m=new THREE.Mesh(KIR718.paint(A),KIR718.mt());m.name='iz1105';m.receiveShadow=true;m.userData.keep12=1;z.group.add(m);S.ag=m;}
  /* kiracılar */
  let yk=0,lk=0;for(const i in v.r){const o=z.rooms[i],q=v.r[i];if(!o||+i===0||o===z.exitRoom)continue;const d=g-q[0];if(!q[1]&&q[2]===1&&d<9){for(const e of yasayan(z).filter(e=>K.oda(z,e.x,e.z)===+i).slice(2))MNG766.cek(z,e);z.enemies=z.enemies.filter(e=>!e.cek766);continue;}
   if(!q[1]&&d>=4){const say={};for(const e of yasayan(z))if(K.oda(z,e.x,e.z)===+i)say[e.t]=(say[e.t]||0)+1;const en=Object.keys(say).sort((a,b)=>say[b]-say[a])[0];q[1]=sec(z,en,d,r);q[2]=g;yk++;}
   const t=q[1]||sec(z,'',d,r);const E=yerles(z,+i,t,r);if(q[1])yuvaKoy(z,v,+i,t);else if(d<4&&E.length)lk++;}
  /* bıraktığın eşya */
  for(const[it,X,Y]of v.e){if(ara<4){birak(it,X/10,Y/10);H.push(T(`${esAd(it)} bıraktığın yerde duruyor.`,`${esAd(it)} lies where you left it.`));continue;}const L=yasayan(z).filter(e=>K.oda(z,e.x,e.z)>0),a=L[r()*L.length|0];if(!a){birak(it,X/10,Y/10);continue;}const e=spawnEnemy(z,a.t,a.x+.8,a.z,2,{hpMul:1.25});if(!e){birak(it,X/10,Y/10);continue;}e.tas1105=1;e.name=T('Eşyanı kuşanmış · ','Wearing your gear · ')+e.name;K.S.tas.push({e,it});H.push(T(`Bıraktığın ${esAd(it)} birinin sırtında.`,`Someone is wearing the ${esAd(it)} you left.`));}
  if(yk)H.push(yk===1?T('Boşalttığın bir salona yerleşen var.','Something has settled in a hall you emptied.'):T(`Boşalttığın ${yk} salona yerleşen var.`,`Something has settled in ${yk} of the halls you emptied.`));else if(lk)H.push(T('Leşçiller senden önce gelmiş.','The scavengers got here before you.'));
  if(ara>0)after(3.4,()=>{if(Z===z&&!P.dead)msg(`<b style="color:#d4ba8a">${T(`${ara} gün önce buradaydın`,`You were here ${ara} days ago`)}</b>${H.length?' · '+H.slice(0,2).join(' '):''}`);});S.H=H;return{A:A.length,yk,lk};}
 return{S,birak,kur,tur,AD,les,kirik,yuvaP,yerles,yuvaKoy,sec,G};
})();
