/* 1005 · Arka plan ses örneklerinde sınırlı, sıralı yükleme/çözme.
   Kritik konuşma ve müzik yolları, örneklerin içeriği ve ses seviyeleri değişmez. */
const SESQ1005={q:[],head:0,active:0,peak:0};
function queueBackgroundAudio45(job){
 return new Promise((ok,no)=>{SESQ1005.q.push({job,ok,no});pumpBackgroundAudio45();});
}
function pumpBackgroundAudio45(){
 const cap=MOBILE?4:6;
 while(SESQ1005.active<cap&&SESQ1005.head<SESQ1005.q.length){
  const item=SESQ1005.q[SESQ1005.head++];SESQ1005.active++;SESQ1005.peak=Math.max(SESQ1005.peak,SESQ1005.active);
  Promise.resolve().then(item.job).then(item.ok,item.no).finally(()=>{
   SESQ1005.active--;pumpBackgroundAudio45();
  });
 }
 if(SESQ1005.head===SESQ1005.q.length){SESQ1005.q.length=0;SESQ1005.head=0;}
}
{const native=sndDecode10;sndDecode10=function(){const owner=this,args=arguments;return queueBackgroundAudio45(()=>native.apply(owner,args));};}
