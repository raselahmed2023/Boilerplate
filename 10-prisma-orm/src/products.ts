// Finds, adds, changes and deletes products.
import type { Database } from "./database.ts";
import { ShopError } from "./errors.ts";
import { Prisma } from "./generated/client.ts";

export interface ProductSearch {
  text?: string;
  category?: string;
  maxPrice?: number;
  inStock?: boolean;
  page?: number;
  limit?: number;
}

export async function listProducts(db: Database, search: ProductSearch = {}) {
  const { text, category, maxPrice, inStock, page = 1, limit = 10 } = search;

  const where: Prisma.ProductWhereInput = {
    ...(text && { name: { contains: text } }),
    ...(category && { categories: { some: { slug: category } } }),
    ...(maxPrice !== undefined && { price: { lte: maxPrice } }),
    ...(inStock && { stock: { gt: 0 } }),
  };

  const [products, total] = await db.$transaction([
    db.product.findMany({
      where,
      orderBy: [{ price: "asc" }, { id: "asc" }],
      skip: (page - 1) * limit,
      take: limit,
      include: { categories: { select: { name: true } } },
    }),
    db.product.count({ where }),
  ]);

  return { products, total };
}

export interface NewProduct {
  slug: string;
  name: string;
  price: number;
  stock: number;
  categories: { slug: string; name: string }[];
}

export async function addProduct(db: Database, { categories, ...product }: NewProduct) {
  try {
    return await db.product.create({
      data: {
        ...product,
        categories: {
          connectOrCreate: categories.map((category) => ({
            where: { slug: category.slug },
            create: category,
          })),
        },
      },
    });
  } catch (error) {
    // P2002 is Prisma's code for a value that must be unique.
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      throw new ShopError("SLUG_TAKEN", `"${product.slug}" already exists`);
    }
    throw error;
  }
}

export async function changePrice(db: Database, slug: string, price: number) {
  return db.product.update({ where: { slug }, data: { price } });
}

export async function deleteProduct(db: Database, slug: string) {
  const { count } = await db.product.deleteMany({ where: { slug } });
  return count === 1;
}
