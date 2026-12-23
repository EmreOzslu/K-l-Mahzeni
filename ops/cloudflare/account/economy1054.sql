-- C6 staging only. Never import save_slots.data, P.gold or legacy iid as proof.
-- D1 serializes each event INSERT. SQLite triggers apply all dependent changes
-- in that single statement; any RAISE rolls the entire event back.
CREATE TABLE IF NOT EXISTS econ1054_wallets (
  owner TEXT PRIMARY KEY NOT NULL CHECK(typeof(owner)='text' AND length(owner) BETWEEN 1 AND 200),
  gold INTEGER NOT NULL CHECK(typeof(gold)='integer' AND gold BETWEEN 0 AND 1000000000000)
) WITHOUT ROWID;
CREATE TABLE IF NOT EXISTS econ1054_items (
  id TEXT PRIMARY KEY NOT NULL CHECK(length(id) BETWEEN 1 AND 128),
  owner TEXT NOT NULL CHECK(length(owner) BETWEEN 1 AND 200),
  generation INTEGER NOT NULL DEFAULT 0 CHECK(typeof(generation)='integer' AND generation BETWEEN 0 AND 2147483647),
  payload TEXT NOT NULL CHECK(length(CAST(payload AS BLOB)) BETWEEN 2 AND 6000 AND json_valid(payload) AND json_type(payload)='object'),
  escrow TEXT NULL
) WITHOUT ROWID;
CREATE TABLE IF NOT EXISTS econ1054_listings (
  id TEXT PRIMARY KEY NOT NULL CHECK(length(id) BETWEEN 1 AND 128),
  seller TEXT NOT NULL CHECK(length(seller) BETWEEN 1 AND 200),
  item_id TEXT NOT NULL REFERENCES econ1054_items(id),
  generation INTEGER NOT NULL CHECK(typeof(generation)='integer' AND generation BETWEEN 0 AND 2147483646),
  price INTEGER NOT NULL CHECK(typeof(price)='integer' AND price BETWEEN 1 AND 50000000),
  state TEXT NOT NULL CHECK(state IN ('open','sold','paid','back')),
  buyer TEXT NULL,
  CHECK((state IN ('open','back') AND buyer IS NULL) OR (state IN ('sold','paid') AND buyer IS NOT NULL AND buyer<>seller))
) WITHOUT ROWID;
CREATE UNIQUE INDEX IF NOT EXISTS econ1054_one_open_item ON econ1054_listings(item_id) WHERE state='open';
CREATE INDEX IF NOT EXISTS econ1054_list_by_seller ON econ1054_listings(seller,state);
CREATE TABLE IF NOT EXISTS econ1054_events (
  actor TEXT NOT NULL CHECK(length(actor) BETWEEN 1 AND 200),
  op_id TEXT NOT NULL CHECK(length(op_id) BETWEEN 3 AND 130),
  kind TEXT NOT NULL CHECK(kind IN ('grant_gold','grant_item','list','buy','withdraw','payout')),
  listing_id TEXT NULL CHECK(listing_id IS NULL OR length(listing_id) BETWEEN 1 AND 128),
  item_id TEXT NULL CHECK(item_id IS NULL OR length(item_id) BETWEEN 1 AND 128),
  generation INTEGER NULL CHECK(generation IS NULL OR (typeof(generation)='integer' AND generation BETWEEN 0 AND 2147483646)),
  amount INTEGER NULL CHECK(amount IS NULL OR (typeof(amount)='integer' AND amount BETWEEN 1 AND 1000000000000)),
  payload TEXT NULL CHECK(payload IS NULL OR (length(CAST(payload AS BLOB)) BETWEEN 2 AND 6000 AND json_valid(payload) AND json_type(payload)='object')),
  grant_key TEXT NULL UNIQUE CHECK(grant_key IS NULL OR length(grant_key) BETWEEN 1 AND 128),
  CHECK((kind='grant_gold' AND grant_key IS NOT NULL AND op_id='g:'||grant_key AND amount IS NOT NULL AND listing_id IS NULL AND item_id IS NULL AND generation IS NULL AND payload IS NULL)
     OR (kind='grant_item' AND grant_key IS NOT NULL AND op_id='g:'||grant_key AND amount IS NULL AND listing_id IS NULL AND item_id IS NOT NULL AND generation IS NULL AND payload IS NOT NULL)
     OR (kind='list' AND grant_key IS NULL AND substr(op_id,1,2)='m:' AND listing_id IS NOT NULL AND item_id IS NOT NULL AND generation IS NOT NULL AND amount BETWEEN 1 AND 50000000 AND amount IS NOT NULL AND payload IS NULL)
     OR (kind IN ('buy','withdraw','payout') AND grant_key IS NULL AND substr(op_id,1,2)='m:' AND listing_id IS NOT NULL AND item_id IS NULL AND generation IS NULL AND amount IS NULL AND payload IS NULL)),
  PRIMARY KEY(actor,op_id)
) WITHOUT ROWID;
CREATE TABLE IF NOT EXISTS econ1054_receipts (
  actor TEXT NOT NULL,
  op_id TEXT NOT NULL,
  kind TEXT NOT NULL,
  listing_id TEXT NULL,
  item_id TEXT NULL,
  generation INTEGER NULL,
  amount INTEGER NOT NULL CHECK(typeof(amount)='integer' AND amount>=0),
  balance INTEGER NOT NULL CHECK(typeof(balance)='integer' AND balance BETWEEN 0 AND 1000000000000),
  state TEXT NOT NULL,
  PRIMARY KEY(actor,op_id),
  FOREIGN KEY(actor,op_id) REFERENCES econ1054_events(actor,op_id)
) WITHOUT ROWID;
-- History is append-only; receipts never reflect a later listing/balance state.
CREATE TRIGGER IF NOT EXISTS econ1054_events_no_update BEFORE UPDATE ON econ1054_events BEGIN SELECT RAISE(ABORT,'e1054_history_immutable'); END;
CREATE TRIGGER IF NOT EXISTS econ1054_events_no_delete BEFORE DELETE ON econ1054_events BEGIN SELECT RAISE(ABORT,'e1054_history_immutable'); END;
CREATE TRIGGER IF NOT EXISTS econ1054_receipts_no_update BEFORE UPDATE ON econ1054_receipts BEGIN SELECT RAISE(ABORT,'e1054_history_immutable'); END;
CREATE TRIGGER IF NOT EXISTS econ1054_receipts_no_delete BEFORE DELETE ON econ1054_receipts BEGIN SELECT RAISE(ABORT,'e1054_history_immutable'); END;
CREATE TRIGGER IF NOT EXISTS econ1054_gold BEFORE INSERT ON econ1054_events WHEN NEW.kind='grant_gold' BEGIN
  SELECT CASE WHEN COALESCE((SELECT gold FROM econ1054_wallets WHERE owner=NEW.actor),0)>1000000000000-NEW.amount THEN RAISE(ABORT,'e1054_balance_limit') END;
END;
CREATE TRIGGER IF NOT EXISTS econ1054_item BEFORE INSERT ON econ1054_events WHEN NEW.kind='grant_item' BEGIN
  SELECT CASE WHEN EXISTS(SELECT 1 FROM econ1054_items WHERE id=NEW.item_id) THEN RAISE(ABORT,'e1054_item_conflict') END;
  SELECT CASE WHEN COALESCE(json_extract(NEW.payload,'$.kind')='gear' AND json_type(NEW.payload,'$.rar')='integer' AND json_extract(NEW.payload,'$.rar') BETWEEN 2 AND 5 AND COALESCE(json_extract(NEW.payload,'$.unid'),0)=0 AND COALESCE(json_extract(NEW.payload,'$.lock'),0)=0 AND COALESCE(json_extract(NEW.payload,'$.bound'),0)=0 AND COALESCE(json_extract(NEW.payload,'$.kopya735'),0)=0,0)=0 THEN RAISE(ABORT,'e1054_invalid_item') END;
END;
CREATE TRIGGER IF NOT EXISTS econ1054_list BEFORE INSERT ON econ1054_events WHEN NEW.kind='list' BEGIN
  SELECT CASE WHEN NOT EXISTS(SELECT 1 FROM econ1054_items WHERE id=NEW.item_id AND owner=NEW.actor) THEN RAISE(ABORT,'e1054_item_not_owned') END;
  SELECT CASE WHEN NOT EXISTS(SELECT 1 FROM econ1054_items WHERE id=NEW.item_id AND generation=NEW.generation AND escrow IS NULL) THEN RAISE(ABORT,'e1054_stale_item') END;
  SELECT CASE WHEN EXISTS(SELECT 1 FROM econ1054_listings WHERE id=NEW.listing_id) THEN RAISE(ABORT,'e1054_listing_conflict') END;
  SELECT CASE WHEN (SELECT COUNT(*) FROM econ1054_listings WHERE seller=NEW.actor AND state IN ('open','sold'))>=8 THEN RAISE(ABORT,'e1054_listing_limit') END;
END;
CREATE TRIGGER IF NOT EXISTS econ1054_buy BEFORE INSERT ON econ1054_events WHEN NEW.kind='buy' BEGIN
  SELECT CASE WHEN NOT EXISTS(SELECT 1 FROM econ1054_listings WHERE id=NEW.listing_id AND state='open') THEN RAISE(ABORT,'e1054_listing_not_open') END;
  SELECT CASE WHEN EXISTS(SELECT 1 FROM econ1054_listings WHERE id=NEW.listing_id AND seller=NEW.actor) THEN RAISE(ABORT,'e1054_self_purchase') END;
  SELECT CASE WHEN NOT EXISTS(SELECT 1 FROM econ1054_listings l JOIN econ1054_items i ON i.id=l.item_id AND i.owner=l.seller AND i.generation=l.generation AND i.escrow=l.id WHERE l.id=NEW.listing_id) THEN RAISE(ABORT,'e1054_escrow_mismatch') END;
  SELECT CASE WHEN COALESCE((SELECT gold FROM econ1054_wallets WHERE owner=NEW.actor),0)<(SELECT price FROM econ1054_listings WHERE id=NEW.listing_id) THEN RAISE(ABORT,'e1054_insufficient_verified_gold') END;
END;
CREATE TRIGGER IF NOT EXISTS econ1054_withdraw BEFORE INSERT ON econ1054_events WHEN NEW.kind='withdraw' BEGIN
  SELECT CASE WHEN NOT EXISTS(SELECT 1 FROM econ1054_listings WHERE id=NEW.listing_id AND seller=NEW.actor AND state='open') THEN RAISE(ABORT,'e1054_not_open_owner') END;
  SELECT CASE WHEN NOT EXISTS(SELECT 1 FROM econ1054_listings l JOIN econ1054_items i ON i.id=l.item_id AND i.owner=l.seller AND i.generation=l.generation AND i.escrow=l.id WHERE l.id=NEW.listing_id) THEN RAISE(ABORT,'e1054_escrow_mismatch') END;
END;
CREATE TRIGGER IF NOT EXISTS econ1054_payout BEFORE INSERT ON econ1054_events WHEN NEW.kind='payout' BEGIN
  SELECT CASE WHEN NOT EXISTS(SELECT 1 FROM econ1054_listings WHERE id=NEW.listing_id AND seller=NEW.actor AND state='sold') THEN RAISE(ABORT,'e1054_not_sold_owner') END;
  SELECT CASE WHEN COALESCE((SELECT gold FROM econ1054_wallets WHERE owner=NEW.actor),0)>1000000000000-(SELECT price*9/10 FROM econ1054_listings WHERE id=NEW.listing_id) THEN RAISE(ABORT,'e1054_balance_limit') END;
END;
CREATE TRIGGER IF NOT EXISTS econ1054_apply_gold AFTER INSERT ON econ1054_events WHEN NEW.kind='grant_gold' BEGIN
  INSERT INTO econ1054_wallets(owner,gold) VALUES(NEW.actor,NEW.amount) ON CONFLICT(owner) DO UPDATE SET gold=gold+NEW.amount;
  INSERT INTO econ1054_receipts VALUES(NEW.actor,NEW.op_id,NEW.kind,NULL,NULL,NULL,NEW.amount,(SELECT gold FROM econ1054_wallets WHERE owner=NEW.actor),'credited');
END;
CREATE TRIGGER IF NOT EXISTS econ1054_apply_item AFTER INSERT ON econ1054_events WHEN NEW.kind='grant_item' BEGIN
  INSERT INTO econ1054_items(id,owner,generation,payload,escrow) VALUES(NEW.item_id,NEW.actor,0,NEW.payload,NULL);
  INSERT INTO econ1054_receipts VALUES(NEW.actor,NEW.op_id,NEW.kind,NULL,NEW.item_id,0,0,COALESCE((SELECT gold FROM econ1054_wallets WHERE owner=NEW.actor),0),'owned');
END;
CREATE TRIGGER IF NOT EXISTS econ1054_apply_list AFTER INSERT ON econ1054_events WHEN NEW.kind='list' BEGIN
  INSERT INTO econ1054_listings VALUES(NEW.listing_id,NEW.actor,NEW.item_id,NEW.generation,NEW.amount,'open',NULL);
  UPDATE econ1054_items SET escrow=NEW.listing_id WHERE id=NEW.item_id;
  INSERT INTO econ1054_receipts VALUES(NEW.actor,NEW.op_id,NEW.kind,NEW.listing_id,NEW.item_id,NEW.generation,NEW.amount,COALESCE((SELECT gold FROM econ1054_wallets WHERE owner=NEW.actor),0),'open');
END;
CREATE TRIGGER IF NOT EXISTS econ1054_apply_buy AFTER INSERT ON econ1054_events WHEN NEW.kind='buy' BEGIN
  UPDATE econ1054_wallets SET gold=gold-(SELECT price FROM econ1054_listings WHERE id=NEW.listing_id) WHERE owner=NEW.actor;
  UPDATE econ1054_items SET owner=NEW.actor,generation=generation+1,escrow=NULL WHERE id=(SELECT item_id FROM econ1054_listings WHERE id=NEW.listing_id);
  UPDATE econ1054_listings SET state='sold',buyer=NEW.actor WHERE id=NEW.listing_id;
  INSERT INTO econ1054_receipts SELECT NEW.actor,NEW.op_id,NEW.kind,l.id,l.item_id,l.generation+1,l.price,w.gold,'sold' FROM econ1054_listings l JOIN econ1054_wallets w ON w.owner=NEW.actor WHERE l.id=NEW.listing_id;
END;
CREATE TRIGGER IF NOT EXISTS econ1054_apply_withdraw AFTER INSERT ON econ1054_events WHEN NEW.kind='withdraw' BEGIN
  UPDATE econ1054_items SET generation=generation+1,escrow=NULL WHERE id=(SELECT item_id FROM econ1054_listings WHERE id=NEW.listing_id);
  UPDATE econ1054_listings SET state='back' WHERE id=NEW.listing_id;
  INSERT INTO econ1054_receipts SELECT NEW.actor,NEW.op_id,NEW.kind,l.id,l.item_id,l.generation+1,0,COALESCE((SELECT gold FROM econ1054_wallets WHERE owner=NEW.actor),0),'back' FROM econ1054_listings l WHERE l.id=NEW.listing_id;
END;
CREATE TRIGGER IF NOT EXISTS econ1054_apply_payout AFTER INSERT ON econ1054_events WHEN NEW.kind='payout' BEGIN
  INSERT INTO econ1054_wallets(owner,gold) SELECT NEW.actor,price*9/10 FROM econ1054_listings WHERE id=NEW.listing_id ON CONFLICT(owner) DO UPDATE SET gold=gold+excluded.gold;
  UPDATE econ1054_listings SET state='paid' WHERE id=NEW.listing_id;
  INSERT INTO econ1054_receipts SELECT NEW.actor,NEW.op_id,NEW.kind,l.id,l.item_id,l.generation+1,l.price*9/10,w.gold,'paid' FROM econ1054_listings l JOIN econ1054_wallets w ON w.owner=NEW.actor WHERE l.id=NEW.listing_id;
END;
