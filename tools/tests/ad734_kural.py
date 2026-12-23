"""V10 C5 legacy Firestore routes must deny direct reads/writes.
Real emulator only: java -jar cloud-firestore-emulator.jar --host 127.0.0.1
 --port 8099 --project_id kul-mahzeni --rules firestore.rules
KM_FS=127.0.0.1:8099 python3 tools/tests/ad734_kural.py
A missing emulator is failure, not a skipped pass. Never targets live services.
"""
import json, re, sys, threading, time, urllib.request, urllib.error
from ad734_kural_ortak import H, K, http, fv
if not re.fullmatch(r'127\.0\.0\.1:[1-9]\d{0,4}', H):
    raise SystemExit('Only local 127.0.0.1 Firestore emulator allowed')
try: urllib.request.urlopen(f'http://{H}/', timeout=3)
except Exception as e: raise SystemExit(f'Emulator missing; NOT PASSED ({e})')
z=str(time.time_ns()); A='a'+z; B='b'+z; w=int((time.time()/86400+3)//7); bad=0
def ok(c,m):
    global bad;print(('✔ ' if c else '✘ ')+m);bad+=not c
# Emulator administrator setup only, no real credentials or data. Prove old
# historical docs cannot be read/mutated even if they already exist.
def admin(method,path,body=None):
    req=urllib.request.Request(K+path,json.dumps(body).encode() if body is not None else None,{'Content-Type':'application/json','Authorization':'Bearer owner'},method=method)
    try:
        with urllib.request.urlopen(req,timeout=20) as res:return res.status,json.loads(res.read() or b'{}')
    except urllib.error.HTTPError as e:return e.code,{}
legacy_market=dict(uid=A,n='Legacy Test',it='{}',p=100,st='open',b='',t=1)
legacy_weekly=dict(uid=A,n='Legacy Test',c='sovalye',l=20,p=3700,kat=3,s=300,ol=50,w=w)
M='market_'+z; W=f'/weekly/{w}/r/{A}'; path=f'/market/{M}'
ok(admin('POST',f'/market?documentId={M}',fv(legacy_market))[0]==200 and admin('POST',f'/weekly/{w}/r?documentId={A}',fv(legacy_weekly))[0]==200,'legacy documents seeded in isolated emulator')
ok(all(http('GET',p,None,u)[0]==403 for p in (path,W) for u in (None,A,B)),'legacy market and weekly reads denied (including old verified-looking result)')
ok(all(http('GET',p,None,u)[0]==403 for p in ('/market',f'/weekly/{w}/r') for u in (None,A,B)),'legacy collection reads denied')
market_name=K.split('/v1/')[1]+'/market/'+M
up=admin('GET',path)[1]['updateTime']
def write(user,fields):
    return http('POST',':commit',{'writes':[{'update':{'name':market_name,**fv(fields)},'updateMask':{'fieldPaths':list(fields)},'currentDocument':{'updateTime':up}}]},user)[0]
ok(http('POST',f'/market?documentId=new_{z}',fv(legacy_market),A)[0]==403,'authenticated client cannot fabricate a listing or ownership')
R={}; buyers=[B]+[f'b{i}{z}' for i in range(7)]; threads=[threading.Thread(target=lambda u=u:R.__setitem__(u,write(u,dict(st='sold',b=u)))) for u in buyers]
[t.start() for t in threads];[t.join() for t in threads]
ok(len(R)==8 and set(R.values())=={403},'8 concurrent direct purchases all rejected')
ok(write(A,dict(st='back'))==403 and write(A,dict(st='paid'))==403 and http('DELETE',path,None,A)[0]==403,'old seller transitions and deletion rejected')
ok(admin('GET',path)[1]['fields']==fv(legacy_market)['fields'],'legacy market document unchanged by rejected writes')
valid_new={**legacy_weekly,'uid':B};ok(http('POST',f'/weekly/{w}/r?documentId={B}',fv(valid_new),B)[0]==403,'even exact formula direct completion is not accepted as trusted run')
ok(http('PATCH',W,fv({'p':1}),A)[0]==403 and http('DELETE',W,None,A)[0]==403 and admin('GET',W)[1]['fields']==fv(legacy_weekly)['fields'],'existing weekly result immutable from browser, no direct delete')
# Unchanged unrelated policy invariants. Use entirely synthetic account IDs.
user=f'/users/{A}/slots/0';ok(http('PATCH',user,fv({'s':'synthetic'}),A)[0]==200 and http('GET',user,None,A)[0]==200 and http('GET',user,None,B)[0]==403 and http('PATCH',user,fv({'s':'forged'}),B)[0]==403,'legacy private own-slot access still isolated')
room=f'/rooms/r{z}';ok(http('PATCH',room,fv({'uid':A,'n':'room'}),A)[0]==200 and http('GET',room,None,B)[0]==200 and http('PATCH',room,fv({'uid':B}),B)[0]==403 and http('DELETE',room,None,B)[0]==403,'unrelated room owner/read rules unchanged')
echo=f'/echoes/e{z}';ok(http('PATCH',echo,fv({'uid':A,'m':'echo'}),A)[0]==200 and http('GET',echo,None,B)[0]==200 and http('PATCH',echo,fv({'m':'edited'}),A)[0]==403 and http('DELETE',echo,None,B)[0]==403,'unrelated echo read/create/no-edit/owner-delete rules preserved')
err=f'/errors/{w}/r/e{z}';ok(http('PATCH',err,fv({'uid':A,'m':'synthetic error'}),A)[0]==200 and http('GET',err,None,A)[0]==403 and http('DELETE',err,None,A)[0]==403,'unrelated error write-only policy unchanged')
print('✔ legacy deny rules + isolation checks passed' if not bad else f'✘ {bad} errors');sys.exit(1 if bad else 0)
