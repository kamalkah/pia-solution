import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-[#2F2F33] px-6 py-10 text-white">
      <div className="mx-auto grid max-w-7xl items-center gap-8 md:grid-cols-3">
        <div className="flex justify-center md:justify-start">
          <Image
            src="/pialogofooter.png"
            alt="Pia Solution logo"
            width={180}
            height={70}
            className="h-auto w-[180px]"
          />
        </div>

        <div className="text-center">
          <p className="text-sm text-white/80">
            PIA SOLUTION accompagne durablement ses clients dans leurs choix et
            dans l&apos;evolution de leurs besoins en instrumentation et analyse de
            processus, avec une forte exigence de qualite, de fiabilite et de
            proximite technique.
          </p>
        </div>

        <div className="text-center text-sm text-white/80 md:text-right">
          <p>
            Residence les pyramides, N 13 rue de la pyramide, BELVEDERE Casablanca Maroc
            +212 (0) 522245225
          </p>
          <p>contact@pia-solution.com</p>
        </div>
      </div>
    </footer>
  );
}
