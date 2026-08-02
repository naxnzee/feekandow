"use client";

import { motion, AnimatePresence } from "framer-motion";

type LoadingScreenProps = {
  loading: boolean;
};

export default function LoadingScreen({
  loading,
}: LoadingScreenProps) {
  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          className="fixed inset-0 z-[99999] flex items-center justify-center bg-zinc-950"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
        >
          <motion.h1
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: 0.8,
              ease: "easeOut",
            }}
            className="text-4xl font-bold tracking-tight md:text-6xl"
          >
            Feekandow
            <span className="text-blue-500">.</span>
          </motion.h1>
        </motion.div>
      )}
    </AnimatePresence>
  );
}