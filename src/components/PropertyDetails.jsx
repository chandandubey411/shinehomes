import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Phone } from "lucide-react"; // optional: lucide icons if installed
import prop1 from "../assets/property1.png";
import prop2 from "../assets/property2.png";
import prop3 from "../assets/property3.png";
import prop4 from "../assets/property4.png";

export default function PropertyDetails({ property: initialProp }) {
  // default sample property (will be used if no `property` prop is passed)
  const sampleProperty = {
    id: 2,
    title: "3 BHK Spacious Flat - Near Metro",
    location: "Indirapuram, Ghaziabad",
    price: 7500000,
    beds: 3,
    type: "sale",
    // default generated image you uploaded (developer-provided)
    img: prop1,
    description:
      "Beautiful 3 BHK apartment with ample natural light, modern kitchen, and balconies. Close to metro, schools and shopping. Ready to move-in and suitable for families.",
    amenities: [
      "Lift",
      "Power backup",
      "24x7 Security",
      "Reserved Parking",
      "Balcony",
    ],
  };

  // gallery: include a couple of images you have (replace with your /public/ paths when ready)
  const sampleGallery = [prop2, prop3, prop4];

  const property = initialProp || sampleProperty;
  const [activeImg, setActiveImg] = useState(property.img);
  const [message, setMessage] = useState("");
  const [contact, setContact] = useState("");
  const [sent, setSent] = useState(false);

  const similarProperties = [
    {
      id: 101,
      title: "2 BHK - Niti Khand",
      price: 4200000,
      img: sampleGallery[1],
    },
    {
      id: 102,
      title: "3 BHK - Near Park",
      price: 7800000,
      img: sampleGallery[2],
    },
    {
      id: 103,
      title: "Studio / Office Space",
      price: 22000,
      img: sampleGallery[0],
    },
  ];

  function handleSend(e) {
    e.preventDefault();
    // placeholder: integrate with API or mailer
    console.log("Enquiry sent", { contact, message, propertyId: property.id });
    setSent(true);
    setTimeout(() => setSent(false), 4000);
    setMessage("");
    setContact("");
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="flex items-center gap-3 mb-6">
        <a
          href="/"
          className="inline-flex items-center gap-2 text-sm text-emerald-600 hover:underline"
        >
          <span className="transform rotate-180">
            {/* left arrow icon fallback */}←
          </span>
          Back
        </a>
        <h1 className="text-2xl font-bold ml-3">{property.title}</h1>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {/* left: gallery */}
        <div className="md:col-span-2 space-y-4">
          <motion.div
            initial={{ opacity: 0.9 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.35 }}
            className="rounded-2xl overflow-hidden shadow-lg bg-white"
          >
            <img
              src={activeImg}
              alt={property.title}
              className="w-full h-[420px] object-cover"
            />
          </motion.div>

          <div className="flex gap-3">
            {sampleGallery.map((g, i) => (
              <button
                key={g + i}
                onClick={() => setActiveImg(g)}
                className={`flex-shrink-0 rounded-xl overflow-hidden border ${
                  activeImg === g
                    ? "ring-2 ring-emerald-300"
                    : "border-transparent"
                } `}
                style={{ width: 120, height: 80 }}
              >
                <img
                  src={g}
                  alt={`thumb-${i}`}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>

          <div className="bg-white p-5 rounded-2xl shadow">
            <h2 className="text-xl font-semibold mb-2">Overview</h2>
            <p className="text-slate-600">{property.description}</p>

            <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-3">
              <div className="p-3 border rounded-lg">
                <div className="text-xs text-slate-400">Price</div>
                <div className="font-semibold">
                  ₹{Number(property.price).toLocaleString()}
                </div>
              </div>
              <div className="p-3 border rounded-lg">
                <div className="text-xs text-slate-400">Location</div>
                <div className="font-semibold">{property.location}</div>
              </div>
              <div className="p-3 border rounded-lg">
                <div className="text-xs text-slate-400">Beds</div>
                <div className="font-semibold">{property.beds}</div>
              </div>
              <div className="p-3 border rounded-lg">
                <div className="text-xs text-slate-400">Type</div>
                <div className="font-semibold">
                  {property.type.toUpperCase()}
                </div>
              </div>
            </div>

            <div className="mt-4">
              <h3 className="text-lg font-medium mb-2">Amenities</h3>
              <ul className="flex gap-3 flex-wrap">
                {property.amenities.map((a) => (
                  <li
                    key={a}
                    className="px-3 py-1 bg-emerald-50 text-emerald-700 rounded-full text-sm border"
                  >
                    {a}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* right: contact / enquiry */}
        <aside className="space-y-4">
          <div className="sticky top-24 bg-white p-5 rounded-2xl shadow">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-sm text-slate-400">Seller / Agent</div>
                <div className="font-semibold">Shinee Homess</div>
                <div className="text-sm text-slate-600">
                  Indirapuram, Ghaziabad
                </div>
              </div>
              <div className="text-right">
                <div className="text-emerald-600 font-bold text-lg">
                  ₹{Number(property.price).toLocaleString()}
                </div>
                <div className="text-xs text-slate-400">
                  {property.type.toUpperCase()}
                </div>
              </div>
            </div>

            <div className="mt-4">
              <a
                href="tel:9311237267"
                className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-600 text-white px-4 py-2 font-semibold"
              >
                <Phone className="h-4 w-4" aria-hidden /> Call 9311237267
              </a>
            </div>

            <form className="mt-4" onSubmit={handleSend}>
              <label className="text-sm text-slate-600">
                Your contact (phone / email)
              </label>
              <input
                required
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                className="w-full rounded-lg border px-3 py-2 mt-1"
              />

              <label className="text-sm text-slate-600 mt-3 block">
                Message
              </label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={3}
                className="w-full rounded-lg border px-3 py-2 mt-1"
                placeholder="I'm interested — please call or share details."
              />

              <button
                type="submit"
                className="w-full mt-3 rounded-lg bg-emerald-600 text-white px-4 py-2 font-semibold"
              >
                Send Enquiry
              </button>

              {sent && (
                <div className="mt-3 text-sm text-green-600">
                  Thanks — enquiry sent!
                </div>
              )}
            </form>
          </div>

          <div className="bg-white p-4 rounded-2xl shadow">
            <h4 className="font-semibold mb-3">Location</h4>

            <div className="bg-slate-100 rounded-lg h-40 overflow-hidden">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d4861763.322092175!2d72.95973974959095!3d31.090139247262314!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfab241b737c1%3A0x6e3e106a83ac3e3!2sShinee%20Homess!5e0!3m2!1sen!2sin!4v1763660136998!5m2!1sen!2sin"
                className="w-full h-full rounded-lg"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>

          <div className="bg-white p-4 rounded-2xl shadow">
            <h4 className="font-semibold mb-3">Similar Listings</h4>
            <div className="space-y-3">
              {similarProperties.map((s) => (
                <a
                  key={s.id}
                  href={`/property/${s.id}`}
                  className="flex items-center gap-3 hover:bg-slate-50 p-2 rounded-md"
                >
                  <img
                    src={s.img}
                    alt={s.title}
                    className="w-20 h-14 object-cover rounded-md"
                  />
                  <div className="flex-1">
                    <div className="font-medium">{s.title}</div>
                    <div className="text-sm text-slate-500">
                      ₹{Number(s.price).toLocaleString()}
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
