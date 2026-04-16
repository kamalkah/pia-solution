const reasons = [
  "Plus de 15 ans d’expérience technique",
  "Des solutions adaptées aux besoins industriels",
  "Un accompagnement fiable du choix jusqu’au déploiement",
  "Un engagement envers la sécurité, la qualité et la performance",
];

export default function WhyUs() {
  return (
    <section className="bg-[#F4FBFB] px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 max-w-2xl">
          <p className="mb-3 text-2xl font-semibold uppercase tracking-wide text-[#0CB1AB]">
            Pourquoi nous
          </p>
          <h2 className="mb-4 text-3xl font-bold text-black md:text-5xl">
            Pourquoi choisir Pia Solution
          </h2>
          <p className="text-[#737376]">
            Nous accompagnons les industriels avec des solutions d’instrumentation
            fiables, une solide expertise technique et un engagement fort envers
            la performance et la satisfaction client.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {reasons.map((reason) => (
            <div
              key={reason}
              className="rounded-3xl border border-black/10 bg-[#FCFCFC] p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_35px_rgba(0,0,0,0.08)]"
            >
              <p className="text-lg font-medium text-[#0CB1AB]">{reason}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}