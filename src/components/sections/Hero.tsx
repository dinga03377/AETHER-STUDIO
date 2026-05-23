"use client";

import { motion } from "framer-motion";
import MagneticButton from "@/components/ui/MagneticButton";

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden">

      {/* Background glow */}
      <div className="absolute inset-0">
        <div className="absolute -top-50 left-1/2 -translate-x-1/2 w-150 h-150 bg-white/10 blur-[120px] rounded-full" />
        <div className="absolute -bottom-50 -right-25 w-125 h-125 bg-purple-500/10 blur-[120px] rounded-full" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center max-w-4xl px-6">

        {/* Small label */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-gray-400 uppercase tracking-widest text-sm"
        >
          AETHER  Digital Studio
        </motion.p>

        {/* Main headline */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-7xl font-bold mt-6 leading-tight"
        >
          We Build <span className="text-gray-400">Bold</span> Digital Experiences
        </motion.h1>

        {/* Sub text */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-gray-400 mt-6 text-lg md:text-xl"
        >
          A creative studio focused on crafting modern websites, brands, and
          interactive digital products that stand out.
        </motion.p>

        {/* Buttons */}
       <motion.div
           initial={{ opacity: 0, y: 30 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 1.2 }}
           className="flex flex-col md:flex-row gap-4 justify-center mt-10"
         >
           <MagneticButton>
             <a
               href="#projects"
               className="px-6 py-3 bg-white text-black rounded-full font-medium hover:bg-gray-200 transition inline-block"
             >
               View Our Work
             </a>
           </MagneticButton>
         
           <MagneticButton>
             <a
               href="#contact"
               className="px-6 py-3 border border-white/20 rounded-full text-white hover:bg-white/10 transition inline-block"
             >
               Let’s Talk
             </a>
           </MagneticButton>
         </motion.div>

        {/* Scroll indicator */}
        <div className="mt-16 text-gray-500 text-sm animate-pulse">
          Scroll to explore ↓
        </div>
      </div>
    </section>
  );
}