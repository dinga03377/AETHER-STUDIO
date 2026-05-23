import Image from "next/image";
import Link from "next/link";

export default function VisionStudioPage() {
  return (
    <main className="bg-black text-white overflow-hidden">

      {/* HERO */}
      <section className="relative min-h-screen flex items-center px-6 border-b border-white/10">

        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-175 h-175 bg-blue-500/10 blur-[140px] rounded-full" />

        <div className="max-w-6xl mx-auto relative z-10 w-full">

          <Link
            href="/#projects"
            className="inline-flex items-center gap-3 text-gray-400 hover:text-white transition mb-16"
          >
            ← Back to Projects
          </Link>

          <p className="uppercase tracking-[0.3em] text-sm text-gray-500">
            Creative Agency • 2026
          </p>

          <h1 className="text-6xl md:text-8xl font-bold mt-8 leading-none">
            Vision Studio
          </h1>

          <p className="text-xl text-gray-400 max-w-2xl mt-10 leading-relaxed">
            A cinematic agency experience crafted with immersive storytelling,
            modern interaction systems, and editorial-inspired layouts.
          </p>
        </div>
      </section>

      {/* SHOWCASE */}
      <section className="px-6 py-24">
        <div className="max-w-7xl mx-auto">
          <div className="overflow-hidden rounded-4xl border border-white/10">
            <Image
              src="/assets/vision-studio/studio1.jpg"
              alt="Vision Studio"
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
              Designing an immersive digital agency presence.
            </h2>
          </div>

          <div className="space-y-8 text-gray-400 text-lg leading-relaxed">
            <p>
              Vision Studio was designed to push interaction design
              and storytelling into a more cinematic digital experience.
            </p>

            <p>
              The project blends bold typography, smooth transitions,
              premium motion systems, and editorial-inspired layouts.
            </p>

            <p>
              Every section was crafted to feel immersive and emotionally engaging.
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
            Creating an agency experience that feels cinematic and modern.
          </h2>

          <div className="mt-12 space-y-8 text-gray-400 text-lg leading-relaxed max-w-3xl">
            <p>
              Most agency websites feel repetitive and predictable.
            </p>

            <p>
              The challenge was building a frontend experience that
              immediately captures attention through motion, rhythm,
              and storytelling.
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
                Storyboarding
              </h3>

              <p className="text-gray-400 mt-6 leading-relaxed">
                Planned section pacing and cinematic scroll rhythm
                before building the UI system.
              </p>
            </div>

            <div className="p-8 rounded-[28px] border border-white/10 bg-white/5">
              <h3 className="text-2xl font-bold">
                Motion Direction
              </h3>

              <p className="text-gray-400 mt-6 leading-relaxed">
                Focused heavily on immersive transitions,
                text reveals, and interaction feedback.
              </p>
            </div>

            <div className="p-8 rounded-[28px] border border-white/10 bg-white/5">
              <h3 className="text-2xl font-bold">
                Development
              </h3>

              <p className="text-gray-400 mt-6 leading-relaxed">
                Built with modern frontend technologies and advanced
                animation systems for smooth interaction.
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
                src="/assets/vision-studio/studio1.jpg"
                alt="Gallery 1"
                width={1200}
                height={800}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="overflow-hidden rounded-[28px] border border-white/10">
              <Image
                src="/assets/vision-studio/studio2.jpg"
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
            A visually immersive frontend experience with cinematic interaction.
          </h2>
        </div>
      </section>

      {/* NEXT PROJECT */}
      <section className="px-6 py-32 border-t border-white/10">
        <div className="max-w-6xl mx-auto text-center">

          <p className="uppercase tracking-[0.3em] text-sm text-gray-500">
            Next Project
          </p>

          <Link
            href="/projects/pulse-mobile"
            className="inline-block text-5xl md:text-7xl font-bold mt-8 hover:text-gray-400 transition"
          >
            Pulse Mobile →
          </Link>
        </div>
      </section>

    </main>
  );
}