"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function Preloader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2200);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{
            duration: 1,
            ease: [0.76, 0, 0.24, 1],
          }}
          className="fixed inset-0 bg-black z-999 flex items-center justify-center overflow-hidden"
        >

          {/* Glow */}
          <div className="absolute w-125 h-125 bg-purple-500/10 blur-[140px] rounded-full" />

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="relative z-10 text-center"
          >

            <p className="uppercase tracking-[0.5em] text-sm text-gray-500">
              AETHER STUDIO
            </p>

            <h1 className="text-5xl md:text-7xl font-bold mt-6">
              Building Digital
              <br />
              Experiences
            </h1>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}