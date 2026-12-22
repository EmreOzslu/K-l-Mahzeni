export function patchTrapLesson023(s){
 function once(a,b){const i=s.indexOf(a);if(i<0||s.indexOf(a,i+1)>=0)throw Error('P023 trap anchor '+a.slice(0,100));s=s.slice(0,i)+b+s.slice(i+a.length);}
 once("if(o.own==='e'){if(!(o.src&&o.src.dead&&o.cancelOnDeath)&&teleHits(o,P.x,P.z)",
      "if(o.own==='e'){if(!o.practice023&&!(o.src&&o.src.dead&&o.cancelOnDeath)&&teleHits(o,P.x,P.z)");
 once("  const host=!guestNet();for(const t of p.traps){t.t-=st;if(t.t>0)continue;t.t=3.4;const me=dist(P.x,P.z,t.x,t.y)<14;if(!me&&!(host&&near(t.x,t.y,14)))continue;const fire=t.k==='izgara';",
 `  const host=!guestNet(),lesson023=z.floor===3&&realFloor(z)&&!NET.on&&!z.boss&&!z.pvp;
  if(lesson023&&z.trapDemo023&&!z.tele.includes(z.trapDemo023)){z.trapDemo023=null;z.trapTaught023=true;}
  for(const t of p.traps){t.t-=st;if(t.t>0)continue;t.t=3.4;
   const dist023=dist(P.x,P.z,t.x,t.y),me=dist023<14;
   if(!me&&!(host&&near(t.x,t.y,14)))continue;
   const preview023=lesson023&&!z.trapTaught023;
   if(preview023&&(z.trapDemo023||dist023>5||!losClear(P.x,P.z,t.x,t.y))){t.t=.22;continue;}
   const fire=t.k==='izgara';`);
 once("   if(host)o.onRes=()=>{if(Z!==z)return;const s=uS();",
 `   if(preview023){
    // A short visual rehearsal, using the same footprint as the real trap.
    // The resolver must explicitly ignore damage; zero alone is not enough.
    o.practice023=true;o.dmg=0;o.el='';o.delay=1.08;o.col=0x9ad4cb;o.net=0;
    o.onRes=()=>{if(z.trapDemo023===o){z.trapDemo023=null;z.trapTaught023=true;}};
    try{tele(o);z.trapDemo023=o;}catch(e){z.trapDemo023=null;z.trapTaught023=true;}
    continue;
   }
   if(host)o.onRes=()=>{if(Z!==z)return;const s=uS();`);
 return s;
}
