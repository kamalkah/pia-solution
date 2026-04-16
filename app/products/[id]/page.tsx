/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { notFound } from "next/navigation";

import Footer from "@/component/Footer";
import Navbar from "@/component/Navbar";
import { getPublicProductByIdSafe } from "@/lib/products";

type ProductDetailPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function ProductDetailPage({
  params,
}: ProductDetailPageProps) {
  const { id } = await params;
  const productId = Number(id);

  if (!Number.isFinite(productId)) {
    notFound();
  }

  const product = await getPublicProductByIdSafe(productId);

  if (!product) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-white text-[#737376]">
      <Navbar />

      <section className="bg-[#F8F8F8] px-6 pb-20 pt-12">
        <div className="mx-auto max-w-7xl">
          <Link
            href="/#products"
            className="mb-8 inline-flex rounded-full border border-black/10 px-5 py-2.5 text-sm font-medium text-black transition hover:bg-white"
          >
            &larr; Retour aux produits
          </Link>

          <div className="grid gap-10 rounded-[2rem] bg-white p-8 shadow-sm md:grid-cols-[1.05fr_0.95fr] md:p-10">
            <div className="overflow-hidden rounded-[1.75rem] border border-black/10 bg-[#FCFCFC]">
              <img
                src={product.imageUrl}
                alt={product.title}
                className="h-full min-h-[320px] w-full object-cover"
              />
            </div>

            <div className="flex flex-col justify-center">
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-[#0CB1AB]">
                Produit
              </p>
              <h1 className="mb-5 text-4xl font-bold leading-tight text-black md:text-5xl">
                {product.title}
              </h1>
              <p className="mb-6 leading-8 text-[#737376]">
                {product.description}
              </p>

              <div className="mb-8 grid gap-4 rounded-3xl border border-black/10 bg-[#FCFCFC] p-6 sm:grid-cols-2">
                <div>
                  <p className="text-sm uppercase tracking-[0.2em] text-[#0CB1AB]">
                    Reference
                  </p>
                  <p className="mt-2 text-lg font-semibold text-black">
                    Produit #{product.id}
                  </p>
                </div>
                <div>
                  <p className="text-sm uppercase tracking-[0.2em] text-[#0CB1AB]">
                    Disponibilite
                  </p>
                  <p className="mt-2 text-lg font-semibold text-black">
                    Disponible sur demande
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-4">
                <Link
                  href="/#products"
                  className="rounded-full border border-black/10 px-6 py-3 font-medium text-black transition hover:bg-[#FCFCFC]"
                >
                  Voir d&apos;autres produits
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
