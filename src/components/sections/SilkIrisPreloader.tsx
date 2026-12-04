"use client";

import React, { useRef, useState } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

/**
 * Illuminated Velvet Arch Iris Preloader.
 * Draws a warm champagne-rose light filament beneath the official 2021 DONOVAN mark,
 * dispatches "donovan:curtain-open" so CoutureHero starts in choreographed sync,
 * and opens via a sculpted architectural arch aperture.
 */
export function SilkIrisPreloader() {
  const overlayRef = useRef<HTMLDivElement>(null);
  const markRef = useRef<HTMLDivElement>(null);
  const filamentRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const [finished, setFinished] = useState(false);

  useGSAP(
    () => {
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduceMotion) {
        window.dispatchEvent(new CustomEvent("donovan:curtain-open"));
        setFinished(true);
        return;
      }

      const tl = gsap.timeline({
        onComplete: () => setFinished(true),
      });

      tl.fromTo(
        glowRef.current,
        { scale: 0.85, autoAlpha: 0 },
        { scale: 1.05, autoAlpha: 1, duration: 0.75, ease: "power2.out" }
      )
        .fromTo(
          markRef.current,
          { y: 16, autoAlpha: 0, scale: 0.96 },
          { y: 0, autoAlpha: 1, scale: 1, duration: 0.65, ease: "power3.out" },
          0.08
        )
        .fromTo(
          filamentRef.current,
          { scaleX: 0, transformOrigin: "left center" },
          { scaleX: 1, duration: 0.68, ease: "power3.inOut" },
          0.18
        )
        .add(() => {
          window.dispatchEvent(new CustomEvent("donovan:curtain-open"));
        }, "-=0.08")
        .to(
          [markRef.current, filamentRef.current, glowRef.current],
          { y: -14, autoAlpha: 0, duration: 0.3, ease: "power2.in" },
          "+=0.14"
        )
        .fromTo(
          overlayRef.current,
          { clipPath: "inset(0% 0% 0% 0% round 0px 0px 0px 0px)" },
          {
            clipPath: "inset(0% 0% 100% 0% round 0px 0px 260px 260px)",
            duration: 0.95,
            ease: "power4.inOut",
          },
          "-=0.12"
        );
    },
    { scope: overlayRef }
  );

  if (finished) return null;

  return (
    <div
      ref={overlayRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-[#331824] px-6 will-change-[clip-path]"
    >
      {/* Subtle Theatrical Warm Key-Light Behind Brand Emblem */}
      <div
        ref={glowRef}
        className="h-72 w-72 rounded-full bg-[#4B2436] opacity-0"
      />

      <div className="absolute flex flex-col items-center gap-5">
        <div ref={markRef} className="flex flex-col items-center gap-3.5 opacity-0">
          <img
            src="/media/donovan-logo-light.png"
            alt=""
            className="h-16 w-auto object-contain sm:h-22"
          />
          <p className="text-[11px] tracking-[0.18em] text-[#E6C8D2] uppercase">
            Dr Marija Knežević, Novi Beograd
          </p>
        </div>

        {/* Luminous Rose-Champagne Progress Filament */}
        <div className="h-[1px] w-44 overflow-hidden bg-[#F5EFEA]/15">
          <div
            ref={filamentRef}
            className="h-full w-full origin-left scale-x-0 bg-[#E6C8D2]"
          />
        </div>
      </div>
    </div>
  );
}
