"use client";

import { Section } from "@/components/ui/section";
import { motion } from "framer-motion";

const STEPS = [
  {
    title: "Requirement Analysis",
    description:
      "We audit your current idea, constraints, and success metrics. Together we define scope, must-haves, and a realistic timeline.",
  },
  {
    title: "UI/UX Design",
    description:
      "We translate requirements into user journeys, wireframes, and polished screens that balance usability and aesthetics.",
  },
  {
    title: "Development",
    description:
      "We build iteratively with clean architecture, automated checks, and frequent previews so you can see progress in real time.",
  },
  {
    title: "Testing",
    description:
      "We run functional, integration, and device/browser testing to make sure flows work as expected before go-live.",
  },
  {
    title: "Deployment",
    description:
      "We ship to production environments, app stores, or your internal infrastructure with CI/CD and monitoring in place.",
  },
  {
    title: "Maintenance",
    description:
      "We stay on as your technical partner for improvements, new features, and long-term stability.",
  },
];

export function ProcessSection() {
  return (
    <Section
      id="process"
      eyebrow="How we work"
      title="A clear, six-step process from idea to launch."
      description="No chaos, no black boxes. Just a transparent, collaborative process tailored for startups and fast-moving teams."
    >
      <ol className="grid gap-6 md:grid-cols-3">
        {STEPS.map((step, index) => (
          <motion.li
            key={step.title}
            className="relative flex h-full flex-col rounded-2xl border border-border/70 bg-background/70 p-5 text-sm shadow-sm backdrop-blur"
            whileHover={{ y: -4 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
          >
            <div className="badge-pill absolute -top-3 left-4 flex h-7 w-7 items-center justify-center text-[11px] font-semibold text-slate-100">
              {index + 1}
            </div>
            <h3 className="mt-2 text-sm font-semibold text-foreground">
              {step.title}
            </h3>
            <p className="mt-3 text-xs leading-relaxed text-muted-foreground sm:text-sm">
              {step.description}
            </p>
          </motion.li>
        ))}
      </ol>
    </Section>
  );
}

