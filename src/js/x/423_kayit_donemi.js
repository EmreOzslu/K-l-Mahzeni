/* 423 · Pause legacy save sync in the new local-only epoch. Existing
   network/auth files, legacy saves and old cloud destinations are unchanged.
   No migration requests are sent, and no previous cloud document is removed. */
{
 const msg423=(tr,en)=>text173(tr,en);
 const note=()=>msg423('Yeni dönemde kayıtlar bu cihazda. Eski bulut yedekleri ayrı tutuluyor.','This save epoch is local. Legacy cloud backups are kept separate.');
 CL.auto=false;CL.tok='';CL.gid='';CL.busy=false;
 clSave=()=>{};
 clUp=async()=>{clSt(note());};
 clDown=async()=>{clSt(note());};
 cloudHTML=()=>'<div class="sub">☁ '+msg423('Bulut kayıtları','Cloud saves')+'</div><div class="clw"><small>'+note()+'</small></div>';
 clearTimeout(ACC.qt);ACC.qt=0;ACC.q={};
 accPut=async()=>{};
 accPutMeta=async()=>{};
 accQueue=()=>{};
 accFlushQ=async()=>{};
 accSync=async()=>{ACC.last=Date.now();ACC.st=note();accUI();};
}
