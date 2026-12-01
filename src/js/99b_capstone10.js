/* ================= 1.0.6+ · Süper hareketler → yüksek bedelli nihai sınıf becerileri (Lv 24/28/32/36/40). #sabar çubuğu, kumanda süper çarkı (#sarad),
   5–9 tuşları ve kombo ile otomatik tetikleme kalktı; hareketlerin animasyon/efekt/sesi (SA_ARCH) aynen korunur ================= */
const CAP10={ok:0,pre:{sovalye:'s_',cadi:'c_',avci:'a_',rahip:'r_',arbalet:'b_'},lv:[24,28,32,36,40],
 ic:{dash:'dash',leap:'leap',spin:'whirl',nova:'circle',vortex:'whirl',chain:'bolt',rain:'rain',blink:'dash',lances:'cone',meteor:'fire'},
 el:{sovalye:'fire',cadi:'light',avci:'phys',rahip:'phys',arbalet:'fire'},
 d:{dash:'Hedefe doğru delip geçen bir atılış; yol üstündeki her şeyi biçer.',leap:'Havaya sıçrar ve geniş bir alanı ezerek yere iner.',spin:'Dönen bir kılıç fırtınası, sonunda güçlü bir savuruş.',nova:'Üç halka hâlinde genişleyen bir patlama dalgası.',
  vortex:'Düşmanları içine çeken ve öğüten bir girdap.',chain:'Hedeften hedefe sekerek 8 düşmana kadar vuran zincir.',rain:'Geniş bir alana yağan yıkım.',blink:'En yakın düşmanın arkasına geçip ağır bir darbe vurur.',lances:'Yelpaze biçiminde yedi delici mızrak/ok.',meteor:'İleri bir noktaya altı kez yağan patlama.'}};
/* süper listesi yalnız nihai beceri kullanılırken görünür → eski çubuk/çark/otomatik kombo kendiliğinden boş kalır */
{const _sl=saList;saList=function(){return CAP10.ok?_sl.apply(this,arguments):[];};}
saRing=function(){};try{const el=document.getElementById('sarad');if(el)el.remove();}catch(e){}
(function(){const st=document.createElement('style');st.textContent='#sabar,#sarad{display:none!important}';document.head.appendChild(st);})();
for(const cls in CAP10.pre){const L=(SAM[cls]||[]);const C=CLASSES[cls];if(!C)continue;L.forEach((a,i)=>{const[arch,n,glyph,col,k,cd]=a;const key=CAP10.pre[cls]+'cap'+i+'10';if(SKILLS[key])return;
 SKILLS[key]={n,lvl:CAP10.lv[i]||40,el:CAP10.el[cls]||'phys',a:'cap10',ic:CAP10.ic[arch]||'buff',cost:45+i*5,cd:Math.max(10,Math.min(16,cd+4)),mult:k*.6,tags:cls==='cadi'||cls==='rahip'?['spell','area']:['attack','area'],p:{},anim:null,cap10:{cls,i},
  d:`Nihai beceri · ${CAP10.d[arch]||''} Yüksek ${C.res||'kaynak'} bedeli.`};
 if(!C.sk.includes(key))C.sk.push(key);});}
{const _us=useSkill;useSkill=function(idx){const key=P&&P.load?P.load[idx]:null;const sk=key&&SKILLS[key];if(!sk||sk.a!=='cap10')return _us.apply(this,arguments);
 if(P.dead||P.roll>0||!Z||Z.kind==='town'||P.busy>0||P.whirl||P.leap||P.dashS||(P.ail&&P.ail.frozen>0))return false;if((P.cds[key]||0)>0)return false;
 const L=SAM[P.cls]||[];const i=sk.cap10.cls===P.cls?sk.cap10.i:-1;if(i<0||!L[i])return false;
 let s;try{s=skillInst(key);}catch(e){s={cost:sk.cost};}if(!payCost(s.cost||sk.cost)){if(P.noMana<=0){msg((ST.bloodMagic?'Can':CLASSES[P.cls].res)+' yetmiyor');P.noMana=1.5;}return false;}
 P.cds[key]=sk.cd*(1-Math.min(.4,(ST.cdr||0)/100));P.cdMax[key]=P.cds[key];P.busy=.4;
 CAP10.ok=1;try{SACD[i]=0;saCast(i);SACD[i]=0;}catch(e){console.warn('cap10',e);}finally{CAP10.ok=0;}return true;};}
