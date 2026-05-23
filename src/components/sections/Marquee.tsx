"use client";

import { motion } from "framer-motion";

export default function Marquee() {
  return (
    <section className="py-10 border-y border-white/10 overflow-hidden bg-white text-black">
      <motion.div
        animate={{
          x: ["0%", "-50%"],
        }}
        transition={{
          repeat: Infinity,
          duration: 20,
          ease: "linear",
        }}
        className="flex whitespace-nowrap text-4xl md:text-6xl font-bold gap-20"
      >
        <span>Creative Development</span>
        <span>Modern Experiences</span>
        <span>Interactive Design</span>
        <span>Frontend Excellence</span>

        <span>Creative Development</span>
        <span>Modern Experiences</span>
        <span>Interactive Design</span>
        <span>Frontend Excellence</span>
      </motion.div>
    </section>
  );
}