import React from "react";

export type Icon3DVariant =
  | "disconnected"
  | "maintenance"
  | "inspection"
  | "embedded"
  | "iiot"
  | "vision"
  | "edge"
  | "software"
  | "security"
  | "aerospace"
  | "chemicals"
  | "automotive"
  | "electronics"
  | "machinery"
  | "manufacturing";

interface Icon3DProps {
  variant: Icon3DVariant;
  className?: string;
}

/**
 * Custom 3D Isometric Glassmorphic & Anodized Metallic Iconography
 * Multi-layered specular highlights, translucent glass planes, and glowing aura cores.
 */
export const Icon3D: React.FC<Icon3DProps> = ({ variant, className = "w-14 h-14" }) => {
  const id = React.useId().replace(/:/g, "");

  return (
    <div className={`relative inline-flex items-center justify-center select-none ${className}`}>
      {/* Ambient Aura Back-Glow */}
      <div
        className="absolute inset-1 rounded-2xl blur-md opacity-60 transition-opacity duration-500 group-hover:opacity-95"
        style={{
          background:
            variant === "security" || variant === "vision"
              ? "linear-gradient(135deg, rgba(124,107,255,0.45), rgba(56,217,245,0.45))"
              : variant === "maintenance" || variant === "aerospace"
              ? "linear-gradient(135deg, rgba(214,166,60,0.42), rgba(56,217,245,0.38))"
              : "linear-gradient(135deg, rgba(23,105,210,0.42), rgba(62,230,181,0.42))",
        }}
      />

      <svg
        viewBox="0 0 80 80"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative z-10 w-full h-full drop-shadow-[0_10px_18px_rgba(7,26,53,0.16)]"
      >
        <defs>
          {/* Base Extruded Obsidian/Sapphire Pedestal */}
          <linearGradient id={`base-${id}`} x1="12" y1="12" x2="68" y2="72" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#163E7A" />
            <stop offset="50%" stopColor="#0A1F42" />
            <stop offset="100%" stopColor="#051024" />
          </linearGradient>

          {/* Frosted Refractive Glass Plane */}
          <linearGradient id={`glass-${id}`} x1="16" y1="10" x2="64" y2="66" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.92" />
            <stop offset="55%" stopColor="#D9F0FF" stopOpacity="0.58" />
            <stop offset="100%" stopColor="#89C9FF" stopOpacity="0.32" />
          </linearGradient>

          {/* Cyan-Mint Energy Core */}
          <linearGradient id={`cyan-${id}`} x1="20" y1="16" x2="62" y2="62" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#6BF2FF" />
            <stop offset="55%" stopColor="#1C88F2" />
            <stop offset="100%" stopColor="#3EE6B5" />
          </linearGradient>

          {/* Iris-Violet 3D Accent */}
          <linearGradient id={`iris-${id}`} x1="18" y1="18" x2="62" y2="62" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#A89BFF" />
            <stop offset="50%" stopColor="#6854F5" />
            <stop offset="100%" stopColor="#26B9F2" />
          </linearGradient>

          {/* Warm Amber/Gold Metallic Accent */}
          <linearGradient id={`gold-${id}`} x1="20" y1="16" x2="60" y2="64" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFE196" />
            <stop offset="55%" stopColor="#D6A63C" />
            <stop offset="100%" stopColor="#9E6E14" />
          </linearGradient>
        </defs>

        {/* Isometric Extruded Shadow & Base Platform */}
        <path
          d="M40 13L67 28.5V53.5L40 69L13 53.5V28.5L40 13Z"
          fill={`url(#base-${id})`}
          stroke="rgba(56,217,245,0.45)"
          strokeWidth="1.2"
        />
        {/* Top Isometric Glass Facet */}
        <path
          d="M40 13L67 28.5L40 44L13 28.5L40 13Z"
          fill="rgba(56,217,245,0.16)"
        />

        {/* Variant-Specific 3D Geometric Sculptures */}
        {(variant === "embedded" || variant === "electronics") && (
          <g>
            {/* 3D Microchip Block */}
            <rect x="25" y="24" width="30" height="30" rx="7" fill={`url(#iris-${id})`} />
            <rect
              x="21"
              y="20"
              width="30"
              height="30"
              rx="7"
              fill={`url(#glass-${id})`}
              stroke="#FFFFFF"
              strokeWidth="1.4"
            />
            {/* Glowing Silicon Die Core */}
            <rect x="30" y="29" width="12" height="12" rx="3" fill={`url(#cyan-${id})`} />
            <circle cx="36" cy="35" r="2.5" fill="#FFFFFF" />
            {/* 3D Metallic Pins */}
            <path d="M28 16V20M36 16V20M44 16V20M28 50V54M36 50V54M44 50V54" stroke="#6BF2FF" strokeWidth="2" strokeLinecap="round" />
          </g>
        )}

        {(variant === "iiot" || variant === "disconnected") && (
          <g>
            {/* 3D Orbiting Telemetry Nodes */}
            <circle cx="44" cy="40" r="14" fill={`url(#cyan-${id})`} opacity="0.85" />
            <circle
              cx="36"
              cy="34"
              r="14"
              fill={`url(#glass-${id})`}
              stroke="#FFFFFF"
              strokeWidth="1.4"
            />
            <circle cx="36" cy="34" r="5" fill={`url(#iris-${id})`} />
            <circle cx="53" cy="25" r="4.5" fill={`url(#gold-${id})`} stroke="#FFFFFF" strokeWidth="1" />
            <circle cx="24" cy="49" r="4" fill="#3EE6B5" stroke="#FFFFFF" strokeWidth="1" />
            <path d="M27 46L32 39M41 31L49 27" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
          </g>
        )}

        {(variant === "vision" || variant === "inspection") && (
          <g>
            {/* 3D Optical Lens & X-Ray Reticle */}
            <ellipse cx="42" cy="40" rx="17" ry="12" fill={`url(#iris-${id})`} />
            <ellipse
              cx="38"
              cy="36"
              rx="17"
              ry="12"
              fill={`url(#glass-${id})`}
              stroke="#FFFFFF"
              strokeWidth="1.4"
            />
            <circle cx="38" cy="36" r="7" fill={`url(#cyan-${id})`} />
            <circle cx="36" cy="34" r="2.4" fill="#FFFFFF" />
            <path d="M20 36H25M51 36H56" stroke="#6BF2FF" strokeWidth="2" strokeLinecap="round" />
          </g>
        )}

        {(variant === "edge" || variant === "machinery") && (
          <g>
            {/* Stacked 3D Isometric Glass Compute Blades */}
            <path d="M40 43L58 52L40 61L22 52L40 43Z" fill={`url(#iris-${id})`} />
            <path d="M40 33L58 42L40 51L22 42L40 33Z" fill={`url(#cyan-${id})`} opacity="0.9" />
            <path
              d="M40 22L58 31L40 40L22 31L40 22Z"
              fill={`url(#glass-${id})`}
              stroke="#FFFFFF"
              strokeWidth="1.4"
            />
            <circle cx="40" cy="31" r="3.5" fill="#FFFFFF" />
          </g>
        )}

        {(variant === "software" || variant === "manufacturing") && (
          <g>
            {/* 3D Floating Isometric Analytics Bars & Glass Card */}
            <rect
              x="21"
              y="22"
              width="38"
              height="32"
              rx="8"
              fill={`url(#glass-${id})`}
              stroke="#FFFFFF"
              strokeWidth="1.4"
            />
            <rect x="28" y="37" width="5" height="11" rx="2.5" fill={`url(#iris-${id})`} />
            <rect x="37" y="31" width="5" height="17" rx="2.5" fill={`url(#cyan-${id})`} />
            <rect x="46" y="27" width="5" height="21" rx="2.5" fill={`url(#gold-${id})`} />
          </g>
        )}

        {(variant === "security" || variant === "maintenance") && (
          <g>
            {/* 3D Refractive Shield Prism */}
            <path
              d="M42 20L57 26.5V39.5C57 49 50.5 56.5 42 60C33.5 56.5 27 49 27 39.5V26.5L42 20Z"
              fill={`url(#iris-${id})`}
            />
            <path
              d="M38 17L53 23.5V36.5C53 46 46.5 53.5 38 57C29.5 53.5 23 46 23 36.5V23.5L38 17Z"
              fill={`url(#glass-${id})`}
              stroke="#FFFFFF"
              strokeWidth="1.4"
            />
            <path
              d="M33 36.5L36.5 40L44 32"
              stroke="#0A1F42"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        )}

        {(variant === "aerospace" || variant === "chemicals" || variant === "automotive") && (
          <g>
            {/* 3D Prismatic Crystal Core */}
            <polygon points="40,17 57,37 40,59 23,37" fill={`url(#cyan-${id})`} opacity="0.88" />
            <polygon
              points="37,15 54,35 37,57 20,35"
              fill={`url(#glass-${id})`}
              stroke="#FFFFFF"
              strokeWidth="1.4"
            />
            <polygon points="37,24 46,35 37,47 28,35" fill={`url(#gold-${id})`} opacity="0.9" />
          </g>
        )}
      </svg>
    </div>
  );
};
