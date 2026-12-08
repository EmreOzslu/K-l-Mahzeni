/* ElevenLabs: süper hareketlere ve olaylara özel tok sesler */
(function(){const pS=(n,v,r)=>{try{if(AU.ctx&&SET.sound&&typeof playS==='function')playS(n,v,r||1);}catch(e){}};
 const SAS={dash:['el_dash',.8],leap:['el_leap',.8],spin:['el_whirl',.85],nova:['el_ultra',.8],lances:['el_spear',.8],meteor:['el_meteor',.95],blink:['el_shadow',.8],chain:['el_storm',.75],vortex:['el_pclose',.85],rain:['el_arain',.85]};
 if(typeof SA_ARCH!=='undefined')for(const k in SAS){const f=SA_ARCH[k];if(typeof f!=='function')continue;SA_ARCH[k]=function(m){pS(SAS[k][0],SAS[k][1]);if(Math.random()<.5)pS('el_warcry',.35);return f.apply(this,arguments);};}
 if(typeof salvage==='function'){const o=salvage;salvage=function(it){const n=P&&P.inv?P.inv.length:0;const r=o.apply(this,arguments);if(P&&P.inv&&P.inv.length<n)pS('el_salvage',.7);return r;};}
 if(typeof respawn==='function'){const o=respawn;respawn=function(){const r=o.apply(this,arguments);pS('el_revive',.8);return r;};}
})();
window.__ev=function(s){return eval(s);};
