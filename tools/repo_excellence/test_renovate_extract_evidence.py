import json,tempfile,unittest
from pathlib import Path
from renovate_extract_evidence import summarize,compare
class Fixtures(unittest.TestCase):
 def setUp(self):self.temp=tempfile.TemporaryDirectory();self.a=Path(self.temp.name)/'a';self.b=Path(self.temp.name)/'b'
 def tearDown(self):self.temp.cleanup()
 def log(self,p,dep='PRIVATE-DEP-NAME',stats=1):
  rows=[{'msg':'Dependency extraction complete','stats':{'managers':{'github-actions':{'fileCount':1,'depCount':stats}},'total':{'fileCount':1,'depCount':stats}}},{'msg':'Extracted dependencies','packageFiles':{'github-actions':[{'packageFile':'private/path','deps':[{'name':dep}]}]}},{'msg':'OTHER PRIVATE WARNING','level':40}];p.write_text('\n'.join(json.dumps(x) for x in rows))
 def test_parity_and_redaction(self):self.log(self.a);self.log(self.b);r=compare(self.a,self.b);self.assertTrue(r['extracted_dependency_parity']);self.assertNotIn('PRIVATE',str(r));self.assertNotIn('private/path',str(r))
 def test_mismatch(self):self.log(self.a);self.log(self.b,'different');self.assertFalse(compare(self.a,self.b)['extracted_dependency_parity'])
 def test_counts(self):self.log(self.a,stats=2);self.assertRaises(ValueError,summarize,self.a)
 def test_missing(self):self.a.write_text('{}');self.assertRaises(ValueError,summarize,self.a)
 def test_duplicate_event(self):self.log(self.a);self.a.write_text(self.a.read_text()+'\n'+self.a.read_text());self.assertRaises(ValueError,summarize,self.a)
if __name__=='__main__':unittest.main()
