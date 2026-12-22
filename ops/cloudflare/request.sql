CREATE TABLE IF NOT EXISTS access_requests (
 email TEXT NOT NULL PRIMARY KEY CHECK(length(email) <= 254 AND email=lower(email)),
 created_at INTEGER NOT NULL DEFAULT (unixepoch())
);
CREATE INDEX IF NOT EXISTS access_requests_created_at ON access_requests(created_at);
