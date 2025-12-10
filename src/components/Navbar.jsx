import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import logo from '../assets/logo.png'

/**
 * NOTE about the logo path:
 * This uses the uploaded file path from your session so you'll see the logo immediately.
 * Later you should move the logo to `public/logo.png` and change logoPath to "/logo.png"
 */


const NAV_ITEMS = [
  { id: "home", label: "Home", href: "/" },
  { id: "properties", label: "Properties", href: "/properties" },
  { id: "about", label: "About", href: "/about" },
  { id: "services", label: "Services", href: "/services" },
  { id: "contact", label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState("home");
  const firstMenuLinkRef = useRef(null);

  // Smooth scroll when clicking a link
  function handleNavClick(e, href, id) {
    // for local anchors like "#properties"
    if (href.startsWith("#")) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        // close mobile menu after navigation
        setOpen(false);
        // update active state immediately
        setActiveId(id);
      }
    }
  }

  // Scrollspy using IntersectionObserver
  useEffect(() => {
    const ids = NAV_ITEMS.map((n) => n.href).filter((h) => h.startsWith("#")).map((h) => h.slice(1));
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        // Get the entry with biggest intersection ratio that's intersecting
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible) {
          setActiveId(visible.target.id);
        }
      },
      {
        root: null,
        rootMargin: "0px 0px -40% 0px", // trigger a bit earlier for nicer UX
        threshold: [0.1, 0.3, 0.5, 0.75],
      }
    );

    sections.forEach((s) => observer.observe(s));

    return () => observer.disconnect();
  }, []);

  // keyboard accessibility: focus first link when opening mobile menu
  useEffect(() => {
    if (open && firstMenuLinkRef.current) {
      firstMenuLinkRef.current.focus();
    }
  }, [open]);

  // optional: ensure smooth scrolling CSS fallback (add to your global css too)
  // html { scroll-behavior: smooth; }

  return (
    <header className="bg-white/80 backdrop-blur-md sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          {/* Mobile Menu Button */}
          <button
            onClick={() => setOpen((s) => !s)}
            className="md:hidden p-2 rounded-lg hover:bg-slate-100"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? (
              // X icon
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              // Hamburger
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>

          {/* Logo */}
          <a href="#home" onClick={(e) => handleNavClick(e, "#home", "home")} className="flex items-center gap-3">
            <img src={logo} alt="Shinee Homess" className="h-12 w-12 rounded-md object-cover shadow-sm" />

            <div className="hidden sm:block">
              <div className="text-lg font-extrabold text-emerald-700 leading-4">Shinee Homess</div>
              <div className="text-xs text-slate-500">Indirapuram, Ghaziabad</div>
            </div>
          </a>
        </div>

        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center gap-4" aria-label="Primary">
          {NAV_ITEMS.map((item) => {
            // skip home anchor for top-nav label, keep it though
            const isActive = activeId === (item.href.startsWith("#") ? item.href.slice(1) : "");
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href, item.href.startsWith("#") ? item.href.slice(1) : "")}
                className={
                  "px-3 py-2 rounded-md font-medium transition " +
                  (isActive
                    ? "text-emerald-700 bg-emerald-100/60 ring-1 ring-emerald-100"
                    : "text-slate-700 hover:bg-slate-50")
                }
                aria-current={isActive ? "page" : undefined}
              >
                {item.label}
              </a>
            );
          })}

          <a href="tel:07838131887" className="px-4 py-2 rounded-full border border-emerald-600 text-emerald-600 font-semibold hover:bg-emerald-50">
            Call
          </a>
        </nav>

        {/* Mobile Call Button */}
        <div className="md:hidden">
          <a href="tel:9311237267" className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-emerald-600 text-white font-semibold">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v2m0 12v2m6-6h2M21 3l-6 6" />
            </svg>
            Call
          </a>
        </div>
      </div>

      {/* Mobile Animated Menu */}
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28 }}
            className="md:hidden overflow-hidden bg-white/90 border-t"
            aria-label="Mobile"
          >
            <div className="px-6 py-4 flex flex-col gap-2">
              {NAV_ITEMS.map((item, idx) => {
                const isActive = activeId === (item.href.startsWith("#") ? item.href.slice(1) : "");
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    ref={idx === 0 ? firstMenuLinkRef : undefined}
                    onClick={(e) => handleNavClick(e, item.href, item.href.startsWith("#") ? item.href.slice(1) : "")}
                    className={
                      "px-4 py-2 rounded-lg transition text-left " +
                      (isActive ? "bg-emerald-100 text-emerald-700" : "hover:bg-slate-50 text-slate-700")
                    }
                  >
                    {item.label}
                  </a>
                );
              })}

              <a href="tel:9311237267" className="px-4 py-2 rounded-lg bg-emerald-600 text-white text-center">
                Call 9311237267
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
