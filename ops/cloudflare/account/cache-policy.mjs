// Protected static bytes may be retained privately, but every reuse must revalidate
// through the Worker identity/allowlist gate (including content-addressed files).
// This saves transfer bytes via ETag/304 without an expired or revoked session
// being able to reuse a fresh year-long cached response.
const GAME=/^\/game-[0-9a-f]{16}\.(?:js|css)$/;
export function cacheControl(pathname,status){
 if(![200,206,304].includes(status))return 'private, no-store';
 return GAME.test(pathname)||pathname.startsWith('/assets/')?'private, no-cache':'private, no-store';
}
export function cacheVary(headers){
 const v=(headers.get('Vary')||'').split(',').map(x=>x.trim()).filter(Boolean);
 if(v.includes('*'))return;
 for(const key of ['Cookie','CF-Access-Jwt-Assertion'])if(!v.some(x=>x.toLowerCase()===key.toLowerCase()))v.push(key);
 headers.set('Vary',v.join(', '));
}
