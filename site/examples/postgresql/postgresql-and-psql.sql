-- What does this server say about itself?
SELECT version();

-- psql shows the tables with \dt. It asks the server something like this:
SELECT table_name
FROM information_schema.tables
WHERE table_schema = 'public' AND table_type = 'BASE TABLE'
ORDER BY table_name;
