-- One table for you, one part for each year in the database
CREATE TABLE orders (ordered_on date NOT NULL, total integer) PARTITION BY RANGE (ordered_on);
CREATE TABLE orders_2025 PARTITION OF orders FOR VALUES FROM ('2025-01-01') TO ('2026-01-01');
CREATE TABLE orders_2026 PARTITION OF orders FOR VALUES FROM ('2026-01-01') TO ('2027-01-01');

INSERT INTO orders
SELECT DATE '2025-01-01' + n % 730, 500 + n % 300
FROM generate_series(1, 2000) AS n;

-- PostgreSQL chose the right part for every row
SELECT tableoid::regclass AS stored_in, count(*) AS orders
FROM orders
GROUP BY tableoid
ORDER BY stored_in;

-- With the date, it reads one part
EXPLAIN (COSTS OFF) SELECT sum(total) FROM orders WHERE ordered_on >= '2026-06-01';

-- Without the date, it reads all of them
EXPLAIN (COSTS OFF) SELECT sum(total) FROM orders WHERE total > 700;

-- An old year goes in one step
DROP TABLE orders_2025;
SELECT min(ordered_on) AS first_order, count(*) AS orders FROM orders;

-- Try it: INSERT INTO orders VALUES ('2027-01-01', 500);
