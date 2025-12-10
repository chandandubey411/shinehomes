import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import home1 from "../assets/home1.png";
import home2 from "../assets/home2.png";
import home3 from "../assets/home3.png";
import home4 from "../assets/home4.png";

export default function ShineeHomessHome() {
  const [query, setQuery] = useState("");
  const [type, setType] = useState("all");
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(50000000);
  const [beds, setBeds] = useState("any");

  const properties = [
    {
      id: 1,
      title: "2 BHK Apartment in Indirapuram",
      location: "Mayur Vihar, Niti Khand 2, Indirapuram",
      price: 7500000,
      price2: 10000000,
      beds: 2,
      type: "sale",
      img: home1,
    },
    {
      id: 2,
      title: "3 BHK Spacious Flat - Near Metro",
      location: "Indirapuram, Ghaziabad",
      price: 10000000,
      price2: 20000000,
      beds: 3,
      type: "sale",
      img: home2,
    },
    {
      id: 3,
      title: "Studio / Office Space for Rent",
      location: "Mayur Vihar, Indirapuram",
      price: 15000,
      beds: 0,
      type: "rent",
      img: home3,
    },
    {
      id: 4,
      title: "Commercial Shop - Prime Location",
      location: "Niti Khand 2, Indirapuram",
      price: 5000000,
      beds: 0,
      type: "commercial",
      img: home4,
    },
  ];

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return properties.filter((p) => {
      if (type !== "all" && p.type !== type) return false;
      if (p.price < minPrice || p.price > maxPrice) return false;
      if (beds !== "any" && p.beds !== Number(beds)) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.location.toLowerCase().includes(q) ||
        String(p.price).includes(q)
      );
    });
  }, [query, type, minPrice, maxPrice, beds]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-slate-50 to-slate-100">
      <main className="max-w-7xl mx-auto px-6">
        <section className="grid md:grid-cols-2 gap-8 items-center my-8">
          <motion.div
            initial={{ x: -40, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            <p className="text-sm uppercase text-emerald-600 font-semibold">
              Trusted in Indirapuram
            </p>
            <h2 className="text-4xl font-bold leading-tight">
              Find homes, commercial spaces & rental properties easily
            </h2>
            <p className="text-slate-600">
              Shinee Homess offers property purchase assistance, rentals, sales
              and commercial deals across Mayur Vihar and Indirapuram. Expert
              consultation, verified listings and on-ground support.
            </p>

            <div className="flex gap-3 mt-4">
              <a
                href="#properties"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-emerald-600 text-white font-semibold shadow-lg hover:scale-105 transform transition"
              >
                Browse Properties
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl border border-emerald-600 text-emerald-600 font-semibold hover:bg-emerald-50"
              >
                Get Consultation
              </a>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <div className="p-3 rounded-lg bg-white shadow-sm">
                <div className="text-xs text-slate-400">Hours</div>
                <div className="text-sm font-medium">Open daily 9am—8pm</div>
              </div>
              <div className="p-3 rounded-lg bg-white shadow-sm">
                <div className="text-xs text-slate-400">Phone</div>
                <div className="text-sm font-medium">9311237267</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ scale: 0.97, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl overflow-hidden shadow-lg bg-white"
          >
            <img src={home1} alt="hero" className="w-full h-80 object-cover" />
          </motion.div>
        </section>

        <section
          id="search"
          className="bg-white rounded-2xl shadow p-6 -mt-8 relative z-10"
        >
          <div className="flex flex-col md:flex-row gap-4 items-center">
            <div className="flex-1">
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by location, title or price (e.g. Indirapuram, 3 BHK, 5,000,000)"
                className="w-full rounded-xl border border-slate-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-emerald-200"
              />
            </div>

            <div className="flex gap-3">
              <select
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="rounded-xl border px-3 py-2"
              >
                <option value="all">All</option>
                <option value="sale">Sale</option>
                <option value="rent">Rent</option>
                <option value="commercial">Commercial</option>
              </select>

              <select
                value={beds}
                onChange={(e) => setBeds(e.target.value)}
                className="rounded-xl border px-3 py-2"
              >
                <option value="any">Any beds</option>
                <option value="0">Studio / Office</option>
                <option value="1">1</option>
                <option value="2">2</option>
                <option value="3">3</option>
              </select>

              <button
                onClick={() => {
                  setMinPrice(0);
                  setMaxPrice(50000000);
                  setType("all");
                  setBeds("any");
                  setQuery("");
                }}
                className="px-4 py-2 rounded-xl border bg-emerald-50"
              >
                Reset
              </button>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="flex items-center gap-2">
              <label className="text-sm text-slate-500 w-24">Min price</label>
              <input
                type="number"
                value={minPrice}
                onChange={(e) => setMinPrice(Number(e.target.value || 0))}
                className="flex-1 rounded-xl border px-3 py-2"
              />
            </div>
            <div className="flex items-center gap-2">
              <label className="text-sm text-slate-500 w-24">Max price</label>
              <input
                type="number"
                value={maxPrice}
                onChange={(e) =>
                  setMaxPrice(Number(e.target.value || 50000000))
                }
                className="flex-1 rounded-xl border px-3 py-2"
              />
            </div>
            <div className="flex items-center gap-2">
              <label className="text-sm text-slate-500 w-24">Sort</label>
              <select
                onChange={(e) => {
                  const v = e.target.value;
                  if (v === "price-asc")
                    properties.sort((a, b) => a.price - b.price);
                  if (v === "price-desc")
                    properties.sort((a, b) => b.price - a.price);
                  // force rerender by updating a dummy state (simple approach)
                  // but here we just update query to itself to cause a small rerender
                  setQuery((q) => q + "");
                }}
                className="rounded-xl border px-3 py-2"
              >
                <option value="">Default</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>
        </section>

        <section id="properties" className="my-12">
          <h3 className="text-2xl font-semibold mb-4">Featured Listings</h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {results.map((p) => (
              <motion.div
                key={p.id}
                whileHover={{ y: -6, boxShadow: "0 8px 30px rgba(0,0,0,0.12)" }}
                className="bg-white rounded-2xl overflow-hidden shadow transition-transform"
              >
                <div className="h-48 w-full overflow-hidden">
                  <img
                    src={p.img}
                    alt={p.title}
                    className="object-cover w-full h-full"
                  />
                </div>
                <div className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-semibold text-lg">{p.title}</h4>
                      <p className="text-sm text-slate-500">{p.location}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-emerald-600 font-bold">
                        ₹{p.price.toLocaleString()}
                      </div>

                      {p.price2 && (
                        <div className="text-emerald-600 font-bold">
                          to ₹{p.price2.toLocaleString()}
                        </div>
                      )}

                      <div className="text-xs text-slate-400">
                        {p.type.toUpperCase()}
                      </div>
                    </div>
                  </div>

                  <div className="mt-3 flex items-center justify-between">
                    <div className="text-sm text-slate-600">{p.beds} beds</div>
                    <div className="flex gap-2">
                      <a
                        href={`tel:9311237267`}
                        className="px-3 py-2 rounded-lg bg-emerald-600 text-white text-sm font-medium"
                      >
                        Call
                      </a>
                      <a
                        href={`#contact`}
                        className="px-3 py-2 rounded-lg border text-sm"
                      >
                        Enquire
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {results.length === 0 && (
            <div className="mt-6 text-center text-slate-500">
              No matching properties. Try adjusting filters.
            </div>
          )}
        </section>

        <section id="about" className="my-12 bg-white p-6 rounded-2xl shadow">
          <h3 className="text-2xl font-semibold mb-4">About Shinee Homess</h3>
          <p className="text-slate-600">
            Shinee Homess is a trusted real estate builder and property
            consultant located in Indirapuram, Ghaziabad. We help with property
            rental services, purchase assistance, sales, commercial property
            deals, and offer on-ground consultation to buyers and sellers.
          </p>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 border rounded-lg">
              <div className="font-semibold">Property Rental Service</div>
              <div className="text-sm text-slate-500">
                Mayur Vihar, Niti Khand, Indirapuram
              </div>
            </div>
            <div className="p-4 border rounded-lg">
              <div className="font-semibold">Purchase Assistance</div>
              <div className="text-sm text-slate-500">
                Verified listings, documentation help
              </div>
            </div>
            <div className="p-4 border rounded-lg">
              <div className="font-semibold">Commercial Deals</div>
              <div className="text-sm text-slate-500">
                Shops, offices and investment properties
              </div>
            </div>
          </div>
        </section>

        <section
          id="contact"
          className="my-12 p-6 rounded-2xl bg-gradient-to-r from-emerald-50 to-white shadow"
        >
          <div className="md:flex md:items-center md:justify-between">
            <div>
              <h3 className="text-2xl font-semibold">Get in touch</h3>
              <p className="text-slate-600">
                2nd Floor, Plot No. 15, Mayur Vihar, Niti Khand 2, Indirapuram,
                Ghaziabad, Uttar Pradesh 201014
              </p>
              <p className="mt-2 font-medium">Phone: 078381 31887</p>
            </div>

            {/* Replace the previous motion.form block with this code */}
            <motion.form
              initial={{ scale: 0.98 }}
              whileHover={{ scale: 1.01 }}
              className="mt-4 md:mt-0 bg-white p-4 rounded-xl shadow w-full md:w-96"
              onSubmit={async (e) => {
                e.preventDefault();
                // form state is handled below via the form elements' name attributes
                const formEl = e.currentTarget;
                const formData = new FormData(formEl);

                // Add your web3forms access key and a subject
                formData.append(
                  "access_key",
                  "4c31e106-ed27-43ec-9811-03a496832d22"
                );
                formData.append(
                  "subject",
                  "New enquiry from Shinee Homess website"
                );
                // optional: set redirect url after successful submit
                // formData.append("redirect", "https://your-website.com/thanks");

                // UI state toggles (we use hidden inputs for state so we can still show status)
                const submitButton = formEl.querySelector(
                  "button[type='submit']"
                );
                submitButton.disabled = true;
                const statusEl = formEl.querySelector("#contact-status");
                statusEl.textContent = "Sending...";

                try {
                  const res = await fetch("https://api.web3forms.com/submit", {
                    method: "POST",
                    body: formData,
                  });

                  const data = await res.json().catch(() => ({}));

                  // Web3Forms usually returns JSON with success or returns 200
                  if (
                    res.ok &&
                    (data.success === true ||
                      data.success === "true" ||
                      data.code === 200 ||
                      data.message)
                  ) {
                    statusEl.textContent =
                      "Thanks — we will contact you shortly.";
                    // clear the form fields (not the honeypot)
                    formEl.reset();
                    // small visual success (remove after a while)
                    setTimeout(() => {
                      statusEl.textContent = "";
                    }, 5000);
                  } else {
                    // server responded but not OK
                    console.error("Web3Forms response:", data);
                    statusEl.textContent =
                      "Something went wrong. Please try again or call us.";
                    submitButton.disabled = false;
                  }
                } catch (err) {
                  console.error("Send error:", err);
                  statusEl.textContent = "Network error. Please try again.";
                  submitButton.disabled = false;
                }
              }}
            >
              {/* Visible fields (name attributes required by web3forms) */}
              <input
                name="name"
                required
                placeholder="Your name"
                className="w-full rounded-lg border px-3 py-2 mb-2"
              />

              <input
                name="email_or_phone"
                required
                placeholder="Phone or email"
                className="w-full rounded-lg border px-3 py-2 mb-2"
              />

              <textarea
                name="message"
                required
                placeholder="Message"
                className="w-full rounded-lg border px-3 py-2 mb-3"
                rows={3}
              />

              {/* Honeypot field (helps block bots) */}
              <input
                type="text"
                name="botcheck"
                tabIndex={-1}
                autoComplete="off"
                className="hidden"
              />

              {/* Hidden metadata fields (optional, but helpful) */}
              <input type="hidden" name="source" value="ShineeHomess Website" />
              <input type="hidden" name="property_id" value="" />

              <button
                type="submit"
                className="w-full px-4 py-2 rounded-lg bg-emerald-600 text-white font-semibold"
              >
                Send enquiry
              </button>

              <div
                id="contact-status"
                className="mt-2 text-sm text-slate-600"
              />
            </motion.form>
          </div>
        </section>
      </main>
    </div>
  );
}
