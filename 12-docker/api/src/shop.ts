// The shop's rules and the SQL behind them.

// Anything that can run a query: the real connection pool, or a test database.
export interface Database {
  query(sql: string, values?: unknown[]): Promise<{ rows: unknown[] }>;
}

export interface NewOrder {
  slug: string;
  quantity: number;
  customer: string;
}

export function readOrder(body: unknown): NewOrder | null {
  if (typeof body !== "object" || body === null) return null;
  const { slug, quantity, customer } = body as Record<string, unknown>;
  if (typeof slug !== "string" || typeof customer !== "string") return null;
  if (!Number.isInteger(quantity) || Number(quantity) < 1 || Number(quantity) > 20) return null;
  const name = customer.trim();
  if (name === "" || name.length > 100) return null;
  return { slug, quantity: Number(quantity), customer: name };
}

export async function listProducts(db: Database) {
  const { rows } = await db.query("SELECT slug, name, price, stock FROM products ORDER BY price, id");
  return rows;
}

// One statement takes the stock and saves the order, so both happen or neither does.
export async function placeOrder(db: Database, { slug, quantity, customer }: NewOrder) {
  const { rows } = await db.query(
    `WITH taken AS (
       UPDATE products SET stock = stock - $2::integer
       WHERE slug = $1 AND stock >= $2::integer
       RETURNING id, price
     )
     INSERT INTO orders (product_id, customer, quantity, total)
     SELECT id, $3, $2::integer, price * $2::integer FROM taken
     RETURNING id, quantity, total`,
    [slug, quantity, customer],
  );
  return rows[0];
}
