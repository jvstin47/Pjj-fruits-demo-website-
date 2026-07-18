"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const galleryImages = [
  {
    src: "/gallery/gallery_1_1782924602591.jpg",
    alt: "Premium tropical fruit orchard at sunrise",
    aspect: "aspect-[4/5]",
  },
  {
    src: "/gallery/gallery_2_1782924613962.jpg",
    alt: "Luxurious retail fruit display",
    aspect: "aspect-square",
  },
  {
    src: "/gallery/gallery_3_1782924625979.jpg",
    alt: "Farmer selecting perfect Alphonso mango",
    aspect: "aspect-square",
  },
  {
    src: "/gallery/gallery_4_1782924639214.jpg",
    alt: "Fresh red apples being washed",
    aspect: "aspect-[4/5]",
  },
  {
    src: "/gallery/gallery_5_1782924655762.jpg",
    alt: "State of the art cold-chain packing facility",
    aspect: "aspect-[4/5]",
  },
  {
    src: "/gallery/gallery_6_1782924673278.jpg",
    alt: "Array of premium sliced tropical fruits",
    aspect: "aspect-square",
  },
];

function GalleryImage({ item, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
      animate={inView ? { opacity: 1, clipPath: "inset(0 0 0% 0)" } : {}}
      transition={{
        duration: 1.0,
        ease: [0.22, 1, 0.36, 1],
        delay: (index % 3) * 0.12,
      }}
      className={`relative group overflow-hidden rounded-3xl ${item.aspect} cursor-pointer`}
    >
      <img
        src={item.src}
        alt={item.alt}
        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        loading="lazy"
      />
      {/* Tilt overlay effect */}
      <div className="absolute inset-0 bg-gradient-to-t from-deep-forest/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      {/* Grain overlay */}
      <div
        className="absolute inset-0 opacity-20 mix-blend-overlay pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundSize: "150px 150px",
        }}
      />
      {/* 3D tilt effect — handled with CSS hover */}
      <div
        className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background: "linear-gradient(135deg, rgba(255,255,255,0.06) 0%, transparent 50%, rgba(0,0,0,0.04) 100%)",
        }}
      />
    </motion.div>
  );
}

export default function Gallery() {
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-80px" });

  // Split into columns
  const col1 = [galleryImages[0], galleryImages[1]];
  const col2 = [galleryImages[2], galleryImages[3]];
  const col3 = [galleryImages[4], galleryImages[5]];

  return (
    <section id="gallery" className="py-28 lg:py-36 px-6 lg:px-16" style={{ background: "#fbf9f3" }}>
      <div className="max-w-7xl mx-auto">
        <div ref={headerRef} className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-abc-green text-[11px] font-bold tracking-[0.25em] uppercase block mb-4"
            style={{ fontFamily: "var(--font-nunito)" }}
          >
            Visual Journey
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
            className="text-4xl lg:text-5xl font-bold text-deep-forest"
            style={{ fontFamily: "var(--font-poppins)" }}
          >
            The Orchard Chronicles
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Column 1 */}
          <div className="space-y-6">
            {col1.map((img, i) => (
              <GalleryImage key={img.alt} item={img} index={i} />
            ))}
          </div>
          {/* Column 2 — offset down */}
          <div className="space-y-6 lg:mt-12">
            {col2.map((img, i) => (
              <GalleryImage key={img.alt} item={img} index={i + 2} />
            ))}
          </div>
          {/* Column 3 */}
          <div className="space-y-6 hidden lg:block">
            {col3.map((img, i) => (
              <GalleryImage key={img.alt} item={img} index={i + 4} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
