#!/usr/bin/env python3
import copy,json,unittest
from pathlib import Path
from assets_kiyamet_meshopt_report import summarize
def fixture():
 r={"source":"assets/hero/kiyamet.glb","sourceHash":"a","candidateHash":"b","graphEqual":True,"allViewsEqual":True,"badViews":[],"viewCount":2,"viewBytes":8,"compressedViews":1,"originalBytes":100,"candidateBytes":50,"originalGzip":90,"candidateGzip":45}
 def val(sha):return {"rows":[{"sha256":sha}],"errorCount":0,"truncatedFiles":0}
 v={"gl":0,"nonBackground":50,"calls":2,"triangles":20}
 eq={"matches":True,"restore":True,"usedActualLoader":True,"bones":53,"console_errors":[],"errors":[],"views":[dict(v) for _ in range(9)],"signature":{"index":"x"}}
 shape={"meshes":2,"bones":53,"animations":0,"indices":10}
 t={"usedActualLoader":True,"noDecoderRequiredRejected":True,"console_errors":[],"decodedCalls":[{"count":1,"stride":4}],"model":shape,"originalNoDecoder":shape,"warm":[],"samples":[{"key":m,"round":i,"parseMs":1,"shape":shape} for i in range(12) for m in ("A1","A2","B")]}
 b={"release":"r","source_sha256":"a","candidate_sha256":"b","hero_sha256":"h","emitted_index_sha256":"i","emitted_scripts_sha256":{},"glb_loader_sha256":"l","gear_sha256":"g","equips":{k:copy.deepcopy(eq) for k in ("A1","A2","B")},"timings":{k:copy.deepcopy(t) for k in ("forward","reverse")}}
 return {"rows":[r]},val("a"),val("b"),b
class Tests(unittest.TestCase):
 def test_exact(self):
  r=summarize(*fixture());self.assertEqual(r["equip_parity"]["B"]["views_equal"],9);self.assertEqual(r["runtime_adoptions"],0);self.assertTrue(r["offline_geometry_pixel_pass"])
 def test_baseline_nondeterminism(self):
  e,a,z,b=fixture();b["equips"]["A2"]["views"][0]["sha"]="different"
  r=summarize(e,a,z,b);self.assertEqual(r["equip_parity"]["A2"]["views_equal"],8);self.assertFalse(r["offline_geometry_pixel_pass"])
 def test_bad_identity(self):
  e,a,z,b=fixture();z["rows"][0]["sha256"]="other"
  with self.assertRaises(ValueError):summarize(e,a,z,b)
 def test_missing_decoder(self):
  e,a,z,b=fixture();b["timings"]["forward"]["noDecoderRequiredRejected"]=False
  with self.assertRaises(ValueError):summarize(e,a,z,b)
 def test_graph_changed(self):
  e,a,z,b=fixture();e["rows"][0]["graphEqual"]=False
  with self.assertRaises(ValueError):summarize(e,a,z,b)
 def test_empty_render(self):
  e,a,z,b=fixture();b["equips"]["B"]["views"][0]["nonBackground"]=0
  with self.assertRaises(ValueError):summarize(e,a,z,b)
if __name__=="__main__":unittest.main()
