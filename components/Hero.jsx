"use client";
import { useEffect, useRef, useState, Suspense } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import dynamic from "next/dynamic";

export default function Hero() {
  const [introComplete, setIntroComplete] = useState(false);
  const [showContent, setShowContent] = useState(false);
  const particleRef = useRef(null);

  useEffect(() => {
    const t1 = setTimeout(() => setShowContent(true), 1000);
    const t2 = setTimeout(() => setIntroComplete(true), 1800);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  // Canvas particle field (floating pollen / dust)
  useEffect(() => {
    const canvas = particleRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let raf;
    const resize = () => {
      canvas.width = canvas.offsetWidth * devicePixelRatio;
      canvas.height = canvas.offsetHeight * devicePixelRatio;
      ctx.scale(devicePixelRatio, devicePixelRatio);
    };
    resize();
    window.addEventListener("resize", resize);

    const particles = Array.from({ length: 55 }, () => ({
      x: Math.random() * 2000,
      y: Math.random() * 1000,
      size: Math.random() * 2.2 + 0.4,
      vx: (Math.random() - 0.5) * 0.25,
      vy: -(Math.random() * 0.55 + 0.15),
      opacity: Math.random() * 0.45 + 0.08,
      hue: Math.random() > 0.55 ? "212,175,55" : "63,174,73",
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.offsetWidth, canvas.offsetHeight);
      particles.forEach((p) => {
        p.x += p.vx; p.y += p.vy; p.opacity -= 0.0007;
        if (p.y < -10 || p.opacity <= 0) {
          p.x = Math.random() * canvas.offsetWidth;
          p.y = canvas.offsetHeight + 10;
          p.opacity = Math.random() * 0.45 + 0.08;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.hue},${p.opacity})`;
        ctx.fill();
      });
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, []);

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">

      {/* ── Layered background ── */}
      <div className="absolute inset-0 z-0">
        <motion.div className="absolute inset-0"
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 3, ease: [0.22, 1, 0.36, 1] }}
        >
          <img
            src="/hero_bg_premium.jpg"
            alt="Premium tropical fruits"
            className="w-full h-full object-cover"
            loading="eager"
          />
        </motion.div>
        <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.2) 50%, rgba(0,0,0,0.65) 100%)" }} />
        <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at 50% 35%, rgba(212,175,55,0.07) 0%, transparent 68%)" }} />
        {/* Sunrise rays */}
        <div className="absolute inset-0 pointer-events-none" style={{
          background: "conic-gradient(from 265deg at 50% -5%, rgba(212,175,55,0.05) 0deg, transparent 35deg, rgba(212,175,55,0.03) 70deg, transparent 110deg)"
        }} />
        <canvas ref={particleRef} className="absolute inset-0 w-full h-full pointer-events-none opacity-60" />
        {/* Bokeh blobs */}
        <div className="absolute top-1/3 left-1/5 w-72 h-72 rounded-full pointer-events-none" style={{ background: "rgba(63,174,73,0.07)", filter: "blur(70px)", animation: "drift 20s ease-in-out infinite" }} />
        <div className="absolute bottom-1/4 right-1/5 w-96 h-96 rounded-full pointer-events-none" style={{ background: "rgba(212,175,55,0.06)", filter: "blur(90px)", animation: "drift 26s ease-in-out infinite reverse" }} />
      </div>

      {/* ── Cinematic intro overlay ── */}
      <AnimatePresence>
        {!introComplete && (
          <motion.div
            className="absolute inset-0 z-30 flex flex-col items-center justify-center"
            style={{ background: "#080f08" }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.75 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, ease: [0.34, 1.56, 0.64, 1] }}
              className="flex flex-col items-center gap-5"
            >
              <span className="text-5xl font-bold tracking-tight flex items-center" style={{ fontFamily: 'Poppins, sans-serif' }}>
                <span style={{ color: '#E63946' }}>A</span>
                <span style={{ color: '#D4AF37' }}>B</span>
                <span style={{ color: '#3FAE49' }}>C</span>
                <span className="ml-2 text-white">FRUITS</span>
              </span>
              <motion.p
                className="text-white/35 text-[10px] uppercase tracking-[0.4em]"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                style={{ fontFamily: "Nunito Sans, sans-serif" }}
              >
                Always Best, Always Fresh
              </motion.p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Main content ── */}
      <div className="relative z-10 w-full max-w-4xl mx-auto px-6 lg:px-16 flex flex-col items-center text-center justify-center min-h-screen pt-24 pb-16">

        {/* Text content */}
        <div className="flex flex-col items-center justify-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={showContent ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mb-6"
          >
            <span className="inline-flex items-center gap-2.5 py-2 px-5 rounded-full text-[10px] uppercase tracking-[0.22em]"
              style={{
                background: "rgba(255,255,255,0.08)",
                backdropFilter: "blur(12px)",
                border: "1px solid rgba(255,255,255,0.18)",
                color: "rgba(255,255,255,0.8)",
                fontFamily: "Nunito Sans, sans-serif",
              }}>
              <span className="w-1.5 h-1.5 rounded-full bg-sun-gold animate-pulse" />
              Est. 1988 · Pala, Kerala · ISO 9001:2015
            </span>
          </motion.div>

          {/* Headline — word stagger */}
          <div className="mb-4 overflow-hidden flex flex-col items-center">
            {[["Always", "Best,"], ["Always", "Fresh."]].map((line, li) => (
              <div key={li} className="flex flex-wrap justify-center gap-x-4 overflow-hidden">
                {line.map((word, wi) => (
                  <motion.span
                    key={wi}
                    className="block font-bold text-white leading-none tracking-tight"
                    style={{ fontFamily: "Poppins, sans-serif", fontSize: "clamp(2.8rem, 8vw, 5.5rem)" }}
                    initial={{ y: 110, opacity: 0 }}
                    animate={showContent ? { y: 0, opacity: 1 } : {}}
                    transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.06 + li * 0.16 + wi * 0.08 }}
                  >
                    {word}
                  </motion.span>
                ))}
              </div>
            ))}
          </div>

          {/* Subheadline */}
          <motion.p
            className="text-base lg:text-lg leading-relaxed mb-10 max-w-md"
            style={{ color: "rgba(255,255,255,0.72)", fontFamily: "Inter, sans-serif" }}
            initial={{ opacity: 0, y: 28 }}
            animate={showContent ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.48 }}
          >
            Your trusted fresh fruit wholesaler — supplying premium seasonal fruits to malls,
            supermarkets, hotels, and online stores across India &amp; Dubai since 1988.
          </motion.p>

          {/* CTAs */}
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 28 }}
            animate={showContent ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.62 }}
          >
            <button
              onClick={() => document.querySelector("#products")?.scrollIntoView({ behavior: "smooth" })}
              className="inline-flex items-center justify-center gap-3 font-bold px-8 py-4 rounded-2xl btn-shimmer transition-all duration-300 shadow-2xl"
              style={{ background: "#D4AF37", color: "#2F3E2E", fontFamily: "Nunito Sans, sans-serif", boxShadow: "0 8px 32px rgba(212,175,55,0.25)" }}
            >
              Explore Our Fruits
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </button>
            <button
              onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
              className="inline-flex items-center justify-center gap-3 font-semibold px-8 py-4 rounded-2xl transition-all duration-300"
              style={{
                background: "rgba(255,255,255,0.1)",
                border: "1px solid rgba(255,255,255,0.22)",
                backdropFilter: "blur(12px)",
                color: "#fff",
                fontFamily: "Nunito Sans, sans-serif",
              }}
            >
              Corporate Inquiry
            </button>
          </motion.div>

          {/* Trust pillars */}
          <motion.div
            className="flex items-center justify-center gap-6 mt-10 flex-wrap"
            initial={{ opacity: 0 }}
            animate={showContent ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.85 }}
          >
            {["35+ Years", "India & Dubai", "ISO 9001:2015", "Reliance · LuLu"].map((b) => (
              <div key={b} className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full" style={{ background: "#D4AF37" }} />
                <span className="text-sm font-semibold" style={{ color: "rgba(255,255,255,0.55)", fontFamily: "Nunito Sans, sans-serif" }}>{b}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll cue */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={introComplete ? { opacity: 1 } : {}}
        transition={{ duration: 1, delay: 0.4 }}
      >
        <span className="text-[9px] uppercase tracking-[0.28em]" style={{ color: "rgba(255,255,255,0.35)", fontFamily: "Nunito Sans, sans-serif" }}>Scroll</span>
        <div className="w-px h-10 animate-pulse" style={{ background: "linear-gradient(to bottom, rgba(255,255,255,0.35), transparent)" }} />
      </motion.div>
    </section>
  );
}
