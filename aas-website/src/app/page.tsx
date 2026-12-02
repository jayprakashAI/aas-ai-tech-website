"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

const navLinks = [
  { href: "#solutions", label: "Solutions" },
  { href: "#industries", label: "Industries" },
  { href: "#platform", label: "Platform" },
  { href: "#projects", label: "Projects" },
  { href: "#about", label: "About" },
];

export default function Home() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="min-h-screen bg-midnight text-ice antialiased">
      {/* Navigation */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-midnight/80 backdrop-blur-xl border-b border-cyan/10 shadow-lg"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <a href="#home" className="flex items-center gap-3 group">
            <Image
              src="/logo.jpg"
              alt="AAS-AI.tech"
              width={42}
              height={42}
              className="rounded-full object-cover ring-2 ring-gold/60 group-hover:ring-gold transition-all"
            />
            <span className="font-display font-semibold text-lg tracking-tight">
              AAS-AI<span className="text-gold">.tech</span>
            </span>
          </a>

          <nav className="hidden lg:flex items-center gap-9 text-sm font-medium">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-steel/90 hover:text-cyan transition-colors relative after:absolute after:bottom-[-6px] after:left-0 after:w-0 after:h-px after:bg-cyan hover:after:w-full after:transition-all"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <a
            href="#contact"
            className="hidden lg:inline-flex items-center gap-2 bg-electric hover:bg-cyan text-white px-6 py-2.5 rounded-full text-sm font-medium transition-all shadow-lg shadow-electric/20 hover:shadow-cyan/30"
          >
            Start an Engineering Conversation →
          </a>

          <button
            className="lg:hidden text-ice text-2xl"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? "✕" : "☰"}
          </button>
        </div>

        {mobileOpen && (
          <div className="lg:hidden bg-deep/95 backdrop-blur-xl border-t border-cyan/10 px-6 py-5 space-y-1">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setMobileOpen(false)}
                className="block py-3 text-steel hover:text-cyan border-b border-cyan/5 last:border-0"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="block mt-4 bg-electric text-center py-3.5 rounded-full font-medium"
            >
              Start an Engineering Conversation
            </a>
          </div>
        )}
      </header>

      {/* Hero */}
      <section id="home" className="relative min-h-screen flex items-center overflow-hidden bg-grid">
        <div className="absolute inset-0 bg-gradient-to-b from-midnight via-[#0A2347] to-midnight" />
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-20 left-1/5 w-[520px] h-[520px] bg-cyan/15 rounded-full blur-[120px] aura-glow" />
          <div className="absolute bottom-10 right-1/6 w-[480px] h-[480px] bg-electric/20 rounded-full blur-[100px]" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-gold/5 rounded-full blur-[80px]" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 pt-36 pb-24">
          <div className="max-w-4xl">
            <p className="font-mono text-cyan text-xs sm:text-sm tracking-[0.25em] mb-6 uppercase">
              Full-Stack Intelligent Industrial Engineering
            </p>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-[4.5rem] font-bold leading-[1.08] tracking-tight text-balance">
              Engineering the intelligence behind the autonomous industrial future.
            </h1>
            <p className="mt-8 text-lg md:text-xl text-steel/90 max-w-2xl leading-relaxed">
              From intelligent embedded hardware and connected industrial devices to edge AI,
              machine vision and enterprise platforms, AAS engineers the technologies that help
              industries become more connected, predictive and responsive.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <a
                href="#solutions"
                className="inline-flex items-center justify-center gap-2 bg-electric hover:bg-cyan text-white px-8 py-4 rounded-full font-medium transition-all shadow-lg shadow-electric/25 hover:shadow-cyan/40"
              >
                Explore Our Engineering Capabilities →
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 border border-cyan/40 hover:border-cyan hover:bg-cyan/10 px-8 py-4 rounded-full font-medium transition-all"
              >
                Discuss Your Industrial Challenge
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Industrial Challenge - Light */}
      <section className="section-padding light-section">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl mb-12">
            <p className="font-mono text-electric text-sm tracking-wider mb-3">THE CHALLENGE</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight">
              Industrial operations remain fragmented
            </h2>
            <p className="mt-4 text-steel text-lg">
              Disconnected assets, limited visibility, reactive maintenance, and fragmented data prevent industries from operating intelligently.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              "Disconnected assets and limited real-time visibility",
              "Reactive maintenance and unplanned downtime",
              "Manual inspection and inconsistent quality",
              "Fragmented operational data across systems",
              "Disconnected enterprise workflows",
              "Difficulty scaling intelligence from edge to enterprise",
            ].map((item) => (
              <div
                key={item}
                className="bg-white/70 border border-electric/10 rounded-2xl p-6 hover:border-electric/30 hover:shadow-lg hover:shadow-electric/5 transition-all"
              >
                <div className="w-8 h-1 bg-gradient-to-r from-electric to-cyan rounded-full mb-4" />
                <p className="text-[#0B2D59] font-medium leading-relaxed">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Full-stack Architecture */}
      <section className="section-padding relative">
        <div className="absolute inset-0 bg-gradient-to-b from-midnight to-deep/60 pointer-events-none" />
        <div className="max-w-7xl mx-auto relative">
          <div className="max-w-2xl mb-14">
            <p className="font-mono text-cyan text-sm tracking-wider mb-3">ARCHITECTURE</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight">
              Full-stack Architecture
            </h2>
            <p className="mt-4 text-steel text-lg">
              From physical assets to intelligent operations — a coherent layered approach.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { n: "01", title: "Device & Asset", desc: "Embedded controllers, sensors, cameras, PLCs, equipment and IoT devices." },
              { n: "02", title: "Connectivity & Edge", desc: "Device management, industrial protocols, gateways, edge processing and local inference." },
              { n: "03", title: "Industrial Data", desc: "Telemetry ingestion, time-series storage, data contextualisation and asset models." },
              { n: "04", title: "Intelligence", desc: "Computer vision, predictive analytics, anomaly detection, rules engines and AI agents." },
              { n: "05", title: "Applications & Workflow", desc: "Production analytics, quality, maintenance, job cards, alerts and digital workflows." },
              { n: "06", title: "Enterprise & Decision", desc: "ERP, MES, CRM, management dashboards, reporting and decision support." },
            ].map((item) => (
              <div
                key={item.n}
                className="glass rounded-2xl p-6 hover:-translate-y-1 hover:border-cyan/40 transition-all duration-300 group"
              >
                <div className="flex items-baseline gap-3 mb-3">
                  <span className="font-mono text-cyan/70 text-sm">{item.n}</span>
                  <h3 className="font-display text-lg font-semibold group-hover:text-cyan transition-colors">{item.title}</h3>
                </div>
                <p className="text-steel text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Solutions - Light */}
      <section id="solutions" className="section-padding light-section">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl mb-12">
            <p className="font-mono text-electric text-sm tracking-wider mb-3">CAPABILITIES</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight">Solutions</h2>
            <p className="mt-4 text-steel text-lg">
              Five engineering disciplines delivering integrated industrial intelligence.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: "Embedded Hardware & Intelligent Devices", desc: "Embedded controllers, firmware, sensor interfaces, IoT devices and device connectivity." },
              { title: "Industrial IoT & Connected Operations", desc: "Gateways, data acquisition, industrial connectivity, monitoring and edge-to-cloud flows." },
              { title: "Industrial AI & Computer Vision", desc: "Machine learning, deep learning, object detection, visual inspection, predictive analytics and anomaly detection." },
              { title: "Edge Intelligence & Automation", desc: "Local processing, edge inference, deterministic rules, alerting and workflow integration." },
              { title: "Industrial Software & Digital Transformation", desc: "Manufacturing analytics, operational applications, APIs and ERP/MES/CRM integration." },
              { title: "Security & Governance", desc: "Secure architecture, data governance, access control and industrial safety boundaries." },
            ].map((s) => (
              <div
                key={s.title}
                className="bg-white rounded-2xl p-7 border border-electric/8 hover:border-electric/30 hover:shadow-xl hover:shadow-electric/10 transition-all duration-300"
              >
                <div className="w-10 h-1 bg-gradient-to-r from-electric to-cyan rounded-full mb-5" />
                <h3 className="font-display text-xl font-semibold mb-3 text-[#071A35]">{s.title}</h3>
                <p className="text-steel text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Platform */}
      <section id="platform" className="section-padding relative">
        <div className="absolute inset-0 bg-gradient-to-br from-deep/40 to-midnight pointer-events-none" />
        <div className="max-w-7xl mx-auto relative">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div className="max-w-2xl">
              <p className="font-mono text-gold text-sm tracking-wider mb-3">FLAGSHIP PLATFORM</p>
              <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight">
                AAS Industrial Intelligence Platform
              </h2>
            </div>
            <span className="text-xs font-mono px-4 py-1.5 rounded-full border border-gold/50 text-gold bg-gold/5">
              Proposed Direction
            </span>
          </div>
          <p className="text-steel max-w-3xl mb-8 text-lg">
            A modular industrial intelligence architecture connecting embedded devices, industrial data, edge computing, AI and enterprise applications.
          </p>
          <div className="glass p-6 rounded-2xl mb-10 border-gold/20">
            <p className="text-sm text-gold-soft font-medium leading-relaxed">
              MANDATORY PRODUCT DISCLAIMER: The modules below are proposed product direction. They are not shipped or production-ready. The Smart Analytics Strategic Insights Suite (baseline completed June 2024) is the documented product foundation.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              "Device Intelligence",
              "Edge Intelligence",
              "Industrial Data Hub",
              "Vision Intelligence",
              "Process Intelligence",
              "Manufacturing Analytics",
              "Workflow Intelligence",
              "Enterprise Connect",
              "Operations Command",
            ].map((mod) => (
              <div
                key={mod}
                className="glass px-5 py-4 rounded-xl text-sm font-medium hover:border-cyan/30 transition-colors"
              >
                {mod}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries - Light */}
      <section id="industries" className="section-padding light-section">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl mb-12">
            <p className="font-mono text-electric text-sm tracking-wider mb-3">SECTORS</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight">Industries</h2>
            <p className="mt-4 text-steel text-lg">Priority sectors for industrial intelligence.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              "Aerospace & Advanced Materials",
              "Chemicals & Process Industries",
              "Automotive & Components",
              "Electronics & Electrical Manufacturing",
              "Industrial Machinery",
              "Discrete & Process Manufacturing",
            ].map((ind) => (
              <div
                key={ind}
                className="bg-white rounded-2xl p-6 border border-electric/8 hover:border-electric/30 hover:shadow-lg transition-all"
              >
                <span className="font-display font-semibold text-[#071A35]">{ind}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="section-padding">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl mb-12">
            <p className="font-mono text-cyan text-sm tracking-wider mb-3">EVIDENCE</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight">Engineering Projects</h2>
            <p className="mt-4 text-steel text-lg">
              Selected engagements with clear distinction of AAS delivery.
            </p>
          </div>
          <div className="space-y-5">
            {[
              {
                title: "VMF — Industrial Process Monitoring",
                desc: "Industrial process monitoring in an aerospace-materials environment: process data, material-related measurements, temperature monitoring, job-card workflows, alerts and dashboards.",
              },
              {
                title: "SOGO India — ERP–CRM Integration",
                desc: "API architecture connecting a legacy ERP data environment with a CRM mobile application. Described stack includes Django REST Framework, Oracle, Windows/IIS and private Azure network.",
              },
              {
                title: "Smart Analytics Strategic Insights Suite",
                desc: "Browser-based manufacturing analytics baseline (completed June 2024): 32 curated charts, CRUD, monitoring/tracking, invoice generator and digital-signature workflow utility. December 2026 modernisation is planned, not completed.",
              },
            ].map((p) => (
              <div key={p.title} className="glass p-8 rounded-2xl hover:border-cyan/30 transition-colors">
                <h3 className="font-display text-xl font-semibold text-cyan mb-3">{p.title}</h3>
                <p className="text-steel text-sm leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About - Light */}
      <section id="about" className="section-padding light-section">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-start">
          <div>
            <p className="font-mono text-electric text-sm tracking-wider mb-3">COMPANY</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight mb-6">About AAS</h2>
            <p className="text-steel leading-relaxed text-lg mb-6">
              Anagha Agile Systems Private Limited (AAS-AI.tech) is a Bengaluru-based technology engineering company established in 2012. AAS designs and integrates embedded hardware, industrial IoT, edge intelligence, applied AI and enterprise software to help industrial organisations connect assets, data and operational decision-making.
            </p>
            <p className="text-[#071A35] font-medium">
              Imagine. Inspire. Innovate. Implement.
            </p>
          </div>
          <div className="bg-white rounded-2xl p-8 border border-electric/10 shadow-sm">
            <h3 className="font-display text-xl font-semibold mb-4 text-[#071A35]">Deterministic AI Philosophy</h3>
            <p className="text-steel leading-relaxed">
              AAS combines AI models with deterministic rules, validated workflows, edge processing and human oversight. AI can identify patterns, detect anomalies and recommend actions; defined operational controls govern what the system is permitted to do.
            </p>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="section-padding relative">
        <div className="absolute inset-0 bg-gradient-to-t from-deep/50 to-midnight pointer-events-none" />
        <div className="max-w-3xl mx-auto relative">
          <div className="text-center mb-12">
            <p className="font-mono text-cyan text-sm tracking-wider mb-3">ENGAGE</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight">
              Let’s engineer your next industrial transformation.
            </h2>
            <p className="mt-5 text-steel text-lg">
              Whether you are connecting an industrial device, modernising a manufacturing application, developing an AI-powered inspection system or planning a connected factory initiative, AAS can work with your team from architecture through implementation.
            </p>
          </div>
          <form
            className="glass p-8 rounded-2xl space-y-5"
            onSubmit={(e) => e.preventDefault()}
          >
            <div className="grid md:grid-cols-2 gap-4">
              <input type="text" placeholder="Name" className="bg-midnight/60 border border-steel/30 rounded-xl px-4 py-3.5 focus:outline-none focus:border-cyan transition-colors" />
              <input type="email" placeholder="Business Email" className="bg-midnight/60 border border-steel/30 rounded-xl px-4 py-3.5 focus:outline-none focus:border-cyan transition-colors" />
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <input type="text" placeholder="Company" className="bg-midnight/60 border border-steel/30 rounded-xl px-4 py-3.5 focus:outline-none focus:border-cyan transition-colors" />
              <input type="text" placeholder="Designation" className="bg-midnight/60 border border-steel/30 rounded-xl px-4 py-3.5 focus:outline-none focus:border-cyan transition-colors" />
            </div>
            <input type="text" placeholder="Country / Industry" className="w-full bg-midnight/60 border border-steel/30 rounded-xl px-4 py-3.5 focus:outline-none focus:border-cyan transition-colors" />
            <textarea placeholder="Project description and expected timeframe" rows={4} className="w-full bg-midnight/60 border border-steel/30 rounded-xl px-4 py-3.5 focus:outline-none focus:border-cyan transition-colors" />
            <button
              type="submit"
              className="w-full bg-electric hover:bg-cyan py-4 rounded-full font-medium transition-all shadow-lg shadow-electric/20"
            >
              Start an Engineering Conversation
            </button>
            <p className="text-xs text-steel text-center">
              Enquiry data is used solely to respond to your request.
            </p>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-cyan/10 py-10 px-6 bg-midnight">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-steel">
          <div className="flex items-center gap-3">
            <Image src="/logo.jpg" alt="" width={28} height={28} className="rounded-full" />
            <span>Anagha Agile Systems Private Limited · Bengaluru, India</span>
          </div>
          <div className="font-medium text-ice/80">Imagine. Inspire. Innovate. Implement.</div>
          <div>© 2026 AAS-AI.tech</div>
        </div>
      </footer>
    </div>
  );
}
