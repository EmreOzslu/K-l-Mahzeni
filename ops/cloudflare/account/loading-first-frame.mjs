export function patchCoveredFirstFrame043(s){
 const old=`   try{if(MODE==='play'||MODE==='ship176')render();}catch(e){console.warn('Zone first covered frame',e);}
   q.ready=true;status(q,'Bölge hazır','Area ready');waitVisible(q,ticket);`;
 const next=`   try{if(MODE==='play'||MODE==='ship176')render();}
   catch(e){
    q.drawRetry043=(q.drawRetry043||0)+1;
    if(q.drawRetry043<3){
     status(q,'İlk kare yeniden hazırlanıyor…','Retrying the first frame…');
     requestAnimationFrame(()=>{if(job===q&&ticket===q.ticket&&visible())finish(q);});
    }else{
     console.warn('Zone first covered frame failed after retries',e);retire(q,false);
     msg(T16('Bölge çizilemedi. Görüntü ayarını düşürüp tekrar dene.','Could not draw the area. Try lowering your graphics settings.'));
    }
    return;
   }
   q.ready=true;status(q,'Bölge hazır','Area ready');waitVisible(q,ticket);`;
 if(s.split(next).length===2&&!s.includes(old))return s;
 if(s.split(old).length!==2)throw Error('P043 covered-frame hook changed');
 return s.replace(old,next);
}
