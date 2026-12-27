import unittest
from artifact_metadata_inventory import summarize,utc
NOW=utc('2026-12-27T00:00:00Z')
def artifact(i,name,size=12,expires='2027-01-03T00:00:00Z'):
 return {'id':i,'name':name,'size_in_bytes':size,'expired':False,'created_at':'2026-12-27T00:00:00Z','expires_at':expires,'archive_download_url':'DO-NOT-RETAIN'}
class Fixtures(unittest.TestCase):
 def test_duplicates_moving_pagination(self):
  a=artifact(1,'private-looking name');r=summarize({1:{'total_count':2,'artifacts':[a]},2:{'total_count':3,'artifacts':[a,artifact(2,'android-old',20)]}},NOW,2);self.assertEqual(r['duplicate_rows'],1);self.assertEqual(r['unique_artifacts'],2);self.assertEqual(r['size_bytes'],32);self.assertEqual(r['reported_total_count_range'],[2,3]);self.assertNotIn('private-looking',str(r));self.assertNotIn('DO-NOT-RETAIN',str(r))
 def test_lifetime_and_missing_page(self):
  r=summarize({1:{'total_count':3,'artifacts':[artifact(1,'repo-excellence-a'),artifact(2,'AshHub-a',30,'2027-01-26T00:00:00Z')]}},NOW,2);self.assertEqual(r['failed_pages'],[2]);self.assertEqual(r['lifetime_storage']['7.0']['count'],1);self.assertEqual(r['expiry_buckets_at_observation']['within_30d']['bytes'],30)
 def test_unknown_and_malformed(self):
  a=artifact(1,'other');a['expires_at']='bad';r=summarize({1:{'total_count':2,'artifacts':[a,{'id':2,'size_in_bytes':-1}]}},NOW,1);self.assertEqual(r['malformed_rows'],1);self.assertEqual(r['expiry_buckets_at_observation']['unknown']['count'],1)
if __name__=='__main__':unittest.main()
