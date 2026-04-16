"use client";

import Image from "next/image";
import { useRef, useState } from "react";

const products = [
  {
    title: "Appareils d’instrumentation",
    description:
      "Instrumentation de débit, pression, niveau, température et humidité pour les applications industrielles.",
    image: "/products/product1.jpg",
  },
  {
    title: "Systèmes d’analyse des procédés",
    description:
      "Analyseurs, sondes, pompes, systèmes de filtration et accessoires pour la surveillance des procédés.",
    image: "/products/product2.jpg",
  },
  {
    title: "Équipements de détection de gaz",
    description:
      "Centrales, détecteurs fixes et détecteurs portables pour les besoins de sécurité industrielle.",
    image: "/products/product3.webp",
  },
  {
    title: "Systèmes d’échantillonnage",
    description:
      "Systèmes fiables d’échantillonnage des gaz conçus pour les environnements industriels et les analyses.",
    image: "/products/product4.jfif",
  },
  {
    title: "Capteurs industriels",
    description:
      "Capteurs performants pour le suivi et le contrôle précis des installations industrielles.",
    image: "/products/product5.jfif",
  },
  {
    title: "Pompes et accessoires",
    description:
      "Pompes industrielles et accessoires adaptés aux différents besoins de process.",
    image: "/products/product6.jfif",
  },
  {
    title: "Sondes et analyseurs",
    description:
      "Sondes et analyseurs fiables pour le contrôle et l’optimisation des procédés industriels.",
    image: "/products/product7.jfif",
  },
  {
    title: "Accessoires de mesure",
    description:
      "Accessoires et composants de mesure pour compléter les installations industrielles.",
    image: "/products/product8.jfif",
  },
];

export default function Products() {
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
              Découvrez nos différentes catégories de produits industriels et faites
              défiler horizontalement pour en voir davantage.
            </p>
          </div>

          <div className="hidden items-center gap-3 md:flex">
            <button
              onClick={scrollLeft}
              aria-label="Faire défiler vers la gauche"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-black/10 bg-white text-black transition hover:bg-[#FCFCFC]"
            >
              ←
            </button>

            <button
              onClick={scrollRight}
              aria-label="Faire défiler vers la droite"
              className="flex h-12 w-12 items-center justify-center rounded-full bg-black text-white transition hover:bg-black/80"
            >
              →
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
          {products.map((product) => (
            <div
              key={product.title}
              className="min-w-[300px] max-w-[300px] flex-shrink-0 snap-start rounded-3xl border border-black/10 bg-[#FCFCFC] p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_35px_rgba(0,0,0,0.08)]"
            >
              <div className="mb-5 overflow-hidden rounded-2xl">
                <Image
                  src={product.image}
                  alt={product.title}
                  width={400}
                  height={260}
                  className="h-[220px] w-full object-cover"
                  draggable={false}
                />
              </div>

              <h3 className="mb-3 text-xl font-semibold text-black">
                {product.title}
              </h3>
              <p className="text-[#737376]">{product.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}