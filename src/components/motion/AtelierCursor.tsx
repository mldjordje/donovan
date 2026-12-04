"use client";

import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

/**
 * Optical Atelier Cursor + Global [data-magnetic] Tactile Controller.
 * - Avoids scale(0) black-hole entrance (uses scale 0.84 + blur-bridge + asymmetric enter/exit).
 * - Never calls setState on every pointermove — updates state ONLY when cursor label changes.
 * - Binds smooth gsap.quickTo magnetic pull to all [data-magnetic] controls on fine pointers.
 */
export function AtelierCursor() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const activeLabelRef = useRef("");
  const [label, setLabel] = useState("");
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const isCoarse = window.matchMedia("(pointer: coarse)").matches;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (isCoarse || reduceMotion) return;
    setEnabled(true);
  }, []);

  useEffect(() => {
    if (!enabled || !wrapRef.current || !pillRef.current || !dotRef.current) return;

    const wrap = wrapRef.current;
    const pill = pillRef.current;
    const dot = dotRef.current;

    const xTo = gsap.quickTo(wrap, "x", { duration: 0.28, ease: "power3.out" });
    const yTo = gsap.quickTo(wrap, "y", { duration: 0.28, ease: "power3.out" });
    const dotXTo = gsap.quickTo(dot, "x", { duration: 0.11, ease: "power3.out" });
    const dotYTo = gsap.quickTo(dot, "y", { duration: 0.11, ease: "power3.out" });

    const onMove = (e: PointerEvent) => {
      xTo(e.clientX);
      yTo(e.clientY);
      dotXTo(e.clientX);
      dotYTo(e.clientY);

      const target = (e.target as HTMLElement | null)?.closest?.("[data-cursor]") as HTMLElement | null;
      const next = target?.getAttribute("data-cursor") || "";

      if (next !== activeLabelRef.current) {
        activeLabelRef.current = next;
        if (next) {
          setLabel(next);
          gsap.to(pill, {
            scale: 1,
            autoAlpha: 1,
            filter: "blur(0px)",
            duration: 0.28,
            ease: "power3.out",
            overwrite: "auto",
          });
          gsap.to(dot, {
            scale: 0.6,
            autoAlpha: 0,
            duration: 0.18,
            ease: "power2.out",
            overwrite: "auto",
          });
        } else {
          // Asymmetric faster exit (160ms ease-in, minimum scale 0.84 — never scale(0))
          gsap.to(pill, {
            scale: 0.84,
            autoAlpha: 0,
            filter: "blur(3px)",
            duration: 0.16,
            ease: "power2.in",
            overwrite: "auto",
          });
          gsap.to(dot, {
            scale: 1,
            autoAlpha: 0.65,
            duration: 0.22,
            ease: "power2.out",
            overwrite: "auto",
          });
        }
      }
    };

    // Bind subtle magnetic attraction to [data-magnetic] elements
    const magneticCleanups: Array<() => void> = [];
    const magnetics = gsap.utils.toArray<HTMLElement>("[data-magnetic]");

    magnetics.forEach((el) => {
      const strength = Number(el.dataset.magnetic || 0.2);
      const mxTo = gsap.quickTo(el, "x", { duration: 0.42, ease: "power3.out" });
      const myTo = gsap.quickTo(el, "y", { duration: 0.42, ease: "power3.out" });

      const handleMove = (ev: PointerEvent) => {
        const rect = el.getBoundingClientRect();
        const dx = (ev.clientX - (rect.left + rect.width / 2)) * strength;
        const dy = (ev.clientY - (rect.top + rect.height / 2)) * strength;
        mxTo(dx);
        myTo(dy);
      };

      const handleLeave = () => {
        mxTo(0);
        myTo(0);
      };

      el.addEventListener("pointermove", handleMove, { passive: true });
      el.addEventListener("pointerleave", handleLeave, { passive: true });
      magneticCleanups.push(() => {
        el.removeEventListener("pointermove", handleMove);
        el.removeEventListener("pointerleave", handleLeave);
      });
    });

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      magneticCleanups.forEach((fn) => fn());
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      {/* Subtle Optical Focal Pinpoint */}
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[89] hidden h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#8B435B] opacity-0 md:block"
      />

      {/* Contextual Editorial Lens Pill */}
      <div
        ref={wrapRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[90] hidden -translate-x-1/2 -translate-y-1/2 md:block"
      >
        <div
          ref={pillRef}
          className="invisible flex h-20 w-20 scale-[0.84] items-center justify-center rounded-full border border-[#F5EFEA]/20 bg-[#331824] px-3 text-center text-[11px] font-medium tracking-[0.04em] text-[#F5EFEA] opacity-0 shadow-[0_18px_45px_rgba(28,18,22,0.3)]"
        >
          {label}
        </div>
      </div>
    </>
  );
}
