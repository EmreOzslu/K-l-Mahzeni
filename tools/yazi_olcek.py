#!/usr/bin/env python3
"""Mobil yazı ölçeği üretici: src/css içindeki px font kurallarını body.mob altında ×0.7 (en az 9px) ile src/css/99_yazi_olcek.css olarak yazar. Yeni mobil font kuralı eklenince yeniden çalıştır."""
import re,glob,os
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','src')+'/'
files=[R+'style.css']+sorted(glob.glob(R+'css/*.css'),key=os.path.basename)
files=[f for f in files if not os.path.basename(f).startswith('99_yazi_olcek')]
def strip(t):return re.sub(r'/\*.*?\*/','',t,flags=re.S)
def blocks(t):
    i=0;n=len(t);out=[]
    while i<n:
        j=t.find('{',i)
        if j<0:break
        d=1;k=j+1
        while k<n and d:
            if t[k]=='{':d+=1
            elif t[k]=='}':d-=1
            k+=1
        out.append((t[i:j].strip(),t[j+1:k-1]));i=k
    return out
def split(s):
    p=[];d=0;c=''
    for ch in s:
        if ch in '([':d+=1
        if ch in ')]':d-=1
        if ch==',' and d==0:p.append(c.strip());c=''
        else:c+=ch
    p.append(c.strip());return [x for x in p if x]
def pref(sel):
    if sel.startswith(('html','body','.mob','@')):pass
    if sel.startswith(':root') or sel.startswith('html') or sel=='body' :return None
    if sel.startswith('body'):
        if re.match(r'body(\.mob|:is\(\.mob)',sel):return 'html '+sel
        return 'html body.mob'+sel[4:]
    return 'html body.mob '+sel
def sz(decl):
    m=re.search(r'(?:^|;)\s*font-size:\s*([0-9.]+)px\s*(!important)?',decl)
    if m:return float(m.group(1)),m.group(2) or ''
    m=re.search(r'(?:^|;)\s*font:\s*(?:[a-z0-9]+\s+)*?([0-9.]+)px(?:/[^\s;]+)?\s[^;]*?(!important)?\s*(?:;|$)',decl)
    if m:return float(m.group(1)),m.group(2) or ''
    return None
def rules(t,wrap,out):
    for h,b in blocks(t):
        if h.startswith('@media'):
            q=h
            mm=re.findall(r'min-width:\s*(\d+)px',q)
            if any(int(x)>=700 for x in mm) or 'hover:hover' in q or 'pointer:fine' in q:continue
            rules(b,h,out);continue
        if h.startswith('@'):continue
        r=sz(b)
        if not r or r[0]<=9:continue
        v=max(9,round(r[0]*.7,1));v=int(v) if v==int(v) else v
        sels=[pref(s) for s in split(h)];sels=[s for s in sels if s]
        if not sels:continue
        out.setdefault(wrap,[]).append(','.join(sels)+'{font-size:%spx%s}'%(v,r[1]))
out={}
for f in files:rules(strip(open(f).read()),None,out)
res=['/* Mobil yazı ölçeği: body.mob altında px yazı boyutları %70 (alt sınır 9 px). Üretildi: stil kurallarından tools-dışı betikle; yeni mobil font kuralı eklerken burayı da güncelle. Dokunma hedefi boyutları değişmez. */']
seen=set()
for w,l in out.items():
    l=[x for x in l]
    if w:res.append(w+'{'+'\n'.join(l)+'}')
    else:res+=l
open(R+'css/99_yazi_olcek.css','w').write('\n'.join(res)+'\n')
print(sum(len(v) for v in out.values()))
