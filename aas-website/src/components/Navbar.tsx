"use client";

import { assetPath } from "@/lib/assetPath";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import { MagneticButton } from "./MagneticButton";

const navLinks = [
  { href: "#architecture", label: "Architecture" },
  { href: "#solutions", label: "Capabilities" },
  { href: "#platform", label: "Platform" },
  { href: "#industries", label: "Industries" },
  { href: "#projects", label: "Projects" },
  { href: "#about", label: "About" },
];

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 pt-4 pointer-events-none">
      <div
        className={`max-w-7xl mx-auto pointer-events-auto rounded-full transition-all duration-500 ${scrolled
          ? "glass-pill py-2.5 px-5 sm:px-7 shadow-[0_20px_50px_-12px_rgba(7,26,53,0.14)]"
          : "bg-white/45 backdrop-blur-xl border border-white/70 py-3.5 px-5 sm:px-7"
          }`}
      >
        <div className="flex items-center justify-between">
          {/* Brand Identity */}
          <a href="#home" className="flex items-center gap-3 group">
            <div className="relative">
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-tr from-[#1769D2] via-[#38D9F5] to-[#D6A63C] opacity-60 blur-sm group-hover:opacity-95 transition-opacity" />
              <Image
                src={assetPath("/logo.png")}
                alt="Anagha Agile Systems Logo"
                width={56}
                height={56}
                loading="eager"
                className="relative w-12 h-12 sm:w-14 sm:h-14 rounded-2xl object-contain bg-[#0B2D59] ring-1 ring-[#D6A63C]/50 shadow-[0_8px_20px_-4px_rgba(7,26,53,0.35)] group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-base sm:text-lg tracking-tight text-[#071A35] leading-none">
                Anagha Agile <span className="text-[#1769D2]">Systems</span>
              </span>
              <span className="font-mono text-[10px] sm:text-[11px] tracking-[0.18em] text-[#5E718D] uppercase mt-1">
                AAS-AI.tech
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#0B254B]/80">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="relative py-1 hover:text-[#1769D2] transition-colors after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:rounded-full after:bg-gradient-to-r after:from-[#1769D2] after:to-[#38D9F5] hover:after:w-full after:transition-all after:duration-300"
              >
                {l.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <MagneticButton
              href="#contact"
              className="btn-prismatic group relative inline-flex items-center gap-2 bg-[#071A35] hover:bg-[#1769D2] text-white px-5 py-2.5 rounded-full text-sm font-medium shadow-[0_10px_25px_-6px_rgba(7,26,53,0.35)]"
            >
              <span className="relative z-10">Engineering Consultation</span>
              <span className="relative z-10 text-[#38D9F5] group-hover:translate-x-1 transition-transform">→</span>
            </MagneticButton>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            aria-label="Toggle Navigation Menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden w-10 h-10 rounded-full glass-pill flex items-center justify-center text-[#071A35] text-lg"
          >
            {mobileOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {/* Mobile Glass Drawer */}
      {mobileOpen && (
        <div className="lg:hidden max-w-7xl mx-auto mt-2.5 pointer-events-auto glass-surface rounded-3xl p-6 space-y-3 shadow-2xl">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setMobileOpen(false)}
              className="block py-2.5 px-3 rounded-xl font-medium text-[#071A35] hover:bg-white/70 hover:text-[#1769D2] transition-colors"
            >
              {l.label}
            </a>
          ))}
          <div className="pt-2 border-t border-[#071A35]/10">
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center gap-2 w-full bg-[#1769D2] text-white py-3 rounded-full text-sm font-medium"
            >
              Start an Engineering Conversation →
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
