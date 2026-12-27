import unittest
from codeql_local_evidence import sanitize,path_of
M={'sha':'example','bytes':10,'files':[{'path':'ops/cloudflare/account/saves.mjs'}]}
def loc(uri):return {'physicalLocation':{'artifactLocation':{'uri':uri},'region':{'startLine':12}}}
def sarif(rule='js/sql-injection',uri='ops/cloudflare/account/saves.mjs',message='DO NOT RETAIN SECRET'):
 return {'runs':[{'tool':{'driver':{'rules':[{'id':rule}]}},'invocations':[{'executionSuccessful':True}],'results':[{'ruleId':rule,'level':'error','message':{'text':message},'locations':[loc(uri)]}]}]}
class Test(unittest.TestCase):
 def test_empty(self):self.assertEqual(sanitize({'runs':[]},M,42)['findings'],0)
 def test_redacted_message(self):r=sanitize(sarif(),M,42);self.assertEqual(r['findings'],1);self.assertNotIn('DO NOT RETAIN',str(r));self.assertEqual(r['nonsecret_allowlisted_path_counts'],{'ops/cloudflare/account/saves.mjs':1})
 def test_secret_location_omitted(self):r=sanitize(sarif('js/hardcoded-credentials'),M,42);self.assertEqual(r['findings_with_location_omitted'],1);self.assertEqual(r['nonsecret_allowlisted_path_counts'],{})
 def test_path_traversal_and_absolute(self):
  for u in ('../secret','file:///private/key','https://unknown.example/path','%2Fops/cloudflare/account/saves.mjs','ops/cloudflare/account/saves.mjs?key=secret','https://[bad'):
   self.assertEqual(sanitize(sarif(uri=u),M,42)['findings_with_location_omitted'],1)
 def test_diagnostics_aggregate(self):
  j=sarif();j['runs'][0]['invocations'][0]['toolExecutionNotifications']=[{'level':'none','descriptor':{'id':'js/diagnostics/successfully-extracted-files'},'message':{'text':'DO NOT RETAIN SECRET'}}];r=sanitize(j,M,1);self.assertEqual(r['notification_levels'],{'none':1});self.assertEqual(r['notification_descriptor_counts'],{'js/diagnostics/successfully-extracted-files':1});self.assertNotIn('DO NOT RETAIN',str(r))
 def test_unknown_rule(self):self.assertEqual(sanitize(sarif('BAD SECRET VALUE!'),M,42)['rules'],{'<unrecognized>':1})
if __name__=='__main__':unittest.main()
