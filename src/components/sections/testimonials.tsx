"use client";

import { Section } from "@/components/ui/section";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

const TESTIMONIALS = [
  {
    name: "SaaS Founder, B2B Analytics",
    quote:
      "8Core Labs quickly understood our complex product and turned a messy internal prototype into a polished, investor-ready SaaS dashboard.",
    role: "Bootstrapped SaaS, EU",
  },
  {
    name: "Director, EdTech Company",
    quote:
      "They shipped our mobile learning app on time for the new academic year and handled store deployments and backend scaling without drama.",
    role: "K–12 EdTech, India",
  },
  {
    name: "COO, Services SME",
    quote:
      "Our ops team finally has a modern admin portal. Manual spreadsheets are gone, and we now have clear visibility across branches.",
    role: "Multi-branch services, APAC",
  },
];

export function TestimonialsSection() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(
      () => setIndex((prev) => (prev + 1) % TESTIMONIALS.length),
      7000,
    );
    return () => clearInterval(id);
  }, []);

  const testimonial = TESTIMONIALS[index];

  return (
    <Section
      id="testimonials"
      eyebrow="Client feedback"
      title="Trusted by teams building serious products."
      description="We often work as an extended engineering partner, where quality, speed, and clear communication actually matter."
    >
      <div className="mx-auto max-w-3xl">
        <div className="glass-panel relative overflow-hidden px-6 py-8 sm:px-10 sm:py-10">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.16),transparent_55%),radial-gradient(circle_at_bottom,_rgba(52,211,153,0.16),transparent_55%)]" />

          <AnimatePresence mode="wait">
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="relative"
            >
              <p className="text-balance text-sm leading-relaxed text-slate-100 sm:text-base">
                “{testimonial.quote}”
              </p>
              <div className="mt-6 flex items-center justify-between gap-4 text-xs text-slate-300 sm:text-sm">
                <div>
                  <p className="font-semibold text-slate-50">
                    {testimonial.name}
                  </p>
                  <p className="text-slate-300">{testimonial.role}</p>
                </div>
                <div className="flex gap-1.5">
                  {TESTIMONIALS.map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setIndex(i)}
                      className={`h-1.5 rounded-full transition-all ${
                        i === index
                          ? "w-6 bg-sky-400"
                          : "w-2 bg-slate-600/70 hover:bg-slate-400/80"
                      }`}
                      aria-label={`Go to testimonial ${i + 1}`}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </Section>
  );
}

