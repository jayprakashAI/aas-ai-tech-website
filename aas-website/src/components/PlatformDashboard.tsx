"use client";

import { assetPath } from "@/lib/assetPath";
import Image from "next/image";
import React, { useState } from "react";

interface PlatformModule {
  id: string;
  code: string;
  name: string;
  category: string;
  executionScope: string;
  primaryUsers: string;
  releaseStatus: string;
  protocols: string;
  summary: string;
  curvePoints: string;
}

const modules: PlatformModule[] = [
  {
    id: "device",
    code: "MOD-01",
    name: "Device Intelligence",
    category: "Embedded & Sensor Layer",
    executionScope: "On-Device",
    primaryUsers: "Automation & Maintenance",
    releaseStatus: "Proposed Module",
    protocols: "SPI · I2C · CAN · Modbus RTU",
    summary:
      "Device registration, calibrated sensor connectivity, and equipment health telemetry directly on industrial controllers.",
    curvePoints: "0,75 45,68 90,70 135,52 180,55 225,36 270,38 315,22 360,18",
  },
  {
    id: "edge",
    code: "MOD-02",
    name: "Edge Intelligence",
    category: "Local Compute & Rules",
    executionScope: "Local Plant Edge",
    primaryUsers: "Operations & Controls",
    releaseStatus: "Proposed Module",
    protocols: "OPC-UA · MQTT · EtherCAT",
    summary:
      "Local data processing, on-site inference, and deterministic rules execution designed to operate reliably even during WAN interruptions.",
    curvePoints: "0,82 45,74 90,62 135,64 180,44 225,40 270,26 315,28 360,14",
  },
  {
    id: "datahub",
    code: "MOD-03",
    name: "Industrial Data Hub",
    category: "Time-Series & Asset Twin",
    executionScope: "Edge & Cloud",
    primaryUsers: "Data & Plant Engineering",
    releaseStatus: "Proposed Module",
    protocols: "Asset Models · SQL · Time-Series",
    summary:
      "Operational data ingestion, time-series storage, and contextualised asset hierarchies unifying machine tags and batch records.",
    curvePoints: "0,85 45,78 90,72 135,58 180,49 225,42 270,31 315,21 360,15",
  },
  {
    id: "vision",
    code: "MOD-04",
    name: "Vision Intelligence",
    category: "Optical Quality & Metrology",
    executionScope: "Line-Side Camera",
    primaryUsers: "Quality & Inspection",
    releaseStatus: "Proposed Module",
    protocols: "Industrial Cameras · ONNX · OpenCV",
    summary:
      "Automated image analysis, surface defect detection, and visual inspection across discrete manufacturing lines.",
    curvePoints: "0,78 45,65 90,69 135,48 180,42 225,33 270,29 315,19 360,12",
  },
  {
    id: "process",
    code: "MOD-05",
    name: "Process Intelligence",
    category: "Thermal & Material Trends",
    executionScope: "Continuous Monitoring",
    primaryUsers: "Process & Quality Leads",
    releaseStatus: "Proposed Module",
    protocols: "Batch Telemetry · Trend Alerts",
    summary:
      "Process trend monitoring, anomaly detection, and predictive drift insights for thermal and material-sensitive operations.",
    curvePoints: "0,72 45,70 90,58 135,54 180,46 225,34 270,32 315,24 360,16",
  },
  {
    id: "analytics",
    code: "MOD-06",
    name: "Manufacturing Analytics",
    category: "Production & Quality Insights",
    executionScope: "Browser Application",
    primaryUsers: "Plant Heads & Leadership",
    releaseStatus: "June 2024 Baseline",
    protocols: "32 Curated Charts · CRUD · Reports",
    summary:
      "Anchored by the Smart Analytics Strategic Insights Suite (baseline completed June 2024)—providing 32 curated charts across financial, supplier, inventory, production, equipment, and quality perspectives.",
    curvePoints: "0,84 45,72 90,64 135,50 180,48 225,35 270,25 315,18 360,10",
  },
  {
    id: "workflow",
    code: "MOD-07",
    name: "Workflow Intelligence",
    category: "Job-Cards & Human-in-Loop",
    executionScope: "Plant Operations",
    primaryUsers: "Supervisors & Operators",
    releaseStatus: "Proposed Module",
    protocols: "Job Cards · Alerts · Digital Sign-Off",
    summary:
      "Digital job-card orchestration, threshold alerts, and human-approved operational workflows connecting shop floor to engineering.",
    curvePoints: "0,76 45,69 90,61 135,55 180,43 225,37 270,28 315,20 360,14",
  },
  {
    id: "enterprise",
    code: "MOD-08",
    name: "Enterprise Connect",
    category: "ERP · MES · CRM Bridge",
    executionScope: "Enterprise Layer",
    primaryUsers: "CIOs & IT Integration",
    releaseStatus: "Proposed Module",
    protocols: "REST APIs · Oracle · ERP / MES / CRM",
    summary:
      "Structured API integration connecting production actuals, quality holds, and inventory records with ERP, MES, and CRM systems.",
    curvePoints: "0,80 45,73 90,66 135,57 180,45 225,38 270,27 315,22 360,13",
  },
];

export const PlatformDashboard: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>("analytics");
  const active = modules.find((m) => m.id === selectedId) || modules[0];

  return (
    <div className="space-y-8">
      {/* Interactive Module Selector Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {modules.map((m) => {
          const isSelected = m.id === active.id;
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => setSelectedId(m.id)}
              className={`text-left rounded-2xl p-4 transition-all duration-300 border cursor-pointer ${isSelected
                ? "obsidian-glass text-white border-[#38D9F5]/60 scale-[1.02]"
                : "glass-surface hover:border-[#1769D2]/40 text-[#071A35]"
                }`}
            >
              <div className="flex items-center justify-between mb-1.5">
                <span
                  className={`font-mono text-[10px] tracking-wider ${isSelected ? "text-[#38D9F5]" : "text-[#1769D2]"
                    }`}
                >
                  {m.code}
                </span>
                <span
                  className={`w-2 h-2 rounded-full ${isSelected ? "bg-[#3EE6B5] shadow-[0_0_8px_#3EE6B5]" : "bg-[#071A35]/15"
                    }`}
                />
              </div>
              <div className="font-display font-semibold text-sm leading-snug">{m.name}</div>
            </button>
          );
        })}
      </div>

      {/* Platform Module Concept Preview */}
      <div className="obsidian-glass xray-grid-dark rounded-[32px] p-6 sm:p-8 text-white relative overflow-hidden">
        <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-[#38D9F5]/20 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-[#7C6BFF]/20 blur-3xl pointer-events-none" />

        <div className="relative z-10 grid lg:grid-cols-12 gap-6 items-center">
          {/* Left Module Scope Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="font-mono text-xs text-[#38D9F5] tracking-widest uppercase">
                  {active.code} // {active.category}
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-bold mt-1 text-chrome-light">
                  {active.name}
                </h3>
              </div>
              <span className="font-mono text-xs px-3 py-1.5 rounded-full bg-white/10 border border-white/15 text-[#7CE8FF]">
                {active.protocols}
              </span>
            </div>

            <p className="text-sm sm:text-base text-white/75 leading-relaxed">{active.summary}</p>

            {/* 3 Clear Business Scope Pills */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
              <div className="rounded-2xl p-4 bg-white/[0.06] border border-white/12 backdrop-blur-xl">
                <div className="font-mono text-[10px] text-white/55 uppercase">Deployment Scope</div>
                <div className="font-display text-base sm:text-lg font-bold text-[#38D9F5] mt-1">
                  {active.executionScope}
                </div>
              </div>
              <div className="rounded-2xl p-4 bg-white/[0.06] border border-white/12 backdrop-blur-xl">
                <div className="font-mono text-[10px] text-white/55 uppercase">Primary Users</div>
                <div className="font-display text-base sm:text-lg font-bold text-[#3EE6B5] mt-1">
                  {active.primaryUsers}
                </div>
              </div>
              <div className="rounded-2xl p-4 bg-white/[0.06] border border-white/12 backdrop-blur-xl">
                <div className="font-mono text-[10px] text-white/55 uppercase">Program Status</div>
                <div className="font-display text-base sm:text-lg font-bold text-[#FFE196] mt-1">
                  {active.releaseStatus}
                </div>
              </div>
            </div>

            {/* Illustrative Trend Visual */}
            <div className="rounded-2xl p-4 bg-[#040D1E]/75 border border-[#38D9F5]/20">
              <div className="flex items-center justify-between text-[11px] font-mono text-white/60 mb-2">
                <span>OPERATIONAL VISIBILITY &amp; TREND MODEL</span>
                <span className="text-[#3EE6B5]">ILLUSTRATIVE PREVIEW</span>
              </div>
              <svg viewBox="0 0 360 95" className="w-full h-24 overflow-visible">
                <defs>
                  <linearGradient id="curveGrad" x1="0" y1="0" x2="360" y2="0" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#7C6BFF" />
                    <stop offset="50%" stopColor="#38D9F5" />
                    <stop offset="100%" stopColor="#3EE6B5" />
                  </linearGradient>
                  <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="95" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#38D9F5" stopOpacity="0.32" />
                    <stop offset="100%" stopColor="#38D9F5" stopOpacity="0.0" />
                  </linearGradient>
                </defs>
                <polygon points={`0,95 ${active.curvePoints} 360,95`} fill="url(#areaGrad)" />
                <polyline
                  fill="none"
                  stroke="url(#curveGrad)"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  points={active.curvePoints}
                />
              </svg>
            </div>
          </div>

          {/* Right Documented Foundation Column */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl overflow-hidden border border-white/20 shadow-2xl bg-[#040D1E] flex flex-col">
              <div className="relative aspect-[16/10] w-full bg-[#061329] border-b border-white/15 overflow-hidden">
                <Image
                  src={assetPath("/images/smart-analytics-suite.png")}
                  alt="Smart Analytics, Strategic Insights Suite — Manufacturing Analytics, Digital Signature & Invoice Generator"
                  width={800}
                  height={500}
                  loading="eager"
                  className="w-full h-full object-cover object-top"
                />
              </div>

              <div className="p-4 sm:p-5 bg-[#040D1E]/95">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] text-[#FFE196] uppercase tracking-wider font-semibold">
                    DOCUMENTED PRODUCT FOUNDATION
                  </span>
                  <span className="font-mono text-[10px] text-[#38D9F5]">BASELINE · JUN 2024</span>
                </div>
                <p className="text-xs text-white/90 mt-2 leading-relaxed">
                  <strong>Smart Analytics, Strategic Insights Suite</strong> anchors the modular platform architecture—combining{" "}
                  <strong>32 curated analytics charts</strong> (financial, supplier, inventory, production, equipment &amp; quality), CRUD and monitoring views, an{" "}
                  <strong>Invoice Generator</strong>, and a <strong>Digital-Signature Embedding Utility</strong>.
                </p>
                <div className="mt-3 pt-2.5 border-t border-white/15 flex flex-wrap gap-1.5">
                  <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-white/10 text-[#7CE8FF]">
                    32 Curated Charts
                  </span>
                  <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-white/10 text-[#3EE6B5]">
                    Digital Signature Utility
                  </span>
                  <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-white/10 text-[#FFE196]">
                    Invoice Generator
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};