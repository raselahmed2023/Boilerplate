CREATE FUNCTION tidy_name() RETURNS trigger
LANGUAGE plpgsql
AS $$
BEGIN
  -- BEFORE can still change the new row
  NEW.name := trim(NEW.name);
  RETURN NEW;
END;
$$;

CREATE TRIGGER members_tidy_name
BEFORE INSERT OR UPDATE ON members
FOR EACH ROW EXECUTE FUNCTION tidy_name();

INSERT INTO members (name, phone) VALUES ('   Karim Uddin  ', '01000000006');
SELECT '[' || name || ']' AS name FROM members WHERE phone = '01000000006';
