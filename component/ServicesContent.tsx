import Image from "next/image";

const services = [
  {
    title: "Instrumentation de processus",
    description:
      "Nous proposons une large gamme d'instruments de processus pour la mesure de pression, de temperature, de debit et de niveau.",
    image: "/services/service-1.png",
    bullets: [
      "Positionneurs pneumatiques et vannes de regulation",
      "Robinets rotatifs et actionneurs pour automatismes",
      "Regulateurs et enregistreurs de procedes",
      "Solutions adaptees aux environnements industriels exigeants",
    ],
  },
  {
    title: "Analyse de processus",
    description:
      "Nous fournissons des solutions d'analyse de processus pour les gaz, les poussieres et les liquides afin d'ameliorer la connaissance des applications de nos clients.",
    image: "/services/service-2.png",
    bullets: [
      "Chromatographes en phase gazeuse",
      "Analyseurs de gaz en continu",
      "Analyseurs de poussiere et d'emissions",
      "Analyseurs de liquides pour le suivi process",
    ],
  },
  {
    title: "Services",
    description:
      "Nous accompagnons nos clients sur tout le cycle de vie des equipements d'instrumentation et d'analyse de processus.",
    image: "/services/service-3.png",
    bullets: [
      "Installation et mise en service",
      "Maintenance preventive",
      "Gestion des pieces de rechange",
      "Reparation, tests de calibration et formation",
    ],
  },
];

export default function ServicesContent() {
  return (
    <section id="services" className="bg-transparent px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 max-w-3xl">
          <p className="mb-3 text-2xl font-semibold uppercase tracking-wide text-[#0CB1AB]">
            Services
          </p>
          <h2 className="mb-4 text-3xl font-bold text-white md:text-5xl">
            Ce que nous proposons
          </h2>
          <p className="text-white/70">
            Nos activites s&apos;articulent autour de trois expertises majeures :
            l&apos;instrumentation de processus, l&apos;analyse de processus et les
            services techniques associes.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.title}
              className="overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-sm"
            >
              <div className="relative h-63 w-full overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="p-6">
                <h3 className="mb-3 text-xl font-semibold text-white">
                  {service.title}
                </h3>
                <p className="mb-5 text-white/70">{service.description}</p>

                <ul className="space-y-3 text-sm text-white/80">
                  {service.bullets.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span className="mt-1 h-2 w-2 rounded-full bg-[#0CB1AB]"></span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
