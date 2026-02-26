import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-border/70 bg-background/80">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-8 text-xs text-muted-foreground sm:px-6 sm:py-10 lg:px-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-semibold tracking-tight text-foreground">
            <span
              aria-hidden
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-sky-500 via-cyan-400 to-emerald-500 text-[11px] font-bold text-white shadow-md shadow-cyan-500/30"
            >
              8
            </span>
            <span className="text-[11px] text-foreground">Core Labs</span>
          </div>
          <p>Building scalable digital products for modern businesses with AI.</p>
          <p className="text-[11px]">
            © {new Date().getFullYear()} 8Core Labs. All rights reserved.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex gap-3">
            <Link href="#services" className="hover:text-foreground">
              Services
            </Link>
            <Link href="#portfolio" className="hover:text-foreground">
              Work
            </Link>
            <Link href="#team" className="hover:text-foreground">
              Team
            </Link>
            <Link href="#contact" className="hover:text-foreground">
              Contact
            </Link>
          </div>
          <div className="flex gap-3">
            <a
              href="mailto:hello@8corelabs.com"
              className="hover:text-foreground"
            >
              hello@8corelabs.com
            </a>
            <a href="#" className="hover:text-foreground">
              LinkedIn
            </a>
            <a href="#" className="hover:text-foreground">
              GitHub
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

