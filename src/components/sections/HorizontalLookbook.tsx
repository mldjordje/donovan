"use client";

import React, { useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { LOOKBOOK_SPREADS } from "@/data/donovanContent";
import { useSmoothScroll } from "../motion/SmoothScrollProvider";

export function HorizontalLookbook() {
  const wrapperRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const railFillRef = useRef<HTMLDivElement>(null);
  const stRef = useRef<ScrollTrigger | null>(null);
  const [activeSpread, setActiveSpread] = useState(0);
  const { scrollTo } = useSmoothScroll();

  useGSAP(
    () => {
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduceMotion) return;

      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px)", () => {
        const track = trackRef.current;
        const wrapper = wrapperRef.current;
        const railFill = railFillRef.current;
        if (!track || !wrapper) return;

        const getDistance = () => Math.max(0, track.scrollWidth - window.innerWidth);
        const setRailScale = railFill ? gsap.quickSetter(railFill, "scaleX") : null;
        let prevIndex = 0;

        const horizontalTween = gsap.to(track, {
          x: () => -getDistance(),
          ease: "none",
          scrollTrigger: {
            trigger: wrapper,
            start: "top top",
            end: () => `+=${getDistance()}`,
            pin: true,
            anticipatePin: 1,
            scrub: 0.95,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              if (setRailScale) setRailScale(self.progress);
              const idx = Math.min(
                LOOKBOOK_SPREADS.length - 1,
                Math.round(self.progress * (LOOKBOOK_SPREADS.length - 1))
              );
              if (idx !== prevIndex) {
                prevIndex = idx;
                setActiveSpread(idx);
              }
            },
          },
        });

        stRef.current = horizontalTween.scrollTrigger ?? null;

        // Multi-plane counter-parallax & studio exposure bloom per spread
        const panels = gsap.utils.toArray<HTMLElement>(".lookbook-spread-panel");
        panels.forEach((panel, i) => {
          const photo = panel.querySelector<HTMLElement>(".lookbook-parallax-photo");
          const numeral = panel.querySelector<HTMLElement>(".lookbook-giant-numeral");
          const copyCol = panel.querySelector<HTMLElement>(".lookbook-copy-col");

          if (photo) {
            gsap.fromTo(
              photo,
              { xPercent: -13, filter: "brightness(0.9)" },
              {
                xPercent: 13,
                filter: "brightness(1.03)",
                ease: "none",
                scrollTrigger: {
                  trigger: panel,
                  containerAnimation: horizontalTween,
                  start: "left right",
                  end: "right left",
                  scrub: true,
                },
              }
            );
          }

          if (numeral) {
            gsap.fromTo(
              numeral,
              { xPercent: 18 },
              {
                xPercent: -18,
                ease: "none",
                scrollTrigger: {
                  trigger: panel,
                  containerAnimation: horizontalTween,
                  start: "left right",
                  end: "right left",
                  scrub: true,
                },
              }
            );
          }

          if (copyCol && i > 0) {
            gsap.fromTo(
              copyCol,
              { y: 28, autoAlpha: 0.25 },
              {
                y: 0,
                autoAlpha: 1,
                ease: "power2.out",
                scrollTrigger: {
                  trigger: panel,
                  containerAnimation: horizontalTween,
                  start: "left 78%",
                  end: "left 34%",
                  scrub: true,
                },
              }
            );
          }
        });
      });

      mm.add("(max-width: 1023px)", () => {
        gsap.utils.toArray<HTMLElement>(".lookbook-spread-panel").forEach((panel) => {
          const arch = panel.querySelector(".lookbook-arch-window");
          const copy = panel.querySelector(".lookbook-copy-col");
          if (arch) {
            gsap.fromTo(
              arch,
              { y: 32, autoAlpha: 0 },
              {
                y: 0,
                autoAlpha: 1,
                duration: 0.9,
                ease: "power3.out",
                scrollTrigger: { trigger: panel, start: "top 82%", once: true },
              }
            );
          }
          if (copy) {
            gsap.fromTo(
              copy,
              { y: 24, autoAlpha: 0 },
              {
                y: 0,
                autoAlpha: 1,
                duration: 0.85,
                delay: 0.1,
                ease: "power3.out",
                scrollTrigger: { trigger: panel, start: "top 80%", once: true },
              }
            );
          }
        });
      });

      return () => {
        stRef.current = null;
        mm.revert();
      };
    },
    { scope: wrapperRef }
  );

  const jumpToSpread = (index: number) => {
    const st = stRef.current;
    if (!st) return;
    const ratio = index / Math.max(1, LOOKBOOK_SPREADS.length - 1);
    const targetY = st.start + (st.end - st.start) * ratio;
    scrollTo(targetY);
  };

  const onDarkRail = Boolean(LOOKBOOK_SPREADS[activeSpread]?.darkSurface);

  return (
    <section
      id="oblasti"
      ref={wrapperRef}
      className="relative scroll-mt-20 overflow-hidden"
    >
      <div
        ref={trackRef}
        className="flex flex-col will-change-transform lg:w-[400vw] lg:flex-row"
      >
        {LOOKBOOK_SPREADS.map((spread) => {
          const isDark = Boolean(spread.darkSurface);
          return (
            <article
              key={spread.numeral}
              className={`lookbook-spread-panel relative flex min-h-[92svh] w-full flex-col justify-center overflow-hidden px-5 py-20 sm:px-8 lg:h-[100svh] lg:w-[100vw] lg:shrink-0 lg:px-16 lg:py-16 ${
                spread.surfaceBgClass
              } ${isDark ? "text-[#F5EFEA]" : "text-[#1C1216]"}`}
            >
              {/* Subtle Directional Studio Light Wash per Chapter */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 ${
                  isDark
                    ? "bg-[linear-gradient(125deg,rgba(186,108,136,0.12)_0%,rgba(51,24,36,0)_58%)]"
                    : "bg-[linear-gradient(125deg,rgba(255,252,248,0.65)_0%,rgba(234,226,216,0)_58%)]"
                }`}
              />

              {/* Giant Translucent Counter-Parallax Roman Numeral */}
              <span
                aria-hidden="true"
                className={`lookbook-giant-numeral font-editorial text-numeral-giant pointer-events-none absolute right-6 bottom-6 font-light select-none will-change-transform lg:right-16 lg:bottom-14 ${
                  isDark ? "text-[#F5EFEA]/[0.06]" : "text-[#1C1216]/[0.06]"
                }`}
              >
                {spread.numeral}
              </span>

              <div className="relative z-10 mx-auto grid w-full max-w-[1400px] grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
                {/* Left 5 Columns: Rim-Lit Arch Window with Horizontal Counter-Parallax Image */}
                <div className="lg:col-span-5">
                  <div
                    data-cursor="Pogledaj"
                    className={`lookbook-arch-window group-sheen relative mx-auto aspect-[3/4] max-h-[66vh] w-full max-w-[430px] overflow-hidden rounded-t-[200px] rounded-b-2xl ${
                      isDark ? "velvet-arch-lit" : "studio-arch-lit"
                    }`}
                  >
                    <div className="specular-sheen" aria-hidden="true" />
                    <img
                      src={spread.image}
                      alt={spread.imageAlt}
                      className="lookbook-parallax-photo h-full w-[128%] max-w-none -ml-[14%] object-cover object-center will-change-transform"
                    />
                  </div>
                </div>

                {/* Right 7 Columns: Editorial Spread Typography */}
                <div className="lookbook-copy-col space-y-6 lg:col-span-7">
                  <div className="flex items-center gap-4">
                    <span
                      className={`font-editorial text-2xl italic ${
                        isDark ? "text-[#E6C8D2]" : "text-[#8B435B]"
                      }`}
                    >
                      Poglavlje {spread.numeral}
                    </span>
                    <span
                      className={`h-[1px] w-10 ${
                        isDark ? "bg-[#F5EFEA]/25" : "bg-[#1C1216]/20"
                      }`}
                    />
                    <span
                      className={`text-xs font-medium tracking-[0.08em] uppercase ${
                        isDark ? "text-[#F5EFEA]/72" : "text-[#5E4E54]"
                      }`}
                    >
                      {spread.category}
                    </span>
                  </div>

                  <h2 className="font-editorial text-display-section max-w-[18ch] font-normal">
                    {spread.title}
                  </h2>

                  <p
                    className={`font-editorial max-w-[38ch] text-xl leading-snug italic sm:text-2xl ${
                      isDark ? "text-[#E6C8D2]" : "text-[#8B435B]"
                    }`}
                  >
                    {spread.lead}
                  </p>

                  <p
                    className={`text-pretty-copy max-w-[54ch] text-base leading-relaxed font-light ${
                      isDark ? "text-[#F5EFEA]/82" : "text-[#5E4E54]"
                    }`}
                  >
                    {spread.body}
                  </p>

                  <div
                    className={`mt-8 flex flex-wrap items-center justify-between gap-6 border-t pt-6 ${
                      isDark ? "border-[#F5EFEA]/14" : "border-[#1C1216]/12"
                    }`}
                  >
                    <span
                      className={`text-xs ${
                        isDark ? "text-[#F5EFEA]/70" : "text-[#5E4E54]"
                      }`}
                    >
                      {spread.signatureDetail}
                    </span>

                    <a
                      href="#kontakt"
                      onClick={(e) => {
                        e.preventDefault();
                        scrollTo("#kontakt");
                      }}
                      data-cursor="Zakaži"
                      className={`group inline-flex items-center gap-2.5 border-b pb-1 text-xs font-medium tracking-[0.05em] transition-opacity duration-200 hover:opacity-75 ${
                        isDark
                          ? "border-[#E6C8D2] text-[#F5EFEA]"
                          : "border-[#331824] text-[#331824]"
                      }`}
                    >
                      <span>Zakaži razgovor o ovom tretmanu</span>
                      <span
                        aria-hidden="true"
                        className="inline-block transition-transform duration-300 ease-out group-hover:translate-x-1"
                      >
                        →
                      </span>
                    </a>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Pinned Editorial Chapter Light-Rail & Single-Click Wayfinding (Desktop) */}
      <div className="pointer-events-none absolute inset-x-0 bottom-7 z-30 hidden lg:block">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between px-16">
          <div
            role="group"
            aria-label="Izbor poglavlja oblasti rada"
            className="pointer-events-auto flex items-center gap-2"
          >
            {LOOKBOOK_SPREADS.map((item, idx) => {
              const isCurrent = activeSpread === idx;
              return (
                <button
                  key={item.numeral}
                  type="button"
                  onClick={() => jumpToSpread(idx)}
                  aria-current={isCurrent ? "step" : undefined}
                  className={`btn-tactile rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors duration-200 ${
                    isCurrent
                      ? onDarkRail
                        ? "bg-[#F5EFEA] text-[#331824]"
                        : "bg-[#331824] text-[#F5EFEA]"
                      : onDarkRail
                        ? "text-[#F5EFEA]/65 hover:text-[#F5EFEA]"
                        : "text-[#1C1216]/60 hover:text-[#1C1216]"
                  }`}
                >
                  <span className="font-editorial mr-1.5 italic">{item.numeral}</span>
                  <span className="hidden xl:inline">{item.category.split(" ")[0]}</span>
                </button>
              );
            })}
          </div>

          {/* Continuous Luminous Progress Filament */}
          <div
            aria-hidden="true"
            className={`h-[1.5px] w-56 overflow-hidden transition-colors duration-300 ${
              onDarkRail ? "bg-[#F5EFEA]/18" : "bg-[#1C1216]/14"
            }`}
          >
            <div
              ref={railFillRef}
              className={`h-full w-full origin-left scale-x-0 transition-colors duration-300 will-change-transform ${
                onDarkRail ? "bg-[#E6C8D2]" : "bg-[#8B435B]"
              }`}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
