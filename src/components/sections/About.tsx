"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import AnimatedText from "@/components/ui/AnimatedText";

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { number: "120+", label: "Projects Completed" },
  { number: "50+", label: "Happy Clients" },
  { number: "5+", label: "Years Experience" },
];

export default function About() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".about-text", {
        y: 100,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power4.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
        },
      });

      gsap.from(".about-card", {
        scale: 0.9,
        opacity: 0,
        duration: 1.2,
        ease: "power4.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-40 px-6 border-t border-white/10 overflow-hidden"
    >
      {/* Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-150 h-150 bg-purple-500/10 blur-[140px] rounded-full" />

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-24 items-center relative z-10">

        {/* Left */}
        <div>
          <p className="about-text uppercase tracking-[0.3em] text-sm text-gray-500">
            About Us
          </p>

          <AnimatedText
            text="Designing Modern Experiences With Emotion & Strategy"
            className="text-5xl md:text-7xl font-bold mt-6 leading-tight"
           />

          <p className="about-text text-gray-400 mt-8 text-lg leading-relaxed">
            We combine design, motion, and technology to create immersive
            digital experiences that connect brands with modern audiences.
          </p>

          <p className="about-text text-gray-500 mt-6 leading-relaxed">
            Every interface we build is crafted with intention —
            balancing storytelling, interaction, and performance.
          </p>
        </div>

        {/* Right */}
        <div className="about-card relative">
          <div className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-4xl p-10">

            <div className="space-y-8">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="border-b border-white/10 pb-6 last:border-none"
                >
                  <h3 className="text-6xl font-bold">
                    {stat.number}
                  </h3>

                  <p className="text-gray-400 mt-2">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Floating Glow */}
          <div className="absolute -z-10 bottom-0 right-0 w-75 h-75 bg-white/10 blur-[120px]" />
        </div>
      </div>
    </section>
  );
}