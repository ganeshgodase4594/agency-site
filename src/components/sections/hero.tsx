"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const gradientText =
  "bg-gradient-to-r from-sky-400 via-cyan-300 to-emerald-300 bg-clip-text text-transparent";

export function Hero() {
  return (
    <section
      id="hero"
      className="relative mx-auto flex min-h-[80vh] max-w-6xl flex-col items-center justify-center gap-10 px-4 pb-20 pt-24 sm:px-6 lg:px-8 lg:flex-row lg:pt-28"
    >
      <div className="noise" />

      <motion.div
        className="relative z-10 flex-1 space-y-8"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-background/60 px-3 py-1 text-[11px] font-medium text-muted-foreground shadow-sm backdrop-blur">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          <span>Available for new projects – Q2&nbsp;2026</span>
        </div>

        <h1 className="text-balance text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
          <span className="block">Building scalable digital products</span>
          <span className={`mt-2 block ${gradientText}`}>
            for modern businesses with AI.
          </span>
        </h1>

        <p className="max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          8Core Labs is a focused team of 8 engineers with 2+ years of
          industrial experience shipping production-grade mobile apps, web
          platforms, cloud-native backends, and IoT solutions for startups,
          SaaS founders, and ambitious SMEs.
        </p>

        <div className="flex flex-wrap items-center gap-4">
          <Link
            href="#contact"
            className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-sky-500 via-cyan-400 to-emerald-400 px-6 py-2.5 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/30 transition hover:brightness-110"
          >
            Start Your Project
          </Link>
          <Link
            href="#portfolio"
            className="inline-flex items-center justify-center rounded-full border border-border bg-background/60 px-5 py-2.5 text-sm font-medium text-foreground shadow-sm backdrop-blur transition hover:border-foreground/60"
          >
            View Our Work
          </Link>
        </div>

        <div className="flex flex-wrap gap-6 pt-4 text-xs text-muted-foreground sm:text-[13px]">
          <div>
            <div className="font-semibold text-foreground">Core stack</div>
            <p>Flutter, React, Node.js, Python, Spring Boot, AWS, Firebase</p>
          </div>
          <div>
            <div className="font-semibold text-foreground">Use cases</div>
            <p>Startups, EdTech, SaaS, admin portals, internal tools, IoT</p>
          </div>
        </div>
      </motion.div>

      <motion.div
        className="relative z-10 mt-4 flex flex-1 items-center justify-center lg:mt-0"
        initial={{ opacity: 0, scale: 0.9, x: 40 }}
        animate={{ opacity: 1, scale: 1, x: 0 }}
        transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
      >
        <div className="glass-panel relative w-full max-w-md px-6 py-6">
          <div className="absolute -top-10 -left-6 h-32 w-32 rounded-full bg-sky-500/10 blur-3xl" />
          <div className="absolute -bottom-10 -right-6 h-32 w-32 rounded-full bg-emerald-500/10 blur-3xl" />

          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-[11px] uppercase tracking-[0.26em] text-sky-400">
                8Core Labs
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                Freelance Engineering & Product Studio
              </p>
            </div>
            <div className="rounded-full bg-slate-900/70 px-3 py-1 text-[11px] text-slate-100 shadow-sm ring-1 ring-white/10">
              2+ years experience
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-4 text-xs text-muted-foreground">
            <div className="rounded-xl border border-white/8 bg-slate-900/40 px-3 py-3">
              <p className="text-[11px] font-semibold text-slate-100">
                Product types
              </p>
              <p className="mt-2">Mobile, web, SaaS, portals, IoT</p>
            </div>
            <div className="rounded-xl border border-white/8 bg-slate-900/40 px-3 py-3">
              <p className="text-[11px] font-semibold text-slate-100">Focus</p>
              <p className="mt-2">Scalable architecture & clean code</p>
            </div>
            <div className="rounded-xl border border-white/8 bg-slate-900/40 px-3 py-3">
              <p className="text-[11px] font-semibold text-slate-100">
                Cloud-native
              </p>
              <p className="mt-2">AWS, Firebase, CI/CD, observability</p>
            </div>
            <div className="rounded-xl border border-white/8 bg-slate-900/40 px-3 py-3">
              <p className="text-[11px] font-semibold text-slate-100">
                Industries
              </p>
              <p className="mt-2">Startups, EdTech, SaaS, IoT, internal tools</p>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

