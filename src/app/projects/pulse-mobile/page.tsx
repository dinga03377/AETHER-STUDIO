import Image from "next/image";
import Link from "next/link";

export default function PulseMobilePage() {
  return (
    <main className="bg-black text-white overflow-hidden">

      {/* HERO */}
      <section className="relative min-h-screen flex items-center px-6 border-b border-white/10">

        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-175 h-175 bg-pink-500/10 blur-[140px] rounded-full" />

        <div className="max-w-6xl mx-auto relative z-10 w-full">

          {/* Back Button */}
          <Link
            href="/#projects"
            className="inline-flex items-center gap-3 text-gray-400 hover:text-white transition mb-16"
          >
            ← Back to Projects
          </Link>

          <p className="uppercase tracking-[0.3em] text-sm text-gray-500">
            Mobile Product • 2026
          </p>

          <h1 className="text-6xl md:text-8xl font-bold mt-8 leading-none">
            Pulse Mobile
          </h1>

          <p className="text-xl text-gray-400 max-w-2xl mt-10 leading-relaxed">
            A futuristic mobile product experience focused on interaction,
            clarity, and modern product design systems.
          </p>
        </div>
      </section>

      {/* SHOWCASE */}
      <section className="px-6 py-24">
        <div className="max-w-7xl mx-auto">
          <div className="overflow-hidden rounded-4xl border border-white/10">
            <Image
              src="/assets/pulse-mobile/pulse2.jpg"
              alt="Pulse Mobile"
              width={1600}
              height={900}
              className="w-full h-auto object-cover"
            />
          </div>
        </div>
      </section>

      {/* OVERVIEW */}
      <section className="px-6 py-32 border-t border-white/10">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-20">

          <div>
            <p className="uppercase tracking-[0.3em] text-sm text-gray-500">
              Project Overview
            </p>

            <h2 className="text-4xl md:text-6xl font-bold mt-8 leading-tight">
              Creating a modern mobile-first digital product.
            </h2>
          </div>

          <div className="space-y-8 text-gray-400 text-lg leading-relaxed">
            <p>
              Pulse Mobile explores futuristic mobile UI systems
              with clean layouts and fluid interaction patterns.
            </p>

            <p>
              The project focused on delivering a premium mobile experience
              with immersive transitions, minimal UI, and modern interaction systems.
            </p>

            <p>
              Every screen was designed to feel lightweight,
              intuitive, and visually engaging.
            </p>
          </div>
        </div>
      </section>

      {/* CHALLENGE */}
      <section className="px-6 py-32 border-t border-white/10">
        <div className="max-w-5xl mx-auto">

          <p className="uppercase tracking-[0.3em] text-sm text-gray-500">
            Challenge
          </p>

          <h2 className="text-4xl md:text-6xl font-bold mt-8 leading-tight max-w-4xl">
            Designing a mobile experience that feels futuristic yet usable.
          </h2>

          <div className="mt-12 space-y-8 text-gray-400 text-lg leading-relaxed max-w-3xl">
            <p>
              Many mobile products become visually overwhelming
              when trying to appear modern.
            </p>

            <p>
              The challenge was balancing minimal UI systems,
              immersive motion, and smooth usability across devices.
            </p>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="px-6 py-32 border-t border-white/10">
        <div className="max-w-6xl mx-auto">

          <p className="uppercase tracking-[0.3em] text-sm text-gray-500">
            Design Process
          </p>

          <div className="grid md:grid-cols-3 gap-10 mt-16">

            <div className="p-8 rounded-[28px] border border-white/10 bg-white/5">
              <h3 className="text-2xl font-bold">
                Mobile Research
              </h3>

              <p className="text-gray-400 mt-6 leading-relaxed">
                Studied modern mobile products and interaction systems
                to identify premium UX patterns.
              </p>
            </div>

            <div className="p-8 rounded-[28px] border border-white/10 bg-white/5">
              <h3 className="text-2xl font-bold">
                UI Exploration
              </h3>

              <p className="text-gray-400 mt-6 leading-relaxed">
                Focused on minimal layouts, spacing systems,
                typography hierarchy, and animation direction.
              </p>
            </div>

            <div className="p-8 rounded-[28px] border border-white/10 bg-white/5">
              <h3 className="text-2xl font-bold">
                Frontend Build
              </h3>

              <p className="text-gray-400 mt-6 leading-relaxed">
                Implemented responsive layouts and fluid interactions
                using modern frontend technologies.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section className="px-6 py-32 border-t border-white/10">

        <div className="max-w-7xl mx-auto">

          <p className="uppercase tracking-[0.3em] text-sm text-gray-500 mb-16">
            Gallery
          </p>

          <div className="grid md:grid-cols-2 gap-8">

            <div className="overflow-hidden rounded-[28px] border border-white/10">
              <Image
                src="/assets/pulse-mobile/pulse1.jpg"
                alt="Gallery 1"
                width={1200}
                height={800}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="overflow-hidden rounded-[28px] border border-white/10">
              <Image
                src="/assets/pulse-mobile/pulse.jpg"
                alt="Gallery 2"
                width={1200}
                height={800}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* TECH STACK */}
      <section className="px-6 py-32 border-t border-white/10">
        <div className="max-w-6xl mx-auto">

          <p className="uppercase tracking-[0.3em] text-sm text-gray-500">
            Tech Stack
          </p>

          <div className="flex flex-wrap gap-4 mt-12">

            {[
              "Next.js",
              "TypeScript",
              "Tailwind CSS",
              "Framer Motion",
              "GSAP",
              "Lenis",
            ].map((tech) => (
              <div
                key={tech}
                className="px-6 py-3 rounded-full border border-white/10 bg-white/5"
              >
                {tech}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RESULTS */}
      <section className="px-6 py-32 border-t border-white/10">
        <div className="max-w-5xl mx-auto">

          <p className="uppercase tracking-[0.3em] text-sm text-gray-500">
            Outcome & Results
          </p>

          <h2 className="text-4xl md:text-6xl font-bold mt-8 leading-tight max-w-4xl">
            A sleek mobile-first experience built around clarity and interaction.
          </h2>

          <div className="mt-12 space-y-8 text-gray-400 text-lg leading-relaxed max-w-3xl">
            <p>
              The final product successfully combined immersive motion,
              minimal interfaces, and responsive mobile layouts.
            </p>

            <p>
              The experience demonstrates how cinematic frontend design
              can elevate modern digital products.
            </p>
          </div>
        </div>
      </section>

      {/* NEXT PROJECT */}
      <section className="px-6 py-32 border-t border-white/10">
        <div className="max-w-6xl mx-auto text-center">

          <p className="uppercase tracking-[0.3em] text-sm text-gray-500">
            Back To Start
          </p>

          <Link
            href="/projects/nova-finance"
            className="inline-block text-5xl md:text-7xl font-bold mt-8 hover:text-gray-400 transition"
          >
            Nova Finance →
          </Link>
        </div>
      </section>

    </main>
  );
}