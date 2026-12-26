CREATE TABLE products (name text, details jsonb);
INSERT INTO products VALUES
  ('Saree', '{"color": "red", "length_m": 5.5, "tags": ["silk", "wedding"]}'),
  ('Panjabi', '{"color": "white", "size": "L", "tags": ["cotton"]}'),
  ('Mug', '{"color": "white", "volume_ml": 300}');

-- -> gives JSON with its quotes, ->> gives plain text
SELECT name, details -> 'color' AS as_json, details ->> 'color' AS as_text
FROM products;

-- Does the JSON contain this?
SELECT name FROM products WHERE details @> '{"color": "white"}';
SELECT name FROM products WHERE details @> '{"tags": ["silk"]}';

-- Is there such a key?
SELECT name FROM products WHERE details ? 'size';

-- Change one key and leave the others alone
UPDATE products SET details = details || '{"color": "blue"}' WHERE name = 'Mug';
SELECT name, details FROM products WHERE name = 'Mug';

-- 20,000 more products. Only 20 of them are green.
CREATE TABLE archive AS
SELECT n AS id, jsonb_build_object('color', CASE WHEN n % 1000 = 0 THEN 'green' ELSE 'grey' END) AS details
FROM generate_series(1, 20000) AS n;
CREATE INDEX archive_details_idx ON archive USING gin (details);
ANALYZE archive;

-- @> uses the index, ->> can't
EXPLAIN (COSTS OFF) SELECT * FROM archive WHERE details @> '{"color": "green"}';
EXPLAIN (COSTS OFF) SELECT * FROM archive WHERE details ->> 'color' = 'green';
