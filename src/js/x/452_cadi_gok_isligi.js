/* 452 · Fırtına Cadısı / gök işliği. Yalnız yeni, adsız 0–3 çekilişleri.
   Yuva başına 5 ayrı kalıp × 10 kesim. 424'ün mevcut opak çizimini kullanır;
   tanımlama, eski taban, eşya gücü, temas ve kılıf modeli aynen korunur. */
const CADI452=(()=>{
 const slots=['armor','weapon','helm'],schools=[
  // simge, malzeme, odak türü, astar/gövde/kenar/patina/taş; zırh|odak|başlık
  ['ulve','Sedef ve kalay','Nacre and pewter','orb',[0x172f36,0x3f6a6d,0xaccbc1,0xece3c0,0x68eee0],[
   'Ulve Balıkçı Önlüğü|Köpük Çanı|Kıyı Bağı',
   'Çiy Katları|Sedef Tohumu|Midye Toka',
   'Mercan Dikişi|Saklı Gelgit|Dalgakıran Başlığı',
   'Islak Çan Örtüsü|Kalay Çanağı|Fenercinin Tülü',
   'Haliç Zırhı|Körfezin Hafızası|Yedi İnci Alınlığı',
   'Boğuk Çanların Örgüsü|Akıntı Gözesi|Mercan Tarak',
   'Deniz Fenerinin Derisi|Kurşun İnci|Kör Kaptanın Mührü',
   'İnci Sağanağı|Batığın Kalbi|Dalgaların Kulağı',
   'Boğulan Sarayın Hırkası|Son Şamandıra|Sular Altındaki Taç',
   'Ufku Yutan Gelgit|Ulve’nin İç Denizi|Derinlik Hükmü']],
  ['keld','Kırağı camı ve nikel','Rime glass and nickel','wand',[0x20283b,0x506686,0x92bcd9,0xe6fafa,0x88d9ff],[
   'Keld Yünlüğü|Ayaz Kıymığı|Kırç Bandı',
   'Donuk Dikiş|Göl İğnesi|Kuzey Tokası',
   'Çığcı Postu|Saçak Buzu|Sırça Kaşlık',
   'Kırık Buzul|Mavi Neşter|Çentikli Kristal',
   'Buz Yatağı Zırhı|Kışın Oyuğu|Kar Feneri',
   'Cam Kırığı Kaftanı|Keskin Yankı|Şeffaf Kavis',
   'Kırağı Omuzluğu|Donan Nefes|Dik Buzun Çatısı',
   'Kışın Omurgası|Geceyi Delen Sırça|Yıldız Buzu Tacı',
   'Durgun Çığın Cübbesi|Zaman Kıskacı|Hareketsiz Hale',
   'Keld’in Son Kışı|Kutup Yarığı|Bin Yılın Ayazı']],
  ['ymra','Kararmış bakır ve mine','Blackened copper and enamel','staff',[0x281a20,0x71402e,0xc57b45,0xffd6a1,0xff742e],[
   'Ymra Keçesi|Köz Çubuğu|Bakır Saç Örgüsü',
   'Kırık Pota Önlüğü|Yanık Damar|Sönük Fitil',
   'Kav İşlemeli Gömlek|Kül İbriği|Çıra Sepeti',
   'Kızıl Sır Dökümü|Kor Feneri|Ateşçi Alınlığı',
   'Yanan Mine|Fırın Gözü|Kıvılcım Tepeliği',
   'Cüruf Omuzluğu|Ocağın Dili|Kül Şamdanı',
   'Bakır Kanatlar|Köz Kafesi|Ateş Kemeri',
   'Yanardağ Yüreği|Uyanık Pota|Alevin Üç Pençesi',
   'Kızıl Sürgün Zırhı|Güneşin Külü|Kuşatılmış Şafak',
   'Közlere Hükmeden|Ymra’nın Son Alevi|Erimiş Ufuk']],
  ['velk','İsli gümüş ve çuha','Smoked silver and broadcloth','staff',[0x282338,0x5e516f,0xb09bb3,0xe4d6b8,0xb996fc],[
   'Velk Kısa Pelerini|Yel Kargısı|Tüy Bandı',
   'Yolgeçen Hırkası|Mor Budak|Serçe İğnesi',
   'Göçmen Tüyü|Rüzgâr Mekiği|Gece Ezgisi',
   'Çapraz Kanat|Hortum Kamışı|Bakıcı Tülü',
   'Şahin Astarı|Yitik Yuva|Doğu Tüyleri',
   'Duman Kanatları|Vadi Islığı|Hava Akımı Tacı',
   'Sessiz Taçkuşu|Akbabanın Gölgeliği|Süzülen Kavis',
   'Rüzgârın Sırtı|Alaca Geçit|Kuşların Sözü',
   'Bin Tüyün Yası|Boşluğun Isırığı|Gökteki İz',
   'Fırtına Göçü|Velk’in Kopuk Kanadı|Dört Yelin Tacı']],
  ['orvek','Pirinç ve lacivert taş','Brass and lapis','wand',[0x17253e,0x34466c,0xbc9857,0xf7e1a0,0x87b2ff],[
   'Orvek Yağmurluğu|Çatal Tel|Pirinç Çengel',
   'Çivili Kadife|Pusula Dili|Kırık İbre',
   'Gürültü Kuşağı|Şimşek Anahtarı|Kutup Mıhı',
   'Eğri Terazi|Lacivert Çatal|Alacakaranlık Yayı',
   'Yüklü Omuzluk|Çarpan İbre|Yön Tutmayan Taç',
   'Gök Atlası|Yıldırım Kancası|Kıvılcım Kapısı',
   'Uğultu Zırhı|Kapanmayan Devre|Kopmuş Yörünge',
   'Çifte Kutup|Gecenin Pergeli|Göğün İki Ucu',
   'Fırtına Eşiği|Yukarı Düşen Yıldız|Kırılan Meridyen',
   'Orvek’in Gök Kafesi|Sessiz Yıldırım|Göğü Bölen Taç']]
 ];
 const registry=[],byId=new Map(),types={wand:[1,4],staff:[2,3],orb:[0]};
 for(let f=0;f<schools.length;f++){
  const [family,tr,en,m,colors,rows]=schools[f];
  for(let j=0;j<10;j++)rows[j].split('|').forEach((name,i)=>{
   const slot=slots[i],il=10*(j+1),id='cadi-'+family+'-'+slot+'-'+il;
   const q=Object.freeze({id,cls:'cadi',slot,il,name,family,f,m:i===1?m:null,material:tr});
   registry.push(q);byId.set(id,q);
  });
 }
 Object.freeze(registry);
 // İlave RNG çağrısı yok. 222, özel havuzlar ve standart kalıpların bir bölümü bütünüyle eski kalır.
 function eligible(it){
  return it?.kind==='gear'&&Number.isFinite(it.il)&&it.il>=10&&Number.isInteger(it.rar)&&it.rar>=0&&it.rar<=3&&
   !it.km222&&!it.uid&&!it.set&&!it.setId&&!it.fate&&!it.bound&&!it.chase&&!it.myth&&!it.shop47&&
   !it.quest&&(!it.cls||it.cls==='cadi')&&
   (it.slot==='armor'||it.slot==='helm'||(it.slot==='weapon'&&it.cls==='cadi'&&Object.prototype.hasOwnProperty.call(types,it.m)));
 }
 function read(it){
  if(!it?.cadi452||it.unid||!eligible(it))return;
  const q=byId.get(it.cadi452);
  return q&&q.slot===it.slot&&it.il>=q.il&&(!q.m||q.m===it.m)?q:undefined;
 }
 const gear=makeGear,chase=makeChase,mythic=makeMythic;
 let named=0;
 makeChase=function(){named++;try{return chase.apply(this,arguments);}finally{named--;}};
 makeMythic=function(){named++;try{return mythic.apply(this,arguments);}finally{named--;}};
 makeGear=function(){
  const it=gear.apply(this,arguments);
  if(named||P?.cls!=='cadi'||!eligible(it)||it.lock||it.cadi452||!Number.isSafeInteger(it.id))return it;
  let h=Math.imul(it.id^0x58a912d,0x9e3779b1);
  h=Math.imul(h^(h>>>16),0x7feb352d);h=(h^(h>>>15))>>>0;
  if((h&3)===0)return it;
  const j=Math.min(9,Math.floor(it.il/10)-1),i=slots.indexOf(it.slot);
  const family=i===1?types[it.m][(h>>>8)%types[it.m].length]:(h>>>8)%5;
  it.cadi452=registry[30*family+3*j+i].id;
  return it;
 };
 // The rolled and crafted names remain on the item. The design has its own readable catalogue line.
 const oldTip=tip424,icon=iconSVG;
 tip424=function(it){
  const html=oldTip.apply(this,arguments),q=read(it);
  if(!q)return html;
  const s=schools[q.f];
  return html+'<div class="bs"><b>'+esc(q.name)+'</b> · '+T16(s[1],s[2])+'</div>';
 };
 const signs=['M-5 -1Q0 -8 5 -1Q2 -2 0 5Q-2 -2 -5 -1Z','M0 -6L3 0L0 5L-3 0Z',
  'M0 5L-4 1L-2 -5L0 -1L3 -4L4 2Z','M-4 4L-1 -3L6 -5L2 -1L5 -1L0 2Z','M3 -6L-1 0H3L-4 6L-1 2H-4Z'];
 const outlines={armor:'M1 6L8 3L12 6L16 3L23 6L21 12L18 10L17 20L12 22L7 20L6 10L3 12Z',
  helm:'M3 18L4 8L8 5L12 3L16 5L20 8L21 18L17 21L16 14L12 17L8 14L7 21Z',
  wand:'M9 17L5 13L9 13L17 3L21 7L11 15L11 19L4 22Z',
  staff:'M3 22L14 8L11 4L16 6L20 2L22 7L17 10L5 22Z',
  orb:'M4 12A8 8 0 1 1 20 12A8 8 0 1 1 4 12Z'};
 iconSVG=function(it){
  const q=read(it);if(!q)return icon.apply(this,arguments);
  const c=schools[q.f][4],key=q.m||q.slot,focus=q.m&&q.m!=='orb';
  const d=focus?'16 8':key==='helm'?'12 10':'12 12';
  const cuts=q.il/10;let marks='';
  for(let j=0;j<cuts;j++){
   const x=j<5?3+j*2:21-(j-5)*2;marks+='M'+x+' 2v1.6';
  }
  return '<svg viewBox="0 0 24 24"><path d="'+outlines[key]+'" fill="#'+c[1].toString(16)+'" stroke="#'+c[2].toString(16)+'" />'+
   '<path transform="translate('+d+')" d="'+signs[q.f]+'" fill="#'+c[4].toString(16)+'" stroke="#'+c[0].toString(16)+'" stroke-width=".7"/>'+
   '<path d="'+marks+'" stroke="currentColor" stroke-width="1.2"/></svg>';
 };
 // Local-space geometry. A line is a continuous four-sided raised seam, not a glow sprite.
 // Normalized byte colors and two-weight binds keep the cache small on phones.
 const colors=schools.map(s=>s[4].map(c=>new THREE.Color(c).convertSRGBToLinear()));
 const dims=[ // wing span, lift, pendant length, number of ribs
  [.56,.56,.32,1],[.64,.58,.45,1],[.62,.74,.49,2],[.75,.68,.56,2],[.76,.82,.65,3],
  [.84,.79,.78,3],[.82,.92,.76,4],[.92,.88,.89,4],[.96,1,.93,5],[1,1.12,1,5]
 ];
 function make(q,rar,ref){
  const concept=typeof finish495==='function'?finish495(q,rar,ref,GEAR223.rows.cadi):null;if(concept)return concept;
  const f=q.f,n=q.il/10,[span,rise,train,ribs]=dims[n-1],metal=rar>1?2:1;
  const weapon=!!q.m,barrel=weapon&&q.m!=='orb',bone=ref.skeleton?.bones;
  const index=name=>bone?.findIndex(o=>o.name===name)??-1;
  const base=index(q.slot==='armor'?'spine_03':'head'),spine=index('spine_01');
  if(!weapon&&base<0)return null;
  const pos=[],rgb=[],joints=[],weights=[],ix=[],pal=colors[f];
  const a=barrel?(q.m==='staff'?.83:.56):0,C=Math.cos(a),S=Math.sin(a);
  let joint=base,amount=0;
  function at(x,y,z,t,gain){
   const v=pos.length/3,c=pal[t];
   if(barrel)pos.push(C*x-S*z,S*x+C*z,y);else pos.push(x,y,z);
   const v0=gain*255;
   rgb.push(Math.min(255,Math.round(c.r*v0)),Math.min(255,Math.round(c.g*v0)),Math.min(255,Math.round(c.b*v0)));
   if(!weapon){
    joints.push(base,joint<0?base:joint,0,0);weights.push(255-amount,amount,0,0);
   }
   return v;
  }
  function pin(x,y,z,dx,dy,w,hue,depth=w*.75){
   const h=Math.hypot(dx,dy),u=-dy*w/h,v=dx*w/h,X=x+dx*.46,Y=y+dy*.46;
   const b=at(x,y,z,0,1);at(x+dx,y+dy,z,3,1);
   at(X+u,Y+v,z,hue,.70);at(X-u,Y-v,z,hue,1);at(X,Y,z+depth,hue,1.28);at(X,Y,z-depth,0,.8);
   for(let i=0;i<2;i++)for(let j=2;j<4;j++)for(let k=4;k<6;k++){
    if((i+j+k)&1)ix.push(b+i,b+j,b+k);else ix.push(b+i,b+k,b+j);
   }
  }
  function rail(track,z,w,hue){
   let b;
   for(let i=0;i<track.length;i++){
    const [x,y]=track[i],p=track[Math.max(0,i-1)],t=track[Math.min(track.length-1,i+1)];
    const dx=t[0]-p[0],dy=t[1]-p[1],h=w/Math.hypot(dx,dy),u=-dy*h,v=dx*h;
    const c=at(x+u,y+v,z,hue,.74);
    at(x,y,z+w,hue,1.27);at(x-u,y-v,z,hue,1);at(x,y,z-w,0,.76);
    if(!i)ix.push(c,c+1,c+2,c,c+2,c+3);
    else for(let j=0;j<4;j++){
     const k=(j+1)%4;
     ix.push(b+j,c+j,c+k,b+j,c+k,b+k);
    }
    b=c;
   }
   ix.push(b,b+2,b+1,b,b+3,b+2);
  }
  // Five schools: tide bell, stepped glacier, brazier with a free coal,
  // swept feather, open lightning conductor. Different negative spaces in each.
  function mark(x,y,z,w,h,sign){
   const X=t=>x+w*sign*t,Y=t=>y+h*t,r=Math.min(w,h)*.087;
   const leaf=(a,b,c,d,size,col)=>pin(X(a),Y(b),z,w*sign*(c-a),h*(d-b),r*size,col);
   const line=(p,breadth=1,t=2)=>rail(p.map(([u,v])=>[X(u),Y(v)]),z,r*breadth,t);
   if(f===0){
    line([[-.9,.13],[-.64,.31],[-.48,.73],[0,1],[.48,.73],[.64,.31],[.9,.13]],1.12,metal);
    line([[-.9,.13],[-.47,.21],[0,.26],[.47,.21],[.9,.13]],.83,3);
    leaf(0,.52,0,-.22,1.85,4);
    if(n>=4)for(const s of [-1,1])leaf(.44*s,.22,.58*s,-.17,1.1,2);
    if(n>=8)line([[-.77,.42],[-.52,.86],[0,1.16],[.52,.86],[.77,.42]],.53,3);
   }else if(f===1){
    leaf(0,-.08,.09,1.2,2.72,4);
    for(const s of [-1,1]){
     leaf(0,.10,.69*s,s>0?.84:.64,2,metal);
     if(n>=3)leaf(.05*s,.19,.98*s,.33,1.35,3);
     if(n>=6)line([[s*.36,.02],[s*.36,.26],[s*.72,.26],[s*.72,.6]],.72);
    }
   }else if(f===2){
    line([[-.77,.86],[-.88,.48],[-.59,.1],[0,-.09],[.59,.1],[.88,.48],[.77,.86]],1.5,1);
    leaf(-.21,.19,.28,.94,2.76,4);
    leaf(.32,.17,.49,.59,1.38,2);
    line([[-.76,.29],[0,.10],[.76,.29]],.74,3);
    if(n>=5)for(const s of [-1,1])leaf(.88*s,.47,1.07*s,1.02,1.45,2);
    if(n>=9)leaf(.16,.83,-.22,1.3,1.48,3);
   }else if(f===3){
    line([[-.78,-.12],[-.17,.34],[.34,.61],[1,1.03]],.93,3);
    for(let k=0;k<ribs+1;k++){
     const j=k/(ribs+1);
     leaf(-.73+1.5*j,-.08+.97*j,.38+.78*j,.06+.84*j,1.43,k%2?2:1);
    }
    leaf(-.35,.24,-.37,.89,2.33,4);
    if(n>=6)leaf(-.64,.14,-.93,.71,1.6,metal);
   }else{
    for(const s of [-1,1]){
     line([[0,.05],[s*.62,.05],[s*.93,.45],[s*.59,1.03],[s*.22,.86]],1.18,metal);
     if(n>=5)leaf(.83*s,.34,1.13*s,.94,1.33,3);
    }
    line([[.22,1],[-.17,.56],[.19,.56],[-.22,-.01]],.82,4);
    if(n>=8)leaf(0,.98,0,1.33,1.6,4);
   }
  }
  // Rarity is a second construction axis. Socket, bezel, then a raised bridge.
  function inset(x,y,z,w){
   pin(x,y-w,z,0,2*w,w*.68,rar?4:2);
   if(rar>=1)pin(x-w,y,z-w*.22,2*w,0,w*.35,3);
   if(rar>=2)rail([[x-w,y],[x,y+w*1.4],[x+w,y],[x,y-w*1.4],[x-w,y]],z,w*.19,2);
   if(rar>=3)for(const s of [-1,1])pin(x+s*w,y,z,.5*s*w,1.74*w,.31*w,3);
  }
  if(q.slot==='armor'){
   // Coordinates measured on kg_armor. Neck, face and raised hands remain clear.
   const y=GEAR223.rows.cadi[1];
   for(const s of [-1,1]){
    joint=index(s<0?'upperarm_r':'upperarm_l');amount=58;
    const x=.177*s;
    pin(.075*s,y-.024,.092,s*(.086+.127*span),.09*rise,.052,1,.062);
    mark(x+s*.037,y+.014,.079,.118*span,.138*rise,s);
    for(let j=0;j<ribs;j++)pin(x,y-.015-j*.028,.126,.142*s*span,-(.053+.021*j)*train,.024,j%2?metal:1);
    if(n>=4)rail([[x,y-.064],[x+.067*s,y-.082],[x+.112*s,y-.061]],.14,.009,2);
    if(n>=7)pin(.143*s,y-.007,-.084,.155*s*span,.169*rise,.031,metal);
    if(n>=9)pin(.18*s,y+.022,-.089,.081*s,.162*rise,.026,4);
    joint=base;amount=0;
    pin(.178*s,y+.009,.153,-.178*s,-.111,.023,metal);
    if(n>=2)pin(.134*s,y-.038,.168,-.134*s,-.123,.016,2);
    if(n>=5)rail([[.115*s,y-.15],[.085*s,y-.18],[0,y-.225]],.186,.01,metal);
    if(n===10)pin(.085*s,y-.19,.19,-.066*s,-.123,.021,3);
   }
   inset(0,y-.116,.205,.037+.009*rise);
   joint=spine;amount=130;
   pin(0,y-.164,.185,0,-.205*train,.024+.024*span,1);
   if(n>=3)inset(0,y-.17-.18*train,.175,.018+.008*span);
   if(n>=6)for(const s of [-1,1])pin(0,1.067,.173,.126*s,.059*span,.021,2);
   if(n>=8)inset(0,1.07,.18,.025);
  }else if(q.slot==='helm'){
   const y=GEAR223.rows.cadi[2]+.057;
   // Hairline across the brow, crown above it, no plate over the eyes.
   for(const s of [-1,1]){
    pin(0,y,.146,.11*s,.022,.015,metal,.014);
    pin(.086*s,y-.01,.069,.018*s,.078,.021,1,.063);
    mark(.099*s,y+.017,.067,.068*span,.119*rise,s);
    if(n>=2)pin(.109*s,y+.008,.071,.015*s,-.081*train,.014,2);
    if(n>=4)pin(.082*s,y+.018,.051,.052*s,.132*rise,.023,metal);
    if(n>=6)rail([[.022*s,y+.058],[.081*s,y+.103],[.119*s,y+.091]],.038,.009,2);
    if(n>=7)pin(.112*s,y-.026,.058,.044*s,-.098*train,.012,4);
    if(n>=9)pin(.06*s,y+.045,-.04,.148*s,.158*rise,.023,3);
   }
   inset(0,y+.008,.157,.018+.012*rise);
   if(n>=3)pin(0,y+.017,.14,0,.095*rise,.016,metal);
   if(n>=5)mark(0,y+.058,.107,.055*span,.086*rise,1);
   if(n>=8)rail([[-.107,y+.071],[0,y+.145*rise],[.107,y+.071]],-.047,.008,2);
   if(n===10)pin(0,y+.11,.068,0,.123,.026,4);
  }else if(q.m==='orb'){
   // The existing orb stays in its own hand. A segmented instrument surrounds it.
   const x=.16+.054*span,y=.065,z=.16;
   for(const s of [-1,1]){
    const arc=[];
    for(let k=0;k<=8;k++){
     const t=(k/8-.5)*(2.18+.62*rise);arc.push([s*x*Math.cos(t),y+x*Math.sin(t)]);
    }
    rail(arc,z,.009+.005*span,metal);
    for(let j=0;j<ribs;j++){
     const a=(j-(ribs-1)*.5)*.34;
     pin(s*x*Math.cos(a),y+x*Math.sin(a),z,.044*s*span,.034*train,.012,j%2?2:3);
    }
    if(n>=4)pin(s*x*.42,y-x*.88,z,-s*x*.35,-.056*train,.015,2);
    if(n>=6)mark(s*x*.94,y,z,.046*span,.079*rise,s);
    if(n>=8)pin(s*x*.66,y+x*.69,z,.071*s,.073*rise,.016,4);
   }
   mark(0,y+x*.57,z,.129*span,.119*rise,1);
   inset(0,y-x,z,.018+.016*rise);
   if(n>=7)inset(0,y+x,z,.021);
   if(n===10)pin(0,y-x-.024,z,0,-.063,.023,3);
  }else{
   // Weapon frames follow local +Z. Keep the original focus, grip, trail and hit probe.
   const staff=q.m==='staff',y=staff?.715:.253,h=staff?.252:.176,w=staff?.189:.143;
   pin(0,.083,0,0,y-.068,staff?.039:.029,1);
   for(let i=0;i<ribs;i++)pin(-.045,.124+i*(y-.142)/5,0,.09,0,.009,i%2?2:metal);
   mark(0,y,0,w*span,h*rise,1);
   inset(0,y-.013,.026,staff?.036:.026);
   for(const s of [-1,1]){
    pin(0,y-.086,0,s*w*span,.098,.016,metal);
    if(n>=3)pin(0,y-.07,.018,.075*s,-(staff?.131:.047)*train,.014,2);
    if(n>=5)pin(s*w*span*.75,y+.032,0,s*.032,.093*rise,.012,3);
    if(n>=7)mark(s*w*span*.66,y-.078,0,.039,.04,s);
    if(n>=9)pin(s*w*span*.91,y+.026,0,.052*s,-.106,.013,2);
   }
   if(n>=2)inset(0,staff?.34:.154,.033,.017);
   if(n>=4&&staff)pin(0,-.102,0,0,-.188,.037,metal);
   if(n>=6)rail([[-w*span,y+.033],[0,y-.064],[w*span,y+.033]],.021,.009,2);
   if(n>=8)inset(0,y+.086,.033,.025);
   if(n===10)mark(0,y+h*.67,0,.075,.065,-1);
  }
  const g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
  g.setAttribute('color',new THREE.Uint8BufferAttribute(rgb,3,true));
  if(!weapon){
   g.setAttribute('skinIndex',new THREE.Uint16BufferAttribute(joints,4));
   g.setAttribute('skinWeight',new THREE.Uint8BufferAttribute(weights,4,true));
  }
  g.setIndex(ix);g.computeVertexNormals();g.computeBoundingSphere();return g;
 }
 // One owner, one opaque existing mesh per slot. Original 424 geometry and
 // material are returned on unequip, identification change or tier change.
 const cache=new Map(),states=new WeakMap();
 const metalness=[.27,.28,.54,.33,.59],roughness=[.66,.54,.61,.77,.52];
 let nextSeed=0x45203a11,pulseItem=null,pulseZone=null,start=-Infinity;
 function glow(){
  return !LOW&&FGOV.lv<2&&!SET.nf12&&FX13.on&&+SET.impact>0&&!KOR182.reduce.matches;
 }
 ON.add('hit',(e,s,dmg,crit,o)=>{
  if(!o?.local272||s?.cosm||!(dmg>0)||!P||P.dead||P.cls!=='cadi'||Z?.kind!=='dungeon'||
   NET.cosm||NET.tg||e.pvp!=null||!glow())return;
  const it=P.eq?.weapon;
  if(!read(it)||(it===pulseItem&&pulseZone===Z&&T>=start&&T-start<.19))return;
  pulseItem=it;pulseZone=Z;start=T;
 },-3,'cadi452');
 function pulse(f,t){
  if(t<0||t>=1)return 0;
  const s=1-t;
  if(f===0)return 4*t*s;
  if(f===1)return s*s;
  if(f===2)return s*(.77+.23*Math.cos(t*13));
  if(f===3)return Math.sin(Math.PI*t)*s;
  return s*Math.max(0,Math.cos(t*10));
 }
 function fit(K,slot,it){
  const m=K.finish424?.[slot];if(!m)return;
  let st=states.get(m);
  const q=m.visible&&it?.slot===slot&&read(it),rar=it?.rar;
  if(!q){
   if(st?.q){
    if(m.geometry===st.g)m.geometry=st.stock;
    m.material=st.plain;st.q=null;st.g=null;
   }
   return;
  }
  if(!st||st.q!==q||st.rar!==rar||m.geometry!==st.g){
   const ref=q.m?m.parent:K.parts['kg_'+slot];
   if(!ref)return;
   const key=q.id+':'+rar;
   let g=cache.get(key);
   // THREE also allocates random UUIDs. Isolate those from the loot stream.
   if(!g){
    g=seeded(nextSeed++,()=>make(q,rar,ref));
    if(!g)return;
    cache.set(key,g);
   }
   if(!st){
    const mat=seeded(nextSeed++,()=>new THREE.MeshStandardMaterial({
     vertexColors:true,flatShading:true,side:THREE.DoubleSide,emissiveIntensity:0
    }));
    st={mat,plain:m.material};states.set(m,st);
   }
   if(m.geometry!==st.g)st.stock=m.geometry;
   const a=st.mat,f=q.f;
   a.metalness=metalness[f]+rar*.056;
   a.roughness=roughness[f]-rar*.049;
   a.emissive.copy(colors[f][4]);a.emissiveIntensity=0;
   st.q=q;st.rar=rar;st.g=m.geometry=g;m.material=a;
  }
  if(q.m){
   const u=(T-start)/.19;
   st.mat.emissiveIntensity=it===pulseItem&&Z===pulseZone&&u>=0&&u<1&&glow()?
    (.115+.025*rar+.0007*q.il)*pulse(q.f,u):0;
  }
 }
 const prior=eq170;
 eq170=function(r,K){
  const v=prior.apply(this,arguments);
  if(r.kgc==='cadi'&&K.finish424){
   const E=MODE==='play'&&P?.rig===r&&P.cls==='cadi'?P.eq:null;
   fit(K,'armor',E?.armor);fit(K,'weapon',E?.weapon);fit(K,'helm',E?.helm);
  }
  return v;
 };
 return Object.freeze({registry,read,preview:make});
})();
