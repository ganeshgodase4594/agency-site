"use client";

import { Section } from "@/components/ui/section";

export function AboutSection() {
  return (
    <Section
      id="about"
      eyebrow="About us"
      title="A focused engineering studio with real-world delivery experience."
      description="We are a team of 8 passionate engineers with 2+ years of industrial experience building scalable mobile apps, web applications, backend systems, IoT solutions, and cloud deployments."
    >
      <div className="grid gap-8 md:grid-cols-2">
        <div className="space-y-4 text-sm text-muted-foreground">
          <p>
            We have shipped products across education, SaaS, services, and IoT —
            from mobile-first experiences to internal tooling, admin dashboards,
            and connected devices.
          </p>
          <p>
            Our stack includes Flutter, React, Next.js, Node.js, Python, Spring
            Boot, REST APIs, IoT/firmware, and cloud platforms like AWS and
            Firebase. We take ownership from requirements through design,
            development, testing, deployment, and post-launch support.
          </p>
        </div>
        <div className="space-y-4 rounded-2xl border border-border/70 bg-background/70 p-5 text-sm text-muted-foreground shadow-sm backdrop-blur">
          <h3 className="text-sm font-semibold text-foreground">
            Who we work best with
          </h3>
          <ul className="mt-2 space-y-2 text-xs sm:text-sm">
            <li>• Startups validating new products or v2 rebuilds.</li>
            <li>• Schools and EdTech platforms modernising their digital stack.</li>
            <li>• SMEs upgrading from spreadsheets to custom systems.</li>
            <li>• SaaS founders needing dashboards or admin panels.</li>
            <li>• Teams who want a thoughtful technical partner, not just code.</li>
          </ul>
        </div>
      </div>
    </Section>
  );
}

