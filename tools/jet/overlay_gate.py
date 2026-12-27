#!/usr/bin/env python3
"""Local-only production overlay preflight: real patcher, temp output, stable contracts."""
import argparse
from hashlib import sha256
from html.parser import HTMLParser
import json
from pathlib import Path
import subprocess
import tempfile

ROOT = Path(__file__).resolve().parents[2]
MARKER = "<!--KM_PRIVATE_SAVE_BOOTSTRAP-->"


class Scripts(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=False)
        self.scripts = []
        self.current = None

    def handle_starttag(self, tag, attrs):
        if tag == "script":
            self.current = dict(attrs), []

    def handle_data(self, data):
        if self.current is not None:
            self.current[1].append(data)

    def handle_endtag(self, tag):
        if tag == "script" and self.current is not None:
            self.scripts.append((self.current[0], "".join(self.current[1])))
            self.current = None


def contracts(original, output):
    checks = {
        "original_not_patched": MARKER not in original,
        "one_bootstrap": output.count(MARKER) == 1,
        "head_bootstrap_before_script": 0 <= output.find("<head") < output.find(MARKER)
            < output.lower().find("<script"),
        "legacy_firebase_disabled": output.count("const FB5={apiKey:'',projectId:''};") == 1,
        "save_module_once": output.count('src="/gameplay-save-canonical.mjs"') == 1 and 'src="/gameplay-save.mjs"' not in output,
        "game_save_before_body_close": 0 <= output.find('src="/gameplay-save-canonical.mjs"') < output.lower().rfind("</body>"),
        "brorest_label_once": output.count('id="kmBrorest"') == 1,
    }
    return checks


def execute(input_file):
    original_bytes = input_file.read_bytes()
    original = original_bytes.decode("utf-8")
    with tempfile.TemporaryDirectory(prefix="ash-overlay-") as temp:
        target = Path(temp) / "patched.html"
        subprocess.run(["node", str(ROOT / "ops/cloudflare/account/patch-game.mjs"),
                        str(input_file), str(target)], cwd=ROOT, check=True, timeout=120)
        patched = target.read_text(encoding="utf-8")
        checks = contracts(original, patched)
        parser = Scripts()
        parser.feed(patched)
        parser.close()
        count = 0
        for attrs, code in parser.scripts:
            if attrs.get("src") or attrs.get("type", "").lower() not in ("", "module", "text/javascript", "application/javascript"):
                continue
            script = Path(temp) / ("script-%d.%s" % (count, "mjs" if attrs.get("type") == "module" else "js"))
            script.write_text(code, encoding="utf-8")
            subprocess.run(["node", "--check", str(script)], check=True, timeout=30)
            count += 1
        checks["inline_scripts_checked"] = count > 0
        checks["input_unchanged"] = input_file.read_bytes() == original_bytes
        return {"checks": checks, "inline_scripts": count,
                "input_sha256": sha256(original_bytes).hexdigest(),
                "output_sha256": sha256(target.read_bytes()).hexdigest(),
                "production_release_verified": False,
                "passed": all(checks.values())}


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--input", type=Path, default=ROOT / "index.html")
    args = parser.parse_args(argv)
    result = execute(args.input.resolve())
    print(json.dumps(result, indent=2))
    return 0 if result["passed"] else 1


if __name__ == "__main__":
    raise SystemExit(main())
