import React from "react";
import { motion } from "framer-motion";
import logo from '../assets/logo.png'



const SERVICES = [
  {
    id: "rental",
    title: "Property Rental Service",
    subtitle: "Find trusted rental homes & commercial spaces",
    desc:
      "We list verified rental properties across Indirapuram and Mayur Vihar. Short-term or long-term — we handle inspections, document verification and tenant screening.",
    highlight: "Tenant screening • Lease drafting • Move-in support",
    icon: "🏠",
  },
  {
    id: "purchase",
    title: "Property Purchase Assistance",
    subtitle: "End-to-end purchase support",
    desc:
      "We guide buyers from search to registration: property shortlisting, price negotiation, legal checks and handover assistance so you buy with confidence.",
    highlight: "Agreement review • Loan assistance • Title verification",
    icon: "🧾",
  },
  {
    id: "consult",
    title: "Real Estate Consultation",
    subtitle: "Local market advice & investment planning",
    desc:
      "Personalised consultation for investment, resale strategy, market valuation and portfolio growth. Our local expertise helps you make smarter decisions.",
    highlight: "Market valuation • Investment plan • Advisory visits",
    icon: "💡",
  },
  {
    id: "sales",
    title: "Property Sales",
    subtitle: "Sell faster at the right price",
    desc:
      "We list and market your property across top channels, manage buyer screening, negotiate offers and handle documentation for a fast, secure sale.",
    highlight: "Professional listings • Negotiation • Closing support",
    icon: "🔑",
  },
  {
    id: "commercial",
    title: "Commercial Property Deals",
    subtitle: "Shops, offices & investment properties",
    desc:
      "Specialised in commercial transactions including shop sales, office leasing and investment-grade deals. We handle due diligence and investment analyses.",
    highlight: "Lease structuring • Investment evaluation • Market fit",
    icon: "🏢",
  },
];

export default function Services() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-slate-50 to-slate-100">
      <header className="max-w-6xl mx-auto px-6 pt-12">
        <div className="flex items-center gap-4">
          <img src={logo} alt="Shinee Homess" className="h-14 w-14 rounded-md object-cover shadow" />
          <div>
            <h1 className="text-3xl md:text-4xl font-extrabold text-emerald-700">Services — Shinee Homess</h1>
            <p className="text-sm text-slate-500 mt-1">Practical, transparent real-estate services in Indirapuram & Mayur Vihar</p>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-10 space-y-10">
        {/* Intro */}
        <section className="bg-white rounded-2xl p-8 shadow">
          <div className="md:flex md:items-center md:justify-between gap-6">
            <div className="md:flex-1">
              <h2 className="text-2xl font-bold">What we do</h2>
              <p className="text-slate-600 mt-3">From rentals to investments — we offer a full suite of real estate services tailored to your needs. Our local team handles everything so you don’t have to.</p>

              <div className="mt-6 flex gap-3 flex-wrap">
                <a href="#contact" className="px-5 py-3 rounded-2xl bg-emerald-600 text-white font-semibold">Request Consultation</a>
                <a href="/properties" className="px-5 py-3 rounded-2xl border border-emerald-600 text-emerald-600 font-semibold hover:bg-emerald-50">Browse Properties</a>
              </div>
            </div>

            <div className="mt-6 md:mt-0 w-full md:w-96">
              <div className="bg-emerald-50 p-4 rounded-2xl shadow">
                <div className="text-sm text-slate-500">Office</div>
                <div className="font-semibold">2nd Floor, Plot No. 15, Mayur Vihar, Niti Khand 2</div>
                <div className="mt-2 text-slate-600">Open daily 9am — 8pm</div>
                <a href="tel:9311237267" className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-600 text-white font-semibold">Call 9311237267</a>
              </div>
            </div>
          </div>
        </section>

        {/* Services grid */}
        <section className="grid md:grid-cols-2 gap-6">
          {SERVICES.map((s, i) => (
            <motion.article
              key={s.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05, duration: 0.36 }}
              className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition"
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  <div className="h-12 w-12 rounded-lg bg-emerald-50 flex items-center justify-center text-2xl">{s.icon}</div>
                </div>

                <div className="flex-1">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <h3 className="text-lg font-semibold">{s.title}</h3>
                      <div className="text-sm text-slate-500 mt-1">{s.subtitle}</div>
                    </div>
                    <div className="text-sm text-emerald-600 font-medium">{s.highlight}</div>
                  </div>

                  <p className="text-slate-600 mt-3">{s.desc}</p>

                  <div className="mt-4 flex gap-3">
                    <a href="#contact" className="px-4 py-2 rounded-lg bg-emerald-600 text-white font-semibold">Get help</a>
                    <a href="/properties" className="px-4 py-2 rounded-lg border text-sm">See listings</a>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </section>

        {/* How it works */}
        <section className="bg-white rounded-2xl p-6 shadow">
          <h3 className="text-2xl font-semibold mb-4">How it works — simple 3-step process</h3>
          <div className="grid md:grid-cols-3 gap-4">
            <StepCard step="1" title="Tell us your needs" text="Share budget, preferred location and timeline — via call or the enquiry form." />
            <StepCard step="2" title="View & verify" text="We shortlist properties, arrange viewings and perform document verification." />
            <StepCard step="3" title="Close & support" text="We negotiate, complete paperwork and support handover." />
          </div>
        </section>

        {/* FAQ accordion */}
        <section className="bg-white rounded-2xl p-6 shadow">
          <h3 className="text-2xl font-semibold mb-4">Frequently asked questions</h3>
          <div className="space-y-3">
            <Faq q="Do you help with legal verification?" a="Yes — we review documents, advise on encumbrances and coordinate with legal experts when necessary." />
            <Faq q="Do you provide loan assistance?" a="We assist with connecting verified buyers to reliable loan advisors and banks for home loans." />
            <Faq q="Can you manage property for landlords?" a="Yes — we offer property management, tenant screening and rent collection services." />
          </div>
        </section>

        {/* CTA */}
        <section id="contact" className="bg-gradient-to-r from-emerald-50 to-white rounded-2xl p-6 shadow">
          <div className="md:flex md:items-center md:justify-between gap-6">
            <div>
              <h3 className="text-2xl font-semibold">Ready to get started?</h3>
              <p className="text-slate-600 mt-2">Contact us for a free consultation — we'll find the right property or buyer for you.</p>
            </div>

            <div className="mt-4 md:mt-0 w-full md:w-96">
              <form onSubmit={(e) => { e.preventDefault(); alert("Thanks — we'll contact you shortly."); }} className="bg-white p-4 rounded-lg shadow">
                <input required placeholder="Your name" className="w-full rounded-lg border px-3 py-2 mb-2" />
                <input required placeholder="Phone or email" className="w-full rounded-lg border px-3 py-2 mb-2" />
                <textarea required placeholder="Message (brief)" className="w-full rounded-lg border px-3 py-2 mb-3" rows={3}></textarea>
                <button className="w-full px-4 py-2 rounded-lg bg-emerald-600 text-white font-semibold">Request consultation</button>
              </form>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

/* small helper components */

function StepCard({ step, title, text }) {
  return (
    <div className="p-4 border rounded-lg">
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 rounded-full bg-emerald-50 flex items-center justify-center font-bold text-emerald-700">{step}</div>
        <div>
          <div className="font-semibold">{title}</div>
          <div className="text-sm text-slate-500">{text}</div>
        </div>
      </div>
    </div>
  );
}

function Faq({ q, a }) {
  const [open, setOpen] = React.useState(false);
  return (
    <div className="border rounded-lg overflow-hidden">
      <button
        onClick={() => setOpen((s) => !s)}
        className="w-full text-left px-4 py-3 flex items-center justify-between gap-3 bg-white"
        aria-expanded={open}
      >
        <span className="font-medium">{q}</span>
        <span className="text-slate-500">{open ? "−" : "+"}</span>
      </button>
      <div className={`px-4 py-3 bg-slate-50 transition-all ${open ? "max-h-96" : "max-h-0 overflow-hidden"}`}>
        <div className="text-sm text-slate-600">{a}</div>
      </div>
    </div>
  );
}
