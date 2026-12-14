CREATE TABLE IF NOT EXISTS save_slots (
  account_id TEXT NOT NULL,
  slot INTEGER NOT NULL CHECK(slot BETWEEN 0 AND 15),
  rev INTEGER NOT NULL CHECK(rev>0),
  data TEXT,
  updated_at INTEGER NOT NULL DEFAULT (unixepoch()),
  PRIMARY KEY(account_id,slot)
) WITHOUT ROWID;
