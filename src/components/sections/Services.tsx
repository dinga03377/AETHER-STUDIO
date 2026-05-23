"use client";

import { motion } from "framer-motion";
import {
  Code2,
  Palette,
  LayoutDashboard,
  Smartphone,
} from "lucide-react";
import TiltCard from "@/components/ui/TiltCard";

const services = [
  {
    title: "Web Development",
    description:
      "Modern, scalable, and high-performance websites built for brands that want to stand out.",
    icon: Code2,
  },
  {
    title: "UI/UX Design",
    description:
      "User-centered interfaces designed with clarity, interaction, and visual storytelling in mind.",
    icon: Palette,
  },
  {
    title: "Product Strategy",
    description:
      "Helping brands structure digital products with clear direction and seamless user flows.",
    icon: LayoutDashboard,
  },
  {
    title: "Mobile Experience",
    description:
      "Responsive and immersive experiences optimized across every device and screen size.",
    icon: Smartphone,
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="relative py-32 px-6 border-t border-white/10 overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-125 h-125 bg-white/5 blur-[120px] rounded-full" />

      <div className="max-w-6xl mx-auto relative z-10">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto"
        >
          <p className="uppercase tracking-[0.3em] text-sm text-gray-500">
            Services
          </p>

          <h2 className="text-4xl md:text-6xl font-bold mt-6 leading-tight">
            We Create Experiences That Move Brands Forward
          </h2>

          <p className="text-gray-400 mt-6 text-lg">
            From strategy and design to development and interaction,
            we craft digital experiences built for modern audiences.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 gap-8 mt-20">

          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <TiltCard key={index}>
                <motion.div
                  initial={{ opacity: 0, y: 60 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="group relative bg-white/5 border border-white/10 rounded-3xl p-8 overflow-hidden hover:border-white/20 transition cursor-pointer"
                >

                  {/* Hover Glow */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500">
                    <div className="absolute -top-20 -right-20 w-56 h-56 bg-purple-500/10 blur-[100px] rounded-full" />
                  </div>

                  {/* Icon */}
                  <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center">
                    <Icon className="text-white w-7 h-7" />
                  </div>

                  {/* Content */}
                  <h3 className="text-2xl font-semibold mt-8">
                    {service.title}
                  </h3>

                  <p className="text-gray-400 mt-4 leading-relaxed">
                    {service.description}
                  </p>

                  {/* Bottom Link */}
                  <div className="mt-8">
                    <div className="text-sm text-gray-300 group-hover:text-white transition">
                      Learn More →
                    </div>
                  </div>

                </motion.div>
              </TiltCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}