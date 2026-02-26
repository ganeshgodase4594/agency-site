"use client";

import { Section } from "@/components/ui/section";
import { motion } from "framer-motion";

const SERVICES = [
  {
    title: "Mobile App Development",
    description:
      "Flutter-powered Android and iOS apps with clean architecture, offline-first patterns, and smooth UX — ready for Play Store and App Store deployment.",
    tags: ["Flutter", "Firebase", "App Store", "Play Store"],
  },
  {
    title: "Web App Development",
    description:
      "Responsive web applications and admin portals built with React and Next.js, designed for high performance and conversion.",
    tags: ["Next.js", "React", "Tailwind CSS"],
  },
  {
    title: "Backend & API Development",
    description:
      "Robust REST APIs and microservices with Node.js, Python, and Spring Boot, following clean architecture and best practices.",
    tags: ["Node.js", "Python", "Spring Boot", "REST APIs"],
  },
  {
    title: "UI/UX Design",
    description:
      "Product-thinking driven interfaces with clear information hierarchy, premium typography, and conversion-focused flows.",
    tags: ["Wireframes", "Design Systems", "Prototyping"],
  },
  {
    title: "Cloud & DevOps",
    description:
      "Cloud infrastructure on AWS and Firebase with automated CI/CD pipelines, monitoring, and secure deployments.",
    tags: ["AWS", "Firebase", "CI/CD", "Docker"],
  },
  {
    title: "Admin Panels & Dashboards",
    description:
      "Data-rich dashboards and internal tools with role-based access, audit logging, and granular permissions.",
    tags: ["Analytics", "RBAC", "Admin UX"],
  },
  {
    title: "IoT Development",
    description:
      "End-to-end IoT solutions: connected devices, sensor integration, edge firmware, dashboards, and scalable IoT platforms for smart products.",
    tags: ["IoT", "Sensors", "Embedded", "Firmware", "Dashboards"],
  },
];

export function ServicesSection() {
  return (
    <Section
      id="services"
      eyebrow="What we build"
      title="End-to-end product development for modern teams."
      description="From idea to launch, we handle mobile, web, backend, cloud, and IoT so you can stay focused on customers and growth."
    >
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((service) => (
          <motion.div
            key={service.title}
            className="group flex h-full flex-col rounded-2xl border border-border/70 bg-background/60 p-5 text-sm shadow-sm backdrop-blur hover:border-cyan-400/60 hover:shadow-cyan-500/20"
            whileHover={{ y: -4 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
          >
            <h3 className="text-sm font-semibold text-foreground">
              {service.title}
            </h3>
            <p className="mt-3 text-xs leading-relaxed text-muted-foreground sm:text-sm">
              {service.description}
            </p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {service.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-slate-900/60 px-2 py-1 text-[11px] text-slate-200 ring-1 ring-white/10 dark:bg-slate-900/60 dark:text-slate-100"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

