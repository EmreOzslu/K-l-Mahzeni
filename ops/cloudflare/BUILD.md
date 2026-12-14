# Kapalı beta dağıtımı
Bu aday `main` veya canlı yayın değildir. Workers Builds üzerinde yalnız EmreOzslu/K-l-Mahzeni deposuna bağlan. Canlı üretim dalına geçmeden önce hazırlık dağıtımını doğrula. GitHub uygulamasına All repositories izni verme.
- Root directory: repository root.
- Build command: node ops/cloudflare/assemble.mjs "$PWD" "$PWD/ops/cloudflare/account" "$WORKERS_CI_COMMIT_SHA"
- Deploy command: npx --yes wrangler@4.173.1 deploy --config ops/cloudflare/beta.wrangler.jsonc
- Runtime Variable: Firebase Web API key (public client key only), OWNER_UID pinned to the verified owner, and SESSION_SECRET encrypted in Worker Secrets. Never commit these.
- Before elevating the beta: verify signed-in owner, an explicitly allowed tester, an unapproved user, revoked cookie, direct asset deny, cloud slot separation and version notification. If any gate is not proven, keep the old private beta and the public two-dungeon demo.
- Demo public intake currently uses a separate approved backend; do not show an empty pending list as authoritative until the same live intake is wired or its records are explicitly migrated. Do not store or test with player emails.
- Build tooling accepts each specifically reviewed private asset and enforces Worker-first authentication on every request; do not upload the beta artifact using a static-only uploader.
