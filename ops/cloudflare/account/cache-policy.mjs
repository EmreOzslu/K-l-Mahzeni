// Browser caching for authenticated files. Every request still passes the identity gate first; "private" keeps
// shared caches out. Only names that contain their own content hash are immutable. Other assets are stored but
// revalidated, so an unchanged file costs a 304 instead of a full download. Everything else stays no-store.
const HASHED=/^\/(?:game-[0-9a-f]{16}\.(?:js|css)|assets\/(?:snd\/[0-9a-f]{16}\.mp3|ui\/gomulu\/[0-9a-f]{16}\.webp|season\/packed\/s1_[a-z]+-[0-9a-f]{12}\.webp))$/;
export function cacheControl(pathname,status){
 if(![200,206,304].includes(status))return 'private, no-store';
 if(HASHED.test(pathname))return 'private, max-age=31536000, immutable';
 return pathname.startsWith('/assets/')?'private, no-cache':'private, no-store';
}
