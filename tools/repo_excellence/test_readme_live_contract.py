import unittest
from readme_live_contract import ALLOWED, LOCAL, BETA, PROTECTION, classify, source_contract, probe
class TestContract(unittest.TestCase):
 def test_source_exact(self):
  x=source_contract('\n'.join([*ALLOWED,*LOCAL]).encode());self.assertEqual(x['missing'],[]);self.assertEqual(x['unexpected_external'],[])
 def test_missing_unknown(self):
  x=source_contract(b'https://unrelated.invalid/');self.assertEqual(len(x['missing']),len(ALLOWED));self.assertEqual(x['unexpected_external'],['https://unrelated.invalid/'])
 def test_owner_redirect_sanitized(self):
  self.assertTrue(classify(BETA+'yonetim',302,BETA+'signin.html?private=not_retained')['pass']);self.assertNotIn('private',str(classify(BETA+'yonetim',302,BETA+'signin.html?private=not_retained')))
 def test_redirect_reject(self):
  for r in ('https://unrelated.invalid/signin.html',BETA+'index.html','http://ashbelow-beta.shy-hat-b0af.workers.dev/signin.html',''):
   self.assertFalse(classify(BETA+'yonetim',302,r)['pass'])
 def test_protection_status(self):
  u=next(iter(PROTECTION));self.assertTrue(classify(u,401,'')['pass']);self.assertFalse(classify(u,200,'')['pass'])
 def test_no_unknown_network(self):
  with self.assertRaises(ValueError):probe('https://unrelated.invalid/')
if __name__=='__main__':unittest.main()
