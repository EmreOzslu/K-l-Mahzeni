#!/usr/bin/env python3
import hashlib,json,math,shutil,struct,subprocess,tempfile,unittest,wave
from pathlib import Path
import assets_package_evidence as package
import assets_delta as delta
import assets_audio_evidence as audio
import assets_runtime_capture as runtime
RELEASE='a'*40
def write(root,path,data):
    p=root/path;p.parent.mkdir(parents=True,exist_ok=True);p.write_bytes(data.encode() if isinstance(data,str) else data);return p
def row(path,content='x',status='recorded',ref='unknown-not-unused'):
    return {'path':path,'id':'ash:'+path,'bytes':len(content),'sha256':hashlib.sha256(content.encode()).hexdigest(),
            'provenance':{'status':status},'reference':{'status':ref}}
def manifest(*rows,missing=(),dupes=()):
    return {'schema':1,'entries':list(rows),'missing_literal_candidates':list(missing),'duplicate_groups':list(dupes)}
def trace(*paths,release=RELEASE):
    return {'schema':1,'release':release,'observed_paths':list(paths),'responses':[{'path':p,'status':200} for p in paths],
            'summary':{'asset_http_error_responses':0},'scenarios':{'test':1},'page_errors':[],'failed_requests':[]}
class Packaging(unittest.TestCase):
    def setUp(self):
        self.tmp=tempfile.TemporaryDirectory();self.root=Path(self.tmp.name)/'repo';self.stage=Path(self.tmp.name)/'stage'
        self.root.mkdir();self.stage.mkdir()
    def tearDown(self):self.tmp.cleanup()
    def demo(self):
        write(self.root,'ops/cloudflare/demo.assets','assets/a.webp\ndemo/index.html\n')
        write(self.root,'assets/a.webp','asset');write(self.root,'ops/cloudflare/km-version.js','version code')
        write(self.stage,'assets/a.webp','asset');write(self.stage,'km-version.js','version code')
        write(self.stage,'index.html',f'<script>const KM2D=1; "d2v1:"</script><script data-release="{RELEASE}"></script>')
        write(self.stage,'version.json',json.dumps({'release':RELEASE}))
        write(self.stage,'_headers','/version.json\n  Cache-Control: no-store\n')
    def beta(self):
        write(self.root,'ops/cloudflare/beta.assets','assets/a.webp\n')
        for src in package.review_paths(self.root,'beta').values():write(self.root,src,'asset:'+src)
        for dest,src in package.review_paths(self.root,'beta').items():write(self.stage,dest,'asset:'+src)
        js='test-content';name='game-'+hashlib.sha256(js.encode()).hexdigest()[:16]+'.js'
        write(self.stage,name,js);write(self.stage,'index.html',f'<meta name="km-release" content="{RELEASE}"><!--KM_PRIVATE_SAVE_BOOTSTRAP--><script src="/{name}"></script><script data-release="{RELEASE}"></script>')
        write(self.stage,'version.json',json.dumps({'release':RELEASE}));return name
    def audit(self,kind='demo'):return package.check_package(self.root,self.stage,kind,RELEASE,check_git=False)
    def test_demo_exact_with_saved_manifest(self):
        self.demo();report=self.audit();self.assertTrue(report['pass']);self.assertTrue(package.verify_saved(self.stage,report)['pass'])
    def test_tampered_asset(self):
        self.demo();report=self.audit();write(self.stage,'assets/a.webp','wrong')
        self.assertFalse(self.audit()['pass']);self.assertEqual(package.verify_saved(self.stage,report)['changed'],['assets/a.webp'])
    def test_private_leak_and_wrong_version(self):
        self.demo();write(self.stage,'assets/vo/secret.mp3','data');write(self.stage,'version.json',json.dumps({'release':'b'*40}))
        checks={e['check'] for e in self.audit()['errors']}
        self.assertIn('private path in demo',checks);self.assertIn('exact release mismatch',checks)
    def test_symlink_not_accepted(self):
        self.demo();(self.stage/'assets/leak.webp').symlink_to(self.root/'assets/a.webp')
        self.assertFalse(self.audit()['pass'])
    def test_beta_content_addressed(self):
        name=self.beta();self.assertTrue(self.audit('beta')['pass']);write(self.stage,name,'changed')
        self.assertIn('split filename hash mismatch',{e['check'] for e in self.audit('beta')['errors']})
    def test_bad_allowlist(self):
        self.demo();write(self.root,'ops/cloudflare/demo.assets','../secret\ndemo/index.html\n')
        with self.assertRaises(ValueError):self.audit()
class Delta(unittest.TestCase):
    def test_runtime_evidence_not_unused(self):
        a=manifest(row('assets/a.glb'),row('assets/b.glb'))
        d=delta.delta(a,a,trace('assets/a.glb'),release=RELEASE)
        self.assertTrue(d['pass']);self.assertEqual(d['summary']['evidence_counts'],{'observed-local-http-2xx':1,'unknown-not-unused':1})
    def test_new_unproven_provenance(self):
        d=delta.delta(manifest(),manifest(row('assets/a.glb',status='unrecorded')))
        self.assertFalse(d['pass']);self.assertEqual(d['summary']['added'],1)
    def test_removed_referenced(self):
        a=manifest(row('assets/a.glb'));b=manifest(missing=('assets/a.glb',))
        self.assertFalse(delta.delta(a,b)['pass'])
    def test_removed_previous_runtime_review(self):
        a=manifest(row('assets/a.glb'));d=delta.delta(a,manifest(),base_trace=trace('assets/a.glb'),base_release=RELEASE)
        self.assertTrue(d['pass']);self.assertIn('observed in base',d['review'][0]['check'])
    def test_runtime_release_and_response_validation(self):
        a=manifest(row('assets/a.glb'));t=trace('assets/a.glb')
        with self.assertRaises(ValueError):delta.delta(a,a,t,release='b'*40)
        t['responses']=[]
        with self.assertRaises(ValueError):delta.delta(a,a,t,release=RELEASE)
    def test_runtime_request_unknown(self):
        a=manifest(row('assets/a.glb'));self.assertFalse(delta.delta(a,a,trace('assets/b.glb'),release=RELEASE)['pass'])
    def test_excluded_metadata_requires_exact_tracked_file(self):
        with tempfile.TemporaryDirectory() as td:
            root=Path(td);f=write(root,'assets/varlik/index.json','{}')
            subprocess.run(['git','init','-q',str(root)],check=True)
            subprocess.run(['git','-C',str(root),'add','assets/varlik/index.json'],check=True)
            subprocess.run(['git','-C',str(root),'-c','user.name=QA','-c','user.email=qa@example.invalid','commit','-qm','fixture'],check=True)
            sha=subprocess.check_output(['git','-C',str(root),'rev-parse','HEAD'],text=True).strip()
            t=trace('assets/varlik/index.json',release=sha)
            self.assertFalse(delta.delta(manifest(),manifest(),t,release=sha)['pass'])
            d=delta.delta(manifest(),manifest(),t,release=sha,repo_root=root)
            self.assertTrue(d['pass']);self.assertEqual(d['runtime_metadata'][0]['sha256'],hashlib.sha256(b'{}').hexdigest())
    def test_no_delete_for_missing_observation(self):
        a=manifest(row('assets/a.glb'));d=delta.delta(a,manifest())
        self.assertIn('not proven unused',d['review'][0]['check'])
class Evidence(unittest.TestCase):
    def test_runtime_path_validation(self):
        o='http://127.0.0.1:7777';self.assertEqual(runtime.asset_path(o+'/assets/a.webp?v=2',o),'assets/a.webp')
        self.assertIsNone(runtime.asset_path(o+'/assets/%2e%2e/index.html',o));self.assertIsNone(runtime.asset_path('https://example.com/assets/a.webp',o))
    def test_audio_summary_parse(self):
        text='Integrated loudness:\n I: -12.1 LUFS\n True peak:\n Peak: 0.8 dBFS\n max_volume: -0.1 dB'
        self.assertAlmostEqual(audio.value(audio.SUMMARY,text),-12.1);self.assertAlmostEqual(audio.value(audio.TRUE,text),.8);self.assertAlmostEqual(audio.value(audio.SAMPLE,text),-.1)
    @unittest.skipUnless(shutil.which('ffmpeg') and shutil.which('ffprobe'),'FFmpeg unavailable')
    def test_audio_real_fixture(self):
        with tempfile.TemporaryDirectory() as td:
            root=Path(td);p=root/'assets'/'tone.wav';p.parent.mkdir()
            with wave.open(str(p),'wb') as f:
                f.setparams((1,2,8000,0,'NONE',''));f.writeframes(b''.join(struct.pack('<h',int(8192*math.sin(2*math.pi*440*i/8000))) for i in range(8000)))
            r=audio.measure(root,p);self.assertEqual(r['status'],'measured');self.assertEqual(r['sample_rate'],8000)
            self.assertAlmostEqual(r['duration_s'],1);self.assertTrue(-13<r['sample_peak_dbfs']<-11)
if __name__=='__main__':unittest.main()
