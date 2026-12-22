"""Exercise the actual shell step with real jq and synthetic GitHub API pages."""
import json
import os
from pathlib import Path
import subprocess
import sys
import tempfile
import textwrap
import unittest

ROOT = Path(__file__).resolve().parents[2]
WORKFLOW = ROOT / ".github/workflows/android.yml"
def step():
    body = WORKFLOW.read_text(encoding="utf-8")
    return textwrap.dedent(body.split("- name: Mevcut imza anahtarını doğrula",1)[1]
                           .split("run: |\n",1)[1].split("\n      - name:",1)[0])
FAKE_GH = """import json,os,pathlib,sys
args=sys.argv[1:]
if args==["api","repos/fixture/repo/releases?per_page=100","--paginate"]:
    pages=json.loads(os.environ["MOCK_RELEASES"])
elif args==["api","repos/fixture/repo/releases/71/assets?per_page=100","--paginate"]:
    if os.environ.get("FAIL_LIST")=="1": sys.exit(8)
    pages=json.loads(os.environ["MOCK_ASSETS"])
elif args in [["api","-H","Accept: application/octet-stream","repos/fixture/repo/releases/assets/"+i] for i in ["81","82"]]:
    with pathlib.Path("download.log").open("a") as f: f.write(args[-1]+"\\n")
    if args[-1].rsplit("/",1)[-1]==os.environ.get("FAIL_DOWNLOAD"): sys.exit(11)
    sys.stdout.write(os.environ["MOCK_KEY"] if args[-1].endswith("81") else os.environ["MOCK_PASSWORD"])
    sys.exit(0)
else:
    sys.exit(9)
for page in pages:
    print(json.dumps(page,indent=2))
phase = "assets" if "/assets?" in args[1] else "releases"
if phase == os.environ.get("FAIL_AFTER_PAGE"):
    sys.stdout.flush()
    sys.exit(13)
"""
FAKE_KEYTOOL = """#!/bin/sh
printf '%s\\n' called >> keytool.log
[ "$#" -eq 7 ] && [ "$1" = '-list' ] && [ "$2" = '-keystore' ] && [ "$3" = 'android/km.keystore' ] && [ "$4" = '-alias' ] && [ "$5" = 'km' ] && [ "$6" = '-storepass:env' ] && [ "$7" = 'KM_KS_PASS' ] &&
 [ "$KM_KS_PASS" = fixture-pass ] && [ "$(cat android/km.keystore)" = fixture-key ]
"""
RELEASE={"id":71,"draft":True,"tag_name":"km-signing-key","name":"km-signing"}
KEY={"id":81,"name":"km.keystore"}
PASSWORD={"id":82,"name":"ks.txt"}
class SigningLookup(unittest.TestCase):
    def run_step(self, releases, assets, password="fixture-pass", fail_list=False, fail_download="", inspect_keytool=False,
                 key="fixture-key", inspect_export=False, fail_after_page=""):
        with tempfile.TemporaryDirectory() as p:
            root=Path(p)
            (root/"android").mkdir()
            gh=root/"gh"
            gh.write_text(f"#!{sys.executable}\n"+FAKE_GH)
            gh.chmod(0o700)
            keytool=root/"keytool"
            keytool.write_text(FAKE_KEYTOOL)
            keytool.chmod(0o700)
            env=dict(os.environ,PATH=p+":"+os.environ["PATH"],GITHUB_REPOSITORY="fixture/repo",
                     GITHUB_ENV=str(root/"github_env"),MOCK_RELEASES=json.dumps(releases),
                     MOCK_ASSETS=json.dumps(assets),MOCK_PASSWORD=password,MOCK_KEY=key,FAIL_LIST="1" if fail_list else "0", FAIL_DOWNLOAD=fail_download, FAIL_AFTER_PAGE=fail_after_page)
            result=subprocess.run(["bash","-c",step()],cwd=root,env=env,capture_output=True,text=True)
            status = result.returncode,(root/"download.log").exists(),(root/"github_env").exists()
            if inspect_export:
                return (*status, (root/"github_env").read_bytes(),
                        result.stdout.splitlines())
            return (*status, (root/"keytool.log").exists()) if inspect_keytool else status
    def test_paged_exact_names(self):
        self.assertEqual(self.run_step([[dict(RELEASE, draft=False)],[RELEASE]],
                         [[dict(KEY,name="km.keystore.old")],[KEY],[PASSWORD]]),(0,True,True))
    def test_no_draft(self):
        self.assertEqual(self.run_step([[dict(RELEASE,draft=False)]],[[KEY,PASSWORD]]),(1,False,False))
    def test_duplicate_draft(self):
        self.assertEqual(self.run_step([[RELEASE],[dict(RELEASE,id=72)]],[[KEY,PASSWORD]]),(1,False,False))
    def test_partial_assets_do_not_download(self):
        self.assertEqual(self.run_step([[RELEASE]],[[KEY]]),(1,False,False))
    def test_duplicate_asset_across_pages(self):
        self.assertEqual(self.run_step([[RELEASE]],[[KEY,PASSWORD],[dict(KEY,id=83)]]),(1,False,False))
    def test_invalid_id_type(self):
        self.assertEqual(self.run_step([[RELEASE]],[[dict(KEY,id="oops"),PASSWORD]]),(1,False,False))
    def test_same_id_for_both_slots(self):
        self.assertEqual(self.run_step([[RELEASE]],[[KEY,dict(PASSWORD,id=81)]]),(1,False,False))
    def test_fetch_failure(self):
        self.assertEqual(self.run_step([[RELEASE]],[[KEY,PASSWORD]],fail_list=True),(8,False,False))
    def test_pagination_failure_after_valid_pages_blocks_all_signing_side_effects(self):
        for phase in ("releases", "assets"):
            with self.subTest(phase=phase):
                self.assertEqual(self.run_step([[RELEASE]], [[KEY, PASSWORD]],
                                               fail_after_page=phase, inspect_keytool=True),
                                 (13, False, False, False))

    def test_failed_download_is_not_exported(self):
        for asset in ("81", "82"):
            with self.subTest(asset=asset):
                self.assertEqual(self.run_step([[RELEASE]],[[KEY,PASSWORD]],
                                               fail_download=asset),(11,True,False))

    def test_empty_password_content_is_not_exported(self):
        self.assertEqual(self.run_step([[RELEASE]],[[KEY,PASSWORD]],password=""),(1,True,False))

    def test_multiline_or_carriage_return_password_is_not_exported(self):
        for suffix in ("\nshadow=fixture", "\rshadow=fixture"):
            with self.subTest(suffix=repr(suffix)):
                self.assertEqual(self.run_step([[RELEASE]],[[KEY,PASSWORD]],
                                              password="fixture-pass"+suffix,
                                              inspect_keytool=True),(1,True,False,False))

    def test_single_file_ending_lf_is_accepted(self):
        self.assertEqual(self.run_step([[RELEASE]],[[KEY,PASSWORD]],password="fixture-pass\n",
                                      inspect_keytool=True),(0,True,True,True))

    def test_release_name_and_tag_must_both_match(self):
        decoys=[dict(RELEASE,name="other"),dict(RELEASE,tag_name="other")]
        self.assertEqual(self.run_step([decoys],[[KEY,PASSWORD]]),(1,False,False))

    def test_zero_byte_keystore_response_stops_before_keytool_and_export(self):
        self.assertEqual(self.run_step([[RELEASE]], [[KEY, PASSWORD]], key="",
                                       inspect_keytool=True), (1, True, False, False))

    def test_wrong_nonempty_keystore_stops_after_keytool_without_export(self):
        self.assertEqual(self.run_step([[RELEASE]], [[KEY, PASSWORD]], key="not-the-fixture-key",
                                       inspect_keytool=True), (1, True, False, True))

    def test_success_exports_only_the_expected_environment_line(self):
        code, downloaded, exported, body, stdout = self.run_step(
            [[RELEASE]], [[KEY, PASSWORD]], inspect_export=True)
        self.assertEqual((code, downloaded, exported), (0, True, True))
        self.assertEqual(body, b"KM_KS_PASS=fixture-pass\n")
        self.assertEqual(stdout, ["::add-mask::fixture-pass"])

    def test_invalid_password_fails(self):
        self.assertEqual(self.run_step([[RELEASE]],[[KEY,PASSWORD]],password="not-the-fixture"),(1,True,False))

if __name__=="__main__":
    unittest.main()
