import "server-only";

import type { RowDataPacket } from "mysql2";

import { getDb, hasDatabaseConfig } from "@/lib/db";

export type Product = {
  id: number;
  title: string;
  description: string;
  imageUrl: string;
  displayOrder: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
};

type ProductRow = RowDataPacket & {
  id: number;
  title: string;
  description: string;
  image_url: string;
  display_order: number;
  is_active: number;
  created_at: Date;
  updated_at: Date;
};

export type ProductInput = {
  title: string;
  description: string;
  imageUrl: string;
  displayOrder: number;
  isActive: boolean;
};

function mapProduct(row: ProductRow): Product {
  return {
    id: row.id,
    title: row.title,
    description: row.description,
    imageUrl: row.image_url,
    displayOrder: row.display_order,
    isActive: Boolean(row.is_active),
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export async function getPublicProducts() {
  const db = getDb();
  const [rows] = await db.query<ProductRow[]>(
    `
      SELECT id, title, description, image_url, display_order, is_active, created_at, updated_at
      FROM products
      WHERE is_active = 1
      ORDER BY display_order ASC, id DESC
    `,
  );

  return rows.map(mapProduct);
}

export async function getPublicProductById(id: number) {
  const db = getDb();
  const [rows] = await db.query<ProductRow[]>(
    `
      SELECT id, title, description, image_url, display_order, is_active, created_at, updated_at
      FROM products
      WHERE id = ? AND is_active = 1
      LIMIT 1
    `,
    [id],
  );

  const product = rows[0];

  return product ? mapProduct(product) : null;
}

export async function getPublicProductsSafe() {
  if (!hasDatabaseConfig()) {
    return [];
  }

  try {
    return await getPublicProducts();
  } catch (error) {
    console.warn("Public products unavailable until MySQL is configured.", error);
    return [];
  }
}

export async function getPublicProductByIdSafe(id: number) {
  if (!hasDatabaseConfig()) {
    return null;
  }

  try {
    return await getPublicProductById(id);
  } catch (error) {
    console.warn("Product detail unavailable until MySQL is configured.", error);
    return null;
  }
}

export async function getAllProducts() {
  const db = getDb();
  const [rows] = await db.query<ProductRow[]>(
    `
      SELECT id, title, description, image_url, display_order, is_active, created_at, updated_at
      FROM products
      ORDER BY display_order ASC, id DESC
    `,
  );

  return rows.map(mapProduct);
}

export async function createProduct(input: ProductInput) {
  const db = getDb();

  await db.execute(
    `
      INSERT INTO products (title, description, image_url, display_order, is_active)
      VALUES (?, ?, ?, ?, ?)
    `,
    [
      input.title,
      input.description,
      input.imageUrl,
      input.displayOrder,
      input.isActive ? 1 : 0,
    ],
  );
}

export async function updateProduct(id: number, input: ProductInput) {
  const db = getDb();

  await db.execute(
    `
      UPDATE products
      SET title = ?, description = ?, image_url = ?, display_order = ?, is_active = ?
      WHERE id = ?
    `,
    [
      input.title,
      input.description,
      input.imageUrl,
      input.displayOrder,
      input.isActive ? 1 : 0,
      id,
    ],
  );
}

export async function deleteProduct(id: number) {
  const db = getDb();
  await db.execute("DELETE FROM products WHERE id = ?", [id]);
}
