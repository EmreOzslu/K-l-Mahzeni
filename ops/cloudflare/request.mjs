const limit=1024;
const json=(result,status=200)=>new Response(JSON.stringify(result),{status,headers:{"Content-Type":"application/json; charset=utf-8","Cache-Control":"no-store","X-Content-Type-Options":"nosniff"}});
export default {
  async fetch(request,env) {
    const url=new URL(request.url);
    if(url.pathname==='/request/ready'&&request.method==='GET'){
      try{await env.ASKS.prepare('SELECT 1 FROM access_requests LIMIT 1').first();
       return new Response('ready',{headers:{'Cache-Control':'no-store'}});}
      catch{return new Response('unavailable',{status:503,headers:{'Cache-Control':'no-store'}});}
    }
    if(url.pathname!=='/request') return env.ASSETS.fetch(request);
    if(request.method!=='POST') return json({accepted:false},405);
    if(request.headers.get('origin')!==url.origin) return json({accepted:false},403);
    if(!/^application\/x-www-form-urlencoded(?:;|$)/i.test(request.headers.get('content-type')??''))return json({accepted:false},415);
    if(Number(request.headers.get('content-length')||0)>limit || !request.body)return json({accepted:false},413);
    const reader=request.body.getReader();
    const chunks=[]; let size=0;
    try {
      while(true){const {done,value}=await reader.read();if(done)break;size+=value.byteLength;if(size>limit){await reader.cancel();return json({accepted:false},413);}chunks.push(value);}
    } catch {return json({accepted:false},400);}
    const bytes=new Uint8Array(size);let offset=0;for(const chunk of chunks){bytes.set(chunk,offset);offset+=chunk.byteLength;}
    const input=new URLSearchParams(new TextDecoder().decode(bytes));
    const email=(input.get('email')||'').trim().toLowerCase();
    if(input.get('extra'))return json({accepted:true},202);
    if(input.getAll('email').length!==1||email.length>254||!/^[-.!#$%&'*+/=?^_`{|}~a-z0-9]+@[a-z0-9](?:[a-z0-9-]*[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]*[a-z0-9])?)+$/.test(email))return json({accepted:false},400);
    if(!env.ASKS)return json({accepted:false},503);
    try {
      const r=await env.ASKS.prepare("INSERT INTO access_requests(email) SELECT ?1 WHERE (SELECT COUNT(*) FROM access_requests WHERE created_at >= unixepoch()-86400)<300 ON CONFLICT(email) DO NOTHING").bind(email).run();
      if(!r.success)return json({accepted:false},503);
      if(r.meta?.changes===0 && !await env.ASKS.prepare("SELECT 1 FROM access_requests WHERE email=?").bind(email).first()) return json({accepted:false},429);
    } catch {return json({accepted:false},503);}
    return json({accepted:true},202);
  }
};
