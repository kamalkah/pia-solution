import { NextResponse } from "next/server";

import { requireAdminSession } from "@/lib/auth";
import { createProduct, getPublicProducts } from "@/lib/products";

function invalid(message: string, status = 400) {
  return NextResponse.json({ error: message }, { status });
}

export async function GET() {
  const products = await getPublicProducts();
  return NextResponse.json(products);
}

export async function POST(request: Request) {
  await requireAdminSession();

  const body = await request.json();

  if (
    typeof body.title !== "string" ||
    typeof body.description !== "string" ||
    typeof body.imageUrl !== "string"
  ) {
    return invalid("Invalid payload.");
  }

  await createProduct({
    title: body.title.trim(),
    description: body.description.trim(),
    imageUrl: body.imageUrl.trim(),
    displayOrder: Number(body.displayOrder ?? 0) || 0,
    isActive: Boolean(body.isActive ?? true),
  });

  return NextResponse.json({ success: true }, { status: 201 });
}
