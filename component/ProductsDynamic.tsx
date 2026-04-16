"use client";
/* eslint-disable @next/next/no-img-element */

import Link from "next/link";
import { useRef, useState } from "react";

import type { Product } from "@/lib/products";

type ProductsDynamicProps = {
  products: Product[];
};

export default function ProductsDynamic({ products }: ProductsDynamicProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeftStart, setScrollLeftStart] = useState(0);

  const scrollLeft = () => {
    scrollRef.current?.scrollBy({
      left: -320,
      behavior: "smooth",
    });
  };

  const scrollRight = () => {
    scrollRef.current?.scrollBy({
      left: 320,
      behavior: "smooth",
    });
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!scrollRef.current) return;
    setIsDragging(true);
    setStartX(e.pageX - scrollRef.current.offsetLeft);
    setScrollLeftStart(scrollRef.current.scrollLeft);
  };

  const handleMouseLeave = () => {
    setIsDragging(false);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging || !scrollRef.current) return;
    e.preventDefault();

    const x = e.pageX - scrollRef.current.offsetLeft;
    const walk = (x - startX) * 1.2;
    scrollRef.current.scrollLeft = scrollLeftStart - walk;
  };

  const getPreview = (description: string) => {
    if (description.length <= 120) {
      return description;
    }

    return `${description.slice(0, 120).trim()}...`;
  };

  return (
    <section id="products" className="bg-white px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex items-end justify-between gap-6">
          <div className="mb-12 mx-auto flex max-w-2xl translate-x-18 flex-col items-center text-center">
            <p className="mb-3 text-2xl font-semibold uppercase tracking-wide text-[#0CB1AB]">
              Produits
            </p>
            <h2 className="mb-4 text-3xl font-bold text-black md:text-5xl">
              Notre gamme de produits
            </h2>
            <p className="text-[#737376]">
              Decouvrez nos differentes categories de produits industriels et faites
              defiler horizontalement pour en voir davantage.
            </p>
          </div>

          <div className="hidden items-center gap-3 md:flex">
            <button
              onClick={scrollLeft}
              aria-label="Faire defiler vers la gauche"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-black/10 bg-white text-black transition hover:bg-[#FCFCFC]"
            >
              &larr;
            </button>

            <button
              onClick={scrollRight}
              aria-label="Faire defiler vers la droite"
              className="flex h-12 w-12 items-center justify-center rounded-full bg-black text-white transition hover:bg-black/80"
            >
              &rarr;
            </button>
          </div>
        </div>

        <div
          ref={scrollRef}
          onMouseDown={handleMouseDown}
          onMouseLeave={handleMouseLeave}
          onMouseUp={handleMouseUp}
          onMouseMove={handleMouseMove}
          className={`hide-scrollbar flex gap-6 overflow-x-auto pb-4 scroll-smooth snap-x snap-mandatory ${
            isDragging ? "cursor-grabbing select-none" : "cursor-grab"
          }`}
        >
          {products.length === 0 ? (
            <div className="w-full rounded-3xl border border-dashed border-black/10 bg-[#FCFCFC] p-10 text-center text-[#737376]">
              Aucun produit n&apos;est disponible pour le moment.
            </div>
          ) : (
            products.map((product) => (
              <div
                key={product.id}
                className="min-w-[300px] max-w-[300px] flex-shrink-0 snap-start rounded-3xl border border-black/10 bg-[#FCFCFC] p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_35px_rgba(0,0,0,0.08)]"
              >
                <div className="mb-5 overflow-hidden rounded-2xl">
                  <img
                    src={product.imageUrl}
                    alt={product.title}
                    className="h-[220px] w-full object-cover"
                    draggable={false}
                    loading="lazy"
                  />
                </div>

                <h3 className="mb-3 text-xl font-semibold text-black">
                  {product.title}
                </h3>
                <p className="mb-5 text-[#737376]">
                  {getPreview(product.description)}
                </p>
                <Link
                  href={`/products/${product.id}`}
                  className="inline-flex rounded-full bg-black px-5 py-2.5 text-sm font-medium text-white transition hover:bg-black/85"
                >
                  En savoir plus
                </Link>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
