"use client";

import { Section } from "@/components/ui/section";
import { motion } from "framer-motion";

const TEAM = [
  {
    name: "Vishal Nanaware",
    role: "Full Stack Developer",
    description:
      "Leads end-to-end delivery from product requirements to deployment, with a focus on clean architecture and developer experience.",
    links: {
      linkedin: "#",
      github: "#",
    },
  },
  {
    name: "Dhiraj Gadekar",
    role: "Backend Developer",
    description:
      "Specializes in API design, database modelling, and resilient backend services for high-traffic products.",
    links: {
      linkedin: "#",
      github: "#",
    },
  },
  {
    name: "Ganesh Godase",
    role: "Software Developer",
    description:
      "Builds reliable web and mobile features with a strong eye for performance, DX, and long-term maintainability.",
    links: {
      linkedin: "#",
      github: "#",
    },
  },
  {
    name: "Manish Chavan",
    role: "Software Developer",
    description:
      "Focuses on front-end engineering, design systems, and turning complex requirements into intuitive interfaces.",
    links: {
      linkedin: "#",
      github: "#",
    },
  },
  {
    name: "Aaditya Kaldhone",
    role: "Software Developer",
    description:
      "Connects frontend, backend, and cloud infrastructure into cohesive, observable products.",
    links: {
      linkedin: "#",
      github: "#",
    },
  },
  {
    name: "Aniket Kshirsagar",
    role: "Software Developer",
    description:
      "Expert in React and Next.js; builds fast, scalable web applications and modern front-end experiences.",
    links: {
      linkedin: "#",
      github: "#",
    },
  },
  {
    name: "Prajwal Nikam",
    role: "Backend Developer",
    description:
      "Specializes in Spring Boot and Java; delivers robust enterprise backends and microservices.",
    links: {
      linkedin: "#",
      github: "#",
    },
  },
  {
    name: "Vicky Salunke",
    role: "IoT Developer",
    description:
      "Expert in IoT solutions: connected devices, sensors, firmware, and end-to-end IoT product development.",
    links: {
      linkedin: "#",
      github: "#",
    },
  },
];

export function TeamSection() {
  return (
    <Section
      id="team"
      eyebrow="The team"
      title="Engineers who understand both code and product."
      description="You work directly with the people building your product. Every member of 8Core Labs is hands-on and accountable."
    >
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {TEAM.map((member) => (
          <motion.article
            key={member.name}
            className="flex h-full flex-col rounded-2xl border border-border/70 bg-background/70 p-5 text-sm shadow-sm backdrop-blur"
            whileHover={{ y: -4 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
          >
            <div className="flex items-center justify-between gap-3">
              <div>
                <h3 className="text-sm font-semibold text-foreground">
                  {member.name}
                </h3>
                <p className="mt-1 text-xs font-medium text-sky-400">
                  {member.role}
                </p>
              </div>
              <div className="h-9 w-9 rounded-full bg-gradient-to-br from-sky-500/70 via-cyan-400/70 to-emerald-400/70 text-[11px] font-semibold text-slate-950 shadow-lg shadow-cyan-500/40 ring-2 ring-white/70">
                <div className="flex h-full items-center justify-center">
                  {member.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>
              </div>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-muted-foreground sm:text-sm">
              {member.description}
            </p>
            <div className="mt-4 flex gap-3 text-xs text-muted-foreground">
              <a
                href={member.links.linkedin}
                target="_blank"
                rel="noreferrer"
                className="hover:text-foreground"
              >
                LinkedIn
              </a>
              <a
                href={member.links.github}
                target="_blank"
                rel="noreferrer"
                className="hover:text-foreground"
              >
                GitHub
              </a>
            </div>
          </motion.article>
        ))}
      </div>
    </Section>
  );
}

