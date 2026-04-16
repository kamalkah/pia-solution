import Image from "next/image";

const partners = [
  {
    name: "Durag",
    src: "/partners/durag.webp",
    width: 220,
    height: 80,
    className: "h-35 w-auto",
  },
  {
    name: "Siemens",
    src: "/partners/SiemensLogo.png",
    width: 300,
    height: 96,
    className: "h-30 w-auto",
  },
  {
    name: "Honeywell",
    src: "/partners/Honeywelllogo.png",
    width: 320,
    height: 72,
    className: "h-10 w-auto",
  },
  {
    name: "Hach",
    src: "/partners/hach.png",
    width: 220,
    height: 140,
    className: "h-20 w-auto",
  },
  {
    name: "Fuji Electric",
    src: "/partners/fujilogo.png",
    width: 320,
    height: 120,
    className: "h-30 w-auto",
  },
  {
    name: "Crowcon",
    src: "/partners/Crowcon.avif",
    width: 320,
    height: 120,
    className: "h-14 w-auto",
  },
  {
    name: "PST Process Sensing Technologies",
    src: "/partners/pstlogo.webp",
    width: 320,
    height: 140,
    className: "h-16 w-auto",
  },
];

export default function Partners() {
  return (
    <section className="bg-white px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 max-w-3xl">
          <p className="mb-3 text-2xl font-semibold uppercase tracking-wide text-[#0CB1AB]">
            Fabricants partenaires
          </p>
          <h2 className="mb-4 text-3xl font-bold text-black md:text-5xl">
            Des marques de reference pour vos installations
          </h2>
          <p className="text-[#737376]">
            PIA SOLUTION s&apos;appuie sur des fabricants reconnus pour proposer des
            equipements fiables, performants et adaptes aux exigences des
            environnements industriels.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {partners.map((partner) => (
            <div
              key={partner.name}
              className="flex min-h-36 items-center justify-center rounded-3xl border border-black/10 bg-[#FCFCFC] p-8 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_35px_rgba(0,0,0,0.08)]"
            >
              <Image
                src={partner.src}
                alt={`${partner.name} logo`}
                width={partner.width}
                height={partner.height}
                className={partner.className}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
