"use client";

import Section from "@/components/layout/Section";
import Button from "@/components/ui/Button";
import Image from "next/image";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <Section id="hero">
    <div className="hero-grid">
      <div className="flex min-h-[calc(100vh-80px)] items-center">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">

          {/* LEFT */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              ease: "easeOut",
            }}
          >
            {/* Eyebrow */}
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-blue-500">
              Crafting Modern Web Experiences
            </p>

            {/* Main Heading */}
            <motion.h1 
            initial={{ opacity: 0, y: 30 }}
animate={{ opacity: 1, y: 0 }}
transition={{
  delay: 0.2,
  duration: 0.8,
}}className="mt-5 text-5xl font-extrabold leading-none tracking-tight sm:text-6xl lg:text-8xl">
              MODERN
              <br />
              WEB
              <br />
              EXPERIENCES.
            </motion.h1>

            {/* Signature */}
            <p className="mt-6 text-base text-zinc-400 md:mt-8 md:text-lg">
              A personal portfolio by
            </p>

            <p className="mt-2 text-2xl font-bold text-white">
              Fiko Fernando
            </p>

            {/* Description */}
            <p className="mt-5 max-w-xl text-base leading-7 text-zinc-400 md:mt-7 md:text-lg md:leading-8">
              Frontend Developer yang berfokus membangun website modern,
              cepat, responsif, dan memberikan pengalaman pengguna yang
              menyenangkan.
            </p>

            {/* CTA */}
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Button href="#work">
                View Work
              </Button>

              <Button href="#contact" variant="secondary">
                Contact Me
              </Button>
            </div>

            {/* Status */}
            <div className="mt-12 flex items-center gap-2 text-sm text-zinc-500">
              <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse"></span>
              <span>Available for opportunities</span>
            </div>

            {/* Tech Stack */}
            <div className="mt-6 flex flex-wrap gap-3">
              {["Next.js", "React", "TypeScript", "Tailwind CSS"].map(
                (tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-zinc-700 bg-zinc-900 px-4 py-2 text-sm text-zinc-300 transition-all duration-300 hover:border-blue-500 hover:text-white"
                  >
                    {tech}
                  </span>
                )
              )}
            </div>
          </motion.div>

          {/* RIGHT */}
          <div className="relative flex justify-center lg:justify-end">

            {/* Glow */}
            <motion.div
              animate={{
                scale: [1, 1.08, 1],
                opacity: [0.15, 0.3, 0.15],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute h-80 w-80 rounded-full bg-blue-500 blur-3xl"
            />

            {/* Floating Photo */}
            <motion.div
              animate={{
                y: [0, -8, 0],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="relative h-[340px] w-[260px] overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-900 shadow-2xl transition-all duration-500 hover:-translate-y-2 hover:border-blue-500/60 hover:shadow-blue-500/20 md:h-[460px] md:w-[340px]"
            >
              <Image
                src="/profile.jpg"
                alt="Fiko Fernando"
                fill
                priority
                sizes="(max-width: 768px) 260px, 340px"
                className="object-cover transition-transform duration-500 hover:scale-105"
              />

              {/* Gradient */}
              <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent" />

              {/* Name */}
              <div className="absolute bottom-6 left-6">
                <h3 className="text-2xl font-bold text-white">
                  Fiko Fernando
                </h3>

                <p className="text-sm text-zinc-300">
                  Frontend Developer
                </p>
              </div>
            </motion.div>

          </div>

        </div>
      </div>
      </div>
    </Section>
  );
}