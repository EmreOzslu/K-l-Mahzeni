-- DOT C6 identity-only staging. Apply AFTER the existing save_slots migration.
-- Do not import old active slots, client JSON, createdAt, balances or items.
-- These hooks observe the actual existing save-slot CAS statement, so a failed
-- registry change rolls back the corresponding save mutation too.
CREATE TABLE IF NOT EXISTS character1056_generations (
  account_id TEXT NOT NULL CHECK(typeof(account_id)='text' AND length(account_id) BETWEEN 1 AND 200),
  slot INTEGER NOT NULL CHECK(typeof(slot)='integer' AND slot BETWEEN 0 AND 15),
  born_rev INTEGER NOT NULL CHECK(typeof(born_rev)='integer' AND born_rev>0),
  generation_id TEXT NOT NULL UNIQUE CHECK(typeof(generation_id)='text' AND length(generation_id)=32 AND generation_id NOT GLOB '*[^0123456789abcdef]*'),
  source TEXT NOT NULL CHECK(source IN ('first_write','reuse')),
  retired_rev INTEGER NULL CHECK(retired_rev IS NULL OR (typeof(retired_rev)='integer' AND retired_rev>born_rev)),
  CHECK((source='first_write' AND born_rev=1) OR (source='reuse' AND born_rev>1)),
  PRIMARY KEY(account_id,slot,born_rev)
) WITHOUT ROWID;
CREATE UNIQUE INDEX IF NOT EXISTS character1056_one_active ON character1056_generations(account_id,slot) WHERE retired_rev IS NULL;
-- No standalone user-facing creation/retirement methods; the table reflects
-- the accepted database transition. Source 'first_write' is NOT proof of an
-- explicit create intent: legacy rev0 PUT may carry an ordinary snapshot.
CREATE TRIGGER IF NOT EXISTS character1056_open_guard BEFORE INSERT ON character1056_generations BEGIN
  SELECT CASE WHEN NEW.retired_rev IS NOT NULL OR NOT EXISTS(SELECT 1 FROM save_slots s WHERE s.account_id=NEW.account_id AND s.slot=NEW.slot AND s.rev=NEW.born_rev AND s.data IS NOT NULL) THEN RAISE(ABORT,'character1056_invalid_open') END;
END;
CREATE TRIGGER IF NOT EXISTS character1056_immutable BEFORE UPDATE ON character1056_generations BEGIN
  SELECT CASE WHEN NEW.account_id IS NOT OLD.account_id OR NEW.slot IS NOT OLD.slot OR NEW.born_rev IS NOT OLD.born_rev OR NEW.generation_id IS NOT OLD.generation_id OR NEW.source IS NOT OLD.source OR OLD.retired_rev IS NOT NULL OR NEW.retired_rev IS NULL OR NOT EXISTS(SELECT 1 FROM save_slots s WHERE s.account_id=OLD.account_id AND s.slot=OLD.slot AND s.rev=NEW.retired_rev AND s.data IS NULL) THEN RAISE(ABORT,'character1056_immutable') END;
END;
CREATE TRIGGER IF NOT EXISTS character1056_no_delete BEFORE DELETE ON character1056_generations BEGIN SELECT RAISE(ABORT,'character1056_immutable'); END;
-- No backfill: only future non-null rev1 inserts allocate an identity.
CREATE TRIGGER IF NOT EXISTS character1056_birth AFTER INSERT ON save_slots WHEN NEW.rev=1 AND NEW.data IS NOT NULL BEGIN
  INSERT INTO character1056_generations(account_id,slot,born_rev,generation_id,source,retired_rev) VALUES(NEW.account_id,NEW.slot,NEW.rev,lower(hex(randomblob(16))),'first_write',NULL);
END;
-- A reuse follows the existing worker's explicit-create validation and CAS.
-- The trigger only consumes the accepted row transition, never the payload.
CREATE TRIGGER IF NOT EXISTS character1056_reuse AFTER UPDATE OF data ON save_slots WHEN OLD.data IS NULL AND NEW.data IS NOT NULL AND NEW.rev=OLD.rev+1 AND NEW.account_id=OLD.account_id AND NEW.slot=OLD.slot BEGIN
  INSERT INTO character1056_generations(account_id,slot,born_rev,generation_id,source,retired_rev) VALUES(NEW.account_id,NEW.slot,NEW.rev,lower(hex(randomblob(16))),'reuse',NULL);
END;
-- If an occupied legacy slot was never registered, retiring it updates zero
-- registry rows; existing tombstone semantics are unchanged.
CREATE TRIGGER IF NOT EXISTS character1056_retire AFTER UPDATE OF data ON save_slots WHEN OLD.data IS NOT NULL AND NEW.data IS NULL AND NEW.rev=OLD.rev+1 AND NEW.account_id=OLD.account_id AND NEW.slot=OLD.slot BEGIN
  UPDATE character1056_generations SET retired_rev=NEW.rev WHERE account_id=NEW.account_id AND slot=NEW.slot AND retired_rev IS NULL;
END;
