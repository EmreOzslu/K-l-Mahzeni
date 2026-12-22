/* ================= Alfa 1.8 · (1) yerdeki ateşler: düz turuncu koniler → repo dokusu (fx_ember_0), toplamsal karışım
   (2) dokusuz kutu yapılar: renk tonuna göre repo dokusu (kuru taş / yaşlı taş / yaşlı tahta)
   (3) vuruş efektleri: vuruş cinsine göre şekil (kesik, darbe halkası, delici iz, mermi patlaması, büyü çemberi, girdap, yıldırım),
       elemente göre renk, saydamlık %30 artırılmış. Yalnız hafif malzeme ve sprite; kare başına yeni tarama yok. ================= */
const FX18={last:0,budget:[]};
/* (1) alev: yalnız bir kez değiştirilir (userData.f18); renk korunur, doku toplamsal (additive) karışır */
function fireMat18(col){return new THREE.MeshBasicMaterial({map:pbr('fx_ember_0','diff'),color:col,transparent:true,opacity:.95,depthWrite:false,blending:THREE.AdditiveBlending});}
function fire18(){if(!Z||!Z.anim)return;for(const a of Z.anim){const o=a&&a.o;if(!o||a.t!=='flame'||o.userData.f18||!o.material||o.material.map)continue;o.userData.f18=1;o.material=fireMat18(o.material.color?o.material.color.clone():new THREE.Color(0xff8a3a));}}
/* (2) dokusuz kutular: yalnız düz/çok az renkli kutu biçimli malzemeler; parlayan küreler, düzlemler ve saydamlar hariç */
function structTex18(c){const mx=Math.max(c.r,c.g,c.b),mn=Math.min(c.r,c.g,c.b),sat=mx>0?(mx-mn)/mx:0,lum=.3*c.r+.59*c.g+.11*c.b;const warm=c.r>c.b+.05&&c.r>=c.g;
 if(sat<.35)return lum<.12?'dark_rock':'old_stone_wall';if(warm&&lum<.35)return 'old_planks_02';return null;}
function struct18(){if(!Z||!Z.group)return;Z.group.traverse(o=>{if(!o.isMesh||!o.geometry||o.geometry.type!=='BoxGeometry')return;const m=o.material;if(!m||Array.isArray(m)||m.map||m.transparent||m.userData.s18||!m.color||!/Basic/.test(m.type))return;
 const n=structTex18(m.color);if(!n)return;m.userData.s18=1;m.map=pbr(n,'diff');const lum=.3*m.color.r+.59*m.color.g+.11*m.color.b;m.color.multiplyScalar(clamp(.42/Math.max(.05,lum),1,4));m.needsUpdate=true;});}
/* (3) vuruş efektleri */
/* fps25: tavan FPS yöneticisi kademesine bağlı; filter yerine baştan kırpma (çağrı başına yeni dizi yok) */const FXB18=[150,120,70,40,25,15];function fxBudget18(){const t=performance.now(),B=FX18.budget;let i=0;while(i<B.length&&t-B[i]>=900)i++;if(i)B.splice(0,i);const cap=FXB18[typeof FGOV!=='undefined'?Math.min(5,FGOV.lv|0):0];if(B.length>cap)return false;B.push(t);return true;}
function hitSpr18(k,col,x,y,z,size,life,op,flat,rot){const o2=Math.min(1,op*1.3)*(flat?GROUND_IMPACT_OPACITY:1)*(k==='scorch_02'?SURFACE_HAZE276:1);const m=new THREE.Mesh(VPL,vMat(k,col,o2));
 if(flat){m.rotation.x=-Math.PI/2;m.position.set(x,.07,z);}else{m.position.set(x,y,z);m.rotation.y=rot||0;}m.renderOrder=7;m.scale.setScalar(size*.3);
 addFx(m,life,(q,kk)=>{q.scale.setScalar(size*(.3+easeOut(Math.min(1,kk*2.2))*.7));q.material.opacity=o2*(1-kk*kk);});return m;}
function hitFx18(e,s,o){if(LOW&&chance(.5))return;if(!fxBudget18())return;const sk=s.sk||{},tags=sk.tags||[],a=sk.a||'',p=s.p||{};
 let el='phys',best=0;for(const k of ELS){const v=(s.pk&&s.pk[k])||0;if(v>best){best=v;el=k;}}
 const col=new THREE.Color(ELC[el]||'#f2ece0').getHex();
 const fx=o&&o.fx!=null?o.fx:P.x,fz=o&&o.fz!=null?o.fz:P.z,dx=e.x-fx,dz=e.z-fz,ang=Math.atan2(dx,dz);
 const crit=!!(o&&o.crit);const size=clamp(.8+(p.r||1.5)*.2,.9,2.2)*(crit?1.3:1)*1.8;
 let kind;
 if(tags.includes('projectile')||a==='proj'||a==='chain')kind='proj';
 else if(tags.includes('melee')){if(a==='leap'||a==='ground'||a==='wall'||sk.anim==='slam')kind='blunt';else if(p.line||sk.anim==='stab')kind='thrust';else kind='slash';}
 else if(a==='cone'||a==='rain')kind='swirl';
 else if(!a&&!tags.length)kind='slash';
 else kind='rune';
 if(el==='light')kind='bolt';
 if(o?.cue262&&(kind==='slash'||kind==='thrust')&&TRACE271.will(s))return;
 if(kind==='slash'){slashFx(e.x,e.z,ang,col,size*1.1,Math.random()<.5,crit?'slash_03':null);return;}
 if(kind==='blunt'){hitSpr18('light_03',col,e.x,0,e.z,size*1.4,.32,.55,1);hitSpr18('scorch_02',col,e.x,0,e.z,size*.9,.22,.5,1);return;}
 if(kind==='thrust'){hitSpr18('trace_04',col,e.x,.9,e.z,size*1.2,.2,.8,0,ang);return;}
 if(kind==='proj'){hitSpr18('circle_05',col,e.x,.9,e.z,size*.9,.26,.6,0,ang);hitSpr18('flare_01',col,e.x,.9,e.z,size*1.1,.2,.8,0,ang);return;}
 if(kind==='swirl'){hitSpr18('twirl_02',col,e.x,0,e.z,size*1.3,.34,.6,1,ang);return;}
 if(kind==='bolt'){hitSpr18('spark_05',col,e.x,.9,e.z,size*1.3,.22,.85,0,ang);return;}
 hitSpr18('magic_02',col,e.x,0,e.z,size*1.2,.36,.5,1);}
/* ---- bağlantılar ---- */
{const _dh=dealHit;dealHit=function(e,s,mult,o){const r=_dh.apply(this,arguments);try{if(r>0&&e&&s)hitFx18(e,s,o||{});}catch(err){}return r;};}
{const _sz=switchZone;switchZone=function(z){const r=_sz.apply(this,arguments);try{fire18();struct18();setTimeout(()=>{fire18();struct18();},700);}catch(err){}return r;};}
XTICK.push(dt=>{FX18.last+=dt;if(FX18.last<1.5)return;FX18.last=0;try{fire18();}catch(err){}});
