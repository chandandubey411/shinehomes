import React from "react";
import { motion } from "framer-motion";
import logo from '../assets/logo.png'

/**
 * About page for Shinee Homess
 * - Uses the uploaded logo from this session (local path below)
 * - Replace logoPath with "/logo.png" if you copy the file into your project's public/ folder
 */

export default function About() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-slate-50 to-slate-100">
      <header className="max-w-6xl mx-auto px-6 pt-12">
        <div className="flex items-center gap-4">
          <img src={logo} alt="Shinee Homess" className="h-16 w-16 rounded-md object-cover shadow" />
          <div>
            <h1 className="text-3xl md:text-4xl font-extrabold text-emerald-700">About Shinee Homess</h1>
            <p className="text-sm text-slate-500 mt-1">Real Estate Builders & Construction — Indirapuram, Ghaziabad</p>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-10 space-y-10">
        {/* Hero + Mission */}
        <section className="grid md:grid-cols-2 gap-8 items-center bg-white rounded-2xl p-8 shadow">
          <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            <p className="text-sm uppercase text-emerald-600 font-semibold">Who we are</p>
            <h2 className="text-2xl md:text-3xl font-bold">Building communities, delivering value</h2>
            <p className="text-slate-600">
              Shinee Homess is a trusted real estate and construction company operating in Indirapuram and surrounding areas.
              We specialize in residential and commercial property development, sales, rentals and end-to-end consultancy.
            </p>

            <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <li className="flex gap-3 items-start">
                <div className="mt-1 rounded-full bg-emerald-50 text-emerald-700 w-8 h-8 flex items-center justify-center font-semibold">✓</div>
                <div>
                  <div className="font-medium">Verified Properties</div>
                  <div className="text-sm text-slate-500">We verify legal and possession documents for every listing.</div>
                </div>
              </li>

              <li className="flex gap-3 items-start">
                <div className="mt-1 rounded-full bg-emerald-50 text-emerald-700 w-8 h-8 flex items-center justify-center font-semibold">⚑</div>
                <div>
                  <div className="font-medium">Local Expertise</div>
                  <div className="text-sm text-slate-500">Years of experience specifically in Indirapuram & Mayur Vihar markets.</div>
                </div>
              </li>
            </ul>

            <div className="flex gap-3 mt-6">
              <a href="/contact" className="px-5 py-3 rounded-2xl bg-emerald-600 text-white font-semibold shadow">Contact Us</a>
              <a href="/services" className="px-5 py-3 rounded-2xl border border-emerald-600 text-emerald-600 font-semibold hover:bg-emerald-50">Our Services</a>
            </div>
          </motion.div>

          <motion.div
            initial={{ scale: 0.98, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl overflow-hidden bg-emerald-50 p-6 flex items-center justify-center"
          >
            <img src={logo} alt="Shinee Homess logo" className="max-h-48 object-contain" />
          </motion.div>
        </section>

        {/* Company Stats */}
        <section className="bg-white rounded-2xl p-6 shadow">
          <h3 className="text-2xl font-semibold mb-4">By the numbers</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Stat number="10+" label="Years in Business" />
            <Stat number="500+" label="Properties Listed" />
            <Stat number="300+" label="Happy Clients" />
            <Stat number="50+" label="Commercial Deals" />
          </div>
        </section>

        {/* Timeline / Values */}
        <section className="bg-white rounded-2xl p-6 shadow">
          <h3 className="text-2xl font-semibold mb-4">Our journey</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <TimelineCard year="2014" title="Founded" text="Shinee Homess started with a vision to provide honest local real estate services." />
            <TimelineCard year="2018" title="Growth" text="Expanded services to include property development and commercial deals." />
            <TimelineCard year="2023" title="Trusted name" text="Recognized by hundreds of clients for transparency and delivery." />
          </div>
        </section>

        {/* Team */}
        <section className="bg-white rounded-2xl p-6 shadow">
          <h3 className="text-2xl font-semibold mb-4">Meet the team</h3>
          <p className="text-slate-600 mb-4">Local experts with years of experience in property sales, construction and customer service.</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            <TeamMember name="Prabhjot Singh" role="Founder & CEO" />
            <TeamMember name="Priya Sharma" role="Head - Sales" />
            <TeamMember name="Ravi Kumar" role="Operations Manager" />
            <TeamMember name="Anita Singh" role="Client Relations" />
          </div>
        </section>

        {/* Values + CTA */}
        <section id="services" className="bg-white rounded-2xl p-6 shadow">
          <div className="md:flex md:items-center md:justify-between gap-6">
            <div>
              <h3 className="text-2xl font-semibold">What we promise</h3>
              <p className="text-slate-600 mt-2">Transparent transactions, timely delivery, and on-ground support from property selection to possession.</p>
            </div>

            <div className="mt-4 md:mt-0 flex gap-3">
              <a href="/contact" className="px-5 py-3 rounded-2xl bg-emerald-600 text-white font-semibold">Get Consultation</a>
              <a href="/properties" className="px-5 py-3 rounded-2xl border border-emerald-600 text-emerald-600 font-semibold">Browse Properties</a>
            </div>
          </div>
        </section>

        {/* Contact preview */}
        <section id="contact" className="bg-gradient-to-r from-emerald-50 to-white rounded-2xl p-6 shadow">
          <div className="md:flex md:items-center md:justify-between gap-6">
            <div>
              <h3 className="text-2xl font-semibold">Visit our office</h3>
              <p className="text-slate-600 mt-2">2nd Floor, Plot No. 15, Mayur Vihar, Niti Khand 2, Indirapuram, Ghaziabad, Uttar Pradesh 201014</p>
              <p className="mt-2 font-semibold">Phone: 9311237267</p>
              <p className="mt-1 text-sm text-slate-500">Open daily 9am — 8pm</p>
            </div>

            <div className="mt-4 md:mt-0 w-full md:w-96">
              <form onSubmit={(e) => { e.preventDefault(); alert("Thanks — we'll contact you shortly."); }} className="bg-white p-4 rounded-lg shadow">
                <input required placeholder="Your name" className="w-full rounded-lg border px-3 py-2 mb-2" />
                <input required placeholder="Phone or email" className="w-full rounded-lg border px-3 py-2 mb-2" />
                <textarea required placeholder="Message" className="w-full rounded-lg border px-3 py-2 mb-3" rows={3} />
                <button className="w-full px-4 py-2 rounded-lg bg-emerald-600 text-white font-semibold">Send enquiry</button>
              </form>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

/* Small helper components */

function Stat({ number, label }) {
  return (
    <div className="p-4 rounded-lg border text-center">
      <div className="text-2xl font-bold text-emerald-700">{number}</div>
      <div className="text-sm text-slate-500 mt-1">{label}</div>
    </div>
  );
}

function TimelineCard({ year, title, text }) {
  return (
    <div className="p-4 border rounded-lg">
      <div className="text-xs text-slate-400">{year}</div>
      <div className="font-semibold mt-1">{title}</div>
      <div className="text-sm text-slate-600 mt-2">{text}</div>
    </div>
  );
}

function TeamMember({ name, role }) {
  return (
    <div className="p-4 border rounded-lg text-center">
      <div className="w-20 h-20 rounded-full mx-auto bg-slate-100 flex items-center justify-center text-2xl font-semibold text-slate-400 mb-3">
        {initials(name)}
      </div>
      <div className="font-medium">{name}</div>
      <div className="text-sm text-slate-500">{role}</div>
    </div>
  );
}

function initials(name = "") {
  return name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}
