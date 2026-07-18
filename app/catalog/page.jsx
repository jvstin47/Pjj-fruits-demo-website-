"use client";
import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import ProductModal from "../../components/ProductModal";
import Image from "next/image";

const flipFruits = [
  {
    name: "Persimmon",
    img: "/products_authentic/persimmon.png",
    origin: "Shizuoka Highlands",
    season: "Late Autumn Peak",
    spec: "Brix 18+ Non-Astringent",
    icon: "eco",
  },
  {
    name: "Grapes",
    img: "/products/grapes_premium_1782924351889.jpg",
    origin: "Napa Valley Reserve",
    season: "Late Summer",
    spec: "Seedless Muscat Varietal",
    icon: "wine_bar",
  },
  {
    name: "Bananas",
    img: "/products_authentic/banana.png",
    origin: "Emerald Equator",
    season: "Perennial Luxury",
    spec: "Ethically Certified Organic",
    icon: "sunny",
  },
  {
    name: "Rambutan",
    img: "/products_authentic/rambuttan.png",
    origin: "Chanthaburi Groves",
    season: "Monsoon Yield",
    spec: "Hand-Peeled Perfection",
    icon: "star",
  },
  {
    name: "Blueberries",
    img: "/products_authentic/blueberry.png",
    origin: "Patagonian Wilds",
    season: "Mid-Winter Harvest",
    spec: "High-Antioxidant Select",
    icon: "brightness_high",
  },
  {
    name: "Plums",
    img: "/products_authentic/plums.png",
    origin: "Provence Orchards",
    season: "Summer Solstice",
    spec: "Velvet-Skinned Sweetness",
    icon: "water_drop",
  },
  {
    name: "Lychees",
    img: "/products_authentic/lychees.png",
    origin: "Imperial Yunnan",
    season: "Spring Blossom",
    spec: "Transparent Pulp Grade AA",
    icon: "cloud",
  },
  {
    name: "Mandarin",
    img: "/products_authentic/mandarin.png",
    origin: "Seville Sun-Drenched",
    season: "Winter Zest",
    spec: "Easy-Peel Seedless Royal",
    icon: "auto_awesome",
  },
  {
    name: "Mango",
    img: "/products/mango_premium_1782924337256.jpg",
    origin: "Ratnagiri Alphonso",
    season: "Peak Summer",
    spec: "Fiber-Free Golden Flesh",
    icon: "park",
  },
  {
    name: "Pomegranate",
    img: "/products/pomegranate_premium_1782924410915.jpg",
    origin: "Kandahar Orchards",
    season: "Autumn Jewels",
    spec: "Deep-Ruby Arils",
    icon: "diamond",
  },
  {
    name: "Papaya",
    img: "/products/papaya_premium_1782924471695.jpg",
    origin: "Belize Coastal Plain",
    season: "Year-Round Tropical",
    spec: "Rich Salmon-Flesh Grade",
    icon: "local_florist",
  },
  {
    name: "Guava",
    img: "/products_authentic/guava.png",
    origin: "Taiwanese Valley",
    season: "Mid-Winter",
    spec: "Crystal King Hybrid",
    icon: "spa",
  },
  {
    name: "Pineapple",
    img: "/products_authentic/pineapple.png",
    origin: "Costa Rica Highlands",
    season: "Yearly Harvest",
    spec: "MD2 Gold Standard",
    icon: "military_tech",
  },
  {
    name: "Avocado",
    img: "/products/avocado_premium_1782924459243.jpg",
    origin: "Michoacán Volcanic Soil",
    season: "Perennial Peak",
    spec: "Hass Grade A Export",
    icon: "shield",
  },
  {
    name: "Dragon Fruit",
    img: "/products/dragonfruit_premium_1782924387382.jpg",
    origin: "Vietnam Red Earth",
    season: "Tropical Summer",
    spec: "Red-Flesh Pitaya Royal",
    icon: "magic_button",
  },
  {
    name: "Mangosteen",
    img: "/products_authentic/mangosteen.png",
    origin: "Sumatran Rainforest",
    season: "Monsoon End",
    spec: "The Queen of Fruits",
    icon: "crown",
  },
  {
    name: "Watermelon",
    img: "/products/watermelon_premium_1782924427403.jpg",
    origin: "Kalahari Sands",
    season: "High Summer",
    spec: "Triple-Tested Hydration",
    icon: "water",
  },
  {
    name: "Passion Fruit",
    img: "/products_authentic/passion_fruit.png",
    origin: "Amazonian Basin",
    season: "Spring Rains",
    spec: "Aromatic Intensity Grade",
    icon: "favorite",
  }
];

export default function Catalog() {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-100px" });

  return (
    <main className="min-h-screen pt-32 pb-32 px-6 lg:px-16" style={{ background: "#111" }}>
      {/* Material Symbols Font */}
      <style dangerouslySetInnerHTML={{__html: `
        @import url('https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0,0');
      `}} />

      <div className="max-w-7xl mx-auto">
        <div ref={headerRef} className="text-center mb-20">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-sun-gold text-[12px] font-bold tracking-[0.2em] uppercase block mb-4"
            style={{ fontFamily: "var(--font-nunito)" }}
          >
            Curated Selection
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
            className="text-5xl lg:text-7xl font-bold text-white mb-6 tracking-tight"
            style={{ fontFamily: "var(--font-poppins)" }}
          >
            Exquisite Harvest
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            className="text-white/60 max-w-2xl mx-auto font-light leading-relaxed text-lg"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            The ABC Fruits curation process is an exercise in patient luxury. We partner with the world's most disciplined orchards to bring you a seasonal portfolio defined by meticulous brix testing, hand-selection, and carbon-neutral logistics.
          </motion.p>
        </div>

        {/* 3D Flip Card Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {flipFruits.map((fruit, index) => (
            <motion.div
              key={fruit.name}
              initial={{ opacity: 0, y: 40 }}
              animate={headerInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.8,
                ease: [0.22, 1, 0.36, 1],
                delay: (index % 4) * 0.1,
              }}
              className="flip-card perspective-1000 group h-[480px]"
            >
              <div className="flip-card-inner relative w-full h-full preserve-3d shadow-2xl rounded-2xl">
                
                {/* Front Face */}
                <div className="absolute inset-0 backface-hidden rounded-2xl overflow-hidden bg-black/40 border border-white/10">
                  <Image
                    src={fruit.img}
                    alt={fruit.name}
                    fill
                    priority={index < 8}
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-110 opacity-90"
                  />
                  <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/90 via-black/40 to-transparent">
                    <h3 className="text-3xl font-bold text-white tracking-tight" style={{ fontFamily: "var(--font-poppins)" }}>
                      {fruit.name}
                    </h3>
                  </div>
                </div>

                {/* Back Face */}
                <div 
                  className="absolute inset-0 backface-hidden rotate-y-180 rounded-2xl border border-sun-gold/20 p-8 flex flex-col justify-center items-center text-center"
                  style={{ background: "#1a1a1a" }}
                >
                  <span className="material-symbols-outlined text-sun-gold mb-6 text-5xl">
                    {fruit.icon}
                  </span>
                  
                  <h3 className="text-2xl font-bold text-white mb-8" style={{ fontFamily: "var(--font-poppins)" }}>
                    {fruit.name}
                  </h3>
                  
                  <div className="space-y-6 w-full flex-1">
                    <div>
                      <p className="text-[10px] font-bold text-white/40 uppercase tracking-[0.2em] mb-1" style={{ fontFamily: "var(--font-nunito)" }}>Origin</p>
                      <p className="text-sm text-white/90 font-medium" style={{ fontFamily: "var(--font-inter)" }}>{fruit.origin}</p>
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-white/40 uppercase tracking-[0.2em] mb-1" style={{ fontFamily: "var(--font-nunito)" }}>Season</p>
                      <p className="text-sm text-white/90 font-medium" style={{ fontFamily: "var(--font-inter)" }}>{fruit.season}</p>
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-white/40 uppercase tracking-[0.2em] mb-1" style={{ fontFamily: "var(--font-nunito)" }}>Luxury Spec</p>
                      <p className="text-sm text-white/90 font-medium" style={{ fontFamily: "var(--font-inter)" }}>{fruit.spec}</p>
                    </div>
                  </div>

                  {/* Open Product Modal Button */}
                  <button 
                    onClick={() => setSelectedProduct({ ...fruit, desc: `Luxury ${fruit.spec} from ${fruit.origin}. Perfect for ${fruit.season}.` })}
                    className="w-full mt-6 py-4 rounded-xl border border-sun-gold/40 text-sun-gold font-bold hover:bg-sun-gold/10 transition-colors text-sm uppercase tracking-wider"
                    style={{ fontFamily: "var(--font-nunito)" }}
                  >
                    Inquire Now
                  </button>
                </div>

              </div>
            </motion.div>
          ))}
        </div>
      </div>
      
      <ProductModal 
        product={selectedProduct} 
        isOpen={!!selectedProduct} 
        onClose={() => setSelectedProduct(null)} 
      />
    </main>
  );
}
