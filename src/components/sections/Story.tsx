"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Story() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(".story-track", {
        yPercent: -200,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=2000",
          scrub: true,
          pin: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative h-screen overflow-hidden border-t border-white/10"
    >
      <div className="story-track absolute inset-0">

        {/* Slide 1 */}
        <div className="h-screen flex items-center justify-center px-6">
          <div className="max-w-4xl text-center">
            <p className="uppercase tracking-[0.3em] text-gray-500 text-sm">
              Strategy
            </p>

            <h2 className="text-5xl md:text-7xl font-bold mt-6 leading-tight">
              Every great experience starts with clear vision.
            </h2>
          </div>
        </div>

        {/* Slide 2 */}
        <div className="h-screen flex items-center justify-center px-6">
          <div className="max-w-4xl text-center">
            <p className="uppercase tracking-[0.3em] text-gray-500 text-sm">
              Design
            </p>

            <h2 className="text-5xl md:text-7xl font-bold mt-6 leading-tight">
              We create interfaces people actually remember.
            </h2>
          </div>
        </div>

        {/* Slide 3 */}
        <div className="h-screen flex items-center justify-center px-6">
          <div className="max-w-4xl text-center">
            <p className="uppercase tracking-[0.3em] text-gray-500 text-sm">
              Experience
            </p>

            <h2 className="text-5xl md:text-7xl font-bold mt-6 leading-tight">
              Motion transforms products into emotional experiences.
            </h2>
          </div>
        </div>
      </div>
    </section>
  );
}