CREATE TABLE products (
  id    integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name  text NOT NULL UNIQUE,
  price integer CHECK (price > 0)
);

INSERT INTO products (name, price) VALUES ('Lamp', 1200);
-- NULL passes the CHECK, because the answer isn't false
INSERT INTO products (name) VALUES ('Vase');
SELECT * FROM products;

-- This one is refused
INSERT INTO products (name, price) VALUES ('Rug', -5);
