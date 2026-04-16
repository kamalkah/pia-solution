"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import {
  authenticateAdmin,
  createAdminSession,
  destroyAdminSession,
  requireAdminSession,
} from "@/lib/auth";
import {
  createProduct,
  deleteProduct,
  type ProductInput,
  updateProduct,
} from "@/lib/products";

export type LoginFormState = {
  error?: string;
};

function parseText(formData: FormData, field: string) {
  return String(formData.get(field) ?? "").trim();
}

function parseProductInput(formData: FormData): ProductInput {
  const title = parseText(formData, "title");
  const description = parseText(formData, "description");
  const imageUrl = parseText(formData, "imageUrl");
  const displayOrderValue = parseText(formData, "displayOrder");
  const isActive = formData.get("isActive") === "on";

  if (!title) {
    throw new Error("Le titre du produit est obligatoire.");
  }

  if (!description) {
    throw new Error("La description du produit est obligatoire.");
  }

  if (!imageUrl) {
    throw new Error("L'image du produit est obligatoire.");
  }

  const displayOrder = Number(displayOrderValue || "0");

  if (!Number.isFinite(displayOrder)) {
    throw new Error("L'ordre d'affichage est invalide.");
  }

  return {
    title,
    description,
    imageUrl,
    displayOrder,
    isActive,
  };
}

export async function loginAdmin(
  _state: LoginFormState | undefined,
  formData: FormData,
): Promise<LoginFormState | undefined> {
  const email = parseText(formData, "email").toLowerCase();
  const password = String(formData.get("password") ?? "");

  if (!email || !password) {
    return {
      error: "Email et mot de passe sont obligatoires.",
    };
  }

  const admin = await authenticateAdmin(email, password);

  if (!admin) {
    return {
      error: "Identifiants invalides.",
    };
  }

  await createAdminSession(admin);
  redirect("/admin");
}

export async function logoutAdmin() {
  await destroyAdminSession();
  redirect("/admin/login");
}

export async function createProductAction(formData: FormData) {
  await requireAdminSession();

  const input = parseProductInput(formData);
  await createProduct(input);

  revalidatePath("/");
  revalidatePath("/admin");
  redirect("/admin?status=created");
}

export async function updateProductAction(formData: FormData) {
  await requireAdminSession();

  const id = Number(formData.get("id"));

  if (!Number.isFinite(id)) {
    throw new Error("Produit introuvable.");
  }

  const input = parseProductInput(formData);
  await updateProduct(id, input);

  revalidatePath("/");
  revalidatePath("/admin");
  redirect("/admin?status=updated");
}

export async function deleteProductAction(formData: FormData) {
  await requireAdminSession();

  const id = Number(formData.get("id"));

  if (!Number.isFinite(id)) {
    throw new Error("Produit introuvable.");
  }

  await deleteProduct(id);

  revalidatePath("/");
  revalidatePath("/admin");
  redirect("/admin?status=deleted");
}
