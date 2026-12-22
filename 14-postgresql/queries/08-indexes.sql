-- What an index changes, measured on 200,000 loans in a temporary table.

CREATE TEMPORARY TABLE loan_history AS
SELECT n AS id, (n * 7919) % 5000 AS member_id, DATE '2015-01-01' + n % 4000 AS borrowed_on
FROM generate_series(1, 200000) AS n;

-- Lets PostgreSQL count the values, so that it can plan well.
ANALYZE loan_history;

-- Without an index, PostgreSQL reads the whole table (Seq Scan) to find 40 rows.
EXPLAIN (ANALYZE, BUFFERS OFF)
SELECT * FROM loan_history WHERE member_id = 42;

CREATE INDEX loan_history_member_idx ON loan_history (member_id, borrowed_on);

-- With the index, it goes straight to them. Compare the execution times.
EXPLAIN (ANALYZE, BUFFERS OFF)
SELECT * FROM loan_history WHERE member_id = 42;

-- The index is also sorted by date, so the newest loans of one member need no sorting.
EXPLAIN (ANALYZE, BUFFERS OFF)
SELECT * FROM loan_history WHERE member_id = 42 ORDER BY borrowed_on DESC LIMIT 5;

-- Searching by date alone gains much less, because the index is sorted by member first.
EXPLAIN (ANALYZE, BUFFERS OFF)
SELECT * FROM loan_history WHERE borrowed_on = DATE '2020-06-01';
