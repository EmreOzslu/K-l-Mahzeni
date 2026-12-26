import copy
import io
import unittest
from perf_evidence import clean_device, compare_device, diagnose_csv, stats, FIELDS, STATS

def fixture():
    q=lambda x,n=900: {"n":n,"p50":x,"p95":x,"p99":x,"max":x}
    r={"schema":"ashbelow-device-report-v1","source":"browser-render-timing","device":"ipad",
       "browser":"safari","scene":"town","quality":"mid","sampleStatus":"normal",
       "release":"a"*40,"gpuSoftware":False,"elapsedMs":15020,"refreshIntervalMs":16.667,
       "hardwareVerified":False,"renderedFrames":901,"intervalSamples":900,
       "above33ms":3,"above50ms":1,"unknown":"secret@example.org"}
    r.update({k:q(2) for k in STATS})
    r.update(frameIntervalMs=q(16.667),canvasDpr=q(1.2),estimatedSceneDpr=q(1.1),targetHz=q(60))
    r["gpuMs"]=None
    return r

class PerfEvidenceTest(unittest.TestCase):
    def test_percentile_nearest_rank(self):
        self.assertEqual(stats([1,2,3,100]),{"n":4,"p50":2,"p95":100,"p99":100,"max":100})
    def test_privacy_and_no_fps_claim(self):
        a=clean_device(fixture())
        self.assertNotIn("unknown",a)
        self.assertFalse(a["hardwareVerified"])
        self.assertFalse(a["presentationFpsVerified"])
        self.assertIsNone(a["metrics"]["gpuMs"])
        self.assertEqual(a["rateAbove33_3ms"],round(3/900,6))
    def test_invalid_accounting_and_attestation(self):
        for key,val in [("intervalSamples",901),("above50ms",4),("hardwareVerified",True),("elapsedMs",float("nan")),("scene","private label")]:
            r=fixture();r[key]=val
            with self.subTest(key=key),self.assertRaises(ValueError):clean_device(r)
    def test_invalid_metrics(self):
        for key,val in [("p95",1),("n",True),("p50",float("inf"))]:
            r=fixture();r["frameIntervalMs"][key]=val
            with self.subTest(key=key),self.assertRaises(ValueError):clean_device(r)
    def test_diagnostic_pair(self):
        a=fixture();b=copy.deepcopy(a);b["release"]="b"*40
        b["frameIntervalMs"]={"n":900,"p50":16,"p95":19,"p99":20,"max":50}
        report=compare_device(clean_device(a),clean_device(b))
        self.assertEqual(report["decision"],"DIAGNOSTIC_ONLY")
        self.assertFalse(report["sameSeedAndRouteVerified"])
        self.assertFalse(report["samePhysicalDeviceVerified"])
        self.assertEqual(report["frameDeltaMs"]["p95"],2.333)
    def test_reject_quality_reduction_and_sparse_samples(self):
        a=fixture();b=copy.deepcopy(a);b["estimatedSceneDpr"]["p99"]=1.9;b["estimatedSceneDpr"]["max"]=2.0
        b["sampleStatus"]="delayed"
        self.assertEqual(compare_device(clean_device(a),clean_device(b))["decision"],"NOT_COMPARABLE")
    def test_csv_stages_and_privacy(self):
        vals=["0","private@example.org","0","2","1","1","0","0","","1","1","1","60"]
        rows=[",".join(FIELDS),",".join(vals)]
        for i,gap in enumerate((16,34,51),1):
            vals[0]=str(i);vals[2]=str(gap);rows.append(",".join(vals))
        vals[0]="4";vals[1]="another private stage";vals[2]="90";rows.append(",".join(vals))
        vals[0]="5";vals[2]="33.2";rows.append(",".join(vals))
        out=diagnose_csv(io.StringIO("\n".join(rows)))
        self.assertEqual(out["stageCount"],2)
        self.assertEqual(out["stages"][0]["intervalSamples"],3)
        self.assertEqual(out["stages"][0]["above33ms"],2)
        self.assertEqual(out["stages"][1]["above33ms"],1)
        self.assertEqual(out["stages"][1]["above33_3ms"],0)
        self.assertEqual(out["stages"][1]["boundaryMs"],90)
        self.assertNotIn("private",str(out))
    def test_csv_reject(self):
        for body in ("a,b\n1,2","\n".join([",".join(FIELDS),"3,a,0,2,1,1,0,0,,1,1,1,60"])):
            with self.assertRaises(ValueError):diagnose_csv(io.StringIO(body))

if __name__=="__main__":unittest.main()
