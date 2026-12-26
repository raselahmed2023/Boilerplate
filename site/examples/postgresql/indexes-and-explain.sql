CREATE TABLE visits (id integer, member_id integer);
INSERT INTO visits SELECT n, n % 1000 FROM generate_series(1, 50000) AS n;
ANALYZE visits;

-- Reads the whole table
EXPLAIN SELECT * FROM visits WHERE member_id = 42;

CREATE INDEX visits_member_idx ON visits (member_id);

-- Goes straight to the right rows
EXPLAIN SELECT * FROM visits WHERE member_id = 42;
