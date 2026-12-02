"use client";

import Image from "next/image";
import React, { useRef, useState } from "react";
import { assetPath } from "@/lib/assetPath";

export const Hero3DVisual: React.FC = () => {
  const [xrayMode, setXrayMode] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, dx: 0, dy: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Number((-ny * 7).toFixed(2)),
      ry: Number((nx * 8).toFixed(2)),
      dx: Number((nx * 18).toFixed(1)),
      dy: Number((ny * 14).toFixed(1)),
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, dx: 0, dy: 0 });
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full max-w-[620px] mx-auto select-none"
    >
      {/* Multi-layered Atmospheric Aura Behind Sculpture */}
      <div
        style={{
          transform: `translate3d(${-tilt.dx * 0.9}px, ${-tilt.dy * 0.9}px, 0)`,
        }}
        className={`absolute -inset-6 rounded-[40px] blur-3xl transition-all duration-500 ${xrayMode
          ? "bg-gradient-to-tr from-[#1769D2]/45 via-[#38D9F5]/40 to-[#7C6BFF]/45 opacity-95"
          : "bg-gradient-to-tr from-[#38D9F5]/30 via-[#7C6BFF]/25 to-[#D6A63C]/20 opacity-85"
          }`}
      />

      {/* Interactive Surface / X-Ray Mode Switcher Pill */}
      {/* <div className="relative z-30 flex justify-end mb-3">
        <div className="glass-pill p-1 rounded-full inline-flex items-center gap-1">
          <button
            type="button"
            onClick={() => setXrayMode(false)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-all cursor-pointer ${!xrayMode
                ? "bg-[#071A35] text-white shadow-sm"
                : "text-[#4B5E78] hover:text-[#071A35]"
              }`}
          >
            3D GLASS SURFACE
          </button>
          <button
            type="button"
            onClick={() => setXrayMode(true)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-all flex items-center gap-1.5 cursor-pointer ${xrayMode
                ? "bg-gradient-to-r from-[#1769D2] to-[#00B4D8] text-white shadow-[0_0_16px_rgba(56,217,245,0.6)]"
                : "text-[#4B5E78] hover:text-[#1769D2]"
              }`}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#38D9F5] animate-ping" />
            X-RAY TELEMETRY
          </button>
        </div>
      </div> */}
      {/* Interactive System / Architecture Mode Switcher Pill */}
      <div className="relative z-30 flex justify-end mb-3">
        <div className="glass-pill p-1 rounded-full inline-flex items-center gap-1">
          <button
            type="button"
            onClick={() => setXrayMode(false)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-all cursor-pointer ${!xrayMode
                ? "bg-[#071A35] text-white shadow-sm"
                : "text-[#4B5E78] hover:text-[#071A35]"
              }`}
          >
            SYSTEM VIEW
          </button>
          <button
            type="button"
            onClick={() => setXrayMode(true)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-all flex items-center gap-1.5 cursor-pointer ${xrayMode
                ? "bg-gradient-to-r from-[#1769D2] to-[#00B4D8] text-white shadow-[0_0_16px_rgba(56,217,245,0.6)]"
                : "text-[#4B5E78] hover:text-[#1769D2]"
              }`}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#38D9F5] animate-ping" />
            ARCHITECTURE VIEW
          </button>
        </div>
      </div>

      {/* Main 3D Glassmorphic Viewport Frame with Spatial Tilt */}
      <div
        style={{
          transform: `perspective(1200px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transition: tilt.rx === 0 && tilt.ry === 0 ? "transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)" : "transform 0.08s linear",
        }}
        className={`relative rounded-[34px] p-4 sm:p-6 transition-colors duration-700 overflow-hidden ${xrayMode ? "obsidian-glass xray-grid-dark" : "glass-surface xray-grid-bg"
          }`}
      >
        {/* Animated X-Ray Scan Beam */}
        {xrayMode && (
          <div
            className="absolute left-0 right-0 h-[2px] z-20 pointer-events-none animate-xray-beam"
            style={{
              background:
                "linear-gradient(90deg, transparent 0%, #38D9F5 35%, #FFFFFF 50%, #7C6BFF 65%, transparent 100%)",
              boxShadow: "0 0 22px 4px rgba(56, 217, 245, 0.75)",
            }}
          />
        )}

        {/* Top HUD Status Strip */}
        {/* <div className="relative z-20 flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#3EE6B5] shadow-[0_0_10px_#3EE6B5]" />
            <span
              className={`font-mono text-[11px] tracking-wider uppercase ${xrayMode ? "text-[#7CE8FF]" : "text-[#0B254B]/75"
                }`}
            >
              AAS-EDGE // NEURAL CORE v4.0
            </span>
          </div>
          <span
            className={`font-mono text-[11px] px-2.5 py-0.5 rounded-full border ${xrayMode
                ? "border-[#38D9F5]/40 bg-[#38D9F5]/10 text-[#38D9F5]"
                : "border-[#1769D2]/20 bg-white/70 text-[#1769D2]"
              }`}
          >
            {xrayMode ? "INTERNAL TOPOLOGY" : "DETERMINISTIC AI"}
          </span>
        </div> */}
        {/* Top Status Strip */}
        <div className="relative z-20 flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#3EE6B5] shadow-[0_0_10px_#3EE6B5]" />
            <span
              className={`font-mono text-[11px] tracking-wider uppercase ${xrayMode ? "text-[#7CE8FF]" : "text-[#0B254B]/75"
                }`}
            >
              AAS-AI.TECH // CONNECTED OPERATIONS
            </span>
          </div>
          <span
            className={`font-mono text-[11px] px-2.5 py-0.5 rounded-full border ${xrayMode
                ? "border-[#38D9F5]/40 bg-[#38D9F5]/10 text-[#38D9F5]"
                : "border-[#1769D2]/20 bg-white/70 text-[#1769D2]"
              }`}
          >
            {xrayMode ? "ILLUSTRATIVE ARCHITECTURE" : "DETERMINISTIC AI"}
          </span>
        </div>

        {/* Centerpiece Composition: Multi-Depth Parallax Layers */}
        {/* <div className="relative rounded-2xl overflow-hidden aspect-[4/3] border border-white/40 shadow-inner">
          <Image
            src="/images/robots-line.jpg"
            alt="Autonomous Industrial Robotics and Intelligent Systems"
            width={800}
            height={600}
            priority
            style={{
              transform: `scale(1.06) translate3d(${-tilt.dx * 0.45}px, ${-tilt.dy * 0.45}px, 0)`,
            }}
            className={`w-full h-full object-cover transition-all duration-500 ${xrayMode
                ? "saturate-50 contrast-125 brightness-50 hue-rotate-180"
                : "saturate-105"
              }`}
          /> */}

        {/* X-Ray Blueprint Overlay Layer */}
        {/* <div
            className={`absolute inset-0 transition-opacity duration-700 ${xrayMode ? "opacity-100" : "opacity-25"
              }`}
            style={{
              background: xrayMode
                ? "radial-gradient(circle at 50% 45%, rgba(56,217,245,0.28), rgba(6,19,41,0.86) 75%)"
                : "linear-gradient(180deg, rgba(255,255,255,0.05) 0%, rgba(7,26,53,0.48) 100%)",
            }}
          /> */}

        {/* 3D Isometric Glass Sculpture SVG Layer (Foreground Parallax) */}
        {/* <svg
            viewBox="0 0 520 380"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            style={{
              transform: `translate3d(${tilt.dx * 0.65}px, ${tilt.dy * 0.65}px, 0)`,
              transition: "transform 0.12s ease-out",
            }}
            className="absolute inset-0 w-full h-full z-10 pointer-events-none"
          >
            <defs>
              <linearGradient id="isoPlatform" x1="110" y1="170" x2="410" y2="320" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#163D7A" stopOpacity="0.92" />
                <stop offset="100%" stopColor="#061226" stopOpacity="0.96" />
              </linearGradient>
              <linearGradient id="isoGlassBlade" x1="160" y1="60" x2="360" y2="270" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.72" />
                <stop offset="50%" stopColor="#9CE8FF" stopOpacity="0.32" />
                <stop offset="100%" stopColor="#7C6BFF" stopOpacity="0.22" />
              </linearGradient>
              <linearGradient id="isoCylinder" x1="210" y1="145" x2="290" y2="225" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FFE29A" />
                <stop offset="55%" stopColor="#D6A63C" />
                <stop offset="100%" stopColor="#9B6B12" />
              </linearGradient>
              <linearGradient id="isoMintBar" x1="140" y1="205" x2="360" y2="275" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#6BF2FF" />
                <stop offset="100%" stopColor="#3EE6B5" />
              </linearGradient>
            </defs> */}

        {/* Extruded 3D Isometric Base Deck */}
        {/* <path
              d="M260 155L425 238L260 322L95 238L260 155Z"
              fill="url(#isoPlatform)"
              stroke="#38D9F5"
              strokeOpacity={xrayMode ? "0.85" : "0.45"}
              strokeWidth="1.5"
            />
            <path
              d="M95 238L260 322V338L95 254V238Z"
              fill="#081A38"
              stroke="#38D9F5"
              strokeOpacity="0.35"
            />
            <path
              d="M425 238L260 322V338L425 254V238Z"
              fill="#040D1E"
              stroke="#38D9F5"
              strokeOpacity="0.35"
            /> */}

        {/* X-Ray Wireframe Grid Lines on Deck */}
        {/* <g stroke="#38D9F5" strokeOpacity={xrayMode ? "0.55" : "0.2"} strokeDasharray="4 4">
              <line x1="178" y1="196" x2="342" y2="280" />
              <line x1="342" y1="196" x2="178" y2="280" />
              <ellipse cx="260" cy="238" rx="95" ry="48" />
            </g> */}

        {/* 3D Mint/Cyan Conduit Rails */}
        {/* <rect
              x="165"
              y="224"
              width="74"
              height="14"
              rx="7"
              transform="rotate(26 165 224)"
              fill="url(#isoMintBar)"
              opacity="0.92"
            />
            <rect
              x="292"
              y="246"
              width="74"
              height="14"
              rx="7"
              transform="rotate(-26 292 246)"
              fill="url(#isoMintBar)"
              opacity="0.92"
            /> */}

        {/* Vertical Refractive Frosted Glass Compute Monolith */}
        {/* <rect
              x="212"
              y="74"
              width="96"
              height="148"
              rx="20"
              fill="url(#isoGlassBlade)"
              stroke="#FFFFFF"
              strokeOpacity="0.85"
              strokeWidth="1.6"
            /> */}

        {/* Inner Neural Circuit Nodes */}
        {/* <circle cx="260" cy="116" r="18" fill="#1769D2" fillOpacity="0.45" stroke="#6BF2FF" strokeWidth="1.5" />
            <circle cx="260" cy="116" r="6" fill="#FFFFFF" /> */}

        {/* 3D Extruded Gold/Amber Tactile Control Cylinder */}
        {/* <ellipse cx="252" cy="176" rx="26" ry="26" fill="url(#isoCylinder)" stroke="#FFF4D4" strokeWidth="1.4" />
            <ellipse cx="247" cy="172" rx="18" ry="18" fill="#FFE7AD" fillOpacity="0.35" />
 */}
        {/* Orbiting 3D Floating Glass Chips (Extra Parallax Offset) */}
        {/* <g
              className="animate-float-slow"
              style={{
                transform: `translate3d(${tilt.dx * 0.45}px, ${tilt.dy * 0.45}px, 0)`,
              }}
            >
              <rect
                x="104"
                y="94"
                width="68"
                height="46"
                rx="14"
                fill="url(#isoGlassBlade)"
                stroke="#FFFFFF"
                strokeOpacity="0.85"
              />
              <circle cx="126" cy="117" r="7" fill="#38D9F5" />
              <rect x="140" y="111" width="20" height="4" rx="2" fill="#FFFFFF" fillOpacity="0.85" />
              <rect x="140" y="119" width="14" height="4" rx="2" fill="#3EE6B5" />
            </g>

            <g
              className="animate-float-reverse"
              style={{
                transform: `translate3d(${tilt.dx * 0.55}px, ${tilt.dy * 0.55}px, 0)`,
              }}
            >
              <rect
                x="352"
                y="88"
                width="68"
                height="46"
                rx="14"
                fill="url(#isoGlassBlade)"
                stroke="#FFFFFF"
                strokeOpacity="0.85"
              />
              <rect x="368" y="114" width="6" height="12" rx="3" fill="#7C6BFF" />
              <rect x="379" y="106" width="6" height="20" rx="3" fill="#38D9F5" />
              <rect x="390" y="100" width="6" height="26" rx="3" fill="#3EE6B5" />
            </g>
          </svg> */}
        {/* Centerpiece Composition: Mutually Exclusive System Photo vs. Architecture Diagram */}
        <div className="relative rounded-2xl overflow-hidden aspect-[4/3] border border-white/40 shadow-inner bg-[#061329]">
          <Image
            src={assetPath("/images/robots-line.jpg")}
            alt="Autonomous Industrial Robotics and Intelligent Systems"
            width={800}
            height={600}
            loading="eager"
            style={{
              transform: `scale(1.06) translate3d(${-tilt.dx * 0.45}px, ${-tilt.dy * 0.45}px, 0)`,
            }}
            className={`w-full h-full object-cover transition-all duration-500 ${xrayMode
                ? "opacity-20 saturate-50 contrast-125 brightness-50"
                : "opacity-100 saturate-105"
              }`}
          />

          {/* Surface Contrast & Architecture Backdrop Layer */}
          <div
            className={`absolute inset-0 transition-opacity duration-500 ${xrayMode ? "opacity-100" : "opacity-45"
              }`}
            style={{
              background: xrayMode
                ? "radial-gradient(circle at 50% 45%, rgba(56,217,245,0.24), rgba(6,19,41,0.92) 75%)"
                : "linear-gradient(180deg, rgba(7,26,53,0.06) 0%, rgba(7,26,53,0.62) 100%)",
            }}
          />

          {/* 3D Isometric Architecture SVG (Visible only in Architecture View) */}
          <svg
            viewBox="0 0 520 380"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            style={{
              transform: `translate3d(${tilt.dx * 0.65}px, ${tilt.dy * 0.65}px, 0) scale(${xrayMode ? 1 : 0.96
                })`,
            }}
            className={`absolute inset-0 w-full h-full z-10 pointer-events-none transition-all duration-500 ${xrayMode ? "opacity-100" : "opacity-0"
              }`}
          >
            <defs>
              <linearGradient id="isoPlatform" x1="110" y1="170" x2="410" y2="320" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#163D7A" stopOpacity="0.92" />
                <stop offset="100%" stopColor="#061226" stopOpacity="0.96" />
              </linearGradient>
              <linearGradient id="isoGlassBlade" x1="160" y1="60" x2="360" y2="270" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.72" />
                <stop offset="50%" stopColor="#9CE8FF" stopOpacity="0.32" />
                <stop offset="100%" stopColor="#7C6BFF" stopOpacity="0.22" />
              </linearGradient>
              <linearGradient id="isoCylinder" x1="210" y1="145" x2="290" y2="225" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FFE29A" />
                <stop offset="55%" stopColor="#D6A63C" />
                <stop offset="100%" stopColor="#9B6B12" />
              </linearGradient>
              <linearGradient id="isoMintBar" x1="140" y1="205" x2="360" y2="275" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#6BF2FF" />
                <stop offset="100%" stopColor="#3EE6B5" />
              </linearGradient>
            </defs>

            {/* Extruded 3D Isometric Base Deck */}
            <path
              d="M260 155L425 238L260 322L95 238L260 155Z"
              fill="url(#isoPlatform)"
              stroke="#38D9F5"
              strokeOpacity="0.85"
              strokeWidth="1.5"
            />
            <path
              d="M95 238L260 322V338L95 254V238Z"
              fill="#081A38"
              stroke="#38D9F5"
              strokeOpacity="0.35"
            />
            <path
              d="M425 238L260 322V338L425 254V238Z"
              fill="#040D1E"
              stroke="#38D9F5"
              strokeOpacity="0.35"
            />

            {/* Wireframe Grid Lines on Deck */}
            <g stroke="#38D9F5" strokeOpacity="0.55" strokeDasharray="4 4">
              <line x1="178" y1="196" x2="342" y2="280" />
              <line x1="342" y1="196" x2="178" y2="280" />
              <ellipse cx="260" cy="238" rx="95" ry="48" />
            </g>

            {/* 3D Mint/Cyan Conduit Rails */}
            <rect
              x="165"
              y="224"
              width="74"
              height="14"
              rx="7"
              transform="rotate(26 165 224)"
              fill="url(#isoMintBar)"
              opacity="0.92"
            />
            <rect
              x="292"
              y="246"
              width="74"
              height="14"
              rx="7"
              transform="rotate(-26 292 246)"
              fill="url(#isoMintBar)"
              opacity="0.92"
            />

            {/* Vertical Refractive Frosted Glass Compute Monolith */}
            <rect
              x="212"
              y="74"
              width="96"
              height="148"
              rx="20"
              fill="url(#isoGlassBlade)"
              stroke="#FFFFFF"
              strokeOpacity="0.85"
              strokeWidth="1.6"
            />

            {/* Inner Neural Circuit Nodes */}
            <circle cx="260" cy="116" r="18" fill="#1769D2" fillOpacity="0.45" stroke="#6BF2FF" strokeWidth="1.5" />
            <circle cx="260" cy="116" r="6" fill="#FFFFFF" />

            {/* 3D Extruded Gold/Amber Tactile Control Cylinder */}
            <ellipse cx="252" cy="176" rx="26" ry="26" fill="url(#isoCylinder)" stroke="#FFF4D4" strokeWidth="1.4" />
            <ellipse cx="247" cy="172" rx="18" ry="18" fill="#FFE7AD" fillOpacity="0.35" />

            {/* Orbiting 3D Floating Glass Chips */}
            <g style={{ transform: `translate3d(${tilt.dx * 0.45}px, ${tilt.dy * 0.45}px, 0)` }}>
              <g className="animate-float-slow">
                <rect
                  x="104"
                  y="94"
                  width="68"
                  height="46"
                  rx="14"
                  fill="url(#isoGlassBlade)"
                  stroke="#FFFFFF"
                  strokeOpacity="0.85"
                />
                <circle cx="126" cy="117" r="7" fill="#38D9F5" />
                <rect x="140" y="111" width="20" height="4" rx="2" fill="#FFFFFF" fillOpacity="0.85" />
                <rect x="140" y="119" width="14" height="4" rx="2" fill="#3EE6B5" />
              </g>
            </g>

            <g style={{ transform: `translate3d(${tilt.dx * 0.55}px, ${tilt.dy * 0.55}px, 0)` }}>
              <g className="animate-float-reverse">
                <rect
                  x="352"
                  y="88"
                  width="68"
                  height="46"
                  rx="14"
                  fill="url(#isoGlassBlade)"
                  stroke="#FFFFFF"
                  strokeOpacity="0.85"
                />
                <rect x="368" y="114" width="6" height="12" rx="3" fill="#7C6BFF" />
                <rect x="379" y="106" width="6" height="20" rx="3" fill="#38D9F5" />
                <rect x="390" y="100" width="6" height="26" rx="3" fill="#3EE6B5" />
              </g>
            </g>
          </svg>

          {/* Bottom Floating Frosted Telemetry Strip */}
          {/* <div
            style={{
              transform: `translate3d(${tilt.dx * 0.3}px, ${tilt.dy * 0.3}px, 0)`,
            }}
            className="absolute bottom-3 left-3 right-3 z-20 grid grid-cols-3 gap-2 transition-transform duration-150 ease-out"
          >
            {[
              { label: "EDGE INFERENCE", val: "1.8 ms", accent: "text-[#38D9F5]" },
              { label: "CONTROL LOOP", val: "Deterministic", accent: "text-[#3EE6B5]" },
              { label: "STACK LAYERS", val: "01 → 06", accent: "text-[#FFE196]" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl px-3 py-2 bg-[#061329]/80 backdrop-blur-xl border border-white/15 text-white"
              >
                <div className="font-mono text-[9px] tracking-wider text-white/60 uppercase">
                  {stat.label}
                </div>
                <div className={`font-display font-semibold text-xs sm:text-sm mt-0.5 ${stat.accent}`}>
                  {stat.val}
                </div>
              </div>
            ))}
          </div> */}
          {/* Bottom Floating Operational Summary Strip */}
          <div
            style={{
              transform: `translate3d(${tilt.dx * 0.3}px, ${tilt.dy * 0.3}px, 0)`,
            }}
            className="absolute bottom-3 left-3 right-3 z-20 grid grid-cols-3 gap-2 transition-transform duration-150 ease-out"
          >
            {[
              { label: "PROCESSING", val: "Edge & Cloud", accent: "text-[#38D9F5]" },
              { label: "CONTROL LOOP", val: "Deterministic", accent: "text-[#3EE6B5]" },
              { label: "INTEGRATION", val: "Assets to ERP", accent: "text-[#FFE196]" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl px-3 py-2 bg-[#061329]/80 backdrop-blur-xl border border-white/15 text-white"
              >
                <div className="font-mono text-[9px] tracking-wider text-white/60 uppercase">
                  {stat.label}
                </div>
                <div className={`font-display font-semibold text-xs sm:text-sm mt-0.5 ${stat.accent}`}>
                  {stat.val}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};