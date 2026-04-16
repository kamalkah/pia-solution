import Image from "next/image";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-black/10 bg-white/85 backdrop-blur-md rounded-[300px]">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <a href="#home" className="flex items-center">
          <Image
            src="/pialogo.png"
            alt="Pia Solution logo"
            width={145}
            height={52}
            className="h-auto w-[60px] transition duration-300 hover:scale-[1.02]"
            priority
          />
        </a>

        <nav className="hidden items-center gap-10 md:flex">
          <a
            href="#home"
            className="group relative text-[15px] font-semibold tracking-[0.01em] text-black transition-all duration-300 hover:text-black/70"
          >
            Home
            <span className="absolute left-1/2 top-[calc(100%+6px)] h-[2px] w-0 -translate-x-1/2 rounded-full bg-black transition-all duration-300 group-hover:w-full"></span>
          </a>

          <a
            href="#services"
            className="group relative text-[15px] font-semibold tracking-[0.01em] text-black transition-all duration-300 hover:text-black/70"
          >
            Services
            <span className="absolute left-1/2 top-[calc(100%+6px)] h-[2px] w-0 -translate-x-1/2 rounded-full bg-black transition-all duration-300 group-hover:w-full"></span>
          </a>

          <a
            href="#products"
            className="group relative text-[15px] font-semibold tracking-[0.01em] text-black transition-all duration-300 hover:text-black/70"
          >
            Products
            <span className="absolute left-1/2 top-[calc(100%+6px)] h-[2px] w-0 -translate-x-1/2 rounded-full bg-black transition-all duration-300 group-hover:w-full"></span>
          </a>

          <a
            href="#contact"
            className="group relative text-[15px] font-semibold tracking-[0.01em] text-black transition-all duration-300 hover:text-black/70"
          >
            Contact
            <span className="absolute left-1/2 top-[calc(100%+6px)] h-[2px] w-0 -translate-x-1/2 rounded-full bg-black transition-all duration-300 group-hover:w-full"></span>
          </a>
        </nav>

        <a
          href="#contact"
          className="rounded-full bg-black px-6 py-2.5 text-[15px] font-semibold text-white shadow-[0_8px_24px_rgba(0,0,0,0.12)] transition-all duration-300 hover:-translate-y-0.5 hover:scale-[1.03] hover:bg-black/85 hover:shadow-[0_14px_30px_rgba(0,0,0,0.18)] active:translate-y-0 active:scale-95"
        >
          Contactez-nous
        </a>
      </div>
    </header>
  );
}