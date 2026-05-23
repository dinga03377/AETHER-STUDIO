"use client";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-10 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">

        {/* Brand */}
        <div>
          <h2 className="text-lg font-bold tracking-widest">
             AETHER <span className="text-gray-500">.STUDIO</span>
          </h2>

          <p className="text-gray-500 text-sm mt-2">
            Building modern digital experiences.
          </p>
        </div>

        {/* Navigation */}
        <div className="flex gap-6 text-sm text-gray-400">
          <a href="#home" className="hover:text-white transition">
            Home
          </a>

          <a href="#about" className="hover:text-white transition">
            About
          </a>

          <a href="#projects" className="hover:text-white transition">
            Projects
          </a>

          <a href="#contact" className="hover:text-white transition">
            Contact
          </a>
        </div>

        {/* Copyright */}
        <p className="text-gray-500 text-sm">
          © 2026 Creative Agency. All rights reserved.
        </p>
      </div>
    </footer>
  );
}