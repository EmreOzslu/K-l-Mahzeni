/* 739 · V9-B30 · Otomatik oyuncu. Zindanı kendi oynar: yol bulur, uyarıdan kaçar, beceri ve iksir kullanır, eşya kuşanır, çıkışa iner.
   Yalnız araç çağırınca çalışır (tools/oto.py); oyuncuda hiçbir kare işi yoktur.
   BOT739.sim(sn)  oyun saatini çizmeden ileri sarar (eşzamanlı, saniyede ~yüzlerce kare)
   BOT739.kat(f,{seed,sn})  katı baştan sona oynar, tek satır özet döndürür: süre, ölüm, takılma, hasar kaynakları. Kapatma: ?c739=0 */
const BOT739=acik710(739)?(()=>{
 const S={on:0,t:0,path:null,goal:null,stuck:0,last:[0,0],roll:0,flask:0,err:[],dmgIn:{},dmgOut:0,taken:0,ttk:[],first:null};
 let field=null,q=null,esya=null,esyaZ=null,esyaT=0;
 /* oyuncunun hücresinden bütün haritaya uzaklık alanı */
 function spread(sx,sy){const W=Z.W,H=Z.H;if(!field||field.length!==W*H){field=new Int32Array(W*H);q=new Int32Array(W*H);}field.fill(-1);
  /* eşya (tabut, sütun, mumluk) da engeldir; hücre başına bir kez bakılır, 4 sn'de bir tazelenir */
  if(!esya||esya.length!==W*H||esyaZ!==Z||S.t-esyaT>4||S.t<esyaT){esya=new Uint8Array(W*H);esyaZ=Z;esyaT=S.t;}
  if(sx<0||sy<0||sx>=W||sy>=H)return;let h=0,t=0;q[t++]=sy*W+sx;field[sy*W+sx]=0;
  while(h<t){const c=q[h++],cx=c%W,cy=(c/W)|0,d=field[c];for(let k=0;k<8;k++){const ax=flowDX07[k],ay=flowDZ07[k],nx=cx+ax,ny=cy+ay;if(nx<0||ny<0||nx>=W||ny>=H)continue;const n=ny*W+nx;if(field[n]>=0||Z.grid[n]!==0)continue;if(!S.duz){if(!esya[n])esya[n]=blocked(nx+.5,ny+.5,.3)?2:1;if(esya[n]===2)continue;}if(ax&&ay&&(Z.grid[cy*W+nx]!==0||Z.grid[ny*W+cx]!==0))continue;field[n]=d+1;q[t++]=n;}}}
 const at=(x,z)=>{const i=Math.floor(z)*Z.W+Math.floor(x);return field[i]===undefined?-1:field[i];};
 function near(x,z){let b=-1;for(let a=-1;a<=1;a++)for(let c=-1;c<=1;c++){const v=at(x+a,z+c);if(v>=0&&(b<0||v<b))b=v;}return b;}
 /* hedefe giden ilk adımlar: hedeften geri iz sür */
 function route(tx,tz){let cx=Math.floor(tx),cy=Math.floor(tz);const W=Z.W;if(at(cx,cy)<0){let bd=1e9,b=null;for(let a=-2;a<=2;a++)for(let c=-2;c<=2;c++){const v=at(cx+a,cy+c);if(v>=0&&v<bd){bd=v;b=[cx+a,cy+c];}}if(!b)return null;[cx,cy]=b;}
  const L=[[cx+.5,cy+.5]];let g=0;while(field[cy*W+cx]>0&&g++<4000){let bv=field[cy*W+cx],bx=cx,by=cy;for(let k=0;k<8;k++){const nx=cx+flowDX07[k],ny=cy+flowDZ07[k],v=field[ny*W+nx];if(v>=0&&v<bv&&!(flowDX07[k]&&flowDZ07[k]&&(Z.grid[cy*W+nx]!==0||Z.grid[ny*W+cx]!==0))){bv=v;bx=nx;by=ny;}}if(bx===cx&&by===cy)break;cx=bx;cy=by;L.push([cx+.5,cy+.5]);}
  return L.reverse();}
 const live=()=>Z.enemies.filter(e=>!e.dead&&!e.ally&&e.rig&&e.rig.root.visible!==false&&e.hp>0&&!e.dummy);
 const ranged=()=>P.cls!=='sovalye'&&P.cls!=='rahip'&&P.cls!=='bekci'&&P.cls!=='rahibe'&&P.cls!=='dansci';
 function danger(x,z){let n=0;for(const o of Z.tele)if(o.own==='e'){try{if(teleHits(o,x,z,.45))n+=2;}catch(_){}}for(const h of Z.hazards)if(h.own==='e'&&dist(x,z,h.x,h.z)<h.r+.5)n++;return n;}
 function mv(x,z){const l=Math.hypot(x,z)||1;INP.pad={x:x/l,y:z/l};}
 function halt(){INP.pad=null;for(let i=0;i<5;i++)INP.hold[i]=false;}
 function gear(){try{for(const it of P.inv)if(it.unid)it.unid=false;const m=msg;smartEquip();P.inv=P.inv.filter(i=>i.rar>=3||i.kind!=='gear').slice(-20);}catch(_){}}
 function tree(){try{let g=0;while(P.treePts>0&&g++<60){const L=TREE.map((n,i)=>n.id!==undefined?n.id:i).filter(i=>!P.tree.includes(i)&&treeAvail(i));if(!L.length)break;P.tree.push(L[(g*7)%L.length]);P.treePts--;}calcStats();}catch(_){}}
 function think(){
  halt();if(P.dead)return;
  if(BOON_OPEN){BOON_OPEN=false;pickBoon(0);return;}
  if(P.hp<ST.maxHp*.45&&S.flask<=0&&P.fl[0]>0){flask(0);S.flask=3;}
  if(PRD715.S&&(PRD715.bad(P.x,P.z)||PRD715.soon(P.x,P.z))){const q=PRD715.nearSafe(P.x,P.z,PRD715.soon(P.x,P.z));mv(q[0]-P.x,q[1]-P.z);return;}
  const L=live(),dg=danger(P.x,P.z);
  if(dg){let best=null,bs=1e9;for(let r=1.2;r<=4.2;r+=1)for(let i=0;i<12;i++){const a=i*.5236,x=P.x+Math.cos(a)*r,z=P.z+Math.sin(a)*r;if(blocked(x,z,.32)||!losClear(P.x,P.z,x,z))continue;const s=danger(x,z)*10+r+(L.length?Math.max(0,3-Math.min(...L.map(e=>dist(e.x,e.z,x,z))))*.4:0);if(s<bs){bs=s;best=[x,z];}}
   if(best&&bs<dg*10+1){mv(best[0]-P.x,best[1]-P.z);if(S.roll<=0&&dist(best[0],best[1],P.x,P.z)>1.8){doRoll();S.roll=1.2;}return;}}
  spread(Math.floor(P.x),Math.floor(P.z));
  let e=null,bd=1e9;for(const o of L){if(S.skip&&S.skip.has(o))continue;const d=near(o.x,o.z);if(d<0)continue;const w=d-(o===S.tgt?1.5:0)+(o.aggro?-3:0);if(w<bd){bd=w;e=o;}}
  /* uzaktaki düşmanın gövdesi kare için gizlenir: görünürde kimse yoksa en yakın gizliye yürü (yoksa bot 'hedefsiz' takılır) */
  if(!e)for(const o of Z.enemies){if(o.dead||o.ally||o.dummy||!(o.hp>0)||S.skip&&S.skip.has(o))continue;const d=near(o.x,o.z);if(d>=0&&d<bd){bd=d;e=o;}}
  const ex=Z.inter.find(i=>i.kind==='portal'&&/exit/.test(i.pk||'')&&!i.hidden&&near(i.x,i.z)>=0);
  const pressing=e&&(e.aggro||dist(e.x,e.z,P.x,P.z)<9);
  if(!pressing&&ex&&(Z.kills739>=S.need||!e)){S.goal=ex;}
  else S.goal=e;
  /* çıkış kapalıysa bölüm muhafızının odasına yürü (yaklaşınca uyanır) */
  if(!S.goal&&!ex){const c=Z.inter.find(i=>i.kind==='gchest'&&!i.used&&near(i.x,i.z)>=0);if(c){S.goal=c;if(dist(c.x,c.z,P.x,P.z)<Math.min(1.68,c.r||1.5)){c.act();S.goal=null;return;}}}
  if(!S.goal&&!ex&&Z.exitIt&&near(Z.exitIt.x,Z.exitIt.z)>=0)S.goal=Z.exitIt;
  /* patron katı: çanağın ortasına yürü, patron orada uyanır */
  if(!S.goal&&Z.boss&&Z.arena&&dist(Z.arena.x,Z.arena.z,P.x,P.z)>2)S.goal=S.ar||(S.ar={kind:'arena',x:Z.arena.x,z:Z.arena.z,hidden:1});
  /* seçilen hedefe 6 sn sadık kal: iki hedef arasında köşede gidip gelmesin */
  if(S.goal&&S.goal!==S.sad&&S.sad&&S.t-S.sadT<6&&!pressing&&(S.sad.hp===undefined?!S.sad.used&&!S.sad.hidden:!S.sad.dead&&S.sad.hp>0)&&!(S.skip&&S.skip.has(S.sad))&&near(S.sad.x,S.sad.z)>=0)S.goal=S.sad;
  if(S.goal!==S.sad){S.sad=S.goal;S.sadT=S.t;}if(S.sad&&S.sad.hp!==undefined)e=S.sad;
  if(!S.goal&&!S.duz&&!P.dead&&(S.idle||0)>1){S.duz=1;S.duzT=S.t;}
  const g=S.goal;if(!g){S.idle=(S.idle||0)+.12;return;}S.idle=0;
  /* 8 sn'de ne yaklaştın ne vurdun: hedefi bırak */
  if(S.w!==g||S.wd!==S.dmgOut){S.w=g;S.wd=S.dmgOut;S.wt=S.t;S.wx=P.x;S.wz=P.z;}else if(dist(P.x,P.z,S.wx,S.wz)>1.5){S.wt=S.t;S.wx=P.x;S.wz=P.z;}
  else if(S.t-S.wt>8&&g===e){(S.skip||(S.skip=new Set())).add(e);S.atla++;return;}
  const d=dist(g.x,g.z,P.x,P.z);
  if(g===e){S.tgt=e;if(!S.first||S.first.e!==e)S.first={e,t:S.t};
   const los=losClear(P.x,P.z,e.x,e.z),want=ranged()&&S.t-S.wt<2?7.5:1.7+e.r;/* eşya arkasındakini vuramıyorsa yaklaş */INP.lockE=null;
   if(los&&d<=want+.3){P.face=Math.atan2(e.x-P.x,e.z-P.z);
    for(let i=4;i>=1;i--){const k=P.load[i];if(k&&!(P.cds[k]>0)&&(SKILLS[k].cost||0)>0&&!(CHG10.on&&CHG10.i===i&&CHG10.c>=.95)){INP.hold[i]=true;break;}}
    INP.hold[0]=true;
    if(ranged()&&d<3.4){let bx=P.x-e.x,bz=P.z-e.z;const l=Math.hypot(bx,bz)||1;bx/=l;bz/=l;if(blocked(P.x+bx*1.2,P.z+bz*1.2,.35)){const t=bx;bx=-bz;bz=t;}mv(bx,bz);if(S.roll<=0&&d<2&&P.hp<ST.maxHp*.6){doRoll();S.roll=2;}}
    return;}
  }else if(d<1.5&&!g.hidden){S.out=1;return;}else if(d<1.2)return;
  /* yakın ve açık hedefe düz yürü: hücre yolu sandığın önünde köşede sallanıyordu */
  if(g!==e&&d<4&&losClear(P.x,P.z,g.x,g.z)&&S.t-S.wt<3){mv(g.x-P.x,g.z-P.z);return;}
  const R1=route(g.x,g.z);if(R1&&R1.length>1){const n=R1[Math.min(R1.length-1,1)],n2=R1[Math.min(R1.length-1,2)];const t=dist(P.x,P.z,n[0],n[1])<.3?n2:n;
   /* köşeye takıldıysan önce kendi hücrenin ortasına dön */
   if(S.t-S.wt>1.2&&S.t-S.wt<2.2){const cx=Math.floor(P.x)+.5,cz=Math.floor(P.z)+.5;mv(cx-P.x,cz-P.z);}else if(S.t-S.wt>4&&S.t-S.wt<4.8){const a=S.t*9;mv(Math.cos(a),Math.sin(a));}else mv(t[0]-P.x,t[1]-P.z);}
  else mv(g.x-P.x,g.z-P.z);
 }
 function step(dt){
  S.t+=dt;S.roll-=dt;S.flask-=dt;if((S.think=(S.think||0)-dt)<=0){S.think=.1;try{think();}catch(e){if(S.err.length<5)S.err.push('think '+e.message);}}
  let d=dt;if(HS>0){HS-=dt;d*=.08;}else if(SLOW>0){SLOW-=dt;d*=.3;}if(BOON_OPEN)d=0;if(P.comboT>0)P.comboT-=dt;T+=d;
  if(d>0){updatePlayer(d);updateFlow(d);updateEnemies(d);updateAllies(d);updateOrbits(d);updateProj(d);updateTele(d);updateHaz(d);updateEvents(d);updateTimers(d);updatePickups(d);updateDebris(d);updateDecals(d);}
  updateFx(dt);}
 function sim(sn,dt=1/30){const z=Z;for(let t=0;t<sn&&Z===z&&!P.dead&&!S.out;t+=dt)step(dt);halt();}
 ON.add('hurt',(d,src)=>{if(S.on){const k=src?(src.t||src.key||src.name||'?'):'alan';S.dmgIn[k]=(S.dmgIn[k]||0)+d;S.taken+=d;}},-900,'bot739');
 ON.add('hit',(e,s,d)=>{if(S.on)S.dmgOut+=d;},-900,'bot739');
 ON.add('kill',e=>{if(!S.on)return;Z.kills739=(Z.kills739||0)+1;if(S.first&&S.first.e===e)S.ttk.push([S.t-S.first.t,e.rar,e.boss?1:0]);},-900,'bot739');
 let R0=null;
 /* gir → (yükleme bitince) begin */
 function gir(f,o={}){document.querySelectorAll('.modal').forEach(x=>x.remove());try{modalClose();closePanel();}catch(_){}P.dead=false;gear();tree();P.hp=ST.maxHp;enterFloor(f,o.seed==null?7*f+3:o.seed);}
 function begin(f,o={}){
  document.querySelectorAll('.modal').forEach(x=>x.remove());try{modalClose();closePanel();}catch(_){}
  Object.assign(S,{on:1,t:0,goal:null,tgt:null,first:null,stuck:0,out:0,idle:0,dmgIn:{},dmgOut:0,taken:0,ttk:[],err:[],roll:0,flask:0,think:0,skip:null,atla:0,duz:0,sad:null,sadT:0,w:null,ar:null,pin:[]});
  P.dead=false;P.hp=ST.maxHp;P.fl[0]=Math.max(P.fl[0],3);P.fl[1]=Math.max(P.fl[1],3);
  const n=live().length;S.need=o.temiz?1e9:Math.ceil(n*(o.oran==null?.6:o.oran));Z.kills739=0;
  R0={kat:f,ad:Z.name,dusman:n,lvl:P.lvl,xp:P.xp,gold:P.gold,x:P.x,z:P.z};return n;}
 function done(){return S.out||P.dead||Z.floor!==R0.kat;}
 function tick(sn){const x=P.x,z=P.z,k=Z.kills739||0,h=S.dmgOut;sim(sn);
  if(!done()&&Math.hypot(P.x-x,P.z-z)<.6&&k===(Z.kills739||0)&&h===S.dmgOut)S.stuck+=sn;else S.stuck=0;
  /* 8 sn kımıldamadıysa yeri not düş ve yol üstünde üç hücre ilerlet; üç kez olursa kat 'takıldı' sayılır */
  if(!done()&&S.stuck>=8&&S.pin.length<3){S.pin.push([+P.x.toFixed(1),+P.z.toFixed(1),S.goal?(S.goal.kind||S.goal.name||'?'):'hedefsiz',{teh:danger(P.x,P.z),dur:BOON_OPEN?1:0,kart:[...document.querySelectorAll('.modal,[data-dur],#boonO')].filter(x=>x.getClientRects().length&&getComputedStyle(x).visibility!=='hidden').map(x=>x.id||x.className).join().slice(0,60),kip:MODE,pt:PRD715.S&&PRD715.bad(P.x,P.z)?1:0,u:S.goal?+dist(P.x,P.z,S.goal.x,S.goal.z).toFixed(1):0}]);const g=S.goal;let q=null;if(g){spread(Math.floor(P.x),Math.floor(P.z));const R1=route(g.x,g.z);q=R1&&R1[Math.min(R1.length-1,3)];}if(!q){const f=freeSpot(Z,P.x+R(-2,2),P.z+R(-2,2));q=[f.x,f.z];}P.x=q[0];P.z=q[1];S.stuck=0;S.skip=null;S.duz=!S.duz;}
  return done()||S.stuck>=20;}
 function end(){S.on=0;halt();const med=a=>{a=a.slice().sort((x,y)=>x-y);return a.length?+a[a.length>>1].toFixed(1):0;};
  const top=Object.entries(S.dmgIn).sort((a,b)=>b[1]-a[1]).slice(0,3).map(([k,v])=>k+':'+Math.round(v/ST.maxHp*100)+'%');
  const r={kat:R0.kat,ad:R0.ad,sinif:P.cls,sonuc:P.dead?'öldü':S.out?'geçti':S.stuck>=20?'takıldı':'süre bitti',sn:Math.round(S.t),lvl:R0.lvl,lvl2:P.lvl,dusman:R0.dusman,olen:Z.kills739||0,ttk:med(S.ttk.filter(x=>x[1]<2&&!x[2]).map(x=>x[0])),ttkSeckin:med(S.ttk.filter(x=>x[1]>=2&&!x[2]).map(x=>x[0])),ttkPatron:med(S.ttk.filter(x=>x[2]).map(x=>x[0])),
   atla:S.atla,alinan:+(S.taken/ST.maxHp).toFixed(2),kaynak:top.join(' '),altin:P.gold-R0.gold,yer:[+P.x.toFixed(1),+P.z.toFixed(1)],hata:S.err.slice()};if(S.pin.length)r.sikisma=S.pin.slice();
  if(r.sonuc==='takıldı')r.hedef=S.goal?[S.goal.key||S.goal.kind||S.goal.name,+S.goal.x.toFixed(1),+S.goal.z.toFixed(1)]:null;
  return r;}
 return{S,gir,begin,tick,end,sim,step,live,halt,spread,near,done,get base(){return R0;}};
})():null;
/* Botun 6. katta bulduğu hata: 672 cadı eteğinin gölgelendiricisini aynı malzemeye ikinci kez ekleyebiliyor ("lag672 redefinition") ve etek çizilmiyordu.
   Kopyalanan malzeme yamayı zaten taşıyabilir; bu yüzden tekrar, derleme anında ayıklanır. Kapatma: ?c739=0 */
if(typeof etek672==='function'&&acik710(739)){const _e=etek672,U='uniform vec3 lag672;\n',B=/\{float e6=[^\n]*\n?/g;etek672=function(K){const m=K&&K.s&&K.s.getObjectByName('kg_base'),M=m&&(Array.isArray(m.material)?m.material[0]:m.material),v=M&&M.version,r=_e.apply(this,arguments);
 if(M&&M.version!==v){const f=M.onBeforeCompile;M.onBeforeCompile=function(s,x){f.call(this,s,x);const p=s.vertexShader.split(U);if(p.length>2){let n=0;s.vertexShader=U+p.join('').replace(B,q=>n++?'':q);}};}return r;};}
/* Botun 50. katta bulduğu hata: vuruşla patron ölünce ya da evre değişince düşman mermileri döngünün ortasında temizleniyor, döngü artık olmayan mermiyi silmeye kalkıyordu ("reading 'm'"). */
if(typeof killProj==='function'&&acik710(739)){const _k=killProj;killProj=function(i){return PROJ[i]?_k.apply(this,arguments):undefined;};}
