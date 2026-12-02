"use client";

import React, { useRef } from "react";

interface XRayGlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  variant?: "light" | "obsidian";
  hoverLift?: boolean;
  maxTilt?: number;
  wrapperClassName?: string;
}

export const XRayGlassCard: React.FC<XRayGlassCardProps> = ({
  children,
  className = "",
  wrapperClassName = "",
  variant = "light",
  hoverLift = true,
  maxTilt = 4,
  style,
  ...rest
}) => {
  const shellRef = useRef<HTMLDivElement>(null);
  const surfaceRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const shell = shellRef.current;
    const surface = surfaceRef.current;
    if (!shell || !surface) return;

    const rect = shell.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    surface.style.setProperty("--mx", `${x}px`);
    surface.style.setProperty("--my", `${y}px`);

    if (hoverLift) {
      const px = x / rect.width - 0.5;
      const py = y / rect.height - 0.5;
      const rotateX = (-py * maxTilt * 2).toFixed(2);
      const rotateY = (px * maxTilt * 2).toFixed(2);
      shell.style.setProperty("--rx", `${rotateX}deg`);
      shell.style.setProperty("--ry", `${rotateY}deg`);
      shell.dataset.tilting = "true";
    }
  };

  const handleMouseLeave = () => {
    const shell = shellRef.current;
    if (!shell) return;
    shell.style.setProperty("--rx", "0deg");
    shell.style.setProperty("--ry", "0deg");
    delete shell.dataset.tilting;
  };

  const baseClass =
    variant === "obsidian"
      ? "obsidian-glass text-white"
      : "glass-surface text-[#071A35]";

  return (
    <div
      ref={shellRef}
      style={style}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onPointerCancel={handleMouseLeave}
      className={`xray-tilt-shell group flex flex-col ${wrapperClassName}`}
      {...rest}
    >
      <div
        ref={surfaceRef}
        className={`xray-card ${baseClass} ${hoverLift ? "glass-surface-hover" : ""} h-full ${className}`}
      >
        <div className="relative z-10 h-full">{children}</div>
      </div>
    </div>
  );
};