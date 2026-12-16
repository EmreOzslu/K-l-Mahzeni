import {readFileSync} from 'node:fs';

// Only the closed-beta build includes this presentation layer.
export function brorestTitle(html){
 const read=name=>readFileSync(new URL('./brorest-'+name,import.meta.url),'utf8');
 const server=/<span id="kmBrorest"[^>]*>SUNUCU · BROREST<\/span>/g;
 const ready="if(roomLabel)document.getElementById('startO').appendChild(roomLabel);";
 if([...html.matchAll(server)].length!==1||html.split(ready).length!==2||html.includes('id="ashEntry"')){
  throw Error('Brorest title hooks changed');
 }
 return html.replace('</head>',()=>'<link rel="preload" as="image" href="assets/ui/brorest-fener.webp"><style id="ashTitleStyle">'+read('title.css')+'</style><style id="ashPanelStyle">'+read('panels.css')+'</style></head>')
  .replace(server,()=>read('entry.html')+'<span id="kmBrorest">SUNUCU · BROREST</span>')
  .replace(ready,()=>ready+'\n'+read('title.js'));
}
