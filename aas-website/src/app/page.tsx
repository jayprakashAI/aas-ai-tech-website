"use client";

import { Hero3DVisual } from "@/components/Hero3DVisual";
import { Icon3D, Icon3DVariant } from "@/components/Icons3D";
import { MagneticButton } from "@/components/MagneticButton";
import { Navbar } from "@/components/Navbar";
import { PlatformDashboard } from "@/components/PlatformDashboard";
import { XRayGlassCard } from "@/components/XRayGlassCard";
import { assetPath } from "@/lib/assetPath";
import Image from "next/image";
import React, { useState } from "react";
interface ArchitectureStage {
  n: string;
  role: string;
  t: string;
  d: string;
  businessOutcome: string;
  buildingBlocks: string;
}

const architectureStages: ArchitectureStage[] = [
  {
    n: "01",
    role: "Physical Intelligence",
    t: "Device & Asset",
    d: "Embedded controllers, industrial sensors, cameras, and machine controllers (PLCs) on the shop floor.",
    businessOutcome:
      "Captures accurate machine status, temperature, vibration, and quality signals directly at the equipment source.",
    buildingBlocks: "Sensors · Machine Controllers (PLCs) · Industrial Cameras · Custom Embedded Devices",
  },
  {
    n: "02",
    role: "Connectivity & Edge",
    t: "Connectivity & Edge",
    d: "Industrial gateways, machine-to-machine communication, and on-site edge processing.",
    businessOutcome:
      "Connects legacy and modern equipment reliably and runs immediate local rules and alerts without waiting for cloud round-trips.",
    buildingBlocks: "Industrial Gateways · Standard Machine Protocols (OPC-UA, Modbus, MQTT) · Local Edge Compute",
  },
  {
    n: "03",
    role: "Data Foundation",
    t: "Industrial Data",
    d: "Structured operational telemetry, time-series history, and unified equipment models.",
    businessOutcome:
      "Organises raw machine signals into clean, searchable production and asset records across shifts and lines.",
    buildingBlocks: "Time-Series Storage · Asset Hierarchies · Production & Quality Records",
  },
  {
    n: "04",
    role: "Applied AI & Rules",
    t: "Intelligence",
    d: "Visual quality inspection, predictive maintenance alerts, and rule-validated anomaly detection.",
    businessOutcome:
      "Detects defects and equipment drift early while keeping AI recommendations bounded by deterministic safety rules.",
    buildingBlocks: "Computer Vision · Predictive Analytics · Anomaly Detection · Deterministic Rules",
  },
  {
    n: "05",
    role: "Operational Applications",
    t: "Applications & Workflow",
    d: "Production dashboards, quality tracking, maintenance alerts, and digital job-card workflows.",
    businessOutcome:
      "Gives plant heads, quality teams, and operators real-time visibility and guided approvals on every shift.",
    buildingBlocks: "Production & OEE Dashboards · Digital Job Cards · Automated Alerts · Audit Trails",
  },
  {
    n: "06",
    role: "Enterprise Integration",
    t: "Enterprise & Decision",
    d: "Seamless integration with ERP, MES, and CRM platforms for management reporting and planning.",
    businessOutcome:
      "Connects shop-floor reality to inventory, customer orders, billing, and executive decision-making.",
    buildingBlocks: "ERP & MES Integration · CRM Workflows · Management Reporting · Secure APIs",
  },
];

const solutions: {
  title: string;
  desc: string;
  img: string;
  icon: Icon3DVariant;
  tag: string;
  businessValue: string;
}[] = [
    {
      title: "Embedded Hardware & Intelligent Devices",
      desc: "Controllers, firmware, sensor interfaces and IoT devices.",
      img: "/images/robot-pcb.jpg",
      icon: "embedded",
      tag: "HARDWARE & FIRMWARE",
      businessValue:
        "Custom controller boards, sensor interfaces, and reliable firmware built for demanding factory floors.",
    },
    {
      title: "Industrial IoT & Connected Operations",
      desc: "Gateways, data acquisition and edge-to-cloud flows.",
      img: "/images/robots-line.jpg",
      icon: "iiot",
      tag: "CONNECTED OPERATIONS",
      businessValue:
        "Industrial gateways and secure data flows connecting existing plant equipment to central monitoring.",
    },
    {
      title: "Industrial AI & Computer Vision",
      desc: "Visual inspection, object detection and predictive analytics.",
      img: "/images/factory-dashboard.jpg",
      icon: "vision",
      tag: "APPLIED AI & VISION",
      businessValue:
        "Automated visual quality inspection, defect detection, and predictive maintenance insights.",
    },
    {
      title: "Edge Intelligence & Automation",
      desc: "Local processing, deterministic rules and alerting.",
      img: "/images/edge-device.jpg",
      icon: "edge",
      tag: "ON-SITE EDGE AUTOMATION",
      businessValue:
        "Local on-site processing and rule-validated alerts that operate reliably without cloud delays.",
    },
    {
      title: "Industrial Software & Digital Transformation",
      desc: "Manufacturing analytics and ERP/MES/CRM integration.",
      img: "/images/factory-dashboard.jpg",
      icon: "software",
      tag: "ENTERPRISE & PLANT SOFTWARE",
      businessValue:
        "Production analytics dashboards, digital workflows, and seamless ERP, MES, and CRM integration.",
    },
    {
      title: "Security & Governance",
      desc: "Secure architecture and industrial safety boundaries.",
      img: "/images/edge-device.jpg",
      icon: "security",
      tag: "SAFETY & GOVERNANCE",
      businessValue:
        "Clear operational boundaries, human approval workflows, and safe OT/IT network separation.",
    },
  ];

const industries: { name: string; icon: Icon3DVariant; focus: string }[] = [
  {
    name: "Aerospace & Advanced Materials",
    icon: "aerospace",
    focus: "Thermal traceability, NDT quality & job-card compliance",
  },
  {
    name: "Chemicals & Process Industries",
    icon: "chemicals",
    focus: "Continuous reactor telemetry & predictive drift alerts",
  },
  {
    name: "Automotive & Components",
    icon: "automotive",
    focus: "Zero-defect vision inspection & line OEE optimization",
  },
  {
    name: "Electronics & Electrical Manufacturing",
    icon: "electronics",
    focus: "PCB optical metrology & automated test telemetry",
  },
  {
    name: "Industrial Machinery",
    icon: "machinery",
    focus: "Connected OEM equipment & condition-based maintenance",
  },
  {
    name: "Discrete & Process Manufacturing",
    icon: "manufacturing",
    focus: "End-to-end shop-floor to ERP digital threads",
  },
];

const inquiryScopes = [
  "Industrial AI & Computer Vision",
  "Embedded & Edge Intelligence",
  "IIoT & Plant Telemetry",
  "ERP / MES / CRM Integration",
  "Custom Analytics Platform",
];

export default function Home() {
  const [activeStage, setActiveStage] = useState<string>("02");
  const [selectedScope, setSelectedScope] = useState<string>(inquiryScopes[0]);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    designation: "",
    country: "",
    industry: "",
    description: "",
  });
  const [formStatus, setFormStatus] = useState<"idle" | "error" | "submitted">("idle");
  const [formErrorMessage, setFormErrorMessage] = useState<string>("");

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.description.trim()) {
      setFormErrorMessage(
        "Please provide your Name, Business Email, and Project Description to proceed."
      );
      setFormStatus("error");
      return;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(formData.email.trim())) {
      setFormErrorMessage("Please enter a valid business email address.");
      setFormStatus("error");
      return;
    }
    setFormErrorMessage("");
    setFormStatus("submitted");
  };

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://aas-ai.tech/#organization",
        name: "Anagha Agile Systems Private Limited",
        alternateName: ["Anagha Agile Systems", "AAS-AI.tech"],
        url: "https://aas-ai.tech",
        logo: {
          "@type": "ImageObject",
          url: "https://aas-ai.tech/logo.png",
        },
        sameAs: [
          "https://in.linkedin.com/company/anagha-agile-systems",
          "https://x.com/aasaitech",
        ],
        foundingDate: "2012",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Bengaluru",
          addressRegion: "Karnataka",
          addressCountry: "IN",
        },
        description:
          "Full-stack industrial intelligence engineering — embedded hardware, industrial IoT, edge AI, computer vision, and deterministic enterprise platforms.",
        knowsAbout: [
          "Industrial Artificial Intelligence",
          "Edge Intelligence",
          "Industrial IoT",
          "Computer Vision",
          "Deterministic AI Governance",
          "Manufacturing Analytics",
        ],
      },
      {
        "@type": "WebSite",
        "@id": "https://aas-ai.tech/#website",
        url: "https://aas-ai.tech",
        name: "Anagha Agile Systems (AAS-AI.tech)",
        publisher: {
          "@id": "https://aas-ai.tech/#organization",
        },
      },
      {
        "@type": "SoftwareApplication",
        "@id": "https://aas-ai.tech/#smart-analytics-suite",
        name: "Smart Analytics, Strategic Insights Suite",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web, Linux, Windows",
        creator: {
          "@id": "https://aas-ai.tech/#organization",
        },
        description:
          "Industry 4.0 industrial intelligence platform delivering manufacturing analytics, deterministic AI governance, digital signatures, and operational telemetry.",
      },
    ],
  };

  return (
    <div className="min-h-screen bg-[#F4F7FC] text-[#071A35] relative overflow-x-hidden">
      {/* Keep your existing outer wrapper tag */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      {/* Global Ambient Aura Orbs */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute -top-32 -left-32 w-[520px] h-[520px] rounded-full bg-[#38D9F5]/18 blur-[120px] animate-aura parallax-orb-slow" />
        <div className="absolute top-[28%] -right-40 w-[560px] h-[560px] rounded-full bg-[#7C6BFF]/14 blur-[130px] animate-aura-delayed parallax-orb-reverse" />
        <div className="absolute bottom-[10%] left-[15%] w-[480px] h-[480px] rounded-full bg-[#1769D2]/12 blur-[120px] animate-aura" />
      </div>

      {/* Floating Glass Pill Navigation */}
      <Navbar />

      {/* =========================================================
          HERO SECTION
          ========================================================= */}
      <section id="home" className="relative pt-36 sm:pt-40 pb-20 sm:pb-28 z-10">
        <div
          aria-hidden="true"
          className="watermark-display absolute top-24 left-1/2 -translate-x-1/2 text-[15vw] whitespace-nowrap z-0 parallax-watermark"
        >
          ANAGHA AI
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10 grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6">
            <div className="glass-pill inline-flex items-center gap-2.5 px-4 py-2 rounded-full mb-6">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#38D9F5] opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#1769D2]" />
              </span>
              <span className="font-mono text-xs tracking-[0.16em] text-[#0B254B] uppercase font-medium">
                Full-Stack Intelligent Industrial Engineering
              </span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.65rem] font-bold leading-[1.04] tracking-tight text-[#071A35]">
              Engineering the{" "}
              <span className="text-prismatic-glass">intelligence</span> behind the autonomous industrial future.
            </h1>

            <p className="mt-6 text-base sm:text-lg text-[#4B5E78] max-w-xl leading-relaxed">
              From intelligent embedded hardware and connected industrial devices to edge AI, machine vision and enterprise platforms,{" "}
              <strong className="font-semibold text-[#071A35]">Anagha Agile Systems (AAS)</strong> engineers the technologies that help industries become more connected, predictive and responsive.
            </p>

            {/* Primary & Secondary CTAs (Aligned with Requirements Sec. 2.4 & Appendix A.1) */}
            <div className="mt-9 flex flex-col sm:flex-row gap-4">
              <MagneticButton
                href="#solutions"
                className="btn-prismatic group inline-flex items-center justify-center gap-2.5 bg-gradient-to-r from-[#071A35] via-[#103875] to-[#1769D2] hover:from-[#1769D2] hover:to-[#00A8E8] text-white px-8 py-4 rounded-full font-medium shadow-[0_18px_40px_-10px_rgba(23,105,210,0.45)]"
              >
                <span className="relative z-10">Explore Our Engineering Capabilities</span>
                <span className="relative z-10 text-[#38D9F5] group-hover:translate-x-1 transition-transform">→</span>
              </MagneticButton>
              <MagneticButton
                href="#contact"
                className="btn-glass-magnetic glass-pill inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-medium text-[#071A35] hover:bg-white"
              >
                <span className="relative z-10">Discuss Your Industrial Challenge</span>
              </MagneticButton>
            </div>

            {/* Compact Glass Proof Strip */}
            <div className="mt-10 grid grid-cols-3 gap-3 max-w-lg">
              {[
                { k: "ESTABLISHED", v: "2012 · Bengaluru" },
                { k: "END-TO-END", v: "Assets to Operations" },
                { k: "GOVERNANCE", v: "Deterministic AI" },
              ].map((item) => (
                <div key={item.k} className="glass-surface rounded-2xl px-3.5 py-3">
                  <div className="font-mono text-[10px] tracking-wider text-[#5E718D]">{item.k}</div>
                  <div className="font-display font-bold text-xs sm:text-sm text-[#071A35] mt-0.5">{item.v}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right 3D Isometric Glass Sculpture */}
          <div className="lg:col-span-6">
            <Hero3DVisual />
          </div>
        </div>
      </section>

      {/* =========================================================
          INDUSTRIAL CHALLENGES
          ========================================================= */}
      <section className="py-14 relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: "Disconnected Assets",
                desc: "Limited real-time visibility across equipment, sensors, and production processes.",
                icon: "disconnected" as Icon3DVariant,
                category: "EQUIPMENT VISIBILITY",
              },
              {
                title: "Reactive Maintenance",
                desc: "Unplanned equipment downtime and fragmented operational data across shifts.",
                icon: "maintenance" as Icon3DVariant,
                category: "EQUIPMENT RELIABILITY",
              },
              {
                title: "Manual Inspection",
                desc: "Inconsistent manual quality checks and slow operational feedback loops.",
                icon: "inspection" as Icon3DVariant,
                category: "QUALITY ASSURANCE",
              },
            ].map((item, idx) => (
              <XRayGlassCard
                key={item.title}
                data-reveal
                style={{ "--reveal-delay": `${idx * 80}ms` } as React.CSSProperties}
                className="rounded-3xl p-7"
              >
                <div className="flex items-start gap-4">
                  <Icon3D variant={item.icon} className="w-16 h-16 shrink-0" />
                  <div>
                    <span className="font-mono text-[10px] tracking-widest text-[#1769D2] uppercase">
                      {item.category}
                    </span>
                    <h3 className="font-display font-bold text-xl text-[#071A35] mt-1">
                      {item.title}
                    </h3>
                    <p className="text-[#4B5E78] text-sm mt-2 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              </XRayGlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          FULL-STACK ARCHITECTURE — BUSINESS-ALIGNED INTERACTIVE VIEW
          ========================================================= */}
      {/* <section id="architecture" className="section-pad relative z-10">
        <div
          aria-hidden="true"
          className="watermark-display absolute top-12 right-4 text-[13vw] whitespace-nowrap z-0 parallax-watermark-right"
        >
          END-TO-END
        </div> */}

      {/* <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div className="max-w-2xl">
              <p className="font-mono text-[#1769D2] text-xs tracking-[0.2em] uppercase mb-2">
                INTEGRATED SYSTEM ARCHITECTURE
              </p>
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
                Full-Stack Architecture
              </h2>
              <p className="mt-3 text-[#4B5E78] text-base sm:text-lg">
                From physical assets to intelligent operations — select any stage below to see how shop-floor equipment connects to business decisions.
              </p>
            </div>
            <div className="glass-pill px-4 py-2 rounded-full font-mono text-xs text-[#0B254B]">
              SELECTED STAGE: <span className="text-[#1769D2] font-bold">STAGE {activeStage} OF 06</span>
            </div>
          </div>

          <div className="grid lg:grid-cols-12 gap-6 items-stretch"> */}
      {/* Left Edge-to-Enterprise Overview Card */}
      {/* <div className="lg:col-span-5">
              <div className="obsidian-glass xray-grid-dark rounded-[32px] overflow-hidden h-full flex flex-col justify-between p-6 text-white relative">
                <div className="relative rounded-2xl overflow-hidden h-64 sm:h-72 border border-white/15">
                  <Image
                    src="/images/edge-device.jpg"
                    alt="On-site industrial edge computing hardware"
                    width={600}
                    height={700}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#040D1E] via-[#040D1E]/35 to-transparent" />
                  <div
                    className="absolute left-0 right-0 h-[2px] animate-xray-beam"
                    style={{
                      background: "linear-gradient(90deg, transparent, #38D9F5, transparent)",
                      boxShadow: "0 0 18px #38D9F5",
                    }}
                  />
                  <div className="absolute bottom-4 left-4 right-4">
                    <span className="font-mono text-[10px] tracking-widest text-[#38D9F5] uppercase">
                      FROM SHOP FLOOR TO ENTERPRISE
                    </span>
                    <h3 className="font-display font-bold text-2xl mt-0.5 text-chrome-light">
                      Connected Edge Operations
                    </h3>
                    <p className="text-xs text-white/75 mt-1">
                      On-site data processing and rule-validated alerts that keep operations running safely even without cloud connectivity.
                    </p>
                  </div>
                </div>
 */}
      {/* Selected Stage Business & Operational Readout */}
      {/* {(() => {
                  const current =
                    architectureStages.find((l) => l.n === activeStage) || architectureStages[1];
                  return (
                    <div className="mt-5 rounded-2xl p-5 bg-white/[0.06] border border-[#38D9F5]/30 backdrop-blur-xl">
                      <div className="flex items-center justify-between font-mono text-xs text-[#38D9F5] mb-2">
                        <span>STAGE {current.n} · HOW IT WORKS</span>
                        <span className="text-white/70">{current.role.toUpperCase()}</span>
                      </div>
                      <div className="font-display font-semibold text-lg text-white">
                        {current.t}
                      </div>
                      <p className="text-xs sm:text-sm text-white/80 mt-1.5 leading-relaxed">
                        {current.businessOutcome}
                      </p>
                      <div className="mt-3 pt-3 border-t border-white/10 font-mono text-[11px] text-[#3EE6B5]">
                        KEY CAPABILITIES: {current.buildingBlocks}
                      </div>
                    </div>
                  );
                })()}
              </div>
            </div>
 */}
      {/* Right 6 Interactive Architecture Stages */}
      {/* <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
              {architectureStages.map((item) => {
                const isSelected = item.n === activeStage;
                return (
                  <XRayGlassCard
                    key={item.n}
                    onClick={() => setActiveStage(item.n)}
                    className={`cursor-pointer rounded-3xl p-6 transition-all ${isSelected
                        ? "ring-2 ring-[#1769D2] bg-white/90 shadow-[0_20px_50px_-12px_rgba(23,105,210,0.22)]"
                        : ""
                      }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span
                        className={`font-mono text-xs px-3 py-1 rounded-full font-semibold ${isSelected
                            ? "bg-[#1769D2] text-white"
                            : "bg-[#1769D2]/10 text-[#1769D2]"
                          }`}
                      >
                        STAGE {item.n} · {item.role.toUpperCase()}
                      </span>
                      <span className="font-mono text-[10px] text-[#5E718D]">
                        {isSelected ? "● Selected" : "Click to view details"}
                      </span>
                    </div>
                    <h3 className="font-display font-bold text-lg text-[#071A35]">{item.t}</h3>
                    <p className="text-sm text-[#4B5E78] mt-1.5 leading-relaxed">{item.d}</p>
                    <div className="mt-3 pt-2.5 border-t border-[#071A35]/8 font-mono text-[11px] text-[#1769D2]">
                      {item.buildingBlocks}
                    </div>
                  </XRayGlassCard>
                );
              })}
            </div>
          </div>
        </div>
      </section> */}

      {/* =========================================================
          FULL-STACK ARCHITECTURE — INTERACTIVE ACCORDION STAGES
          ========================================================= */}
      <section id="architecture" className="section-pad relative z-10">
        <div
          aria-hidden="true"
          className="watermark-display absolute top-12 right-4 text-[13vw] whitespace-nowrap z-0 parallax-watermark-right"
        >
          END-TO-END
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div className="max-w-2xl">
              <p className="font-mono text-[#1769D2] text-xs tracking-[0.2em] uppercase mb-2">
                INTEGRATED SYSTEM ARCHITECTURE
              </p>
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
                Full-Stack Architecture
              </h2>
              <p className="mt-3 text-[#4B5E78] text-base sm:text-lg">
                From physical assets to intelligent operations — select any stage below to expand its operational role and capabilities.
              </p>
            </div>
            <div className="glass-pill px-4 py-2 rounded-full font-mono text-xs text-[#0B254B]">
              {activeStage ? (
                <>
                  SELECTED STAGE:{" "}
                  <span className="text-[#1769D2] font-bold">STAGE {activeStage} OF 06</span>
                </>
              ) : (
                <span className="text-[#5E718D]">ALL STAGES COLLAPSED · SELECT ONE TO EXPAND</span>
              )}
            </div>
          </div>

          <div className="grid lg:grid-cols-12 gap-6 items-start">
            {/* Left Edge-to-Enterprise Overview Card */}
            <div className="lg:col-span-5">
              <div className="obsidian-glass xray-grid-dark rounded-[32px] overflow-hidden flex flex-col justify-between p-6 text-white relative">
                <div className="relative rounded-2xl overflow-hidden h-64 sm:h-72 border border-white/15">
                  <Image
                    src={assetPath("/images/edge-device.jpg")}
                    alt="On-site industrial edge computing hardware"
                    width={600}
                    height={700}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#040D1E] via-[#040D1E]/35 to-transparent" />
                  <div
                    className="absolute left-0 right-0 h-[2px] animate-xray-beam"
                    style={{
                      background: "linear-gradient(90deg, transparent, #38D9F5, transparent)",
                      boxShadow: "0 0 18px #38D9F5",
                    }}
                  />
                  <div className="absolute bottom-4 left-4 right-4">
                    <span className="font-mono text-[10px] tracking-widest text-[#38D9F5] uppercase">
                      FROM SHOP FLOOR TO ENTERPRISE
                    </span>
                    <h3 className="font-display font-bold text-2xl mt-0.5 text-chrome-light">
                      Connected Edge Operations
                    </h3>
                    <p className="text-xs text-white/80 mt-1">
                      On-site data processing and rule-validated alerts that keep operations running safely even without cloud connectivity.
                    </p>
                  </div>
                </div>

                {/* Selected Stage High-Contrast Operational Readout */}
                {(() => {
                  const current =
                    architectureStages.find((l) => l.n === activeStage) || architectureStages[0];
                  return (
                    <div className="mt-5 rounded-2xl p-5 bg-[#0A1E3F]/90 border border-[#38D9F5]/35">
                      <div className="flex items-center justify-between font-mono text-xs text-[#38D9F5] mb-2">
                        <span>STAGE {current.n} · HOW IT WORKS</span>
                        <span className="text-white/75">{current.role.toUpperCase()}</span>
                      </div>
                      <div className="font-display font-semibold text-lg text-white">
                        {current.t}
                      </div>
                      <p className="text-xs sm:text-sm text-white/85 mt-1.5 leading-relaxed">
                        {current.businessOutcome}
                      </p>
                      <div className="mt-3 pt-3 border-t border-white/15 font-mono text-[11px] text-[#3EE6B5]">
                        KEY CAPABILITIES: {current.buildingBlocks}
                      </div>
                    </div>
                  );
                })()}
              </div>
            </div>

            {/* Right 6 Collapsible Accordion Architecture Cards */}
            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4 items-start">
              {architectureStages.map((item) => {
                const isSelected = item.n === activeStage;
                const toggleStage = () =>
                  setActiveStage((prev) => (prev === item.n ? "" : item.n));

                return (
                  <XRayGlassCard
                    key={item.n}
                    variant={isSelected ? "obsidian" : "light"}
                    role="button"
                    tabIndex={0}
                    aria-expanded={isSelected}
                    onClick={toggleStage}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        toggleStage();
                      }
                    }}
                    className={`cursor-pointer rounded-3xl p-6 min-h-[172px] transition-all duration-300 ${isSelected
                      ? "ring-2 ring-[#38D9F5] shadow-[0_24px_54px_-12px_rgba(7,26,53,0.45)]"
                      : "hover:border-[#1769D2]/45"
                      }`}
                  >
                    {/* Header Row: Stage Badge + Expand/Collapse Trigger */}
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span
                        className={`font-mono text-[11px] px-3 py-1 rounded-full font-semibold transition-colors ${isSelected
                          ? "bg-[#38D9F5] text-[#061329]"
                          : "bg-[#1769D2]/10 text-[#1769D2]"
                          }`}
                      >
                        STAGE {item.n}
                      </span>
                      <span
                        className={`font-mono text-[11px] font-medium transition-colors ${isSelected ? "text-[#3EE6B5]" : "text-[#1769D2]"
                          }`}
                      >
                        {isSelected ? "● Selected ▴" : "Click to view details +"}
                      </span>
                    </div>

                    {/* Stage Role Eyebrow & Title */}
                    <div
                      className={`font-mono text-[10px] tracking-wider uppercase transition-colors ${isSelected ? "text-[#38D9F5]" : "text-[#5E718D]"
                        }`}
                    >
                      {item.role}
                    </div>
                    <h3
                      className={`font-display font-bold text-lg mt-0.5 transition-colors ${isSelected ? "text-white" : "text-[#071A35]"
                        }`}
                    >
                      {item.t}
                    </h3>
                    <p
                      className={`text-sm mt-1.5 leading-relaxed transition-colors ${isSelected ? "text-white/80" : "text-[#4B5E78]"
                        }`}
                    >
                      {item.d}
                    </p>

                    {/* Smooth Accordion Expandable Content */}
                    <div
                      className={`grid transition-all duration-300 ease-out ${isSelected
                        ? "grid-rows-[1fr] opacity-100 mt-4 pt-3.5 border-t border-white/15"
                        : "grid-rows-[0fr] opacity-0 mt-0 pt-0 border-t border-transparent"
                        }`}
                    >
                      <div className="overflow-hidden space-y-2.5">
                        <div>
                          <div className="font-mono text-[10px] tracking-wider uppercase text-[#38D9F5]">
                            Operational Outcome
                          </div>
                          <p className="text-xs text-white/90 mt-1 leading-relaxed">
                            {item.businessOutcome}
                          </p>
                        </div>
                        <div>
                          <div className="font-mono text-[10px] tracking-wider uppercase text-[#3EE6B5]">
                            Key Capabilities
                          </div>
                          <p className="font-mono text-[11px] text-white/80 mt-1 leading-relaxed">
                            {item.buildingBlocks}
                          </p>
                        </div>
                      </div>
                    </div>
                  </XRayGlassCard>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          CAPABILITIES & SOLUTIONS
          ========================================================= */}
      <section id="solutions" className="section-pad relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12 max-w-2xl">
            <p className="font-mono text-[#1769D2] text-xs tracking-[0.2em] uppercase mb-2">
              ENGINEERING CAPABILITIES
            </p>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
              Solutions
            </h2>
            <p className="mt-3 text-[#4B5E78] text-base sm:text-lg">
              Integrated hardware, edge intelligence, computer vision, and enterprise systems engineered for mission-critical environments.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {solutions.map((s, idx) => (
              <XRayGlassCard
                key={s.title}
                data-reveal
                style={{ "--reveal-delay": `${idx * 80}ms` } as React.CSSProperties}
                className="rounded-[30px] flex flex-col"
              >
                <div className="relative h-48 overflow-hidden rounded-t-[30px]">
                  <Image
                    src={assetPath(s.img)}
                    alt={s.title}
                    width={600}
                    height={400}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#061329]/75 via-[#061329]/20 to-transparent" />
                  <span className="absolute top-4 left-4 font-mono text-[10px] tracking-wider px-3 py-1 rounded-full bg-[#061329]/75 text-[#38D9F5] backdrop-blur-md border border-white/15">
                    {s.tag}
                  </span>
                </div>

                <div className="p-6 pt-0 flex-1 flex flex-col justify-between relative">
                  <div className="-mt-8 mb-3">
                    <Icon3D variant={s.icon} className="w-16 h-16" />
                  </div>

                  <div>
                    <h3 className="font-display font-bold text-xl text-[#071A35] mb-2">
                      {s.title}
                    </h3>
                    <p className="text-sm text-[#4B5E78] leading-relaxed">{s.desc}</p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#071A35]/8">
                    <p className="text-xs text-[#0B254B]/80 leading-relaxed">
                      {s.businessValue}
                    </p>
                  </div>
                </div>
              </XRayGlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          FLAGSHIP PLATFORM
          ========================================================= */}
      <section id="platform" className="section-pad relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
            <div>
              <p className="font-mono text-[#D6A63C] text-xs tracking-[0.2em] uppercase mb-2 font-semibold">
                FLAGSHIP PLATFORM
              </p>
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
                AAS Industrial Intelligence Platform
              </h2>
            </div>
            <span className="glass-pill font-mono text-xs px-4 py-2 rounded-full border border-[#D6A63C]/50 text-[#9E6E14] font-semibold self-start md:self-auto">
              Proposed Direction
            </span>
          </div>

          <p className="text-[#4B5E78] max-w-3xl text-base sm:text-lg mb-6">
            A modular industrial intelligence architecture connecting embedded devices, industrial data, edge computing, AI and enterprise applications.
          </p>

          <div className="glass-surface rounded-2xl p-5 border-l-4 border-l-[#D6A63C] text-sm text-[#071A35] mb-10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <span>
              <strong>Product Status Transparency:</strong> The modules below represent proposed product direction, anchored by the{" "}
              <strong>Smart Analytics, Strategic Insights Suite</strong> (baseline completed June 2024)—a browser-based suite integrating 32 curated manufacturing charts, invoicing, and digital-signature workflows.
            </span>
            <span className="font-mono text-xs text-[#1769D2] shrink-0">BASELINE: JUN 2024</span>
          </div>

          <PlatformDashboard />
        </div>
      </section>

      {/* =========================================================
          TARGET INDUSTRIES
          ========================================================= */}
      <section id="industries" className="section-pad relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12 max-w-2xl">
            <p className="font-mono text-[#1769D2] text-xs tracking-[0.2em] uppercase mb-2">
              DOMAIN VERTICALS
            </p>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
              Industries
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {industries.map((ind, idx) => (
              <XRayGlassCard
                key={ind.name}
                data-reveal
                style={{ "--reveal-delay": `${idx * 80}ms` } as React.CSSProperties}
                className="rounded-3xl p-6"
              >
                <div className="flex items-center gap-4 mb-3">
                  <Icon3D variant={ind.icon} className="w-14 h-14 shrink-0" />
                  <h3 className="font-display font-bold text-lg text-[#071A35] leading-snug">
                    {ind.name}
                  </h3>
                </div>
                <p className="text-sm text-[#4B5E78] leading-relaxed">{ind.focus}</p>
              </XRayGlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          ENGINEERING PROJECTS — REAL DEPLOYMENTS & MILESTONES
          ========================================================= */}
      <section id="projects" className="section-pad relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12 max-w-2xl">
            <p className="font-mono text-[#1769D2] text-xs tracking-[0.2em] uppercase mb-2">
              PROVEN EXECUTION
            </p>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
              Engineering Projects
            </h2>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {[
              {
                index: "01",
                badge: "AEROSPACE MATERIALS",
                title: "VMF — Industrial Process Monitoring",
                desc: "Process data, material-related measurements, temperature monitoring, job-card workflows, alerts and dashboards in an aerospace-materials environment.",
                stack: ["Process Telemetry", "Thermal Monitoring", "Job-Card Workflows", "Alerting"],
              },
              {
                index: "02",
                badge: "ENTERPRISE INTEGRATION",
                title: "SOGO India — ERP–CRM Integration",
                desc: "API architecture connecting a legacy ERP data environment with a CRM mobile application (Django REST Framework, Oracle, Windows/IIS, private Azure).",
                stack: ["Django REST", "Oracle DB", "Windows / IIS", "Private Azure"],
              },
              {
                index: "03",
                badge: "ANALYTICS SUITE",
                title: "Smart Analytics Strategic Insights Suite",
                desc: "Browser-based manufacturing analytics baseline completed June 2024: 32 curated charts, CRUD, monitoring, invoice generator and digital-signature utility. Next-generation modernisation is planned.",
                stack: ["32 Curated Charts", "June 2024 Baseline", "Digital Signature", "Modernisation Planned"],
              },
            ].map((p, idx) => (
              <XRayGlassCard
                key={p.title}
                data-reveal
                style={{ "--reveal-delay": `${idx * 80}ms` } as React.CSSProperties}
                className="rounded-[30px] p-8 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-xs font-bold text-[#1769D2] bg-[#1769D2]/10 px-3 py-1 rounded-full">
                      PROJECT {p.index}
                    </span>
                    <span className="font-mono text-[10px] tracking-wider text-[#5E718D]">
                      {p.badge}
                    </span>
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-[#071A35] mb-3">
                    {p.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#4B5E78] leading-relaxed">{p.desc}</p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#071A35]/10 flex flex-wrap gap-2">
                  {p.stack.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-[11px] px-2.5 py-1 rounded-lg bg-white/80 border border-[#071A35]/10 text-[#0B254B]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </XRayGlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          ABOUT AAS & DETERMINISTIC AI PHILOSOPHY
          ========================================================= */}
      <section id="about" className="section-pad relative z-10">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-8 items-stretch">
          <XRayGlassCard
            wrapperClassName="lg:col-span-7"
            className="rounded-[32px] p-8 sm:p-10 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-5 mb-6">
                <div className="relative shrink-0">
                  <div className="absolute -inset-1.5 rounded-2xl bg-gradient-to-tr from-[#1769D2] via-[#38D9F5] to-[#D6A63C] opacity-45 blur-md" />
                  <Image
                    src={assetPath("logo.png")}
                    alt="Anagha Agile Systems Official Robotic Emblem"
                    width={96}
                    height={96}
                    className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-contain bg-[#0B2D59] ring-1 ring-[#D6A63C]/60 shadow-lg"
                  />
                </div>
                <div>
                  <p className="font-mono text-[#1769D2] text-xs tracking-[0.2em] uppercase mb-1.5">
                    COMPANY PROFILE
                  </p>
                  <h2 className="font-display text-3xl sm:text-4xl font-bold">About AAS</h2>
                </div>
              </div>

              <p className="text-[#4B5E78] text-base sm:text-lg leading-relaxed mb-6">
                Anagha Agile Systems Private Limited (<strong className="text-[#071A35]">AAS-AI.tech</strong>) is a Bengaluru-based technology engineering company established in 2012. AAS designs and integrates embedded hardware, industrial IoT, edge intelligence, applied AI and enterprise software to help industrial organisations connect assets, data and operational decision-making.
              </p>
            </div>
            <div className="pt-5 border-t border-[#071A35]/10 flex flex-wrap items-center justify-between gap-4">
              <p className="font-display font-bold text-lg text-prismatic-glass">
                Imagine. Inspire. Innovate. Implement.
              </p>
              <span className="font-mono text-xs text-[#5E718D]">BENGALURU · INDIA</span>
            </div>
          </XRayGlassCard>

          <div className="lg:col-span-5 obsidian-glass xray-grid-dark rounded-[32px] p-8 sm:p-10 text-white flex flex-col justify-between">
            <div>
              <span className="font-mono text-xs text-[#38D9F5] tracking-widest uppercase">
                ENGINEERING GOVERNANCE
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-bold mt-2 mb-4 text-chrome-light">
                Deterministic AI Philosophy
              </h3>
              <p className="text-white/80 text-sm sm:text-base leading-relaxed">
                AAS combines AI models with deterministic rules, validated workflows, edge processing and human oversight. AI can identify patterns, detect anomalies and recommend actions; defined operational controls govern what the system is permitted to do.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-3">
              <div className="rounded-2xl p-3.5 bg-white/[0.07] border border-white/15">
                <div className="font-mono text-[10px] text-[#38D9F5]">BOUNDARIES</div>
                <div className="font-display font-semibold text-sm mt-1 text-white">Rule-Validated</div>
              </div>
              <div className="rounded-2xl p-3.5 bg-white/[0.07] border border-white/15">
                <div className="font-mono text-[10px] text-[#3EE6B5]">OVERSIGHT</div>
                <div className="font-display font-semibold text-sm mt-1 text-white">Human-in-Loop</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          INTERACTIVE ENGINEERING CONSULTATION FORM
          ========================================================= */}
      {/* =========================================================
          INTERACTIVE ENGINEERING CONSULTATION FORM
          ========================================================= */}
      <section id="contact" className="section-pad relative z-10">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <p className="font-mono text-[#1769D2] text-xs tracking-[0.2em] uppercase mb-2">
              INITIATE COLLABORATION
            </p>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
              Let’s engineer your next industrial transformation.
            </h2>
            <p className="text-[#4B5E78] text-base sm:text-lg max-w-2xl mx-auto">
              Whether you are connecting an industrial device, modernising a manufacturing application, developing an AI-powered inspection system or planning a connected factory initiative, AAS can work with your team from architecture through implementation.
            </p>
          </div>

          <XRayGlassCard className="rounded-[34px] p-6 sm:p-10" hoverLift={false}>
            {formStatus === "submitted" ? (
              <div className="text-center py-8 space-y-4">
                <div className="w-16 h-16 rounded-full bg-[#3EE6B5]/20 border border-[#3EE6B5] text-[#071A35] flex items-center justify-center text-2xl mx-auto">
                  ✓
                </div>
                <h3 className="font-display text-2xl font-bold text-[#071A35]">
                  Engineering Brief Recorded
                </h3>
                <p className="text-[#4B5E78] max-w-md mx-auto text-sm sm:text-base">
                  Thank you, <strong className="text-[#071A35]">{formData.name}</strong>. Your inquiry regarding{" "}
                  <strong className="text-[#1769D2]">{selectedScope}</strong> has been prepared for our Bengaluru engineering team.
                </p>
                <div className="pt-2 flex flex-wrap justify-center gap-3">
                  <a
                    href={`mailto:info@aas-ai.tech?subject=${encodeURIComponent(
                      `Engineering Inquiry: ${selectedScope} - ${formData.company || formData.name}`
                    )}&body=${encodeURIComponent(
                      [
                        `Name: ${formData.name}`,
                        `Email: ${formData.email}`,
                        `Company: ${formData.company || "N/A"}`,
                        `Designation: ${formData.designation || "N/A"}`,
                        `Country: ${formData.country || "N/A"}`,
                        `Industry: ${formData.industry || "N/A"}`,
                        `Primary Engineering Domain: ${selectedScope}`,
                        "",
                        "Project Brief & Expected Timeframe:",
                        formData.description,
                      ].join("\n")
                    )}`}
                    className="bg-[#071A35] hover:bg-[#1769D2] text-white px-6 py-3 rounded-full text-sm font-medium transition-colors"
                  >
                    Open in Email Client →
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setFormStatus("idle");
                      setFormErrorMessage("");
                      setFormData({
                        name: "",
                        email: "",
                        company: "",
                        designation: "",
                        country: "",
                        industry: "",
                        description: "",
                      });
                    }}
                    className="glass-pill px-6 py-3 rounded-full text-sm font-medium text-[#071A35] cursor-pointer"
                  >
                    Submit Another Brief
                  </button>
                </div>
              </div>
            ) : (
              <form className="space-y-5" onSubmit={handleFormSubmit} noValidate>
                <div>
                  <label className="block font-mono text-xs text-[#5E718D] uppercase tracking-wider mb-2.5">
                    Primary Engineering Domain
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {inquiryScopes.map((scope) => (
                      <button
                        key={scope}
                        type="button"
                        onClick={() => setSelectedScope(scope)}
                        className={`px-3.5 py-2 rounded-full text-xs font-medium transition-all cursor-pointer ${selectedScope === scope
                          ? "bg-[#071A35] text-white shadow-sm"
                          : "bg-white/75 text-[#0B254B] border border-[#071A35]/10 hover:border-[#1769D2]/40"
                          }`}
                      >
                        {scope}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <input
                    required
                    aria-label="Name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Name *"
                    className="w-full bg-white/80 border border-[#071A35]/12 rounded-2xl px-4 py-3.5 text-sm focus:outline-none focus:border-[#1769D2] focus:ring-2 focus:ring-[#38D9F5]/30"
                  />
                  <input
                    required
                    type="email"
                    aria-label="Business Email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="Business Email *"
                    className="w-full bg-white/80 border border-[#071A35]/12 rounded-2xl px-4 py-3.5 text-sm focus:outline-none focus:border-[#1769D2] focus:ring-2 focus:ring-[#38D9F5]/30"
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <input
                    aria-label="Company"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    placeholder="Company"
                    className="w-full bg-white/80 border border-[#071A35]/12 rounded-2xl px-4 py-3.5 text-sm focus:outline-none focus:border-[#1769D2] focus:ring-2 focus:ring-[#38D9F5]/30"
                  />
                  <input
                    aria-label="Designation"
                    value={formData.designation}
                    onChange={(e) => setFormData({ ...formData, designation: e.target.value })}
                    placeholder="Designation"
                    className="w-full bg-white/80 border border-[#071A35]/12 rounded-2xl px-4 py-3.5 text-sm focus:outline-none focus:border-[#1769D2] focus:ring-2 focus:ring-[#38D9F5]/30"
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <input
                    aria-label="Country"
                    value={formData.country}
                    onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                    placeholder="Country"
                    className="w-full bg-white/80 border border-[#071A35]/12 rounded-2xl px-4 py-3.5 text-sm focus:outline-none focus:border-[#1769D2] focus:ring-2 focus:ring-[#38D9F5]/30"
                  />
                  <input
                    aria-label="Industry"
                    value={formData.industry}
                    onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                    placeholder="Industry"
                    className="w-full bg-white/80 border border-[#071A35]/12 rounded-2xl px-4 py-3.5 text-sm focus:outline-none focus:border-[#1769D2] focus:ring-2 focus:ring-[#38D9F5]/30"
                  />
                </div>

                <textarea
                  required
                  aria-label="Project description and expected timeframe"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Project description and expected timeframe *"
                  rows={4}
                  className="w-full bg-white/80 border border-[#071A35]/12 rounded-2xl px-4 py-3.5 text-sm focus:outline-none focus:border-[#1769D2] focus:ring-2 focus:ring-[#38D9F5]/30"
                />

                {formStatus === "error" && (
                  <p role="alert" className="text-xs font-mono text-rose-600">
                    {formErrorMessage}
                  </p>
                )}

                <MagneticButton
                  type="submit"
                  strength={0.14}
                  className="btn-prismatic w-full bg-gradient-to-r from-[#071A35] via-[#103875] to-[#1769D2] hover:from-[#1769D2] hover:to-[#00A8E8] text-white py-4 rounded-full font-medium shadow-[0_18px_40px_-10px_rgba(23,105,210,0.45)] cursor-pointer"
                >
                  <span className="relative z-10">Start an Engineering Conversation →</span>
                </MagneticButton>

                <p className="text-center text-xs text-[#5E718D]">
                  Your enquiry details are used solely to respond to your engineering consultation request.
                </p>

                <div className="pt-3 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#5E718D] border-t border-[#071A35]/10">
                  <span>
                    Direct email:{" "}
                    <a
                      href="mailto:info@aas-ai.tech"
                      className="font-mono text-[#1769D2] hover:underline"
                    >
                      info@aas-ai.tech
                    </a>
                  </span>
                  <span>Bengaluru, Karnataka, India</span>
                </div>
              </form>
            )}
          </XRayGlassCard>
        </div>
      </section>

      {/* =========================================================
          GLASSMORPHIC FOOTER
          ========================================================= */}
      <footer className="relative z-10 border-t border-[#071A35]/10 py-10 px-6 bg-white/65 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-[#4B5E78]">
          <div className="flex items-center gap-3.5">
            <Image
              src={assetPath("/logo.png")}
              alt="Anagha Agile Systems"
              width={52}
              height={52}
              className="w-12 h-12 sm:w-[52px] sm:h-[52px] rounded-2xl object-contain bg-[#0B2D59] ring-1 ring-[#D6A63C]/50 shadow-sm shrink-0"
            />
            <span className="font-medium text-[#071A35]">
              Anagha Agile Systems Private Limited · Bengaluru, India
            </span>
          </div>
          <div className="font-display font-semibold text-[#1769D2]">
            Imagine. Inspire. Innovate. Implement.
          </div>
          <div className="font-mono text-xs">© 2026 AAS-AI.tech</div>
        </div>
      </footer>
    </div>
  );
}