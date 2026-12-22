"""V9-B22 B24 · firestore.rules sınaması, gerçek Firestore öykünücüsünde (sunucunun kendi kural motoru).
Öykünücü: java -jar cloud-firestore-emulator.jar --host 127.0.0.1 --port 8099 --rules firestore.rules
Adres KM_FS ile verilir; yoksa sınama atlanır (çıkış 0)."""
import sys, threading, time, urllib.request
from ad734_kural_ortak import H, K, http, fv
bad = 0
def ok(c, m):
    global bad; print(('✔ ' if c else '✘ ') + m); bad += not c
try: urllib.request.urlopen(f'http://{H}/', timeout=3)
except Exception: print('Öykünücü yok, atlandı:', H); sys.exit(0)
w = int((time.time() / 86400 + 3) // 7); z = str(time.time_ns())
def hafta(u, belge=None, hf=None, **k):
    o = dict(uid=u, n='Vael', c='avci', l=20, kat=3, s=300, ol=50, w=w); o['p'] = 3000 + 100 + 600; o.update(k)
    return http('POST', f'/weekly/{hf or w}/r?documentId={belge or u}', fv(o), u)[0]
A, B, C = 'a' + z, 'b' + z, 'c' + z
ok(hafta(A) == 200, 'haftalık: geçerli deneme yazılır')
ok(hafta(A) in (403, 409) and http('PATCH', f'/weekly/{w}/r/{A}', fv({'p': 1}), A)[0] == 403 and http('DELETE', f'/weekly/{w}/r/{A}', None, A)[0] == 403, 'haftalık: ikinci deneme, değiştirme ve silme reddedilir')
S = {'uydurma puan': dict(p=9999), 'başka hesap': dict(uid='x'), 'eski hafta': dict(w=w - 1), 'çok hızlı': dict(s=10, p=3000 + 100 + 890), 'fazla alan': dict(ek=1), 'dördüncü kat': dict(kat=4, p=4100)}
ok(all(hafta(B, **v) == 403 for v in S.values()) and hafta(B, hf=w - 1) == 403 and hafta(B, belge=C) == 403, 'haftalık: ' + ', '.join(S) + ' reddedilir')
def ilan(i, u, **k): return http('POST', ':commit', {'writes': [{'update': {'name': K.split('/v1/')[1] + '/market/' + i, **fv({**dict(uid=u, n='V', it='{}', p=100, st='open', b='', t=1), **k})}, 'currentDocument': {'exists': False}}]}, u)[0]
def gec(i, u, up, **k): return http('POST', ':commit', {'writes': [{'update': {'name': K.split('/v1/')[1] + '/market/' + i, **fv(k)}, 'updateMask': {'fieldPaths': list(k)}, 'currentDocument': {'updateTime': up}}]}, u)[0]
up = lambda i: http('GET', '/market/' + i, None, A)[1]['updateTime']
i = 'i' + z
ok(ilan(i, A) == 200 and ilan(i, A) != 200 and ilan(i, B) != 200, 'pazar: aynı eşya ikinci kez ilan edilemez')
ok(ilan(i + 'x', B, uid=A) == 403 and ilan(i + 'y', B, st='sold') == 403 and ilan(i + 'q', B, p=0) == 403, 'pazar: başkası adına, satılmış ya da bedava ilan reddedilir')
ok(gec(i, A, up(i), st='sold', b=A) == 403 and gec(i, B, up(i), st='sold', b=C) == 403 and gec(i, B, up(i), p=1) == 403 and gec(i, B, up(i), st='back') == 403 and gec(i, A, up(i), st='paid') == 403, 'pazar: kendi ilanını alma, fiyat değiştirme, başkasının ilanını çekme, satılmadan para alma reddedilir')
u = up(i); R = {}; T = [threading.Thread(target=lambda q=q: R.__setitem__(q, gec(i, q, u, st='sold', b=q))) for q in (B, C) + tuple(f'd{n}{z}' for n in range(6))]
[t.start() for t in T]; [t.join() for t in T]
ok(sum(v == 200 for v in R.values()) == 1, f'pazar: aynı anda 8 alıcıdan yalnız biri alır {sorted(R.values())}')
ok(gec(i, B, up(i), st='paid') == 403 and gec(i, A, up(i), st='paid') == 200 and gec(i, A, up(i), st='open') == 403 and http('DELETE', '/market/' + i, None, A)[0] == 403, 'pazar: parayı yalnız satıcı bir kez alır, belge silinmez')
ok(http('GET', '/market/' + i)[0] == 403, 'pazar: girişsiz okunamaz')
print('✔ kurallar temiz' if not bad else f'✘ {bad} hata'); sys.exit(1 if bad else 0)
