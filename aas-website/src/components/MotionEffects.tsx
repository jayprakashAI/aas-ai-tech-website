"use client";

import React, { useEffect } from "react";

export const MotionEffects: React.FC = () => {
  useEffect(() => {
    const root = document.documentElement;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let rafId: number | null = null;
    let latestScrollY = window.scrollY;
    let targetMouseX = window.innerWidth * 0.5;
    let targetMouseY = window.innerHeight * 0.5;
    let currentMouseX = targetMouseX;
    let currentMouseY = targetMouseY;

    const updateFrame = () => {
      currentMouseX += (targetMouseX - currentMouseX) * 0.1;
      currentMouseY += (targetMouseY - currentMouseY) * 0.1;

      const maxScroll = Math.max(1, root.scrollHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, latestScrollY / maxScroll));

      const normX = (currentMouseX / window.innerWidth - 0.5) * 32;
      const normY = (currentMouseY / window.innerHeight - 0.5) * 32;

      root.style.setProperty("--scroll-y", `${latestScrollY.toFixed(1)}px`);
      root.style.setProperty("--scroll-progress", progress.toFixed(4));
      root.style.setProperty("--cursor-x", `${currentMouseX.toFixed(1)}px`);
      root.style.setProperty("--cursor-y", `${currentMouseY.toFixed(1)}px`);
      root.style.setProperty("--parallax-x", `${normX.toFixed(2)}px`);
      root.style.setProperty("--parallax-y", `${normY.toFixed(2)}px`);

      rafId = requestAnimationFrame(updateFrame);
    };

    const onScroll = () => {
      latestScrollY = window.scrollY;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      targetMouseX = e.clientX;
      targetMouseY = e.clientY;
    };

    if (!prefersReduced) {
      root.classList.add("reveal-ready");
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      rafId = requestAnimationFrame(updateFrame);
    }

    const observed = new WeakSet<HTMLElement>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px -10px 0px" }
    );

    const registerRevealElements = () => {
      document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
        if (observed.has(el)) return;
        observed.add(el);
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.95) {
          el.classList.add("is-visible");
        } else {
          observer.observe(el);
        }
      });
    };

    registerRevealElements();

    const mutationObserver = new MutationObserver(() => {
      registerRevealElements();
    });
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    // Safety fallback: reveal any remaining elements in/above viewport after initial settle
    const fallbackTimer = window.setTimeout(() => {
      document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-visible)").forEach((el) => {
        if (el.getBoundingClientRect().top < window.innerHeight) {
          el.classList.add("is-visible");
        }
      });
    }, 900);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onPointerMove);
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.clearTimeout(fallbackTimer);
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, []);

  return (
    <>
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[3px] z-[60] pointer-events-none origin-left"
        style={{
          transform: "scaleX(var(--scroll-progress, 0))",
          background: "linear-gradient(90deg, #1769D2 0%, #38D9F5 50%, #7C6BFF 100%)",
          boxShadow: "0 0 12px rgba(56, 217, 245, 0.75)",
        }}
      />

      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none z-[1] hidden md:block transition-opacity duration-500"
        style={{
          background:
            "radial-gradient(520px circle at var(--cursor-x) var(--cursor-y), rgba(56, 217, 245, 0.085), rgba(124, 107, 255, 0.04) 40%, transparent 72%)",
        }}
      />
    </>
  );
};