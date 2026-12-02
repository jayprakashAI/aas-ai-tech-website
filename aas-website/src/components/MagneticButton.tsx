"use client";

import React, { useRef } from "react";

interface MagneticButtonProps {
    children: React.ReactNode;
    href?: string;
    type?: "button" | "submit" | "reset";
    onClick?: () => void;
    className?: string;
    strength?: number;
}

export const MagneticButton: React.FC<MagneticButtonProps> = ({
    children,
    href,
    type = "button",
    onClick,
    className = "",
    strength = 0.24,
}) => {
    const ref = useRef<HTMLElement | null>(null);

    const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
        const el = ref.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const offsetX = (e.clientX - (rect.left + rect.width / 2)) * strength;
        const offsetY = (e.clientY - (rect.top + rect.height / 2)) * strength;
        el.style.transform = `translate3d(${offsetX.toFixed(1)}px, ${offsetY.toFixed(1)}px, 0)`;
    };

    const handleMouseLeave = () => {
        const el = ref.current;
        if (!el) return;
        el.style.transform = "translate3d(0px, 0px, 0)";
    };

    if (href) {
        return (
            <a
                ref={(node) => {
                    ref.current = node;
                }}
                href={href}
                onClick={onClick}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                className={className}
            >
                {children}
            </a>
        );
    }

    return (
        <button
            ref={(node) => {
                ref.current = node;
            }}
            type={type}
            onClick={onClick}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className={className}
        >
            {children}
        </button>
    );
};