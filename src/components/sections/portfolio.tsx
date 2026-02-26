"use client";

import { Section } from "@/components/ui/section";
import { motion } from "framer-motion";

const PROJECTS = [
  {
    title: "NovaLearn – Mobile Learning Platform",
    type: "Mobile App",
    description:
      "Flutter-based learning app for schools and coaching institutes with offline content, quizzes, and parent dashboards.",
    result: "Shipped to 10K+ students with 4.7★ rating.",
    tech: ["Flutter", "Firebase", "Stripe", "REST APIs"],
  },
  {
    title: "OpsBoard – Admin & Operations Portal",
    type: "Admin Portal",
    description:
      "Internal web portal for managing orders, inventory, and support tickets across multiple branches.",
    result: "Reduced manual ops work by 40% with role-based access.",
    tech: ["Next.js", "React", "Node.js", "PostgreSQL"],
  },
  {
    title: "SaaSMetric – Subscription Analytics Dashboard",
    type: "SaaS Dashboard",
    description:
      "Real-time metrics dashboard for SaaS founders to track MRR, churn, activation, and cohort analytics.",
    result: "Helped founders centralize KPIs and investor reporting.",
    tech: ["React", "NestJS", "AWS", "TimescaleDB"],
  },
];

export function PortfolioSection() {
  return (
    <Section
      id="portfolio"
      eyebrow="Selected work"
      title="Sample projects that reflect how we build."
      description="Client names are anonymized, but the architecture, thinking, and level of polish are exactly what you can expect."
    >
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {PROJECTS.map((project, index) => (
          <motion.article
            key={project.title}
            className="group flex h-full flex-col rounded-2xl border border-border/70 bg-background/70 p-5 text-sm shadow-sm backdrop-blur"
            whileHover={{ y: -6, rotateX: 2 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
          >
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-slate-900/80 px-3 py-1 text-[11px] text-slate-100 ring-1 ring-white/10 dark:bg-slate-900/80">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              <span>{project.type}</span>
            </div>

            <h3 className="text-sm font-semibold text-foreground">
              {project.title}
            </h3>
            <p className="mt-3 text-xs leading-relaxed text-muted-foreground sm:text-sm">
              {project.description}
            </p>
            <p className="mt-3 text-xs font-medium text-foreground">
              Outcome:{" "}
              <span className="font-normal text-muted-foreground">
                {project.result}
              </span>
            </p>

            <div className="mt-4 flex flex-wrap gap-1.5 text-[11px] text-muted-foreground">
              {project.tech.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-border/70 bg-background/60 px-2 py-1"
                >
                  {tag}
                </span>
              ))}
            </div>

            <motion.div
              className="mt-4 h-[2px] w-0 bg-gradient-to-r from-sky-500 via-cyan-400 to-emerald-400 group-hover:w-full"
              transition={{ duration: 0.4, delay: 0.05 * index }}
            />
          </motion.article>
        ))}
      </div>
    </Section>
  );
}

