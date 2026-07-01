"use client";
import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [focusedField, setFocusedField] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 5000);
    }, 1600);
  };

  const contactInfo = [
    { icon: "📞", label: "WhatsApp / Direct", value: "+91 99 4700 5155" },
    { icon: "✉️", label: "Email Inquiry", value: "info@pjjfruits.com" },
    { icon: "📍", label: "Headquarters", value: "P.J.J Building, Near River View Road, Pala, Kottayam — 686575, Kerala, India" },
  ];


  const FloatingInput = ({ id, label, type = "text", placeholder, required, as: As = "input", rows, children }) => {
    const isFocused = focusedField === id;
    return (
      <div className="relative">
        <label
          htmlFor={id}
          className="block text-[10px] font-bold uppercase tracking-widest mb-2 transition-colors duration-300"
          style={{
            color: isFocused ? "#006e1e" : "#2F3E2E",
            fontFamily: "var(--font-nunito)",
          }}
        >
          {label}
        </label>
        {As === "select" ? (
          <select
            id={id}
            required={required}
            className="w-full px-5 py-4 rounded-2xl text-deep-forest text-sm outline-none transition-all duration-300"
            style={{
              background: "#fff",
              border: `1.5px solid ${isFocused ? "#006e1e" : "rgba(47,62,46,0.12)"}`,
              boxShadow: isFocused ? "0 0 0 4px rgba(0,110,30,0.08)" : "none",
              fontFamily: "var(--font-inter)",
            }}
            onFocus={() => setFocusedField(id)}
            onBlur={() => setFocusedField(null)}
          >
            {children}
          </select>
        ) : As === "textarea" ? (
          <textarea
            id={id}
            rows={rows || 4}
            required={required}
            placeholder={placeholder}
            className="w-full px-5 py-4 rounded-2xl text-deep-forest text-sm outline-none transition-all duration-300 resize-none"
            style={{
              background: "#fff",
              border: `1.5px solid ${isFocused ? "#006e1e" : "rgba(47,62,46,0.12)"}`,
              boxShadow: isFocused ? "0 0 0 4px rgba(0,110,30,0.08)" : "none",
              fontFamily: "var(--font-inter)",
            }}
            onFocus={() => setFocusedField(id)}
            onBlur={() => setFocusedField(null)}
          />
        ) : (
          <input
            id={id}
            type={type}
            required={required}
            placeholder={placeholder}
            className="w-full px-5 py-4 rounded-2xl text-deep-forest text-sm outline-none transition-all duration-300"
            style={{
              background: "#fff",
              border: `1.5px solid ${isFocused ? "#006e1e" : "rgba(47,62,46,0.12)"}`,
              boxShadow: isFocused ? "0 0 0 4px rgba(0,110,30,0.08)" : "none",
              fontFamily: "var(--font-inter)",
            }}
            onFocus={() => setFocusedField(id)}
            onBlur={() => setFocusedField(null)}
          />
        )}
      </div>
    );
  };

  return (
    <section id="contact" className="py-28 lg:py-36 px-6 lg:px-16" style={{ background: "#fbf9f3" }}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-[40px] overflow-hidden shadow-[0_50px_100px_-20px_rgba(47,62,46,0.15)] border border-black/5"
          style={{ background: "#fff" }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-5">
            {/* Left sidebar */}
            <div
              className="lg:col-span-2 p-10 lg:p-14 flex flex-col justify-between"
              style={{ background: "#2F3E2E" }}
            >
              <div>
                <span
                  className="text-sun-gold text-[10px] font-bold tracking-[0.3em] uppercase block mb-6"
                  style={{ fontFamily: "var(--font-nunito)" }}
                >
                  Connect
                </span>
                <h2
                  className="text-3xl lg:text-4xl font-bold text-white mb-6 leading-tight"
                  style={{ fontFamily: "var(--font-poppins)" }}
                >
                  Begin a Fruitful Partnership
                </h2>
                <p className="text-white/50 leading-relaxed mb-10 text-sm" style={{ fontFamily: "var(--font-inter)" }}>
                  Our logistics and quality specialists are ready to tailor a supply solution that
                  meets your exact specifications.
                </p>

                <div className="space-y-8">
                  {contactInfo.map((c) => (
                    <div key={c.label} className="flex items-start gap-5">
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center text-xl shrink-0"
                        style={{ background: "rgba(255,255,255,0.07)" }}
                      >
                        {c.icon}
                      </div>
                      <div>
                        <p
                          className="text-[9px] uppercase tracking-widest font-bold text-white/35 mb-1"
                          style={{ fontFamily: "var(--font-nunito)" }}
                        >
                          {c.label}
                        </p>
                        <p className="text-white text-sm leading-relaxed" style={{ fontFamily: "var(--font-inter)" }}>
                          {c.value}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Social links */}
              <div className="mt-12 flex gap-3">
                {["FB", "IG", "LI"].map((s) => (
                  <a
                    key={s}
                    href="#"
                    className="w-11 h-11 rounded-full flex items-center justify-center text-xs font-bold text-white/60 hover:text-deep-forest hover:bg-sun-gold transition-all duration-300"
                    style={{ background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.1)" }}
                  >
                    {s}
                  </a>
                ))}
              </div>
            </div>

            {/* Right: Form */}
            <div className="lg:col-span-3 p-10 lg:p-16" style={{ background: "#fbf9f3" }}>
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
                  className="h-full flex flex-col items-center justify-center text-center py-16"
                >
                  <div className="text-5xl mb-6">✅</div>
                  <h3 className="text-2xl font-bold text-deep-forest mb-2" style={{ fontFamily: "var(--font-poppins)" }}>
                    Inquiry Received!
                  </h3>
                  <p className="text-deep-forest/50" style={{ fontFamily: "var(--font-inter)" }}>
                    Our team will reach out within 2 business hours.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <FloatingInput id="name" label="Your Full Name" placeholder="e.g. Robert Smith" required />
                    <FloatingInput id="email" label="Corporate Email" type="email" placeholder="name@company.com" required />
                  </div>

                  <FloatingInput id="category" label="Inquiry Category" as="select">
                    <option>Wholesale Fruit Order</option>
                    <option>Supermarket / Retail Supply</option>
                    <option>Hotel / Hospitality Supply</option>
                    <option>Global Export Partnership</option>
                  </FloatingInput>

                  <FloatingInput
                    id="message"
                    label="Message Details"
                    as="textarea"
                    rows={5}
                    placeholder="Describe your procurement needs..."
                  />

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-5 rounded-2xl text-white font-bold text-sm flex items-center justify-center gap-3 btn-shimmer transition-all duration-300 hover:shadow-xl disabled:opacity-70"
                    style={{
                      background: submitting ? "#3fae49" : "#006e1e",
                      boxShadow: "0 8px 30px -8px rgba(0,110,30,0.4)",
                      fontFamily: "var(--font-nunito)",
                    }}
                  >
                    {submitting ? (
                      <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <>
                        Send Inquiry
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
