import React, { useState } from "react";
import { motion } from "framer-motion";
import logo from '../assets/logo.png'
/**
 * Contact page for Shinee Homess
 * - Uses the uploaded logo from this session (local path below)
 * - Replace logoPath with "/logo.png" if you copy the file into your project's public/ folder
 */

export default function Contact() {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    if (!name.trim() || !contact.trim() || !message.trim()) {
      setError("Please fill all fields.");
      return;
    }
    setSending(true);

    // Simulate API call — replace with your endpoint
    try {
      await new Promise((res) => setTimeout(res, 900));
      // Example: await fetch('/api/enquiry', { method: 'POST', body: JSON.stringify({ name, contact, message }) })
      setSent(true);
      setName("");
      setContact("");
      setMessage("");
      setTimeout(() => setSent(false), 4000);
    } catch (err) {
      setError("Failed to send. Please try again later.");
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-slate-50 to-slate-100">
      <header className="max-w-6xl mx-auto px-6 pt-10">
        <div className="flex items-center gap-4">
          <img src={logo} alt="Shinee Homess" className="h-16 w-16 rounded-md object-cover shadow" />
          <div>
            <h1 className="text-3xl md:text-4xl font-extrabold text-emerald-700">Contact Us</h1>
            <p className="text-sm text-slate-500 mt-1">We're here to help — visit our office or drop a message.</p>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-10 grid md:grid-cols-3 gap-8">
        {/* Contact info */}
        <section className="md:col-span-1 bg-white rounded-2xl p-6 shadow">
          <h2 className="text-xl font-semibold mb-3">Office</h2>
          <p className="text-slate-600">
            2nd Floor, Plot No. 15, Mayur Vihar, Niti Khand 2, Indirapuram, Ghaziabad, Uttar Pradesh 201014
          </p>

          <div className="mt-4">
            <div className="text-sm text-slate-400">Phone</div>
            <a href="tel:9311237267" className="font-medium text-emerald-600 block mt-1">9311237267</a>
          </div>

          <div className="mt-4">
            <div className="text-sm text-slate-400">Hours</div>
            <div className="mt-1 text-slate-700">Daily 9am — 8pm</div>
          </div>

          <div className="mt-6 border-t pt-4 text-sm text-slate-600">
            <div className="font-medium text-slate-800">Services</div>
            <ul className="mt-2 list-disc list-inside">
              <li>Property Rental Service</li>
              <li>Property Purchase Assistance</li>
              <li>Real Estate Consultation</li>
              <li>Commercial Property Deals</li>
            </ul>
          </div>

          <div className="mt-6">
            <a
              href="https://wa.me/9311237267"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-green-500 text-white font-semibold"
            >
              Message on WhatsApp
            </a>
          </div>
        </section>

        {/* Contact form */}
        <section className="md:col-span-2 bg-white rounded-2xl p-6 shadow">
          <div className="md:flex md:items-center md:justify-between">
            <h3 className="text-2xl font-semibold">Send an enquiry</h3>
            <p className="text-sm text-slate-500">Provide your details and we'll get back within one business day.</p>
          </div>

          <motion.form
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            onSubmit={handleSubmit}
            className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4"
          >
            <div>
              <label className="text-sm text-slate-600">Your name</label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Full name"
                className="w-full rounded-lg border px-3 py-2 mt-1"
              />
            </div>

            <div>
              <label className="text-sm text-slate-600">Phone or email</label>
              <input
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder="Phone number or email"
                className="w-full rounded-lg border px-3 py-2 mt-1"
              />
            </div>

            <div className="md:col-span-2">
              <label className="text-sm text-slate-600">Message</label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell us about what you're looking for (budget, location, timeline...)"
                rows={6}
                className="w-full rounded-lg border px-3 py-2 mt-1"
              />
            </div>

            <div className="md:col-span-2 flex items-center gap-3">
              <button
                type="submit"
                className="px-6 py-2 rounded-lg bg-emerald-600 text-white font-semibold disabled:opacity-60"
                disabled={sending}
              >
                {sending ? "Sending..." : "Send enquiry"}
              </button>

              <button
                type="button"
                onClick={() => { setName(""); setContact(""); setMessage(""); setError(""); }}
                className="px-4 py-2 rounded-lg border"
              >
                Reset
              </button>

              {sent && <div className="text-sm text-green-600">Thanks — we'll contact you shortly.</div>}
              {error && <div className="text-sm text-red-600">{error}</div>}
            </div>
          </motion.form>
        </section>

        {/* Map & quick contact */}
        <section className="md:col-span-3 bg-white rounded-2xl p-6 shadow">
          <h4 className="text-lg font-semibold mb-3">Find us</h4>

          <div className="grid md:grid-cols-3 gap-4">
            <div className="md:col-span-2">
              {/* Use this iframe or swap with Leaflet / Google Maps component */}
              <iframe
                title="Shinee Homess location"
                width="100%"
                height="340"
                className="rounded-lg border"
                src="https://www.google.com/maps?q=2nd+Floor,+Plot+No.+15,+Mayur+Vihar,+Niti+Khand+2,+Indirapuram,+Ghaziabad,+Uttar+Pradesh+201014&output=embed"
                loading="lazy"
              />
            </div>

            <div className="space-y-4">
              <div className="p-4 border rounded-lg">
                <div className="text-xs text-slate-400">Address</div>
                <div className="font-medium">2nd Floor, Plot No. 15, Mayur Vihar, Niti Khand 2</div>
                <div className="text-sm text-slate-600 mt-1">Indirapuram, Ghaziabad, Uttar Pradesh 201014</div>
              </div>

              <div className="p-4 border rounded-lg">
                <div className="text-xs text-slate-400">Phone</div>
                <a href="tel:9311237267" className="font-medium text-emerald-600">9311237267</a>
              </div>

              <div className="p-4 border rounded-lg">
                <div className="text-xs text-slate-400">Hours</div>
                <div className="text-sm">Mon — Sun: 9am — 8pm</div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
