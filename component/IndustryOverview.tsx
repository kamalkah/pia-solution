const sectors = [
  "Eau potable",
  "Eau et eaux usees",
  "Mines et carrieres",
  "Ciment",
  "Petrole et gaz",
  "Pate et papier",
  "Agroalimentaire",
];

const values = [
  {
    title: "Innovation",
    description:
      "Une equipe toujours prete a relever les defis technologiques et environnementaux pour garantir des prestations de qualite.",
  },
  {
    title: "Professionnalisme",
    description:
      "Une equipe experte, a l'ecoute des besoins clients et engagee dans une relation durable fondee sur la confiance.",
  },
  {
    title: "Qualite de service",
    description:
      "Une attention constante a la qualite du service et aux marques representees afin d'apporter des solutions coherentes et pertinentes.",
  },
];

export default function IndustryOverview() {
  return (
    <section className="bg-[#F4FBFB] px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 max-w-3xl">
          <p className="mb-3 text-2xl font-semibold uppercase tracking-wide text-[#0CB1AB]">
            Secteurs d&apos;activite
          </p>
          <h2 className="mb-4 text-3xl font-bold text-black md:text-5xl">
            Des solutions pour les secteurs industriels cles
          </h2>
          <p className="text-[#737376]">
            Dans le domaine de l&apos;instrumentation et de l&apos;analyse de processus,
            nous deployons des solutions adaptees a une large variete de secteurs
            d&apos;activite.
          </p>
        </div>

        <div className="mb-16 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {sectors.map((sector) => (
            <div
              key={sector}
              className="rounded-3xl border border-black/10 bg-[#FCFCFC] p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_35px_rgba(0,0,0,0.08)]"
            >
              <p className="text-lg font-medium text-[#0CB1AB]">{sector}</p>
            </div>
          ))}
        </div>

        <div className="mb-12 max-w-3xl">
          <p className="mb-3 text-2xl font-semibold uppercase tracking-wide text-[#0CB1AB]">
            Nos valeurs
          </p>
          <h3 className="mb-4 text-3xl font-bold text-black md:text-5xl">
            Une equipe engagee, technique et proche du terrain
          </h3>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {values.map((value) => (
            <div
              key={value.title}
              className="rounded-3xl border border-black/10 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_35px_rgba(0,0,0,0.08)]"
            >
              <p className="mb-3 text-xl font-semibold text-[#0CB1AB]">
                {value.title}
              </p>
              <p className="text-[#737376]">{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
