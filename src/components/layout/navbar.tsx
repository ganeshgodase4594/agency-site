"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ThemeToggle } from "./theme-toggle";
import clsx from "clsx";

const SECTIONS = [
  { id: "hero", label: "Home" },
  { id: "services", label: "Services" },
  { id: "why-us", label: "Why Us" },
  { id: "portfolio", label: "Work" },
  { id: "process", label: "Process" },
  { id: "team", label: "Team" },
  { id: "testimonials", label: "Testimonials" },
  { id: "contact", label: "Contact" },
];

export function Navbar() {
  const [activeId, setActiveId] = useState<string>("hero");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-50% 0px -50% 0px",
        threshold: 0,
      },
    );

    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const y = el.getBoundingClientRect().top + window.scrollY - 80;
    window.scrollTo({ top: y, behavior: "smooth" });
  };

  return (
    <header
      className={clsx(
        "fixed inset-x-0 top-0 z-40 transition-all",
        scrolled ? "backdrop-blur-xl" : "backdrop-blur-none",
      )}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <button
          type="button"
          className="flex items-center gap-2 text-sm font-semibold tracking-tight text-foreground"
          onClick={() => scrollTo("hero")}
        >
          <span
            aria-hidden
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-sky-500 via-cyan-400 to-emerald-500 text-sm font-bold text-white shadow-md shadow-cyan-500/30"
          >
            8
          </span>
          <span className="hidden font-medium text-foreground sm:inline">
            Core
          </span>
          <span className="hidden text-sm text-muted-foreground sm:inline">
            Labs
          </span>
        </button>

        <div className="hidden items-center gap-6 rounded-full border border-border/60 bg-background/80 px-4 py-2 text-xs font-medium text-muted-foreground shadow-sm backdrop-blur md:flex">
          {SECTIONS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollTo(item.id)}
              className={clsx(
                "rounded-full px-3 py-1 transition-colors",
                activeId === item.id
                  ? "bg-foreground text-background"
                  : "hover:text-foreground",
              )}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              scrollTo("contact");
            }}
            className="hidden rounded-full bg-foreground px-4 py-2 text-xs font-medium text-background shadow-sm transition hover:bg-foreground/90 sm:inline-flex"
          >
            Start Your Project
          </Link>
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}

