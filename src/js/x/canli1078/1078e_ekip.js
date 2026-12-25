/* 1078e · Kazı ekipleri: kendi ekibini kurar, ustasını seçer, indiği en derin yere kadar herhangi bir katmana yollarsın.
   Risk uydurma değildir: o katmandaki avcı nüfusu (1078b), derinlik, mevsim ve ustanın huyu belirler. Önce kendin inip avcıyı kırarsan ekibin sağ döner.
   Dönen ekip para, malzeme ve bazen eser getirir. Dönmeyen kaybolur: hangi katta olduklarını bilirsin, dokuz gün yaşarlar. O kata inersen onları kuşatılmış bulursun.
   Kurtarırsan usta sana bağlanır (bir dahaki riski azalır); bırakırsan ölürler, ölü defterine yazılırlar ve kafesçilerin öfkesi büyür. Grevde ekip inmez. */
const EKP1078=(()=>{
 const C=CK1078,T=C.T,kl=C.kl;
 const HUY={temkin:{n:['Temkinli','Careful'],d:['daha az risk, bir gün uzun sürer','less risk, takes a day longer'],r:.6,k:.85,g:1},hirs:{n:['Hırslı','Greedy'],d:['çok kazandırır, çok kaybettirir','earns much, loses much'],r:1.45,k:1.45,g:0},iz:{n:['İz okur','Tracker'],d:['avcıdan kaçınır, eser bulur','avoids hunters, finds relics'],r:.8,k:.95,g:0,e:2},eski:{n:['Eski madenci','Old miner'],d:['malzeme getirir','brings materials'],r:.95,k:1,g:0,m:2}};
 const AD=['Ulfar','Hjalti','Bera','Skadi','Ravn','Sunniva','Torfi','Brokk','Eldrid','Fasti','Gaut','Herdis','Isleif','Jokul','Ketla','Oddny','Pall','Tjorvi','Ulfhild','Einar','Gerda','Steinar'];
 const U=()=>PARA728.gelir;
 function rec(){const r=C.rec();r.ekp=Array.isArray(r.ekp)?r.ekp:[];if(!Array.isArray(r.ust)||!r.ust.length)usta(r,C.x(53));return r;}
 function usta(r,x){const k=Object.keys(HUY),kul=new Set((r.ekp||[]).map(e=>e.u).concat(r.oluU||[])),L=AD.filter(n=>!kul.has(n)),H=(L.length>=3?L:AD).slice();r.ust=[];for(let i=0;i<3;i++){const n=H.splice(Math.floor(x()*H.length),1)[0];r.ust.push({u:n,h:k[Math.floor(x()*k.length)],can:4+Math.floor(x()*3),b:(r.bagU&&r.bagU[n])||0});}r.ustg=r.g+6;}
 const tavan=()=>C.yasa('derin')?5:3;
 const enBand=()=>C.band(P.maxFloor||1);
 const orta=b=>b*10+5;
 const bedel=(b,u)=>Math.round(U()(orta(b))*(.42+u.can*.05));
 /* kaybolma olasılığı 0,03–0,8 */
 function risk(b,u){const r=C.rec(),B=EKO1078.rec().b[b],d=kl((orta(b)-P.lvl*1.1)/90,-.08,.35);return kl((.07+Math.max(0,B[1]-.35)*.2+d+(r.mev===2?.05:0))*HUY[u.h].r*(u.b?.65:1),.03,.8);}
 const kazanc=(b,u)=>Math.round(bedel(b,u)*(1.75+EKO1078.rec().b[b][2]*.12)*HUY[u.h].k*(C.yasa('derin')?1.4:1)*(C.yasa('kapak')?.6:1));
 function yolla(i,b){const r=rec(),u=r.ust[i];if(!u||!C.dy()||b>enBand()||r.ekp.length>=tavan())return false;if(KAL1078.grev()){sfx('ui_err');msg(T('Grev var. Kafesin kolunda kimse yok.','There is a strike. No one is at the crank.'));return false;}
  const c=bedel(b,u);if(P.gold<c){sfx('ui_err');msg(`${T('Yetersiz','Not enough')}: ${PARA728.yaz(c)}`);return false;}
  P.gold-=c;r.ust.splice(i,1);r.ekp.push({u:u.u,h:u.h,can:u.can,bg:u.b,b,c,k:kazanc(b,u),s:4+(b>9?1:0)+HUY[u.h].g,d:'yol'});if(!r.ust.length)usta(r,C.x(57+r.ekp.length));sfx('gold');save();return true;}
 C.dgun('ekip',30,(r,g,x)=>{rec();if(g>=(r.ustg||0))usta(r,x);const gv=KAL1078.grev();
  for(let i=r.ekp.length-1;i>=0;i--){const e=r.ekp[i];
   if(e.d==='yol'){if(gv&&e.s>1)continue;if(--e.s>0)continue;
    if(x()<risk(e.b,{h:e.h,b:e.bg,can:e.can})){e.d='kayip';e.f=e.b*10+2+Math.floor(x()*7);if(e.f%5===0)e.f++;e.f=Math.min(e.f,Math.max(2,(P.maxFloor||1)));e.s=9;C.yaz(`${e.u} ustanın ekibi çıkmadı. İp ${e.f}. katta kesilmiş. Dokuz günleri var.`,`${e.u}’s crew did not come up. The rope was cut at floor ${e.f}. They have nine days.`,'ekip',2);}
    else{r.ekp.splice(i,1);const m=HUY[e.h],es=x()<.10*(m.e||1)+e.b*.004,mt=1+Math.floor(x()*2)+(m.m||0);P.gold+=e.k;r.kaz=(r.kaz||0)+1;P.mats.demir=(P.mats.demir||0)+mt*3;if(m.m)P.mats.kor=(P.mats.kor||0)+1;r.kul=kl((r.kul||0)+.5,0,100);if(es)r.esr=(r.esr||0)+1;
     C.yaz(`${e.u} usta ${e.b*10+1}–${e.b*10+10}. katlardan döndü: ${PARA728.yaz(e.k)}, ${mt*3} demir${es?' ve bir eser. Seni bekliyor':''}.`,`${e.u} is back from floors ${e.b*10+1}–${e.b*10+10}: ${PARA728.yaz(e.k)}, ${mt*3} iron${es?' and a relic. It is waiting for you':''}.`,'ekip',es?2:1);
     if(typeof KON1078!=='undefined'&&x()<.5)KON1078.huy('kolgrim',1);}}
   else if(e.d==='kayip'&&--e.s<=0){r.ekp.splice(i,1);r.ofk=kl((r.ofk||0)+13,0,100);r.oluU=(r.oluU||[]).concat(e.u).slice(-14);r.olD=(r.olD||0)+e.can;KON1078.huy('torvek',-1);C.yaz(`${e.u} usta ve ${e.can-1} kişi ölü defterine yazıldı. Arnulf sayfayı çevirdi.`,`${e.u} and ${e.can-1} others were entered in the ledger of the dead. Arnulf turned the page.`,'ekip',2);}}});
 /* eser: çantada yer varken panelden alınır */
 function eserAl(){const r=rec();if(!(r.esr>0))return false;if(invCnt()>=INV_MAX){sfx('ui_err');msg(T('Çanta dolu','Bag is full'));return false;}r.esr--;const it=makeGear(Math.max(1,P.lvl+1),Math.random()<.25?3:2);P.inv.push(it);sfx('unique');msg(`${T('Eser','Relic')}: ${labelText(it)}`);save();return true;}
 /* ---------- katta: kuşatılmış ekip ---------- */
 let GA=null;const adam=()=>GA||(GA=KIR718.paint([[RG.cyl,0,.34,0,.2,.5,.17,0x4a3a28],[RG.sph,0,.62,.03,.21,.26,.17,0x5d4630],[RG.sph,0,.93,.05,.125,.15,.135,0xb08a68],[RG.sph,0,1.0,.02,.15,.1,.16,0x3b3029],[RG.box,.2,.55,.16,.07,.08,.38,0x5d4630,.5],[RG.box,-.2,.55,.16,.07,.08,.38,0x5d4630,.5],[RG.box,.11,.14,.24,.13,.13,.46,0x3a2e22],[RG.box,-.11,.14,.24,.13,.13,.46,0x3a2e22],[RG.box,.32,.5,.3,.04,.9,.04,0x6a4a2c,.5,0,.3]]));
 const S={z:null,e:null,it:null,E:[],t:0,L:null};
 function katta(){S.it=null;S.e=null;S.E=[];const z=Z;S.z=z;if(!C.dy()||!C.gercek(z)||z.boss||!P.k1078)return;const r=rec(),e=r.ekp.find(q=>q.d==='kayip'&&q.f===z.floor);if(!e)return;
  const O=z.rooms.filter(o=>o!==z.rooms[0]&&o!==z.exitRoom&&o.w>=5&&o.h>=5&&o.k713!=='v'),rn=KSF950.RNG((z.seed||1)^0x1e78),S0=O.splice(Math.floor(rn()*O.length),1).concat(O);let p=null;for(const o of S0)if((p=C.yer(z,o.cx,o.cy,3.6)))break;if(!p){const o=z.exitRoom||z.rooms[z.rooms.length-1];p=freeSpot(z,o.cx,o.cy);}if(!p)return;
  const g=new THREE.Group(),n=Math.min(4,e.can),im=new THREE.InstancedMesh(adam(),KIR718.mt(),n),m=new THREE.Matrix4(),q=new THREE.Quaternion(),Y=new THREE.Vector3(0,1,0);g.position.set(p.x,0,p.z);for(let i=0;i<n;i++){const a=i/n*6.283+.4;q.setFromAxisAngle(Y,a);m.compose(new THREE.Vector3(Math.sin(a)*.62,0,Math.cos(a)*.62),q,new THREE.Vector3(1,1,1).multiplyScalar(.94+rn()*.12));im.setMatrixAt(i,m);}im.userData.keep12=1;im.castShadow=true;g.add(im);z.group.add(g);
  z.lights.push({x:p.x,y:1,z:p.z,c:0xffb060,i:1.2,r:4.5});lightSort=0;
  const H=ACTS[z.act].mobs.filter(t=>EKO1078.takim(t)===1);for(let i=0;i<5;i++){const a=i*1.257+rn(),s=freeSpot(z,p.x+Math.sin(a)*3,p.z+Math.cos(a)*3),d=spawnEnemy(z,H[Math.floor(rn()*H.length)]||'zombie',s.x,s.z,i?0:1,{});if(d){d.face=Math.atan2(p.x-s.x,p.z-s.z);S.E.push(d);}}
  const it={kind:'ekip1078',x:p.x,z:p.z,r:2,g,get label(){return S.E.some(d=>!d.dead)?T('Kuşatılmış ekip · önce etrafı temizle','Crew under siege · clear the ring first'):T(`${e.u} usta · yukarı yolla`,`${e.u} · send them up`);},act(){if(this.used)return;if(S.E.some(d=>!d.dead)){sfx('ui_err');msg(T('Kıpırdamıyorlar. Etrafı temizlemeden çıkamazlar.','They will not move until the ring is cleared.'));return;}this.used=true;kurtar(e,g);}};z.inter.push(it);S.it=it;S.e=e;
  after(4,()=>{if(Z===z&&!P.dead)msg(`<b style="color:#d4ba8a">${T(`${e.u} ustanın ekibi bu katta`,`${e.u}’s crew is on this floor`)}</b> · ${T('kazma sesi geliyor, düzensiz','a pick is striking somewhere, out of rhythm')}`);});}
 function kurtar(e,g){const r=rec(),i=r.ekp.indexOf(e);if(i>=0)r.ekp.splice(i,1);r.bagU=r.bagU||{};r.bagU[e.u]=1;r.ofk=kl((r.ofk||0)-10,0,100);r.kurt=(r.kurt||0)+1;KON1078.huy('torvek',2);const c=Math.round(e.c*.8);P.gold+=c;sfx('vo_win');smoke(g.position.x,.5,g.position.z,8,[.3,.26,.2],.7,1.2);after(.35,()=>{g.visible=false;});
  say(e.u,[T('Üç gündür fısıldıyoruz. Bağırsam gelir miydin, onu düşünüyordum.','We have been whispering for three days. I was wondering whether you would have come if I had shouted.'),T('İpin ucunu bana ver. Gerisini biz çekeriz.','Give me the end of the rope. We will do the pulling.')],'#d8b890');
  C.yaz(`${e.u} ustanın ekibini ${e.f}. kattan sen çıkardın. Torvek bunu Konsey'de iki kez söyledi.`,`You brought ${e.u}’s crew up from floor ${e.f}. Torvek said so twice in the Council.`,'ekip',2);msg(`${T('Ekip kurtuldu','Crew saved')} · +${PARA728.yaz(c)}`);save();}
 if(C.AK)ON.add('floor',katta,-210,'ekp1078');
 return{HUY,AD,S,rec,tavan,enBand,bedel,risk,kazanc,yolla,eserAl,katta,kurtar,adam};
})();
