"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";

export default function CTABanner() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="relative h-[500px] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="/gallery/gallery_6_1782924673278.jpg"
          alt="Fresh tropical fruits"
          className="w-full h-full object-cover"
          style={{ filter: "brightness(0.32)" }}
          loading="lazy"
        />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, rgba(10,20,10,0.25), rgba(10,20,10,0.55))" }} />
        <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse at 50% 50%, rgba(212,175,55,0.07) 0%, transparent 65%)" }} />
      </div>

      <div ref={ref} className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 48 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-8 leading-tight"
          style={{ fontFamily: "Poppins, sans-serif" }}
        >
          Farm-Fresh Fruits,<br />
          <span style={{ color: "#D4AF37" }}>Delivered to Your Store.</span>
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-3 px-12 py-5 rounded-2xl font-bold transition-all duration-300 hover:scale-105 hover:bg-white active:scale-95 btn-shimmer"
            style={{ background: "#D4AF37", color: "#2F3E2E", fontFamily: "Nunito Sans, sans-serif", boxShadow: "0 8px 32px rgba(212,175,55,0.25)" }}
          >
            Become a Partner
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
          <a
            href="#products"
            className="inline-flex items-center justify-center gap-3 px-12 py-5 rounded-2xl font-semibold text-white transition-all duration-300 hover:bg-white/15"
            style={{ background: "rgba(255,255,255,0.09)", border: "1px solid rgba(255,255,255,0.2)", backdropFilter: "blur(12px)", fontFamily: "Nunito Sans, sans-serif" }}
          >
            View Fruit Catalog
          </a>
        </motion.div>
      </div>
    </section>
  );
}
