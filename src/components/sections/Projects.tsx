"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import TiltCard from "@/components/ui/TiltCard";

const projects = [
  {
    title: "Nova Finance",
    slug: "nova-finance",
    category: "Fintech Experience",
    image: "/assets/nova-finance/nova1.jpg",
  },
  {
    title: "Vision Studio",
    slug: "vision-studio",
    category: "Creative Agency",
    image: "/assets/vision-studio/studio1.jpg",
  },
  {
    title: "Pulse Mobile",
    slug: "pulse-mobile",
    category: "Mobile Product",
    image: "/assets/pulse-mobile/pulse2.jpg",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative py-32 px-6 border-t border-white/10 overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-150 h-150 bg-purple-500/10 blur-[140px] rounded-full" />

      <div className="max-w-7xl mx-auto relative z-10">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="max-w-3xl"
        >
          <p className="uppercase tracking-[0.3em] text-sm text-gray-500">
            Featured Projects
          </p>

          <h2 className="text-4xl md:text-6xl font-bold mt-6 leading-tight">
            Selected Work Built With Strategy & Emotion
          </h2>

          <p className="text-gray-400 mt-6 text-lg">
            A collection of immersive digital products crafted with
            modern interaction design, clean development, and cinematic
            user experiences.
          </p>
        </motion.div>

        {/* Projects */}
        <div className="mt-20 space-y-10">

          {projects.map((project, index) => (
            <Link
              key={index}
              href={`/projects/${project.slug}`}
              className="block"
            >
              <TiltCard>
                <motion.div
                  initial={{ opacity: 0, y: 80 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
                  viewport={{ once: true }}
                  className="group relative overflow-hidden rounded-4xl border border-white/10 cursor-pointer"
                >

                  {/* Image */}
                  <div className="overflow-hidden">
                    <motion.img
                      src={project.image}
                      alt={project.title}
                      style={{
                        scale: 1.05,
                      }}
                      className="w-full h-125 object-cover group-hover:scale-110 transition duration-700"
                    />
                  </div>

                  {/* Overlay */}
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition duration-500" />

                  {/* Content */}
                  <div className="absolute bottom-0 left-0 p-8 md:p-12 z-10">

                    <p className="uppercase tracking-[0.2em] text-sm text-gray-300">
                      {project.category}
                    </p>

                    <h3 className="text-3xl md:text-5xl font-bold mt-4">
                      {project.title}
                    </h3>

                    <button className="mt-6 px-5 py-3 rounded-full bg-white text-black font-medium hover:bg-gray-200 transition">
                      View Case Study
                    </button>
                  </div>

                  {/* Hover Glow */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-700">
                    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-100 h-50 bg-white/10 blur-[100px]" />
                  </div>

                </motion.div>
              </TiltCard>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}