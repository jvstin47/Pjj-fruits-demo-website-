"use client";
import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import ProductModal from "./ProductModal";

// All 100% fruits — sourced from the real abcfruits.com catalog
const featured = [
  { name: "Himalayan Apples", origin: "Himachal Pradesh", desc: "Mountain-crisp, naturally sweetened red & golden varieties.", grade: "Grade A++", img: "/products/apple_premium_1782924311052.jpg" },
  { name: "Nagpur Oranges", origin: "Maharashtra, India", desc: "The GI-tagged king of Indian oranges — rich, juicy & aromatic.", grade: "Grade A+", img: "/products/orange_premium_1782924325404.jpg" },
  { name: "Alphonso Mangoes", origin: "Ratnagiri, India", desc: "The world's most coveted variety — saffron-hued perfection.", grade: "Grade A++", img: "/products/mango_premium_1782924337256.jpg" },
  { name: "Nashik Grapes", origin: "Maharashtra, India", desc: "Seedless Thompson & Sharad Seedless — lush, crisp bunches.", grade: "Grade A+", img: "/products/grapes_premium_1782924351889.jpg" },
];

const exotics = [
  {
    name: "Dragon Fruit",
    tag: "TROPICAL",
    tagGold: false,
    desc: "Vibrant pitahaya with high antioxidant profile — preferred by premium hotels & gourmet retailers.",
    img: "/products/dragonfruit_premium_1782924387382.jpg",
  },
  {
    name: "Kiwi",
    tag: "IMPORT",
    tagGold: true,
    desc: "Sourced from Italy & New Zealand's volcanic soils — unmatched in vibrancy and vitamin density.",
    img: "/products/kiwi_premium_1782924398941.jpg",
  },
  {
    name: "Ruby Pomegranate",
    tag: "SEASONAL",
    tagGold: false,
    desc: "High-brix jewels from Solapur, packed with atmosphere-controlled freshness for export.",
    img: "/products/pomegranate_premium_1782924410915.jpg",
  },
  {
    name: "Watermelon",
    tag: "SUMMER",
    tagGold: true,
    desc: "Sweetest summer refresh — sourced from India's top melon belts for consistent brix levels.",
    img: "/products/watermelon_premium_1782924427403.jpg",
  },
  {
    name: "Avocado",
    tag: "IMPORT",
    tagGold: true,
    desc: "Creamy Hass variety imported from select farms for premium hospitality and retail accounts.",
    img: "/products/avocado_premium_1782924459243.jpg",
  },
  {
    name: "Papaya",
    tag: "TROPICAL",
    tagGold: false,
    desc: "Sweet, buttery Red Lady and Solo varieties from certified Indian farms year-round.",
    img: "/products/papaya_premium_1782924471695.jpg",
  },
];

function FeaturedCard({ product, index, onClick }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div ref={ref}
      onClick={onClick}
      initial={{ opacity: 0, y: 60 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: index * 0.09 }}
      className="group cursor-pointer"
    >
      <div className="relative overflow-hidden rounded-3xl mb-5 h-[360px] shadow-sm group-hover:shadow-2xl transition-all duration-500 border"
        style={{ borderColor: "rgba(0,0,0,0.05)" }}>
        <img src={product.img} alt={product.name} className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-1000" />
        {/* Shimmer sweep */}
        <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-700"
          style={{ background: "linear-gradient(108deg, transparent 28%, rgba(255,255,255,0.1) 50%, transparent 72%)" }} />
        {/* Hover cta */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6"
          style={{ background: "linear-gradient(to top, rgba(47,62,46,0.88) 0%, rgba(47,62,46,0.1) 60%, transparent 100%)" }}>
          <span className="text-[9px] uppercase tracking-widest mb-3" style={{ color: "rgba(255,255,255,0.5)", fontFamily: "Nunito Sans, sans-serif" }}>
            Origin: {product.origin}
          </span>
          <button className="bg-white text-deep-forest py-3 rounded-xl font-bold text-sm flex items-center justify-center gap-2 hover:bg-sun-gold transition-colors"
            style={{ fontFamily: "Nunito Sans, sans-serif" }}>
            View Details
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </button>
        </div>
        {/* Grade badge */}
        <div className="absolute top-5 left-5">
          <span className="text-[9px] font-black px-3 py-1.5 rounded-full uppercase tracking-widest shadow-lg"
            style={{ background: "#D4AF37", color: "#2F3E2E", fontFamily: "Nunito Sans, sans-serif" }}>
            {product.grade}
          </span>
        </div>
      </div>
      <h3 className="text-xl font-bold mb-1" style={{ color: "#2F3E2E", fontFamily: "Poppins, sans-serif" }}>{product.name}</h3>
      <p className="text-sm" style={{ color: "rgba(47,62,46,0.55)", fontFamily: "Inter, sans-serif" }}>{product.desc}</p>
    </motion.div>
  );
}

export default function Products() {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const h1Ref = useRef(null);
  const h1InView = useInView(h1Ref, { once: true, margin: "-80px" });
  const h2Ref = useRef(null);
  const h2InView = useInView(h2Ref, { once: true, margin: "-80px" });

  return (
    <>
      {/* ── Featured Seasonal Fruits ── */}
      <section id="products" className="py-28 lg:py-36 px-6 lg:px-16" style={{ background: "#f5f3ee" }}>
        <div className="max-w-7xl mx-auto">
          <div ref={h1Ref} className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={h1InView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="text-[11px] font-bold tracking-[0.25em] uppercase block mb-4"
                style={{ color: "#006e1e", fontFamily: "Nunito Sans, sans-serif" }}>Our Fruit Selection</span>
              <h2 className="text-4xl lg:text-5xl font-bold leading-tight max-w-xl"
                style={{ color: "#2F3E2E", fontFamily: "Poppins, sans-serif" }}>
                Premium Seasonal Fruits, Curated from Nature
              </h2>
            </motion.div>
            <motion.button
              initial={{ opacity: 0 }}
              animate={h1InView ? { opacity: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex items-center gap-3 font-bold text-sm group border-b-2 border-transparent pb-1 transition-all shrink-0"
              style={{ color: "#006e1e", borderColor: "transparent", fontFamily: "Nunito Sans, sans-serif" }}
              onMouseEnter={e => e.currentTarget.style.borderColor = "#006e1e"}
              onMouseLeave={e => e.currentTarget.style.borderColor = "transparent"}
            >
              Browse Full Catalog
              <svg className="w-5 h-5 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </motion.button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featured.map((p, i) => <FeaturedCard key={p.name} product={p} index={i} onClick={() => setSelectedProduct(p)} />)}
          </div>
        </div>
      </section>

      {/* ── Exotic & Rare Fruits ── */}
      <section className="py-28 lg:py-36 px-6 lg:px-16" style={{ background: "#2F3E2E" }}>
        <div className="max-w-7xl mx-auto">
          <div ref={h2Ref} className="text-center mb-16">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={h2InView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="text-[11px] font-bold tracking-[0.3em] uppercase block mb-4"
              style={{ color: "#D4AF37", fontFamily: "Nunito Sans, sans-serif" }}>
              Exotic & Tropical
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={h2InView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="text-4xl lg:text-5xl font-bold text-white mb-4"
              style={{ fontFamily: "Poppins, sans-serif" }}>
              Rare &amp; Specialty Fruits
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              animate={h2InView ? { opacity: 1 } : {}}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="max-w-lg mx-auto"
              style={{ color: "rgba(255,255,255,0.45)", fontFamily: "Inter, sans-serif" }}>
              Seasonally available from tropical climates across India and imported from global orchards.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {exotics.map((item, i) => {
              const ref = useRef(null);
              const inView = useInView(ref, { once: true, margin: "-60px" });
              return (
                <motion.div ref={ref} key={item.name}
                  initial={{ opacity: 0, y: 50 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: (i % 3) * 0.09 }}
                  className="rounded-[28px] p-6 border hover:border-sun-gold/40 transition-all duration-500 group relative overflow-hidden"
                  style={{ background: "rgba(255,255,255,0.05)", backdropFilter: "blur(20px)", border: "1px solid rgba(255,255,255,0.09)" }}
                >
                  {/* Gold glow */}
                  <div className="absolute inset-0 rounded-[28px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                    style={{ background: "radial-gradient(ellipse at 50% 0%, rgba(212,175,55,0.08) 0%, transparent 65%)" }} />
                  <div className="rounded-2xl overflow-hidden mb-6 h-48 relative">
                    <img src={item.img} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  </div>
                  <div className="flex justify-between items-center mb-3">
                    <h3 className="text-lg font-bold text-white" style={{ fontFamily: "Poppins, sans-serif" }}>{item.name}</h3>
                    <span className="text-[9px] font-black px-3 py-1.5 rounded-full border uppercase tracking-widest"
                      style={{
                        color: item.tagGold ? "#D4AF37" : "#3fae49",
                        borderColor: item.tagGold ? "rgba(212,175,55,0.3)" : "rgba(63,174,73,0.3)",
                        background: item.tagGold ? "rgba(212,175,55,0.1)" : "rgba(63,174,73,0.1)",
                        fontFamily: "Nunito Sans, sans-serif",
                      }}>
                      {item.tag}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed mb-7" style={{ color: "rgba(255,255,255,0.4)", fontFamily: "Inter, sans-serif" }}>{item.desc}</p>
                  <button 
                    onClick={() => setSelectedProduct(item)}
                    className="w-full py-3.5 rounded-2xl font-bold btn-shimmer hover:bg-sun-gold transition-colors duration-300 text-sm"
                    style={{ background: "#fff", color: "#2F3E2E", fontFamily: "Nunito Sans, sans-serif" }}>
                    Inquire Supply
                  </button>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
      
      <ProductModal 
        product={selectedProduct} 
        isOpen={!!selectedProduct} 
        onClose={() => setSelectedProduct(null)} 
      />
    </>
  );
}
