"""First x1112 decision branch from measured timing bounds, not full calibration."""
import json,sys
M=[[0,1],[0,.87],[0,.76],[1,.87],[1,.76],[1,.67],[2,.67],[2,.58],[3,.58],[3,.5],[4,.43],[5,.36]]
FX=[1,.8,.62,.5,.46,.42];W=[FX[lv]*(.18+.82*p*p) for lv,p in M]
def next_step(i,m,c,B):
    def yuk(j):return min(c,B*.5)+max(.3,m-c)*W[j]/W[i]
    if yuk(i)>B:
        if i>=len(W)-1:return i
        j=i+1
        while j<len(W)-1 and yuk(j)>B:j+=1
        return j
    j=0
    while j<i and yuk(j)>B*.88:j+=1
    return min(i,j)
def compare(row):
    A,B,C=(row[k] for k in ('A','B','C'))
    r=[]
    for hz in (30,60):
        budget=1000/hz*.68
        for i in (1,3,7):
            choices=[next_step(i,p['ms'],p['submit'],budget) for p in (A,B,C)]
            q=B['poll'];lo=B['submit']+q.get('lowerMs',0);hi=B['submit']+q.get('upperMs',B['ms'])+B['readMs']
            bounds=(next_step(i,lo,B['submit'],budget),next_step(i,hi,B['submit'],budget))
            r.append({'hz':hz,'i':i,'A':choices[0],'B':choices[1],'C':choices[2],'fence_bound':bounds,'aa_equal':choices[0]==choices[2],'ab_equal':choices[0]==choices[1],'uncertain_bound':bounds[0]!=bounds[1]})
    return r
if __name__=='__main__':
    d=json.load(open(sys.argv[1]));rows=[q for p in d['pairs'] for q in compare(p)]
    out={'first_branch_only':True,'cases':len(rows),'aa_equal':sum(q['aa_equal'] for q in rows),'ab_equal':sum(q['ab_equal'] for q in rows),'uncertain_bound':sum(q['uncertain_bound'] for q in rows),'details':rows}
    print(json.dumps(out,indent=2))
