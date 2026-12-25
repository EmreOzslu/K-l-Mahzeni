/* Şehir ve zindan adları için 126'nın mevcut 300 ms ölçüm turunu kullan.
   Görünmez etiketin de kutusu ölçülebilir; kadraj değiştiğinde yeniden açılır. */
const hudZones162=['plate','mmw','info','ml17','bMenu26','ctx','hgm','f0','f1',
 'oH','oM','s0','s1','s2','s3','s4','sR','sT','tut25','gl14','xqt','reh96'];
function labelBoxes162(zone,player,doc){
 const labels=[],blocked=[],hide=[];
 if(!zone.labels||!zone.labels.length)return labels;
 for(const id of hudZones162){
  const el=doc.getElementById(id);
  if(!el)continue;
  const r=el.getBoundingClientRect();
  if(r.width&&r.height)blocked.push(r);
 }
 for(const label of zone.labels){
  const el=label.el;
  if(!el||!el.isConnected||el.style.display==='none')continue;
  const box=el.getBoundingClientRect();
  if(!box.width)continue;
  let covered=box.top<1||box.bottom>innerHeight||box.left<1||box.right>innerWidth-1;
  for(const r of blocked)if(ov126(box,r,-4)){covered=true;break;}
  if(covered!==el.classList.contains('covered162'))hide.push(el);
  if(!covered)labels.push([label,el,box,Math.hypot(label.x-player.x,label.z-player.z)]);
 }
 for(const el of hide)el.classList.toggle('covered162');
 return labels;
}
