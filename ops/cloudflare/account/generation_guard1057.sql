-- DOT C6 staging only: install atomically in the SAME SAVES database, after
-- migration.sql, economy1054.sql and character1056.sql. Do not enable routes.
-- Empty-ledger first installation only; no importing/reassigning old value.
CREATE TABLE IF NOT EXISTS generation1057_installation (
  id INTEGER PRIMARY KEY CHECK(id=1)
);
INSERT INTO generation1057_installation(id)
SELECT CASE WHEN (SELECT COUNT(*) FROM sqlite_master WHERE type='trigger' AND name IN ('character1056_birth','character1056_reuse','character1056_retire'))<>3
 OR EXISTS(SELECT 1 FROM econ1054_events)
 OR EXISTS(SELECT 1 FROM econ1054_wallets)
 OR EXISTS(SELECT 1 FROM econ1054_items)
 OR EXISTS(SELECT 1 FROM econ1054_listings)
 OR EXISTS(SELECT 1 FROM econ1054_receipts) THEN 0 ELSE 1 END
WHERE NOT EXISTS(SELECT 1 FROM generation1057_installation WHERE id=1);
CREATE TABLE IF NOT EXISTS generation1057_aliases (
  actor TEXT PRIMARY KEY NOT NULL CHECK(length(actor)=71 AND substr(actor,1,6)='km-v10' AND substr(actor,7,1)=':' AND substr(actor,8) NOT GLOB '*[^0123456789abcdef]*'),
  generation_id TEXT NOT NULL UNIQUE REFERENCES character1056_generations(generation_id)
) WITHOUT ROWID;
-- SHA-256 is derived by a trusted server helper, not by any client or save.
-- SQLite's native constraints verify the association and live lifecycle.
CREATE VIEW IF NOT EXISTS generation1057_active AS
 SELECT a.actor,g.generation_id,g.account_id,g.slot
 FROM generation1057_aliases a JOIN character1056_generations g ON g.generation_id=a.generation_id
 JOIN save_slots s ON s.account_id=g.account_id AND s.slot=g.slot
 WHERE g.retired_rev IS NULL AND s.data IS NOT NULL AND s.rev>=g.born_rev;
CREATE TRIGGER IF NOT EXISTS generation1057_alias_guard BEFORE INSERT ON generation1057_aliases BEGIN
 SELECT CASE WHEN NOT EXISTS(SELECT 1 FROM character1056_generations g JOIN save_slots s ON s.account_id=g.account_id AND s.slot=g.slot WHERE g.generation_id=NEW.generation_id AND g.retired_rev IS NULL AND s.data IS NOT NULL AND s.rev>=g.born_rev) THEN RAISE(ABORT,'generation1057_inactive') END;
 -- Explicitly reject reassignment even if a privileged caller uses OR REPLACE.
 SELECT CASE WHEN EXISTS(SELECT 1 FROM generation1057_aliases WHERE (actor=NEW.actor OR generation_id=NEW.generation_id) AND (actor<>NEW.actor OR generation_id<>NEW.generation_id)) THEN RAISE(ABORT,'generation1057_immutable') END;
END;
CREATE TRIGGER IF NOT EXISTS generation1057_alias_no_update BEFORE UPDATE ON generation1057_aliases BEGIN SELECT RAISE(ABORT,'generation1057_immutable'); END;
CREATE TRIGGER IF NOT EXISTS generation1057_alias_no_delete BEFORE DELETE ON generation1057_aliases BEGIN SELECT RAISE(ABORT,'generation1057_immutable'); END;
-- Atomic at the event INSERT, not a prior HTTP/JS lookup. Save retirement,
-- debit, listing transfer and receipt serialize on the same database writer.
CREATE TRIGGER IF NOT EXISTS generation1057_event_active BEFORE INSERT ON econ1054_events BEGIN
 SELECT CASE WHEN NOT EXISTS(SELECT 1 FROM generation1057_active WHERE actor=NEW.actor) THEN RAISE(ABORT,'generation1057_inactive') END;
 SELECT CASE WHEN NEW.kind='buy' AND NOT EXISTS(
   SELECT 1 FROM econ1054_listings l JOIN generation1057_active a ON a.actor=l.seller WHERE l.id=NEW.listing_id AND l.state='open'
 ) THEN RAISE(ABORT,'generation1057_seller_inactive') END;
END;
-- Retirement never deletes or moves old balances, items, listings or receipts.
-- A later hero gets a distinct alias and no historical assets.
