"use client";
import { useState, useEffect, useRef } from "react";
import { motion, useScroll, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useCart } from "../context/CartContext";

const navLinks = [
  { href: "#products", label: "Products" },
  { href: "/catalog", label: "Full Catalog" },
  { href: "#about", label: "About Us" },
  { href: "#process", label: "Our Process" },
  { href: "#gallery", label: "Gallery" },
  { href: "#contact", label: "Contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollY } = useScroll();
  const pathname = usePathname();
  const router = useRouter();
  const cartContext = useCart() || {};
  const { totalItems = 0, setIsCartOpen = () => {} } = cartContext;

  useEffect(() => {
    const unsub = scrollY.on("change", (v) => setScrolled(v > 60));
    return unsub;
  }, [scrollY]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(`#${e.target.id}`);
        });
      },
      { threshold: 0.35 }
    );
    document.querySelectorAll("section[id]").forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const handleNavigate = (e, href) => {
    e.preventDefault();
    if (href.startsWith("#")) {
      if (pathname === "/") {
        document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
      } else {
        router.push(`/${href}`);
      }
    } else {
      router.push(href);
    }
    setMobileOpen(false);
  };

  const handleWhatsAppQuote = () => {
    const message = "Hello PJJ Fruits, I would like to request a bulk wholesale quote.";
    const encodedMessage = encodeURIComponent(message);
    const phoneNumber = "1234567890"; // Placeholder
    window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, "_blank");
  };

  return (
    <>
      <motion.header
        className="fixed top-0 left-0 right-0 z-50"
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 2.0 }}
      >
        <div
          className="transition-all duration-500"
          style={{
            margin: scrolled ? "12px 20px 0" : "0",
            borderRadius: scrolled ? "999px" : "0",
            background: scrolled ? "rgba(251,249,243,0.92)" : "transparent",
            backdropFilter: scrolled ? "blur(24px) saturate(180%)" : "none",
            border: scrolled ? "1px solid rgba(255,255,255,0.5)" : "none",
            boxShadow: scrolled ? "0 8px 32px rgba(47,62,46,0.08)" : "none",
          }}
        >
          <nav className="flex items-center justify-between px-6 lg:px-10 py-3 max-w-7xl mx-auto">
            {/* Logo */}
            <a href="#" className="flex items-center group" aria-label="PJJ Fruits home">
              <span 
                className="text-2xl font-bold tracking-tight group-hover:scale-105 transition-transform duration-300 flex items-center"
                style={{ fontFamily: 'Poppins, sans-serif' }}
              >
                <span style={{ color: '#E63946' }}>P</span>
                <span style={{ color: '#D4AF37' }}>J</span>
                <span style={{ color: '#3FAE49' }}>J</span>
                <span className="ml-1.5" style={{ color: scrolled ? '#2F3E2E' : '#FFFFFF' }}>FRUITS</span>
              </span>
            </a>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href.startsWith("#") && pathname !== "/" ? `/${link.href}` : link.href}
                  onClick={(e) => handleNavigate(e, link.href)}
                  className="relative text-sm font-semibold transition-colors duration-300 py-1 group"
                  style={{
                    color: scrolled ? "rgba(47,62,46,0.7)" : "rgba(255,255,255,0.85)",
                    fontFamily: "Nunito Sans, sans-serif",
                  }}
                >
                  {link.label}
                  <span
                    className={`absolute -bottom-0.5 left-0 h-0.5 rounded-full transition-all duration-300 ${
                      active === link.href ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                    style={{ background: scrolled ? "#006e1e" : "#D4AF37" }}
                  />
                </a>
              ))}
              
              <button
                onClick={() => setIsCartOpen(true)}
                className="relative p-2 ml-4 group transition-colors duration-300"
                style={{ color: scrolled ? "rgba(47,62,46,0.8)" : "rgba(255,255,255,0.9)" }}
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
                {totalItems > 0 && (
                  <span className="absolute top-0 right-0 w-4 h-4 bg-sun-gold text-deep-forest rounded-full text-[10px] font-bold flex items-center justify-center">
                    {totalItems}
                  </span>
                )}
              </button>

              <button
                onClick={handleWhatsAppQuote}
                className="ml-4 px-6 py-2.5 rounded-full font-bold text-sm transition-all duration-300 hover:scale-105 hover:shadow-lg"
                style={{
                  background: "#2F3E2E",
                  color: "#fff",
                  fontFamily: "Nunito Sans, sans-serif",
                  boxShadow: "0 4px 20px rgba(47,62,46,0.25)",
                }}
              >
                Get a Quote
              </button>
            </div>

            {/* Mobile toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden w-10 h-10 rounded-full flex flex-col items-center justify-center gap-1.5 ml-auto"
              style={{ background: "rgba(47,62,46,0.12)" }}
              aria-label="Toggle navigation"
            >
              <span className={`w-5 h-0.5 bg-white rounded transition-all duration-300 ${mobileOpen ? "rotate-45 translate-y-2" : ""}`}
                style={{ background: scrolled ? "#2F3E2E" : "#fff" }} />
              <span className={`w-5 h-0.5 rounded transition-all duration-300 ${mobileOpen ? "opacity-0" : ""}`}
                style={{ background: scrolled ? "#2F3E2E" : "#fff" }} />
              <span className={`w-5 h-0.5 bg-white rounded transition-all duration-300 ${mobileOpen ? "-rotate-45 -translate-y-2" : ""}`}
                style={{ background: scrolled ? "#2F3E2E" : "#fff" }} />
            </button>
          </nav>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 z-40 flex flex-col justify-center items-center gap-8"
            style={{ background: "rgba(47,62,46,0.97)", backdropFilter: "blur(20px)" }}
            initial={{ opacity: 0, clipPath: "circle(0% at 95% 5%)" }}
            animate={{ opacity: 1, clipPath: "circle(150% at 95% 5%)" }}
            exit={{ opacity: 0, clipPath: "circle(0% at 95% 5%)" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="text-4xl font-bold tracking-tight mb-4 flex items-center" style={{ fontFamily: 'Poppins, sans-serif' }}>
              <span style={{ color: '#E63946' }}>P</span>
              <span style={{ color: '#D4AF37' }}>J</span>
              <span style={{ color: '#3FAE49' }}>J</span>
              <span className="ml-2 text-white">FRUITS</span>
            </span>
            {navLinks.map((link) => (
              <motion.a
                key={link.href}
                href={link.href.startsWith("#") && pathname !== "/" ? `/${link.href}` : link.href}
                onClick={(e) => handleNavigate(e, link.href)}
                className="text-4xl font-light text-pjj-green"
                style={{ fontFamily: "var(--font-poppins)" }}
                whileHover={{ x: 10, color: "#D4AF37" }}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                {link.label}
              </motion.a>
            ))}
            
            <motion.button
              onClick={() => {
                setMobileOpen(false);
                setIsCartOpen(true);
              }}
              className="text-2xl font-semibold text-left text-pjj-green mt-4 flex items-center gap-3"
              style={{ fontFamily: "var(--font-poppins)" }}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              View Cart ({totalItems})
            </motion.button>

            <motion.button
              onClick={handleWhatsAppQuote}
              className="mt-8 px-10 py-4 rounded-full font-bold text-lg text-deep-forest flex items-center justify-center gap-3"
              style={{ background: "#D4AF37", fontFamily: "Nunito Sans, sans-serif" }}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.48, ease: [0.22, 1, 0.36, 1] }}
            >
              Get a Quote
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
