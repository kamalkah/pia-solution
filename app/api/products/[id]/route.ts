import { NextResponse } from "next/server";

import { requireAdminSession } from "@/lib/auth";
import { deleteProduct, updateProduct } from "@/lib/products";

type ProductRouteContext = {
  params: Promise<{
    id: string;
  }>;
};

function invalid(message: string, status = 400) {
  return NextResponse.json({ error: message }, { status });
}

export async function PUT(request: Request, context: ProductRouteContext) {
  await requireAdminSession();

  const { id } = await context.params;
  const productId = Number(id);

  if (!Number.isFinite(productId)) {
    return invalid("Invalid product id.");
  }

  const body = await request.json();

  if (
    typeof body.title !== "string" ||
    typeof body.description !== "string" ||
    typeof body.imageUrl !== "string"
  ) {
    return invalid("Invalid payload.");
  }

  await updateProduct(productId, {
    title: body.title.trim(),
    description: body.description.trim(),
    imageUrl: body.imageUrl.trim(),
    displayOrder: Number(body.displayOrder ?? 0) || 0,
    isActive: Boolean(body.isActive ?? true),
  });

  return NextResponse.json({ success: true });
}

export async function DELETE(_request: Request, context: ProductRouteContext) {
  await requireAdminSession();

  const { id } = await context.params;
  const productId = Number(id);

  if (!Number.isFinite(productId)) {
    return invalid("Invalid product id.");
  }

  await deleteProduct(productId);

  return NextResponse.json({ success: true });
}
