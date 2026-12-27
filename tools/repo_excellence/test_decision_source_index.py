import copy,hashlib,json,subprocess,tempfile,unittest
from pathlib import Path
from decision_source_index import validate,tracked,git

class Fixtures(unittest.TestCase):
 def setUp(self):
  self.temp=tempfile.TemporaryDirectory();self.root=Path(self.temp.name);git(self.root,'init','-q')
  for name in ('policy.md','proof.md','implementation.md','research.md'):(self.root/name).write_text(name)
  git(self.root,'add','.');git(self.root,'-c','user.name=fixture','-c','user.email=fixture@example.invalid','commit','-qm','fixture');self.sha=git(self.root,'rev-parse','HEAD').decode().strip();self.adr=self.root/'docs/adr';self.adr.mkdir(parents=True);self.note=self.adr/'one.md';self.note.write_text('**Durum kodu:** accepted\n\n[proof](../../proof.md)\n')
  roles=[('policy','canonical'),('proof','evidence'),('implementation','implementation'),('research','research')]
  self.doc={'schema':1,'snapshot':self.sha,'sources':[{'id':name,'scope':'test','role':role,'path':name+'.md','commit':self.sha,'blob':tracked(self.root,self.sha,name+'.md')} for name,role in roles],'decisions':[{'id':'ADR-1','scope':'test','status':'accepted','verification':'local_verified','note':'one.md','note_sha256':hashlib.sha256(self.note.read_bytes()).hexdigest(),'evidence':['proof'],'implementation':['implementation'],'related':['policy','research'],'supersedes':[]}]};self.index=self.adr/'decision-index.json'
 def tearDown(self):self.temp.cleanup()
 def run_validate(self):self.index.write_text(json.dumps(self.doc));return validate(self.root,self.index)
 def codes(self):return {x['code'] for x in self.run_validate()['errors']}
 def test_actual_valid(self):r=self.run_validate();self.assertEqual(r['sources_verified'],4);self.assertFalse(r['errors']);self.assertFalse(r['drift_review'])
 def test_authority_conflict(self):self.doc['sources'][-1]['role']='canonical';self.assertIn('canonical_authority_conflict',self.codes())
 def test_bad_blob(self):self.doc['sources'][0]['blob']='0'*40;self.assertIn('source_provenance_invalid',self.codes())
 def test_path_escape(self):self.doc['sources'][0]['path']='../../secret';self.assertIn('source_provenance_invalid',self.codes())
 def test_evidence_link_unknown(self):self.doc['decisions'][0]['evidence']=['not-source'];self.assertIn('decision_link_invalid',self.codes())
 def test_evidence_role_wrong(self):self.doc['decisions'][0]['evidence']=['research'];self.assertIn('decision_link_invalid',self.codes())
 def test_accepted_unverified(self):self.doc['decisions'][0]['verification']='not_verified';self.assertIn('accepted_unverified',self.codes())
 def test_double_accepted(self):d=copy.deepcopy(self.doc['decisions'][0]);d['id']='ADR-2';self.doc['decisions'].append(d);self.assertIn('accepted_decision_conflict',self.codes())
 def test_note_tampering(self):self.note.write_text('changed');self.assertIn('decision_note_provenance_invalid',self.codes())
 def test_note_link_unbound(self):self.note.write_text('[unknown](../../missing.md)');self.doc['decisions'][0]['note_sha256']=hashlib.sha256(self.note.read_bytes()).hexdigest();self.assertIn('decision_note_link_unbound',self.codes())
 def test_note_status_conflict(self):self.note.write_text('**Durum kodu:** rejected\n');self.doc['decisions'][0]['note_sha256']=hashlib.sha256(self.note.read_bytes()).hexdigest();self.assertIn('decision_note_status_conflict',self.codes())
 def test_valid_supersession(self):
  old=copy.deepcopy(self.doc['decisions'][0]);old['status']='superseded';old['id']='ADR-0';p=self.adr/'old.md';p.write_text('**Durum kodu:** superseded\n');old['note']=p.name;old['note_sha256']=hashlib.sha256(p.read_bytes()).hexdigest();self.doc['decisions'].append(old);self.doc['decisions'][0]['supersedes']=['ADR-0'];self.assertFalse(self.run_validate()['errors'])
 def test_cycle(self):a=self.doc['decisions'][0];a['status']='superseded';a['supersedes']=['ADR-2'];b=copy.deepcopy(a);b['id']='ADR-2';b['supersedes']=['ADR-1'];self.doc['decisions'].append(b);self.assertIn('supersession_cycle',self.codes())
 def test_stale_review_not_error(self):
  (self.root/'policy.md').write_text('changed');git(self.root,'add','policy.md');git(self.root,'-c','user.name=fixture','-c','user.email=fixture@example.invalid','commit','-qm','change');r=self.run_validate();self.assertFalse(r['errors']);self.assertEqual(r['drift_review'],[{'id':'policy','reason':'current_blob_changed'}])
 def test_malformed(self):self.doc['sources'].append([]);self.assertIn('source_record_invalid',self.codes())
if __name__=='__main__':unittest.main()
