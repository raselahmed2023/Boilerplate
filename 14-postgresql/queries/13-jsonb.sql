-- Facts that differ from book to book, kept as JSON next to the normal columns.

CREATE TEMPORARY TABLE book_facts AS
SELECT books.id AS book_id, item.facts
FROM (VALUES
  ('The C Programming Language', '{"language": "English", "pages": 272, "topics": ["c", "programming"]}'::jsonb),
  ('The Pragmatic Programmer', '{"language": "English", "pages": 352, "topics": ["programming", "career"]}'),
  ('Ekattorer Dinguli', '{"language": "Bangla", "topics": ["1971", "diary"]}'),
  ('Gitanjali', '{"language": "Bangla", "awards": [{"name": "Nobel Prize", "year": 1913}]}')
) AS item (title, facts)
JOIN books ON books.title = item.title;

-- -> gives JSON, and ->> gives text. A number needs a cast before you can count with it.
SELECT
  books.title,
  facts ->> 'language' AS language,
  (facts ->> 'pages')::integer AS pages,
  facts -> 'awards' -> 0 ->> 'name' AS first_award
FROM book_facts
JOIN books ON books.id = book_facts.book_id
ORDER BY books.title;

-- @> asks: does the left side contain the right side? The order inside the list doesn't matter.
SELECT books.title
FROM book_facts
JOIN books ON books.id = book_facts.book_id
WHERE facts @> '{"language": "English", "topics": ["programming"]}'
ORDER BY books.title;

-- ? asks: is there such a key?
SELECT books.title
FROM book_facts
JOIN books ON books.id = book_facts.book_id
WHERE facts ? 'awards';

-- || adds or replaces a key, and - removes one. The rest stays as it is.
UPDATE book_facts
SET facts = (facts || '{"pages": 280, "cover": "paperback"}') - 'topics'
WHERE facts @> '{"pages": 272}'
RETURNING facts;

-- One row for each topic, so that you can count and join as usual.
SELECT topic, count(*) AS books
FROM book_facts, jsonb_array_elements_text(facts -> 'topics') AS topic
GROUP BY topic
ORDER BY books DESC, topic;

-- 50,000 old books, to see what an index changes.
CREATE TEMPORARY TABLE archive AS
SELECT n AS id, jsonb_build_object('language', CASE WHEN n % 500 = 0 THEN 'Urdu' ELSE 'Bangla' END, 'shelf', n % 1000) AS facts
FROM generate_series(1, 50000) AS n;

CREATE INDEX archive_facts_idx ON archive USING gin (facts);

ANALYZE archive;

-- A GIN index knows every key and value inside the JSON, and @> can use it.
EXPLAIN (ANALYZE, BUFFERS OFF)
SELECT * FROM archive WHERE facts @> '{"language": "Urdu"}';

-- ->> can't use it, so PostgreSQL reads the whole table again.
EXPLAIN (ANALYZE, BUFFERS OFF)
SELECT * FROM archive WHERE facts ->> 'language' = 'Urdu';
