CREATE TABLE notes (title text, body text);
INSERT INTO notes VALUES
  ('Rain', 'The rivers are rising and the roads are full of water.'),
  ('River boats', 'A boat takes us across the river every morning.'),
  ('Market day', 'Farmers bring fresh fish and vegetables.');

-- What PostgreSQL keeps: the basic form of each word, and its place
SELECT title, to_tsvector('english', body) AS words FROM notes;

-- ILIKE compares letters and finds nothing
SELECT title FROM notes WHERE body ILIKE '%boats%';

-- Full-text search compares words: "boats" also finds "boat"
SELECT title FROM notes
WHERE to_tsvector('english', body) @@ websearch_to_tsquery('english', 'boats');

-- The best match first. The title (A) counts more than the text (B).
SELECT title, round(ts_rank(words, query)::numeric, 2) AS score, ts_headline('english', body, query) AS found
FROM (
  SELECT *, setweight(to_tsvector('english', title), 'A') || setweight(to_tsvector('english', body), 'B') AS words
  FROM notes
) AS prepared, websearch_to_tsquery('english', 'river') AS query
WHERE words @@ query
ORDER BY score DESC;

-- 'simple' doesn't change the words. Use it for Bangla.
SELECT to_tsvector('simple', 'নদীতে নৌকা চলে') AS words;
