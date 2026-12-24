// Moves large inline scripts and styles to root-level, content-addressed files (game-<sha256/16>.js|css).
// The page keeps document order: classic, parser-blocking scripts run exactly where the inline block stood.
// Root level matters: relative asset URLs in the stylesheet keep resolving to /assets.
import {createHash} from 'node:crypto';
export const LIMIT=50000;
// A page fetched during a rollout can name a file the edge does not have yet: retry once a minute, never loop.
const RETRY="var k='km_split_retry',n=Date.now();try{if(n-(+sessionStorage.getItem(k)||0)<60000)return;sessionStorage.setItem(k,n)}catch(e){return}setTimeout(function(){location.reload()},2500)";
export function splitPage(html,limit=LIMIT){
 const files=new Map();
 const add=(text,ext)=>{const name='game-'+createHash('sha256').update(text).digest('hex').slice(0,16)+'.'+ext;files.set(name,text);return name;};
 let out='',at=0;
 // Raw-text elements end at the first closing tag, so a sequential scan cannot start inside a script body.
 const open=/<(script|style)>/g;let m;
 while((m=open.exec(html))){
  const from=m.index+m[0].length,to=html.indexOf('</'+m[1]+'>',from);if(to<0)throw Error('Unclosed '+m[1]);
  const text=html.slice(from,to),end=to+m[1].length+3;
  if(text.length>=limit){
   out+=html.slice(at,m.index)+(m[1]==='script'?`<script src="/${add(text,'js')}" onerror="${RETRY}"></script>`:`<link rel="stylesheet" href="/${add(text,'css')}" onerror="${RETRY}">`);
   at=end;
  }
  open.lastIndex=end;
 }
 return {html:out+html.slice(at),files};
}
