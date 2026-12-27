"""Correlate actual native query IDs with three program creation and stage."""
import argparse,collections,json,pathlib
NAMES={35718:'ACTIVE_UNIFORMS',35721:'ACTIVE_ATTRIBUTES',35714:'LINK_STATUS',35717:'ATTACHED_SHADERS',37297:'COMPLETION_STATUS_KHR'}
def summarize(r):
    late=r['late']; programs=late['programs']; ids={str(p['native']):p for p in programs}; stages=collections.Counter(); counts=collections.Counter(); detail=[]
    for id,group in late['queries'].items():
        p=ids.get(str(id))
        for k,q in group.items():
            stage,num=k.rsplit(':',1)
            if stage not in ('load:deneme','load:sahne','load:panel','load:ayar','steady_keep'):continue
            born=p['phase'] if p else 'unknown'
            key=(stage,born,NAMES.get(int(num),num));stages[key]+=q['ms'];counts[key]+=q['n']
            detail.append({'query_stage':stage,'born':born,'pname':NAMES.get(int(num),num),'n':q['n'],'ms':round(q['ms'],3),'max_ms':round(q['max'],3),'program':p})
    born=collections.Counter(p['phase'] for p in programs)
    late_create=[p for p in programs if p['phase']=='load:deneme']
    for p in late_create:
        older=[q for q in programs if q['t']<p['t'] and q['phase']!='load:deneme']
        p['same_earlier_key']=sum(q['keyHash']==p['keyHash'] and q['keyLength']==p['keyLength'] for q in older)
        p['same_earlier_source_hashes']=sum(bool(p['vertex'] and p['fragment'] and p['vertex']==q['vertex'] and p['fragment']==q['fragment']) for q in older)
        # Same native source fingerprint is only a lead; not proof of exact source equality.
        if p['material']:
            near=[q for q in older if q['material'] and q['material']['id']==p['material']['id']]
            p['earlier_same_material']=[{'key':q['keyHash'],'source':[q['vertex'],q['fragment']],'phase':q['phase'],'prefix':q['prefix']} for q in near]
    trial=[x for x in detail if x['query_stage']=='load:deneme'];normal=r['native']['rows'].get('load:deneme',{}).get('getProgramParameter',{})
    return {'run':r['run'],'html_sha256':r['html_sha256'],'browser':r['browser'],'production_like':r['production_like'],'phases':r['phases'],'contexts':r['native']['contexts'],'errors':r['errors'],'gl_error':r.get('gl_final_error'),'native_errors':r['native']['errors'],'shader_failures':r['native']['shaderFailures'],'blocked':r['blocked'],'trusted':r['observer']['trusted'],
      'programs_born':dict(born),'trial_native_n':normal.get('n',0),'trial_correlated_n':sum(x['n'] for x in trial),'trial_native_ms':round(normal.get('ms',0),3),'trial_correlated_ms':round(sum(x['ms'] for x in trial),3),
      'trial_created':late_create,'stage_query_breakdown':[{'query_stage':k[0],'born':k[1],'pname':k[2],'n':counts[k],'ms':round(v,3)} for k,v in stages.most_common()],
      'trial_queries':sorted(trial,key=lambda x:-x['ms']),'top_other_queries':sorted([x for x in detail if x['query_stage']!='load:deneme'],key=lambda x:-x['ms'])[:25]}
def main():
 a=argparse.ArgumentParser();a.add_argument('inputs',nargs='+',type=pathlib.Path);a.add_argument('--out',type=pathlib.Path,required=True);args=a.parse_args()
 q=[summarize(json.load(p.open())) for p in args.inputs];args.out.write_text(json.dumps(q,ensure_ascii=False,indent=2)+'\n')
 for r in q:print(r['run'],'born',r['programs_born'],'trial',r['trial_native_n'],r['trial_correlated_n'],r['trial_native_ms'],r['trial_correlated_ms'])
if __name__=='__main__':main()
