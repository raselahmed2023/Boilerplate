-- One large table, stored as several smaller ones.

-- The parent holds no rows. It only says how they are divided.
CREATE TEMPORARY TABLE visits (
  id         bigint NOT NULL,
  member_id  integer NOT NULL,
  visited_on date NOT NULL,
  PRIMARY KEY (id, visited_on)
) PARTITION BY RANGE (visited_on);

-- The first day belongs to the partition, the last one doesn't.
CREATE TEMPORARY TABLE visits_2024 PARTITION OF visits
  FOR VALUES FROM ('2024-01-01') TO ('2025-01-01');

CREATE TEMPORARY TABLE visits_2025 PARTITION OF visits
  FOR VALUES FROM ('2025-01-01') TO ('2026-01-01');

CREATE TEMPORARY TABLE visits_2026 PARTITION OF visits
  FOR VALUES FROM ('2026-01-01') TO ('2027-01-01');

-- Write to the parent. PostgreSQL puts each row into the right partition.
INSERT INTO visits (id, member_id, visited_on)
SELECT n, n % 500, DATE '2024-01-01' + n % 1096
FROM generate_series(1, 60000) AS n;

ANALYZE visits;

-- tableoid says where a row really is.
SELECT tableoid::regclass AS partition, count(*) AS visits
FROM visits
GROUP BY tableoid
ORDER BY partition;

-- The date in WHERE tells PostgreSQL to read one partition and leave out the others.
EXPLAIN
SELECT count(*) FROM visits
WHERE visited_on >= '2026-03-01' AND visited_on < '2026-04-01';

-- Without the date, it has to look into all of them.
EXPLAIN
SELECT count(*) FROM visits WHERE member_id = 42;

-- Old data goes in one step. A DELETE would have to touch every single row.
DROP TABLE visits_2024;

SELECT min(visited_on) AS first_visit, count(*) AS visits FROM visits;
