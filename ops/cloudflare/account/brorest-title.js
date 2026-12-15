/* Decorate the existing title once. Save refreshes keep their original controls. */
{
 const root=document.getElementById('startO'), shell=root.querySelector('.fr5w');
 if(shell){
  const en=LANG12==='en';
  const season=shell.querySelector('#s1title');
  if(season)shell.append(season);
  const motto=shell.querySelector('.fr5tag');
  motto?.replaceChildren(document.createElement('span'),en?'A TALE OF DESCENT':'BİR İNİŞ HİKÂYESİ',document.createElement('span'));
  const version=shell.querySelector('.fr5ver');
  const notes=document.createElement('button');
  notes.type='button';notes.className='ashNotes';
  notes.textContent=en?'Patch notes':'Yenilikler';
  notes.onclick=()=>document.getElementById('kmver')?.click();
  version?.replaceChildren(notes,en?'Closed Beta 1':KMLBL);
  if(en&&roomLabel)roomLabel.textContent='SERVER · BROREST';
 }
}
