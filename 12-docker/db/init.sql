-- PostgreSQL runs this file once, when the volume is still empty.

CREATE TABLE products (
  id    integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  slug  text NOT NULL UNIQUE,
  name  text NOT NULL,
  price integer NOT NULL CHECK (price > 0),
  stock integer NOT NULL CHECK (stock >= 0)
);

CREATE TABLE orders (
  id         integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  product_id integer NOT NULL REFERENCES products (id),
  customer   text NOT NULL,
  quantity   integer NOT NULL CHECK (quantity > 0),
  total      integer NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

INSERT INTO products (slug, name, price, stock) VALUES
  ('tote-bag', 'Jute Tote Bag', 850, 24),
  ('storage-basket', 'Storage Basket', 650, 15),
  ('coasters', 'Coasters, Set of 6', 320, 40),
  ('table-runner', 'Table Runner', 480, 18),
  ('floor-rug', 'Braided Floor Rug', 2400, 6),
  ('plant-pot-cover', 'Plant Pot Cover', 380, 0);
