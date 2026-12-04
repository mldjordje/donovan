"use client";

import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { SIGNATURE_PROCEDURES } from "@/data/donovanContent";
import { useSmoothScroll } from "../motion/SmoothScrollProvider";

export function KineticTreatmentIndex() {
  const sectionRef = useRef<HTMLElement>(null);
  const floatCardRef = useRef<HTMLDivElement>(null);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [mobileOpenIdx, setMobileOpenIdx] = useState<number>(0);
  const { scrollTo } = useSmoothScroll();

  // Scroll-triggered staggered row & hairline filament entrance
  useGSAP(
    () => {
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduceMotion) return;

      gsap.fromTo(
        ".index-header-reveal",
        { y: 24, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.9,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 82%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".procedure-row-item",
        { y: 26, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.85,
          stagger: 0.065,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".procedure-list-root",
            start: "top 82%",
            once: true,
          },
        }
      );
    },
    { scope: sectionRef }
  );

  // 3D Velocity-Tilted Floating Preview Frame (Compositor transforms only, zero scale(0))
  useEffect(() => {
    const isCoarse = window.matchMedia("(pointer: coarse)").matches;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (isCoarse || reduceMotion || !sectionRef.current || !floatCardRef.current) return;

    const section = sectionRef.current;
    const card = floatCardRef.current;

    gsap.set(card, { transformPerspective: 900 });

    const xTo = gsap.quickTo(card, "x", { duration: 0.42, ease: "power3.out" });
    const yTo = gsap.quickTo(card, "y", { duration: 0.42, ease: "power3.out" });
    const rotZTo = gsap.quickTo(card, "rotation", { duration: 0.52, ease: "power3.out" });
    const rotYTo = gsap.quickTo(card, "rotationY", { duration: 0.52, ease: "power3.out" });

    let lastX = 0;

    const onPointerMove = (e: PointerEvent) => {
      const rect = section.getBoundingClientRect();
      const relX = e.clientX - rect.left;
      const relY = e.clientY - rect.top;
      const vx = e.clientX - lastX;
      lastX = e.clientX;

      xTo(relX + 32);
      yTo(relY - 172);
      rotZTo(gsap.utils.clamp(-7, 7, vx * 0.22));
      rotYTo(gsap.utils.clamp(-9, 9, vx * 0.28));
    };

    section.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => section.removeEventListener("pointermove", onPointerMove);
  }, []);

  // Asymmetric Enter / Exit on Floating Preview Card
  useEffect(() => {
    const card = floatCardRef.current;
    if (!card) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    if (hoveredIdx !== null) {
      gsap.to(card, {
        autoAlpha: 1,
        scale: 1,
        duration: 0.26,
        ease: "power3.out",
        overwrite: "auto",
      });
    } else {
      gsap.to(card, {
        autoAlpha: 0,
        scale: 0.94,
        duration: 0.17,
        ease: "power2.in",
        overwrite: "auto",
      });
    }
  }, [hoveredIdx]);

  return (
    <section
      id="tretmani"
      ref={sectionRef}
      className="relative scroll-mt-20 overflow-hidden bg-[#EAE2D8] py-20 sm:py-28 lg:pt-28 lg:pb-36"
    >
      {/* Floating 3D Velocity-Tilted & Rim-Lit Editorial Preview Frame (Desktop) */}
      <div
        ref={floatCardRef}
        aria-hidden="true"
        className="studio-arch-lit invisible pointer-events-none absolute top-0 left-0 z-30 hidden h-[344px] w-[268px] scale-[0.94] overflow-hidden rounded-t-[140px] rounded-b-[18px] bg-[#F5EFEA] p-2 opacity-0 will-change-transform lg:block"
      >
        <div className="relative h-full w-full overflow-hidden rounded-t-[132px] rounded-b-[12px]">
          {/* Diagonal Studio Specular Reflection */}
          <div
            className="pointer-events-none absolute inset-0 z-20 bg-[linear-gradient(120deg,rgba(255,252,248,0.28)_0%,rgba(255,252,248,0)_45%)]"
            aria-hidden="true"
          />

          {SIGNATURE_PROCEDURES.map((proc, idx) => {
            const active = hoveredIdx === idx;
            return (
              <img
                key={proc.id}
                src={proc.previewImage}
                alt=""
                className={`absolute inset-0 h-full w-full object-cover transition-[transform,opacity,filter] duration-450 ease-out ${
                  active
                    ? "scale-100 opacity-100 blur-0"
                    : "scale-[1.06] opacity-0 blur-[3px]"
                }`}
              />
            );
          })}
        </div>
      </div>

      <div className="mx-auto max-w-[1480px] px-5 sm:px-8 lg:px-12">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="index-header-reveal text-xs font-medium tracking-[0.12em] text-[#8B435B] uppercase">
              Repertoar ordinacije, Novi Beograd
            </p>
            <h2 className="index-header-reveal font-editorial text-display-section mt-3 font-normal text-[#1C1216]">
              Izaberite oblast koja vas zanima
            </h2>
          </div>

          <p className="index-header-reveal text-pretty-copy max-w-[40ch] text-sm leading-relaxed font-light text-[#5E4E54]">
            Pređite kursorom preko tretmana za vizuelni prikaz ili kliknite za
            zakazivanje konsultacije sa dr Marijom Knežević.
          </p>
        </div>

        {/* Clean Monumental Interactive Rows with Active Light Filament */}
        <div
          onPointerLeave={(e) => {
            if (e.pointerType === "mouse") setHoveredIdx(null);
          }}
          className="procedure-list-root border-t border-[#1C1216]/14"
        >
          {SIGNATURE_PROCEDURES.map((proc, idx) => {
            const isHovered = hoveredIdx === idx;
            const isMobileOpen = mobileOpenIdx === idx;

            return (
              <div
                key={proc.id}
                onPointerEnter={(e) => {
                  if (e.pointerType === "mouse") setHoveredIdx(idx);
                }}
                className={`procedure-row-item group relative border-b border-[#1C1216]/14 transition-colors duration-250 ${
                  isHovered
                    ? "lg:bg-[#F5EFEA]/65"
                    : isMobileOpen
                      ? "bg-[#F5EFEA]/50 lg:bg-transparent"
                      : ""
                }`}
              >
                {/* Illuminated Rose-Plum Hairline Filament on Desktop Hover or Mobile Active */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-0 bottom-[-1px] z-10 h-[1.5px] origin-left bg-[#8B435B] transition-transform duration-400 ease-out ${
                    isHovered
                      ? "lg:scale-x-100"
                      : isMobileOpen
                        ? "scale-x-100 lg:scale-x-0"
                        : "scale-x-0"
                  }`}
                />

                <button
                  type="button"
                  aria-expanded={isMobileOpen}
                  onClick={() => {
                    if (window.innerWidth < 1024) {
                      setMobileOpenIdx(idx);
                    } else {
                      scrollTo("#kontakt");
                    }
                  }}
                  className="flex w-full flex-col items-start justify-between gap-3 px-2 py-7 text-left sm:px-4 sm:py-9 md:flex-row md:items-baseline"
                >
                  <div className="flex items-baseline gap-5 sm:gap-8">
                    <span className="font-editorial tabular-nums text-xl italic text-[#8B435B] sm:text-2xl">
                      0{idx + 1}
                    </span>
                    <h3
                      className={`font-editorial text-2xl font-normal transition-transform duration-350 ease-out sm:text-4xl lg:text-[2.65rem] ${
                        isHovered
                          ? "text-[#331824] lg:translate-x-3"
                          : "text-[#1C1216]"
                      }`}
                    >
                      {proc.title}
                    </h3>
                  </div>

                  <div className="flex items-center gap-6 pl-10 md:pl-0">
                    <span className="text-xs font-normal tracking-[0.03em] text-[#5E4E54]">
                      {proc.tag}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`hidden text-lg transition-transform duration-300 ease-out md:inline-block ${
                        isHovered ? "translate-x-1.5 text-[#8B435B]" : "text-[#1C1216]/40"
                      }`}
                    >
                      →
                    </span>
                  </div>
                </button>

                {/* Mobile & Tablet Grid-Row Accordion (Zero max-height layout animation) */}
                <div
                  data-open={isMobileOpen ? "true" : "false"}
                  className="accordion-grid pl-12 pr-4 lg:hidden"
                >
                  <div className="accordion-inner">
                    <div className="pb-7">
                      <p className="text-pretty-copy max-w-[46ch] text-sm leading-relaxed font-light text-[#5E4E54]">
                        {proc.summary}
                      </p>
                      <a
                        href="#kontakt"
                        onClick={(e) => {
                          e.preventDefault();
                          scrollTo("#kontakt");
                        }}
                        className="mt-4 inline-flex items-center gap-2 border-b border-[#331824] pb-0.5 text-xs font-medium text-[#331824]"
                      >
                        <span>Zakaži konsultaciju</span>
                        <span aria-hidden="true">→</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
