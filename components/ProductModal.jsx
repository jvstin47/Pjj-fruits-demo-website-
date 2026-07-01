"use client";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useCart } from "../context/CartContext";

export default function ProductModal({ product, isOpen, onClose }) {
  const { addToCart } = useCart();

  if (!product) return null;

  const handleWhatsAppInquiry = () => {
    const message = `Hello PJJ Fruits, I would like to instantly inquire about wholesale availability for ${product.name}.`;
    const encodedMessage = encodeURIComponent(message);
    const phoneNumber = "1234567890"; // Placeholder number
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-md z-[80]"
          />

          {/* Modal Container */}
          <div className="fixed inset-0 flex items-center justify-center z-[90] p-4 pointer-events-none">
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="bg-[#111] border border-white/10 rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col md:flex-row pointer-events-auto shadow-2xl"
            >
              {/* Image Section */}
              <div className="w-full md:w-1/2 h-64 md:h-auto relative bg-black flex items-center justify-center p-8">
                <Image
                  src={product.img || product.image}
                  alt={product.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover opacity-60 mix-blend-screen"
                />
                <div className="relative w-full aspect-square z-10">
                  <Image
                    src={product.img || product.image}
                    alt={product.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-contain drop-shadow-2xl"
                  />
                </div>
              </div>

              {/* Content Section */}
              <div className="w-full md:w-1/2 p-8 lg:p-12 flex flex-col relative overflow-y-auto">
                <button
                  onClick={onClose}
                  className="absolute top-6 right-6 p-2 rounded-full bg-white/5 hover:bg-white/10 transition-colors text-white/50 hover:text-white"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>

                <div className="mt-4">
                  <span className="text-sun-gold text-xs font-bold tracking-[0.2em] uppercase" style={{ fontFamily: "var(--font-nunito)" }}>
                    {product.origin || "Global Export"}
                  </span>
                  <h2 className="text-3xl lg:text-4xl font-bold text-white mt-2 mb-4" style={{ fontFamily: "var(--font-poppins)" }}>
                    {product.name}
                  </h2>
                  
                  <p className="text-white/60 text-sm leading-relaxed mb-8" style={{ fontFamily: "var(--font-inter)" }}>
                    {product.desc || `Experience the finest, hand-selected ${product.name}, sourced for ultimate freshness and premium quality. Perfect for luxury retail, fine dining, and bulk distribution globally.`}
                  </p>

                  <div className="space-y-4 mt-auto">
                    <button
                      onClick={() => {
                        addToCart({ name: product.name, img: product.img || product.image });
                        onClose();
                      }}
                      className="w-full py-4 rounded-xl border border-white/20 text-white font-semibold hover:bg-white/5 transition-colors flex items-center justify-center gap-3"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                      </svg>
                      Add to Inquiry Cart
                    </button>
                    
                    <button
                      onClick={handleWhatsAppInquiry}
                      className="w-full py-4 rounded-xl text-deep-forest font-bold bg-sun-gold hover:opacity-90 transition-opacity flex items-center justify-center gap-3"
                    >
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                      </svg>
                      Inquire Instantly
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
