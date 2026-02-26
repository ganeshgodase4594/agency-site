"use client";

import { motion, useScroll } from "framer-motion";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      className="fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-gradient-to-r from-sky-500 via-cyan-400 to-emerald-400"
      style={{ scaleX: scrollYProgress }}
    />
  );
}

