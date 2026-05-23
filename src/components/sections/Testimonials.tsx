"use client";

import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Sophia Carter",
    role: "Founder, Nova Studio",
    review:
      "The experience felt premium from start to finish. Every interaction was intentional, smooth, and visually stunning.",
  },
  {
    name: "Daniel Lee",
    role: "Product Lead, VisionFlow",
    review:
      "Their attention to detail and motion design completely transformed our digital presence into something unforgettable.",
  },
  {
    name: "Emily Johnson",
    role: "CEO, Pulse Agency",
    review:
      "A perfect balance of strategy, creativity, and development. The final product exceeded expectations.",
  },
];

export default function Testimonials() {
  return (
    <section
      className="relative py-32 px-6 border-t border-white/10 overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute top-20 right-0 w-125 h-125 bg-purple-500/10 blur-[140px] rounded-full" />

      <div className="max-w-6xl mx-auto relative z-10">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto"
        >
          <p className="uppercase tracking-[0.3em] text-sm text-gray-500">
            Testimonials
          </p>

          <h2 className="text-4xl md:text-6xl font-bold mt-6 leading-tight">
            What Clients Say About Working With Us
          </h2>

          <p className="text-gray-400 mt-6 text-lg">
            We partner with ambitious brands and founders to create
            digital experiences that leave lasting impressions.
          </p>
        </motion.div>

        {/* Testimonial Grid */}
        <div className="grid md:grid-cols-3 gap-8 mt-20">

          {testimonials.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: index * 0.1,
              }}
              viewport={{ once: true }}
              className="group relative bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl overflow-hidden hover:border-white/20 transition"
            >

              {/* Hover Glow */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500">
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-75 h-37.5 bg-white/10 blur-[100px]" />
              </div>

              {/* Quote */}
              <p className="text-gray-300 leading-relaxed relative z-10">
                “{item.review}”
              </p>

              {/* Client Info */}
              <div className="mt-8 relative z-10">
                <h3 className="text-lg font-semibold">
                  {item.name}
                </h3>

                <p className="text-gray-500 text-sm mt-1">
                  {item.role}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}