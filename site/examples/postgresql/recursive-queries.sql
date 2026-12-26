-- The first part gives 1, the second part adds 1 to the row before
WITH RECURSIVE counter AS (
  SELECT 1 AS n
  UNION ALL
  SELECT n + 1 FROM counter WHERE n < 5
)
SELECT n FROM counter;

-- A tree: each category of a shop points to the one above it
CREATE TABLE categories (id integer PRIMARY KEY, name text, parent_id integer);
INSERT INTO categories VALUES
  (1, 'Clothes', NULL),
  (2, 'Women', 1),
  (3, 'Men', 1),
  (4, 'Saree', 2),
  (5, 'Panjabi', 3),
  (6, 'Jamdani', 4);

-- Every category with the way that leads to it
WITH RECURSIVE tree AS (
  SELECT id, name, 1 AS level, name AS path
  FROM categories
  WHERE parent_id IS NULL
  UNION ALL
  SELECT child.id, child.name, tree.level + 1, tree.path || ' > ' || child.name
  FROM tree
  JOIN categories AS child ON child.parent_id = tree.id
)
SELECT level, name, path
FROM tree
ORDER BY path;

-- Try it: replace "parent_id IS NULL" with "name = 'Women'"
