-- C5 staging only. One reservation per authenticated account and UTC week.
-- No verified gameplay rewards, wallet operations or save edits in this schema.
CREATE TABLE IF NOT EXISTS weekly1055_attempts (
  account_id TEXT NOT NULL CHECK(typeof(account_id)='text' AND length(account_id) BETWEEN 1 AND 200),
  week INTEGER NOT NULL CHECK(typeof(week)='integer' AND week>=0),
  request_id TEXT NOT NULL CHECK(length(request_id) BETWEEN 1 AND 128),
  attempt_id TEXT NOT NULL UNIQUE CHECK(length(attempt_id) BETWEEN 1 AND 128),
  character_id TEXT NOT NULL CHECK(length(character_id) BETWEEN 1 AND 200),
  character_name TEXT NOT NULL CHECK(length(character_name) BETWEEN 1 AND 20),
  class_id TEXT NOT NULL CHECK(class_id IN ('sovalye','cadi','avci','rahip','arbalet','rahibe','bekci','dansci')),
  level INTEGER NOT NULL CHECK(typeof(level)='integer' AND level BETWEEN 1 AND 120),
  max_floor INTEGER NOT NULL CHECK(typeof(max_floor)='integer' AND max_floor BETWEEN 5 AND 1000000),
  reserved_at INTEGER NOT NULL CHECK(typeof(reserved_at)='integer' AND reserved_at BETWEEN 0 AND 8640000000000000),
  CHECK(week=(reserved_at/86400000+3)/7),
  PRIMARY KEY(account_id,week),
  UNIQUE(account_id,request_id),
  UNIQUE(account_id,week,attempt_id)
) WITHOUT ROWID;
CREATE TABLE IF NOT EXISTS weekly1055_results (
  account_id TEXT NOT NULL,
  week INTEGER NOT NULL CHECK(typeof(week)='integer' AND week>=0),
  attempt_id TEXT NOT NULL CHECK(length(attempt_id) BETWEEN 1 AND 128),
  request_id TEXT NOT NULL CHECK(length(request_id) BETWEEN 1 AND 128),
  floors INTEGER NOT NULL CHECK(typeof(floors)='integer' AND floors BETWEEN 0 AND 3),
  seconds INTEGER NOT NULL CHECK(typeof(seconds)='integer' AND seconds BETWEEN 0 AND 14400),
  kills INTEGER NOT NULL CHECK(typeof(kills)='integer' AND kills BETWEEN 0 AND 600),
  score INTEGER NOT NULL CHECK(typeof(score)='integer' AND score>=0),
  finished_at INTEGER NOT NULL CHECK(typeof(finished_at)='integer' AND finished_at BETWEEN 0 AND 8640000000000000),
  verification TEXT NOT NULL DEFAULT 'formula_only' CHECK(verification='formula_only'),
  CHECK(week=(finished_at/86400000+3)/7),
  CHECK(floors<3 OR seconds>=45),
  CHECK(score=floors*1000+min(300,kills)*2+CASE WHEN floors=3 THEN max(0,900-seconds) ELSE 0 END),
  PRIMARY KEY(account_id,week),
  UNIQUE(account_id,request_id),
  FOREIGN KEY(account_id,week,attempt_id) REFERENCES weekly1055_attempts(account_id,week,attempt_id)
) WITHOUT ROWID;
CREATE INDEX IF NOT EXISTS weekly1055_board ON weekly1055_results(week,score DESC,finished_at,account_id);
CREATE TRIGGER IF NOT EXISTS weekly1055_finish_guard BEFORE INSERT ON weekly1055_results BEGIN
  SELECT CASE WHEN NOT EXISTS(SELECT 1 FROM weekly1055_attempts a WHERE a.account_id=NEW.account_id AND a.week=NEW.week AND a.attempt_id=NEW.attempt_id) THEN RAISE(ABORT,'w1055_attempt_unavailable') END;
  SELECT CASE WHEN NEW.finished_at<(SELECT reserved_at FROM weekly1055_attempts WHERE account_id=NEW.account_id AND week=NEW.week) THEN RAISE(ABORT,'w1055_time_invalid') END;
  -- Existing client score rounds gameplay seconds. Allow one second of
  -- rounding, but never a claim far longer than elapsed server wall time.
  SELECT CASE WHEN NEW.seconds>(NEW.finished_at-(SELECT reserved_at FROM weekly1055_attempts WHERE account_id=NEW.account_id AND week=NEW.week))/1000+1 THEN RAISE(ABORT,'w1055_elapsed_invalid') END;
END;
CREATE TRIGGER IF NOT EXISTS weekly1055_attempt_no_update BEFORE UPDATE ON weekly1055_attempts BEGIN SELECT RAISE(ABORT,'w1055_history_immutable'); END;
CREATE TRIGGER IF NOT EXISTS weekly1055_attempt_no_delete BEFORE DELETE ON weekly1055_attempts BEGIN SELECT RAISE(ABORT,'w1055_history_immutable'); END;
CREATE TRIGGER IF NOT EXISTS weekly1055_result_no_update BEFORE UPDATE ON weekly1055_results BEGIN SELECT RAISE(ABORT,'w1055_history_immutable'); END;
CREATE TRIGGER IF NOT EXISTS weekly1055_result_no_delete BEFORE DELETE ON weekly1055_results BEGIN SELECT RAISE(ABORT,'w1055_history_immutable'); END;
