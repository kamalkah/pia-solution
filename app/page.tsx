import About from "@/component/About";
import Contact from "@/component/Contact";
import Footer from "@/component/Footer";
import IndustryOverview from "@/component/IndustryOverview";
import Navbar from "@/component/Navbar";
import Partners from "@/component/Partners";
import ProductsDynamic from "@/component/ProductsDynamic";
import ServicesContent from "@/component/ServicesContent";
import { getPublicProductsSafe } from "@/lib/products";

export const dynamic = "force-dynamic";

export default async function Home() {
  const products = await getPublicProductsSafe();

  return (
    <main className="min-h-screen bg-white text-[#737376]">
      <Navbar />

      <div className="px-0 md:px-0">
        <div className="mx-auto max-w-[1520px] overflow-hidden rounded-b-[90px] bg-black">
          <section id="home">
            <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 pt-8 pb-14 md:grid-cols-2">
              <div>
                <p className="mb-4 text-xl font-semibold uppercase tracking-[0.25em] text-[#0CB1AB]">
                  Pia Solution
                </p>

                <h1 className="max-w-4xl text-4xl font-bold leading-tight text-white md:text-6xl">
                  Instrumentation industrielle et analyse de processus
                </h1>

                <p className="mt-6 max-w-2xl text-lg leading-8 text-white/70">
                  PIA SOLUTION est specialisee dans la fourniture de materiel
                  d&apos;instrumentation industrielle, de systemes d&apos;analyse de gaz,
                  de liquides et de poussieres, ainsi que dans les services
                  associes de mise en service, maintenance et assistance technique.
                </p>

                <div className="mt-8 flex flex-wrap gap-4">
                  <a
                    href="#services"
                    className="rounded-full bg-[#0CB1AB] px-6 py-3 text-white transition hover:bg-[#099892]"
                  >
                    Decouvrir nos services
                  </a>

                  <a
                    href="#contact"
                    className="rounded-full border border-white/20 px-6 py-3 text-white transition hover:bg-white/10"
                  >
                    Contactez-nous
                  </a>
                </div>

                <div className="mt-10 flex flex-wrap gap-6 text-sm text-white/70">
                  <div>
                    <p className="text-2xl font-bold text-white">2015</p>
                    <p>Presence et expertise au Maroc</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-white">15+</p>
                    <p>Ans d&apos;expertise technique</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-white">7+</p>
                    <p>Secteurs industriels cibles</p>
                  </div>
                </div>
              </div>

              <div className="md:-mt-8 rounded-[2rem] border border-white/10 bg-white/5 p-4 shadow-sm">
                <div className="overflow-hidden rounded-[1.5rem]">
                  <video
                    className="h-[500px] w-full rounded-[1.5rem] object-cover"
                    autoPlay
                    muted
                    loop
                    playsInline
                  >
                    <source src="/cinematique.mp4" type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                </div>
              </div>
            </div>
          </section>

          <ServicesContent />
        </div>
      </div>

      <About />
      <ProductsDynamic products={products} />
      <IndustryOverview />
      <Partners />
      <Contact />
      <Footer />
    </main>
  );
}
