Use existing Firebase Auth project kul-mahzeni (no Admin SDK credentials in the
Worker, no paid Zero Trust plan). Worker entry firebase-worker.mjs, with
assets.run_worker_first=true for every route and preview. Bind SAVES to a private
D1 DB with both migration.sql and firebase-migration.sql applied. Set OWNER_UID
to the verified existing Firebase user UID of emrecanozuslu@gmail.com. The owner
is both pinned by that UID and email; other users cannot list or edit access.
Set SESSION_SECRET to 32 random bytes as 64 lowercase hex characters in Worker
Secrets, not plaintext vars or source. Use unique secret per environment.

The Firebase client sign-in page should exchange getIdToken() using POST
/api/session (Authorization: Bearer); Worker returns a maximum 30-minute,
HTTPS-only HttpOnly session. Email must be verified and token issuer/audience
must be the exact project. Refresh via the Firebase client before session expiry.
The worker uses Google's Secure Token public JWKS. Token revocation at Firebase
itself is not checked by this implementation; beta allowlist removal is
enforced on every protected request, including assets and active sessions.
Use exact account UID as the Cloud Save key; old save slots remain separate until
the owner selects a migration workflow. The owner management and login UI live at /signin.html. Include signin.html, signin.mjs and signin.css in private beta asset deployment. Set FIREBASE_WEB_API_KEY to the Firebase Web API key (public client identifier); do not use an admin secret. Bind ASKS to the public demo's D1 request DB in this same Cloudflare account so the owner can see pending requests. Only owner can access /api/admin/requests. Missing binding is shown as a real error in the panel.
GET /api/admin/access lists up to 500 entries; PUT takes {email, approved}.
Only /signin.html, /signin.mjs, /signin.css are public; do not place game content
in those files. Audit that static assets remain protected on preview URLs and
that demo cannot reach full assets on any alternative host. Firebase Auth's
authorized domains list must include the Worker hostname where the SDK needs it.
Run node firebase-checks.mjs and node checks.mjs before integration.

Private beta gameplay integration (local candidate)
- Generate private beta index with `node patch-game.mjs original-full.html beta-assets/index.html`;
  do not use the demo source for the real beta. Build script verifies expected existing
  save functions and the account UI before writing a separate file. Ship
  save-scope.js, gameplay-save.mjs and client.mjs in protected beta assets.
- Use Cloudflare assets html_handling="none", run_worker_first=true. Worker injects
  signed-session-scoped seed at start of head; a synchronous script wraps this
  account's entire localStorage before any existing game script. Anonymous and
  previous users' keys are not deleted, read, or uploaded by the adapter. This is
  isolation for honest browser sessions on shared devices, not encryption at rest
  against browser owners/devtools.
- The game menu's Bulut kayıtları dialog uses existing slots and explicitly uploads
  or restores one slot. Existing fills are not overwritten without confirmation;
  new lookup plus revision checks prevent overwriting changes during confirmation.
  Empty cloud slots do not delete game data. First import of preexisting browser data
  must use the game's existing export/import feature manually. Beta and demo remain
  separate. Automatic background cloud saves are not enabled.
- Unit scope verification: `node scope-checks.mjs`. A real-Chromium harness is
  included (`node browser-checks.cjs`); current environment's executable is missing
  and managed download is denied, so browser smoke test remains required.

Owner-only sign-in: `/signin.html?mode=owner`. This view never creates an account. The owner header only adds a server-side restriction: verified existing owner UID + email are still required before issuing a cookie. The Firebase reset control is explicitly user-triggered and gives the same confirmation for existing and unknown accounts; it never creates a different UID or changes the save tables. Testers use the existing `/signin.html` path.

After a verified sign-in the server issues the HttpOnly cookie and the browser opens a fixed role destination: `/yonetim` (owner) or `/` (approved testers). The owner page checks the same verified UID on the Worker, and cookie failures send users to an explicit recovery screen instead of silently looping. No permissions or save records are migrated.

Browser sign-in finishes with a same-origin top-level form POST to `/api/session/finish` and a 303 plus the secure session cookie in one response. The URL never contains the Firebase token. Normal sign-in opens the game even for the owner (unchanged owner privileges); explicit owner sign-in opens `/yonetim`. Local-storage restrictions report separately from missing authentication.

The packaged beta installs its cloud-save bridge *inside* the game closure (where the title state and slot functions live). The account client returns the verified account ID to that bridge. The game smoke test opens the real packaged menu, opens cloud saves and advances to character selection in desktop and phone-sized Chromium.

If Google’s public signing-key cache is missing a key or local signature verification is unavailable, the Worker sends the original token to the existing Firebase project’s official accounts:lookup. Firebase must verify it and return the same verified account ID and email; mismatches/errors fail closed. Existing owner UID checks and save isolation are unchanged.
