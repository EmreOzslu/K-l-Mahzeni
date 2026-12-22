"""ad734 ortak: öykünücü adresi, imzasız belirteç, REST çağrısı."""
import base64, json, os, sys, threading, time, urllib.request
H = os.environ.get('KM_FS', '127.0.0.1:8099'); K = f'http://{H}/v1/projects/kul-mahzeni/databases/(default)/documents'
urllib.request.install_opener(urllib.request.build_opener(urllib.request.ProxyHandler({})))
def tok(u):
    b = lambda o: base64.urlsafe_b64encode(json.dumps(o).encode()).rstrip(b'=').decode()
    n = int(time.time()); return b({'alg': 'none', 'typ': 'JWT'}) + '.' + b({'sub': u, 'user_id': u, 'iat': n, 'exp': n + 3600, 'aud': 'kul-mahzeni', 'iss': 'https://securetoken.google.com/kul-mahzeni', 'firebase': {'sign_in_provider': 'password'}}) + '.'
def http(m, p, b=None, u=None):
    r = urllib.request.Request(K + p, json.dumps(b).encode() if b is not None else None, {'Content-Type': 'application/json', **({'Authorization': 'Bearer ' + tok(u)} if u else {})}, method=m)
    try:
        with urllib.request.urlopen(r, timeout=20) as x: return x.status, json.loads(x.read() or b'{}')
    except urllib.error.HTTPError as e: return e.code, {}
def fv(o): return {'fields': {k: ({'integerValue': str(v)} if isinstance(v, int) else {'stringValue': v}) for k, v in o.items()}}
