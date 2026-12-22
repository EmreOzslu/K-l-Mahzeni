(()=>{'use strict';
 const $=id=>document.getElementById(id), engine=AshBrief.create(ASH_MODULES);
 let last=null;
 const prompt=$('prompt'), out=$('out'), state=$('state');
 const status=t=>state.textContent=t;
 for(const m of engine.modules()){
  const el=document.createElement('li');el.textContent=m.id+' · '+m.note;$('catalog').append(el);
 }
 $('run').onclick=()=>{try{last=engine.route(prompt.value);out.value=AshBrief.brief(last);status(last.stats.matched+' modül eşleşti.');}catch(e){last=null;out.value='';status(e.message);}};
 $('example').onclick=()=>{prompt.value='Mahzende eski ayak sesini geri getir. Yavaş yürüyünce ayak sesi seyrekleşsin. Kasaba ve binek seslerine dokunma. Önce test et.';prompt.focus();};
 $('copy').onclick=async()=>{if(!last){status('Önce bir fiş hazırla.');return;}try{await navigator.clipboard.writeText(out.value);status('Kopyalandı.');}catch{out.focus();out.select();status('Fiş seçildi. Kopyala komutunu kullan.');}};
 $('download').onclick=()=>{if(!last){status('Önce bir fiş hazırla.');return;}const u=URL.createObjectURL(new Blob([JSON.stringify(last,null,2)],{type:'application/json'}));const a=document.createElement('a');a.download='ash-gorev-fisi.json';a.href=u;a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);};
})();