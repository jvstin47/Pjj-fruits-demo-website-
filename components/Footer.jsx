"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const footerLinks = {
  Navigate: [
    { label: "Home", href: "/" },
    { label: "Products", href: "/#products" },
    { label: "Full Catalog", href: "/catalog" },
    { label: "About Us", href: "/#about" },
    { label: "Our Process", href: "/#process" },
  ],
  Discover: [
    { label: "Gallery", href: "/#gallery" },
    { label: "Contact", href: "/#contact" },
    { label: "Global Partnerships", href: "/#contact" },
    { label: "Wholesale Inquiry", href: "/#contact" },
  ],
};

export default function Footer() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <footer style={{ background: "#1a2a1a" }} className="overflow-hidden">
      {/* Large watermark */}
      <div className="border-b overflow-hidden" style={{ borderColor: "rgba(255,255,255,0.04)" }}>
        <div className="px-6 lg:px-16 py-14 max-w-7xl mx-auto">
          <motion.p
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="text-5xl lg:text-7xl font-bold leading-none tracking-tight select-none"
            style={{ color: "rgba(255,255,255,0.05)", fontFamily: "Poppins, sans-serif" }}
          >
            ALWAYS BEST,<br />ALWAYS FRESH.
          </motion.p>
        </div>
      </div>

      <div ref={ref} className="px-6 lg:px-16 max-w-7xl mx-auto py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
          {/* Brand */}
          <div className="md:col-span-4">
            <span className="text-3xl font-bold tracking-tight mb-6 flex items-center" style={{ fontFamily: 'Poppins, sans-serif' }}>
              <span style={{ color: '#E63946' }}>P</span>
              <span style={{ color: '#D4AF37' }}>J</span>
              <span style={{ color: '#3FAE49' }}>J</span>
              <span className="ml-2 text-white">FRUITS</span>
            </span>
            <p className="text-sm leading-relaxed mb-8" style={{ color: "rgba(255,255,255,0.38)", fontFamily: "Inter, sans-serif" }}>
              Your trusted fresh fruit wholesaler — supplying premium seasonal and exotic fruits
              to supermarkets, malls, hotels, and online stores across India and Dubai since 1988.
            </p>
            <div className="border-l-2 pl-4 italic text-xs" style={{ borderColor: "#D4AF37", color: "rgba(255,255,255,0.28)", fontFamily: "Inter, sans-serif" }}>
              &ldquo;Good thoughts bear good fruits.&rdquo;
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([section, links]) => (
            <div key={section} className="md:col-span-2">
              <h4 className="text-[10px] font-bold uppercase tracking-[0.25em] mb-8"
                style={{ color: "#D4AF37", fontFamily: "Nunito Sans, sans-serif" }}>{section}</h4>
              <ul className="space-y-4">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="text-sm flex items-center gap-2 group transition-colors duration-300"
                      style={{ color: "rgba(255,255,255,0.38)", fontFamily: "Inter, sans-serif" }}
                      onMouseEnter={e => e.currentTarget.style.color = "#fff"}
                      onMouseLeave={e => e.currentTarget.style.color = "rgba(255,255,255,0.38)"}
                    >
                      {link.label}
                      <span className="w-0 group-hover:w-4 h-px transition-all duration-300" style={{ background: "#D4AF37" }} />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact + Newsletter */}
          <div className="md:col-span-4">
            <h4 className="text-[10px] font-bold uppercase tracking-[0.25em] mb-8"
              style={{ color: "#D4AF37", fontFamily: "Nunito Sans, sans-serif" }}>Stay Connected</h4>

            <div className="space-y-4 mb-8">
              <a href="https://wa.me/+919947005155" target="_blank" rel="noreferrer"
                className="flex items-center gap-3 text-sm transition-colors"
                style={{ color: "rgba(255,255,255,0.45)", fontFamily: "Inter, sans-serif" }}>
                <span className="text-base">📞</span> +91 99 4700 5155
              </a>
              <p className="flex items-center gap-3 text-sm" style={{ color: "rgba(255,255,255,0.35)", fontFamily: "Inter, sans-serif" }}>
                <span className="text-base">📍</span> P.J.J Building, Pala, Kottayam — 686575
              </p>
            </div>

            <p className="text-[11px] mb-3 uppercase tracking-widest font-bold"
              style={{ color: "rgba(255,255,255,0.25)", fontFamily: "Nunito Sans, sans-serif" }}>Fruit Market Updates</p>
            <div className="flex gap-2">
              <input type="email" placeholder="Your email address"
                className="flex-1 px-4 py-3 rounded-xl text-sm text-white outline-none transition-all"
                style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", fontFamily: "Inter, sans-serif" }} />
              <button className="px-5 py-3 rounded-xl font-bold text-sm transition-all hover:bg-white"
                style={{ background: "#D4AF37", color: "#2F3E2E", fontFamily: "Nunito Sans, sans-serif" }}>→</button>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-6 text-xs"
          style={{ borderTop: "1px solid rgba(255,255,255,0.05)", color: "rgba(255,255,255,0.22)", fontFamily: "Nunito Sans, sans-serif" }}>
          <p>© {new Date().getFullYear()} PJJ FRUITS CO. ALL RIGHTS RESERVED. · PALA, KERALA, INDIA</p>
          <div className="flex gap-8 uppercase tracking-widest">
            {["Privacy", "Terms", "ISO 9001:2015"].map((t) => (
              <a key={t} href="#" className="transition-colors hover:text-sun-gold"
                onMouseEnter={e => e.currentTarget.style.color = "#D4AF37"}
                onMouseLeave={e => e.currentTarget.style.color = "rgba(255,255,255,0.22)"}>
                {t}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
