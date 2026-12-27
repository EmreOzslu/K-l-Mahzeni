import copy,json,unittest
from pathlib import Path
from artifact_retention_audit import audit,validate_policy
P=json.loads(Path(__file__).with_name('artifact_retention_policy.json').read_text());F='.github/workflows/ash-integration.yml'
def wf(days='3',name='qa',path='qa_out/',job='job'):
 d=f'          retention-days: {days}\n' if days is not None else ''
 return f'''name: fixture
on: workflow_dispatch
jobs:
  {job}:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/upload-artifact@v4
        with:
          name: '{name}'
          path: |
{''.join('            '+line+chr(10) for line in path.splitlines())}{d}'''.encode()
class Fixtures(unittest.TestCase):
 def report(self,days='3',name='qa',path='qa_out/',job='job',file='.github/workflows/fixture.yml'):return audit({file:wf(days,name,path,job)},P)
 def test_ordinary(self):self.assertFalse(self.report('3')['issues']);self.assertFalse(self.report('7')['issues'])
 def test_missing_dynamic_zero(self):
  for d in (None,'0','-1','1.5',"'${{ inputs.days }}'"):
   self.assertEqual(self.report(d)['issues'][0]['rule'],'retention_not_explicit_literal')
 def test_long_denied(self):self.assertEqual(self.report('30')['issues'][0]['rule'],'retention_exceeds_policy')
 def test_exact_exception(self):
  e=P['exceptions'][0];r=self.report('30',e['artifact_name'],'\n'.join(e['paths']),e['job'],e['workflow']);self.assertEqual(r['documented_exception_count'],1);self.assertFalse(r['issues'])
 def test_exception_scope(self):
  e=P['exceptions'][0]
  for n,path,job,file,days in [(e['artifact_name'],'qa_out/',e['job'],e['workflow'],'30'),('other','\n'.join(e['paths']),e['job'],e['workflow'],'30'),(e['artifact_name'],'\n'.join(e['paths']),'other',e['workflow'],'30'),(e['artifact_name'],'\n'.join(e['paths']),e['job'],'.github/workflows/other.yml','30'),(e['artifact_name'],'\n'.join(e['paths']),e['job'],e['workflow'],'31')]:
   self.assertEqual(self.report(days,n,path,job,file)['issues'][0]['rule'],'retention_exceeds_policy')
 def test_policy_no_delete_or_widen(self):
  for key,value in [('delete_artifacts',True),('default_max_days',90)]:
   p=copy.deepcopy(P);p[key]=value;self.assertRaises(ValueError,validate_policy,p)
 def test_nonartifact_release_excluded(self):r=audit({F:b'jobs: {build: {steps: [{run: gh release upload apk-latest x.apk}]}}'},P);self.assertEqual(r['upload_steps'],0);self.assertEqual(r['deletes'],0)
 def test_parse_failure(self):self.assertEqual(audit({F:b'bad: ['},P)['issues'][0]['rule'],'workflow_parse_error')
if __name__=='__main__':unittest.main()
