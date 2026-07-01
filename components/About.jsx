"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";

const stats = [
  { value: "35+", label: "Years of Heritage" },
  { value: "2", label: "Countries — India & Dubai" },
  { value: "500+", label: "Partner Orchards" },
  { value: "ISO", label: "9001:2015 Certified" },
];

const features = [
  { icon: "🌿", title: "Sustainable Fruit Sourcing", desc: "Farm-direct supply across India with dedicated quality control at each sourcing point." },
  { icon: "❄️", title: "Cold-Chain Excellence", desc: "All deliveries are temperature controlled, maintaining cold chain from source to client." },
  { icon: "✅", title: "Quality Assurance", desc: "Internationally certified suppliers and rigorous inspection for every fruit variety." },
  { icon: "🌐", title: "Global Reach, Local Roots", desc: "From Pala, Kerala to markets in India and Dubai — delivering freshness beyond borders." },
];

const container = { hidden: {}, visible: { transition: { staggerChildren: 0.11 } } };
const item = { hidden: { opacity: 0, y: 36 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } } };

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const imgRef = useRef(null);
  const imgInView = useInView(imgRef, { once: true, margin: "-80px" });

  return (
    <section id="about" className="py-16 lg:py-24 px-6 lg:px-16 relative overflow-hidden" style={{ background: "#fbf9f3" }}>
      {/* Orb */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(63,174,73,0.05) 0%, transparent 70%)", filter: "blur(60px)" }} />

      <div className="max-w-7xl mx-auto block lg:clearfix">

        {/* Image (Floated Left) */}
        <div ref={imgRef} className="relative w-full lg:w-[45%] lg:float-left lg:mr-12 lg:mb-8 mb-12">
          <div className="absolute -inset-6 rounded-[40px] -rotate-3 transition-transform duration-700 hover:rotate-0"
            style={{ background: "rgba(0,110,30,0.04)" }} />
          <motion.div
            className="relative rounded-3xl overflow-hidden shadow-2xl"
            initial={{ clipPath: "inset(0 100% 0 0)" }}
            animate={imgInView ? { clipPath: "inset(0 0% 0 0)" } : {}}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <img
              src="/gallery/orchard_people.jpg"
              alt="PJJ Fruits quality fresh produce"
              className="w-full h-[400px] lg:h-[500px] object-cover hover:scale-105 transition-transform duration-1000"
            />
            <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(47,62,46,0.2), transparent)" }} />
          </motion.div>

          {/* Floating badge */}
          <motion.div
            className="absolute -bottom-8 -right-4 lg:-right-6 bg-white p-6 rounded-3xl shadow-2xl border hidden sm:flex items-center gap-5"
            style={{ borderColor: "#f0eee8", zIndex: 10 }}
            initial={{ opacity: 0, y: 30, scale: 0.88 }}
            animate={imgInView ? { opacity: 1, y: 0, scale: 1 } : {}}
            transition={{ duration: 0.7, ease: [0.34, 1.56, 0.64, 1], delay: 0.55 }}
          >
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl"
              style={{ background: "rgba(0,110,30,0.08)" }}>🏆</div>
            <div>
              <p className="text-[10px] font-bold tracking-widest uppercase mb-0.5" style={{ color: "#006e1e", fontFamily: "Nunito Sans, sans-serif" }}>
                Quality Certified
              </p>
              <p className="text-xl font-bold" style={{ color: "#2F3E2E", fontFamily: "Poppins, sans-serif" }}>
                Founded 1988
              </p>
            </div>
          </motion.div>
        </div>

        {/* Text */}
        <motion.div ref={ref} variants={container} initial="hidden" animate={inView ? "visible" : "hidden"}>
          <motion.span variants={item} className="text-[11px] font-bold tracking-[0.25em] uppercase block mb-5"
            style={{ color: "#006e1e", fontFamily: "Nunito Sans, sans-serif" }}>
            Our Heritage
          </motion.span>

          <motion.h2 variants={item} className="text-4xl lg:text-5xl font-bold leading-tight mb-6"
            style={{ color: "#2F3E2E", fontFamily: "Poppins, sans-serif" }}>
            Delivering Freshness with Good Thoughts
          </motion.h2>

          <motion.p variants={item} className="text-lg leading-relaxed mb-4"
            style={{ color: "rgba(47,62,46,0.65)", fontFamily: "Inter, sans-serif" }}>
            Founded by Mr. P.J. Johnson in 1988, PJJ Fruits is a renowned name in the Indian seasonal
            fruit market. Our passion for delivering the freshest fruits continues to drive us forward —
            from our roots in Pala, Kerala, to markets across India and Dubai.
          </motion.p>
          <motion.p variants={item} className="text-lg leading-relaxed mb-10"
            style={{ color: "rgba(47,62,46,0.55)", fontFamily: "Inter, sans-serif" }}>
            At PJJ Fruits, we believe that <em className="not-italic font-semibold" style={{ color: "#006e1e" }}>good thoughts bear good fruits.</em> Our
            commitment to quality has made us a trusted partner for supermarkets, malls, hotels, airlines, and distributors worldwide.
          </motion.p>

          {/* Stats */}
          <motion.div variants={item} className="grid grid-cols-2 sm:grid-cols-4 gap-5 mb-10 p-6 rounded-2xl clear-none lg:clear-none"
            style={{ background: "rgba(47,62,46,0.04)", border: "1px solid rgba(47,62,46,0.08)" }}>
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <p className="text-2xl font-bold mb-1" style={{ color: "#006e1e", fontFamily: "Poppins, sans-serif" }}>{s.value}</p>
                <p className="text-[9px] uppercase tracking-widest font-semibold" style={{ color: "rgba(47,62,46,0.45)", fontFamily: "Nunito Sans, sans-serif" }}>{s.label}</p>
              </div>
            ))}
          </motion.div>

          {/* Features */}
          <motion.div variants={container} className="grid grid-cols-1 sm:grid-cols-2 gap-5 clear-both mt-8 lg:mt-0">
            {features.map((f) => (
              <motion.div key={f.title} variants={item}
                className="flex items-start gap-4 p-4 rounded-2xl hover:bg-white hover:shadow-md transition-all duration-300 group cursor-default">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center text-lg shrink-0 transition-colors"
                  style={{ background: "rgba(0,110,30,0.07)" }}>{f.icon}</div>
                <div>
                  <h4 className="font-bold text-sm mb-1" style={{ color: "#2F3E2E", fontFamily: "Nunito Sans, sans-serif" }}>{f.title}</h4>
                  <p className="text-sm leading-relaxed" style={{ color: "rgba(47,62,46,0.55)", fontFamily: "Inter, sans-serif" }}>{f.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
