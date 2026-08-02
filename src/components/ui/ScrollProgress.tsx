"use client";

import { motion, useScroll } from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      className="fixed left-0 top-0 z-[99999] h-[3px] origin-left bg-blue-500"
      style={{
        scaleX: scrollYProgress,
      }}
    />
  );
}