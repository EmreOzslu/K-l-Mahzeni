#!/usr/bin/env python3
"""Kısa ve atomik ajan sahipliği. Oyun veya main üzerinde yazma yapmaz."""
import argparse
from datetime import datetime, timedelta, timezone
import json
import os
import re
import subprocess
import sys
import unicodedata
import uuid

BRANCH = "ops/ajan-kilitleri"
REF = "refs/heads/" + BRANCH
ENTRY = "claims.json"
LIMIT = 128
OWN_PATHS = 8    # al ile yazılan yeni kilit en çok bu kadar yol
READ_PATHS = 16  # başka ajanın (ör. 9 yollu) eski kaydı okumayı kilitlemesin
GENERATED = {"index.html", "editor/index.html", "docs/oto/CHANGELOG.md",
             "docs/oto/HOOKS.md", "docs/oto/MODULES.md"}


class Stop(Exception):
    pass


def git(*args, data=None, ok=(0,), env=None):
    try:
        result = subprocess.run(["git", *args], input=data, capture_output=True,
                                text=True, encoding="utf-8", errors="replace",
                                timeout=25, env=dict(os.environ if env is None else env,
                                                     GIT_TERMINAL_PROMPT="0"))
    except subprocess.TimeoutExpired as exc:
        raise Stop("Git zaman aşımı. Devam etmeden önce kilit durumunu doğrula.") from exc
    if result.returncode not in ok:
        # Kimlik bilgisi içerebilecek uzak adresi veya ham Git çıktısını basma.
        raise Stop(f"Git {args[0]} başarısız. origin erişimini ve izinlerini kontrol et.")
    return result


def out(*args, **kwargs):
    return git(*args, **kwargs).stdout.strip()


def path(s):
    if len(s) > 180 or any(c in s for c in "\\*?[]") or any(ord(c) < 32 for c in s):
        raise Stop("Yol, depo içinde tek bir dosya veya klasör olmalı.")
    p = unicodedata.normalize("NFC", s).removeprefix("./").rstrip("/")
    if not p or any(piece in ("", ".", "..") or piece.casefold() == ".git" for piece in p.split("/")):
        raise Stop("Yol, depo içinde tek bir dosya veya klasör olmalı.")
    return p


def key(p):
    return unicodedata.normalize("NFC", p).casefold()


def inside(p, scope):
    a, b = key(p), key(scope)
    return a == b or a.startswith(b + "/")


def snapshot():
    r = git("ls-remote", "--exit-code", "--refs", "origin", REF, ok=(0, 2))
    if r.returncode == 2:
        return "", {}
    sha, ref = r.stdout.strip().split("\t", 1)
    if ref != REF or not re.fullmatch(r"[0-9a-f]{40}|[0-9a-f]{64}", sha):
        raise Stop("Kilit dalı doğrulanamadı.")
    if git("cat-file", "-e", sha, ok=(0, 1, 128)).returncode:
        git("fetch", "--quiet", "--no-tags", "--no-write-fetch-head", "origin", REF)
        if git("cat-file", "-e", sha, ok=(0, 1, 128)).returncode:
            raise Stop("Kilit dalı okuma sırasında değişti; tekrar dene.")
    obj = f"{sha}:{ENTRY}"
    if int(out("cat-file", "-s", obj)) > 262144:
        raise Stop("Kilit kaydı beklenenden büyük; düzenlemeye başlama.")
    try:
        doc = json.loads(out("show", obj))
        claims = doc["claims"]
        if doc["version"] != 1 or not isinstance(claims, dict) or len(claims) > LIMIT:
            raise ValueError("schema")
        for k, c in claims.items():
            if (not re.fullmatch(r"[A-Z0-9][A-Z0-9_.-]{0,31}", k)
                    or not isinstance(c["paths"], list) or not 1 <= len(c["paths"]) <= READ_PATHS
                    or not all(isinstance(c[key], str) for key in ("agent", "branch", "id", "base"))
                    or not all(path(p) == p for p in c["paths"])):
                raise ValueError("schema")
    except (ValueError, KeyError, TypeError, AttributeError) as exc:
        raise Stop("Kilit kaydı okunamadı; düzenlemeye başlama.") from exc
    return sha, claims


def publish(parent, claims):
    payload = json.dumps({"version": 1, "claims": claims}, sort_keys=True, ensure_ascii=False) + "\n"
    blob = out("hash-object", "-w", "--stdin", data=payload)
    tree = out("mktree", data=f"100644 blob {blob}\t{ENTRY}\n")
    # Bu dal sadece kilit metadata'sı içerir, oyun geçmişinden ayrıdır.
    env = dict(os.environ, GIT_AUTHOR_NAME="Kul Mahzeni koordinasyon",
               GIT_COMMITTER_NAME="Kul Mahzeni koordinasyon",
               GIT_AUTHOR_EMAIL="coordination@users.noreply.github.com",
               GIT_COMMITTER_EMAIL="coordination@users.noreply.github.com")
    parents = ("-p", parent) if parent else ()
    commit = out("commit-tree", tree, *parents, "-m", "Ajan kilitlerini güncelle", env=env)
    # Normal fast-forward push: iki kardeş commit aynı anda kazanamaz.
    return git("push", "--porcelain", "--no-follow-tags", "origin", f"{commit}:{REF}", ok=range(256)).returncode == 0


def branch():
    name = out("branch", "--show-current")
    if not name or name in {"main", "master", BRANCH}:
        raise Stop("Önce ayrı bir görev dalına geç.")
    return name


def owner(claim, b):
    return claim and claim["branch"] == b


def heartbeat(seconds):
    if not 300 <= seconds <= 86400:
        raise Stop("Kilit süresi 300–86400 saniye olmalı.")
    now = datetime.now(timezone.utc)
    return {"heartbeat": now.isoformat(timespec="seconds"),
            "expires_at": (now + timedelta(seconds=seconds)).isoformat(timespec="seconds")}


def lease_state(c):
    # Legacy claims without clocks are never silently released.
    try:
        expiration = datetime.fromisoformat(c["expires_at"])
        if expiration.tzinfo is None:
            return "süre bilinmiyor"
        return "süre geçmiş, doğrula" if expiration <= datetime.now(timezone.utc) else "nabız etkin"
    except (KeyError, ValueError, TypeError):
        return "süre bilinmiyor"


def summary(k, c):
    return f"{k} | {c['agent']} | {c['branch']} | {', '.join(c['paths'])} | {lease_state(c)}"


def execute(args):
    if args.command == "durum":
        claims = snapshot()[1]
        keys = [args.code] if args.code in claims else (sorted(claims) if not args.code else [])
        lines = [summary(k, claims[k]) for k in keys[:8]]
        if not lines:
            print("Etkin kilit yok.")
        else:
            output = "\n".join(lines)
            suffix = "\n[Devamı için: agent.py durum KOD]"
            print(output if len(keys) <= 8 and len(output) < 2400 else output[:2400-len(suffix)-1] + suffix)
        return
    b = branch()
    if args.command == "kontrol":
        c = snapshot()[1].get(args.code)
        if not owner(c, b):
            raise Stop("Bu görev dalında etkin kilit yok.")
        if git("merge-base", "--is-ancestor", c["base"], "HEAD", ok=(0, 1, 128)).returncode:
            raise Stop("Görev dalının tabanı değişti; kapsamı koordinatörle doğrula.")
        # -z kayıpsız yol; --no-renames taşımada hem eski hem yeni yolu denetler.
        changed = git("diff", "--name-only", "--no-renames", "-z", c["base"], "--").stdout.split("\0")
        changed += git("ls-files", "--others", "--exclude-standard", "-z").stdout.split("\0")
        bad = sorted({p for p in changed if p and p not in GENERATED
                      and not any(inside(p, scope) for scope in c["paths"])})
        if bad:
            raise Stop("Kapsam dışı: " + ", ".join(p[:180] for p in bad[:5]))
        print(f"{args.code} | yazma kapsamı uygun.")
        return
    if args.command == "al":
        if out("status", "--porcelain"):
            raise Stop("İşe başlamadan temiz bir görev kopyası kullan.")
        paths = list(dict.fromkeys(path(p) for p in args.path))
        if len(paths) > OWN_PATHS:
            raise Stop("En çok sekiz dosya veya klasör yolu gir.")
        desired = {"agent": args.agent, "branch": b, "paths": paths,
                   "id": uuid.uuid4().hex, "base": out("rev-parse", "HEAD"),
                   **heartbeat(args.sure)}
    release_id = None
    pulse_id = None
    pulse = heartbeat(args.sure) if args.command == "nabiz" else None
    for _ in range(4):
        parent, claims = snapshot()
        c = claims.get(args.code)
        if args.command == "al":
            if c == desired:
                print(f"Alındı: {args.code} | {b}")
                return
            if c:
                raise Stop(f"Görev dolu: {args.code} | {c['branch'][:100]}")
            if len(claims) >= LIMIT:
                raise Stop("Kilit listesi dolu; önce biten işleri bırak.")
            for k, other in claims.items():
                if other["branch"] == b or any(inside(p, q) or inside(q, p)
                        for p in desired["paths"] for q in other["paths"]):
                    raise Stop(f"Yazma alanı dolu: {k[:32]} | {other['branch'][:100]}")
            claims[args.code] = desired
        elif args.command == "nabiz":
            if not owner(c, b) or (pulse_id is not None and c["id"] != pulse_id):
                raise Stop("Bu görev dalındaki kilit değişti; nabız yazılmadı.")
            pulse_id = c["id"]
            if all(c.get(k) == v for k, v in pulse.items()):
                print(f"Nabız: {args.code} | {b}")
                return
            claims[args.code] = {**c, **pulse}
        else:
            if release_id is not None and (not c or c["id"] != release_id):
                print(f"Bırakıldı: {args.code}")
                return
            if not owner(c, b):
                raise Stop("Bu görev dalı kilidin sahibi değil.")
            release_id = c["id"]
            del claims[args.code]
        if publish(parent, claims):
            print(f"{ {'al': 'Alındı', 'birak': 'Bırakıldı', 'nabiz': 'Nabız'}[args.command]}: {args.code} | {b}")
            return
        if snapshot()[0] == parent:
            raise Stop("Kilit güncellenemedi. origin yazma iznini kontrol et; işe başlama.")
    raise Stop("Kilit dalı hızlı değişiyor; tekrar dene. İşe başlama.")


def main():
    p = argparse.ArgumentParser(description=__doc__)
    actions = p.add_subparsers(dest="command", required=True)
    for c in ("al", "durum", "kontrol", "birak", "nabiz"):
        sub = actions.add_parser(c)
        sub.add_argument("code", **({"nargs": "?"} if c == "durum" else {}), metavar="KOD")
        if c == "al":
            sub.add_argument("--ajan", dest="agent", choices=("codex", "opus", "gemini", "manual"), required=True)
            sub.add_argument("--yol", dest="path", action="append", required=True)
        if c in ("al", "nabiz"):
            sub.add_argument("--sure", type=int, default=14400, help="Nabız süresi (saniye); otomatik kilit silmez.")
    args = p.parse_args()
    if args.code:
        if not re.fullmatch(r"[A-Za-z0-9][A-Za-z0-9_.-]{0,31}", args.code):
            p.error("Geçersiz görev kodu.")
        args.code = args.code.upper()
    try:
        execute(args)
    except (Stop, ValueError) as exc:
        print(f"Dur: {exc}", file=sys.stderr)
        return 2
    return 0


if __name__ == "__main__":
    sys.exit(main())
