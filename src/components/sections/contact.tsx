"use client";

import { Section } from "@/components/ui/section";
import { motion } from "framer-motion";
import { FormEvent, useState } from "react";

type Status = "idle" | "submitting" | "success" | "error";

export function ContactSection() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState<string>("");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          projectType: formData.get("projectType"),
          message: formData.get("message"),
        }),
        headers: {
          "Content-Type": "application/json",
        },
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(typeof data?.error === "string" ? data.error : "Request failed");
      }

      setStatus("success");
      form.reset();
    } catch (error) {
      console.error(error);
      setStatus("error");
      setErrorMessage(error instanceof Error ? error.message : "Something went wrong. Please try again.");
    }
  };

  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Tell us about your product."
      description="Share a bit about your idea, timeline, and what success looks like. We typically reply within 24 hours on weekdays."
    >
      <div className="grid gap-10 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
        <motion.form
          onSubmit={handleSubmit}
          className="space-y-4 rounded-2xl border border-border/70 bg-background/70 p-5 text-sm shadow-sm backdrop-blur"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="name"
                className="block text-xs font-medium text-muted-foreground"
              >
                Name
              </label>
              <input
                id="name"
                name="name"
                required
                className="mt-1 w-full rounded-xl border border-border bg-transparent px-3 py-2 text-sm text-foreground outline-none ring-0 transition focus:border-sky-400 focus:ring-2 focus:ring-sky-400/50"
                placeholder="Your name"
              />
            </div>
            <div>
              <label
                htmlFor="email"
                className="block text-xs font-medium text-muted-foreground"
              >
                Work email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                className="mt-1 w-full rounded-xl border border-border bg-transparent px-3 py-2 text-sm text-foreground outline-none ring-0 transition focus:border-sky-400 focus:ring-2 focus:ring-sky-400/50"
                placeholder="you@company.com"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="projectType"
              className="block text-xs font-medium text-muted-foreground"
            >
              Project type
            </label>
            <select
              id="projectType"
              name="projectType"
              required
              className="mt-1 w-full rounded-xl border border-border bg-background/80 px-3 py-2 text-sm text-foreground outline-none ring-0 transition focus:border-sky-400 focus:ring-2 focus:ring-sky-400/50"
              defaultValue=""
            >
              <option value="" disabled>
                Select an option
              </option>
              <option value="mobile-app">Mobile app</option>
              <option value="web-app">Web app / SaaS platform</option>
              <option value="admin-portal">Admin portal / internal tool</option>
              <option value="backend-api">Backend / API / integrations</option>
              <option value="cloud-devops">Cloud & DevOps</option>
              <option value="iot">IoT solutions / connected devices</option>
              <option value="other">Something else</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="message"
              className="block text-xs font-medium text-muted-foreground"
            >
              Project overview
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={4}
              className="mt-1 w-full resize-none rounded-xl border border-border bg-transparent px-3 py-2 text-sm text-foreground outline-none ring-0 transition focus:border-sky-400 focus:ring-2 focus:ring-sky-400/50"
              placeholder="Share a short description, timeline, and any links that are helpful."
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <motion.button
              type="submit"
              disabled={status === "submitting"}
              className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-sky-500 via-cyan-400 to-emerald-400 px-6 py-2.5 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/30 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-70"
              whileTap={{ scale: 0.98 }}
            >
              {status === "submitting" ? "Sending…" : "Submit project brief"}
            </motion.button>
            {status === "success" && (
              <motion.span
                className="text-xs font-medium text-emerald-400"
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
              >
                Thank you — we’ll reach out shortly.
              </motion.span>
            )}
            {status === "error" && (
              <motion.span
                className="text-xs font-medium text-red-400"
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
              >
                {errorMessage || "Something went wrong. Please try again."}
              </motion.span>
            )}
          </div>
        </motion.form>

        <motion.div
          className="space-y-4 text-sm text-muted-foreground"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5, ease: "easeOut", delay: 0.1 }}
        >
          <div className="rounded-2xl border border-border/70 bg-background/70 p-5 shadow-sm backdrop-blur">
            <h3 className="text-sm font-semibold text-foreground">
              Ideal partners
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
              We work best with founders and teams who value quality, are
              comfortable with async communication, and want a technical partner
              — not just one-off freelancers.
            </p>
          </div>
          <div className="rounded-2xl border border-border/70 bg-background/70 p-5 shadow-sm backdrop-blur">
            <h3 className="text-sm font-semibold text-foreground">
              Email & availability
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
              Prefer email? Reach us at{" "}
              <a
                href="mailto:hello@8corelabs.com"
                className="font-medium text-sky-400 hover:text-sky-300"
              >
                hello@8corelabs.com
              </a>{" "}
              with a short description of your product.
            </p>
          </div>
        </motion.div>
      </div>
    </Section>
  );
}

