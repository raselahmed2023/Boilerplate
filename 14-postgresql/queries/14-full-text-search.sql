-- Finding words in longer texts, and the best match first.

CREATE TEMPORARY TABLE summaries (
  title  text NOT NULL,
  body   text NOT NULL,
  -- PostgreSQL keeps this column up to date by itself. A word in the title counts more than one in the text.
  search tsvector GENERATED ALWAYS AS (
    setweight(to_tsvector('english', title), 'A') || setweight(to_tsvector('english', body), 'B')
  ) STORED
);

CREATE INDEX summaries_search_idx ON summaries USING gin (search);

INSERT INTO summaries (title, body) VALUES
  ('The C Programming Language', 'Two of its creators explain C with many short programs.'),
  ('The Pragmatic Programmer', 'Tips for people who write programs and want to keep learning.'),
  ('Ekattorer Dinguli', 'A mother writes a diary in Dhaka during the war of 1971.'),
  ('Gitanjali', 'Songs and poems about nature, love and God.'),
  ('English-Bangla Dictionary', 'Explains English words in Bangla. Useful when you write letters.');

-- What a tsvector holds: the basic form of each word and its place. Words like "a" and "the" are left out.
SELECT to_tsvector('english', 'A mother writes a diary during the war') AS words;

-- What a tsquery holds. websearch_to_tsquery accepts whatever people type, also quotes and a minus.
SELECT websearch_to_tsquery('english', 'writing letters -diary') AS question;

-- "writing" also finds "writes" and "write".
SELECT title
FROM summaries
WHERE search @@ websearch_to_tsquery('english', 'writing')
ORDER BY title;

-- The best match first, with the words marked in the text. The title counts more, so C wins.
SELECT
  title,
  round(ts_rank(search, query)::numeric, 2) AS score,
  ts_headline('english', body, query) AS found
FROM summaries, websearch_to_tsquery('english', 'programming') AS query
WHERE search @@ query
ORDER BY score DESC, title;

-- There is no dictionary for Bangla. 'simple' keeps every word as it is, so an ending makes it another word.
SELECT
  to_tsvector('simple', 'নতুন বই এসেছে') @@ websearch_to_tsquery('simple', 'বই') AS same_word,
  to_tsvector('simple', 'নতুন বইগুলো এসেছে') @@ websearch_to_tsquery('simple', 'বই') AS with_ending;
