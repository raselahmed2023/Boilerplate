-- A function gives back a value, so you use it inside a query
CREATE FUNCTION price_with_tax(price numeric) RETURNS numeric
LANGUAGE sql IMMUTABLE
RETURN round(price * 1.15, 2);

SELECT price_with_tax(850) AS bag, price_with_tax(2400) AS rug;

-- A procedure does a job, so you call it on its own
SELECT due_on FROM loans WHERE returned_on IS NULL ORDER BY due_on;
CALL close_for_holiday(CURRENT_DATE, CURRENT_DATE + 10);
SELECT due_on FROM loans WHERE returned_on IS NULL ORDER BY due_on;
