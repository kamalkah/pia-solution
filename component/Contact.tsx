export default function Contact() {
  return (
    <section id="contact" className="bg-white px-6 py-20">
      <div className="mx-auto max-w-4xl">
        <div className="mb-10 text-center">
          <p className="mb-3 text-2xl font-semibold uppercase tracking-wide text-[#0CB1AB]">
            Contact
          </p>
          <h2 className="mb-4 text-3xl font-bold text-black md:text-5xl">
            Contactez-nous
          </h2>
          <p className="text-[#737376]">
            Faites-nous part de vos besoins en instrumentation, analyse de
            processus ou maintenance et notre equipe vous recontactera.
          </p>
        </div>

        <form
          action="https://formspree.io/f/xeevjvrn"
          method="POST"
          className="grid gap-6 rounded-3xl border border-[#D9F1F0] bg-[#F4FBFB] p-8 shadow-sm md:grid-cols-2"
        >
          <input
            type="text"
            name="name"
            placeholder="Full name"
            required
            className="rounded-xl border border-[#D9F1F0] bg-white px-4 py-3 outline-none"
          />

          <input
            type="email"
            name="email"
            placeholder="Email address"
            required
            className="rounded-xl border border-[#D9F1F0] bg-white px-4 py-3 outline-none"
          />

          <input
            type="text"
            name="phone"
            placeholder="Phone number"
            className="rounded-xl border border-[#D9F1F0] bg-white px-4 py-3 outline-none"
          />

          <input
            type="text"
            name="company"
            placeholder="Company name"
            className="rounded-xl border border-[#D9F1F0] bg-white px-4 py-3 outline-none"
          />

          <textarea
            name="message"
            placeholder="Your message"
            rows={6}
            required
            className="rounded-xl border border-[#D9F1F0] bg-white px-4 py-3 outline-none md:col-span-2"
          />

          <button
            type="submit"
            className="rounded-full bg-[#0CB1AB] px-6 py-3 font-medium text-white transition hover:bg-[#099892] md:col-span-2"
          >
            Send Message
          </button>
        </form>
      </div>
      <div className="mx-auto mt-10 max-w-3xl overflow-hidden rounded-3xl border border-[#D9F1F0] shadow-sm">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2626.7356876272215!2d-7.593257525472532!3d33.593675641806726!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xda7cd932c0245c7%3A0x4c74cd453deb3db6!2sPIA%20SOLUTION!5e1!3m2!1sfr!2sma!4v1776084068684!5m2!1sfr!2sma"
          width="100%"
          height="400"
          style={{ border: 0 }}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        ></iframe>
      </div>
    </section>
  );
}
