export function patchRestRetreat18(source){
 const first='function restExitCard(z){';
 const controls='  u.querySelector(\'.restTabs457\').onclick=e=>';
 const output='  h=restExitCard(Z)+h;';
 for(const a of [first,controls,output])if(source.split(a).length!==2)throw new Error('Rest choice anchor changed');
 if(!source.includes("if (!window.__kmVerifiedSaveScope) throw new Error('Missing verified save scope');"))throw new Error('Rest choice is for guarded web beta');
 const code=`// 18 · Offer the normal route and the native safe return in the real fourth-floor refuge.
let ashRestStamped18=null;
function ashRestChoice18(){
 const z=Z,p=P,s=z?.safe268,x=z?.exitIt;
 return !!(p&&!p.dead&&MODE==='play'&&realFloor(z)&&z.act===0&&z.floor===4&&z.ff===4&&
  !z.boss&&!z.mid&&!z.lordArena&&!z.prolog10&&!PANEL&&!NET.on&&!NET.cosm&&!NET.tg&&!LOADCARD297.paused()&&!PWARP&&
  DIN457.on()&&DIN457.st===2&&DIN457.station===s&&s&&DIN457.room()===s&&!DIN457.near()&&
  p.lastHit>=.2&&s.tas457&&s.tas&&z.inter.some(t=>t.kind==='rest457'&&!t.used&&!t.hidden&&
   t.x===s.tas.x&&t.z===s.tas.y&&Math.hypot(p.x-t.x,p.z-t.z)<t.r)&&
  DZ===z&&x?.kind==='portal'&&x.pk==='exit'&&!x.hidden&&!x.used&&z.inter.includes(x)&&
  !lordExitBlocked46(z,x)&&!p.ashFiveClaim&&!(p.tpCast>0)&&!(p.tpBack>0));
}
function ashRestChoiceMarkup18(){
 ashRestStamped18=null;
 if(!ashRestChoice18())return '';
 ashRestStamped18={owner:P,zone:Z,station:DIN457.station};
 const copy=T16('Mahzen 5’teki ilk zafer bir üretim malzemesi seçtirir. Kaleye dönersen aldıkların sende kalır; portal açılırken hareket etme.','First victory on Depth 5 lets you choose a crafting material. Returning keeps what you gathered; stand still while the portal opens.');
 const streak=on267()&&DRN267.seri>=2?T16('Kaleye dönüş iniş serisini bitirir.','Returning ends your descent streak.'):'';
 return \`<div class="cd" data-ash-rest-choice18><span class="ic" aria-hidden="true">◇</span><div class="tx"><b>\${T16('Bir kat daha?','One floor further?')}</b><p>\${copy}</p>\${streak?\`<p>\${streak}</p>\`:''}<button class="btn sm" type="button" data-ash-rest-retreat18>\${T16('Kaleye dön','Return to the keep')}</button></div></div>\`;
}
`;
 const bind=`  u.querySelector('.restBody457').addEventListener('click',e=>{
   const b=e.target.closest('button[data-ash-rest-retreat18]');
   if(!b||!u.classList.contains('on')||DIN457.tab!=='tip'||!ashRestChoice18())return;
   const a=ashRestStamped18;if(!a||a.owner!==P||a.zone!==Z||a.station!==DIN457.station||!b.isConnected)return;
   b.disabled=true;ashRestStamped18=null;DIN457.rise(true);townPortal();
  });
`;
 return source.replace(first,()=>code+first).replace(controls,()=>bind+controls)
  .replace(output,()=>output.replace('restExitCard(Z)+h','restExitCard(Z)+ashRestChoiceMarkup18()+h'));
}
