# Cloud-only characters in the protected web beta

- Existing and new characters are played directly from the signed-in account’s server slots. Opening a list or character is read-only. New character creation is committed before entering play.
- Local-only legacy bytes are kept, not listed, imported, overwritten or deleted. Network uncertainty or a deleted revision is not an empty slot. Conflicting draft bytes are preserved privately on the device and are never a second playable character.
- Confirmed gameplay writes use the existing server revision check; stale writes do not replace newer slots. After account change the previous game view returns to sign-in. No schema, account role, leaderboard or public demo changes.
- Validated in independent Chromium contexts against synthetic accounts and the staged same-origin save contract: existing list, native XP CAS, creation first write, other-tab visibility, stale conflict, sign-in redirect, legacy preservation. No live player slot was changed during tests. Native APK behavior is unchanged.
