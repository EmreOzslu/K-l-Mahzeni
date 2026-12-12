/* UYARI265 · V8-06 · Ortak uyarı dili: element rengi + tehlikeli yakın dövüş hazırlık parıltısı
 (1) Yer uyarıları (tele, şekil dili 217'de) artık elemente göre tek sözlükten renk alır: fiziksel kor kırmızı, ateş turuncu,
     soğuk buz mavisi, yıldırım soluk beyaz-sarı. Şekil ne yapacağını, renk neyin geleceğini söyler. Element yoksa eski renk kalır.
 (2) Yakın dövüş vuruşları bugüne kadar habersiz geliyordu. Yalnız TEHLİKELİ olanlarda (patron, elit ya da vuruşu canının %12'si
     ve üstü) düşmanın başında hazırlık parıltısı belirir; parıltı tam vuruş anında en parlak noktaya varır ve söner. Böylece
     "son anda sıyrıl" okunabilir olur, sıradan sürü vuruşları ekranı kirletmez.
 Kapatma: SET.uyari265=false. Havuzlu 6 sprite: ek çizim çağrısı en çok 6, kare başına ayırma yok. LOW'da yalnız patron/elit. */
const UYR265={z:null,pal:{phys:0xff3a2a,fire:0xff7a22,cold:0x6cc8ff,light:0xfff2b0},pool:[],live:[],melee:null,v:0};
function on265(){return typeof SET!=='undefined'&&SET.uyari265!==false;}
{const _t=tele;tele=function(o){try{if(o&&o.own==='e'&&on265()&&o.el&&UYR265.pal[o.el]!=null)o.col=UYR265.pal[o.el];}catch(e){}return _t.apply(this,arguments);};}
function spr265(){const P0=UYR265.pool;for(const s of P0)if(!s.userData.on)return s;if(P0.length>=6||typeof VT==='undefined'||!VT.star_06)return null;
 const s=new THREE.Sprite(new THREE.SpriteMaterial({map:VT.star_06,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,depthTest:false}));s.renderOrder=8;s.visible=false;s.userData.on=0;scene.add(s);P0.push(s);return s;}
function danger265(e){if(e.boss||e.rar>=2)return true;if(LOW)return false;const mh=(typeof ST!=='undefined'&&ST.maxHp)||100;return (e.dmg||0)>=mh*.12;}
XTICK.push(dt=>{if(UYR265.z!==Z){UYR265.z=Z;for(const s of UYR265.pool){s.userData.on=0;s.userData.e=null;s.visible=false;}}
 if(!on265()||!Z||Z.kind==='town'||!P||MODE!=='play')return;const L=Z.enemies;
 for(let i=0;i<L.length;i++){const e=L[i];if(!e.act){if(e.g265)e.g265=0;continue;}if(e.g265||e.dead)continue;e.g265=1;
  const ai=e.d&&e.d.ai;if(ai==='ranged'||ai==='summoner'||ai==='exploder')continue;if(Math.abs(e.x-P.x)+Math.abs(e.z-P.z)>14||!danger265(e))continue;
  const hz=e.aff&&e.aff.includes('hiz')?1.35:1,wind=(e.actDur||.6)*(e.hitAt||.55)/hz;if(!(wind>.12))continue;const s=spr265();if(!s)continue;
  s.userData.on=1;s.userData.e=e;s.userData.t=0;s.userData.w=wind;s.userData.h=1.55*((e.d&&e.d.sc)||1)*(e.boss?1.25:1);s.material.color.setHex(UYR265.pal[e.d&&e.d.el]||0xffe6b0);s.visible=true;}
 for(const s of UYR265.pool){if(!s.userData.on)continue;const u=s.userData,e=u.e;u.t+=dt;const k=u.t/u.w;
  if(!e||e.dead||!e.act||k>1.15){u.on=0;u.e=null;s.visible=false;continue;}
  s.position.set(e.x,u.h,e.z);const a=k<1?k*k:Math.max(0,1-(k-1)/.15);s.material.opacity=Math.min(1,a*1.1);s.scale.setScalar((.35+k*.55)*(e.boss?1.6:1.1));s.material.rotation=u.t*3;}});
