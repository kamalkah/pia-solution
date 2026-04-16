const blocks = [
  {
    label: "Qui sommes-nous ?",
    text:
      "PIA SOLUTION est une entreprise specialisee dans la fourniture de materiel d'instrumentation industrielle et de systemes d'analyse de gaz, de liquides et de poussieres. Elle s'appuie sur plus de 15 ans d'expertise dans les domaines de l'instrumentation, du controle et de l'analyse des processus industriels.",
  },
  {
    label: "Notre mission",
    text:
      "Accompagner durablement nos clients dans leurs choix et dans l'evolution de leurs besoins en instrumentation et analyse de processus, en apportant des reponses adaptees aux exigences techniques, reglementaires et operationnelles de leurs installations.",
  },
  {
    label: "Notre vision",
    text:
      "Construire avec les fabricants, les utilisateurs et l'ensemble de nos partenaires une relation de confiance, afin de valoriser les choix techniques et les demarches de chacun sur le long terme.",
  },
];

export default function About() {
  return (
    <section className="bg-white px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 max-w-3xl">
          <p className="mb-3 text-2xl font-semibold uppercase tracking-wide text-[#0CB1AB]">
            Presentation
          </p>
          <h2 className="mb-4 text-3xl font-bold text-black md:text-5xl">
            Une expertise en instrumentation et analyse de processus
          </h2>
          <p className="text-[#737376]">
            Nous proposons a nos clients des solutions innovantes adaptees a leurs
            besoins specifiques, avec un accompagnement technique allant du choix
            des equipements jusqu&apos;a la mise en service et au suivi sur site.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {blocks.map((block) => (
            <article
              key={block.label}
              className="rounded-3xl border border-black/10 bg-[#FCFCFC] p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_35px_rgba(0,0,0,0.08)]"
            >
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-[#0CB1AB]">
                {block.label}
              </p>
              <p className="leading-7 text-[#737376]">{block.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
