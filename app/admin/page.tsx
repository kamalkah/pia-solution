import {
  createProductAction,
  deleteProductAction,
  logoutAdmin,
  updateProductAction,
} from "@/app/actions/admin";
import { requireAdminSession } from "@/lib/auth";
import { getAllProducts } from "@/lib/products";

type AdminPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

function getStatusMessage(status?: string) {
  if (status === "created") {
    return "Produit ajoute avec succes.";
  }

  if (status === "updated") {
    return "Produit mis a jour avec succes.";
  }

  if (status === "deleted") {
    return "Produit supprime avec succes.";
  }

  return null;
}

export const metadata = {
  title: "Admin | Pia Solution",
};

export default async function AdminPage({ searchParams }: AdminPageProps) {
  const session = await requireAdminSession();
  const query = await searchParams;
  const status = Array.isArray(query.status) ? query.status[0] : query.status;
  const products = await getAllProducts();
  const statusMessage = getStatusMessage(status);

  return (
    <main className="min-h-screen bg-[#F8F8F8] px-6 py-12 text-black">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex flex-col gap-5 rounded-[2rem] bg-black p-8 text-white md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-[#0CB1AB]">
              Pia Solution Admin
            </p>
            <h1 className="text-3xl font-bold md:text-4xl">
              Gestion dynamique des produits
            </h1>
            <p className="mt-4 text-white/70">
              Connecte en tant que {session.email}
            </p>
          </div>

          <form action={logoutAdmin}>
            <button
              type="submit"
              className="rounded-full border border-white/20 px-5 py-3 text-sm font-medium text-white transition hover:bg-white/10"
            >
              Deconnexion
            </button>
          </form>
        </div>

        {statusMessage ? (
          <p className="mb-8 rounded-2xl border border-[#0CB1AB]/20 bg-[#EAF9F8] px-5 py-4 text-sm text-[#0B6F6A]">
            {statusMessage}
          </p>
        ) : null}

        <section className="mb-10 rounded-[2rem] bg-white p-8 shadow-sm">
          <div className="mb-6">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#0CB1AB]">
              Nouveau produit
            </p>
            <h2 className="mt-2 text-2xl font-bold">Ajouter un produit</h2>
          </div>

          <form action={createProductAction} className="grid gap-4 md:grid-cols-2">
            <input
              type="text"
              name="title"
              placeholder="Titre du produit"
              required
              className="rounded-xl border border-black/10 px-4 py-3 outline-none"
            />
            <input
              type="text"
              name="imageUrl"
              placeholder="URL ou chemin de l'image"
              required
              className="rounded-xl border border-black/10 px-4 py-3 outline-none"
            />
            <input
              type="number"
              name="displayOrder"
              placeholder="Ordre d'affichage"
              defaultValue={0}
              className="rounded-xl border border-black/10 px-4 py-3 outline-none"
            />
            <label className="flex items-center gap-3 rounded-xl border border-black/10 px-4 py-3 text-sm text-black/70">
              <input type="checkbox" name="isActive" defaultChecked />
              Afficher ce produit sur le site
            </label>
            <textarea
              name="description"
              placeholder="Description du produit"
              rows={5}
              required
              className="rounded-xl border border-black/10 px-4 py-3 outline-none md:col-span-2"
            />
            <button
              type="submit"
              className="rounded-full bg-[#0CB1AB] px-6 py-3 font-medium text-white transition hover:bg-[#099892] md:col-span-2"
            >
              Ajouter le produit
            </button>
          </form>
        </section>

        <section className="rounded-[2rem] bg-white p-8 shadow-sm">
          <div className="mb-6">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#0CB1AB]">
              Catalogue
            </p>
            <h2 className="mt-2 text-2xl font-bold">Produits existants</h2>
          </div>

          {products.length === 0 ? (
            <p className="rounded-2xl border border-dashed border-black/10 px-5 py-10 text-center text-black/60">
              Aucun produit en base pour le moment.
            </p>
          ) : (
            <div className="grid gap-6">
              {products.map((product) => (
                <form
                  key={product.id}
                  action={updateProductAction}
                  className="grid gap-4 rounded-[1.75rem] border border-black/10 bg-[#FCFCFC] p-6"
                >
                  <input type="hidden" name="id" value={product.id} />

                  <div className="grid gap-4 md:grid-cols-2">
                    <input
                      type="text"
                      name="title"
                      defaultValue={product.title}
                      required
                      className="rounded-xl border border-black/10 px-4 py-3 outline-none"
                    />
                    <input
                      type="text"
                      name="imageUrl"
                      defaultValue={product.imageUrl}
                      required
                      className="rounded-xl border border-black/10 px-4 py-3 outline-none"
                    />
                    <input
                      type="number"
                      name="displayOrder"
                      defaultValue={product.displayOrder}
                      className="rounded-xl border border-black/10 px-4 py-3 outline-none"
                    />
                    <label className="flex items-center gap-3 rounded-xl border border-black/10 px-4 py-3 text-sm text-black/70">
                      <input
                        type="checkbox"
                        name="isActive"
                        defaultChecked={product.isActive}
                      />
                      Produit actif
                    </label>
                  </div>

                  <textarea
                    name="description"
                    defaultValue={product.description}
                    rows={5}
                    required
                    className="rounded-xl border border-black/10 px-4 py-3 outline-none"
                  />

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="text-sm text-black/50">
                      ID #{product.id} - cree le{" "}
                      {product.createdAt.toLocaleDateString("fr-FR")}
                    </p>

                    <div className="flex gap-3">
                      <button
                        type="submit"
                        className="rounded-full bg-black px-5 py-3 text-sm font-medium text-white transition hover:bg-black/85"
                      >
                        Mettre a jour
                      </button>

                      <button
                        type="submit"
                        formAction={deleteProductAction}
                        className="rounded-full border border-red-200 px-5 py-3 text-sm font-medium text-red-600 transition hover:bg-red-50"
                      >
                        Supprimer
                      </button>
                    </div>
                  </div>
                </form>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
