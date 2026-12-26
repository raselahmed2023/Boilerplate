-- Walking through a tree: the library's sections, and the sections inside them.

CREATE TEMPORARY TABLE sections (
  id        integer PRIMARY KEY,
  name      text NOT NULL,
  -- Empty for a section at the top.
  parent_id integer
);

INSERT INTO sections (id, name, parent_id) VALUES
  (1, 'Literature', NULL),
  (2, 'Knowledge', NULL),
  (3, 'Novel', 1),
  (4, 'Poetry', 1),
  (5, 'Science', 2),
  (6, 'History', 2),
  (7, 'Reference', 2),
  (8, 'Technology', 5);

-- From the top down: every section with the way that leads to it.
WITH RECURSIVE tree AS (
  SELECT id, name, 1 AS level, name AS path
  FROM sections
  WHERE parent_id IS NULL
  UNION ALL
  SELECT child.id, child.name, tree.level + 1, tree.path || ' > ' || child.name
  FROM tree
  JOIN sections AS child ON child.parent_id = tree.id
)
SELECT level, name, path
FROM tree
ORDER BY path;

-- From the bottom up: where does Technology belong?
WITH RECURSIVE way_up AS (
  SELECT id, name, parent_id, 0 AS steps
  FROM sections
  WHERE name = 'Technology'
  UNION ALL
  SELECT parent.id, parent.name, parent.parent_id, way_up.steps + 1
  FROM way_up
  JOIN sections AS parent ON parent.id = way_up.parent_id
)
SELECT steps, name
FROM way_up
ORDER BY steps;

-- All books in Knowledge, also those in the sections below it.
WITH RECURSIVE inside AS (
  SELECT id, name FROM sections WHERE name = 'Knowledge'
  UNION ALL
  SELECT child.id, child.name
  FROM inside
  JOIN sections AS child ON child.parent_id = inside.id
)
SELECT books.title, books.category
FROM inside
JOIN books ON books.category = inside.name
ORDER BY books.title;

-- A mistake in the data: Knowledge is now inside Technology, which is inside Knowledge.
UPDATE sections SET parent_id = 8 WHERE id = 2;

-- Without CYCLE, this query would never end. It marks the row where the circle closes.
WITH RECURSIVE inside AS (
  SELECT id, name FROM sections WHERE name = 'Knowledge'
  UNION ALL
  SELECT child.id, child.name
  FROM inside
  JOIN sections AS child ON child.parent_id = inside.id
) CYCLE id SET is_circle USING way
SELECT name, is_circle
FROM inside
ORDER BY is_circle, name;
