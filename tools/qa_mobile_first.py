#!/usr/bin/env python3
"""Serial, isolated Playwright regression gate; never logs into the live game."""
import argparse
import importlib.util
import os
from pathlib import Path
import subprocess
import sys
import time

ROOT = Path(__file__).resolve().parents[1]
CHECKS = {
    "ilk-mahzen": "early_crypt_web.py",
    "dokunma": "mobile_touch_qa.py",
    "canta": "inv_a7_web.py",
}
# Clear optional A/B overrides: this gate must test exactly the current build.
OVERRIDES = (
    "KM_FIRST_FLOOR_BASE", "KM_CRYPT_SOURCE", "KM_CRYPT_POST",
    "KM_BOSS_ASSET_ROOT", "KM_TOUCH_PATCH", "KM_INVQ_PATCH", "KM_INVQ_HTML",
)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--only", action="append", choices=CHECKS)
    parser.add_argument("--chromium", help="Optional absolute path to a Chromium executable")
    args = parser.parse_args()
    if importlib.util.find_spec("playwright") is None:
        parser.error("Playwright is missing. Install it in an isolated Python environment.")
    if not (ROOT / "index.html").is_file():
        parser.error("A built checkout with index.html is required.")
    env = {key: value for key, value in os.environ.items() if key not in OVERRIDES}
    env.update(KM_GAME_ROOT=str(ROOT), KM_TOUCH_ROOT=str(ROOT), PYTHONDONTWRITEBYTECODE="1")
    if args.chromium:
        env["KM_CHROMIUM"] = str(Path(args.chromium).resolve(strict=True))
    selected = dict.fromkeys(args.only or CHECKS)
    failures = []
    for label in selected:
        started = time.monotonic()
        try:
            result = subprocess.run(
                [sys.executable, str(ROOT / "tools" / "tests" / CHECKS[label])],
                cwd=ROOT, env=env, check=False, timeout=240,
            )
            status = "GEÇTİ" if result.returncode == 0 else f"KALDI ({result.returncode})"
        except subprocess.TimeoutExpired:
            status = "KALDI (zaman aşımı)"
        print(f"{label}: {status} · {time.monotonic()-started:.1f}s", flush=True)
        if status != "GEÇTİ":
            failures.append(label)
    print("Mobil Chromium benzetimi. APK kurulumu, fiziksel FPS ve uçtan uca doğal oynanış testi değildir.")
    return int(bool(failures))


if __name__ == "__main__":
    raise SystemExit(main())
