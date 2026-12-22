/* ================= 488 · Slop temizliği C1: Kat Lordlarına imza silüet =================
 Denetim #9: 32 Kat Lordu adına özgü bir beden yerine büyütülmüş standart patron rig'iyle çıkıyordu (Erimiş Gelin Asta ile
 Kemik Org Çalan aynı kukla). Her lord artık adındaki nesneyi taşır: gelin duvak ve damlayan cüruf, org çalan sırtında kemik
 borular, Midye Kral kabuk ve taç, Haç Taşıyan sırtında haç, Kör Kemancı göz bağı ve keman... Renk lordun öğesinden (L.c).
 Parçalar lord rig'inin kendi gruplarına bağlanır (dus35 add35 önbellekli geometrileri), yalnız doğuşta bir kez kurulur;
 lord odasında tek düşman olduğu için çizim çağrısı +≤10 (lord başına 3–10 parça), kare başına iş yok. Kapatma: SET.slop488=false. */
const S488={M:{},q:''};
function m488(k){const q=HIGH?'h':MID?'m':'l';if(S488.q!==q){S488.q=q;S488.M={};}if(S488.M[k])return S488.M[k];
 const D={bronz:[0x7a5a32,{m:.85,r:.4}],demir:[0x4a4642,{m:.8,r:.55}],pas:[0x6a3a22,{m:.45,r:.85}],kemik:[0xd2c6aa,{r:.75}],bez:[0x2a2420,{r:.95}],
  soluk:[0xc4bcae,{r:.6}],tahta:[0x4a3222,{r:.85}],yosun:[0x3e5634,{r:.9}],mum:[0xe4d9bc,{r:.7}]}[k];
 const m=mkMat(D[0],D[1]);m.userData.own=1;return S488.M[k]=m;}
function kor488(c){const k='k'+c;if(!S488.M[k]){S488.M[k]=new THREE.MeshBasicMaterial({color:c});S488.M[k].userData.own=1;}return S488.M[k];}
/* parça sözlüğü: (rig, kor malzemesi) · koordinatlar dus35 ile aynı (göğüs grubu, +z ön, -z sırt) */
const P488={
 tac(r,k,mt){mt=m488(mt||'bronz');add35('cyl',mt,r.head,0,.17,0,.125,.035,.125);for(let i=0;i<5;i++){const a=i/5*6.283;add35('cone',mt,r.head,Math.cos(a)*.11,.24,Math.sin(a)*.11,.022,.11,.022);}},
 duvak(r,k){add35('cone',m488('soluk'),r.head,0,-.1,-.05,.24,.62,.22);add35('cyl',m488('bronz'),r.head,0,.16,0,.13,.03,.13);},
 kukuleta(r){add35('cone',m488('bez'),r.head,0,.07,-.05,.19,.4,.18);},
 damla(r,k){for(const sd of [-1,1])for(let i=0;i<2;i++)add35('cone',k,r.chest,sd*(.2+i*.04),.58-i*.16,.11-i*.05,.022,.13-i*.03,.022,Math.PI);},
 boru(r){const b=m488('kemik');for(let i=0;i<5;i++){const h=.35+(2-Math.abs(i-2))*.18;add35('cyl',b,r.chest,(i-2)*.075,.42+h/2,-.21,.03,h,.03);}},
 zincir(r){const d=m488('demir');add35('rib',d,r.chest,0,.36,0,.27,.27,.22,Math.PI/2,0,.55);add35('rib',d,r.chest,0,.22,0,.25,.25,.2,Math.PI/2,0,-.5);},
 mum(r,k){for(const sd of [-1,1]){const x=sd*.2,y=.64,z=-.02;add35('cyl',m488('mum'),r.chest,x,y,z,.028,.13,.028);add35('cone',k,r.chest,x,y+.1,z,.016,.05,.016);}},
 can(r){const b=m488('bronz');add35('cone',b,r.chest,0,.6,-.3,.2,.32,.2,-.25);add35('sph',m488('demir'),r.chest,0,.44,-.27,.05);},
 kabuk(r){const s=m488('soluk');add35('sph',s,r.chest,0,.42,-.19,.32,.38,.13);for(let i=-1;i<=1;i++)add35('rb',m488('kemik'),r.chest,i*.1,.42,-.3,.03,.34,.03,0,0,i*.3);},
 cekic(r){const g=grp35(r.chest,.06,.36,-.23);g.rotation.z=.7;add35('cyl',m488('tahta'),g,0,0,0,.025,.9,.025);add35('rb',m488('demir'),g,0,.45,0,.22,.13,.13);},
 koruk(r){add35('rb',m488('tahta'),r.chest,0,.38,-.25,.34,.3,.12);add35('cone',m488('bronz'),r.chest,0,.15,-.27,.05,.18,.05,Math.PI);},
 kanat(r){const m=m488('bronz');[-1,1].forEach(sd=>{const w=grp35(r.chest,sd*.14,.5,-.18);w.rotation.y=sd*.5;add35('wing',m,w,0,0,0,sd*.7,.7,1);});},
 hale(r,k){add35('rib',k,r.head,0,.32,-.08,.15,.15,.15,Math.PI/2,0,0);},
 hac(r){const t=m488('tahta');add35('rb',t,r.chest,0,.52,-.23,.07,.95,.06);add35('rb',t,r.chest,0,.76,-.23,.46,.07,.06);},
 mitra(r){add35('cone',m488('soluk'),r.head,0,.3,0,.14,.4,.08);add35('cyl',m488('bronz'),r.head,0,.15,0,.13,.03,.13);},
 keman(r){add35('rb',m488('tahta'),r.handL||r.chest,0,-.06,.06,.1,.26,.04);add35('cyl',m488('tahta'),r.handR||r.chest,0,-.06,.1,.008,.45,.008,0,0,1.2);},
 bag(r){add35('rb',m488('bez'),r.head,0,.04,.11,.25,.05,.12);},
 pence(r){const d=m488('demir');for(const h of [r.handL,r.handR])if(h)for(let i=-1;i<=1;i++)add35('cone',d,h,i*.04,-.15,.04,.016,.22,.016,Math.PI);},
 muhur(r,k){add35('cyl',m488('bronz'),r.chest,0,.4,.19,.1,.025,.1,Math.PI/2);add35('cyl',k,r.chest,0,.4,.205,.05,.01,.05,Math.PI/2);},
 kitap(r){add35('rb',m488('pas'),r.chest,.22,.06,.1,.15,.2,.06,0,0,.15);add35('cyl',m488('demir'),r.chest,.18,.2,.1,.008,.2,.008,0,0,-.6);},
 kurek(r){const g=grp35(r.handR||r.chest,0,-.05,0);add35('cyl',m488('tahta'),g,0,.15,0,.022,1.5,.022);add35('rb',m488('tahta'),g,0,-.62,0,.13,.32,.025);},
 kefen(r){add35('cone',m488('bez'),r.chest,0,.12,0,.42,1.25,.36);},
 yaka(r){const b=m488('kemik');add35('rib',b,r.chest,0,.6,0,.17,.17,.17,Math.PI/2,0,0);for(let i=0;i<3;i++){const a=(i-1)*1.1;add35('cone',b,r.chest,Math.sin(a)*.17,.66,Math.cos(a)*-.14,.018,.12,.018,-.4*Math.cos(a),0,.4*Math.sin(a));}},
 levha(r){const p=m488('pas');for(const sd of [-1,1])add35('rb',p,r.chest,sd*.27,.6,0,.2,.08,.22,0,0,-sd*.35);},
 sorguc(r,k){add35('cone',k,r.head,0,.28,-.05,.04,.28,.1,-.3);},
 mangal(r,k){add35('cyl',m488('demir'),r.chest,0,.64,-.26,.14,.12,.14);add35('sph',k,r.chest,0,.71,-.26,.1,.05,.1);},
 buhurdan(r,k){const h=r.handR||r.chest;add35('cyl',m488('demir'),h,0,-.17,0,.006,.22,.006);add35('sph',m488('bronz'),h,0,-.31,0,.07);add35('sph',k,h,0,-.27,0,.035);},
 yosuntac(r,k){P488.tac(r,k,'yosun');}};
/* ad → imza (sıra önemli: özel olan önce) */
const LS488=[[/gölge/,['mitra','kefen']],[/çan kule/,['can','kefen']],[/tırnak/,['pence','kukuleta']],[/zincir/,['zincir','kukuleta']],[/mum yiyen/,['mum','yaka']],
 [/reis/,['tac','levha']],[/keman/,['keman','bag']],[/annesi/,['kefen','kukuleta']],[/mühür/,['muhur','levha']],[/katip/,['kitap','yaka']],[/çan/,['can','damla']],
 [/gelin/,['duvak','damla']],[/kayık/,['kurek','kukuleta']],[/rahibe/,['kukuleta','muhur']],[/midye|kral/,['kabuk','tac']],[/koro|korist/,['yaka','kukuleta','mum']],
 [/yosun/,['yosuntac','damla']],[/piskopos/,['mitra','zincir']],[/örs|çekiç/,['cekic','levha']],[/cüruf/,['damla','kukuleta']],[/pas /,['levha','sorguc']],
 [/körük/,['koruk','levha']],[/melek/,['kanat','hale']],[/ocak/,['mangal','levha']],[/mezmur|vaiz/,['kitap','yaka']],[/haç/,['hac','kukuleta']],
 [/ayin/,['buhurdan','kukuleta']],[/org /,['boru','yaka']]];
function imza488(L){const n=(L.n||'').toLocaleLowerCase('tr-TR')+' ';for(const[re,p]of LS488)if(re.test(n))return p;return ['levha','sorguc'];}
function giydir488(e){const r=e.rig,L=e.lord;if(!r||!L||r.sig488||!r.chest||!r.head||typeof add35!=='function')return;r.sig488=1;
 const k=kor488(L.c||0xff6a20);for(const p of imza488(L)){try{P488[p](r,k);}catch(err){console.warn('488',p,err);}}}
{const _ls488=lordSpawn;lordSpawn=function(z){const v=_ls488.apply(this,arguments);try{if(SET.slop488!==false){const e=z&&z.lord&&z.lord.e;if(e&&!e.dead)giydir488(e);}}catch(err){console.warn('488',err);}return v;};}
