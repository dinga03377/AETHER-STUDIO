import Image from "next/image";
import Link from "next/link";

export default function NovaFinancePage() {
  return (
    <main className="bg-black text-white overflow-hidden">

      {/* HERO */}
      <section className="relative min-h-screen flex items-center px-6 border-b border-white/10">

        {/* Glow */}
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-175 h-175 bg-purple-500/10 blur-[140px] rounded-full" />

        <div className="max-w-6xl mx-auto relative z-10 w-full">

          {/* Back Button */}
          <Link
            href="/#projects"
            className="inline-flex items-center gap-3 text-gray-400 hover:text-white transition mb-16"
          >
            ← Back to Projects
          </Link>

          <p className="uppercase tracking-[0.3em] text-sm text-gray-500">
            Fintech Experience • 2026
          </p>

          <h1 className="text-6xl md:text-8xl font-bold mt-8 leading-none">
            Nova Finance
          </h1>

          <p className="text-xl text-gray-400 max-w-2xl mt-10 leading-relaxed">
            A cinematic fintech platform focused on trust,
            modern interaction, and immersive digital banking experiences.
          </p>
        </div>
      </section>

      {/* SHOWCASE IMAGE */}
      <section className="px-6 py-24">
        <div className="max-w-7xl mx-auto">
          <div className="overflow-hidden rounded-4xl border border-white/10">
            <Image
              src="/assets/nova-finance/nova1.jpg"
              alt="Nova Finance"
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
              Building a modern banking experience.
            </h2>
          </div>

          <div className="space-y-8 text-gray-400 text-lg leading-relaxed">
            <p>
              Nova Finance was designed to create a digital banking
              experience that feels both secure and emotionally engaging.
            </p>

            <p>
              The platform combines premium motion design,
              clean financial dashboards, and intuitive interactions
              to create a more immersive user experience.
            </p>

            <p>
              The goal was balancing trust, clarity, and emotional design
              without overwhelming the user interface.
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
            Designing a fintech product that feels secure without feeling cold.
          </h2>

          <div className="mt-12 space-y-8 text-gray-400 text-lg leading-relaxed max-w-3xl">
            <p>
              Most financial platforms prioritize functionality
              while sacrificing emotional connection and modern aesthetics.
            </p>

            <p>
              The challenge was creating an experience that felt premium,
              cinematic, and trustworthy while still maintaining usability
              and accessibility standards.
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
                Research
              </h3>

              <p className="text-gray-400 mt-6 leading-relaxed">
                Analyzed modern fintech products and identified opportunities
                for more immersive interactions and cleaner UX systems.
              </p>
            </div>

            <div className="p-8 rounded-[28px] border border-white/10 bg-white/5">
              <h3 className="text-2xl font-bold">
                UI Exploration
              </h3>

              <p className="text-gray-400 mt-6 leading-relaxed">
                Explored typography systems, dashboard layouts,
                glassmorphism effects, and motion direction.
              </p>
            </div>

            <div className="p-8 rounded-[28px] border border-white/10 bg-white/5">
              <h3 className="text-2xl font-bold">
                Development
              </h3>

              <p className="text-gray-400 mt-6 leading-relaxed">
                Built using modern frontend technologies with
                cinematic motion systems and responsive layouts.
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
                src="/assets/nova-finance/nova2.jpg"
                alt="Gallery 1"
                width={1200}
                height={800}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="overflow-hidden rounded-[28px] border border-white/10">
              <Image
                src="/assets/nova-finance/nova3.jpg"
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
              "GSAP",
              "Framer Motion",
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
            A premium fintech experience built with emotion and clarity.
          </h2>

          <div className="mt-12 space-y-8 text-gray-400 text-lg leading-relaxed max-w-3xl">
            <p>
              The final experience successfully combined cinematic interaction,
              modern UI systems, and financial usability into a cohesive product.
            </p>

            <p>
              The project demonstrates how motion and storytelling
              can elevate digital products beyond traditional interfaces.
            </p>
          </div>
        </div>
      </section>

      {/* NEXT PROJECT */}
      <section className="px-6 py-32 border-t border-white/10">
        <div className="max-w-6xl mx-auto text-center">

          <p className="uppercase tracking-[0.3em] text-sm text-gray-500">
            Next Project
          </p>

          <Link
            href="/projects/vision-studio"
            className="inline-block text-5xl md:text-7xl font-bold mt-8 hover:text-gray-400 transition"
          >
            Vision Studio →
          </Link>
        </div>
      </section>

    </main>
  );
}