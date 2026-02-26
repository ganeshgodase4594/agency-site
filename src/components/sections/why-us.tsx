"use client";

import { Section } from "@/components/ui/section";
import { motion } from "framer-motion";

const POINTS = [
  {
    title: "Fast, predictable delivery",
    description:
      "We run lean, focused sprints with clear milestones, weekly demos, and transparent communication across Slack and Notion.",
    metric: "2–6 weeks",
    metricLabel: "Typical MVP timeline",
  },
  {
    title: "Clean, scalable architecture",
    description:
      "We design APIs, data models, and modular frontends that are easy to extend, test, and hand over to internal teams.",
    metric: "Future-proof",
    metricLabel: "Built to evolve, not re-write",
  },
  {
    title: "AI-native thinking",
    description:
      "We leverage AI for development acceleration, intelligent features, and internal tooling without compromising quality.",
    metric: "Faster",
    metricLabel: "Accelerated delivery with AI",
  },
  {
    title: "Post-launch partnership",
    description:
      "We stay with you after launch for maintenance, small improvements, and roadmap support as your product grows.",
    metric: "Long-term",
    metricLabel: "Support & iteration",
  },
  {
    title: "Enterprise-ready quality",
    description:
      "We follow best practices around security, monitoring, logging, and error handling so your product is stable in production.",
    metric: "Production",
    metricLabel: "Ready from day one",
  },
  {
    title: "Clear ownership",
    description:
      "You work directly with the engineers building your product — no layers of project management or agency overhead.",
    metric: "1:1",
    metricLabel: "Direct engineer access",
  },
];

export function WhyUsSection() {
  return (
    <Section
      id="why-us"
      eyebrow="Why choose us"
      title="A small, senior-minded team built for shipping."
      description="We operate like an embedded product team — combining engineering rigour with startup speed so you can move confidently."
    >
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {POINTS.map((point) => (
          <motion.div
            key={point.title}
            className="flex h-full flex-col justify-between rounded-2xl border border-border/70 bg-background/70 p-5 text-sm shadow-sm backdrop-blur"
            whileHover={{ y: -3 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
          >
            <div>
              <h3 className="text-sm font-semibold text-foreground">
                {point.title}
              </h3>
              <p className="mt-3 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                {point.description}
              </p>
            </div>
            <div className="mt-4 inline-flex items-baseline gap-2 rounded-full bg-slate-900/80 px-3 py-1.5 text-[11px] text-slate-100 ring-1 ring-white/10 dark:bg-slate-900/80">
              <span className="text-xs font-semibold">{point.metric}</span>
              <span className="text-[10px] text-slate-300">
                {point.metricLabel}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

