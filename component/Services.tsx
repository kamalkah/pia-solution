import Image from "next/image";

const services = [
  {
    title: "Instrumentation industrielle",
    description:
      "Équipements et solutions pour mesurer, surveiller et contrôler les processus industriels.",
    icon: "/icons/instrulogo.png",
  },
  {
    title: "Analyse des gaz, liquides et poussières",
    description:
      "Systèmes d’analyse conçus pour améliorer la visibilité, la performance et le contrôle des procédés.",
    icon: "/icons/analysegazlogo.png",
  },
  {
    title: "Systèmes de détection de gaz",
    description:
      "Solutions fiables de détection fixe et portable pour des environnements industriels plus sûrs.",
    icon: "/icons/gazdetect.png",
  },
  {
    title: "Assistance technique et déploiement",
    description:
      "Accompagnement dans le choix des solutions, la mise en place et le suivi technique des projets industriels.",
    icon: "/icons/supplogo.png",
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-transparent px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 max-w-2xl">
          <p className="mb-3 text-2xl font-semibold uppercase tracking-wide text-[#0CB1AB]">
            Services
          </p>
          <h2 className="mb-4 text-3xl font-bold text-white md:text-5xl">
            Ce que nous proposons
          </h2>
          <p className="text-white/70">
            Pia Solution propose des services industriels et un accompagnement produit
            axés sur la qualité, la fiabilité et les besoins des clients.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {services.map((service) => (
            <div
              key={service.title}
              className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm"
            >
              <div className="mb-4 flex h-20 w-40 items-center justify-center rounded-2xl bg-[#0CB1AB]/20">
                <Image
                  src={service.icon}
                  alt={service.title}
                  width={100}
                  height={100}
                  className="h-20 w-40 rounded-2xl object-cover"
                />
              </div>

              <h3 className="mb-3 text-xl font-semibold text-white">
                {service.title}
              </h3>
              <p className="text-white/70">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}