"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";

const stages = [
  { num: "01", icon: "🌳", title: "Orchard Sourcing", desc: "Farm-Direct Supply across India at peak ripeness." },
  { num: "02", icon: "🔬", title: "Quality Assurance", desc: "Rigorous testing for size, sweetness, and compliance." },
  { num: "03", icon: "🚛", title: "Cold-Chain Transit", desc: "Temperature-controlled fleet to India & Dubai." },
  { num: "04", icon: "🏪", title: "Market Delivery", desc: "48hr turnaround for retail, malls, and hotels." },
];

export default function Process() {
  const hRef = useRef(null);
  const hInView = useInView(hRef, { once: true, margin: "-80px" });

  return (
    <section id="process" className="py-16 lg:py-24 relative overflow-hidden" style={{ background: "#0d1a0d" }}>
      {/* Ambient glows */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(63,174,73,0.1) 0%, transparent 70%)", filter: "blur(80px)" }} />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(212,175,55,0.06) 0%, transparent 70%)", filter: "blur(60px)" }} />

      <div className="max-w-6xl mx-auto px-6 lg:px-16 relative z-10">
        <div ref={hRef} className="mb-20">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={hInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="inline-flex items-center gap-3 px-5 py-2 rounded-full mb-8"
            style={{ background: "rgba(63,174,73,0.08)", border: "1px solid rgba(63,174,73,0.2)" }}
          >
            <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: "#3fae49" }} />
            <span className="text-[11px] font-bold tracking-widest uppercase" style={{ color: "#3fae49", fontFamily: "Nunito Sans, sans-serif" }}>
              From Orchard to Your Table
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            animate={hInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
            className="text-3xl lg:text-5xl font-light text-white tracking-tight mb-5"
            style={{ fontFamily: "Poppins, sans-serif" }}
          >
            Precision in every delivery.
          </motion.h2>
        </div>

        {/* Grid layout instead of timeline */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
          {stages.map((stage, i) => {
            const ref = useRef(null);
            const inView = useInView(ref, { once: true, margin: "-40px" });
            return (
              <motion.div ref={ref} key={stage.num}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="rounded-2xl p-6 transition-all duration-300 hover:-translate-y-2"
                style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)", backdropFilter: "blur(10px)" }}>
                
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center text-xl"
                    style={{ background: "rgba(255,255,255,0.04)" }}>
                    {stage.icon}
                  </div>
                  <span className="text-xs font-bold uppercase tracking-widest text-sun-gold">{stage.num}</span>
                </div>
                
                <h3 className="text-lg font-bold text-white mb-2" style={{ fontFamily: "Poppins, sans-serif" }}>{stage.title}</h3>
                <p className="text-sm text-white/50" style={{ fontFamily: "Inter, sans-serif" }}>{stage.desc}</p>
                
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
