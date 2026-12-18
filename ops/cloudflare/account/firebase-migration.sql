CREATE TABLE IF NOT EXISTS beta_allowlist (
 email TEXT PRIMARY KEY NOT NULL CHECK(email=lower(email) AND length(email) BETWEEN 3 AND 254),
 approved INTEGER NOT NULL CHECK(approved IN (0,1)),
 updated_at INTEGER NOT NULL DEFAULT (unixepoch())
) WITHOUT ROWID;
